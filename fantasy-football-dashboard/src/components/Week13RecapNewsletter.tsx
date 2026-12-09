import React from 'react';
import { forecast, guide, issue, median, mickey, mickeyNote, pairs, previews, recaps, record, score, standings, team, wildcard } from '../data/week13Recap2026';
import tradeLedger from '../data/week13Trades2026.json';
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
const tradeStandings = [...tradeLedger.teams].sort((a,b)=>b.net-a.net);
const hammer = tradeStandings[0];
const nail = tradeStandings[tradeStandings.length-1];
const swing = tradeLedger.trades.flatMap(t=>t.sides.map(s=>({trade:t, side:s}))).sort((a,b)=>b.side.net-a.side.net)[0];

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
      <div className="week-one-section-heading"><p className="week-one-kicker">04 / The main event</p><h2 id="w13-guide">Who do I root for?</h2></div>
      <div className="afl13-rules">
        <article><h3>The playoff cut</h3><p>Five by record, with points for (PF) breaking record ties. Seeds 1 and 2 get byes. Then the highest-scoring team <em>outside</em> those five gets seed 6, whatever its record.</p></article>
        <article><h3>The Toilet Bowl cut</h3><p>Of the six non-playoff teams, the bottom two get the bad kind of bye: no shot at 1.01, best possible finish ninth, and a shorter road to the 20–10–5. The other four play for next year’s first pick.</p></article>
      </div>
      <p className="afl13-fine">PF gaps are cumulative-season gaps entering Week 14. Matching a listed gap exactly only ties on points. “Normal bracket” means Taaha, Gary &amp; Naveen, and Sahit all miss the wildcard; if one grabs it, remove that team before finding the bottom two. Week 14 win/loss paths below assume decisive games unless noted. On a tie, rank by win percentage before PF; an 8–5–1 record beats 8–6, and 7–6–1 beats 7–7.</p>
      <nav className="afl13-team-nav" aria-label="Jump to your rooting guide">{standings.map(t=><a key={t.id} href={`#root-team-${t.id}`}>{t.manager}</a>)}</nav>
      <div className="afl13-guide-grid">{standings.map(t=>{
        const c = guide[t.id];
        return <article className="afl13-guide" key={t.id} id={`root-team-${t.id}`}>
          <div className="afl13-guide-meta"><span>{c.lane}</span><span>{record(t)} · {score(t.pf)} PF</span></div>
          <h3>{t.manager}</h3><p className="afl13-team-name">{t.teamName}</p><p className="afl13-hook">{c.hook}</p>
          <p><strong>Root for:</strong> {c.plan}</p><p><strong>If it breaks the other way:</strong> {c.watch}</p><p className="afl13-pf"><strong>Points ticker:</strong> {c.points}</p>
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
    <section className="week-one-section" id="trade-ledger" aria-labelledby="w13-trade-title">
      <div className="week-one-section-heading"><p className="week-one-kicker">07 / Trade deadline report</p><h2 id="w13-trade-title">Hammer vs. Nail</h2></div>
      <p>Who got the points that actually hit the scoreboard? Hammer means positive net starter points through Week {tradeLedger.throughWeek}; Nail means negative. This grades what the trades delivered so far, not who wins in the long run.</p>
      {hammer && nail && swing && <div className="afl13-scorestrip afl13-trade-strip">
        <div><span>Biggest hammer</span><strong>{delta(hammer.net)}</strong><small>{name(hammer.rosterId)} · net across all deals</small></div>
        <div><span>Biggest nail</span><strong>{delta(nail.net)}</strong><small>{name(nail.rosterId)} · net across all deals</small></div>
        <div><span>Biggest single hit</span><strong>{delta(swing.side.net)}</strong><small>{name(swing.side.rosterId)} · {tradeDate(swing.trade.date)}</small></div>
      </div>}
      <ul className="afl13-booth-calls">
        <li><strong>The headliner:</strong> Christian Watson (235.40) and RJ Harvey (74.80) made the Garden’s August swap a 181.20-point win. DJ Moore and TreVeyon Henderson put 129.00 back on GarVeen’s side.</li>
        <li><strong>The rematch with receipts:</strong> Ankith’s eight-player swap with Abhishek is +78.10 so far. Tetairoa McMillan put up 156.90 for the new club; the two managers meet with a playoff berth in play.</li>
        <li><strong>The $5 special:</strong> Pranav J bought Jordan Love for $5 FAAB. That’s 81.46 starter points. Love’s already paid for the concession stand.</li>
      </ul>
      <div className="afl13-table-scroll"><table className="afl13-trades"><caption>Season trade scoreboard · starter points</caption><thead><tr><th scope="col">Manager</th><th scope="col">In</th><th scope="col">Out</th><th scope="col">Net</th><th scope="col">Call</th></tr></thead><tbody>{tradeStandings.map(t=><tr key={t.rosterId}><th scope="row">{name(t.rosterId)}</th><td>{score(t.incomingPoints)}</td><td>{score(t.outgoingPoints)}</td><td>{delta(t.net)}</td><td>{!t.tradeCount?'No trades':t.net>0?'Hammer':t.net<0?'Nail':'Even'}</td></tr>)}</tbody></table></div>
      <details className="afl13-details"><summary>Every trade · {tradeLedger.trades.length} deals</summary>
      <div className="afl13-deals">{tradeLedger.trades.map(trade=><article key={trade.id}><h3>{trade.sides.map(s=>name(s.rosterId)).join(' / ')}</h3><p className="afl13-fine">{tradeDate(trade.date)} · {trade.week ? `Week ${trade.week}` : 'Preseason'}</p><ul>{trade.sides.map(side=><li key={side.rosterId}><strong>{name(side.rosterId)}:</strong> {side.incoming.map(x=>x.points===null?x.name:`${x.name} ${score(x.points)}`).join(', ') || 'No incoming assets recorded'}. <b>{score(side.points)} in · {score(side.points - side.net)} out · {delta(side.net)} net · {side.net>0?'Hammer':side.net<0?'Nail':'Even'}</b></li>)}</ul></article>)}</div>
      </details>
      <details className="afl13-details"><summary>Draft-pick moves · separate from the team grades</summary>
        <p className="afl13-fine">Sleeper shows which way the picks moved, but doesn’t preserve full offline packages. These are ownership moves, not additional scored trades.</p>
        <ul>{tradeLedger.draftPickSwaps.map((p,i)=><li key={i}>
          {p.season} {p.pickNo ? `pick No. ${p.pickNo}` : `round ${p.round}`} ({name(p.originalRosterId)}’s slot): {name(p.fromRosterId)} → {name(p.toRosterId)}
          {p.name && p.points!==null ? ` · ${p.name}, ${score(p.points)} starter points` : ' · no verified starter-point value'}.
        </li>)}</ul>
      </details>
      <details className="afl13-details"><summary>How we counted it</summary><ul>{tradeLedger.notes.map(n=><li key={n}>{n}</li>)}</ul></details>
    </section>
    <footer className="week-one-footer">
      <p>League snapshot: {localCutoff} ET. <a href={issue.sources.w13}>Week 13 results</a> · <a href={issue.sources.w14}>Week 14 fixtures</a> · <a href="https://www.nfl.com/schedules/2026/by-week/week-14">NFL Week 14 schedule</a> · <a href="https://support.sleeper.com/en/articles/2203518-how-do-playoff-teams-get-determined">Sleeper standings tiebreakers</a>.</p>
      <p>Injury checks: <a href="https://www.detroitlions.com/news/key-questions-what-are-the-injury-updates-coming-out-of-sunday-s-win-over-falcons-sewell-gibbs-wagner">Lions</a> · <a href="https://www.commanders.com/news/final-thoughts-positive-updates-on-jayden-daniels">Commanders</a> · <a href="https://www.chicagobears.com/news/injury-update">Bears</a> · <a href="https://www.jaguars.com/news/in-and-out-2026-week-13-washington-strange-and-tuten-inactive-for-jaguars-vs-bears">Jaguars</a>. Monday recap: <a href="https://www.seahawks.com/news/seahawks-208-rushing-yards-against-cowboys-leads-to-dominant-win-on-monday-night">Seahawks game report</a>.</p>
      <div><a href="/newsletters/week12-recap">Read the Week 12 recap</a><a href="#issue-top">Back to top ↑</a></div>
    </footer>
  </div></main>
);
export default Week13RecapNewsletter;
