import React, {useState} from 'react';
import { forecast, guide, issue, median, mickey, mickeyNote, pairs, previews, recaps, record, score, standings, team, wildcard } from '../data/week13Recap2026';
import tradeLedger from '../data/week13Trades2026.json';
import allPointsLedger from '../data/week13TradesAllPoints2026.json';
import faabLedger from '../data/week13TradesFaabPoints2026.json';
import './Week1RecapNewsletter.css';
import './Week3RecapNewsletter.css';
import './Week13RecapNewsletter.css';

const sections = [['overview','Overview'],['recaps','Matchup recaps'],['mickey','Mickey of the Week'],['rooting-guide','Rooting guide'],['week-fourteen','Week 14 picks'],['prediction','Final standings prediction'],['trade-ledger','Hammer vs. Nail']];
const position = (i:number) => String(i+1).padStart(2,'0');
const localCutoff = new Intl.DateTimeFormat('en-US',{dateStyle:'medium',timeStyle:'short',timeZone:'America/New_York'}).format(new Date(issue.capturedAt));
const name = (id:number)=>team(id).manager;
const dateUTC = new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',timeZone:'UTC'});
const tradeDate = (iso:string)=>dateUTC.format(new Date(iso));
const delta = (v:number)=>v === 0 ? '0.00' : `${v > 0 ? '+' : '−'}${score(Math.abs(v))}`;
const biggest = [2,0,1,3,4,5];
type TradeMode = 'all' | 'starts' | 'faab';
type FaabMatch = {amount:number; claim:{id:string;name:string;bid:number;points:number;date:string}|null};
type Trade = typeof tradeLedger.trades[number];
type TradeBoard = {standings:typeof tradeLedger.teams;deals:{trade:Trade;impact:number}[]};
const roundPoints = (v:number) => Math.round(v*100)/100;
const allSides: Record<string, Record<string, {points:number; net:number; players:Record<string, number>}>> = allPointsLedger.sides;
const faabMatches: Record<string, Record<string, FaabMatch>> = faabLedger.matches;
const standardTrades = tradeLedger.trades.filter(t=>!faabMatches[t.id]);
const faabTrades = tradeLedger.trades.filter(t=>faabMatches[t.id]).map(trade=>{
  const seller=trade.sides.find(s=>faabMatches[trade.id][s.rosterId])!;
  const buyer=trade.sides.find(s=>s.rosterId!==seller.rosterId)!;
  const match=faabMatches[trade.id][seller.rosterId];
  const points=allSides[trade.id][buyer.rosterId].points;
  return {trade,seller,buyer,match,points,rate:points/match.amount,player:buyer.incoming[0].name};
}).sort((a,b)=>b.rate-a.rate || b.points-a.points || a.trade.date.localeCompare(b.trade.date));
const tradeBoards = (['all','starts'] as const).reduce((boards,mode)=>{
  const trades = standardTrades.map(trade => {
    if (mode === 'starts') return trade;
    return {...trade,sides:trade.sides.map(side=>{
      const full=allSides[trade.id][side.rosterId];
      return {...side,points:full.points,net:full.net,
        incoming:side.incoming.map(p=>p.playerId!==undefined ? {...p,points:full.players[p.playerId]} : p)};
    })};
  });
  const standings = tradeLedger.teams.map(t=>{
    const totals=trades.reduce((sum,trade)=>{
      const side=trade.sides.find(s=>s.rosterId===t.rosterId);
      if(side){sum.incomingPoints+=side.points;sum.outgoingPoints+=side.points-side.net;sum.tradeCount++;}
      return sum;
    },{incomingPoints:0,outgoingPoints:0,tradeCount:0});
    return {...t,tradeCount:totals.tradeCount,incomingPoints:roundPoints(totals.incomingPoints),outgoingPoints:roundPoints(totals.outgoingPoints),net:roundPoints(totals.incomingPoints-totals.outgoingPoints)};
  }).sort((a,b)=>b.net-a.net);
  const deals = trades.map(trade=>({trade,impact:Math.max(...trade.sides.map(side=>Math.abs(side.net)))}))
    .sort((a,b)=>b.impact-a.impact || b.trade.date.localeCompare(a.trade.date) || a.trade.id.localeCompare(b.trade.id));
  return {...boards,[mode]:{standings,deals}};
},{ } as Record<Exclude<TradeMode,'faab'>,TradeBoard>);
const featuredCount = 3;

