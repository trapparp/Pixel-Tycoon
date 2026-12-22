(()=>{
'use strict';
const $=s=>document.querySelector(s);
const REDUCED=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let profileName='';
let authToken='';
const API_URL='https://script.google.com/macros/s/AKfycbzqIiIAOc_O0ahSY9ft1XNchV3wBTuZY0JITEZm2-Bl9ee40cAl3rWuVnzUTJPFkg8S/exec';
const DEMO_ACCOUNT={username:'admin',password:'admin'};
const fmt=n=>'$'+Math.round(n).toLocaleString('en-US');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const salary=()=>G&&G.round>=30?100:200;
const rnd=n=>Math.floor(Math.random()*n);
const sleep=ms=>new Promise(r=>setTimeout(r,ms*(window.__speed??(REDUCED?0.3:1))));
async function api_(action,payload={}){
  let res;

  try {
    res=await fetch(API_URL,{
      method:'POST',
      headers:{'Content-Type':'text/plain;charset=utf-8'},
      body:JSON.stringify({action,...payload})
    });
  } catch(err) {
    throw new Error('Could not connect to the server. Check your internet connection.');
  }

  let data;

  try {
    data=await res.json();
  } catch(err) {
    throw new Error('The server returned an invalid response.');
  }

  if(!res.ok || !data.ok) {
    throw new Error(data.error || data.message || 'Backend request failed.');
  }

  return data;
}

/* ---------- data ---------- */
const TOKEN_COLORS=['#ff4d3d','#2d8cff','#7bd33a','#a66bff'];
const SHAPES=['circle','square','tri','diamond'];
const GROUPS={
  brown:{name:'Early Mobile',color:'#8b5a3c',cost:50},
  sky:{name:'Mobile Hits',color:'#7fd0f0',cost:50},
  pink:{name:'Cozy Games',color:'#e86bb0',cost:100},
  orange:{name:'Party & Racing',color:'#f39a2c',cost:100},
  red:{name:'Shooters',color:'#e03a3e',cost:150},
  yellow:{name:'Battle Royale & MOBA',color:'#f2cf2e',cost:150},
  green:{name:'Epic RPGs',color:'#2fa66a',cost:200},
  navy:{name:'Sandbox Giants',color:'#2f4fd0',cost:200}
};
const PR=(name,group,price,rent)=>({t:'prop',name,group,price,rent});
const SQ=[
  {t:'go',name:'START'},
  PR('Flappy Bird','brown',60,[2,10,30,90,160,250]),
  {t:'chest',name:'Loot Box'},
  PR('Candy Crush','brown',60,[4,20,60,180,320,450]),
  {t:'tax',name:'Battle Pass',amt:200},
  {t:'plat',name:'PC Master Race',price:200},
  PR('Subway Surfers','sky',100,[6,30,90,270,400,550]),
  {t:'wild',name:'Wild Card'},
  PR('Temple Run','sky',100,[6,30,90,270,400,550]),
  PR('Among Us','sky',120,[8,40,100,300,450,600]),
  {t:'jail',name:'Server Timeout'},
  PR('Stardew Valley','pink',140,[10,50,150,450,625,750]),
  {t:'util',name:'Wi-Fi Router',price:150},
  PR('Animal Crossing','pink',140,[10,50,150,450,625,750]),
  PR('Terraria','pink',160,[12,60,180,500,700,900]),
  {t:'plat',name:'PlayStation',price:200},
  PR('Fall Guys','orange',180,[14,70,200,550,750,950]),
  {t:'chest',name:'Loot Box'},
  PR('Mario Kart','orange',180,[14,70,200,550,750,950]),
  PR('Rocket League','orange',200,[16,80,220,600,800,1000]),
  {t:'park',name:'AFK Zone'},
  PR('CS2','red',220,[18,90,250,700,875,1050]),
  {t:'wild',name:'Wild Card'},
  PR('Valorant','red',220,[18,90,250,700,875,1050]),
  PR('Apex Legends','red',240,[20,100,300,750,925,1100]),
  {t:'plat',name:'Xbox',price:200},
  PR('Fortnite','yellow',260,[22,110,330,800,975,1150]),
  PR('Brawl Stars','yellow',260,[22,110,330,800,975,1150]),
  {t:'util',name:'Power Supply',price:150},
  PR('League of Legends','yellow',280,[24,120,360,850,1025,1200]),
  {t:'gojail',name:'Rage Quit'},
  PR('Genshin Impact','green',300,[26,130,390,900,1100,1275]),
  PR('Skyrim','green',300,[26,130,390,900,1100,1275]),
  {t:'chest',name:'Loot Box'},
  PR('Elden Ring','green',320,[28,150,450,1000,1200,1400]),
  {t:'plat',name:'Nintendo Switch',price:200},
  {t:'wild',name:'Wild Card'},
  PR('Minecraft','navy',350,[35,175,500,1100,1300,1500]),
  {t:'tax',name:'Microtransactions',amt:100},
  PR('Roblox','navy',400,[50,200,600,1400,1700,2000])
];
SQ.forEach((s,i)=>s.i=i);
const GI={};SQ.forEach((s,i)=>{if(s.group)(GI[s.group]=GI[s.group]||[]).push(i)});
const PLATS=[5,15,25,35],UTILS=[12,28];
const LEVEL_NAMES=['Base','1 Update','2 Updates','3 Updates','4 Updates','Expansion'];

const ICONS={
  chest:'<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="9" width="18" height="11" rx="2"/><path d="M3 13h18M12 13v3M4 9a8 6 0 0 1 16 0"/></svg>',
  plat:'<svg class="ico" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 10v5M4.5 12.5h5"/><circle cx="16" cy="11.5" r=".8"/><circle cx="18.5" cy="14" r=".8"/></svg>',
  util:'<svg class="ico" viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>'
};
function tokSVG(idx,cls=''){
  const c=TOKEN_COLORS[idx],sh=SHAPES[idx];
  const shape={circle:'<circle cx="10" cy="10" r="7.5"',square:'<rect x="3" y="3" width="14" height="14" rx="2"',
    tri:'<polygon points="10,2 18,17 2,17"',diamond:'<polygon points="10,1.5 18.5,10 10,18.5 1.5,10"'}[sh];
  return `<svg class="tok ${cls}" viewBox="0 0 20 20" aria-hidden="true">${shape} fill="${c}" stroke="#111" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
}

/* ---------- cards ---------- */
const WILD=[
 {text:'Server crash! You respawn on a random square.',fn:async(p)=>{let i;do{i=rnd(40)}while(i===p.pos);p.pos=i;log(`${p.name} respawned on ${SQ[i].name}.`);render();await sleep(450);await landOn(p,7)}},
 {text:'Speedrun record! Advance to START and collect $200.',fn:async(p)=>{await advanceTo(p,0)}},
 {text:'Lag spike! Go straight to Server Timeout.',fn:async(p)=>{await sendToJail(p)}},
 {text:'Streamer donation! Collect $150.',fn:async(p)=>{gain(p,150)}},
 {text:'Hacker mode! Steal $100 from the richest opponent.',fn:async(p)=>{
   const opp=active().filter(o=>o!==p).sort((a,b)=>b.cash-a.cash)[0];
   if(!opp){return}
   const amt=Math.min(100,Math.max(0,opp.cash));
   if(!amt){log(`${opp.name} has nothing to steal.`);return}
   log(`${p.name} hacked ${opp.name} for ${fmt(amt)}.`);await pay(opp,amt,p)}},
 {text:'Glitch! You swap places with a random opponent.',fn:async(p)=>{
   const opts=active().filter(o=>o!==p&&!o.inJail);
   if(!opts.length){log('The glitch fizzled. No one to swap with.');return}
   const o=opts[rnd(opts.length)];[p.pos,o.pos]=[o.pos,p.pos];
   log(`${p.name} swapped places with ${o.name}.`);render();await sleep(450);await landOn(p,7)}},
 {text:'Nerf patch! Pay $100 into the AFK Zone.',fn:async(p)=>{await pay(p,100,'pot')}},
 {text:'Double XP weekend! Roll again after this turn.',fn:async(p)=>{G.extra=true}},
 {text:'Advance to Minecraft. Collect $200 if you pass START.',fn:async(p)=>{await advanceTo(p,37);await landOn(p,0)}},
 {text:'Advance to the nearest platform. Pay the owner double rent.',fn:async(p)=>{
   const t=PLATS.find(x=>x>p.pos)??PLATS[0];await advanceTo(p,t);await landOn(p,0,{mult:2})}},
 {text:'Lag compensation! Go back 3 spaces.',fn:async(p)=>{p.pos=(p.pos+37)%40;render();await sleep(350);await landOn(p,3)}},
 {text:'Get Out of Timeout Free. Keep this card until you need it.',fn:async(p)=>{p.jailCards++}},
 {text:'Birthday patch! Collect $30 from every player.',fn:async(p)=>{for(const o of active().filter(x=>x!==p)){await pay(o,30,p)}}},
 {text:'Bug bounty! Collect $100.',fn:async(p)=>{gain(p,100)}},
 {text:'Freeze ray! The next player skips their turn.',fn:async(p)=>{const n=nextIndex(G.turn);G.skip[n]=true;log(`${pl(n).name} will skip their next turn.`)}},
 {text:'Advance to the AFK Zone and claim the pot.',fn:async(p)=>{await advanceTo(p,20);await landOn(p,0)}},
 {text:'Server maintenance! Pay $25 per Update and $100 per Expansion you own.',fn:async(p)=>{
   let c=0;ownedBy(p.id).forEach(i=>{const l=G.level[i]||0;c+=l===5?100:l*25});
   if(!c){log('No upgrades to maintain. Lucky.');return}
   await pay(p,c,null)}},
 {text:'Crowdfunding win! Collect $200.',fn:async(p)=>{gain(p,200)}}
];
const CHEST=[
 {text:'Common drop. Collect $20.',fn:async(p)=>{gain(p,20)}},
 {text:'Rare drop! Collect $50.',fn:async(p)=>{gain(p,50)}},
 {text:'Epic drop! Collect $100.',fn:async(p)=>{gain(p,100)}},
 {text:'Legendary drop!! Collect $200.',fn:async(p)=>{gain(p,200)}},
 {text:'You sold a duplicate skin. Collect $45.',fn:async(p)=>{gain(p,45)}},
 {text:'Refund approved. Collect $25.',fn:async(p)=>{gain(p,25)}},
 {text:'Season pass renewal. Pay $100.',fn:async(p)=>{await pay(p,100,null)}},
 {text:'It was a mimic! It bites you for $75.',fn:async(p)=>{await pay(p,75,null)}},
 {text:'Emergency hotfix. Pay $50.',fn:async(p)=>{await pay(p,50,null)}},
 {text:'Free reroll! Advance to START and collect $200.',fn:async(p)=>{await advanceTo(p,0)}},
 {text:'Get Out of Timeout Free. Keep this card until you need it.',fn:async(p)=>{p.jailCards++}},
 {text:'Guild bonus! Collect $10 from every player.',fn:async(p)=>{for(const o of active().filter(x=>x!==p)){await pay(o,10,p)}}}
];
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}

/* ---------- state ---------- */
let G=null;
window.__G=()=>G;
const cur=()=>G.players[G.turn];
const pl=id=>G.players[id];
const active=()=>G.players.filter(p=>!p.bankrupt);
const nextIndex=from=>{let n=from;do{n=(n+1)%G.players.length}while(G.players[n].bankrupt);return n};
const ownedBy=id=>SQ.filter((s,i)=>G.owner[i]===id).map(s=>s.i);
const ownsAll=(id,g)=>GI[g].every(i=>G.owner[i]===id);
const groupLevels=g=>GI[g].map(i=>G.level[i]||0);
const buildCost=i=>GROUPS[SQ[i].group].cost;
const LOAN_RATE=0.2,MAX_DEBT=1500;
const canBorrow=(p,n)=>p.loan+Math.round(n*(1+LOAN_RATE))<=MAX_DEBT;
function borrow(p,n){const owe=Math.round(n*(1+LOAN_RATE));p.cash+=n;p.loan+=owe;log(`${p.name} borrowed ${fmt(n)} from the bank and owes ${fmt(owe)}.`)}
function repay(p){const amt=Math.min(p.loan,Math.max(0,p.cash));if(amt<=0)return;p.cash-=amt;p.loan-=amt;log(`${p.name} repaid ${fmt(amt)} to the bank.${p.loan===0?' Loan cleared.':''}`)}
const mortVal=i=>SQ[i].price/2;
const unmortCost=i=>Math.ceil(mortVal(i)*1.1);
const colorOf=i=>{const s=SQ[i];return s.group?GROUPS[s.group].color:s.t==='plat'?'#5b6472':'#9aa3b0'};
function log(m){G.log.unshift(m);if(G.log.length>80)G.log.pop()}
function gain(p,n){p.cash+=n;log(`${p.name} collects ${fmt(n)}.`);render()}

function newGame(cfg,settings={money:1500,rounds:null}){
  G={players:cfg.map((c,i)=>({id:i,name:c.name,bot:c.bot,cash:settings.money,pos:0,inJail:false,jailTurns:0,jailCards:0,doubles:0,loan:0,bankrupt:false})),
    turn:0,phase:'roll',dice:[1,1],rolling:false,busy:false,pot:0,log:[],owner:Array(40).fill(null),level:Array(40).fill(0),mort:Array(40).fill(false),
    over:false,winner:null,round:1,roundLimit:settings.rounds,mult:1,inspect:null,extra:false,again:false,tid:0,skip:{},
    decks:{wild:shuffle(WILD),chest:shuffle(CHEST)},dk:{wild:0,chest:0}};
  log(`Game on! Everyone starts with ${fmt(settings.money)}.`);
  log(`${cur().name} goes first.`);
  render();
  if(cur().bot)botTurn(G.tid);
}

/* ---------- rent & rules ---------- */
function rentFor(i,dice,mult=1){return Math.round(baseRent(i,dice,mult)*G.mult)}
function netWorth(p){let n=p.cash-p.loan;ownedBy(p.id).forEach(i=>{n+=G.mort[i]?mortVal(i):SQ[i].price;n+=(G.level[i]||0)*(SQ[i].group?buildCost(i):0)});return n}
function baseRent(i,dice,mult=1){
  const s=SQ[i],o=G.owner[i];
  if(o==null||G.mort[i])return 0;
  if(s.t==='prop'){const lv=G.level[i]||0;let r=s.rent[lv];if(lv===0&&ownsAll(o,s.group))r*=2;return r}
  if(s.t==='plat'){const n=PLATS.filter(x=>G.owner[x]===o).length;return 25*Math.pow(2,n-1)*mult}
  if(s.t==='util'){const n=UTILS.filter(x=>G.owner[x]===o).length;return dice*(n===2?10:4)}
  return 0;
}
function canBuild(p,i){
  const s=SQ[i];if(s.t!=='prop'||G.owner[i]!==p.id)return false;
  if(G.mort[i])return false;
  return G.level[i]<5&&p.cash>=buildCost(i);
}
function canSell(i){const s=SQ[i];return s.t==='prop'&&G.level[i]>0}
function canMort(i){const s=SQ[i];if(G.mort[i])return false;if(s.t==='prop')return G.level[i]===0;return true}
function doBuild(p,i){p.cash-=buildCost(i);G.level[i]++;log(`${p.name} upgraded ${SQ[i].name} to ${LEVEL_NAMES[G.level[i]]}.`)}
function doSell(p,i){p.cash+=buildCost(i)/2;G.level[i]--;log(`${p.name} sold an upgrade on ${SQ[i].name}.`)}
function doMort(p,i){p.cash+=mortVal(i);G.mort[i]=true;log(`${p.name} mortgaged ${SQ[i].name}.`)}
function doUnmort(p,i){p.cash-=unmortCost(i);G.mort[i]=false;log(`${p.name} paid off the mortgage on ${SQ[i].name}.`)}

/* ---------- money, movement ---------- */
async function pay(p,amt,to,opts={}){
  if(p.bankrupt||amt<=0)return;
  p.cash-=amt;
  if(to==='pot')G.pot+=amt;
  else if(to&&!to.bankrupt){
    let get=amt;
    if(opts.rent&&to.loan>0){
      const cut=Math.min(amt,to.loan);to.loan-=cut;get=amt-cut;
      log(`The bank takes ${fmt(cut)} of ${to.name}'s rent.${to.loan===0?' Loan cleared!':` ${fmt(to.loan)} still owed.`}`);
    }
    to.cash+=get;
  }
  render();
  if(p.cash<0)await settleDebt(p,to);
}
async function settleDebt(p,to){
  if(p.bot){autoRaise(p);if(p.cash<0)bankrupt(p,to);render();return}
  while(p.cash<0&&!p.bankrupt)await openManage(p,{debt:true,to});
}
function autoRaise(p){
  let g=300;
  while(p.cash<0&&g--){const c=ownedBy(p.id).filter(canSell).sort((a,b)=>G.level[b]-G.level[a])[0];if(c==null)break;doSell(p,c)}
  while(p.cash<0&&g--){const c=ownedBy(p.id).filter(canMort)[0];if(c==null)break;doMort(p,c)}
}
function bankrupt(p,to){
  p.bankrupt=true;
  const heir=(to&&to!=='pot')?to:null;
  log(`${p.name} is bankrupt${heir?` and hands everything to ${heir.name}`:''}.`);
  ownedBy(p.id).forEach(i=>{G.level[i]=0;if(heir)G.owner[i]=heir.id;else{G.owner[i]=null;G.mort[i]=false}});
  if(heir)heir.jailCards+=p.jailCards;
  p.jailCards=0;p.cash=0;p.loan=0;
  const left=active();
  if(left.length===1){G.over=true;G.winner=left[0];G.phase='over';log(`${left[0].name} wins!`);setTimeout(showWinner,400)}
}
async function moveBy(p,n){
  for(let k=0;k<n;k++){
    p.pos=(p.pos+1)%40;
    if(p.pos===0){const sal=salary();p.cash+=sal;log(`${p.name} passed START and collected ${fmt(sal)}.`)}
    render();await sleep(95);
  }
}
async function advanceTo(p,idx){let g=0;while(p.pos!==idx&&g++<45)await moveBy(p,1)}
async function sendToJail(p){
  p.pos=10;p.inJail=true;p.jailTurns=0;p.doubles=0;
  log(`${p.name} goes to Server Timeout.`);render();await sleep(500);
}

