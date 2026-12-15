import React from 'react';
import issue from '../data/week14Finale2026.json';
import {awardGroups} from '../data/week14Amberwoods2026';
import './Week1RecapNewsletter.css';
import './Week3RecapNewsletter.css';
import './Week14FinaleNewsletter.css';

const n=(v:number)=>v.toLocaleString('en-US',{minimumFractionDigits:2, maximumFractionDigits:2});
const team=(id:number)=>issue.standings.find(t=>t.id===id)!;
const record=(id:number)=>{const t=team(id);return `${t.wins}–${t.losses}`;};
const sections=[['field','Playoff field'],['recaps','Week 14 recaps'],['mickey','Mickey of the Week'],['superlatives','Season superlatives'],['toilet-bowl','Toilet Bowl'],['predictions','Bracket predictions'],['standings','Final standings']];
const stories = [
 {game:1, title:'One kick short of a miracle', lead:'Chuba Hubbard dropped 41.50 in the early window, and Pranav P put 162.76 in the clubhouse. Matthew Golden’s 25.40 on Sunday night left Anudeep needing 8.29 from Cam Little on Monday. He got 7.00. Pranav P wins the tightest game of the entire season; Anudeep still takes the top seed.', replay:'Little was this close to a big finish. Sione Vaki’s 6.40 left the kicker trying to make up the difference.'},
 {game:4, title:'Olave Garden’s late seating', lead:'Jameson Williams put 33.50 on the board for Abhiram and Roshik still trailed by 28.46 before Sunday night. Then Josh Jacobs and Christian Watson served up 34.90 together. Chris Boswell and Pat Freiermuth each added 9.20 on Monday, so the 6.44-point lead never budged.', replay:'Audric Estime chipped in 0.80. With a playoff seat on the line, that’s putting a single breadstick on the table.'},
 {game:6, title:'Jeanty Morgan Chase closes the deal', lead:'Jared Goff (25.84), Tetairoa McMillan (18.10) and Harold Fannin Jr. (16.50) gave Ankith 60.44 in the early window. The win took care of his side of the deal. Roshik’s Sunday-night swing took care of the other, and a week after getting walked off on Monday, Ankith is in.', replay:'Brock Purdy and Chase Brown combined for 40.48. Mike Evans put up 2.80 and Rashee Rice 5.50. Zero Dark Purdy got top billing; the receivers barely made the credits.'},
 {game:5, title:'The Jet clears the runway', lead:'With Dak Prescott and George Pickens on bye, Cam Ward delivered 20.54. Isaiah Likely and Zach Charbonnet added 36.50 in the late window. James Cook’s 26.70 kept Aditya on the screen Sunday night, but Sahil took a 24.32-point lead into Monday and landed the wild card.', replay:'Brandon Aiyuk’s slot came back with a 0.00. James Cook can carry dinner, but somebody else has to bring a plate.'},
 {game:2, title:'GarVeen goes prime time', lead:'Jaxon Smith-Njigba hit 45.60, the biggest started score of the week, and Taaha still needed a Monday rescue. Josh Allen, DJ Moore and Dalton Kincaid had already stacked 61.94 for GarVeen on Sunday night. Jakobi Meyers and Trevor Lawrence got 31.00 back on Monday; the hole was 54.24.', replay:'Meyers put up 23.80 and Lawrence 7.20 in the same game. Trevor had the aux cord and somehow Jakobi was still the only one playing music.'},
 {game:3, title:'Sahit takes the upset in the late window', lead:'Tony Pollard and Cade Otton opened with 46.30 for Pranav J, but Anthony Richardson Sr. (24.50) kept Sahit within reach. Khalil Shakir and Tucker Kraft put up 30.00 on Sunday night to flip a 26.66 deficit into a 3.34 win. Pranav J’s earlier body of work still earned the second seed.', replay:'DeVonta Smith’s slot had a 0.00 and Jordan Love’s 29.28 stayed on the bench. The best seat in the house had a restricted view of the starting lineup.'},
];
const entrants = [
 [1,'55.16','Fantasy points per game from Jahmyr Gibbs and Joe Burrow when both started.','Everybody has to go through Jahmyrica.','Anudeep is already in the semis. The shortest route to the trophy: let Gibbs and Burrow build the lead, then use Drake London and Travis Kelce to make it stick. Against a wild-card team like Sahil, the danger is giving a boom lineup a one-player game to steal.'],
 [12,'50.89','Points per game from Jordan Love and CeeDee Lamb in their three shared starts.','Put the ball in CeeDee’s hands.','Pranav J gets a bye, then needs two wins. Get CeeDee Lamb back in the featured role and nail the Jordan Love–C.J. Stroud call. Love left 29.28 on the bench in Week 14; that’s the kind of decision that can end a playoff run.'],
 [3,'439.70','Combined starting points from Chris Olave and Christian Watson in their 12 shared starts.','Make the Jet play from behind.','Start by beating Sahil, then knock off a bye seed and win the final. Olave sets the pace; Watson and Josh Jacobs can land the late punch. If Bijan Robinson has the backfield humming too, Roshik won’t need another one-score escape.'],
 [7,'53.53','Points per game from Chuba Hubbard and Christian McCaffrey in their six shared starts.','Make them stop the run. Twice.','First up is Ankith, who won the regular-season meeting. McCaffrey gets the opening shot Thursday; Hubbard can answer Sunday. If both backs deliver, Pranav P can win the rematch. Then it’s the same assignment twice: make the other team’s receivers catch up to your backs.'],
 [4,'38.26','Combined points per game from Ja’Marr Chase and Tetairoa McMillan in their nine shared starts.','Turn the rematch into a track meet.','Beat Pranav P again, then get through a rested seed and the final. Chase and McMillan are the quickest way to force the Super O-Marion Bros to chase points instead of sitting on their backfield. If both hit and Harold Fannin Jr. wins the tight-end slot, the No. 5 seed has the firepower to take all three.'],
 [6,'446.22','Total starting points from Dak Prescott and George Pickens over 12 shared starts.','Get the Jet airborne before the runway runs out.','Start with Roshik, then take on a top seed before the title game. Dak and Pickens are off bye for Dallas–L.A.; if the stack hits, Justin Jefferson and Isaiah Likely can turn a lead into a blowout. If it doesn’t, someone else has to find the points before Olave Garden closes the kitchen.'],
] as const;
const playoffPicks = [
 {round:'Week 15 · Opening round',games:[['Sahil','over Roshik','Two Dallas starters are off bye; Sahil averaged 160.60 over the last five.'],['Pranav P','over Ankith','Five-week scoring edge, 157.34 to 120.96. Thursday’s McCaffrey gives the Super O-Marion Bros an early swing.']]},
 {round:'Week 16 · Semifinals',games:[['Anudeep','over Sahil','The league-best 149.67 season average comes with the only 115-plus floor in the field.'],['Pranav P','over Pranav J','An upset on form: 157.34 over the last five to Pranav J’s 141.73.']]},
 {round:'Week 17 · Championship',games:[['Anudeep','over Pranav P','The rematch. Anudeep’s 112–42 all-play record wins the booth’s tiebreaker after that 1.28-point Week 14 loss.']]},
];
const toiletPicks = [
 {round:'Week 15 · Opening round',games:[['Abhiram','over Abhishek','Season scoring favors Abhiram by 18.09 a week. Trey McBride is off bye.'],['Gary & Naveen','over Aditya','GarVeen averaged 126.23 over the last five; Aditya averaged 109.93.']]},
 {round:'Week 16 · Survival forecast',games:[['Abhishek and Aditya','picked to escape','The two teams coming off losses rebound in the booth’s draw; the bye teams are my last-place finalists.']]},
 {round:'Projected · Draft-pick final',games:[['Gary & Naveen','over Abhiram','Josh Allen, Jonathan Taylor and Amon-Ra St. Brown give GarVeen the edge.']]},
 {round:'Projected · Last-place game',games:[['Taaha','over Sahit','The booth has both bye teams falling into the last-place game. Taaha scored 346.94 more points across the season. Our last-place pick: Sahit.']]},
];
const Forecast=({name,rounds}:{name:string,rounds:typeof playoffPicks})=><article className="finale-bracket"><h3>{name}</h3>{rounds.map(r=><div className="finale-round" key={r.round}><p className="week-one-kicker">{r.round}</p>{r.games.map(([pick,match,why])=><div className="finale-pick" key={pick}><strong>{pick}</strong> <span>{match}</span><p>{why}</p></div>)}</div>)}</article>;
const cards = [
 ['toilet','Abhiram vs. Abhishek','Two tickets to a revenge game','Abhishek took Week 5, 128.58–104.42. This time Abhiram brings a 33.50-point Jameson Williams game and a 6.44-point playoff miss into the booth. Abhishek needs more than Brock Purdy and Chase Brown doing the heavy lifting.'],
 ['toilet','Aditya vs. Gary & Naveen','Can the Biryanis run it back?','Aditya took Week 11, 115.66–90.06. GarVeen just put up 157.64 behind Allen, St. Brown and Taylor. Aditya has James Cook coming off 26.70, but this rematch looks nothing like the box score from November.'],
] as const;
const SectionHeading=({tag,title}:{tag:string,title:string})=><div className="week-one-section-heading"><p className="week-one-kicker">{tag}</p><h2>{title}</h2></div>;
const ToiletMatchCards=()=><div className="week-one-previews">{cards.map(([,name,title,body])=><article className="week-one-preview" key={name}><p className="week-one-kicker">{name}</p><h3>{title}</h3><p>{body}</p></article>)}</div>;

