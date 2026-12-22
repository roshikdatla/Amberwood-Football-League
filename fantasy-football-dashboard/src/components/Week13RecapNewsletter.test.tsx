import '@testing-library/jest-dom';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import CurrentSeasonNewsletterCollection from './CurrentSeasonNewsletterCollection';
import Week13RecapNewsletter from './Week13RecapNewsletter';
import { activeSeason } from '../config/seasons';
import { forecast, guide, issue, mickey, pairs, previews, teams } from '../data/week13Recap2026';
import ledger from '../data/week13Trades2026.json';
import allLedger from '../data/week13TradesAllPoints2026.json';
import faabLedger from '../data/week13TradesFaabPoints2026.json';

test('main card renders six finals, all 12 rooting cards and the full forecast', () => {
  const {container} = render(<Week13RecapNewsletter />);
  expect(screen.getAllByText('Final', {exact:true})).toHaveLength(6);
  expect(screen.getByText('Taaha · 93.46 pts')).toBeInTheDocument();
  expect(screen.getByText('Amberwood AI’s Prediction')).toBeInTheDocument();
  expect(screen.getByText('Hammer vs. Nail',{selector:'h2'})).toBeInTheDocument();
  expect(screen.queryByText(/Draft-pick moves/i)).not.toBeInTheDocument();
  expect(screen.getByText('Seed 6 · Wildcard')).toBeInTheDocument();
  expect(container.querySelectorAll('.afl13-guide')).toHaveLength(12);
  expect(container.querySelectorAll('.afl13-ranks li')).toHaveLength(12);
  expect(container.querySelectorAll('.afl13-critical')).toHaveLength(6);
  expect(container.querySelectorAll('.afl13-deals article')).toHaveLength(ledger.trades.length-Object.keys(faabLedger.matches).length);
  expect(mickey.id).toBe(5);
});

test('actual and projected scores use the correct fixtures; wildcard overrides record rank', () => {
  expect(issue.completedWeek).toBe(13);
  expect(teams.every(t=>t.wins+t.losses+t.ties===13)).toBe(true);
  expect(pairs.map(p=>p.map(t=>t.id))).toEqual([[6,7],[2,3],[12,4],[5,9],[1,10],[8,11]]);
  expect(previews.map(p=>[p.home,p.away])).toEqual(issue.fixtures['14']);
  expect(Object.keys(guide)).toHaveLength(12);
  expect(forecast.rows.every(t=>t.wins+t.losses+t.ties===14)).toBe(true);
  expect(forecast.seeds.map(t=>t.id)).toEqual([1,12,3,7,4,6]);
  expect(forecast.rows.map(t=>t.id)).toEqual([1,12,3,7,4,10,6,9,11,2,5,8]);
  expect(forecast.byes.map(t=>t.id)).toEqual([5,8]);
});

test('trade ledger balances across deals and teams', () => {
  expect(ledger.throughWeek).toBe(13);
  expect(ledger.teams).toHaveLength(12);
  expect(ledger.trades.length).toBeGreaterThan(0);
  expect(new Set(ledger.trades.map(t=>t.id)).size).toBe(ledger.trades.length);
  expect(ledger.teams.reduce((n,t)=>n+t.net,0)).toBeCloseTo(0,2);
  ledger.trades.forEach(t=>expect(t.sides.reduce((n,s)=>n+s.net,0)).toBeCloseTo(0,2));
});

test('opening playoff issue leads the archive and previous editions remain available', () => {
  const {container}=render(<CurrentSeasonNewsletterCollection />);
  expect(activeSeason.latestNewsletterPath).toBe('/newsletters/week15-recap');
  expect(container.querySelector('.newsletter-card a')).toHaveAttribute('href','/newsletters/week15-recap');
  expect(container.querySelector('a[href="/newsletters/week14-recap"]')).toBeInTheDocument();
  expect(container.querySelector('a[href="/newsletters/week13-recap"]')).toBeInTheDocument();
  expect(container.querySelector('a[href="/newsletters/week12-recap"]')).toBeInTheDocument();
});

