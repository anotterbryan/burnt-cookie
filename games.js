// The rules of every game. Each game keeps a plain state object:
//   wait = seats that need to play now, done, scores = one per seat,
//   winner = seat number, -1 tie, -2 everyone won, -3 everyone lost
const pick=a=>a[Math.random()*a.length|0],range=n=>[...Array(n).keys()];
const shuf=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const ALL=[...W,...W2,...HW,...EW],INFO=Object.fromEntries(ALL.map(w=>[w[0],w])),CAT={};
for(const c in CATS)CATS[c].split(' ').forEach(w=>CAT[w]=c);
EW.forEach(w=>CAT[w[0]]=w[3]);
const recent=(()=>{let r=[];try{r=JSON.parse(localStorage.getItem('bc-recent'))||[]}catch{}
 return{has:x=>r.includes(x),add(x){r.push(x);r=r.slice(-220);try{localStorage.setItem('bc-recent',JSON.stringify(r))}catch{}}}})();
function fresh(pool,n,key=x=>x[0]){let f=shuf(pool.filter(x=>!recent.has(key(x))));if(f.length<n)f=f.concat(shuf(pool.filter(x=>recent.has(key(x)))));f=f.slice(0,n);f.forEach(x=>recent.add(key(x)));return f}
const FESTIVE=new Set('SANTA ELVES TINSEL TURKEY EGGNOG SCROOGE COOKIE CHIMNEY UNWRAP'.split(' '));
function wordPool({th,lv}){
 const mid=ALL.filter(w=>MID.includes(w[0]));
 if(th=='every')return[EW,[...EW,...mid.filter(w=>!FESTIVE.has(w[0]))],[...EW,...W2,...W2]][lv];
 const xmas=[W,mid,W2][lv];
 return th=='hanukkah'?HW:th=='christmas'?xmas:Math.random()<.5?HW:xmas;
}
function madeClues(w,a=[]){const v=[...w].filter(c=>'AEIOU'.includes(c)).length;
 return a.filter(Boolean).concat([`It starts with ${w[0]} and ends with ${w.at(-1)}`,`It has ${v||'no'} vowel${v==1?'':'s'}, not counting Y`,`The second letter is ${w[1]}`]).slice(0,3)}
const plain=w=>INFO[w][2]&&INFO[w][2].length>0?INFO[w][2]:C2[w];
const newWord=o=>{const w=fresh(wordPool(o),1)[0];return{w:w[0],cat:CAT[w[0]]||'Mystery word',clues:madeClues(w[0],[w[1],plain(w[0])])}};
function mark(g,w){const r=Array(w.length).fill('b'),l=[...w];[...g].forEach((c,i)=>{if(c==w[i]){r[i]='g';l[i]=''}});[...g].forEach((c,i)=>{const k=l.indexOf(c);if(r[i]!='g'&&k>=0){r[i]='y';l[k]=''}});return r}
const solved=(b,w)=>b.g.at(-1)==w.w,over=(b,w)=>solved(b,w)||b.g.length>5,pts=(b,w)=>solved(b,w)?7-b.g.length:0;
const best=s=>{const m=Math.max(...s);return s.filter(x=>x==m).length>1?-1:s.indexOf(m)};
const finish=(s,sc,w)=>{s.done=true;s.wait=[];s.scores=sc;s.winner=w??best(sc)};
const QTAG={every:'EB',hanukkah:'HB',christmas:'CB',both:'HCB'};

