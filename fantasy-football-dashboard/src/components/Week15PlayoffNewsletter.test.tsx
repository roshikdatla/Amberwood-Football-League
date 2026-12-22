import React from 'react';
import {fireEvent,render,screen} from '@testing-library/react';
import Week15PlayoffNewsletter from './Week15PlayoffNewsletter';
import issue from '../data/week15Playoffs2026.json';
test('all four final scores reconcile with their last kickoff window',()=>{
 expect(issue.games).toHaveLength(4);
 issue.games.forEach(g=>{const last=g.timeline[g.timeline.length-1];expect([last.a,last.b]).toEqual([g.leftScore,g.rightScore]);});
});
test('likely bye lineups use legal distinct starters and records match eight actual plus three estimated opponents',()=>{
 const actual=issue.games.flatMap(g=>[g.leftScore,g.rightScore]);expect(actual).toHaveLength(8);
 issue.byes.forEach(b=>{expect(b.positions.map(p=>p.slot)).toEqual(['QB','RB','RB','WR','WR','TE','FLEX','FLEX','K','DEF']);expect(new Set(b.positions.map(p=>p.name)).size).toBe(10);expect(b.positions.reduce((n,p)=>n+p.score,0)).toBeCloseTo(b.score,2);expect(b.activeWins).toBe(actual.filter(n=>n<b.score).length);expect(b.wins).toBe(actual.concat(issue.byes.map(x=>x.score)).filter(n=>n<b.score).length);});
});
test('renders six separate predictions, two factors apiece, with expansion for scores and bye teams',()=>{
 const {container}=render(<Week15PlayoffNewsletter/>);expect(container.querySelectorAll('#recaps .w15-game>details')).toHaveLength(4);expect(container.querySelectorAll('#byes details')).toHaveLength(4);expect(container.querySelectorAll('#preview article')).toHaveLength(6);expect(container.querySelectorAll('.w15-factor')).toHaveLength(12);expect(screen.getAllByText(/Amberwood AI’s pick:/)).toHaveLength(6);expect(screen.getByText(/Drake London is in concussion protocol/)).toBeTruthy();
});

test('uses likely starts, not retrospective optimal lineups; hosts the six concise, separate sections',()=>{
 const {container}=render(<Week15PlayoffNewsletter/>);
 expect(issue.byes.map(b=>[b.name,b.score,b.wins,b.activeWins])).toEqual([['Anudeep',100.88,0,0],['Pranav J',147.1,8,5],['Taaha',115.28,4,2],['Sahit',111.2,3,2]]);
 expect(issue.byes[0].positions.map(x=>x.name)).toContain('Drake London');expect(issue.byes[0].positions.map(x=>x.name)).not.toContain('Sean Tucker');
 expect(Array.from(container.querySelectorAll('.week-one-section>header h2')).map(h=>h.textContent)).toEqual(['Recaps','Game Balls','Mickey of the Week','Bye Week','Power Rankings','Week 16 Preview']);
 expect(container.querySelectorAll('.w15-power li')).toHaveLength(12);expect(container.querySelectorAll('.w15-power li span')).toHaveLength(12);
 for(const a of Array.from(container.querySelectorAll('.w15 nav a'))){expect(container.querySelector(a.getAttribute('href')!)).toBeTruthy();}
});

test('one ElevenLabs call per game, with transcripts, no outbound video links or old opening video',()=>{
 const {container}=render(<Week15PlayoffNewsletter/>);
 const cards=Array.from(container.querySelectorAll('.w15-game'));
 const players=cards.map(c=>c.querySelector('audio')!);
 expect(players).toHaveLength(4);expect(new Set(players.map(a=>a.getAttribute('src'))).size).toBe(4);
 for(let i=0;i<cards.length;i++){const c=cards[i];
  expect(c.querySelectorAll('audio')).toHaveLength(1);
  expect(c.querySelectorAll('a')).toHaveLength(0);expect(c.querySelector('.w15-transcript p')?.textContent?.length).toBeGreaterThan(100);
  expect(players[i].controls).toBe(true);expect(players[i].autoplay).toBe(false);expect(players[i].preload).toBe('none');
 }
 expect(container.querySelector('video')).toBeNull();expect(screen.getAllByText(/Narrated with ElevenLabs/)).toHaveLength(4);
 expect(container.querySelector('.w15-cover audio')).toBeNull();
 expect(container.querySelector('.w15-cover button')).toBeNull();
 expect(container.querySelector('.w15-opening-audio')).toBeNull();
 expect(container.querySelectorAll('audio')).toHaveLength(4);
 fireEvent.play(players[0]);
 const pause=jest.fn();Object.defineProperty(players[0],'paused',{get:()=>false});
 Object.defineProperty(players[0],'pause',{value:pause});fireEvent.play(players[1]);expect(pause).toHaveBeenCalledTimes(1);
});

test('recap cards use the prior edition scorecard with team names, managers, final scores and winner highlight',()=>{
 const {container}=render(<Week15PlayoffNewsletter/>);
 const cards=Array.from(container.querySelectorAll('#recaps .w15-game.week-one-recap'));
 expect(cards).toHaveLength(4);
 const expected=[['Jeanty Morgan Chase & Co.','Super O-Marion Bro'],['Olave Garden','J J the Jet Plane'],['The Buckster Bo Shough','Zero Dark Purdy'],['GarVeen','Cookin Sutton Biryani']];
 cards.forEach((card,i)=>{
  const game=issue.games[i];
  const score=card.querySelector('.week-one-scoreboard');
  expect(card.querySelector('.week-one-card-meta b')?.textContent).toBe('Final');
  expect(Array.from(score!.querySelectorAll('strong')).map(n=>n.textContent)).toEqual(expected[i]);
  expect(Array.from(score!.querySelectorAll('span')).map(n=>n.textContent)).toEqual([game.left,game.right]);
  expect(Array.from(score!.querySelectorAll('b')).map(n=>n.textContent)).toEqual([game.leftScore.toFixed(2),game.rightScore.toFixed(2)]);
  expect(score!.querySelectorAll('.week-one-winner')).toHaveLength(1);
  expect(score!.querySelector('.week-one-winner b')?.textContent).toBe(Math.max(game.leftScore,game.rightScore).toFixed(2));
  expect(card.querySelector('.week-one-recap-summary')?.textContent?.length).toBeGreaterThan(100);
  expect(card.querySelector('audio')).not.toBeNull();
 });
});

test('cover is a standalone full-width image without accompanying text or audio',()=>{
 const {container}=render(<Week15PlayoffNewsletter/>);
 const cover=container.querySelector('.w15-cover')!;
 expect(cover.tagName).toBe('FIGURE');
 expect(cover.textContent).toBe('');
 expect(cover.children).toHaveLength(1);
 expect(cover.querySelector('img')?.getAttribute('src')).toBe('/week15-recap-cover.png');
});