const TradeCard = ({deal, rank}: {deal: typeof tradeBoards.all.deals[number]; rank: number}) => {
  const {trade, impact} = deal;
  const sides = [...trade.sides].sort((a,b)=>b.net-a.net);
  return <article className="afl13-deal" data-impact={impact}>
    <details className="afl13-deal-card">
      <summary>
        <span className="afl13-deal-rank">#{rank}</span>
        <span className="afl13-deal-names"><strong>{name(sides[0].rosterId)} vs. {name(sides[1].rosterId)}</strong>
          <small>{impact > 0 ? `${name(sides[0].rosterId)} led on player points` : 'Even on player points'} · {tradeDate(trade.date)}</small>
        </span>
        <span className="afl13-deal-impact"><strong>{score(impact)}</strong><small>pt swing</small></span>
      </summary>
      <div className="afl13-deal-body">
        <p className="afl13-fine">{trade.week ? `Week ${trade.week}` : 'Preseason'}</p>
        <div className="afl13-deal-sides">{sides.map(side=><div key={side.rosterId}>
          <h4>{name(side.rosterId)} · {side.net>0?'Hammer':side.net<0?'Nail':'Even'}</h4>
          <dl className="afl13-deal-totals">
            <div><dt>In</dt><dd>{score(side.points)}</dd></div>
            <div><dt>Out</dt><dd>{score(side.points - side.net)}</dd></div>
            <div><dt>Net</dt><dd>{delta(side.net)}</dd></div>
          </dl>
          <ul>{side.incoming.map((x,i)=><li key={i}><span>{x.name}</span>{x.points!==null && <b>{score(x.points)}</b>}</li>)}</ul>

        </div>)}</div>
      </div>
    </details>
  </article>;
};

const FaabTradeCard = ({deal,rank}:{deal:typeof faabTrades[number];rank:number}) => {
  const {trade,seller,buyer,match,points,rate,player}=deal;
  const claim=match.claim;
  return <article className="afl13-deal afl13-faab-deal" data-rate={rate}>
    <details className="afl13-deal-card">
      <summary>
        <span className="afl13-deal-rank">#{rank}</span>
        <span className="afl13-deal-names"><strong>{player}</strong><small>{name(buyer.rosterId)} paid ${match.amount} · {score(points)} pts</small></span>
        <span className="afl13-deal-impact"><strong>{score(rate)}</strong><small>pts / $</small></span>
      </summary>
      <div className="afl13-deal-body">
        <p className="afl13-fine">{tradeDate(trade.date)} · {name(buyer.rosterId)} bought from {name(seller.rosterId)}</p>
        <div className="afl13-deal-sides">
          <div><h4>{name(buyer.rosterId)} · Player received</h4><p>{player} · <strong>{score(points)} pts</strong></p></div>
          <div><h4>{name(seller.rosterId)} · ${match.amount} FAAB received</h4>
            {claim ? <p>{claim.name} · ${claim.bid} bid on {tradeDate(claim.date)} · <strong>{score(claim.points)} pts</strong> <small>Matched pickup, not confirmed funding</small></p>
              : <p>No eligible pickup matched. FAAB left unvalued.</p>}
          </div>
        </div>
        {claim && <p className="afl13-faab-match"><strong>Points edge:</strong> {points===claim.points?'Even':`${name(points>claim.points?buyer.rosterId:seller.rosterId)} by ${score(Math.abs(points-claim.points))}`}.</p>}
      </div>
    </details>
  </article>;
};

