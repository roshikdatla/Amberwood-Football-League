import snapshot from './week13Recap2026Snapshot.json';
import editorial from './week13Recap2026Editorial.json';

export const issue = snapshot;
export const score = (n: number) => n.toFixed(2);
export const record = (t: {wins:number; losses:number; ties:number}) => `${t.wins}–${t.losses}${t.ties ? `–${t.ties}` : ''}`;
const managers = ['Anudeep','Abhishek','Roshik','Ankith','Taaha','Sahil','Pranav P','Sahit','Aditya','Abhiram','Gary & Naveen','Pranav J'];
export const teams = issue.teams.map(t => ({...t, manager: managers[t.id - 1]}));
type Team = typeof teams[number];
export const team = (id:number) => teams.find(t => t.id === id)!;
const winRate = (t:Team) => (t.wins + t.ties / 2) / (t.wins + t.losses + t.ties);
const pfOrder = (a:Team,b:Team) => b.pf - a.pf || b.pa - a.pa;
const order = (a:Team,b:Team) => winRate(b) - winRate(a) || pfOrder(a,b);
export const standings = [...teams].sort(order);
export const wildcard = standings.slice(5).sort(pfOrder);
export const pairs = issue.fixtures['13'].map(ids => ids.map(team).sort((a,b)=>b.points-a.points));
export const mickey = [...pairs].map(pair=>pair[0]).sort((a,b)=>a.points-b.points)[0];
export const median = (()=>{const v=teams.map(t=>t.points).sort((a,b)=>a-b);return (v[5]+v[6])/2;})();
export const recaps = editorial.recaps;
export const mickeyNote = editorial.mickeyNote;
export const previews = editorial.previews;
export const picksCalculated = (picks: typeof previews) => {
  const rows = teams.map(t => {
    const m = picks.find(p => p.home === t.id || p.away === t.id)!;
    const pts = m.home === t.id ? m.homePts : m.awayPts;
    const opp = m.home === t.id ? m.awayPts : m.homePts;
    return {...t, wins: t.wins + Number(pts > opp), losses: t.losses + Number(pts < opp),
      ties: t.ties + Number(pts === opp), pf: Math.round((t.pf + pts) * 100)/100,
      pa: Math.round((t.pa + opp) * 100)/100};
  }).sort(order);
  const locks = rows.slice(0,5);
  const sixth = rows.slice(5).sort(pfOrder)[0];
  const bowl = rows.filter(t=>!locks.some(s=>s.id===t.id) && t.id!==sixth.id);
  return {rows, seeds:[...locks, sixth], byes:bowl.slice(-2), bowl};
};
export const forecast = picksCalculated(previews);

export type RootGroup = {label?:string; join?:'AND'|'OR'; items:string[]};
type Guide = {lane:string; for:RootGroup[]; against:RootGroup[]; points?:string[]};

const single = (item:string, label?:string):RootGroup => ({label,items:[item]});
const both = (label:string, first:string, second:string):RootGroup => ({label,join:'AND',items:[first,second]});
const either = (label:string, first:string, second:string):RootGroup => ({label,join:'OR',items:[first,second]});