/* ---------- landing ---------- */
async function landOn(p,dice,opts={}){
  if(p.bankrupt)return;
  const i=p.pos,s=SQ[i];
  switch(s.t){
    case 'prop':case 'plat':case 'util':{
      const o=G.owner[i];
      if(o==null){await offerBuy(p,i)}
      else if(o!==p.id){
        const r=rentFor(i,dice,opts.mult||1);
        if(G.mort[i])log(`${s.name} is mortgaged. No rent due.`);
        else{log(`${p.name} pays ${fmt(r)} rent to ${pl(o).name} for ${s.name}.`);await pay(p,r,pl(o),{rent:true})}
      }
      break}
    case 'tax':log(`${p.name} pays ${fmt(s.amt)} for ${s.name}.`);await pay(p,s.amt,'pot');break;
    case 'park':
      if(G.pot>0){const n=G.pot;G.pot=0;p.cash+=n;log(`${p.name} claims ${fmt(n)} from the AFK Zone pot.`)}
      else log(`${p.name} idles in the AFK Zone. The pot is empty.`);
      break;
    case 'gojail':log(`${p.name} rage quit.`);await sendToJail(p);break;
    case 'chest':await drawCard('chest',p);break;
    case 'wild':await drawCard('wild',p);break;
  }
  render();
}
async function drawCard(kind,p){
  const deck=G.decks[kind];const c=deck[G.dk[kind]%deck.length];G.dk[kind]++;
  const title=kind==='wild'?'Wild Card':'Loot Box';
  log(`${p.name} opened a ${title}: ${c.text}`);render();
  if(p.bot)await sleep(1100);
  else await ask(title,`<div class="cardface">${esc(c.text)}</div>`,[{label:'Got it',value:1,kind:'primary'}]);
  await c.fn(p);
}
async function offerBuy(p,i){
  const s=SQ[i];
  if(p.bot){
    const completes=s.group&&GI[s.group].filter(x=>x!==i).every(x=>G.owner[x]===p.id);
    if(p.cash>=s.price&&(p.cash-s.price>=200||(completes&&p.cash-s.price>=100)||(s.t==='plat'&&p.cash-s.price>=120))){buy(p,i)}
    else log(`${p.name} passes on ${s.name}.`);
    return;
  }
  for(;;){
    const can=p.cash>=s.price;
    const info=s.t==='prop'?`${GROUPS[s.group].name}. Base rent ${fmt(s.rent[0])}.`:s.t==='plat'?'Rent grows with each platform you own: $25, $50, $100, $200.':'Rent is 4x the dice, or 10x if you own both.';
    const v=await ask(`${esc(s.name)} is for sale`,
      `<p class="sub">${info}</p><p>Price <b>${fmt(s.price)}</b> · You have <b>${fmt(p.cash)}</b></p>${can?'':'<p class="sub">Not enough cash. Take a bank loan, mortgage something, or pass.</p>'}`,
      can?[{label:'Pass',value:'pass'},{label:`Buy for ${fmt(s.price)}`,value:'buy',kind:'good'}]
         :[{label:'Pass',value:'pass'},{label:'Assets & bank',value:'manage',kind:'primary'}]);
    if(v==='buy'){buy(p,i);return}
    if(v==='manage'){await openManage(p,{});continue}
    log(`${p.name} passes on ${s.name}.`);return;
  }
}
function buy(p,i){p.cash-=SQ[i].price;G.owner[i]=p.id;log(`${p.name} bought ${SQ[i].name} for ${fmt(SQ[i].price)}.`);render()}

