#!/usr/bin/env python3
"""Capture the 2026 Amberwood Week 13 trade ledger (read-only Sleeper/ESPN APIs).

Usage:
  python3 scripts/captureWeek13Trades.py > src/data/week13Trades2026.json
  python3 scripts/captureWeek13Trades.py --all-points > src/data/week13TradesAllPoints2026.json
  python3 scripts/captureWeek13Trades.py --faab-points > src/data/week13TradesFaabPoints2026.json
A transaction contributes actual Sleeper starter points only during its continuous
recipient ownership stint. A drop or trade closes the stint; later pickups never
reopen it. Draft-slot value is displayed separately from transaction net.
"""
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from decimal import Decimal
import json
import sys
from urllib.request import Request, urlopen

WEEK = 13
LEAGUE_ID = '1354521952483573760'
SLEEPER = 'https://api.sleeper.app/v1/'
LEAGUE = SLEEPER + 'league/' + LEAGUE_ID
ESPN = 'https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard'
NFL_ALIASES = {'WSH': 'WAS', 'JAC': 'JAX', 'LA': 'LAR', 'LV': 'LV'}


def get(url):
    req = Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    for attempt in range(2):
        try:
            with urlopen(req, timeout=30) as result:
                return json.load(result, parse_float=Decimal)
        except OSError:
            if attempt:
                raise


def time_ms(iso):
    return round(datetime.fromisoformat(iso.replace('Z', '+00:00')).timestamp() * 1000)


def posted(t):
    return t['status_updated'] or t['created']


def stamp(ms):
    return datetime.fromtimestamp(ms / 1000, timezone.utc).isoformat(timespec='milliseconds').replace('+00:00', 'Z')


def as_number(value):
    return float(round(value, 2))


def score(v):
    return Decimal(str(v))