export const guide: Record<number, Guide> = {
  1: {lane:'Playoff bye clinched',
    for:[both('No. 1 outright','Beat Pranav P.','Sahit beats Pranav J.')],
    against:[both('This hands Pranav J No. 1','You lose.','Pranav J wins.')],
    points:['Same record? Protect your 2.34-point lead over Pranav J.']},
  12: {lane:'Playoff bye clinched',
    for:[both('No. 1 outright','Beat Sahit.','Pranav P beats Anudeep.')],
    against:[both('This hands Anudeep No. 1','You lose.','Anudeep wins.')],
    points:['Same record? Outscore Anudeep by more than 2.34.']},
  3: {lane:'Playoffs clinched',
    for:[either('Either locks No. 3','Beat Abhiram.','Tie Abhiram.'),single('Anudeep beats Pranav P.','If you lose')],
    against:[either('If you lose: either can cost you a seed','Abhiram wins by more than 19.14.','Pranav P wins and finishes ahead of you on points.')],
    points:['No. 5 is your floor. Pranav P starts ahead of you on points.']},
  7: {lane:'Win or tie and in',
    for:[either('Either locks top five','Beat Anudeep.','Tie Anudeep.'),both('If you lose: the clean fallback','Abhishek beats Ankith.','Sahil beats Aditya.')],
    against:[single('Two or more of Abhiram, Ankith and Aditya finish ahead of you.','If you lose: this sends you to the wildcard pool')],
    points:['Wildcard: You start 42.36 ahead of Sahil if you’re both in the pool.']},
  10: {lane:'Win or tie and in',
    for:[either('Either locks top five','Beat Roshik.','Tie Roshik.'),both('If you lose: the clean fallback','Abhishek beats Ankith.','Sahil beats Aditya.')],
    against:[single('Two or more of Pranav P, Ankith and Aditya finish ahead of you.','If you lose: this knocks you out of the top five')],
    points:['Beat Roshik by more than 19.14 to jump him at 8–6.','If you lose AND Ankith wins, outscore him by more than 42.72.']},
  4: {lane:'Top-five chase',
    for:[both('Cleanest top-five path','Beat Abhishek.','Roshik beats Abhiram. Then protect your points lead over Abhiram.')],
    against:[either('Either ends your top-five bid','You lose to Abhishek.','You finish 7–7 and at least two of Pranav P, Abhiram and Aditya finish ahead of you.')],
    points:['Top five: Protect your 42.72-point lead over Abhiram if you both finish 7–7.','Wildcard: Outscore Sahil by more than 101.96 if he’s in the pool, AND finish ahead of everyone else in it.']},
  9: {lane:'Safe from a Toilet Bowl bye',
    for:[both('Top-five long shot','Beat Sahil to finish 7–7.','Overtake enough teams on points to finish top five.')],
    against:[single('A loss ends your top-five chase. You’ll play for 1.01 if you miss the playoffs.')]},
  6: {lane:'Wildcard leader among outsiders',
    for:[both('Best wildcard setup','Run up the score against Aditya. The win itself isn’t required.','Pranav P beats Anudeep and stays out of the wildcard pool.')],
    against:[single('Pranav P drops into the wildcard pool. A loss of your own doesn’t rule you out.')],
    points:['Pranav P in the pool? Outscore him by more than 42.36.','Protect your leads over Taaha (84.36) and Ankith (101.96) if they’re in the pool.']},
  2: {lane:'Spoiler · Toilet Bowl outlook',
    for:[single('Beat Ankith to end his top-five bid and avoid the bad bye.')],
    against:[both('The bad bye only comes into play if both happen','You lose.','One of the current 4–9 teams takes the wildcard.')]},
  5: {lane:'Toilet Bowl cut line',
    for:[both('Clean escape if all three 4–9 teams miss the wildcard','Beat Gary & Naveen.','Pranav J beats Sahit.'),single('Stay ahead of Sahit on points.','If you and Sahit both win')],
    against:[single('Lose to Gary & Naveen. That puts you in the bottom two.','If all three 4–9 teams miss the wildcard')],
    points:['Wildcard: Outscore Sahil by more than 84.36 if he’s in the pool, AND finish ahead of everyone else in it.']},
  11: {lane:'Toilet Bowl cut line',
    for:[both('Clean escape if all three 4–9 teams miss the wildcard','Beat Taaha.','Pranav J beats Sahit.'),single('Stay ahead of Sahit on points.','If you and Sahit both win')],
    against:[single('Lose to Taaha. That puts you in the bottom two.','If all three 4–9 teams miss the wildcard')]},
  8: {lane:'Toilet Bowl cut line',
    for:[both('To escape without the wildcard','Upset Pranav J.','Pass the winner of Taaha vs. Gary & Naveen on points. Gary & Naveen winning gives you the smaller gap.')],
    against:[either('Either leaves you in the bottom two if all three miss the wildcard','Lose to Pranav J.','Win but finish behind the Taaha vs. Gary & Naveen winner on points.')]},
};