/* ---------- turn flow ---------- */
async function animateDice(){
  const frames=REDUCED?1:9;
  G.rolling=true;
  for(let k=0;k<frames;k++){G.dice=[rnd(6)+1,rnd(6)+1];render();await sleep(70)}
  G.dice=[rnd(6)+1,rnd(6)+1];G.rolling=false;render();await sleep(250);
}
async function doRoll(){
  if(G.busy||G.over||G.phase!=='roll')return;
  G.busy=true;G.phase='rolling';G.again=false;
  const p=cur();render();
  await animateDice();
  const [a,b]=G.dice,dbl=a===b,tot=a+b;
  log(`${p.name} rolled ${a} + ${b}${dbl?' (doubles!)':''}.`);
  let again=false;
  if(p.inJail){
    if(dbl){p.inJail=false;p.jailTurns=0;log(`${p.name} rolled doubles and leaves timeout.`);await moveBy(p,tot);await landOn(p,tot)}
    else{
      p.jailTurns++;
      if(p.jailTurns>=3){log(`${p.name} paid $50 after three failed tries.`);p.inJail=false;p.jailTurns=0;await pay(p,50,'pot');if(!p.bankrupt){await moveBy(p,tot);await landOn(p,tot)}}
      else log(`No doubles. ${p.name} stays in timeout.`);
    }
  }else{
    if(dbl)p.doubles++;
    if(dbl&&p.doubles>=3){log(`${p.name} rolled doubles three times and gets flagged for cheating.`);await sendToJail(p)}
    else{await moveBy(p,tot);await landOn(p,tot);if(dbl&&!p.inJail&&!p.bankrupt)again=true}
  }
  if(G.extra&&!p.inJail&&!p.bankrupt){again=true;G.extra=false}
  if(G.over){G.busy=false;render();return}
  if(p.bankrupt){nextTurn();return}
  if(p.bot)botManage(p);
  if(again){G.busy=false;G.again=true;G.phase='roll';render();return}
  G.again=false;G.phase='end';render();
  const tid=G.tid;
  await sleep(1000);
  if(G.tid===tid&&!G.over)nextTurn();
}
function nextTurn(){
  if(G.over)return;
  const prev=cur();prev.doubles=0;G.extra=false;G.again=false;G.busy=false;
  const before=G.turn;
  G.turn=nextIndex(G.turn);G.tid++;
  if(G.turn<=before){
    if(G.roundLimit&&G.round>=G.roundLimit){
      G.over=true;G.winner=active().sort((a,b)=>netWorth(b)-netWorth(a))[0];G.phase='over';log(`${G.winner.name} wins after ${G.roundLimit} rounds.`);render();showWinner();return;
    }
    G.round++;
    const m=1+0.5*Math.floor((G.round-1)/10);
    if(m>G.mult){G.mult=m;log(`Patch ${G.mult.toFixed(1)}: all rents are now x${G.mult}.`)}
    if(G.round===30)log('Economy patch: START now pays only $100.');
  }
  const q=cur();
  if(G.skip[G.turn]){
    G.skip[G.turn]=false;G.phase='skipped';log(`${q.name} is frozen and skips a turn.`);render();
    const tid=G.tid;setTimeout(()=>{if(G.tid===tid&&!G.over)nextTurn()},1200*(window.__speed??1));return;
  }
  G.phase='roll';log(`${q.name}'s turn.`);render();
  if(q.bot)botTurn(G.tid);
}
function useJailCard(p){if(p.jailCards>0&&p.inJail){p.jailCards--;p.inJail=false;p.jailTurns=0;log(`${p.name} used a Get Out of Timeout card.`);render()}}
async function payOut(p){if(!p.inJail)return;p.inJail=false;p.jailTurns=0;log(`${p.name} paid $50 to leave timeout.`);await pay(p,50,'pot');render()}