test('features the three biggest net swings and keeps every smaller trade in order', () => {
  const {container}=render(<Week13RecapNewsletter />);
  fireEvent.click(screen.getByRole('button',{name:'Starter Points'}));
  const cards = Array.from(container.querySelectorAll<HTMLElement>('#ranked-deals .afl13-deal'));
  const featured = container.querySelectorAll('.afl13-featured-deals .afl13-deal');
  expect(featured).toHaveLength(3);
  expect(featured[0].querySelector('summary')).toHaveTextContent('181.20pt swing');
  expect(featured[0].querySelector('summary')).not.toHaveTextContent('Christian Watson');
  const leadingDeal = featured[0].querySelector('details')!;
  expect(leadingDeal.open).toBe(false);
  leadingDeal.querySelector('summary')!.click();
  expect(leadingDeal.open).toBe(true);
  expect(featured[0]).toHaveTextContent('Christian Watson');
  expect(featured[1]).toHaveTextContent('89.70pt swing');
  expect(featured[2]).toHaveTextContent('81.80pt swing');
  expect(cards).toHaveLength(24);
  const values = cards.map(card => Number(card.dataset.impact));
  expect(values).toEqual([...values].sort((a,b)=>b-a));
  expect(cards.at(-1)).toHaveTextContent('0.00pt swing');
  const other = container.querySelector<HTMLDetailsElement>('#ranked-deals > details')!;
  expect(other.open).toBe(false);
  other.querySelector('summary')!.click();
  expect(other.open).toBe(true);
  expect(other.querySelectorAll('.afl13-deal')).toHaveLength(21);
});


test('compares all rostered scoring and actual starter scoring without changing trade coverage', () => {
  const {container}=render(<Week13RecapNewsletter />);
  const all=screen.getByRole('button',{name:'All Points'});
  const starter=screen.getByRole('button',{name:'Starter Points'});
  const teamRow=()=>Array.from(container.querySelectorAll('.afl13-trades tbody tr')).find(row=>row.querySelector('th')?.textContent==='Ankith');
  const impact=()=>container.querySelector('.afl13-featured-deals article')?.getAttribute('data-impact');
  fireEvent.click(all);
  expect(all).toHaveAttribute('aria-pressed','true');
  expect(impact()).toBe('171.1');
  expect(teamRow()).toHaveTextContent('376.70337.86+38.84');
  fireEvent.click(starter);
  expect(starter).toHaveAttribute('aria-pressed','true');
  expect(impact()).toBe('181.2');
  expect(teamRow()).toHaveTextContent('358.80290.40+68.40');
  fireEvent.click(all);
  expect(impact()).toBe('171.1');
  expect(Object.keys(allLedger.sides)).toHaveLength(54);
  expect(allLedger.teams.reduce((n,t)=>n+t.net,0)).toBeCloseTo(0,2);
  expect(allLedger.withoutMatchupScore).toHaveLength(0);
  expect(allLedger.unattributed).toHaveLength(0);
});


test('all 12 rooting cards use short labeled bullet lists without taglines', () => {
  const {container}=render(<Week13RecapNewsletter />);
  const section=container.querySelector('#rooting-guide')!;
  expect(section.querySelector('.week-one-kicker, .afl13-hook')).not.toBeInTheDocument();
  expect(section.querySelector('details')).not.toBeInTheDocument();
  expect(section.querySelector('.week-one-section-heading')?.nextElementSibling).toHaveClass('afl13-team-nav');
  const cards=Array.from(section.querySelectorAll('.afl13-guide'));
  expect(cards).toHaveLength(12);
  cards.forEach(card=>{
    expect(card.querySelector('.afl13-root-for h4')).toHaveTextContent('Root for');
    expect(card.querySelector('.afl13-root-against h4')).toHaveTextContent('Root against');
    expect(card.querySelectorAll('.afl13-root-for li').length).toBeGreaterThan(0);
    expect(card.querySelectorAll('.afl13-root-against li').length).toBeGreaterThan(0);
  });
  expect(section.querySelectorAll('#root-team-4 .afl13-pf li')).toHaveLength(2);
  expect(section.querySelector('#root-team-4 .afl13-root-for')).toHaveTextContent('AND Roshik beats Abhiram');
});

