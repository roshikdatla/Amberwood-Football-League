import React from 'react';
import {render,screen,within} from '@testing-library/react';
import Week14FinaleNewsletter from './Week14FinaleNewsletter';
import issue from '../data/week14Finale2026.json';
test('separates the wild card, eighteen season awards, and both brackets',()=>{
 const {container}=render(<Week14FinaleNewsletter/>);
 expect(issue.standings.map(t=>t.id)).toEqual([1,12,3,7,4,6,10,9,11,2,8,5]);
 expect(within(container.querySelector('#field') as HTMLElement).getByText('No. 6 · Wild card')).toBeTruthy();
 expect(within(container.querySelector('#toilet-bowl') as HTMLElement).getByText('Abhiram vs. Abhishek')).toBeTruthy();
 expect(within(container.querySelector('#toilet-bowl') as HTMLElement).getByText('Aditya vs. Gary & Naveen')).toBeTruthy();
 expect(container.querySelectorAll('#field .finale-profile-stat')).toHaveLength(6);
 expect(within(container.querySelector('#field') as HTMLElement).getAllByText('Championship preview')).toHaveLength(6);
 expect(container.querySelector('#field .week-one-previews')).toBeNull();
 expect(container.querySelectorAll('#recaps article')).toHaveLength(6);
 expect(container.querySelectorAll('#superlatives article')).toHaveLength(18);
 expect(screen.getAllByText('First-round bye',{exact:false})).toHaveLength(2);
 expect(container.querySelectorAll('#predictions .finale-bracket')).toHaveLength(2);
 expect(within(screen.getByText('Wolf on Wall Street').closest('article') as HTMLElement).getByText('Roshik')).toBeTruthy();
 expect(within(screen.getByText('The Refresh Button').closest('article') as HTMLElement).getByText('Abhiram')).toBeTruthy();
 expect(within(screen.getByText('Special Teams Coordinator').closest('article') as HTMLElement).getByText('Pranav P')).toBeTruthy();
 expect(container.querySelectorAll('.finale-criterion')).toHaveLength(18);
 expect(screen.getByRole('heading',{name:/^The Starting Lineup/})).toBeTruthy();
 for (const [title,winner,stat] of [
  ['QB · The Golden Headset','Anudeep','22.11 PPG'],
  ['RB · The Ground Crew','Anudeep','45.02 combined PPG'],
  ['WR · Air Traffic Control','Pranav J','44.47 combined PPG'],
  ['TE · The Mismatch Department','Abhiram','19.19 PPG'],
  ['FLEX · The Last Word','Anudeep','16.41 combined PPG'],
 ]) {
  const card=within(screen.getByText(title).closest('article') as HTMLElement);
  expect(card.getByText(winner)).toBeTruthy();
  expect(card.getByText(stat,{exact:false})).toBeTruthy();
 }
 expect(screen.queryByText('Worst Draft')).toBeNull();
 expect(screen.queryByText('Walking Wounded')).toBeNull();
 expect(screen.queryByText('Toilet Bowl Champ')).toBeNull();
 expect(screen.queryByText(/20-10-5/)).toBeNull();
});