const TradeSection: React.FC = () => {
  const [mode,setMode] = useState<TradeMode>('all');
  const {standings:tradeStandings,deals:rankedDeals} = tradeBoards[mode==='faab'?'all':mode];
  const hammer = tradeStandings[0];
  const nail = tradeStandings[tradeStandings.length-1];
  return (
    <section className="week-one-section" id="trade-ledger" aria-labelledby="w13-trade-title">
      <div className="week-one-section-heading"><p className="week-one-kicker">07 / Trade deadline report</p><h2 id="w13-trade-title">Hammer vs. Nail</h2></div>
      <div id="all-trades" className="afl13-trade-controls">
        <div className="afl13-trade-toggle" role="group" aria-label="Trade scoring view">
          <button type="button" aria-pressed={mode==='all'} onClick={()=>setMode('all')}>All Points</button>
          <button type="button" aria-pressed={mode==='starts'} onClick={()=>setMode('starts')}>Starter Points</button>
          <button type="button" aria-pressed={mode==='faab'} onClick={()=>setMode('faab')}>FAAB Trades</button>
        </div>
        <p className="afl13-fine" aria-live="polite">{mode==='faab'?'One player for FAAB only. Ranked by the points the player produced per dollar paid.':mode==='all'?'Starters and bench. Pure player-for-FAAB deals are in their own tab.':'Actual starts only. Pure player-for-FAAB deals are in their own tab.'} Through Week {tradeLedger.throughWeek}.</p>
      </div>
      {mode==='faab' ? <div className="afl13-trade-list" id="ranked-deals">
        <h3>{faabTrades.length} player-for-FAAB deals</h3>
        <p className="afl13-fine">Best points per dollar first. Tap for the seller’s matched waiver pickup, if any. D/ST waiver pickups don’t count.</p>
        <div className="afl13-deals afl13-featured-deals" aria-label="Three best FAAB values">{faabTrades.slice(0,featuredCount).map((deal,i)=><FaabTradeCard key={deal.trade.id} deal={deal} rank={i+1} />)}</div>
        <details className="afl13-details"><summary>{faabTrades.length-featuredCount} more FAAB deals</summary><div className="afl13-deals afl13-remaining-deals">{faabTrades.slice(featuredCount).map((deal,i)=><FaabTradeCard key={deal.trade.id} deal={deal} rank={i+featuredCount+1} />)}</div></details>
      </div> : <>
      {hammer && nail && <div className="afl13-scorestrip afl13-trade-strip">
        <div><span>Biggest hammer</span><strong>{delta(hammer.net)}</strong><small>{name(hammer.rosterId)} · season net</small></div>
        <div><span>Biggest nail</span><strong>{delta(nail.net)}</strong><small>{name(nail.rosterId)} · season net</small></div>
      </div>}
      <div className="afl13-trade-list" id="ranked-deals">
        <h3>All {rankedDeals.length} trades, ranked by impact</h3>
        <p className="afl13-fine">Biggest swings first. Tap a trade for the players and points.</p>
        <div className="afl13-deals afl13-featured-deals" aria-label="Three biggest trades">{rankedDeals.slice(0, featuredCount).map((deal,i)=><TradeCard key={deal.trade.id} deal={deal} rank={i+1} />)}</div>
        <details className="afl13-details"><summary>{rankedDeals.length-featuredCount} more trades · biggest to smallest</summary>
          <div className="afl13-deals afl13-remaining-deals">{rankedDeals.slice(featuredCount).map((deal,i)=><TradeCard key={deal.trade.id} deal={deal} rank={i+featuredCount+1} />)}</div>
        </details>
      </div>
      <div className="afl13-team-totals"><div className="afl13-table-scroll"><table className="afl13-trades"><caption>Season trade scoreboard · {mode==='all'?'all points':'starter points'}</caption><thead><tr><th scope="col">Manager</th><th scope="col">In</th><th scope="col">Out</th><th scope="col">Net</th><th scope="col">Call</th></tr></thead><tbody>{tradeStandings.map(t=><tr key={t.rosterId}><th scope="row">{name(t.rosterId)}</th><td>{score(t.incomingPoints)}</td><td>{score(t.outgoingPoints)}</td><td>{delta(t.net)}</td><td>{!t.tradeCount?'No trades':t.net>0?'Hammer':t.net<0?'Nail':'Even'}</td></tr>)}</tbody></table></div></div>
      <details className="afl13-details"><summary>Starter-points highlights from the booth</summary><ul className="afl13-booth-calls">
        <li><strong>The headliner:</strong> Christian Watson (235.40) and RJ Harvey (74.80) made the Garden’s August swap a 181.20-point win. DJ Moore and TreVeyon Henderson put 129.00 back on GarVeen’s side.</li>
        <li><strong>The rematch with receipts:</strong> Ankith’s eight-player swap with Abhishek is +78.10 so far. Tetairoa McMillan put up 156.90 for the new club; the two managers meet with a playoff berth in play.</li>
      </ul></details></>}
      <details className="afl13-details"><summary>How we counted it</summary><ul>
        <li>All Points uses Sleeper’s recorded scoring for each player week, even when the player sat. Starter Points counts only actual starts. Neither uses projections or best-ball lineups.</li>
        <li>The FAAB Trades tab ranks the acquired player’s total points per dollar. For the seller, we show a best eligible paid pickup after the trade, at or below the FAAB received. When deals compete for the same pickup, the matches maximize combined points without reusing a claim. D/ST pickups are excluded; direct D/ST trades are unchanged.</li>
        <li>Pickup points count while that player remained with the claiming team, through Week 13. Sleeper records what was paid, not which dollars funded it. Unmatched FAAB is left unvalued.</li>
        <li>Main tab totals omit pure player-for-FAAB deals. In is what incoming players scored for you, Out is what outgoing players scored for the other side, and Net is the difference.</li>
        {tradeLedger.notes.slice(1).filter(n=>!n.startsWith('Sleeper draft-pick ownership rows')).map(n=><li key={n}>{n}</li>)}
      </ul></details>
    </section>
  );
};