/* ---------- bots ---------- */
function botManage(p){
  let g=60;
  if(p.loan>0&&p.cash-p.loan>=500)repay(p);
  for(const i of ownedBy(p.id)){if(G.mort[i]&&p.cash-unmortCost(i)>500)doUnmort(p,i)}
  while(g--){
    const c=ownedBy(p.id).filter(i=>canBuild(p,i)&&p.cash-buildCost(i)>=300).sort((a,b)=>G.level[a]-G.level[b]||SQ[b].price-SQ[a].price)[0];
    if(c==null)break;doBuild(p,c);
  }
  render();
}
async function botTurn(tid){
  const p=cur();
  await sleep(750);
  if(G.tid!==tid||G.over)return;
  botManage(p);
  let guard=10;
  while(G.phase==='roll'&&G.tid===tid&&!G.over&&guard--){
    if(p.inJail){if(p.jailCards>0)useJailCard(p);else if(p.cash>350)await payOut(p)}
    if(G.tid!==tid||G.over)return;
    await doRoll();
    if(G.tid!==tid||G.over)return;
    await sleep(450);
  }
  if(G.tid!==tid||G.over)return;
}

/* ---------- modal helpers ---------- */
const modalEl=$('#modal'),sheet=$('#sheet');
function showSheet(cls=''){sheet.className='sheet '+cls;modalEl.hidden=false}
function hideSheet(){modalEl.hidden=true;sheet.onclick=null}
function focusFirst(){const b=sheet.querySelector('button:not([disabled])');if(b)b.focus({preventScroll:true})}
function ask(title,body,buttons){
  return new Promise(res=>{
    sheet.innerHTML=`<h2>${title}</h2><div class="body">${body}</div><div class="btns">${buttons.map((b,i)=>`<button class="btn ${b.kind||''}" data-v="${i}">${b.label}</button>`).join('')}</div>`;
    showSheet();
    sheet.onclick=e=>{const b=e.target.closest('button[data-v]');if(!b)return;hideSheet();res(buttons[+b.dataset.v].value)};
    focusFirst();
  });
}
let MG=null;
function openManage(p,opts){
  return new Promise(res=>{
    MG={p,opts,res,confirm:false};showSheet('wide');drawManage();
    sheet.onclick=e=>{
      const b=e.target.closest('button[data-a]');if(!b||b.disabled)return;
      const a=b.dataset.a,i=+b.dataset.i;
      if(a==='build'&&canBuild(p,i))doBuild(p,i);
      else if(a==='sell'&&canSell(i))doSell(p,i);
      else if(a==='mort'&&canMort(i))doMort(p,i);
      else if(a==='unmort'&&G.mort[i]&&p.cash>=unmortCost(i))doUnmort(p,i);
      else if(a==='borrow'&&canBorrow(p,+b.dataset.n))borrow(p,+b.dataset.n);
      else if(a==='repay')repay(p);
      else if(a==='done'&&p.cash>=0){hideSheet();MG=null;render();res();return}
      else if(a==='bk'){
        if(!MG.confirm){MG.confirm=true}
        else{bankrupt(p,opts.to||null);hideSheet();MG=null;render();res();return}
      }
      if(a!=='bk')MG.confirm=false;
      render();drawManage();
    };
  });
}
function drawManage(){
  const {p,opts}=MG;
  const own=ownedBy(p.id);
  let rows='',lastG='';
  own.forEach(i=>{
    const s=SQ[i];const g=s.group?GROUPS[s.group].name:(s.t==='plat'?'Platforms':'Utilities');
    if(g!==lastG){rows+=`<div class="mgrp">${esc(g)}${s.group&&ownsAll(p.id,s.group)?' · full set (x2 base rent)':''}</div>`;lastG=g}
    const lv=G.level[i]||0;
    let btns='';
    if(s.t==='prop'){
      btns+=`<button class="btn small" data-a="build" data-i="${i}" ${canBuild(p,i)?'':'disabled'}>Upgrade ${fmt(buildCost(i))}</button>`;
      btns+=`<button class="btn small" data-a="sell" data-i="${i}" ${canSell(i)?'':'disabled'}>Sell +${fmt(buildCost(i)/2)}</button>`;
    }
    btns+=G.mort[i]
      ?`<button class="btn small" data-a="unmort" data-i="${i}" ${p.cash>=unmortCost(i)?'':'disabled'}>Unmortgage ${fmt(unmortCost(i))}</button>`
      :`<button class="btn small" data-a="mort" data-i="${i}" ${canMort(i)?'':'disabled'}>Mortgage +${fmt(mortVal(i))}</button>`;
    rows+=`<div class="mrow"><span class="chip" style="background:${colorOf(i)}"></span><div class="info"><b>${esc(s.name)}</b><span>${G.mort[i]?'Mortgaged':s.t==='prop'?LEVEL_NAMES[lv]:'Owned'}</span></div><div class="mb">${btns}</div></div>`;
  });
  const owe=p.cash<0;
  const bank=`<div class="bank"><div><b>Bank</b><span>${p.loan>0?`You owe ${fmt(p.loan)}. The bank keeps all rent you collect until it is repaid.`:`Borrow now and repay 20% extra. While you owe, the bank keeps all rent you collect.`}</span></div>
    <div class="mb">${[100,250,500,1000].map(n=>`<button class="btn small" data-a="borrow" data-n="${n}" title="You would owe ${fmt(n*(1+LOAN_RATE))}" ${canBorrow(p,n)?'':'disabled'}>Borrow ${fmt(n)}</button>`).join('')}${p.loan>0?`<button class="btn small good" data-a="repay" ${p.cash>0?'':'disabled'}>Repay ${fmt(Math.min(p.loan,Math.max(0,p.cash)))}</button>`:''}</div></div>`;
  sheet.innerHTML=`<h2>${esc(p.name)}: assets and bank</h2>
   <p class="sub">${owe?`You are short by <b>${fmt(-p.cash)}</b>. Take a loan, sell upgrades or mortgage games to cover it.`:`Cash ${fmt(p.cash)}. You can upgrade any game you own, no full set needed.`}</p>
   ${bank}
   <div class="mlist">${rows||'<p class="sub">You do not own anything yet.</p>'}</div>
   <div class="btns">${opts.debt?`<button class="btn danger" data-a="bk">${MG.confirm?'Really go bankrupt?':'Declare bankruptcy'}</button>`:''}<button class="btn primary" data-a="done" ${owe?'disabled':''}>Done</button></div>`;
  focusFirst();
}
function showWinner(){
  const w=G.winner;
  ask(`${esc(w.name)} wins!`,`<p>${esc(w.name)} runs the biggest empire with ${fmt(netWorth(w))} in net worth and ${ownedBy(w.id).length} properties.</p>`,
    [{label:'Play again',value:1,kind:'primary'}]).then(()=>{G=null;buildSetup()});
}

