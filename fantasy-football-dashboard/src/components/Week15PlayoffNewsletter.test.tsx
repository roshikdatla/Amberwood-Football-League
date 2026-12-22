import React from 'react';
import {render,screen} from '@testing-library/react';
import Week15PlayoffNewsletter from './Week15PlayoffNewsletter';
import issue from '../data/week15Playoffs2026.json';
test('all four final scores reconcile with their last kickoff window',()=>{
 expect(issue.games).toHaveLength(4);
 issue.games.forEach(g=>{const last=g.timeline[g.timeline.length-1];expect([last.a,last.b]).toEqual([g.leftScore,g.rightScore]);});
});
test('bye ceilings use legal distinct starters and records match eight actual plus three estimated opponents',()=>{
 const actual=issue.games.flatMap(g=>[g.leftScore,g.rightScore]);expect(actual).toHaveLength(8);
 issue.byes.forEach(b=>{expect(b.positions.map(p=>p.slot)).toEqual(['QB','RB','RB','WR','WR','TE','FLEX','FLEX','K','DEF']);expect(new Set(b.positions.map(p=>p.name)).size).toBe(10);expect(b.positions.reduce((n,p)=>n+p.score,0)).toBeCloseTo(b.score,2);expect(b.activeWins).toBe(actual.filter(n=>n<b.score).length);expect(b.wins).toBe(actual.concat(issue.byes.map(x=>x.score)).filter(n=>n<b.score).length);});
});
test('renders six separate predictions, two factors apiece, with expansion for scores and bye teams',()=>{
 const {container}=render(<Week15PlayoffNewsletter/>);expect(container.querySelectorAll('#recaps details')).toHaveLength(4);expect(container.querySelectorAll('#byes details')).toHaveLength(4);expect(container.querySelectorAll('#preview article')).toHaveLength(6);expect(container.querySelectorAll('.w15-factor')).toHaveLength(12);expect(screen.getAllByText(/Amberwood AI’s pick:/)).toHaveLength(6);expect(screen.getByText(/Drake London is in concussion protocol/)).toBeTruthy();
});