const Week13RecapNewsletter: React.FC = () => (
  <main className="week-one-issue week-three-issue afl-week13" id="issue-top"><div className="week-one-paper">
    <header className="week-one-masthead">
      <a href="/newsletters" className="week-one-archive-link">← All editions</a>
      <p className="week-one-kicker">The last Sunday before the brackets bite.</p><h1>The Amberwood Times</h1>
      <div className="week-one-edition"><span>2026 · Week 13 Recap</span><span>Regular-season finale preview</span><strong>Week 14 · One to play</strong></div>
    </header>
    <nav className="week-one-contents" aria-label="Newsletter sections">{sections.map(([id,label],i)=><a key={id} href={`#${id}`}><span>{position(i)}</span> {label}</a>)}</nav>
    <section className="week-one-overview" id="overview" aria-labelledby="w13-overview">
      <p className="week-one-kicker">01 / Opening call</p><h2 id="w13-overview">Fifty on Monday. One week to go.</h2>
      <p className="week-one-lead">Pranav J ran up 50.00 on Monday night to steal a win from Ankith. Sahil’s Jet put up the week’s biggest score and widened his lead in the points race outside the five. And Sahit’s win means all three teams in the basement have a reason to keep both scoreboards on.</p>
      <div className="afl13-scorestrip">
        <div><span>No. 1 seed race</span><strong>2.34</strong><small>PF between Anudeep and Pranav J, both 11–2</small></div>
        <div><span>Points wildcard</span><strong>{score(wildcard[0].pf)}</strong><small>{wildcard[0].manager} leads outside the five</small></div>
        <div><span>Toilet Bowl cut</span><strong>3 at 4–9</strong><small>Two bottom-two byes, one way out in the normal bracket</small></div>
      </div>
      <p className="afl13-jump"><a href="#rooting-guide">Find your Week 14 rooting guide ↓</a></p>
    </section>
    <section className="week-one-section" id="recaps" aria-labelledby="w13-recaps">
      <div className="week-one-section-heading"><p className="week-one-kicker">02 / Six matchup recaps</p><h2 id="w13-recaps">Roll the tape.</h2></div>
      <nav className="week-one-matchup-links" aria-label="Jump to matchup">{biggest.map(i=><a key={i} href={`#recap-${i+1}`}>{pairs[i].map(t=>t.manager).join(' / ')}</a>)}</nav>
      <div className="week-one-recaps">{biggest.map(i=>{
        const card = recaps[i];
        return <article className="week-one-recap" id={`recap-${i+1}`} key={i}>
          <header><div className="week-one-card-meta"><span>{card.title}</span><b>Final</b></div>
          <h3 className="week-one-versus">{pairs[i][0].manager} <span>vs</span> {pairs[i][1].manager}</h3>
          <div className="week-one-scoreboard" aria-label="Final score">{pairs[i].map((t,j)=><div key={t.id} className={j===0?'week-one-winner':undefined}><div><strong>{t.teamName}</strong><span>{t.manager} · {record(t)}</span></div><b>{score(t.points)}</b></div>)}</div></header>
          <p className="week-one-recap-summary">{card.lead}</p>
          <div className="week-one-xfactor"><span className="week-one-kicker">The X-factor</span><h4>{card.x}</h4><p>{card.xNote}</p></div>
          <div className="week-one-lowlight"><h4>The lowlight</h4><p>{card.low}</p></div>
        </article>;
      })}</div>
    </section>
    <section className="week-one-section week-three-mickey" id="mickey" aria-labelledby="w13-mickey">
      <div className="week-one-section-heading"><p className="week-one-kicker">03 / The schedule’s favorite</p><h2 id="w13-mickey">Mickey of the Week</h2></div>
      <article className="week-three-mickey-card"><h3>{mickey.manager} · {score(mickey.points)} pts</h3><p>{mickeyNote} The league median was {score(median)}.</p></article>
    </section>
    <section className="week-one-section" id="rooting-guide" aria-labelledby="w13-guide">
      <div className="week-one-section-heading"><h2 id="w13-guide">Week 14 Rooting Guide</h2></div>
      <details className="afl13-details afl13-guide-rules">
        <summary>Playoff &amp; Toilet Bowl rules</summary>
        <ul className="afl13-guide-list">
          <li><strong>Playoffs:</strong> Five by record; points for (PF) breaks record ties. Top two get byes. The highest PF outside the top five is the No. 6 wildcard.</li>
          <li><strong>Toilet Bowl:</strong> The bottom two non-playoff teams get the bad bye: no shot at 1.01, best finish ninth, and a shorter path to the 20–10–5. The other four play for 1.01.</li>
          <li><strong>Points ticker:</strong> Gaps are through Week 13. Matching a gap only ties on PF. Swings over 120 are omitted.</li>
          <li><strong>Tied games:</strong> Rank by win percentage before PF. The win/loss paths below assume decisive results unless noted.</li>
        </ul>
      </details>
      <nav className="afl13-team-nav" aria-label="Jump to your rooting guide">{standings.map(t=><a key={t.id} href={`#root-team-${t.id}`}>{t.manager}</a>)}</nav>
      <div className="afl13-guide-grid">{standings.map(t=>{
        const c = guide[t.id];
        return <article className="afl13-guide" key={t.id} id={`root-team-${t.id}`}>
          <div className="afl13-guide-meta"><span>{c.lane}</span><span>{record(t)} · {score(t.pf)} PF</span></div>
          <h3>{t.manager}</h3><p className="afl13-team-name">{t.teamName}</p>
          <div className="afl13-root-block afl13-root-for">
            <h4>Root for</h4>
            <ul className="afl13-guide-list">{c.for.map(item=><li key={item}>{item}</li>)}</ul>
          </div>
          <div className="afl13-root-block afl13-root-against">
            <h4>Root against</h4>
            <ul className="afl13-guide-list">{c.against.map(item=><li key={item}>{item}</li>)}</ul>
          </div>
          {c.points && <div className="afl13-root-block afl13-pf">
            <h4>Points ticker</h4>
            <ul className="afl13-guide-list">{c.points.map(item=><li key={item}>{item}</li>)}</ul>
          </div>}
        </article>;
      })}</div>
    </section>
    <section className="week-one-section" id="week-fourteen" aria-labelledby="w13-preview">
      <div className="week-one-section-heading"><p className="week-one-kicker">05 / Week 14 preview</p><h2 id="w13-preview">The final six games.</h2></div>
      <p>★ Every matchup touches a cut line. Arizona and Dallas are on bye. Injury notes reflect what was known at press time; these are picks, not confirmed lineups.</p>
      <div className="week-one-previews">{previews.map(p=><article className="week-one-preview afl13-critical" key={p.home}>
        <p className="week-one-kicker">★ {name(p.home)} vs. {name(p.away)}</p><h3>{p.title}</h3><p>{p.note}</p>
        <div className="week-one-pick"><strong>Booth pick: {name(p.homePts>p.awayPts?p.home:p.away)} {Math.max(p.homePts,p.awayPts)}–{Math.min(p.homePts,p.awayPts)}</strong></div>
      </article>)}</div>
    </section>
    <section className="week-one-section" id="prediction" aria-labelledby="w13-predict">
      <div className="week-one-section-heading"><p className="week-one-kicker">06 / Projected regular-season finish</p><h2 id="w13-predict">Amberwood AI’s Prediction</h2></div>
      <p>Regular-season rank by projected record and PF. Playoff seeds are marked separately so the points wildcard can jump the record line.</p>
      <ol className="afl13-ranks">{forecast.rows.map(t=>{
        const seed=forecast.seeds.findIndex(s=>s.id===t.id)+1;
        const bowlBye=forecast.byes.some(s=>s.id===t.id);
        const badge=seed>0?(seed<3?`Seed ${seed} · Bye`:seed===6?'Seed 6 · Wildcard':`Seed ${seed} · Playoffs`):bowlBye?'Toilet Bowl bye':'Plays for 1.01';
        return <li key={t.id}><span>{t.manager}</span><strong>{record(t)}</strong><small className={seed===6?'afl13-wild-badge':undefined}>{badge}</small></li>;
      })}</ol>
    </section>
    <TradeSection />
    <footer className="week-one-footer">
      <p>League snapshot: {localCutoff} ET. <a href={issue.sources.w13}>Week 13 results</a> · <a href={issue.sources.w14}>Week 14 fixtures</a> · <a href="https://www.nfl.com/schedules/2026/by-week/week-14">NFL Week 14 schedule</a> · <a href="https://support.sleeper.com/en/articles/2203518-how-do-playoff-teams-get-determined">Sleeper standings tiebreakers</a>.</p>
      <p>Injury checks: <a href="https://www.detroitlions.com/news/key-questions-what-are-the-injury-updates-coming-out-of-sunday-s-win-over-falcons-sewell-gibbs-wagner">Lions</a> · <a href="https://www.commanders.com/news/final-thoughts-positive-updates-on-jayden-daniels">Commanders</a> · <a href="https://www.chicagobears.com/news/injury-update">Bears</a> · <a href="https://www.jaguars.com/news/in-and-out-2026-week-13-washington-strange-and-tuten-inactive-for-jaguars-vs-bears">Jaguars</a>. Monday recap: <a href="https://www.seahawks.com/news/seahawks-208-rushing-yards-against-cowboys-leads-to-dominant-win-on-monday-night">Seahawks game report</a>.</p>
      <div><a href="/newsletters/week12-recap">Read the Week 12 recap</a><a href="#issue-top">Back to top ↑</a></div>
    </footer>
  </div></main>
);
export default Week13RecapNewsletter;
