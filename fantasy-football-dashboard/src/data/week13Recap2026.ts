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

type Guide = {lane:string; for:string[]; against:string[]; points?:string[]};
export const guide: Record<number, Guide> = {
  1: {lane:'Playoff bye clinched',
    for:['Beat Pranav P.','Sahit over Pranav J. Finish ahead on record to nab No. 1.'],
    against:['Pranav J finishing with a better record.'],
    points:['Same record? Protect your 2.34-point lead over Pranav J.']},
  12: {lane:'Playoff bye clinched',
    for:['Beat Sahit.','Pranav P over Anudeep. Finish ahead on record to nab No. 1.'],
    against:['Anudeep finishing with a better record.'],
    points:['Same record? Outscore Anudeep by more than 2.34.']},
  3: {lane:'Playoffs clinched',
    for:['Beat or tie Abhiram to lock No. 3.','If you lose: Anudeep over Pranav P.'],
    against:['A big Abhiram win or a Pranav P win if you lose. No. 5 is your floor.'],
    points:['Abhiram needs to beat you by more than 19.14.','Pranav P has the points edge if you finish with the same record.']},
  7: {lane:'Win or tie and in',
    for:['Beat or tie Anudeep to lock a top-five spot.','If you lose: Abhishek over Ankith and Sahil over Aditya.'],
    against:['Two of Abhiram, Ankith and Aditya passing you at 7–7. Then it’s wildcard or bust.'],
    points:['Wildcard: You start 42.36 ahead of Sahil if you both land in the pool.']},
  10: {lane:'Win or tie and in',
    for:['Beat or tie Roshik to lock a top-five spot.','If you lose: Abhishek over Ankith and Sahil over Aditya.'],
    against:['On a loss, two of Pranav P, Ankith and Aditya passing you.'],
    points:['Beat Roshik by more than 19.14 to jump him at 8–6.','If you lose and Ankith wins, outscore him by more than 42.72.']},
  4: {lane:'Top-five chase',
    for:['Beat Abhishek.','Roshik over Abhiram, so your points lead over Abhiram can matter at 7–7.'],
    against:['An Abhishek win ends your top-five bid.','At 7–7, two of Pranav P, Abhiram and Aditya passing you.'],
    points:['Top five: Protect your 42.72-point lead over Abhiram if you both finish 7–7.','Wildcard: Outscore Sahil by more than 101.96 if he’s in the pool, and finish ahead of everyone else in it.']},
  9: {lane:'Safe from a Toilet Bowl bye',
    for:['Beat Sahil to finish 7–7. You’ll play for 1.01 if you miss the playoffs.'],
    against:['A loss ends the top-five chase. Even a win needs a big points swing.']},
  6: {lane:'Wildcard leader among outsiders',
    for:['Run up the score against Aditya.','Pranav P over Anudeep, to keep Pranav P in the top five and out of your wildcard race.'],
    against:['Pranav P dropping into the wildcard pool. Your own loss doesn’t rule you out.'],
    points:['Pranav P in the pool? Outscore him by more than 42.36.','Protect your leads over Taaha (84.36) and Ankith (101.96) if they’re in the pool.']},
  2: {lane:'Spoiler · Toilet Bowl outlook',
    for:['Beat Ankith to end his top-five bid and lock a shot at 1.01 if you miss the playoffs.'],
    against:['A wildcard reshuffle if you lose. If all three 4–9 teams miss the wildcard, you’re safe from the bad bye either way.']},
  5: {lane:'Toilet Bowl cut line',
    for:['Beat Gary & Naveen.','Pranav J over Sahit. A win and a Sahit loss keep you clear if all three 4–9 teams miss the wildcard.'],
    against:['A loss puts you in the bottom two if all three miss the wildcard. If you and Sahit both win, protect your points lead.'],
    points:['Wildcard: Outscore Sahil by more than 84.36 if he’s in the pool, and finish ahead of everyone else in it.']},
  11: {lane:'Toilet Bowl cut line',
    for:['Beat Taaha.','Pranav J over Sahit. A win and a Sahit loss keep you clear if all three 4–9 teams miss the wildcard.'],
    against:['A loss puts you in the bottom two unless the wildcard reshuffles it. If you and Sahit both win, protect your points lead.']},
  8: {lane:'Toilet Bowl cut line',
    for:['Upset Pranav J.','Gary & Naveen over Taaha gives you the better points target.'],
    against:['A loss puts you in the bottom two if all three 4–9 teams miss the wildcard. Even with a win, you need a big points swing to catch the winner of Taaha vs. Gary & Naveen.']}
};
