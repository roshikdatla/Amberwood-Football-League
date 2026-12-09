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

type Guide = {lane:string; hook:string; plan:string; watch:string; points:string};
export const guide: Record<number, Guide> = {
  1: {lane:'Playoff bye clinched', hook:'Pole position by a field goal’s worth of decimals.',
    plan:'Beat Pranav P and pull for Sahit over Pranav J. If you finish with a better record than Pranav J, No. 1 is yours.',
    watch:'If Pranav J finishes with the better record, he gets No. 1. Same record? Turn on both scoreboards.',
    points:'You lead Pranav J by 2.34 PF. If your records match, he needs to outscore you by more than 2.34 to take No. 1.'},
  12: {lane:'Playoff bye clinched', hook:'The other bye is in the bag. The top seed isn’t.',
    plan:'Beat Sahit and pull for Pranav P over Anudeep. Finish with the better record and you’re No. 1.',
    watch:'If Anudeep finishes with the better record, he gets No. 1. If you both win or both lose, it comes down to the scoring ticker.',
    points:'Outscore Anudeep by more than 2.34 if your records match. Lamb being on bye makes those decimals feel a little bigger.'},
  3: {lane:'Playoffs clinched', hook:'Win and get the three. Lose and leave the door cracked.',
    plan:'Beat or tie Abhiram to lock No. 3. The two byes are already gone.',
    watch:'On a loss, root for Anudeep over Pranav P. Pranav P can pass you with a win and the PF edge; Abhiram can pass you in your own game. You can fall as far as No. 5, no farther.',
    points:'Abhiram needs a win by more than 19.14 to pass you at 8–6. You trail Pranav P by 167.90 PF if you finish tied on record.'},
  7: {lane:'Win and in', hook:'Win or tie and skip the calculator.',
    plan:'Beat or tie Anudeep to lock a top-five berth. If you lose, root for Abhishek over Ankith and Sahil over Aditya to keep both challengers at six wins.',
    watch:'At 7–7 you’re in by record if at most one of Abhiram, Ankith and Aditya finishes ahead of you. If two do, the wildcard is your safety net.',
    points:'You lead Ankith by 144.32 and Abhiram by 187.04 in the record race. If you fall into the wildcard pool, Sahil starts 42.36 behind you.'},
  10: {lane:'Win and in', hook:'McBride’s on bye. The standings aren’t.',
    plan:'Beat or tie Roshik and you’re in by record. Win by more than 19.14 to jump him at 8–6.',
    watch:'If you lose, pull for Abhishek and Sahil. You stay top five if at most one of Pranav P, Ankith and Aditya finishes ahead of you.',
    points:'At 7–7, you need to gain more than 42.72 on Ankith if he wins, while Aditya starts 212.20 behind you. Wildcard fallback: gain more than 144.68 on Sahil and clear everyone else left out.'},
  4: {lane:'Top-five chase', hook:'First beat Abhishek. Then check the Garden.',
    plan:'Win and root for Roshik over Abhiram. If that happens, protect your PF lead over Abhiram and, if he wins, Aditya. The alternate route is an Anudeep win plus a huge PF swing past Pranav P.',
    watch:'At 7–7, no more than one of Pranav P, Abhiram and Aditya can finish ahead of you. A loss takes the record route off the board.',
    points:'You lead Abhiram by 42.72 and Aditya by 254.92; Pranav P leads you by 144.32. If it’s wildcard or bust, you need to gain more than 101.96 on Sahil and lead the remaining pool.'},
  9: {lane:'Needs help + points', hook:'Cook’s going to need a second oven.',
    plan:'Beat Sahil. Root for Roshik and Anudeep to knock the two 7–6 teams down to 7–7, and for Abhishek to keep Ankith at six wins.',
    watch:'Even with a win, you need at most one of Pranav P, Abhiram and Ankith ahead of you. At least one of the 7–6 teams has to lose and get passed on points.',
    points:'You trail Abhiram by 212.20, Pranav P by 399.24 and Ankith by 254.92. For the wildcard, beat Sahil head-to-head by more than 356.88 and clear everyone else outside the five.'},
  6: {lane:'Wildcard leader among outsiders', hook:'The Jet wants Pranav P upstairs.',
    plan:'Put up the points against Aditya and root for Pranav P to beat Anudeep. A win puts Pranav P safely inside the top five and out of your wildcard lane.',
    watch:'You can’t crack the top five by record. A loss doesn’t kill the wildcard, but if Pranav P misses the five he immediately becomes the biggest threat.',
    points:'If Pranav P falls out, gain more than 42.36 on him. You start 84.36 clear of Taaha, 101.96 clear of Ankith and 144.68 clear of Abhiram if they’re in the pool.'},
  2: {lane:'Spoiler · wildcard long shot', hook:'No record berth, but there’s one you can wreck.',
    plan:'Beat Ankith to shut his top-five door and secure your own place out of the bottom two. Outside a points miracle, your road is the Toilet Bowl and a shot at 1.01.',
    watch:'A loss still keeps you out of the bottom two in the normal bracket, where none of the three current 4–9 teams grabs the wildcard.',
    points:'The wildcard takes a win, more than a 363.16 gain on Sahil and a pass of every other nonqualifier. Root for Pranav P to lock a record berth if the points start piling up.'},
  5: {lane:'Toilet Bowl cut line', hook:'Win the head-to-head. Make Sahit chase a mountain.',
    plan:'Beat Gary & Naveen and root for Pranav J over Sahit. If all three 4–9 teams miss the wildcard, a win and a Sahit loss get you clear.',
    watch:'If you win and Sahit wins, you still hold the big PF edge. Lose and you get the bottom-two bye in the normal bracket.',
    points:'Sahit has to gain more than 331.34 to pass you at 5–9. Your wildcard long shot starts with gaining more than 84.36 on Sahil and leading the remaining pool.'},
  11: {lane:'Toilet Bowl cut line', hook:'One win buys a very real shot at 1.01.',
    plan:'Beat Taaha and root for Pranav J over Sahit. In the normal bracket, that win gets you clear if Sahit loses.',
    watch:'If you and Sahit both win, defend the PF lead. If you lose, you get the bottom-two bye unless the wildcard reshuffles the bottom of the bracket.',
    points:'Sahit needs to gain more than 155.92 to pass you at 5–9. For the wildcard long shot, win and gain more than 259.78 on Sahil while passing the rest of the pool.'},
  8: {lane:'Toilet Bowl cut line', hook:'The upset gets you to the door. The points turn the key.',
    plan:'Beat Pranav J, and root for Gary & Naveen over Taaha: that’s the smaller PF gap to erase. In the normal bracket, a loss puts you in the bottom two.',
    watch:'A win alone is not enough. If all three miss the wildcard, you also have to pass the winner of Taaha vs. Gary & Naveen on points.',
    points:'Gain more than 155.92 if Gary & Naveen win, or more than 331.34 if Taaha wins. The wildcard requires gaining more than 415.70 on Sahil and leading the remaining pool.'}
};