/* ---------- rendering ---------- */
function gridPos(i){
  if(i===0)return[11,11];if(i<10)return[11,11-i];if(i===10)return[11,1];
  if(i<20)return[11-(i-10),1];if(i===20)return[1,1];if(i<30)return[1,1+(i-20)];
  if(i===30)return[1,11];return[1+(i-30),11];
}
const sideOf=i=>i%10===0?'c':i<10?'b':i<20?'l':i<30?'t':'r';
function cellHTML(i){
  const s=SQ[i],[r,c]=gridPos(i),side=sideOf(i);
  const o=G.owner[i],lv=G.level[i]||0,m=G.mort[i];
  let inner='';
  if(s.t==='prop'){
    const pips=lv===5?'<i class="big"></i>':'<i></i>'.repeat(lv);
    inner=`<div class="band" style="background:${GROUPS[s.group].color}"><span class="pips">${pips}</span></div><div class="cb"><span class="nm">${s.name}</span><span class="pr">${fmt(s.price)}</span></div>`;
  }else if(s.t==='plat'||s.t==='util'){
    inner=`<div class="cb">${ICONS[s.t]}<span class="nm">${s.name}</span><span class="pr">${fmt(s.price)}</span></div>`;
  }else if(s.t==='chest'){inner=`<div class="cb">${ICONS.chest}<span class="nm">${s.name}</span></div>`}
  else if(s.t==='wild'){inner=`<div class="cb"><span class="q">?</span><span class="nm">${s.name}</span></div>`}
  else if(s.t==='tax'){inner=`<div class="cb"><span class="nm">${s.name}</span><span class="pr">Pay ${fmt(s.amt)}</span></div>`}
  else if(s.t==='go'){inner=`<div class="cb corner"><span class="big">START</span><span class="sm">Collect ${fmt(salary())}</span></div>`}
  else if(s.t==='jail'){inner=`<div class="cb corner"><span class="big">Timeout</span><span class="sm">Just visiting</span></div>`}
  else if(s.t==='park'){inner=`<div class="cb corner"><span class="big">AFK Zone</span><span class="sm">Claim ${fmt(G.pot)}</span></div>`}
  else if(s.t==='gojail'){inner=`<div class="cb corner"><span class="big">Rage Quit</span><span class="sm">Go to Timeout</span></div>`}
  const here=G.players.filter(p=>!p.bankrupt&&p.pos===i);
  const toks=here.length?`<div class="toks">${here.map(p=>tokSVG(p.id,p.id===G.turn&&!G.over?'now':'')).join('')}</div>`:'';
  const cls=['cell','side-'+side,'t-'+s.t,o!=null?'owned':'',m?'mort':'',G.inspect===i?'sel':''].filter(Boolean).join(' ');
  const style=`grid-area:${r}/${c}${o!=null?`;--oc:${TOKEN_COLORS[o]}`:''}`;
  return `<div class="${cls}" style="${style}" data-i="${i}" tabindex="0" role="button" aria-label="${esc(s.name)}">${inner}${toks}</div>`;
}
const PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
const dieHTML=n=>`<div class="die">${Array.from({length:9},(_,k)=>`<i class="${PIPS[n].includes(k)?'on':''}"></i>`).join('')}</div>`;
function centerHTML(){
  const p=cur();let acts='',stat='';
  if(G.over){stat=`<b>${esc(G.winner.name)}</b> wins`}
  else{
    stat=`<b>${esc(p.name)}</b> · ${fmt(p.cash)}${p.loan?` · owes ${fmt(p.loan)}`:''}`;
    if(p.bot)acts=`<span class="think">${esc(p.name)} is playing…</span>`;
    else if(G.busy||G.phase==='rolling'||G.phase==='skipped')acts=`<button class="btn" disabled>Working…</button>`;
    else if(G.phase==='roll'){
      if(p.inJail){
        acts=`<button class="btn" data-act="pay" ${p.cash>=50?'':'disabled'}>Pay $50</button>`;
        if(p.jailCards>0)acts+=`<button class="btn" data-act="card">Use free card (${p.jailCards})</button>`;
        acts+=`<button class="btn primary" data-act="roll">Roll for doubles</button>`;
      }else acts=`<button class="btn primary" data-act="roll">${G.again?'Roll again':'Roll dice'}</button>`;
    }
  }
  return `<div class="center ${G.rolling?'rolling':''}">
    <div><div class="logo">PIXEL<br>TYCOON</div></div>
    <div class="dice" aria-label="Dice: ${G.dice[0]} and ${G.dice[1]}">${dieHTML(G.dice[0])}${dieHTML(G.dice[1])}</div>
    <div class="stat" aria-live="polite">${stat}</div>
    <div class="msg">${esc(G.log[0]||'')}</div>
    <div class="acts">${acts}</div>
    <div class="pot">Round ${G.round}${G.roundLimit?` / ${G.roundLimit}`:' · Infinite'} · Rent x${G.mult} · AFK pot ${fmt(G.pot)}</div>
  </div>`;
}
function inspectHTML(){
  const i=G.inspect;
  if(i==null)return `<p class="sub" style="margin:0;color:var(--muted);font-weight:600">Tap any square to see its rent and who owns it.</p>`;
  const s=SQ[i],o=G.owner[i];
  let h=`<h4>${esc(s.name)}</h4>`;
  if(s.t==='prop'){
    h+=`<div class="grp"><i style="background:${GROUPS[s.group].color}"></i>${GROUPS[s.group].name}</div><table>`;
    s.rent.forEach((r,k)=>{h+=`<tr><td>${LEVEL_NAMES[k]}${k===0?' (x2 with full set)':''}</td><td>${fmt(r)}</td></tr>`});
    h+=`<tr><td>Upgrade cost</td><td>${fmt(buildCost(i))}</td></tr><tr><td>Price / mortgage</td><td>${fmt(s.price)} / ${fmt(mortVal(i))}</td></tr></table>`;
  }else if(s.t==='plat'){h+=`<table><tr><td>1 platform</td><td>$25</td></tr><tr><td>2 platforms</td><td>$50</td></tr><tr><td>3 platforms</td><td>$100</td></tr><tr><td>4 platforms</td><td>$200</td></tr><tr><td>Price</td><td>${fmt(s.price)}</td></tr></table>`}
  else if(s.t==='util'){h+=`<table><tr><td>Own one</td><td>4x dice</td></tr><tr><td>Own both</td><td>10x dice</td></tr><tr><td>Price</td><td>${fmt(s.price)}</td></tr></table>`}
  else{
    const t={go:`Collect ${fmt(salary())} every time you pass or land here.`,chest:'Open a Loot Box. Usually good loot, sometimes a mimic.',wild:'Draw a Wild Card. Teleports, swaps, heists and more.',
      tax:`Pay ${fmt(s.amt||0)}. It goes into the AFK Zone pot.`,jail:'Just visiting, or serving time. Leave by paying $50, using a free card, or rolling doubles.',
      park:'Taxes and fines collect here. Land on it to claim the whole pot.',gojail:'Rage quit! Go straight to Server Timeout.'}[s.t];
    h+=`<p>${t}</p>`;
  }
  if(o!=null)h+=`<p><b>Owner:</b> ${esc(pl(o).name)}${G.mort[i]?' (mortgaged)':''}${s.t==='prop'&&G.level[i]?` · ${LEVEL_NAMES[G.level[i]]}`:''}</p>`;
  else if(s.price)h+=`<p><b>Unowned</b></p>`;
  return h;
}
function panelHTML(){
  const players=G.players.map((p,i)=>{
    const own=ownedBy(i).map(k=>`<i class="${G.mort[k]?'m':''}" style="background:${colorOf(k)}" title="${esc(SQ[k].name)}"></i>`).join('');
    const st=p.bankrupt?'Bankrupt':[p.inJail?'In timeout':'',p.jailCards?`${p.jailCards} free timeout card${p.jailCards>1?'s':''}`:'',p.loan?`Owes bank ${fmt(p.loan)}`:''].filter(Boolean).join(' · ');
    return `<div class="pc ${i===G.turn&&!G.over?'turn':''} ${p.bankrupt?'out':''}"><span class="tk">${tokSVG(i)}</span><span class="nmx">${esc(p.name)}${p.bot?'<small>BOT</small>':''}</span><span class="cash">${p.bankrupt?'-':fmt(p.cash)}</span>${own?`<span class="own">${own}</span>`:''}${st?`<span class="st">${st}</span>`:''}</div>`;
  }).join('');
  const p=cur();
  const canManage=!G.over&&!p.bot&&!G.busy&&G.phase==='roll';
  return `<div class="box"><h3>Players</h3><div class="plist">${players}</div></div>
   <div class="box"><div class="row-btns"><button class="btn small primary" data-act="manage" ${canManage?'':'disabled'}>Assets & bank</button><button class="btn small" data-act="end-game" ${G.over||G.busy?'disabled':''}>End game</button><button class="btn small" data-act="new">New game</button></div></div>
   <div class="box insp"><h3>Square</h3>${inspectHTML()}</div>
   <div class="box"><h3>Game log</h3><div class="log">${G.log.slice(0,40).map(m=>`<div>${esc(m)}</div>`).join('')}</div></div>
   <div class="box"><details class="rules"><summary>Rules at a glance</summary><ul>
     <li>Roll, move, buy games, collect rent. Doubles roll again; three in a row means timeout.</li>
     <li>Upgrade any game you own, up to an Expansion. A full colour set doubles base rent.</li><li>The bank lends up to $1,500 owed (20% extra). While you owe, it keeps all rent you collect.</li><li>Turns end on their own after your roll. Doubles roll again.</li>
     <li>Taxes and fines feed the AFK Zone pot. Land there to claim it.</li>
     <li>Wild Cards can teleport, swap, steal or freeze. Loot Boxes are mostly lucky.</li>
     <li>Run out of money and assets and you are out. Last one standing wins.</li>
     <li>Every 10 rounds a patch raises all rents by 50%, and START pays less after round 30, so games do end.</li>
     <li>No auctions or trades in this version. Pass on a square and it stays open.</li></ul></details></div>`;
}
function render(){
  if(!G)return;
  const app=$('#app');
  const profile=G.players.find(p=>!p.bot)||G.players[0];
  app.innerHTML=`<div class="topbar"><div class="topbar-brand">PIXEL TYCOON</div><div class="profile-actions"><span class="profile-name" title="Your profile">${esc(profile.name)}</span><button class="btn logout-btn" data-act="logout" aria-label="Log out"><svg class="logout-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 17l5-5-5-5"></path><path d="M15 12H3"></path><path d="M21 19V5a2 2 0 0 0-2-2h-5"></path><path d="M14 21h5a2 2 0 0 0 2-2"></path></svg><span>Logout</span></button></div></div><div class="app"><div class="board-wrap"><div class="board" id="board">${SQ.map((s,i)=>cellHTML(i)).join('')}${centerHTML()}</div></div><div class="panel">${panelHTML()}</div></div>`;
  if(MG&&!modalEl.hidden)drawManageKeepFocus();
}
function drawManageKeepFocus(){/* manage sheet redraws itself on action */}
document.addEventListener('click',e=>{
  if(!G)return;
  const a=e.target.closest('[data-act]');
  if(a&&!a.disabled){
    const act=a.dataset.act,p=cur();
    if(act==='logout'){G=null;profileName='';authToken='';buildLogin();return}
    if(act==='roll'&&!p.bot)doRoll();
    else if(act==='pay'&&!p.bot)payOut(p);
    else if(act==='card'&&!p.bot)useJailCard(p);
    else if(act==='manage'&&!p.bot&&!G.busy)openManage(p,{}).then(()=>render());
    else if(act==='end-game'&&!G.busy&&!G.over){
      ask('End the game now?','<p>The player with the most net worth (cash, games and upgrades) wins.</p>',[{label:'Keep playing',value:0},{label:'End game',value:1,kind:'danger'}]).then(v=>{
        if(!v||!G||G.over||G.busy)return;
        const w=active().sort((a,b)=>netWorth(b)-netWorth(a))[0];
        G.over=true;G.winner=w;G.phase='over';log(`Game called. ${w.name} has the biggest empire.`);render();showWinner();
      });
    }
    else if(act==='new'){const g=G;G=null;g.tid=-1;g.over=true;buildSetup()}
    return;
  }
  const c=e.target.closest('.cell');
  if(c){G.inspect=+c.dataset.i;render()}
});
document.addEventListener('keydown',e=>{
  if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('cell')&&G){e.preventDefault();G.inspect=+e.target.dataset.i;render()}
});