def capture():
    endpoints = {
        'league': LEAGUE,
        'rosters': LEAGUE + '/rosters',
        'drafts': LEAGUE + '/drafts',
        'pickLedger': LEAGUE + '/traded_picks',
        'players': SLEEPER + 'players/nfl',
        **{f'tx{w}': LEAGUE + f'/transactions/{w}' for w in range(WEEK + 2)},
        **{f'm{w}': LEAGUE + f'/matchups/{w}' for w in range(1, WEEK + 1)},
        **{f'schedule{w}': ESPN + f'?seasontype=2&week={w}&dates=2026' for w in range(1, WEEK + 1)},
    }
    with ThreadPoolExecutor(max_workers=10) as pool:
        data = dict(zip(endpoints, pool.map(get, endpoints.values())))
    league = data['league']
    assert league['season'] == '2026' and league['settings']['last_scored_leg'] >= WEEK
    ids = sorted(t['roster_id'] for t in data['rosters'])
    assert ids == list(range(1, 13))
    playoffs = league['settings']['playoff_week_start']
    assert playoffs > WEEK
    draft, = [d for d in data['drafts'] if str(d['season']) == '2026' and d['status'] == 'complete']
    draft_picks = get(SLEEPER + 'draft/' + draft['draft_id'] + '/picks')
    assert len(draft_picks) == draft['settings']['rounds'] * 12
    players = data['players']

    def name(pid):
        p = players.get(pid, {})
        return p.get('full_name') or (pid + ' D/ST' if p.get('position') == 'DEF' or len(pid) <= 3 and pid.isalpha() else pid)

    # Ownership can change via commissioner moves, free agency, waivers or trades.
    # Store the latest distinct ownership change, not just the latest trade.
    history = defaultdict(list)
    draft_time = draft['last_picked']
    picked = {}
    for p in draft_picks:
        pid = p['player_id']
        if not pid or pid == '0':
            continue
        assert pid not in picked
        picked[pid] = p
        history[pid].append((draft_time, '', p['roster_id'], 'draft'))
    all_transactions = {
        t['transaction_id']: (w, t)
        for w in range(WEEK + 2)
        for t in data[f'tx{w}']
        if t['status'] == 'complete'
    }
    starts = {}
    ends = {}
    kickoff = {}
    for week in range(1, WEEK + 1):
        for ev in data[f'schedule{week}']['events']:
            assert ev['week']['number'] == week
            assert ev['status']['type']['completed']
            ts = time_ms(ev['date'])
            for team in ev['competitions'][0]['competitors']:
                tm = team['team']['abbreviation']
                kickoff[week, NFL_ALIASES.get(tm, tm)] = ts
        values = [ts for (w, _), ts in kickoff.items() if w == week]
        # ESPN's verified kickoff slots cover every actual NFL game.
        assert len(values) >= 24, (week, len(values))
        starts[week], ends[week] = min(values), max(values)
    trade_rows = {}
    duplicate_leg = set()
    txs = sorted(all_transactions.values(), key=lambda x: (posted(x[1]), x[1]['transaction_id']))
    for bucket, t in txs:
        when, tid = posted(t), t['transaction_id']
        adds, drops = t['adds'] or {}, t['drops'] or {}
        if t['type'] == 'trade' and bucket <= WEEK:
            trade_rows[tid] = t
        for pid in sorted(set(adds) | set(drops)):
            new = adds.get(pid)
            prior = history[pid][-1][2] if history[pid] else None
            if new is not None and new == prior:
                if t['type'] == 'trade':
                    duplicate_leg.add((tid, pid))
                continue
            if when < draft_time and history[pid] and history[pid][-1][3] == 'draft':
                raise ValueError(f'{pid}: player moves before seeded draft position')
            history[pid].append((when, tid, new, t['type']))

    points = defaultdict(Decimal)
    scoring_weeks = defaultdict(list)
    # Separate draft-pick attribution uses the same exclusive event ledger, so
    # draft-period scoring is never credited both to a slot and a later trade.
    unresolved = []
    seen = set()
    for week in range(1, WEEK + 1):
        rows = data[f'm{week}']
        assert sorted(t['roster_id'] for t in rows) == ids
        for row in rows:
            rid = row['roster_id']
            assert len(row['starters']) == len(row['starters_points'])
            for pid, raw in zip(row['starters'], row['starters_points']):
                if pid in ('0', None):
                    continue
                assert (week, pid) not in seen, (week, pid)
                seen.add((week, pid))
                hist = history[pid]
                if not hist:
                    continue
                pm = players.get(pid, {})
                tm = pm.get('team') or (pid if (week, pid) in kickoff else None)
                during = [entry for entry in hist if starts[week] < entry[0] <= ends[week]]
                pre_slate = next((entry for entry in reversed(hist) if entry[0] <= starts[week]), None)
                possible = ([pre_slate] if pre_slate else []) + during
                # A single-week window is sufficient when all moves happen
                # before the first game or after the last game's kickoff.
                ts = kickoff.get((week, NFL_ALIASES.get(tm, tm)), starts[week])
                if during and (week, NFL_ALIASES.get(tm, tm)) not in kickoff:
                    if raw and any(entry[2] == rid and entry[3] in ('trade', 'draft') for entry in possible):
                        unresolved.append({'week': week, 'rosterId': rid, 'playerId': pid, 'name': name(pid), 'points': as_number(score(raw)), 'reason': 'No matching NFL-team kickoff in a week with an ownership change.'})
                    continue
                candidates = [entry for entry in hist if entry[0] <= ts]
                if not candidates or candidates[-1][2] != rid:
                    if raw and (during or any(entry[3] == 'trade' for entry in hist)):
                        unresolved.append({'week': week, 'rosterId': rid, 'playerId': pid, 'name': name(pid), 'points': as_number(score(raw)), 'reason': 'Actual starter roster differs from transaction ownership at scheduled kickoff.'})
                    continue
                _, tid, _, kind = candidates[-1]
                if kind not in ('trade', 'draft'):
                    continue
                key = (tid, rid, pid)
                points[key] += score(raw)
                scoring_weeks[key].append(week)

    if '--all-points' in sys.argv or '--faab-points' in sys.argv:
        paid_waivers = {}
        if '--faab-points' in sys.argv:
            for tid, (_, t) in all_transactions.items():
                bid = int((t.get('settings') or {}).get('waiver_bid', 0) or 0)
                adds = t.get('adds') or {}
                if t['type'] == 'waiver' and bid > 0 and len(adds) == 1 and posted(t) <= ends[WEEK] + 5*60*60*1000:
                    pid, rid = next(iter(adds.items()))
                    if pid.isalpha() or players.get(pid, {}).get('position') in ('DEF','DST','D/ST'):
                        continue
                    paid_waivers[tid] = {'bid':bid,'pid':pid,'rid':rid,'when':posted(t)}
        return all_points_ledger(data, trade_rows, history, starts, ends, kickoff, players, name, points, scoring_weeks, ids, paid_waivers)

    team = {rid: {'rosterId': rid, 'incomingPoints': Decimal(), 'outgoingPoints': Decimal(), 'tradeCount': 0} for rid in ids}
    trade_output = []
    for tid, t in sorted(trade_rows.items(), key=lambda item: (posted(item[1]), item[0]), reverse=True):
        sides = []
        totals = defaultdict(Decimal)
        participants = sorted(set(t['roster_ids']))
        assert len(participants) == 2, (tid, participants)
        for rid in participants:
            incoming = []
            for pid, receiver in (t['adds'] or {}).items():
                if receiver != rid:
                    continue
                key = (tid, rid, pid)
                incoming.append({'name': name(pid), 'kind': 'player', 'playerId': pid,
                                 'points': as_number(points[key]), 'starts': len(scoring_weeks[key]),
                                 'weeks': scoring_weeks[key], **({'duplicate': True} if (tid, pid) in duplicate_leg else {})})
                totals[rid] += points[key]
            for p in t['draft_picks'] or []:
                if p['owner_id'] == rid:
                    incoming.append({'name': f"{p['season']} Round {p['round']} pick (original roster {p['roster_id']})",
                                     'kind': 'pick', 'points': None})
            for budget in t['waiver_budget'] or []:
                if budget['receiver'] == rid:
                    incoming.append({'name': f"${budget['amount']} FAAB", 'kind': 'faab', 'points': None})
            sides.append({'rosterId': rid, 'incoming': incoming, 'points': as_number(totals[rid])})
        for rid, side in zip(participants, sides):
            peer = next(other for other in participants if other != rid)
            side['net'] = as_number(totals[rid] - totals[peer])
            team[rid]['incomingPoints'] += totals[rid]
            team[rid]['outgoingPoints'] += totals[peer]
            team[rid]['tradeCount'] += 1
        when = posted(t)
        calendar_week = max((w for w in range(1, WEEK + 1) if starts[w] <= when), default=0)
        # Sleeper buckets lag on Mon/Tue. Assign pre-kickoff trades to the
        # upcoming slate, while preserving the actual transaction bucket.
        week = calendar_week + 1 if calendar_week and when > ends[calendar_week] + 5*60*60*1000 else calendar_week
        trade_output.append({'id': tid, 'date': stamp(when), 'week': min(week, WEEK), 'sleeperWeek': t['leg'], 'sides': sides})

    # The draft-slot owner ledger exposes pick identity and recipient but not
    # the timestamp, the other side's package, or a transaction ID.
    roster_to_slot = {p['roster_id']: p['draft_slot'] for p in draft_picks if p['round'] == 1}
    picks_by_key = {(p['round'], p['draft_slot']): p for p in draft_picks}
    assert len(picks_by_key) == len(draft_picks)
    pick_swaps = []
    for q in sorted(data['pickLedger'], key=lambda q: (str(q['season']), q['round'], roster_to_slot.get(q['roster_id'], 99))):
        pick = picks_by_key.get((q['round'], roster_to_slot.get(q['roster_id']))) if str(q['season']) == '2026' else None
        verified = pick and pick['roster_id'] == q['owner_id'] and pick['player_id'] in picked
        pid = pick['player_id'] if verified else None
        key = ('', q['owner_id'], pid)
        pick_swaps.append({'season': int(q['season']), 'round': q['round'], 'originalRosterId': q['roster_id'],
                           'fromRosterId': q['previous_owner_id'], 'toRosterId': q['owner_id'],
                           'pickNo': pick['pick_no'] if verified else None, 'playerId': pid, 'name': name(pid) if pid else None,
                           'points': as_number(points[key]) if pid else None, 'starts': len(scoring_weeks[key]) if pid else None})
    assert sum(t['incomingPoints'] - t['outgoingPoints'] for t in team.values()) == 0
    assert sum(t['tradeCount'] for t in team.values()) == 2 * len(trade_output)
    return {
        'throughWeek': WEEK,
        'trades': trade_output,
        'teams': [{**t, 'incomingPoints': as_number(t['incomingPoints']), 'outgoingPoints': as_number(t['outgoingPoints']),
                   'net': as_number(t['incomingPoints'] - t['outgoingPoints'])}
                  for t in sorted(team.values(), key=lambda z: (z['outgoingPoints'] - z['incomingPoints'], z['rosterId']))],
        'draftPickSwaps': pick_swaps,
        'unresolved': unresolved,
        'notes': [
            'Actual Amberwood starter points through Week 13, not bench points, projections or hypothetical points with the old team.',
            'Production counts from transaction completion, only for that recipient and only during that continuous roster stint. A drop or trade ends the stint. A later stint is evaluated separately.',
            'Team net is incoming trade production minus production their outgoing assets actually scored for direct trade counterparts, summed across verified completed deals.',
            'FAAB and undrafted or unverified picks have no starter-point value yet. A 0.00 for a player means zero credited points, not an unscored asset.',
            'Sleeper draft-pick ownership rows do not preserve complete offline trade packages or dates. Verified used picks show the drafted player and actual starter points in the drafting team’s initial stint, separately from the transaction and team-net tables.',
            'Trade week is the associated NFL slate; Sleeper may file midweek or preseason transactions under a different leg. All dates shown use UTC.',
        ],
        'sources': {'league': LEAGUE, 'tradedPicks': LEAGUE + '/traded_picks',
                    'draftPicks': SLEEPER + 'draft/' + draft['draft_id'] + '/picks', 'schedule': ESPN},
    }


