type Award = {title:string,winner:string,stat:string,body:string,pending?:boolean};
export const awardGroups: {title:string,medal:string,awards:Award[]}[]=[
 {title:'The Draft Room',medal:'◈',awards:[
  {title:'Major Key',winner:'Anudeep · Jahmyr Gibbs',stat:'368.40 points · No. 1 overall',body:'Anudeep had the first pick and used it on the player who led the entire league in scoring. Gibbs edged Jaxon Smith-Njigba by 4.14. No need to review that call.'},
  {title:'Biggest Draft Bust',winner:'Sahit · A.J. Brown',stat:'WR6 off the board → WR132',body:'Brown went 12th overall and finished with 22.80 points. That was the biggest positional slide among non-keeper picks in the first three rounds. Sahit spent a first-rounder and got less than an ordinary Sunday from this season’s best receivers.'},
  {title:'Best Draft',winner:'Sahil',stat:'64th percentile · best draft class',body:'Dak Prescott at pick 89 finished QB4; Isaiah Likely at pick 113 finished TE2. That’s two top-four positional finishes after 88 players were off the board.'},
  {title:'Worst Draft',winner:'Sahit',stat:'38th percentile · lowest draft class',body:'The Brown miss hurt, and the rest of the class couldn’t cover it. KC Concepcion Jr. at pick 109 was the late-round save, not enough to cancel the charges on the rest of the receipt.'},
 ]},
 {title:'The Front Office',medal:'✦',awards:[
  {title:'Dream Machine',winner:'Aditya',stat:'14 additions · fewest in Amberwood',body:'Seven waiver claims, seven direct adds. Aditya treated the wire like a museum: look if you want, touch only when absolutely necessary.'},
  {title:'Used Car Salesman',winner:'Anudeep',stat:'19 completed trades · league high',body:'Nineteen deals out of 54 league-wide. Anudeep made the top seed look like a car lot; if you came in to browse, he was already asking what you wanted for your running back.'},
  {title:'The Refresh Button',winner:'Abhiram',stat:'204 additions · most in Amberwood',body:'Fifty-four successful claims and 150 direct adds. Sleeper should retire Abhiram’s refresh button and hang it from the rafters.'},
  {title:'Waiver Wizard',winner:'Abhishek · Brock Purdy',stat:'272.96 points after the pickup',body:'Purdy went undrafted, cost nothing to add, and put 228.32 points directly into Abhishek’s lineup. Zero Dark Purdy got its leading man from the free-agent bin.'},
  {title:'Wolf on Wall Street',winner:'Roshik',stat:'+183.00 net trade points · league high',body:'Christian Watson and RJ Harvey put up 352.80 with Roshik; the players sent the other way scored 169.80 with their new team. One deal supplied his entire net gain. Freeze the tape: that’s the closing bell.'},
 ]},
 {title:'The Season Stories',medal:'⬢',awards:[
  {title:'The Schedule Is a Paid Actor',winner:'Taaha',stat:'86–68 all-play · 4 actual wins',body:'Against a random opponent each week, those scores were worth 7.82 expected wins. Taaha got four. The schedule should appear in the credits as an unindicted co-conspirator.'},
  {title:'The Bench Warrant',winner:'Ankith · Rhamondre Stevenson',stat:'+40.70 points from one swap',body:'Week 12: swap in Stevenson’s bench score for Breece Hall and an 85.10–116.82 loss becomes a 125.80–116.82 win. It was the biggest single same-position swap that could have reversed a loss all season. The evidence is admissible.'},
  {title:'Special Teams Coordinator',winner:'Pranav P',stat:'271.40 starting K/DST points · league high',body:'His kickers put up 110.90 and his defenses added 160.50. Together they beat the next-best room by 25.80. Everyone else treated those spots like the credits. Pranav P put them on the marquee.'},
  {title:'Rookie of the Year',winner:'Naveen · GarVeen',stat:'Only first-time manager or co-manager on record',body:'Naveen’s first recorded Amberwood season ended with a 157.64-point Week 14 win alongside Gary. The rookie’s last regular-season shift came under the Sunday-night lights.'},
  {title:'Most Improved Team',winner:'Abhiram',stat:'12th → 6th in record-and-points order',body:'Abhiram went from 2–12 to 7–7, the biggest jump among returning managers. The wild card pushed him to the other bracket, but five extra wins is one hell of a renovation.'},
 ]},
];