/* ---------- setup ---------- */
function buildLogin(){
  $('#app').innerHTML=`<div class="auth">
    <h1>PIXEL<br>TYCOON</h1>
    <p>Build your gaming empire and become the ultimate Pixel Tycoon.</p>
    <div class="box auth-card"><div class="auth-tabs"><button class="auth-tab active" id="loginTab" type="button">Log in</button><button class="auth-tab" id="createTab" type="button">Create an account</button></div><div id="authForm"></div></div>
  </div>`;
  const showForm=(mode)=>{
    const create=mode==='create';
    $('#loginTab').classList.toggle('active',!create);$('#createTab').classList.toggle('active',create);
    $('#authForm').innerHTML=create
      ? `<label for="accountEmail">Email address</label><input id="accountEmail" type="email" placeholder="user@gmail.com" autocomplete="email"><label for="accountPassword">Password</label><input id="accountPassword" type="password" placeholder="Create a password" autocomplete="new-password"><div class="row-btns"><button class="btn primary" id="authSubmit">Create account</button><span id="loginMsg" class="hint"></span></div>`
      : `<label for="usernameInput">Username</label><input id="usernameInput" maxlength="20" placeholder="Enter your username" autocomplete="username"><label for="accountPassword">Password</label><input id="accountPassword" type="password" placeholder="Enter your password" autocomplete="current-password"><button class="auth-link" id="forgotLink" type="button">Forgot username or password?</button><div class="row-btns"><button class="btn primary" id="authSubmit">Log in</button><span id="loginMsg" class="hint"></span></div>`;
    const input=create?$('#accountEmail'):$('#usernameInput');
    const submit=async()=>{
      const value=input.value.trim();
      if(!value){$('#loginMsg').textContent=create?'Enter your email address to continue.':'Enter your username to continue.';input.focus();return}
      if(create){const password=$('#accountPassword').value;if(!password){$('#loginMsg').textContent='Create a password to continue.';$('#accountPassword').focus();return}if(password.length<6){$('#loginMsg').textContent='Password must be at least 6 characters.';$('#accountPassword').focus();return}buildUsernameSetup(value,password)}
      else{
        const password=$('#accountPassword').value;
        if(!password){$('#loginMsg').textContent='Enter your password to continue.';return}
        const button=$('#authSubmit');button.disabled=true;button.textContent='Logging in…';
        try{const data=await api_('login',{username:value,password});authToken=data.token;profileName=data.username;buildModeSelect()}
        catch(err){$('#loginMsg').textContent=err.message;button.disabled=false;button.textContent='Log in';
}
      }
    };
    $('#authSubmit').addEventListener('click',submit);
    $('#authForm').addEventListener('keydown',e=>{if(e.key==='Enter')submit()});
    if(!create)$('#forgotLink').addEventListener('click',buildRecovery);
    input.focus();
  };
  $('#loginTab').addEventListener('click',()=>showForm('login'));
  $('#createTab').addEventListener('click',()=>showForm('create'));
  showForm('login');
}
function buildUsernameSetup(email,password){
  $('#app').innerHTML=`<div class="auth"><h1>CHOOSE<br>USERNAME</h1><p>Your account email is <b>${esc(email)}</b>. Choose the username you will use to log in.</p><div class="box auth-card"><label for="usernameInput">Username</label><input id="usernameInput" maxlength="20" placeholder="Choose a username" autocomplete="username"><div class="row-btns"><button class="btn primary" id="usernameSubmit">Continue</button><span id="usernameMsg" class="hint"></span></div></div></div>`;
  const input=$('#usernameInput');
  const submit=async()=>{const name=input.value.trim();if(!name){$('#usernameMsg').textContent='Choose a username to continue.';input.focus();return}const button=$('#usernameSubmit');button.disabled=true;button.textContent='Creating…';try{const data=await api_('create_account',{email,password,username:name});authToken=data.token;profileName=data.username;buildModeSelect()}catch(err){$('#usernameMsg').textContent=err.message;button.disabled=false;button.textContent='Continue'}};
  $('#usernameSubmit').addEventListener('click',submit);
  input.addEventListener('keydown',e=>{if(e.key==='Enter')submit()});
  input.focus();
}
function buildRecovery(){
  $('#app').innerHTML=`<div class="auth"><h1>ACCOUNT<br>RECOVERY</h1><p>Enter your email and a recovery request will be prepared for Adit.</p><div class="box auth-card"><label for="recoveryEmail">Email address</label><input id="recoveryEmail" type="email" placeholder="user@gmail.com" autocomplete="email"><div class="row-btns"><button class="btn primary" id="recoverySubmit">Email Adit</button><button class="btn" id="backLogin">Back to log in</button></div><span id="recoveryMsg" class="hint"></span></div></div>`;
  const input=$('#recoveryEmail');
  $('#recoverySubmit').addEventListener('click',async()=>{const email=input.value.trim();if(!email){$('#recoveryMsg').textContent='Enter your email address first.';input.focus();return}const button=$('#recoverySubmit');button.disabled=true;button.textContent='Sending…';try{await api_('recover',{email});$('#recoveryMsg').textContent='Request sent. Adit will review it.'}catch(err){$('#recoveryMsg').textContent=err.message;button.disabled=false;button.textContent='Email Adit'}});
  $('#backLogin').addEventListener('click',buildLogin);
  input.focus();
}
function buildModeSelect(){
  $('#app').innerHTML=`<div class="auth">
    <h1>CHOOSE<br>MODE</h1>
    <p>Welcome, ${esc(profileName)}. Choose how you want to play.</p>
    <div class="mode-grid"><div class="mode-card"><h2>Online</h2><p>Play with friends over the internet. Online multiplayer is coming soon.</p><button class="btn" id="onlineBtn">Online</button><span id="onlineMsg" class="hint"></span></div><div class="mode-card"><h2>Offline</h2><p>Play locally on this device with friends and bot opponents.</p><button class="btn primary" id="offlineBtn">Play Offline</button></div></div>
  </div>`;
  $('#onlineBtn').addEventListener('click',()=>{$('#onlineMsg').textContent='Online mode is coming soon.'});
  $('#offlineBtn').addEventListener('click',()=>buildSetup());
}
function buildGameSettings(cfg){
  $('#app').innerHTML=`<div class="auth"><h1>GAME<br>SETTINGS</h1><p>Choose the starting money and how many rounds this game should last.</p><div class="box settings-grid"><label for="moneySetting">Starting money</label><select id="moneySetting"><option value="500">$500</option><option value="1000">$1,000</option><option value="1500" selected>$1,500</option><option value="2500">$2,500</option><option value="5000">$5,000</option></select><label for="roundSetting">Number of rounds</label><select id="roundSetting"><option value="10">10 rounds</option><option value="20">20 rounds</option><option value="30" selected>30 rounds</option><option value="50">50 rounds</option><option value="infinite">Infinite — last player standing</option></select><div class="row-btns"><button class="btn primary" id="beginGame">Start game</button><button class="btn" id="backPlayers">Back</button></div></div></div>`;
  $('#beginGame').addEventListener('click',()=>{const rounds=$('#roundSetting').value;newGame(cfg,{money:+$('#moneySetting').value,rounds:rounds==='infinite'?null:+rounds})});
  $('#backPlayers').addEventListener('click',()=>buildSetup());
}
function buildSetup(){
  let botCount=1;
  const botNames=['Byte','Glitch','Respawn'];
  $('#app').innerHTML=`<div class="setup">
    <h1>PIXEL<br>TYCOON</h1>
    <p>Buy the biggest games on the planet, level them up and charge your friends rent. Wild Cards keep everyone guessing.</p>
    <div class="box"><h3>Players</h3><div class="plist" id="playerRows"></div>
      <p class="hint" style="margin-top:10px">Humans share this screen and take turns. Bots play on their own. Everyone starts with $1,500.</p></div>
    <div class="row-btns"><button class="btn primary" id="startBtn">Start game</button><button class="btn" id="addBot">+ Add bot</button><button class="btn remove-bot" id="removeBot">Remove bot</button><span id="setupMsg" class="hint"></span></div>
  </div>`;
  const drawRows=()=>{
    const rows=[`<div class="srow"><span>${tokSVG(0)}</span><input id="pn0" placeholder="${esc(profileName||'You')}" maxlength="14" aria-label="Player 1 name"><span class="hint">You</span></div>`];
    for(let i=1;i<=botCount;i++)rows.push(`<div class="srow"><span>${tokSVG(i%4)}</span><input id="pn${i}" placeholder="${esc(botNames[i-1]||`Bot ${i}`)}" maxlength="14" aria-label="Bot ${i} name"><span class="hint">BOT</span></div>`);
    $('#playerRows').innerHTML=rows.join('');
  };
  const check=()=>{
    $('#removeBot').disabled=botCount<=1;
    $('#addBot').disabled=botCount>=3;
    $('#setupMsg').textContent=botCount>=3?'Maximum of three bots reached.':'';
  };
  $('#addBot').addEventListener('click',()=>{
    if(botCount>=3)return;
    botNames[botCount-1]=$(`#pn${botCount}`)?.value.trim()||botNames[botCount-1];
    botCount++;
    drawRows();
    check();
  });
  $('#removeBot').addEventListener('click',()=>{
    if(botCount<=1)return;
    botCount--;
    drawRows();
    check();
  });
  $('#startBtn').addEventListener('click',()=>{
    const cfg=[{name:$('#pn0').value.trim()||$('#pn0').placeholder,bot:false,slot:0}];
    for(let i=1;i<=botCount;i++)cfg.push({name:$('#pn'+i).value.trim()||$('#pn'+i).placeholder,bot:true,slot:i});
    buildGameSettings(cfg);
  });
  drawRows();
  check();
}
buildLogin();
})();