// Mini crossword: fits words together from the themed word lists
function weave(o){
 let bestG=null;
 for(let t=0;t<60;t++){
  const pool=shuf([...new Set([...wordPool(o),...wordPool(o)])]).slice(0,40).map(w=>w[0]),g={},ws=[],k=(x,y)=>x+','+y;
  const put=(a,x,y,d)=>{[...a].forEach((c,i)=>g[k(x+(d?0:i),y+(d?i:0))]=c);ws.push({a,x,y,d})};
  put(pool[0],0,0,0);
  for(const a of pool.slice(1)){
   if(ws.length>=8)break;if(ws.some(w=>w.a==a))continue;let ok=null;
   const xs=Object.keys(g).map(p=>p.split(',').map(Number)),X=[Math.min(...xs.map(p=>p[0])),Math.max(...xs.map(p=>p[0]))],Y=[Math.min(...xs.map(p=>p[1])),Math.max(...xs.map(p=>p[1]))];
   for(const[cx,cy]of shuf(xs)){for(let i=0;i<a.length&&!ok;i++){if(a[i]!=g[k(cx,cy)])continue;
     for(const d of[0,1]){const x=cx-(d?0:i),y=cy-(d?i:0),L=a.length,ex=x+(d?0:L-1),ey=y+(d?L-1:0);
      if(Math.max(X[1],ex)-Math.min(X[0],x)>9||Math.max(Y[1],ey)-Math.min(Y[0],y)>9)continue;
      if(g[k(x-(d?0:1),y-(d?1:0))]||g[k(ex+(d?0:1),ey+(d?1:0))])continue;
      let good=true;for(let j=0;j<L&&good;j++){const px=x+(d?0:j),py=y+(d?j:0),c=g[k(px,py)];if(c){if(c!=a[j])good=false}else if(g[k(px+(d?1:0),py+(d?0:1))]||g[k(px-(d?1:0),py-(d?0:1))])good=false}
      if(good){ok=[x,y,d];break}}}if(ok)break}
   if(ok)put(a,...ok);
  }
  if(!bestG||ws.length>bestG.length)bestG=ws;if(bestG.length>=8)break;
 }
 const mx=Math.min(...bestG.map(w=>w.x)),my=Math.min(...bestG.map(w=>w.y));
 bestG.forEach(w=>{w.x-=mx;w.y-=my;w.by=null;w.c=plain(w.a)});
 bestG.sort((a,b)=>a.y-b.y||a.x-b.x);let n=0;bestG.forEach((w,i)=>{const s=bestG.slice(0,i).find(v=>v.x==w.x&&v.y==w.y);w.n=s?s.n:++n});
 return{w:Math.max(...bestG.map(w=>w.x+(w.d?1:w.a.length))),h:Math.max(...bestG.map(w=>w.y+(w.d?w.a.length:1))),words:bestG};
}
const cellsOf=w=>[...w.a].map((_,i)=>[w.x+(w.d?0:i),w.y+(w.d?i:0)]);
function crossShown(s){const m={};s.words.forEach(w=>{if(w.by!=null)cellsOf(w).forEach((p,i)=>m[p]=w.a[i])});(s.peek||[]).forEach(p=>m[p]=letterAt(s,p));return m}
const letterAt=(s,p)=>{for(const w of s.words){const i=cellsOf(w).findIndex(c=>c+''==p);if(i>=0)return w.a[i]}};

// Go Fish: a deck of treats, four of each
const TREATS=[['🥐','croissants'],['🍪','cookies'],['🧁','cupcakes'],['🥨','pretzels'],['🍩','donuts'],['🥧','pies'],['🥯','bagels'],['🍕','pizzas'],['🌮','tacos'],['🧇','waffles']];
function fishBooks(s,p){range(10).forEach(r=>{if(s.h[p].filter(x=>x==r).length==4){s.h[p]=s.h[p].filter(x=>x!=r);s.b[p].push(r)}})}
function fishRefill(s,p){if(!s.h[p].length&&s.pile.length){s.h[p].push(...s.pile.splice(0,3));fishBooks(s,p)}}
function fishNext(s,n){for(let i=1;i<=n;i++){const q=(s.t+i)%n;fishRefill(s,q);if(s.h[q].length){s.t=q;return}}}

// The wheel. LOSE passes the turn, CRUMBS empties your plate for this round
const WHEEL=[300,100,500,'LOSE',250,750,150,'CRUMBS',400,200,900,350];
const VOW='AEIOU',CONS='BCDFGHJKLMNPQRSTVWXYZ';
const lettersLeft=(s,set)=>[...new Set(s.ph[s.r].p)].filter(c=>set.includes(c)&&!s.used.includes(c));
const spinNext=(s,n)=>{s.t=(s.t+1)%n;s.val=null;s.wait=[s.t]};
function spinWinRound(s,p,n){const win=Math.max(s.plate[p],500);s.bank[p]+=win;s.log={k:'round',p,win,ph:s.ph[s.r].p};
 if(s.r+1>=s.ph.length)finish(s,s.bank.slice());else{s.r++;s.used='';s.plate=Array(n).fill(0);s.t=(s.first+s.r)%n;s.val=null;s.wait=[s.t]}}