export default function Week14FinaleNewsletter(){
 return <main className="week-one-issue week-three-issue afl-finale" id="issue-top"><div className="week-one-paper">
  <header className="week-one-masthead">
   <a href="/newsletters" className="week-one-archive-link">← All editions</a>
   <p className="week-one-kicker">Final whistle edition</p><h1>The Amberwood Times</h1>
   <div className="week-one-edition"><span>2026 · Week 14 recap</span><span>December 15, 2026</span><strong>Regular-season finale</strong></div>
  </header>
  <nav className="week-one-contents" aria-label="Newsletter sections">{sections.map(([id,label],i)=><a key={id} href={'#'+id}><span>0{i+1}</span>{label}</a>)}</nav>
  <section className="week-one-overview" aria-labelledby="finale-headline">
   <p className="week-one-kicker">Live from the Amberwood booth</p><h2 id="finale-headline">The clock hit zero.<br/>The lights got brighter.</h2>
   <p className="week-one-lead">Cam Little’s last kick left Pranav P ahead by 1.28. Two Packers flipped Roshik’s game on Sunday night and opened the door for Ankith. Sahil flew in with the wild card. Fourteen weeks later, here are the six teams playing for the banner.</p>
   <div className="finale-stat-strip"><div><b>1.28</b><span>Closest game all season</span></div><div><b>2,095.38</b><span>Anudeep’s league-leading PF</span></div><div><b>1,922.64</b><span>Sahil’s wild-card PF</span></div></div>
  </section>
  <section className="week-one-section" id="field">
   <SectionHeading tag="01 / Cue the introductions" title="Your playoff field." />
   <div className="finale-grid">{entrants.map(([id,stat,detail,title,body],i)=><article className="finale-ticket" key={id}>
    <p className="week-one-kicker">No. {i+1} · {i<2?'First-round bye':i===5?'Wild card':record(id)}</p>
    <h3>{team(id).manager}</h3>
    <div className="finale-profile-stat"><strong>{stat}</strong><p>{detail}</p></div>
    <p className="week-one-kicker finale-road-label">Championship preview</p>
    <h4>{title}</h4><p>{body}</p>
   </article>)}</div>
  </section>
  <section className="week-one-section" id="recaps">
   <SectionHeading tag="02 / Six finals" title="Roll the tape." />
   <div className="week-one-recaps">{stories.map(s=>{
    const ids=issue.games[String(s.game) as keyof typeof issue.games];
    return <article className="week-one-recap" key={s.game}><header><div className="week-one-card-meta"><span>Week 14</span><b>Final</b></div><h3>{s.title}</h3><div className="week-one-scoreboard" aria-label="Final score">{ids.map((id,i)=><div className={i===0?'week-one-winner':undefined} key={id}><div><strong>{team(id).team}</strong><span>{team(id).manager}</span></div><b>{n(team(id).week14)}</b></div>)}</div></header><p className="week-one-recap-summary">{s.lead}</p><div className="week-one-lowlight"><h4>Booth roast</h4><p>{s.replay}</p></div></article>;
   })}</div>
  </section>
  <section className="week-one-section week-three-mickey" id="mickey">
   <SectionHeading tag="03 / The schedule’s favorite" title="Mickey of the Week" />
   <article className="week-three-mickey-card"><h3>Sahit · 118.80 points</h3><p>Ninth in scoring, first in getting exactly the opponent he needed. Sahit would’ve beaten only three other lineups this week, and one of them belonged to an 11-win team. Khalil Shakir and Tucker Kraft came through in prime time; the schedule gets a game ball, too.</p></article>
  </section>
  <section className="week-one-section" id="superlatives">
   <SectionHeading tag="04 / Regular-season superlatives" title="The Amberwoods" />
   <figure className="finale-trophy-banner"><img src="/newsletters/amberwoods-2026.webp" width="1200" height="800" alt="Illustrated gold football trophy and two medallions under stadium lights" /><figcaption>The hardware and the receipts.</figcaption></figure>
   {awardGroups.map((group,idx)=><React.Fragment key={group.title}>
    <h3 className="finale-award-subtitle">{group.title} <span>{String(group.awards.length).padStart(2,'0')}</span></h3>
    <div className="finale-grid">{group.awards.map(({title,winner,stat,body,pending})=><article className={`finale-award ${idx===1?'finale-player-award':''} ${pending?'finale-award-pending':''}`} key={title}>
     <span className="finale-medal" aria-hidden="true">{group.medal}</span><p className="week-one-kicker">{winner}</p><h4>{title}</h4><strong className="finale-stat">{stat}</strong><p>{body}</p>
    </article>)}</div>
   </React.Fragment>)}
   <p className="finale-method">Through Week 14. All-play compares each weekly score against all 11 opponents. Wire additions include successful claims and direct adds. Draft grades average each pick’s scoring percentile against other drafted players at his position (QB/RB/WR/TE); the bust looks at non-keepers in Rounds 1–3. Trade net counts all points with the receiving team, excluding player-for-FAAB-only deals.</p>
  </section>
  <section className="week-one-section" id="toilet-bowl">
   <SectionHeading tag="05 / Pull up a seat" title="The Toilet Bowl" />
   <p className="week-one-lead">The chase for next year’s head start begins here. Gary &amp; Naveen arrive off a 157.64-point statement; Abhiram comes in with a playoff-sized grudge. On the other side of the bracket, Sahit has to watch his upset win turn into a bye, and Taaha just put up 134.40 in a loss. Nobody wants their Sunday highlights used as evidence in the group chat.</p>
   <ToiletMatchCards/>
   <div className="finale-bye"><strong>On bye:</strong> Sahit and Taaha.</div>
  </section>
  <section className="week-one-section" id="predictions">
   <SectionHeading tag="06 / The booth’s picks" title="Amberwood AI’s Prediction" />
   <div className="finale-grid"><Forecast name="Championship bracket" rounds={playoffPicks}/><Forecast name="Toilet Bowl bracket" rounds={toiletPicks}/></div>
  </section>
  <section className="week-one-section" id="standings">
   <SectionHeading tag="07 / The final board" title="Final standings &amp; seeds" />
   <ol className="finale-standings">{issue.standings.map((t,i)=><li className={i===5?'finale-wild':undefined} key={t.id}><span className="finale-place">{i+1}</span><div><strong>{t.manager}</strong><small>{i<2?'Playoff bye':i===5?'Points wild card':i<5?'Playoffs':i>9?'Toilet Bowl bye':'Toilet Bowl'}</small></div><strong>{record(t.id)}</strong><span>{n(t.pf)} <small>PF</small></span></li>)}</ol>
  </section>
  <aside className="finale-signoff"><p className="week-one-kicker">One last call from the booth</p><p>Fourteen weeks and 84 games, and Amberwood still needed a Packers night game and a Monday-night kicker to finish the story. To the six who made it: you earned the lights. To the six on the other side: you’ve still got a game worth winning. See you at kickoff.</p></aside>
  <footer className="week-one-footer"><p>Box scores and standings: <a href="https://sleeper.com/leagues/1354521952483573760">Amberwood on Sleeper</a>. <a href="https://www.nfl.com/schedules/2026/by-week/week-14">NFL Week 14</a>.</p><div><a href="/newsletters/week13-recap">Read the Week 13 issue</a><a href="#issue-top">Back to top ↑</a></div></footer>
 </div></main>;
}