def all_points_ledger(data, trades, history, starts, ends, kickoff, players, name, starter_points, starter_weeks, ids, waivers):
    """Use Sleeper's per-player league scoring and roster ownership at kickoff."""
    trade_ids = set(trades)
    tracked_ids = trade_ids | set(waivers)
    touched = {pid for t in trades.values() for pid in (t['adds'] or {})} | {w['pid'] for w in waivers.values()}
    points = defaultdict(Decimal)
    appearances = {}
    unattributed = []
    missing = []
    for week in range(1, WEEK + 1):
        week_scores = {}
        for row in data[f'm{week}']:
            assert set(row['players']) == set(row['players_points']), (week, row['roster_id'])
            for pid, value in row['players_points'].items():
                if pid not in touched:
                    continue
                value = score(value)
                assert pid not in week_scores or week_scores[pid] == value, (week, pid)
                week_scores[pid] = value
            for pid, value in zip(row['starters'], row['starters_points']):
                if pid in touched:
                    assert score(row['players_points'][pid]) == score(value), (week, pid)
        for pid in sorted(touched):
            hist = history[pid]
            if not hist:
                continue
            team_code = players.get(pid, {}).get('team') or (pid if (week,pid) in kickoff else None)
            game_start = kickoff.get((week, NFL_ALIASES.get(team_code, team_code)))
            pre = next((e for e in reversed(hist) if e[0] <= starts[week]), None)
            mid = [e for e in hist if starts[week] < e[0] <= ends[week]]
            if game_start is None and mid and week_scores.get(pid) and any(e and e[2] is not None and e[1] in tracked_ids for e in [pre,*mid]):
                unattributed.append({'week':week,'player':name(pid),'points':as_number(week_scores[pid])})
                continue
            ts = game_start if game_start is not None else starts[week]
            entry = next((e for e in reversed(hist) if e[0] <= ts), None)
            if not entry or entry[1] not in tracked_ids:
                continue
            _, tid, rid, _ = entry
            if rid is None:
                continue
            if tid in waivers:
                assert (pid,rid) == (waivers[tid]['pid'],waivers[tid]['rid'])
            if pid not in week_scores:
                if game_start is not None:
                    missing.append({'week':week,'player':name(pid),'rosterId':rid,'tradeId':tid})
                continue
            key = (week,pid)
            assert key not in appearances
            appearances[key] = (tid,rid,pid)
            points[tid,rid,pid] += week_scores[pid]

    # Preserve scores credited to real starters: the all-points difference
    # comes from non-starts, not relabeling, duplicating or dropping a start.
    for key in starter_points:
        if key[0] in trade_ids:
            for week in starter_weeks[key]:
                assert appearances.get((week,key[2])) == key, ('Starter ownership mismatch',week,key)

    deal_scores = {}
    team_in = defaultdict(Decimal)
    team_out = defaultdict(Decimal)
    for tid, t in trades.items():
        participants = sorted(set(t['roster_ids']))
        assert len(participants) == 2
        totals = {rid: sum((points[tid,rid,pid] for pid,owner in (t['adds'] or {}).items() if owner == rid),Decimal()) for rid in participants}
        deal_scores[tid] = {}
        for rid in participants:
            other = next(x for x in participants if x != rid)
            deal_scores[tid][rid] = {
                'points': as_number(totals[rid]),
                'net': as_number(totals[rid]-totals[other]),
                'players': {pid:as_number(points[tid,rid,pid]) for pid,owner in (t['adds'] or {}).items() if owner == rid},
            }
            team_in[rid] += totals[rid]
            team_out[rid] += totals[other]
    assert sum(team_in.values()) == sum(team_out.values())
    if '--faab-points' in sys.argv:
        return match_faab(trades, waivers, points, name, ids, unattributed, missing)
    return {
        'throughWeek': WEEK,
        'sides': deal_scores,
        'teams': [{'rosterId':rid,'incomingPoints':as_number(team_in[rid]),'outgoingPoints':as_number(team_out[rid]),'net':as_number(team_in[rid]-team_out[rid])} for rid in ids],
        'playerWeeks': len(appearances),
        'unattributed': unattributed,
        'withoutMatchupScore': missing,
    }


