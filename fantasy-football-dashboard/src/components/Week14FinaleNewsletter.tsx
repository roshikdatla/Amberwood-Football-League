import React from 'react';
import issue from '../data/week14Finale2026.json';
import {awardGroups,lineupRankings} from '../data/week14Amberwoods2026';
import './Week1RecapNewsletter.css';
import './Week3RecapNewsletter.css';
import './Week14FinaleNewsletter.css';

const n=(v:number)=>v.toLocaleString('en-US',{minimumFractionDigits:2, maximumFractionDigits:2});
const team=(id:number)=>issue.standings.find(t=>t.id===id)!;
const record=(id:number)=>{const t=team(id);return `${t.wins}–${t.losses}`;};
const sections=[['field','Playoff field'],['week15-matchups','Week 15 matchups'],['recaps','Week 14 recaps'],['mickey','Mickey of the Week'],['superlatives','Season superlatives'],['predictions','Bracket predictions'],['standings','Final standings']];
const stories = [
 {game:1, title:'A Little short', lead:'Chuba Hubbard hung 41.50 on the No. 1 seed. Matthew Golden answered with 25.40 on Sunday night. That left Cam Little needing 8.29 on Monday to steal it for Anudeep. He got seven. Pranav P takes the closest game of the season, and the top seed gets a bye to think about a possible rematch.', replay:'Sione Vaki gave Anudeep 6.40. You know it’s been a long weekend for your running back when the kicker outscores him and takes the blame.'},
 {game:4, title:'Table for two at Olave Garden', lead:'Jameson Williams scored 33.50 for Abhiram. Roshik needed 28.46 just to get level Sunday night. Josh Jacobs and Christian Watson gave him 34.90. Monday brought matching 9.20s from Chris Boswell and Pat Freiermuth. Roshik wins by 6.44, and somewhere Ankith is picking up the check.', replay:'Audric Estime brought 0.80 to the table. That’s one breadstick, and he’d already taken a bite.'},
 {game:6, title:'Jeanty Morgan Chase gets the green light', lead:'Jared Goff, Tetairoa McMillan and Harold Fannin Jr. banked 60.44 for Ankith in the early games. Then came the hard part: becoming the world’s biggest Roshik fan. Jacobs and Watson came through Sunday night. Jeanty Morgan Chase & Co. closed on the fifth seed.', replay:'Brock Purdy and Chase Brown supplied 40.48. Mike Evans and Rashee Rice combined for 8.30. Abhishek ordered two starting receivers and got a tight end on a quiet day.'},
 {game:5, title:'The Jet lands without its Dallas crew', lead:'No Dak. No Pickens. Cam Ward stepped in with 20.54, then Isaiah Likely and Zach Charbonnet piled on 36.50. Even after James Cook’s 26.70 on Sunday night, Sahil led by 24.32 going into Monday. Sahil finished 89.90 clear of Taaha in the wild-card race.', replay:'Cook did all that work for the Biryani and Brandon Aiyuk showed up with an empty dish. 0.00.'},
 {game:2, title:'Forty-five points and still chasing', lead:'Jaxon Smith-Njigba put up 45.60 for Taaha, the week’s best start. Then Josh Allen, DJ Moore and Dalton Kincaid dropped 61.94 for GarVeen on Sunday night. Taaha needed 54.24 to draw even Monday. Jakobi Meyers and Trevor Lawrence managed 31.00.', replay:'Meyers scored 23.80. Lawrence scored 7.20. Taaha needed a franchise quarterback. He got a kicker without the extra point.'},
 {game:3, title:'Shakir and Kraft steal the nightcap', lead:'Tony Pollard and Cade Otton gave Pranav J 46.30. Anthony Richardson Sr. kept Sahit breathing with 24.50. Down 26.66 on Sunday night, Sahit got 21.30 from Khalil Shakir and 8.70 from Tucker Kraft. Upset by 3.34. Pranav J keeps the bye.', replay:'C.J. Stroud scored 13.26. Jordan Love watched with 29.28. Pranav J lost by less than four with 16.02 points of quarterback controversy on the bench.'},
];
const entrants = [
 [1,'8 straight','Anudeep won every game from Week 6 through Week 13, the league’s longest winning streak.','The road runs through Jahmyrica.','Even with Gibbs out of the starting lineup, Anudeep put up 161.48 in the finale. Make the semifinal opponent chase all Sunday, then let Gibbs turn a close game into a long walk to the parking lot.'],
 [12,'23.65 PPG','CeeDee Lamb’s average across 13 starts for Pranav J.','Make ’em double CeeDee.','Lamb topped 30 four times. That’s enough to make a semifinal opponent sweat before Pranav J even picks his quarterback. If Love or Stroud can keep up his end, nobody wants to see Lamb on the other side of the title game.'],
 [3,'4–1','Roshik’s record in games decided by 10 points or fewer. Nobody won more of them.','Keep it close until the kitchen closes.','Sahil’s Dallas stack can run away with a game. Olave and Bijan Robinson need to keep this one within a possession. Then hand it to Jacobs and Watson, the two Packers who just turned a 28.46-point deficit into a win for Roshik and a playoff ticket for Ankith.'],
 [7,'28.63 PPG','Chuba Hubbard’s average in seven starts for Pranav P, starting in Week 8.','The other back is the problem.','Ankith won their first meeting by 33.40. McCaffrey gets the first shot on Thursday. Then comes Hubbard, who dropped 46.00 in Week 12 and 41.50 in the finale. Pranav P can ride that backfield to a title without asking his receivers to win a shootout.'],
 [4,'3 hard losses','Three times Ankith finished third in weekly scoring and still lost. He drew No. 2 all three times.','Make the big fellas run.','Start with the Week 8 tape: 146.68 was enough to beat Pranav P before. Get Chase and McMillan going early, then let Fannin win the tight-end matchup. After those three third-place losses, the fifth seed knows exactly what it costs to settle for a good score.'],
 [6,'+36.20 PPG','Sahil jumped from 124.40 points per game in Weeks 1–9 to 160.60 in his last five.','The six seed with a first-class offense.','Now Prescott and Pickens are back against L.A. One Dallas touchdown can pay twice. If the Jet keeps flying like he has since Week 10, Roshik is the first stop, not the final destination.'],
] as const;
const playoffPicks = [
 {round:'Week 15 · Opening round',games:[['Sahil','over Roshik','Two Dallas starters are off bye; Sahil averaged 160.60 over the last five.'],['Pranav P','over Ankith','Five-week scoring edge, 157.34 to 120.96. McCaffrey gets the first swing Thursday.']]},
 {round:'Week 16 · Reseeded semifinals',games:[['Anudeep','over Sahil','The No. 1 seed draws No. 6 Sahil in this forecast. Anudeep averaged a league-best 149.67 and never dipped below 115.'],['Pranav P','over Pranav J','An upset on form: 157.34 over the last five to Pranav J’s 141.73.']]},
 {round:'Week 17 · Championship',games:[['Anudeep','over Pranav P','The rematch. Anudeep’s 112–42 all-play record wins the booth’s tiebreaker after that 1.28-point Week 14 loss.']]},
];
const toiletPicks = [
 {round:'Week 15 · Opening round',games:[['Abhiram','over Abhishek','Season scoring favors Abhiram by 18.09 a week. Trey McBride is off bye.'],['Gary & Naveen','over Aditya','GarVeen averaged 126.23 over the last five; Aditya averaged 109.93.']]},
 {round:'Week 16 · Reseeded survival games',games:[['Aditya','over Taaha','No. 8 draws No. 12. Give us another big night from James Cook.'],['Abhishek','over Sahit','No. 10 draws No. 11. A Purdy rebound sends Abhishek home safe.']]},
 {round:'Week 16 · First-pick game',games:[['Gary & Naveen','over Abhiram','Josh Allen, Jonathan Taylor and Amon-Ra St. Brown give GarVeen the edge.']]},
 {round:'Week 17 · Last-place game',games:[['Taaha','over Sahit','Taaha outscored Sahit by 346.94 this year. For once, the schedule gives him a break. Last place: Sahit.']]},
];
const Forecast=({name,rounds}:{name:string,rounds:typeof playoffPicks})=><article className="finale-bracket"><h3>{name}</h3>{rounds.map(r=><div className="finale-round" key={r.round}><p className="week-one-kicker">{r.round}</p>{r.games.map(([pick,match,why])=><div className="finale-pick" key={pick}><strong>{pick}</strong> <span>{match}</span><p>{why}</p></div>)}</div>)}</article>;
const playoffMatchups = [
 [
  "No. 3 Roshik vs. No. 6 Sahil",
  "Last call at Olave Garden",
  "Roshik took the first meeting 121.70–93.18. Sahil’s averaged 160.60 over his last five, and now Dak Prescott and George Pickens are back from bye against the Rams. Roshik’s counter: keep it close. He’s 4–1 in games decided by 10 or fewer, and Abhiram can tell you what a late dose of Jacobs and Watson does."
 ],
 [
  "No. 4 Pranav P vs. No. 5 Ankith",
  "The rematch starts on the ground",
  "Ankith won the first meeting by 33.40, but McCaffrey wasn’t in Pranav P’s lineup that week. Pranav P’s top two backs accounted for 175.30 of his 183.34-point season edge. McCaffrey faces the Chargers Thursday. If Ja’Marr Chase and Tetairoa McMillan can turn this into a receiver game, Ankith has a way through."
 ]
] as const;
const cards = [
 ['toilet','Abhiram vs. Abhishek','Abhiram gets his rematch','Abhishek took Week 5, 128.58–104.42. This time Abhiram brings a 33.50-point Jameson Williams game and a 6.44-point loss he can take out on somebody else. Abhishek needs more than Brock Purdy and Chase Brown doing the heavy lifting.'],
 ['toilet','Aditya vs. Gary & Naveen','Can the Biryanis run it back?','Aditya took Week 11, 115.66–90.06. GarVeen just put up 157.64 behind Allen, St. Brown and Taylor. Aditya has James Cook coming off 26.70, but this rematch looks nothing like the box score from November.'],
] as const;
const SectionHeading=({tag,title}:{tag:string,title:string})=><div className="week-one-section-heading"><p className="week-one-kicker">{tag}</p><h2>{title}</h2></div>;
const ToiletMatchCards=()=><div className="week-one-previews">{cards.map(([,name,title,body])=><article className="week-one-preview" key={name}><p className="week-one-kicker">{name}</p><h3>{title}</h3><p>{body}</p></article>)}</div>;

