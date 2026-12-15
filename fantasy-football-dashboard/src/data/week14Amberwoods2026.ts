type Award = {title:string,winner:string,stat:string,body:string,pending?:boolean};
export const awardGroups: {title:string,medal:string,awards:Award[]}[]=[
 {title:'The Draft Room',medal:'◈',awards:[
  {title:'Major Key',winner:'Anudeep · Jahmyr Gibbs',stat:'368.40 points · No. 1 overall',body:'First pick, first in points. Jaxon Smith-Njigba threw 45.60 at him on the final weekend and still came up 4.14 short. Anudeep got the answer right before anyone else got a turn.'},
  {title:'Biggest Draft Bust',winner:'Sahit · A.J. Brown',stat:'WR6 off the board → WR132',body:'Sahit took Brown at No. 12. Brown scored 22.80 all season. For scale, Jaxon Smith-Njigba scored exactly two A.J. Browns in Week 14.'},
  {title:'Best Draft',winner:'Sahil',stat:'64th percentile · best draft class',body:'At No. 89, Sahil found QB4 in Dak Prescott. Twenty-four picks later he found TE2 in Isaiah Likely. Somebody check whether Sahil had tomorrow’s paper.'},
  {title:'Worst Draft',winner:'Sahit',stat:'38th percentile · lowest draft class',body:'The first round cost Sahit dearly. By the time he found KC Concepcion Jr. at No. 109, the kid needed to be a receiver, a running back and a licensed claims adjuster.'},
 ]},
 {title:'The Front Office',medal:'✦',awards:[
  {title:'Dream Machine',winner:'Aditya',stat:'14 additions · fewest in Amberwood',body:'Seven claims, seven direct adds. Abhiram made more than 14 times as many adds. The two finished one spot apart in the standings.'},
  {title:'Used Car Salesman',winner:'Anudeep',stat:'19 completed trades · league high',body:'Anudeep had a hand in 19 of Amberwood’s 54 trades. You came in for an oil change. You drove home without your RB2. He drove home with the No. 1 seed.'},
  {title:'The Refresh Button',winner:'Abhiram',stat:'204 additions · most in Amberwood',body:'54 claims. 150 direct adds. That’s a whole Aditya season every week, with eight moves to spare. Hang the refresh button in the rafters.'},
  {title:'Waiver Wizard',winner:'Abhishek · Brock Purdy',stat:'272.96 points after the pickup',body:'Undrafted, free and good for 228.32 points in Abhishek’s starting lineup. Zero Dark Purdy found its franchise quarterback for the price of naming the team after him.'},
  {title:'Wolf on Wall Street',winner:'Roshik',stat:'+183.00 net trade points · league high',body:'Christian Watson and RJ Harvey scored 352.80 for Roshik. The return package scored 169.80 for the other side. One deal accounted for his entire profit, and Watson helped clinch Ankith’s berth for free.'},
 ]},
 {title:'The Season Stories',medal:'⬢',awards:[
  {title:'The Schedule Is a Paid Actor',winner:'Taaha',stat:'86–68 all-play · 4 actual wins',body:'Play all 11 opponents every week and Taaha beats three playoff teams on the season ledger. Give him one opponent a week and 7.82 expected wins turn into four. Roll the credits.'},
  {title:'The Bench Warrant',winner:'Ankith · Rhamondre Stevenson',stat:'+40.70 points from one swap',body:'Week 12: Breece Hall, 2.30. Stevenson, 43.00. Flip those two and Ankith’s 31.72-point loss becomes an 8.98-point win. No other same-position swap that could’ve flipped a game was worth more.'},
  {title:'Special Teams Coordinator',winner:'Pranav P',stat:'271.40 starting K/DST points · league high',body:'Kickers: 110.90. Defenses: 160.50. That’s 25.80 clear of the runner-up, Pranav J. Even the special teams race came down to which Pranav.'},
  {title:'Rookie of the Year',winner:'Naveen · GarVeen',stat:'Amberwood’s only rookie manager',body:'Naveen and Gary closed with 157.64, enough to beat nine of the other 11 teams. Welcome to Amberwood, rook. Your first postseason assignment is a rematch with the guy who beat you by 25.60.'},
  {title:'Most Improved Team',winner:'Abhiram',stat:'2–12 to 7–7 · league-best five-win gain',body:'Abhiram went from 12th to sixth by record and points. Roshik climbed six spots, too. The tiebreaker? Two extra wins for Roshik, five for Abhiram.'},
 ]},
];