test('rooting paths show conjunctions, alternatives, and fallback conditions on their own lines', () => {
  const {container}=render(<Week13RecapNewsletter />);
  const path=(id:number,side:string)=>container.querySelector('#root-team-'+id+' .afl13-root-'+side)!;
  expect(path(4,'for').querySelector('li:nth-child(2) .afl13-root-join')).toHaveTextContent('AND');
  expect(path(4,'against').querySelector('li:nth-child(2) .afl13-root-join')).toHaveTextContent('OR');
  const pranav=path(7,'for').querySelectorAll('.afl13-root-group');
  expect(pranav[0]).toHaveTextContent('OR Tie Anudeep.');
  expect(pranav[1]).toHaveTextContent('If you lose: the clean fallback');
  expect(pranav[1]).toHaveTextContent('AND Sahil beats Aditya.');
  Object.values(guide).forEach(card=>[...card.for,...card.against].forEach(group=>{
    expect(Boolean(group.join)).toBe(group.items.length>1);
  }));
});

test('rooting guide keeps the actionable point gaps and hides swings over 120', () => {
  const {container}=render(<Week13RecapNewsletter />);
  const ankith=container.querySelector('#root-team-4 .afl13-pf')!;
  expect(ankith).toHaveTextContent('42.72');
  expect(ankith).toHaveTextContent('101.96');
  expect(ankith).not.toHaveTextContent('144.32');
  expect(container.querySelector('#root-team-8 .afl13-pf')).not.toBeInTheDocument();
  const tickers=Array.from(container.querySelectorAll('.afl13-pf'));
  expect(tickers.length).toBeGreaterThan(0);
  const gaps=tickers.flatMap(el=>el.textContent?.match(/\d+\.\d{2}/g) || []).map(Number);
  expect(Math.max(...gaps)).toBeLessThanOrEqual(120);
});

test('pure player-for-FAAB deals are separate, sorted by value, and use unique affordable pickups', () => {
  const {container}=render(<Week13RecapNewsletter />);
  expect(container.querySelectorAll('.afl13-deal')).toHaveLength(24);
  const button=screen.getByRole('button',{name:'FAAB Trades'});
  fireEvent.click(button);
  expect(button).toHaveAttribute('aria-pressed','true');
  expect(screen.getByText('30 player-for-FAAB deals')).toBeInTheDocument();
  expect(container.querySelector('.afl13-trades')).not.toBeInTheDocument();
  const cards=Array.from(container.querySelectorAll<HTMLElement>('.afl13-faab-deal'));
  const rates=cards.map(c=>Number(c.dataset.rate));
  expect(cards).toHaveLength(30);
  expect(rates).toEqual([...rates].sort((a,b)=>b-a));
  expect(cards[0].querySelector('summary')).toHaveTextContent('Antonio Williams');
  expect(cards[0].querySelector('summary')).toHaveTextContent('22.17');
  expect(cards[1].querySelector('summary')).toHaveTextContent('Jordan Love');
  const credited=new Set<string>();
  for(const [tradeId,sides] of Object.entries(faabLedger.matches)){
    const trade=ledger.trades.find(t=>t.id===tradeId)!;
    expect(trade.sides.some(s=>s.incoming.length===1 && s.incoming[0].kind==='player')).toBe(true);
    expect(trade.sides.some(s=>s.incoming.length>0 && s.incoming.every(p=>p.kind==='faab'))).toBe(true);
    for(const receipt of Object.values(sides)){
      const claim=receipt.claim;
      if(!claim) continue;
      expect(claim.bid).toBeGreaterThan(0);
      expect(claim.bid).toBeLessThanOrEqual(receipt.amount);
      expect(Date.parse(claim.date)).toBeGreaterThan(Date.parse(trade.date));
      expect(credited.has(claim.id)).toBe(false);
      credited.add(claim.id);
    }
  }
  expect(credited.size).toBe(faabLedger.creditedClaims);
  expect(credited.size).toBeGreaterThan(0);
  expect(screen.getByText(/Kalif Raymond · \$6 bid/)).toBeInTheDocument();
  expect(screen.getByText(/D\/ST waiver pickups don’t count/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button',{name:'All Points'}));
  expect(container.querySelectorAll('.afl13-deal')).toHaveLength(24);
});