def best_assignment(weight):
    """Maximum-weight row-to-column matching, including zero-weight dummies."""
    n = len(weight)
    if not n:
        return []
    m = len(weight[0])
    assert m >= n
    u, v, p, way = [0]*(n+1), [0]*(m+1), [0]*(m+1), [0]*(m+1)
    for i in range(1,n+1):
        p[0], j0 = i, 0
        low, used = [10**18]*(m+1), [False]*(m+1)
        while True:
            used[j0] = True
            i0, delta, j1 = p[j0], 10**18, 0
            for j in range(1,m+1):
                if not used[j]:
                    cur = -weight[i0-1][j-1]-u[i0]-v[j]
                    if cur < low[j]:
                        low[j], way[j] = cur, j0
                    if low[j] < delta:
                        delta, j1 = low[j], j
            for j in range(m+1):
                if used[j]:
                    u[p[j]] += delta
                    v[j] -= delta
                else:
                    low[j] -= delta
            j0 = j1
            if p[j0] == 0:
                break
        while j0:
            j1 = way[j0]
            p[j0], j0 = p[j1], j1
    result = [-1]*n
    for j in range(1,m+1):
        if p[j]:
            result[p[j]-1] = j-1
    return result


def match_faab(trades, waivers, points, name, ids, unattributed, missing):
    receipts = defaultdict(list)
    for tid, tx in trades.items():
        amounts = defaultdict(int)
        for b in tx.get('waiver_budget') or []:
            if int(b['amount']) > 0:
                amounts[b['receiver']] += int(b['amount'])
        adds = tx.get('adds') or {}
        if len(adds) != 1 or tx.get('draft_picks') or len(amounts) != 1:
            continue
        rid, amount = next(iter(amounts.items()))
        player_receiver = next(iter(adds.values()))
        if rid == player_receiver or set(tx['roster_ids']) != {rid,player_receiver}:
            continue
        if any(int(b['amount']) > 0 and b['sender'] != player_receiver for b in tx['waiver_budget']):
            continue
        receipts[rid].append((posted(tx),tid,amount))
    picks = {}
    used = set()
    for rid in ids:
        received = sorted(receipts[rid])
        paid = sorted(((tid,w,points[tid,rid,w['pid']]) for tid,w in waivers.items() if w['rid']==rid),
                      key=lambda v:(v[1]['when'],v[0]))
        # Prioritize combined points, then number of matched claims. No claim
        # can appear twice, even if multiple earlier FAAB trades could cover it.
        def eligible(when, amount, w, val):
            return w['when'] > when and w['bid'] <= amount and val >= 0
        weights = [[int(val*100)*(len(received)+1)+1 if eligible(when,amount,w,val) else -1
                    for _,w,val in paid] + [0]*len(received) for when,_,amount in received]
        for (when,tid,amount),j in zip(received,best_assignment(weights)):
            claim = None
            if 0 <= j < len(paid):
                claim_id,w,val = paid[j]
                assert eligible(when,amount,w,val) and claim_id not in used
                used.add(claim_id)
                claim = {'id':claim_id,'name':name(w['pid']),'bid':w['bid'],'points':as_number(val),'date':stamp(w['when'])}
            picks.setdefault(tid,{})[rid] = {'amount':amount,'claim':claim}
    return {'throughWeek':WEEK,'matches':picks,'paidClaims':len(waivers),'creditedClaims':len(used),
            'unattributed':unattributed,'withoutMatchupScore':missing}


if __name__ == '__main__':
    result = capture()
    print(json.dumps(result, ensure_ascii=False, separators=(',', ':')))
    if '--faab-points' in sys.argv:
        print(f"{len(result['matches'])} FAAB trades; {result['creditedClaims']} unique matches from {result['paidClaims']} paid claims; "
              f"{len(result['unattributed'])} unresolved; {len(result['withoutMatchupScore'])} without a weekly score.", file=sys.stderr)
        sys.exit()
    if '--all-points' in sys.argv:
        print(f"{len(result['sides'])} trades, {result['playerWeeks']} scored player-weeks; {len(result['unattributed'])} unresolved; {len(result['withoutMatchupScore'])} without a weekly matchup score.", file=sys.stderr)
        sys.exit()
    print(f"{len(result['trades'])} trades; {len(result['draftPickSwaps'])} pick ownership rows; "
          f"{len(result['unresolved'])} starter ownership exceptions.", file=sys.stderr)