const GAMES={
 together:{name:'Bake Together',tag:'Solve one hidden word as a team, a guess at a time.',how:'Everyone shares one hidden word. Take turns guessing. Green is the right spot, yellow is in the word, burnt is not. You get six guesses between you.',team:1,
  make:(o,n,f)=>({word:newWord(o),b:{g:[],k:0},f,wait:[f]}),
  sync(s,n){if(over(s.b,s.word))finish(s,Array(n).fill(solved(s.b,s.word)?1:0),solved(s.b,s.word)?-2:-3);else s.wait=[(s.f+s.b.g.length)%n]}},
 bakeoff:{name:'Bake-Off',tag:'Same hidden words for everyone. Fewer guesses wins.',how:'You all get the same hidden words. Solve them whenever you like. Fewer guesses means more points, and nobody sees your tray until everyone is done.',
  make:(o,n,f,len=3)=>({words:range(len).map(()=>newWord(o)),b:range(n).map(()=>range(len).map(()=>({g:[],k:0}))),wait:range(n)}),
  at:(s,p)=>s.b[p].findIndex((b,i)=>!over(b,s.words[i])),
  sync(s,n){s.wait=range(n).filter(p=>this.at(s,p)>=0);if(!s.wait.length)finish(s,range(n).map(p=>s.b[p].reduce((a,b,i)=>a+pts(b,s.words[i]),0)))}},
 stump:{name:'Stump Each Other',tag:'Pick a secret word and watch them squirm.',how:'Everyone picks a secret word for the next player, with a category and clues. Then you all guess. If you stump them, you earn 3 points.',
  make:(o,n)=>({set:Array(n).fill(null),b:range(n).map(()=>({g:[],k:0})),wait:range(n)}),
  forMe:(p,n)=>(p+n-1)%n,
  sync(s,n){if(s.set.some(x=>!x)){s.wait=range(n).filter(p=>!s.set[p]);return}
   s.wait=range(n).filter(p=>!over(s.b[p],s.set[this.forMe(p,n)]));
   if(!s.wait.length){const sc=Array(n).fill(0);range(n).forEach(p=>{const q=this.forMe(p,n),w=s.set[q];if(solved(s.b[p],w))sc[p]+=pts(s.b[p],w);else sc[q]+=3});finish(s,sc)}}},
 spin:{name:'Spin the Cookie',tag:'Spin the wheel, guess letters, solve the phrase.',how:'On your turn, spin the wheel and pick a consonant. Every match earns that amount. Buy a vowel for 250, or solve the phrase. A wrong guess passes the turn. Two phrases, biggest bank wins.',
  make:(o,n,f,len=2)=>({ph:fresh(PHRASES.filter(p=>({every:'E',hanukkah:'H',christmas:'C',both:'HC'})[o.th].includes(p[0])),len,x=>x[1]).map(p=>({p:p[1],c:p[2]})),r:0,used:'',plate:Array(n).fill(0),bank:Array(n).fill(0),f,first:f,t:f,val:null,log:null,wait:[f]}),
  sync(){} ,
  spin(s,i,n){const v=WHEEL[i];s.log={k:'spin',p:s.t,v};if(v=='LOSE')spinNext(s,n);else if(v=='CRUMBS'){s.plate[s.t]=0;spinNext(s,n)}else s.val=v},
  letter(s,c,n){const p=s.t,hits=[...s.ph[s.r].p].filter(x=>x==c).length,v=VOW.includes(c),free=!lettersLeft(s,CONS).length;s.used+=c;if(v&&!free)s.plate[p]-=250;s.log={k:'letter',p,c,hits};if(hits){if(!v)s.plate[p]+=hits*s.val;s.val=null}else spinNext(s,n)},
  solve(s,t,n){const c=x=>x.toUpperCase().replace(/[^A-Z]/g,'');const p=s.t;if(c(t)==c(s.ph[s.r].p))spinWinRound(s,p,n);else{s.log={k:'miss',p,t:t.slice(0,60)};spinNext(s,n)}}},
 fish:{name:'Go Fish',tag:'The card classic, with a deck of treats.',how:'Pick a player, then ask for a treat you already hold. If they have it, you get them all and go again. If not, go fish! Four of a kind makes a set. Most sets wins.',
  make(o,n,f){const d=shuf(range(40).map(i=>i%10)),k=n==2?7:5,s={h:range(n).map(()=>d.splice(0,k)),pile:d,b:range(n).map(()=>[]),t:f,log:[],wait:[f]};range(n).forEach(p=>fishBooks(s,p));return s},
  ask(s,q,r,n){const p=s.t,got=s.h[q].filter(x=>x==r).length,L={p,q,r,got};
   if(got){s.h[q]=s.h[q].filter(x=>x!=r);s.h[p].push(...Array(got).fill(r));fishBooks(s,p);fishRefill(s,p);fishRefill(s,q)}
   else{let d=null;if(s.pile.length){d=s.pile.shift();s.h[p].push(d);L.lucky=d==r}fishBooks(s,p);if(!L.lucky)fishNext(s,n);else fishRefill(s,p)}
   if(!s.h[s.t].length)fishNext(s,n);
   s.log.push(L);s.log=s.log.slice(-8)},
  sync(s,n){if(s.b.reduce((a,b)=>a+b.length,0)==10)finish(s,s.b.map(b=>b.length));else s.wait=[s.t]}},
 quiz:{name:'Quick Quiz',tag:'Multiple-choice trivia, same questions for all.',how:'Everyone answers the same questions. One point for each right answer.',
  make:(o,n,f,len=5)=>({qs:fresh(QUIZ.filter(q=>QTAG[o.th].includes(q[0])),len,q=>q[1]).map(q=>{const c=shuf(q.slice(2,6));return{q:q[1],o:c,a:c.indexOf(q[2]),t:q[6]}}),an:range(n).map(()=>[]),wait:range(n)}),
  sync(s,n){s.wait=range(n).filter(p=>s.an[p].length<s.qs.length);if(!s.wait.length)finish(s,s.an.map(a=>a.filter((x,i)=>x==s.qs[i].a).length))}},
 table:{name:'Family Table',tag:'How well do you really know each other?',how:'First, answer a few questions about yourself. Then guess what the next player said. A point for each match, and a story to tell at the end.',
  make:(o,n,f,len=3)=>({qs:range(n).map(()=>fresh(KNOW.filter(q=>+q[0]<=o.lv),len,q=>q[1]).map(q=>q.slice(1,6))),own:range(n).map(()=>[]),gs:range(n).map(()=>[]),talk:pick(TALK),wait:range(n)}),
  about:(p,n)=>(p+1)%n,
  sync(s,n){const L=s.qs[0].length;if(s.own.some(a=>a.length<L)){s.wait=range(n).filter(p=>s.own[p].length<L);return}
   s.wait=range(n).filter(p=>s.gs[p].length<L);if(!s.wait.length)finish(s,s.gs.map((g,p)=>g.filter((x,i)=>x==s.own[this.about(p,n)][i]).length))}},
 cross:{name:'Mini Crossword',tag:'Solve a little crossword, a couple of words at a time.',how:'On your turn, tap a clue and type the answer. Right answers lock in and score a point, and you can solve two per turn. A miss passes the turn. Stuck? Pass, and a letter appears.',
  make(o,n,f){const g=weave(o);return{...g,t:f,c:0,peek:[],log:null,wait:[f]}},
  next(s,n){s.t=(s.t+1)%n;s.c=0},
  answer(s,i,a,n){const w=s.words[i],p=s.t;if(a==w.a){w.by=p;s.log={p,k:'hit',a};this.auto(s);if(++s.c>=2)this.next(s,n)}else{s.log={p,k:'miss',n:w.n,d:w.d};this.next(s,n)}},
  auto(s){const m=crossShown(s);s.words.forEach(w=>{if(w.by==null&&cellsOf(w).every(c=>m[c]))w.by=-1})},
  pass(s,n){const m=crossShown(s),o=shuf(s.words.filter(w=>w.by==null).flatMap(w=>cellsOf(w).filter(c=>!m[c]).map(c=>c+'')));s.log={p:s.t,k:'pass'};if(o.length){s.peek.push(o[0]);this.auto(s)}this.next(s,n)},
  sync(s,n){if(s.words.every(w=>w.by!=null))finish(s,range(n).map(p=>s.words.filter(w=>w.by==p).length));else s.wait=[s.t]}},
 puzzle:{name:'Picture Puzzle',tag:'Swap the pieces together until it is whole.',how:'You are a team. On your turn, tap two pieces to swap them, three swaps per turn. Pieces in the right spot lock in.',team:1,
  make(o,n,f){const k=16;let a;do a=shuf(range(k));while(a.some((v,i)=>v==i));const c=PICS.map((p,i)=>i).filter(i=>PICS[i][0].includes({every:'E',hanukkah:'H',christmas:'C',both:pick(['H','C'])}[o.th]));return{n:4,o:a,m:0,img:pick(c),f,wait:[f]}},
  sync(s,n){if(s.o.every((v,i)=>v==i))finish(s,Array(n).fill(1),-2);else s.wait=[(s.f+Math.floor(s.m/3))%n]}},
 mix:{name:'Variety Mix',tag:'Three surprise rounds from different games.',how:'Three quick rounds, each from a different game. Win a round, win a star. Most stars takes the match.',
  make(o,n,f){const k=shuf(['bakeoff','quiz','spin','table']).slice(0,3);return{parts:k.map((g,i)=>({g,...GAMES[g].make(o,n,(f+i)%n,{bakeoff:1,quiz:3,spin:1,table:2}[g])})),i:0,stars:Array(n).fill(0),wait:[]}},
  sync(s,n){const p=s.parts[s.i];if(p.done){range(n).forEach(q=>{if(p.winner==q||p.winner==-1&&p.scores[q]==Math.max(...p.scores))s.stars[q]++});if(++s.i>=s.parts.length){finish(s,s.stars.slice());return}}s.wait=s.parts[s.i].wait}}
};
const LINEUP=['spin','mix','bakeoff','cross','fish','quiz','table','stump','together','puzzle'];
function newState(g,o,n,f){const s=GAMES[g].make(o,n,f);GAMES[g].sync(s,n);return s}
