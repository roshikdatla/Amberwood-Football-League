type Position = 'QB' | 'RB' | 'WR' | 'TE' | 'FLEX' | 'K/DST';
// Weeks 1–14 Sleeper lineup points, in hundredths, sorted before PPG rounding.
export const lineupRankings: Record<Position, readonly (readonly [number, number])[]> = {
 'QB': [[1, 30958], [11, 29896], [6, 29166], [12, 28462], [2, 28342], [4, 27758], [8, 26262], [9, 24214], [5, 22878], [7, 20022], [3, 19960], [10, 17052]],
 'RB': [[1, 63030], [7, 58410], [6, 52880], [12, 51310], [5, 48330], [3, 45780], [10, 45250], [11, 42840], [9, 42550], [4, 40880], [2, 32710], [8, 32030]],
 'WR': [[12, 62260], [5, 60636], [4, 54270], [1, 52260], [3, 52230], [7, 51560], [6, 47850], [11, 47510], [9, 46480], [10, 45000], [2, 39820], [8, 39478]],
 'TE': [[10, 26870], [6, 21310], [3, 20310], [7, 19290], [1, 18610], [12, 16640], [4, 14710], [2, 12500], [11, 12490], [8, 10660], [5, 9960], [9, 8190]],
 'FLEX': [[1, 22970], [7, 22360], [4, 22240], [3, 22050], [6, 21878], [12, 21470], [5, 21150], [10, 20870], [11, 17360], [8, 16670], [2, 16060], [9, 14240]],
 'K/DST': [[7, 27140], [12, 24560], [8, 23480], [1, 21710], [2, 21200], [10, 20910], [4, 20590], [5, 20320], [6, 19180], [3, 18180], [9, 18090], [11, 17960]],
};

