import snapshot from './week12Recap2026Snapshot.json';

export const issue = snapshot;
export const isFinal = issue.completedWeek >= 12;
export const score = (n: number) => n.toFixed(2);
const managers = ['Anudeep','Abhishek','Roshik','Ankith','Taaha','Sahil','Pranav P','Sahit','Aditya','Abhiram','Gary & Naveen','Pranav J'];
export const teams = issue.teams.map(t => ({ ...t, manager: managers[t.id - 1], record: `${t.wins}–${t.losses}${t.ties ? `–${t.ties}` : ''}` }));
export const team = (id: number) => teams.find(t => t.id === id)!;
export const standings = [...teams].sort((a,b) => b.wins - a.wins || b.ties - a.ties || b.pf - a.pf);
export const wildcard = standings.slice(5).sort((a,b) => b.pf - a.pf);
export const mickey = isFinal ? [...teams].filter(t => t.points > teams.find(o => o.matchupId === t.matchupId && o.id !== t.id)!.points).sort((a,b) => a.points - b.points)[0] : undefined;
export const ranked = [1,12,7,3,10,6,5,4,11,8,9,2];
export const outlooks: Record<number, string> = {
  1: "Week 12’s 212.44 was the league high. Anudeep leads Pranav J by 22.66 PF; one more win locks a bye. Gibbs can carry a week, but Javonte Williams is off in Week 14.",
  12: "The league’s second-highest score of the week kept Pranav J level at 10–2. One more win locks a bye. He sees Ankith without both starting backs, then gets Sahit without CeeDee Lamb.",
  7: "At 7–5, Pranav P still has the third-most PF and would lead the current wildcard pool if he fell out of the top five. That’s a cushion, not a clinch. Week 14 against Anudeep is the tougher test.",
  3: "Bijan and Olave have the Garden at 8–4 with a shot at nine against Abhishek. The Week 13 problem: not one of its three tight ends is available. Week 14 against Abhiram could settle a record seed.",
  10: "Bucky Irving turned Monday into a 7–5 landing. The Buckster starts fifth, just 21.70 PF behind Ankith, so another low-scoring win won’t necessarily protect the tiebreak. It gets Anudeep next and loses McBride in Week 14.",
  6: "Sahil leads today’s wildcard pool, just 7.10 PF ahead of Taaha. Henry and Garrett Wilson sit in Week 13, then Dak and Pickens sit in Week 14. He needs points even if the head-to-heads break the wrong way.",
  5: "Taaha put up 121.22 in a loss and is still within a single decent drive of the wildcard lead. The next two games matter on points; beating GarVeen also helps him climb out of the bottom two.",
  4: "Ankith is 56.76 PF off the current wildcard lead. Win both to get to 8–6 and hope Roshik, Pranav P or Abhiram falls short of nine; any 8–6 tie still comes down to points. Hall and Jeanty are both off against Pranav J.",
  11: "Taylor and Corum helped GarVeen escape the bottom two for now. It gets two direct chances to stay clear, against Sahit and Taaha, but Taylor sits for the first one.",
  8: "The Week 12 win kept Sahit within reach of five wins. GarVeen is the first team to catch, and a Week 13 win ties them on record. Sahit still trails by 163.70 PF, so a win alone won’t settle it.",
  9: "The 77.86 was the week’s low. Aditya has no rostered byes either week, but a 6–6 team with 1,349.72 PF needs two wins and help at the cutoff.",
  2: "Rome Odunze gave Abhishek a 27.20 lifeline; nobody else got to 15. There are no rostered byes in the last two weeks, but the schedule runs through two teams chasing top-five spots.",
};
export const cards = [
  {"title": "Chuba hits the gas. DeVonta has the keys.", "x": "DeVonta Smith", "lead": "Pranav J’s Thanksgiving trio of DeVonta Smith, D’Andre Swift and CeeDee Lamb banked 100.60. Chuba Hubbard hit back Monday with 46.00, but even 198 rushing yards and three touchdowns couldn’t wipe out that head start. Pranav J stays tied for first at 10–2.", "low": "Ladd McConkey’s 5.80 was a Ladd-sized cameo next to Hubbard’s 46.00. The comeback needed a co-pilot."},
  {"title": "The Garden serves up a three-course win", "x": "Bijan Robinson", "lead": "JSN dropped 30.30 for Taaha. Roshik answered with Bijan Robinson’s 28.30, Chris Olave’s 21.90 and Michael Mayer’s 18.30. The Garden clears 150 and takes a one-game lead over the 7–5 crowd.", "low": "The Packers D/ST put up 3.00. The Green Bay defense was Exhibit A in Burden of Proof’s case for more points."},
  {"title": "Gibbs carves up the league", "x": "Jahmyr Gibbs", "lead": "Jahmyr Gibbs and Javonte Williams delivered 89.00 from two RB slots. Dak Prescott and Emmett Johnson answered with 45.14 for Sahil, but Anudeep still took the week’s top score at 212.44, even with Jalen Coker’s 30.20 on the bench.", "low": "Matthew Golden checked in at 4.90. Anudeep got a gold medal from Gibbs and a participation ribbon from Golden."},
  {"title": "Taylor keeps GarVeen out of the basement", "x": "Jonathan Taylor", "lead": "Jonathan Taylor (34.90), Blake Corum (30.50) and Amon-Ra St. Brown (23.60) supplied 89.00 for GarVeen. Odunze’s 27.20 gave Abhishek a puncher’s chance, but GarVeen won by 39.92 and moved ahead of him on points.", "low": "Josh Allen at 3.54 and Rashee Rice at 3.90 combined for 7.44. Allen threw the dinner party; Rice showed up as a side dish."},
  {"title": "Rodriguez makes the goal line his address", "x": "Chris Rodriguez Jr.", "lead": "Sahit replaced Bhayshul Tuten with Chris Rodriguez Jr. and cashed in three one-yard touchdowns for 21.80. Emeka Egbuka added 20.40 on Monday. Ankith got 24.30 from Caleb Williams, but Sahit won by 31.72 and Ankith slipped out of the top five.", "low": "Breece Hall (2.30) and Ja’Marr Chase (2.50) put 4.80 into the bank. Rhamondre Stevenson left 43.00 on the bench; that’s a liquidity problem."},
  {"title": "Bucky breaks away. Cook runs out of help.", "x": "Bucky Irving", "lead": "Bucky Irving’s 69-yard touchdown was the highlight of his 32.20 Monday, and Abhiram took the 7–5 side of the bubble. Aditya got 21.50 from James Cook III, but nobody else broke 20.", "low": "Patrick Mahomes (5.16) and Xavier Worthy (0.00) put up 5.16 together. Cook opened the kitchen and the Chiefs forgot to clock in."},
];
export const previews13 = [
  {title:'★ The Jet vs. the scoring heavyweight', note:'Sahil loses Henry, Garrett Wilson and Jets D/ST; Pranav P loses Flowers and his backup QB Lamar Jackson. McCaffrey and Kittle give Pranav P the edge.', pick:7},
  {title:'★ The Garden’s tight-end checkout', note:'Bowers, Mayer and Mason Taylor all sit for Roshik; Abhishek has no rostered bye players. Bijan and Olave still give the Garden a narrow edge.', pick:3},
  {title:'★ Two backs short against the Koopa Troopa', note:'Hall and Jeanty both sit for Ankith; Tyler Warren sits for Pranav J, who already has Chig Okonkwo. At 6–6, Ankith needs the upset to keep 8–6 in play. Loveland is week-to-week, so tight end may be another vacancy.', pick:12},
  {title:'★ Points wildcard meets the record bubble', note:'Mark Andrews and Omar Cooper Jr. sit for Taaha. Aditya has no rostered byes, with Mahomes, Cook and Collins providing the cleaner setup.', pick:9},
  {title:'★ A bye contender tests the bubble', note:'Anudeep has no rostered byes and clinches a playoff bye with a win. Abhiram loses depth RB Mike Washington Jr. but has McBride for the upset bid.', pick:1},
  {title:'★ The Toilet Bowl’s head-to-head swing', note:'GarVeen loses Jonathan Taylor and Justice Hill; Sahit loses Richardson and Shrader. GarVeen has the higher scoring floor here; Sahit needs the win to draw level on record.', pick:11},
];
export const previews14 = [
  {note:'Anudeep loses Javonte and Love; Pranav P loses Aubrey and Ryan Flournoy. Gibbs versus McCaffrey is the draw; this could decide a bye or a top-five berth.',critical:true,pick:1},
  {note:'Taaha loses Bam Knight; GarVeen has no rostered byes. A direct bottom-two game, and Taaha needs every point to keep up with Sahil.',critical:true,pick:5},
  {note:'Sahit loses Michael Wilson; Pranav J loses Lamb. Pranav J still has the deeper scoring core.',critical:false,pick:12},
  {note:'Abhiram loses McBride; Roshik loses Dallas D/ST. Both can still be playing for a record spot. Bijan and Olave give Roshik the edge without McBride across the field.',critical:true,pick:3},
  {note:'Sahil loses Dak, Pickens and Allgeier; Aditya has no rostered byes. Mahomes, Cook and Collins give Aditya the edge. Sahil still needs every point for the wildcard.',critical:true,pick:9},
  {note:'Neither side has rostered byes. Hall and Jeanty return for Ankith, who may need both a win and a big score. Abhishek can still move clear of the bottom two.',critical:true,pick:4},
];
export const projected = (() => {
  const records = teams.map(t => ({ ...t }));
  const picks = [
    ...(isFinal ? [] : [12,3,1,2,4,10].map((pick, i) => ({ pick, pair: issue.fixtures['12'][i] }))),
    ...previews13.map(({pick},i) => ({ pick, pair: issue.fixtures['13'][i] })),
    ...previews14.map(({pick},i) => ({ pick, pair: issue.fixtures['14'][i] })),
  ];
  picks.forEach(({pick,pair}) => pair.forEach(id => {
    const rec = records.find(r => r.id === id)!;
    if (id === pick) rec.wins++; else rec.losses++;
  }));
  return records.sort((a,b) => b.wins - a.wins || b.ties - a.ties || b.pf - a.pf);
})();