const LineupRanking=({position}:{position:keyof typeof lineupRankings})=><details className="finale-lineup-ranking">
 <summary><span><span className="finale-show-ranking">Show</span><span className="finale-hide-ranking">Hide</span> full {position} rankings</span><span className="finale-ranking-toggle" aria-hidden="true"></span></summary>
 <table aria-label={position+' regular-season PPG rankings'}>
  <thead><tr><th scope="col">Rank</th><th scope="col">Team</th><th scope="col">PPG</th></tr></thead>
  <tbody>{lineupRankings[position].map(([id,cents],idx)=><tr key={id}><td>{idx+1}</td><th scope="row">{team(id).manager}</th><td>{n(cents/1400)}</td></tr>)}</tbody>
 </table>
</details>;

export default function Week14FinaleNewsletter(){
 return <main className="week-one-issue week-three-issue afl-finale" id="issue-top"><div className="week-one-paper">
  <header className="week-one-masthead">
   <a href="/newsletters" className="week-one-archive-link">← All editions</a>
   <p className="week-one-kicker">Final whistle edition</p><h1>The Amberwood Times</h1>
   <div className="week-one-edition"><span>2026 · Week 14 recap</span><span>December 15, 2026</span><strong>Regular-season finale</strong></div>
  </header>
  <nav className="week-one-contents" aria-label="Newsletter sections">{sections.map(([id,label],i)=><a key={id} href={'#'+id}><span>0{i+1}</span>{label}</a>)}</nav>
  <section className="week-one-overview" aria-labelledby="finale-headline">
   <p className="week-one-kicker">Live from the Amberwood booth</p><h2 id="finale-headline">Six teams left.<br/>One banner.</h2>
   <p className="week-one-lead">The No. 1 seed scored 161.48 and lost. The No. 5 seed got in with a little help from two Packers he doesn’t own. And the No. 6 seed is averaging 160.60 over his last five. Good evening, Amberwood. Who exactly wanted to draw Sahil?</p>
   <figure className="week-one-overview-image">
     <img src="/week14-recap-cover.png" alt="Week 14 finale cover." decoding="async" />
   </figure>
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
  <section className="week-one-section" id="week15-matchups">
   <SectionHeading tag="02 / Opening round" title="Week 15 matchup previews" />
   <section id="playoff-matchups">
   <h3 className="finale-award-subtitle">Playoffs</h3>
   <div className="week-one-previews">{playoffMatchups.map(([name,title,body])=><article className="week-one-preview" key={name}><p className="week-one-kicker">{name}</p><h3>{title}</h3><p>{body}</p></article>)}</div>
   </section>
  <section id="toilet-bowl">
   <h3 className="finale-award-subtitle">Toilet Bowl</h3>
   <p className="week-one-lead">Abhiram spent Monday night chasing a playoff spot. Now he gets a crack at the man who beat him by 24.16 in October. Meanwhile, Taaha scored more this season than two playoff teams and has a week off to sit with that information.</p>
   <ToiletMatchCards/>
   <div className="finale-bye"><strong>On bye:</strong> Sahit and Taaha.</div>
  </section>
  </section>
  <section className="week-one-section" id="recaps">
   <SectionHeading tag="03 / Six finals" title="Roll the tape." />
   <div className="week-one-recaps">{stories.map(s=>{
    const ids=issue.games[String(s.game) as keyof typeof issue.games];
    return <article className="week-one-recap" key={s.game}><header><div className="week-one-card-meta"><span>Week 14</span><b>Final</b></div><h3>{s.title}</h3><div className="week-one-scoreboard" aria-label="Final score">{ids.map((id,i)=><div className={i===0?'week-one-winner':undefined} key={id}><div><strong>{team(id).team}</strong><span>{team(id).manager}</span></div><b>{n(team(id).week14)}</b></div>)}</div></header><p className="week-one-recap-summary">{s.lead}</p><div className="week-one-lowlight"><h4>Booth roast</h4><p>{s.replay}</p></div></article>;
   })}</div>
  </section>
  <section className="week-one-section week-three-mickey" id="mickey">
   <SectionHeading tag="04 / The schedule’s favorite" title="Mickey of the Week" />
   <article className="week-three-mickey-card"><h3>Sahit · 118.80 points</h3><p>Put Sahit across from eight of the other 11 teams and he loses. Put him across from an 11-win team and he wins by 3.34. Shakir and Kraft get the game balls. Whoever printed the schedule gets the ears.</p></article>
  </section>
  <section className="week-one-section" id="superlatives">
   <SectionHeading tag="05 / Regular-season superlatives" title="The Amberwoods" />
   <figure className="finale-trophy-banner"><img src="/newsletters/amberwoods-2026.webp" width="1200" height="800" alt="Illustrated gold football trophy and two medallions under stadium lights" /><figcaption>The hardware and the receipts.</figcaption></figure>
   {awardGroups.map((group,idx)=><React.Fragment key={group.title}>
    <h3 className="finale-award-subtitle" id={group.title==='The Starting Lineup'?'starting-lineup':undefined}>{group.title} <span>{String(group.awards.length).padStart(2,'0')}</span></h3>
    <div className="finale-grid">{group.awards.map(({title,winner,criterion,stat,body,pending,ranking})=><article className={`finale-award ${idx===1?'finale-player-award':''} ${pending?'finale-award-pending':''}`} key={title}>
     <span className="finale-medal" aria-hidden="true">{group.medal}</span><p className="week-one-kicker">{winner}</p><h4>{title}</h4><p className="finale-criterion">{criterion}</p><strong className="finale-stat">{stat}</strong><p className="finale-award-copy">{body}</p>{ranking&&<LineupRanking position={ranking}/>}
    </article>)}</div>
   </React.Fragment>)}
   <p className="finale-method">Awards cover Weeks 1–14, the full regular season.</p>
  </section>
  <section className="week-one-section" id="predictions">
   <SectionHeading tag="06 / The booth’s picks" title="Amberwood AI’s Prediction" />
   <div className="finale-grid"><Forecast name="Championship bracket" rounds={playoffPicks}/><Forecast name="Toilet Bowl bracket" rounds={toiletPicks}/></div>
  </section>
  <section className="week-one-section" id="standings">
   <SectionHeading tag="07 / The final board" title="Final standings &amp; seeds" />
   <ol className="finale-standings">{issue.standings.map((t,i)=><li className={i===5?'finale-wild':undefined} key={t.id}><span className="finale-place">{i+1}</span><div><strong>{t.manager}</strong><small>{i<2?'Playoff bye':i===5?'Points wild card':i<5?'Playoffs':i>9?'Toilet Bowl bye':'Toilet Bowl'}</small></div><strong>{record(t.id)}</strong><span>{n(t.pf)} <small>PF</small></span></li>)}</ol>
  </section>
  <aside className="finale-signoff"><p className="week-one-kicker">One last call from the booth</p><p>Eighty-four games in the books. The last time Ankith and Pranav P met, Ankith won by 33.40. Thursday night, Christian McCaffrey gets the ball and the scoreboard says 0–0. See you then, Amberwood.</p></aside>
  <footer className="week-one-footer"><p>Box scores and standings: <a href="https://sleeper.com/leagues/1354521952483573760">Amberwood on Sleeper</a>. <a href="https://www.nfl.com/schedules/2026/by-week/week-14">NFL Week 14</a>.</p><div><a href="/newsletters/week13-recap">Read the Week 13 issue</a><a href="#issue-top">Back to top ↑</a></div></footer>
 </div></main>;
}