type Award = {title:string,winner:string,criterion:string,stat:string,body:string,pending?:boolean,ranking?:Position};
export const awardGroups: {title:string,medal:string,awards:Award[]}[]=[
 {title:'The Draft Room',medal:'◈',awards:[
  {title:'Major Key',criterion:'Drafted Amberwood’s highest-scoring player.',winner:'Anudeep · Jahmyr Gibbs',stat:'368.40 points · No. 1 overall',body:'First pick, first in points. Jaxon Smith-Njigba threw 45.60 at him on the final weekend and still came up 4.14 short. Anudeep got the answer right before anyone else got a turn.'},
  {title:'Biggest Draft Bust',criterion:'Biggest fall from where a player was picked at his position to where he finished, among non-keepers in Rounds 1–3.',winner:'Sahit · A.J. Brown',stat:'WR6 off the board → WR132',body:'Sahit took Brown at No. 12. Brown scored 22.80 all season. For scale, Jaxon Smith-Njigba scored exactly two A.J. Browns in Week 14.'},
  {title:'Best Draft',criterion:'Best average season scoring finish by position among the team’s original QB, RB, WR and TE picks.',winner:'Sahil',stat:'64th percentile · best draft class',body:'At No. 89, Sahil found QB4 in Dak Prescott. Twenty-four picks later he found TE2 in Isaiah Likely. Somebody check whether Sahil had tomorrow’s paper.'},
 ]},
 {title:'The Front Office',medal:'✦',awards:[
  {title:'Dream Machine',criterion:'Fewest successful waiver claims and direct free-agent adds combined.',winner:'Aditya',stat:'14 additions · fewest in Amberwood',body:'Seven claims, seven direct adds. Abhiram made more than 14 times as many adds. The two finished one spot apart in the standings.'},
  {title:'Used Car Salesman',criterion:'Most completed trades, excluding deals that were only one player for FAAB.',winner:'Abhiram',stat:'10 qualifying trades · league high',body:'Abhiram was in 10 of the 24 eligible deals, three clear of Ankith. If your roster had a check-engine light, Abhiram had an offer.'},
  {title:'The Refresh Button',criterion:'Most successful waiver claims and direct free-agent adds combined.',winner:'Abhiram',stat:'204 additions · most in Amberwood',body:'54 claims. 150 direct adds. That’s a whole Aditya season every week, with eight moves to spare. Hang the refresh button in the rafters.'},
  {title:'Waiver Wizard',criterion:'Most points from one undrafted pickup in a single stint, including points scored on the bench.',winner:'Abhishek · Brock Purdy',stat:'272.96 points after the pickup',body:'Undrafted, free and good for 228.32 points in Abhishek’s starting lineup. Zero Dark Purdy found its franchise quarterback for the price of naming the team after him.'},
  {title:'Wolf on Wall Street',criterion:'Biggest net gain in points from trades, counting what the players scored for their new teams. Player-for-FAAB-only deals don’t count.',winner:'Roshik',stat:'+183.00 net trade points · league high',body:'Christian Watson and RJ Harvey scored 352.80 for Roshik. The return package scored 169.80 for the other side. One deal accounted for his entire profit, and Watson helped clinch Ankith’s berth for free.'},
 ]},
 {title:'The Season Stories',medal:'⬢',awards:[
  {title:'The Schedule Is a Paid Actor',criterion:'Biggest shortfall between actual wins and expected wins against a random weekly opponent.',winner:'Taaha',stat:'86–68 all-play · 4 actual wins',body:'Play all 11 opponents every week and Taaha beats three playoff teams on the season ledger. Give him one opponent a week and 7.82 expected wins turn into four. Roll the credits.'},
  {title:'The Bench Warrant',criterion:'Biggest points swing from a same-position bench swap that would have flipped a loss into a win.',winner:'Ankith · Rhamondre Stevenson',stat:'+40.70 points from one swap',body:'Week 12: Breece Hall, 2.30. Stevenson, 43.00. Flip those two and Ankith’s 31.72-point loss becomes an 8.98-point win. No other same-position swap that could’ve flipped a game was worth more.'},
  {title:'Most Improved Team',criterion:'Biggest climb in the regular-season standings versus last year. More wins gained breaks a tie.',winner:'Abhiram',stat:'2–12 to 7–7 · league-best five-win gain',body:'Abhiram went from 12th to sixth by record and points. Roshik climbed six spots, too. The tiebreaker? Two extra wins for Roshik, five for Abhiram.'},
 ]},
 {title:'The Starting Lineup',medal:'★',awards:[
  {ranking:'QB',title:'QB · The Golden Headset',criterion:'Highest weekly average from the starting quarterback.',winner:'Anudeep',stat:'22.11 PPG · 309.58 points',body:'Joe Burrow put up 272.38 in 12 starts. Jordan Love covered the other two starts, and Anudeep held off GarVeen by 10.62.'},
  {ranking:'RB',title:'RB · The Ground Crew',criterion:'Highest combined weekly average from the two highest-scoring RBs in each starting lineup, even if they played at FLEX.',winner:'Anudeep',stat:'45.02 combined PPG · 630.30 points',body:'Jahmyr Gibbs and Javonte Williams ran up 89.00 in Week 12. Two guys nearly hung a hundred before the rest of the lineup clocked in.'},
  {ranking:'WR',title:'WR · Air Traffic Control',criterion:'Highest combined weekly average from the two highest-scoring WRs in each starting lineup, even if they played at FLEX.',winner:'Pranav J',stat:'44.47 combined PPG · 622.60 points',body:'CeeDee Lamb and Puka Nacua put up exactly 73.00 together twice. The receivers managed just 4.90 in the finale and still beat Taaha by 16.24 on the season.'},
  {ranking:'TE',title:'TE · The Mismatch Department',criterion:'Highest weekly average from the highest-scoring TE in each starting lineup, even if he played at FLEX.',winner:'Abhiram',stat:'19.19 PPG · 268.70 points',body:'Trey McBride supplied 150.90 in eight qualifying weeks. Even the relief crew got loose: Dalton Schultz and T.J. Hockenson each cleared 26 in a game.'},
  {ranking:'FLEX',title:'FLEX · The Last Word',criterion:'Highest combined weekly average from the two remaining RB, WR or TE starters after removing the top two RBs, top two WRs and top TE.',winner:'Anudeep',stat:'16.41 combined PPG · 229.70 points',body:'Thirty-five in the finale took Anudeep from sixth to first in the FLEX race. Pranav P won the matchup; Anudeep took the trophy by 6.10.'},
  {ranking:'K/DST',title:'Special Teams Coordinator',criterion:'Highest combined weekly average from starting kickers and defenses.',winner:'Pranav P',stat:'19.39 combined PPG · 271.40 points',body:'Kickers: 110.90. Defenses: 160.50. That’s 25.80 clear of the runner-up, Pranav J. Even the special teams race came down to which Pranav.'},
 ]},
];
