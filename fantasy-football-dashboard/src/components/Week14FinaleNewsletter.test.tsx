import React from 'react';
import {fireEvent,render,screen,within} from '@testing-library/react';
import Week14FinaleNewsletter from './Week14FinaleNewsletter';
import issue from '../data/week14Finale2026.json';
test('separates the wild card, fourteen season awards, and both brackets',()=>{
 const {container}=render(<Week14FinaleNewsletter/>);
 expect(issue.standings.map(t=>t.id)).toEqual([1,12,3,7,4,6,10,9,11,2,8,5]);
 expect(within(container.querySelector('#field') as HTMLElement).getByText('No. 6 · Wild card')).toBeTruthy();
 expect(within(container.querySelector('#toilet-bowl') as HTMLElement).getByText('Abhiram vs. Abhishek')).toBeTruthy();
 expect(within(container.querySelector('#toilet-bowl') as HTMLElement).getByText('Aditya vs. Gary & Naveen')).toBeTruthy();
 expect(container.querySelectorAll('#field .finale-profile-stat')).toHaveLength(6);
 expect(within(container.querySelector('#field') as HTMLElement).getAllByText('Championship preview')).toHaveLength(6);
 expect(container.querySelector('#field .week-one-previews')).toBeNull();
 expect(container.querySelectorAll('#recaps article')).toHaveLength(6);
 expect(container.querySelectorAll('#superlatives article')).toHaveLength(14);
 expect(screen.getAllByText('First-round bye',{exact:false})).toHaveLength(2);
 expect(container.querySelectorAll('#predictions .finale-bracket')).toHaveLength(2);
 expect(within(screen.getByText('Wolf on Wall Street').closest('article') as HTMLElement).getByText('Roshik')).toBeTruthy();
 expect(within(screen.getByText('The Refresh Button').closest('article') as HTMLElement).getByText('Abhiram')).toBeTruthy();
 expect(within(screen.getByText('Special Teams Coordinator').closest('article') as HTMLElement).getByText('Pranav P',{selector:'.week-one-kicker'})).toBeTruthy();
 expect(container.querySelectorAll('.finale-criterion')).toHaveLength(14);
 expect(screen.getByRole('heading',{name:/^The Starting Lineup/})).toBeTruthy();
 for (const [title,winner,stat] of [
  ['QB · The Golden Headset','Anudeep','22.11 PPG'],
  ['RB · The Ground Crew','Anudeep','45.02 combined PPG'],
  ['WR · Air Traffic Control','Pranav J','44.47 combined PPG'],
  ['TE · The Mismatch Department','Abhiram','19.19 PPG'],
  ['FLEX · The Last Word','Anudeep','16.41 combined PPG'],
 ]) {
  const card=within(screen.getByText(title).closest('article') as HTMLElement);
  expect(card.getByText(winner,{selector:'.week-one-kicker'})).toBeTruthy();
  expect(card.getByText(stat,{exact:false})).toBeTruthy();
 }
 expect(screen.queryByRole('heading',{name:/^The Season Stories/})).toBeNull();
 expect(screen.queryByText('Most Improved Team')).toBeNull();
 expect(screen.queryByText('Rookie of the Year')).toBeNull();
 expect(screen.getAllByText('Special Teams Coordinator')).toHaveLength(1);
 expect(screen.queryByText('Worst Draft')).toBeNull();
 expect(screen.queryByText('Walking Wounded')).toBeNull();
 expect(screen.queryByText('Toilet Bowl Champ')).toBeNull();
 expect(screen.queryByText(/20-10-5/)).toBeNull();
});

test('shows all 12 teams for each Starting Lineup award in collapsed PPG rankings',()=>{
 const {container}=render(<Week14FinaleNewsletter/>);
 const lineup=container.querySelector('#starting-lineup')?.nextElementSibling as HTMLElement;
 expect(lineup.querySelectorAll('article')).toHaveLength(6);
 expect(within(lineup).getByText('Special Teams Coordinator')).toBeTruthy();
 expect(screen.queryByRole('link',{name:'Jump to full team PPG rankings'})).toBeNull();
 const groups=[
  ['QB','Anudeep','22.11'],['RB','Anudeep','45.02'],['WR','Pranav J','44.47'],
  ['TE','Abhiram','19.19'],['FLEX','Anudeep','16.41'],['K/DST','Pranav P','19.39'],
 ];
 for (const [label,winner,ppg] of groups) {
  const summary=within(lineup).getByText('full '+label+' rankings').closest('summary') as HTMLElement;
  const details=summary.parentElement as HTMLDetailsElement;
  expect(details.open).toBe(false);
  fireEvent.click(summary);
  expect(details.open).toBe(true);
  const table=within(details).getByRole('table',{name:label+' regular-season PPG rankings'});
  const rows=within(table).getAllByRole('row').slice(1);
  expect(rows).toHaveLength(12);
  expect(within(rows[0]).getByRole('rowheader',{name:winner})).toBeTruthy();
  expect(within(rows[0]).getByText(ppg)).toBeTruthy();
  const scores=rows.map(row=>Number(row.lastElementChild?.textContent));
  expect(scores).toEqual([...scores].sort((a,b)=>b-a));
  expect(new Set(rows.map(row=>within(row).getByRole('rowheader').textContent)).size).toBe(12);
  fireEvent.click(summary);
  expect(details.open).toBe(false);
 }
});
