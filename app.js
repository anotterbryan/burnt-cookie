// Burnt Cookie: screens, saving, and playing apart.
// The key below is a public key by design. The database only accepts moves from a signed-in player on their turn.
const API='https://dgysdnesxumvsfzpwfmc.supabase.co',KEY='sb_publishable_g6YR3FBm_wtu9d3xBTy4YA_hjiylaX9';
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const store={get(k,d){try{return JSON.parse(localStorage.getItem('bc-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('bc-'+k,JSON.stringify(v))}catch{}}};
const sb=window.supabase?.createClient(API,KEY,{auth:{persistSession:false}});
let ME=store.get('me',null),SET={th:'every',lv:0,big:false,names:['',''],mine:[],...store.get('set',{})};
let LOCAL=store.get('local',[]),HOME=store.get('home',null),M=null,V={},N={},dict=null,frozen=false,busy=false;
const LV=()=>M?M.opts.lv:SET.lv,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const iOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1),installed=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
const save=()=>store.set('set',SET),saveLocal=()=>{LOCAL=LOCAL.sort((a,b)=>b.updated-a.updated).slice(0,80);store.set('local',LOCAL)};
let dictTries=0;const loadDict=()=>fetch('words.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(a=>{dict=new Set(a);ALL.forEach(w=>dict.add(w[0]));ALSO.forEach(w=>dict.add(w))}).catch(()=>{if(++dictTries<4)setTimeout(loadDict,2000*dictTries)});
const real=w=>!dict||dict.has(w)||SET.mine.includes(w);

/* ---------- talking to the server ---------- */
const NICE={not_signed_in:'This device forgot you. Enter your player code to get back in.',match_full:'That game is already full.',no_match:'I couldn\'t find that game. Check the link or code.',not_your_turn:'It isn\'t your turn just yet.',slow_down:'Easy there! Give it a few seconds.',too_busy:'The oven is very busy. Try again in a bit.'};
async function rpc(fn,a={},signed=true){
 if(!sb)throw Error('I can\'t reach the kitchen. Check your internet and try again.');
 const{data,error}=await sb.rpc('bc_'+fn,signed?{p_id:ME.id,p_token:ME.token,...a}:a);
 if(error){const k=Object.keys(NICE).find(k=>error.message?.includes(k));if(k=='not_signed_in'){ME=null;store.set('me',null)}throw Error(k?NICE[k]:'Something went wrong. Check your internet and try again.')}
 return data}
const ping=m=>{const ids=m.players.filter(p=>p&&p.id!=ME.id).map(p=>p.id);
 if(ids.length)fetch(API+'/realtime/v1/api/broadcast',{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify({messages:ids.map(i=>({topic:'p:'+i,event:'move',payload:{m:m.id}}))})}).catch(()=>{});
 fetch(API+'/functions/v1/push',{method:'POST',headers:{apikey:KEY}}).catch(()=>{})};
let chan=null,poll=null;
function listen(){if(!sb||!ME||chan)return;chan=sb.channel('p:'+ME.id).on('broadcast',{event:'move'},()=>refresh()).subscribe()}
async function refresh(){
 if(!ME||document.hidden||busy)return;
 try{const h=await rpc('home');HOME=h;store.set('home',h);badge();
  if(M&&!M.local){const x=h.matches.find(a=>a.id==M.id);if(x&&(x.version!=M.version||x.reactions.at(-1)?.id!=M.reactions.at(-1)?.id)){const id=M.id,f=await rpc('get',{p_match:id});if(!busy&&M?.id==id&&f.version>=M.version){const mv=f.version!=M.version;M=f;if(mv&&!typing())render();floaters()}}}
  else if(['','home','scores'].includes(route()[0])&&!typing())render();
 }catch(e){if(!ME)render()}}
const typing=()=>document.activeElement?.tagName=='INPUT'&&document.activeElement.value;
const badge=()=>{const n=turns().length;try{n?navigator.setAppBadge?.(n):navigator.clearAppBadge?.()}catch{}};
const seatIn=m=>m.players.findIndex(p=>p&&p.id==ME?.id);
const turns=()=>(HOME?.matches||[]).filter(m=>!m.done&&m.wait.includes(seatIn(m)));

/* ---------- names and matches ---------- */
const nm=(i,m=M)=>m.players[i]?.name||'Player '+(i+1),you=i=>!M.local&&i==seatIn(M)?'You':nm(i);
const names=a=>a.length<2?a[0]||'':a.slice(0,-1).join(', ')+' and '+a.at(-1);
const mySeat=()=>M.local?(V.hold?V.seat:M.state.wait[0]??V.seat??0):seatIn(M);
const HIDDEN=['bakeoff','stump','fish','quiz','table'];
const part=()=>M.state.parts?M.state.parts[V.hold?.p??Math.min(M.state.i,M.state.parts.length-1)]:M.state,partGame=()=>M.state.parts?part().g:M.game;
const link=m=>location.origin+location.pathname+'#j='+m.code;
const turnText=m=>`sms:?&body=${encodeURIComponent((m.players.some(p=>!p)?'Come play '+GAMES[m.game].name+' with me in Burnt Cookie! 🍪 Tap to join: ':'It\'s your turn in Burnt Cookie! 🍪 ')+link(m))}`;

async function act(fn){
 if(busy||!M)return;const m=M,me=mySeat(),n=m.seats;
 const run=s=>{const p=s.parts?s.parts[s.i]:s,g=s.parts?p.g:m.game;fn(p,me,n);GAMES[g].sync(p,n);if(s.parts)GAMES.mix.sync(s,n)};
 let s=structuredClone(m.state);run(s);V.seat=me;
 if(m.local){m.state=s;Object.assign(m,{wait:s.wait,done:!!s.done,scores:s.scores||null,winner:s.winner??null,updated:Date.now()});if(s.done)m.finished=Date.now();saveLocal();if(s.done)cheer(m);render();return}
 busy=true;m.state=s;m.wait=s.wait;render();
 try{for(let t=0;t<4;t++){
   const r=await rpc('save',{p_match:m.id,p_version:m.version,p_state:s,p_wait:s.wait,p_done:!!s.done,p_scores:s.scores||null,p_winner:s.winner??null});
   if(!r.conflict){Object.assign(m,r.match);if(m.done)cheer(m);ping(m);break}
   Object.assign(m,r.match);s=structuredClone(m.state);if(!m.wait.includes(me))break;run(s)}
 }catch(e){toast(e.message);try{Object.assign(m,await rpc('get',{p_match:m.id}))}catch{}V.hold=null}
 busy=false;if(M==m)render();refresh()}
const cheer=m=>{const s=m.state;if(m.local?s.winner!=-3:(s.winner==-2||s.winner==seatIn(m)))party()};
async function begin(game,players,local,first=0,from=null){
 const o={th:SET.th,lv:SET.lv},n=players.length,state=newState(game,o,n,first);V={};
 if(local){M={id:'L'+Date.now(),local:true,game,opts:o,state,players:players.map(p=>({name:p.name})),seats:n,wait:state.wait,done:false,updated:Date.now(),reactions:[]};LOCAL.unshift(M);saveLocal();go('m='+M.id);return}
 if(busy)return;busy=true;try{M=await rpc('create',{p_game:game,p_opts:o,p_state:state,p_wait:state.wait,p_players:players.map(p=>p?.id||null),p_from:from});ping(M);busy=false;go('m='+M.id)}catch(e){busy=false;toast(e.message)}}

/* ---------- small pieces ---------- */
const ALLQ=[Q,Q1,Q2];
const say=k=>{const th=M?.opts.th||SET.th;return pick(th=='hanukkah'&&Math.random()<.55||th=='both'&&Math.random()<.3?QH[k]:ALLQ[LV()][k])};
const manSvg=m=>`<svg class="man ${m||''}" viewBox="0 0 210 210" aria-hidden="true">${man(m||'')}</svg>`;
const bubble=(b,t,m)=>`<div class="say">${manSvg(m)}<div class="bub" aria-live="polite"><b>${esc(b)}</b><span>${esc(t)}</span></div></div>`;
const btn=(a,t,v='',c='go')=>`<button class="${c}" data-a="${a}" data-v="${esc(v)}">${t}</button>`;
let toastT;function toast(t){$('.toast')?.remove();const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=t;document.body.append(d);clearTimeout(toastT);toastT=setTimeout(()=>d.remove(),4200)}
function party(){if(calm)return;for(let i=0;i<60;i++){const e=document.createElement('i');e.className='spr';e.style.cssText=`left:${Math.random()*100}%;background:${['#ffd04a','#6fc48f','#ff8fa3','#fff'][i%4]};--x:${Math.random()*160-80}px;animation-duration:${1.6+Math.random()*1.6}s;animation-delay:${Math.random()*.7+.3}s`;e.onanimationend=()=>e.remove();document.body.append(e)}}
function floaters(){if(!M||M.local)return;const seen=store.get('rx',{}),last=seen[M.id]||0,me=seatIn(M),nw=M.reactions.filter(r=>r.id>last&&r.seat!=me);
 if(M.reactions.length){seen[M.id]=M.reactions.at(-1).id;store.set('rx',seen)}
 nw.slice(-3).forEach((r,i)=>setTimeout(()=>floatOne(r.kind,nm(r.seat)),i*1100))}
function floatOne(k,who){const d=document.createElement('div');d.className='float'+(/[a-z]/.test(k)?' t':'');d.innerHTML=`${esc(k)}<small>${esc(who)}</small>`;document.body.append(d);setTimeout(()=>d.remove(),3000)}
const EMO=['❤️','😂','🎉','😮','🔥','😭'],SAY=['Oy vey!','Nice one!','So close!','Lucky!','Love you!','Rematch!'];
const rxBar=()=>M.local||M.players.filter(Boolean).length<2?'':`<div class="rx" aria-label="Send a reaction">${EMO.map(e=>`<button class="em" data-a="react" data-v="${e}">${e}</button>`).join('')}${V.phr?SAY.map(e=>btn('react',e,e,'')).join(''):btn('phr','Say something','','')}</div>`;
const kb=(marks={},enter='Bake',off=()=>false,erase=true)=>`<div class="kb">${['QWERTYUIOP','ASDFGHJKL','>ZXCVBNM<'].map(r=>`<div class="kr">${[...r].map(c=>c=='>'?enter?`<button class="w" data-a="key" data-v="Enter">${enter}</button>`:'':c=='<'?erase?'<button class="w" data-a="key" data-v="Backspace">Erase</button>':'':`<button data-a="key" data-v="${c}" class="${marks[c]||''}" ${off(c)?'disabled':''}>${c}</button>`).join('')}</div>`).join('')}</div>`;
const topBar=(r='')=>`<div class="top">${btn('home','Home','','lite')}<div>${r}</div></div>`;
const segs=(a,opts,cur,label)=>`<div class="seg" role="group" aria-label="${label}">${opts.map(([v,t])=>`<button data-a="${a}" data-v="${v}" aria-pressed="${v==cur}">${t}</button>`).join('')}</div>`;
const themeSegs=()=>segs('th',[['every','Everyday'],['hanukkah','Hanukkah'],['christmas','Christmas'],['both','Both']],SET.th,'Theme')+segs('lv',[[0,'Sweet'],[1,'Cheeky'],[2,'After dark']],SET.lv,'Humor');

/* ---------- word board (three games use it) ---------- */
function wordCtx(p,me,n){const g=partGame();if(g=='together')return{w:p.word,b:p.b};if(g=='bakeoff'){const i=V.hold?V.hold.i:GAMES.bakeoff.at(p,me);return i<0?null:{w:p.words[i],b:p.b[me][i],i}}if(g=='stump'){const w=p.set[GAMES.stump.forMe(me,n)];return w&&{w,b:p.b[me]}}}
function boardHtml(w,b,live,small){const n=w.w.length,E=[],rows=small?b.g.length:6;
 for(let r=0;r<rows;r++){const g=b.g[r],m=g&&mark(g,w.w),t=g||(live&&r==b.g.length?V.cur||'':'');E.push(`<div class="brow ${V.fresh&&!small&&r==b.g.length-1?'fresh':''} ${V.oops&&r==b.g.length?'shake':''}">${range(n).map(i=>`<div class="c ${m?m[i]:t[i]?'':'e'}" style="--i:${i}"${m?` aria-label="${t[i]}, ${{g:'right spot',y:'wrong spot',b:'not in the word'}[m[i]]}"`:''}>${t[i]||''}</div>`).join('')}</div>`)}
 return`<div class="board ${small?'sm':''}" style="--n:${n}">${E.join('')}</div>`}
function wordView(c,live,who){const{w,b}=c,left=w.clues.length-b.k,o=over(b,w),mk={},rank={b:1,y:2,g:3};
 b.g.forEach(g=>mark(g,w.w).forEach((x,i)=>{if(!mk[g[i]]||rank[x]>rank[mk[g[i]]])mk[g[i]]=x}));V.kb=live&&!o?'word':'';
 const h=`${bubble(o?(solved(b,w)?'You baked it!':'The word was '+w.w):who,V.msg||say('start'),o?(solved(b,w)?'win':'sad'):V.mood)}
 ${V.rej&&live?`<p class="mid row2" style="margin-bottom:10px">${btn('count',esc(V.rej)+' is a word. Count it!')}</p>`:''}
 <div class="cat"><b>${esc(w.cat)}</b><span>${w.w.length} letters</span></div>
 ${boardHtml(w,b,live)}
 ${b.k?`<div class="clues">${w.clues.slice(0,b.k).map((x,i)=>`<p><b>${i+1}</b>${esc(x)}</p>`).join('')}</div>`:''}
 ${live&&!o?(left?`<p class="mid row2">${btn('clue',`Clue (${left} left)`,'','lite')}</p>`:'')+kb(mk):''}`;V.fresh=V.oops=0;return h}
function wordKey(k){const me=mySeat(),n=M.seats,c=wordCtx(part(),me,n);if(!c)return;V.cur??='';V.rej='';const L=c.w.w.length;
 if(k=='Backspace')V.cur=V.cur.slice(0,-1);
 else if(k=='Enter'){const g=V.cur;
  if(g.length<L){V.oops=1;V.msg=`Needs ${L} letters. This cookie's half dough!`}
  else if(c.b.g.includes(g)){V.oops=1;V.msg='We already baked that one, sugar.'}
  else if(g!=c.w.w&&!real(g)){V.oops=1;V.rej=g;V.msg=`I don't know ${g}. Check the spelling, or overrule me. No charge!`}
  else{const m=mark(g,c.w.w),h=m.filter(x=>x!='b').length,win=g==c.w.w,last=c.b.g.length;const t=win?'win':last>=5?'lose':last==4?'last':h>=L-1?'most':h?'some':'none';
   V.msg=say(t);V.mood=t=='last'||t=='none'?'worry':'';V.cur='';V.fresh=1;if(win&&partGame()!='together')party();
   V.seat=me;if((win||last>=5)&&partGame()!='together')V.hold={i:c.i,p:M.state.i};
   return act((p,s,q)=>wordCtx2(p,s,q,c.i).g.push(g))}}
 else if(V.cur.length<L)V.cur+=k;
 render()}
const wordCtx2=(p,me,n,i)=>partGame()=='together'?p.b:partGame()=='bakeoff'?p.b[me][i]:p.b[me];

/* ---------- one view per game ---------- */
const VIEW={
 together(p,me,n,my){return wordView({w:p.word,b:p.b},my,my?(M.local?nm(p.wait[0])+'\'s guess':'Your guess'):'Waiting for '+nm(p.wait[0]??0))},
 bakeoff(p,me,n,my){const c=wordCtx(p,me,n);if(!c)return waitCard('Your tray is in!',`You're done with all your words. Results show up when everyone finishes.`);
  return wordView(c,!V.hold,`Word ${c.i+1} of ${p.words.length}`)+(V.hold?`<p class="mid row2">${btn('unhold',c.i+1<p.words.length?'Next word':'All done')}</p>`:'')},
 stump(p,me,n,my){const G=GAMES.stump,to=(me+1)%n;
  if(!p.set[me])return`<form class="stack" data-f="stump"><h2 class="mid">Pick a secret word for ${esc(nm(to))}</h2>
   <label>Secret word, 4 to 7 letters<input type="text" name="w" maxlength="7" autocomplete="off" autocorrect="off" spellcheck="false" style="text-transform:uppercase;letter-spacing:.1em" value="${esc(V.fw||'')}"></label>
   <label>Category<input type="text" name="c" maxlength="32" autocomplete="off" placeholder="Like Food or Places we love" value="${esc(V.fc||'')}"></label>
   <div class="stack" style="gap:8px"><p>Three clues. Leave any blank and I'll make one up.</p>${['Clue one, the sneaky one','Clue two, a bit kinder','Clue three, basically the answer'].map((t,i)=>`<input type="text" name="k${i}" aria-label="Clue ${i+1}" maxlength="80" autocomplete="off" placeholder="${t}" value="${esc(V.fk?.[i]||'')}">`).join('')}</div>
   <p role="alert" style="color:var(--yellow)">${esc(V.err||'')}</p><p class="mid row2"><button class="go">Pop it in the oven</button></p></form>`;
  if(p.set.some(x=>!x))return waitCard('Your word is in the oven!','Guessing starts once everyone has picked a word.');
  const c=wordCtx(p,me,n);if(!my&&!V.hold)return waitCard(solved(c.b,c.w)?'You got it!':'Stumped!','Results show up when everyone has guessed.');
  return wordView(c,!V.hold,`${nm(G.forMe(me,n))}'s secret word`)+(V.hold?`<p class="mid row2">${btn('unhold','Done')}</p>`:'')},
 quiz(p,me,n,my){const i=V.hold?V.hold.i:p.an[me].length,q=p.qs[i];if(!q)return waitCard('Answers are in!','Results show up when everyone has finished the quiz.');
  const d=!!V.hold,a=p.an[me][i];return bubble(d?(a==q.a?'Correct!':'Not quite!'):`Question ${i+1} of ${p.qs.length}`,d?q.t:'Choose wisely.',d?(a==q.a?'win':'sad'):'')+`<h2 class="q">${esc(q.q)}</h2><div class="opts">${q.o.map((o,j)=>`<button data-a="quiz" data-v="${j}" ${d?'disabled':''} class="${d?j==q.a?'g':j==a?'b':'dim':''}">${esc(o)}</button>`).join('')}</div>${d?`<p class="mid row2" style="margin-top:20px">${btn('unhold',i+1<p.qs.length?'Next question':'All done')}</p>`:''}`},
 table(p,me,n,my){const G=GAMES.table,L=p.qs[0].length,own=p.own[me].length<L,ab=G.about(me,n);
  if(!my)return waitCard(p.own.some(a=>a.length<L)?'Your secrets are safe!':'Guesses are in!',p.own.some(a=>a.length<L)?'Guessing starts once everyone has answered.':'Results show up when everyone has guessed.');
  const i=(own?p.own:p.gs)[me].length,q=p.qs[own?me:ab][i],who=nm(own?me:ab);
  return bubble(own?`${M.local?nm(me):'You'}, tell the truth`:`What did ${who} say?`,own?`Question ${i+1} of ${L}. ${nm((me+n-1)%n)} will try to guess your answer.`:`Guess ${i+1} of ${L}.`)+`<h2 class="q">${esc(q[0].replaceAll('{n}',who))}</h2><div class="opts">${q.slice(1).map((o,j)=>`<button data-a="table" data-v="${j}">${esc(o)}</button>`).join('')}</div>`},
 spin(p,me,n,my){const ph=p.ph[p.r],t=p.t,vowelsFree=!lettersLeft(p,CONS).length,rich=p.plate[t]>=250,canV=vowelsFree||rich;V.kb=my?'spin':'';
  const L=p.log,line=!L?'Give it a spin!':L.k=='round'?`${nm(L.p)} solved "${L.ph}" and banked ${L.win}!`:L.k=='spin'?(L.v=='LOSE'?`${nm(L.p)} lost a turn. Rude.`:L.v=='CRUMBS'?`${nm(L.p)} hit Crumbs! The plate is empty.`:`${L.v} on the cookie. Pick a consonant!`):L.k=='letter'?(L.hits?`${L.hits} ${L.c}${L.hits>1?'s':''} for ${nm(L.p)}!`:`No ${L.c}. The turn moves on.`):`${nm(L.p)} guessed "${L.t}". Nope!`;
  return bubble(my?(M.local?nm(t)+'\'s turn':'Your turn'):`${nm(t)} is up`,line,L?.k=='round'?'win':L?.k=='miss'||L?.v=='CRUMBS'?'sad':'')+`
  <div class="cat"><b>${esc(ph.c)}</b><span>Phrase ${p.r+1} of ${p.ph.length}</span></div>${phraseHtml(ph.p,p.used)}
  <div class="plates">${range(n).map(i=>`<div class="${i==t?'on':''}">${esc(nm(i))}<b>${p.plate[i]}</b>${p.ph.length>1?`<small>Banked ${p.bank[i]}</small>`:''}</div>`).join('')}</div>
  ${wheelHtml()}
  ${my?`<div class="row2 mid">${p.val==null&&!vowelsFree?btn('spin','Spin the cookie'):''}${btn('solve','Solve it','','lite')}</div>
  ${V.solve?`<form class="row2 mid" data-f="solve" style="margin-top:12px"><input type="text" name="t" autocomplete="off" autocorrect="off" aria-label="Your answer" placeholder="Type the whole phrase" style="flex:1 1 260px"><button class="go">That's it!</button></form>`:kb({},'',c=>p.used.includes(c)||(VOW.includes(c)?!canV||p.val!=null:p.val==null),false)}
  <p class="mid" style="margin-top:8px">${p.val!=null?'Pick a consonant.':vowelsFree?'Only vowels are left, and they\'re free. Pick one or solve it!':rich?'Spin, solve, or tap a vowel for 250.':'Spin or solve. Vowels cost 250.'}</p>`:''}`},
 fish(p,me,n,my){const hand=[...new Set(p.h[me])].sort((a,b)=>a-b),o=range(n).filter(i=>i!=me);if(o.length==1)V.ft=o[0];if(V.ft==me||!p.h[V.ft]?.length&&o.length>1)V.ft=null;if(!hand.includes(V.fr))V.fr=null;
  const log=p.log.slice(-3).map(l=>`<p>${esc(fishLine(l))}</p>`).join('');
  return bubble(my?(M.local?nm(me)+'\'s turn':'Your turn'):`${nm(p.t)} is thinking`,my?(o.length>1&&V.ft==null?'Who do you want to ask?':'Which treat do you want?'):'You\'ll get a turn soon.')+`
  <div class="log">${log}</div><div class="plates">${range(n).map(i=>`<${o.length>1&&my&&i!=me&&p.h[i].length?'button data-a="who" data-v="'+i+'"':'div'} class="${i==V.ft&&o.length>1?'on':''}">${esc(M.local?nm(i):you(i))}<b>${p.b[i].map(r=>TREATS[r][0]).join('')||'No sets yet'}</b><small>${p.h[i].length} card${p.h[i].length==1?'':'s'}</small></${o.length>1&&my&&i!=me&&p.h[i].length?'button':'div'}>`).join('')}<div>Oven<b>${p.pile.length}</b><small>cards left</small></div></div>
  <div class="cards">${hand.map(r=>`<button class="card ${V.fr==r?'on':''}" data-a="card" data-v="${r}" ${my?'':'disabled'}>${TREATS[r][0]}<small>${TREATS[r][1]}</small><u>${p.h[me].filter(x=>x==r).length}</u></button>`).join('')}</div>
  ${my?`<p class="mid row2">${V.fr!=null&&V.ft!=null?btn('ask',`Ask ${esc(nm(V.ft))} for ${TREATS[V.fr][1]}`):''}</p>`:''}`},
 cross(p,me,n,my){const m=crossShown(p),w=my?p.words[V.sel]:null,on=w&&w.by==null?w:null,cells=on?cellsOf(on).map(c=>c+''):[],lab={};p.words.forEach(w=>lab[w.x+','+w.y]=w.n);const has=new Set(p.words.flatMap(w=>cellsOf(w).map(c=>c+'')));
  const ty={};let k=0;cells.forEach(c=>{if(!m[c])ty[c]=(V.cur||'')[k++]||''});V.kb=on?'cross':'';const L=p.log,line=!L?'Tap a clue to start.':L.k=='hit'?`${nm(L.p)} got ${L.a}!`:L.k=='miss'?`${nm(L.p)} missed ${L.n} ${L.d?'down':'across'}.`:`${nm(L.p)} passed, so here's a letter.`;
  const list=d=>p.words.map((w,i)=>w.d==d?`<button data-a="clueword" data-v="${i}" class="${i==V.sel&&on?'on':''} ${w.by!=null?'ok':''}" ${my&&w.by==null?'':'disabled'}><b>${w.n}</b> ${esc(w.c)} (${w.a.length})${w.by!=null&&w.by>=0?`, solved by ${esc(nm(w.by))}`:''}</button>`:'').join('');
  return bubble(my?(M.local?nm(me)+'\'s turn':'Your turn'):`${nm(p.t)} is solving`,line)+`<div class="plates">${range(n).map(i=>`<div class="${i==p.t?'on':''}">${esc(nm(i))}<b>${p.words.filter(w=>w.by==i).length}</b></div>`).join('')}</div>
  <div class="xg" style="grid-template-columns:repeat(${p.w},1fr);max-width:${p.w*52}px">${range(p.h).flatMap(y=>range(p.w).map(x=>{const c=x+','+y;return has.has(c)?`<i class="o ${m[c]?'ok':''} ${cells.includes(c)?'on':''}" data-a="cell" data-v="${c}">${lab[c]?`<sup>${lab[c]}</sup>`:''}${m[c]||ty[c]||''}</i>`:'<i></i>'})).join('')}</div>
  ${on?`<div class="cat"><b>${esc(on.c)}</b><span>${on.a.length} letters</span></div>${kb({},'Bake')}`:''}
  <div class="cl" style="margin-top:14px"><div class="stack" style="gap:7px;align-content:start"><h3>Across</h3>${list(0)}</div><div class="stack" style="gap:7px;align-content:start"><h3>Down</h3>${list(1)}</div></div>
  ${my?`<p class="mid row2" style="margin-top:14px">${btn('xpass','Pass, and show a letter','','lite')}</p>`:''}`},
 puzzle(p,me,n,my,fin){const left=p.o.filter((v,i)=>v!=i).length,a=pic(p.img),sw=3-p.m%3;return`<div class="say"><div class="thumb" style='background-image:${a}' role="img" aria-label="The finished picture"></div><div class="bub"><b>${my?(M.local?nm(p.wait[0])+'\'s turn':'Your turn'):fin?'Picture perfect!':nm(p.wait[0]??0)+' is swapping'}</b><span>${fin?`Finished in ${p.m} swaps.`:`${left} pieces to go. ${sw} swap${sw>1?'s':''} left this turn.`}</span></div></div>
  <div class="pz ${fin?'fin':''}" style="grid-template-columns:repeat(${p.n},1fr)">${p.o.map((v,i)=>`<button data-a="tile" data-v="${i}" aria-label="Piece ${v+1}" class="${v==i?'ok':i==V.tile?'sel':''}" ${my?'':'disabled'} style='background-image:${a};background-size:${p.n*100}%;background-position:${v%p.n*100/(p.n-1)}% ${(v/p.n|0)*100/(p.n-1)}%'></button>`).join('')}</div>`}
};
const waitCard=(h,t)=>`<div class="stack mid" style="padding:24px 0">${manSvg('win')}<h2>${esc(h)}</h2><p>${esc(t)}</p></div>`;
const phraseHtml=(p,used)=>`<div class="phrase" aria-label="Phrase">${p.split(' ').map(w=>`<div class="pw">${[...w].map(c=>/[A-Z]/.test(c)?`<span class="pt ${used===true||used.includes(c)?'':'x'}">${used===true||used.includes(c)?c:''}</span>`:`<span class="pt s">${esc(c)}</span>`).join('')}</div>`).join('')}</div>`;
function wheelHtml(){const col=['#ffd04a','#ff8fa3','#6fc48f','#3b2320','#7fb2ff','#ffb52e','#c8324f','#1c1210','#6fc48f','#ff8fa3','#ffd04a','#7fb2ff'],P=(a,r)=>[150+r*Math.sin(a*Math.PI/180),150-r*Math.cos(a*Math.PI/180)].map(x=>x.toFixed(1)).join(' ');
 return`<div class="wheelbox"><div class="ptr"></div><svg class="wheel" viewBox="0 0 300 300" style="transform:rotate(${V.rot||0}deg)" role="img" aria-label="The spinning cookie"><circle cx="150" cy="150" r="149" fill="#c77f3c"/>${WHEEL.map((v,i)=>`<path d="M150 150L${P(i*30,138)}A138 138 0 0 1 ${P(i*30+30,138)}Z" fill="${col[i]}"/><text transform="rotate(${i*30+15} 150 150) translate(150 36)" text-anchor="middle" font-family="Grandstander,cursive" font-weight="900" font-size="${isNaN(v)?12:21}" fill="${[3,6,7].includes(i)?'#fff':'#3a1a14'}">${v=='LOSE'?'LOSE TURN':v}</text>`).join('')}<circle cx="150" cy="150" r="34" fill="#d99b45" stroke="#c77f3c" stroke-width="5"/>${[[140,140],[160,146],[148,163],[166,164],[134,156]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#5b2d14"/>`).join('')}</svg></div>`}
const fishLine=l=>`${nm(l.p)} asked ${nm(l.q)} for ${TREATS[l.r][1]}. ${l.got?`Got ${l.got}! Goes again.`:l.lucky?'Go fish! And drew one! Goes again.':'Go fish!'}`;

/* ---------- match screen ---------- */
function matchView(){
 const s=M.state,n=M.seats,me=mySeat();let p=part(),g=partGame();V.kb='';
 if(M.local&&HIDDEN.includes(g)&&!V.hold&&!s.done&&V.ready!==me+':'+(s.i??0)){const L=g=='fish'&&p.log.at(-1);return`<div class="in page">${topBar()}<div class="stack mid" style="padding:7vh 0">${manSvg('win')}<h2>Hand it to ${esc(nm(me))}</h2>${L?`<p class="panel">${esc(fishLine(L))}</p>`:''}<p>Everyone else, eyes on the ceiling!</p>${btn('ready','I\'m ready')}</div></div>`}
 const seen=store.get('part',{})[M.id]||0;let body;
 if(s.parts&&!V.hold&&seen<(s.done?s.parts.length-1:s.i)){const q=s.parts[seen];body=resultBody(q,q.g,n,false)+`<p class="mid row2" style="margin-top:18px">${btn('partseen',`On to round ${seen+2}: ${GAMES[s.parts[seen+1].g].name}`)}</p>`;V.kb=''}
 else if(s.done&&!V.hold)return resultView();
 else{{const my=(p.wait||[]).includes(me);body=VIEW[g](p,me,n,my)}}
 const head=s.parts?`Round ${Math.min(s.i+1,3)} of 3: ${GAMES[g].name}`:GAMES[g].name,mine=s.wait.includes(me)||V.hold,open=M.players.some(p=>!p);
 const how=!store.get('how',{})[g]?`<div class="panel stack" style="margin-bottom:14px"><b>How to play</b><p>${esc(GAMES[g].how)}</p>${btn('how','Got it',g,'lite')}</div>`:'';
 return`<div class="in page">${topBar(`<b>${esc(head)}</b>`)}${s.parts?`<div class="plates" style="font-size:16px">${range(n).map(i=>`<div>${esc(nm(i))}<b>${'⭐'.repeat(s.stars[i])||'No stars yet'}</b></div>`).join('')}</div>`:''}${how}${body}${M.local?'':`<div class="stack" style="margin-top:22px">${open?inviteCard():''}${!mine?waitBar():''}${rxBar()}</div>`}</div>`}
const inviteCard=()=>`<div class="panel stack mid"><h3>Invite ${M.players.filter(p=>!p).length>1?'your players':'your player'}</h3><p>Send this link. They tap it, type their name, and they're in.</p><div class="row2 mid"><a class="go" href="${esc(turnText(M))}">Text the link</a>${btn('share','Share another way','','lite')}</div><p>Or they can enter this game code: <b style="font-size:22px">${esc(M.code)}</b></p></div>`;
const waitBar=()=>{const w=M.state.wait.filter(i=>M.players[i]);return w.length?`<div class="panel stack mid"><p>Waiting on <b>${esc(names(w.map(i=>nm(i))))}</b>. I'll show their move here as soon as it's in.</p><div class="row2 mid"><a class="go" href="${esc(turnText(M))}">Text ${w.length>1?'them':esc(nm(w[0]))}</a>${btn('nudge','Nudge','','lite')}</div></div>`:''};
const hash=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
function resultBody(s,g,n,final){
 const w=s.winner,name=i=>M.local?nm(i):you(i),h=w==-2?'You did it, team!':w==-3?'Burnt to a crisp!':w==-1?'It\'s a tie!':(name(w)=='You'?'You win!':nm(w)+' wins!');
 let x='';if(!['together','puzzle'].includes(g))x+=`<div class="stack" style="gap:8px">${range(n).sort((a,b)=>s.scores[b]-s.scores[a]).map(i=>`<div class="bar ${w==i?'w':''}"><b>${esc(name(i))}</b><strong>${s.scores[i]}</strong></div>`).join('')}</div>`;
 if(g=='together')x+=boardHtml(s.word,s.b,false,true)+`<p class="mid">The word was <b>${s.word.w}</b>.</p>`;
 if(g=='bakeoff')x+=`<table><tr><th>Word</th>${range(n).map(i=>`<th>${esc(name(i))}</th>`).join('')}</tr>${s.words.map((q,j)=>`<tr><td><b>${q.w}</b></td>${range(n).map(i=>`<td>${solved(s.b[i][j],q)?s.b[i][j].g.length+(s.b[i][j].g.length==1?' guess':' guesses'):'Burnt'}</td>`).join('')}</tr>`).join('')}</table>`;
 if(g=='stump')x+=`<table><tr><th>Player</th><th>Word</th><th>Result</th></tr>${range(n).map(i=>{const q=s.set[GAMES.stump.forMe(i,n)];return`<tr><td>${esc(name(i))}</td><td><b>${esc(q.w)}</b></td><td>${solved(s.b[i],q)?'Got it in '+s.b[i].g.length:'Stumped!'}</td></tr>`}).join('')}</table>`;
 if(g=='quiz')x+=`<table><tr><th>Question</th>${range(n).map(i=>`<th>${esc(name(i))}</th>`).join('')}</tr>${s.qs.map((q,j)=>`<tr><td>${esc(q.q)} <b>${esc(q.o[q.a])}</b></td>${range(n).map(i=>`<td>${s.an[i][j]==q.a?'✓':'✗'}</td>`).join('')}</tr>`).join('')}</table>`;
 if(g=='table')x+=range(n).map(i=>{const a=GAMES.table.about(i,n);return`<div class="panel stack" style="gap:8px"><b>What ${esc(nm(i))} guessed about ${esc(nm(a))}</b>${s.qs[a].map((q,j)=>`<p>${esc(q[0].replaceAll('{n}',nm(a)))}<br><b>${esc(q[1+s.own[a][j]])}</b> ${s.gs[i][j]==s.own[a][j]?'✓ Nailed it':`✗ ${esc(nm(i))} said: ${esc(q[1+s.gs[i][j]])}`}</p>`).join('')}</div>`}).join('')+`<div class="panel mid stack" style="gap:6px"><b style="color:var(--yellow)">Now tell a story</b><p>${esc(s.talk)}</p></div>`;
 if(g=='spin')x+=phraseHtml(s.ph.at(-1).p,true);
 if(g=='fish')x+=`<div class="plates">${range(n).map(i=>`<div>${esc(name(i))}<b>${s.b[i].map(r=>TREATS[r][0]).join('')||'None'}</b></div>`).join('')}</div>`;
 if(g=='puzzle')x+=VIEW.puzzle(s,0,n,false,true);
 if(g=='mix')x+=`<table><tr><th>Round</th><th>Winner</th></tr>${s.parts.map(q=>`<tr><td>${GAMES[q.g].name}</td><td>${q.winner==-1?'Tie':esc(name(q.winner))}</td></tr>`).join('')}</table>`;
 return`${bubble(h,say(w==-3?'lose':'win'),w==-3?'sad':'win')}<div class="stack">${x}</div>`}
function resultView(){const s=M.state,n=M.seats,g=M.game,w=s.winner,dl=M.opts.th=='hanukkah'?DAREH:[DARE,DARE1,DARE2][M.opts.lv].filter(d=>M.opts.th!='every'||!/Santa|reindeer|snowman|carol|sweater|holiday/i.test(d)),lose=w==-3?'everyone':w>=0?s.scores.indexOf(Math.min(...s.scores)):null;
 return`<div class="in page">${topBar(`<b>${GAMES[g].name}</b>`)}${resultBody(s,g,n,true)}<div class="stack" style="margin-top:16px">
 ${lose!=null&&g!='table'?`<div class="panel mid"><b style="color:var(--yellow)">Silly dare for ${lose=='everyone'?'everyone':esc(nm(lose))}</b><br>${esc(dl[hash(M.id)%dl.length])}</div>`:''}
 ${rxBar()}<div class="mid row2">${btn('rematch','Rematch')}${btn('another','Pick another game','','lite')}</div></div></div>`}

/* ---------- other screens ---------- */
const ago=t=>{const d=(Date.now()-new Date(t))/6e4;return d<2?'just now':d<60?Math.round(d)+' min ago':d<1440?Math.round(d/60)+' hr ago':Math.round(d/1440)+(d<2160?' day ago':' days ago')};
function homeView(){
 const on=(HOME?.matches||[]).map(m=>({...m,t:+new Date(m.updated)})),loc=LOCAL.map(m=>({...m,t:m.updated}));
 const other=m=>names(m.players.filter(p=>p&&(m.local||p.id!=ME?.id)).map(p=>esc(p.name)))||'Invite sent';
 const row=(m,k)=>`<button class="item ${k=='t'?'turn':''}" data-a="open" data-v="${m.id}"><span><b>${GAMES[m.game]?.name||'Game'}</b>${m.local?'On this device: '+other(m):'With '+other(m)}, ${ago(m.t)}${m.done&&m.scores&&m.winner>-2?`. ${m.winner==-1?'Tie':esc((m.players[m.winner]?.id&&m.players[m.winner].id==ME?.id?'You':m.players[m.winner]?.name||'Player'))+' won'}`:''}</span>${k=='t'?'<em>Your turn</em>':k=='l'?'<em>Keep going</em>':''}</button>`;
 const T=on.filter(m=>!m.done&&m.wait.includes(seatIn(m))),Wt=on.filter(m=>!m.done&&!m.wait.includes(seatIn(m))),L=loc.filter(m=>!m.done).slice(0,3),D=[...on,...loc].filter(m=>m.done).sort((a,b)=>b.t-a.t).slice(0,V.more?30:3);
 const sec=(t,l,k)=>l.length?`<h3>${t}</h3><div class="list">${l.map(m=>row(m,k)).join('')}</div>`:'';
 return`<div class="home">${scene(SET.th)}<div class="cream"><div class="in stack">
 <div><h1>Burnt Cookie</h1><p>${ME?`Hi, ${esc(ME.name)}! `:''}Family game night, together or apart.</p></div>
 ${sec('Your turn',T,'t')}<p class="mid row2">${btn('new',T.length||L.length?'Start a new game':'Play','','go xl')}</p>${sec('Waiting on them',Wt,'w')}${sec('In progress on this device',L,'l')}${sec('Finished',D,'d')}${!V.more&&[...on,...loc].filter(m=>m.done).length>3?btn('more','Show more','','lite'):''}
 <h3>Theme</h3>${themeSegs()}
 <div class="nav">${btn('scores','Scoreboard','','lite')}${btn('profile','Profile and alerts','','lite')}${btn('code','Enter a game code','','lite')}</div></div></div></div>`}
function newView(){
 if(N.apart==null)return`<div class="in page">${topBar()}<h2 class="mid" style="margin:4vh 0 24px">Where is everybody?</h2><div class="two"><button data-a="where" data-v="0"><span class="f" style="font-size:27px">Right here</span>Share this device and pass it around.</button><button data-a="where" data-v="1"><span class="f" style="font-size:27px">Somewhere else</span>Everyone plays on their own device, whenever they can.</button></div></div>`;
 if(!N.game)return`<div class="in page">${topBar()}<div class="stack"><h2>Pick a game</h2>${themeSegs()}<div class="games">${LINEUP.map(g=>`<button data-a="game" data-v="${g}"><span class="f">${GAMES[g].name}</span>${GAMES[g].tag}</button>`).join('')}</div></div></div>`;
 const G=GAMES[N.game];
 if(!N.apart)return`<div class="in page">${topBar()}<form class="stack" data-f="local"><h2>${G.name}</h2><p>${esc(G.how)}</p><h3>Who's playing?</h3>${SET.names.map((x,i)=>`<input type="text" name="n${i}" maxlength="16" autocomplete="off" aria-label="Player ${i+1}" placeholder="Player ${i+1}" value="${esc(x)}">`).join('')}<div class="row2">${SET.names.length<4?btn('addp','Add a player','','lite'):''}${SET.names.length>2?btn('subp','Remove a player','','lite'):''}</div><p><button class="go xl">Start</button></p></form></div>`;
 const F=HOME?.friends||[],c=N.who||[];
 return`<div class="in page">${topBar()}<div class="stack"><h2>${G.name}</h2><p>${esc(G.how)}</p><h3>Who do you want to play?</h3>
 ${F.length?`<div class="list">${F.map(f=>`<button class="item ${c.includes(f.id)?'turn':''}" data-a="friend" data-v="${f.id}" aria-pressed="${c.includes(f.id)}"><span><b>${esc(f.name)}</b></span>${c.includes(f.id)?'<em>Playing</em>':''}</button>`).join('')}</div>`:''}
 <div class="panel row2"><span style="flex:1 1 200px">${F.length?'Invite someone new':'How many people are you inviting?'}</span>${segs('inv',(F.length?[0,1,2,3]:[1,2,3]).map(x=>[x,x]),N.inv??(F.length?0:1),'People to invite')}</div>
 <p>You can take your turn right away. ${F.length?'':'I\'ll give you a link to text them.'}</p><p>${btn('start','Start the game','','go xl')}</p></div></div>`}
function helloView(){return`<div class="in page"><div class="stack" style="padding-top:5vh">${bubble(V.host?`${V.host} wants to play!`:'Hello there!',V.host?`${GAMES[V.hgame]?.name||'A game'} is waiting for you.`:'Let\'s get you a seat at the table.','win')}<form class="stack" data-f="hello"><h2>What should we call you?</h2><input type="text" name="n" maxlength="16" autocomplete="given-name" aria-label="Your name" placeholder="Your first name"><p><button class="go xl">Let's play</button></p></form>
 <form class="panel stack" data-f="claim"><b>Already have a player code?</b><p>Enter it to bring back your games and scores.</p><div class="row2"><input type="text" name="c" autocomplete="off" autocorrect="off" autocapitalize="characters" aria-label="Player code" placeholder="ABCD-EFGH-JKLM" style="flex:1 1 220px"><button class="lite" style="background:var(--yellow);color:var(--ink)">That's me</button></div></form><p>${btn('home','Go to the home screen','','lite')}</p></div></div>`}
function codeView(){return`<div class="in page">${topBar()}<form class="stack" data-f="join"><h2>Enter a game code</h2><p>It's the 6-letter code your friend sent you.</p><input type="text" name="c" maxlength="6" autocomplete="off" autocorrect="off" autocapitalize="characters" aria-label="Game code" style="text-transform:uppercase;letter-spacing:.2em;font-size:28px"><p><button class="go xl">Join</button></p></form></div>`}
const weekStart=()=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return d};
function scoresView(){
 const apart=V.sd!='local';let rows,meKey,label;
 if(apart){meKey=ME?.id;const nmx={...Object.fromEntries((HOME?.friends||[]).map(f=>[f.id,f.name])),[meKey]:ME?.name};rows=(HOME?.history||[]).map(h=>({g:h.game,at:new Date(h.at),k:h.ids,w:h.winner,s:h.scores}));label=k=>nmx[k]||'Player'}
 else{rows=LOCAL.filter(m=>m.done).map(m=>({g:m.game,at:new Date(m.finished),k:m.players.map(p=>p.name),w:m.winner,s:m.scores}));label=k=>k}
 const wins={},week={},team=rows.filter(r=>r.w==-2).length,by={},ws=weekStart();
 rows.forEach(r=>{r.k.forEach(k=>{if(k)wins[k]??=0});if(r.w>=0&&r.k[r.w]){const k=r.k[r.w];wins[k]++;if(r.at>=ws)week[k]=(week[k]||0)+1;(by[r.g]??={})[k]=(by[r.g][k]||0)+1}});
 const top=o=>{const e=Object.entries(o||{}).sort((a,b)=>b[1]-a[1]);return e.length&&(e.length<2||e[0][1]>e[1][1])?e[0]:null},wk=top(week),sum=(...g)=>{const o={};g.forEach(x=>Object.entries(by[x]||{}).forEach(([k,v])=>o[k]=(o[k]||0)+v));return top(o)};
 const badges=[['Best Guesser',sum('bakeoff','stump')],['Wheel Wizard',sum('spin')],['Crossword Champ',sum('cross')],['Card Shark',sum('fish')],['Quiz Whiz',sum('quiz')],['Mind Reader',sum('table')]].filter(b=>b[1]);
 const keys=Object.keys(wins).filter(k=>k!=meKey);
 const pair=(a,b)=>{let x=0,y=0,t=0;rows.filter(r=>r.k.includes(a)&&r.k.includes(b)&&r.w>-2).forEach(r=>r.w==-1?t++:r.k[r.w]==a?x++:r.k[r.w]==b?y++:0);return{x,y,t}};
 const pairs=apart?keys.map(k=>[meKey,k]):keys.flatMap((a,i)=>keys.slice(i+1).map(b=>[a,b]));
 return`<div class="in page">${topBar()}<div class="stack"><h2>Scoreboard</h2>${segs('sd',[['apart','Playing apart'],['local','On this device']],apart?'apart':'local','Which games')}
 ${!rows.length?`<p class="panel">No finished games here yet. Go make some history!</p>`:`
 <div class="panel mid"><b style="color:var(--yellow)">Baker of the Week</b><h2>${wk?esc(label(wk[0])):'Up for grabs!'}</h2><p>${wk?`${wk[1]} win${wk[1]>1?'s':''} since Monday`:'Win a game to take the crown.'}</p></div>
 ${pairs.map(([a,b])=>{const p=pair(a,b);return p.x+p.y+p.t?`<div class="panel stack"><div class="vs"><span><strong>${p.x}</strong>${esc(apart?'You':label(a))}</span><span>vs.</span><span><strong>${p.y}</strong>${esc(label(b))}</span></div>${p.t?`<p class="mid">${p.t} tie${p.t>1?'s':''}</p>`:''}</div>`:''}).join('')}
 ${badges.length?`<h3>Titles</h3><div class="stack" style="gap:8px">${badges.map(([t,e])=>`<div class="bar"><b>${t}</b><span>${esc(label(e[0]))}, ${e[1]} win${e[1]>1?'s':''}</span></div>`).join('')}</div>`:''}
 ${team?`<div class="bar"><b>Won as a team</b><strong>${team}</strong></div>`:''}<p>All-time wins never reset. The weekly crown starts fresh every Monday.</p>`}</div></div>`}
function meView(){
 const can='Notification'in window&&'serviceWorker'in navigator&&'PushManager'in window,on=can&&Notification.permission=='granted'&&store.get('push',false);
 const al=on?`<p>Alerts are on for this device. They stay quiet from 9 at night to 8 in the morning.</p>${btn('pushoff','Turn off alerts','','lite')}`
  :iOS&&!installed?`<p>iPhones and iPads need one quick setup first:</p><ol class="steps"><li>Tap your browser's <b>Share</b> button, the square with an arrow pointing up.</li><li>Scroll down and tap <b>Add to Home Screen</b>, then <b>Add</b>.</li><li>Open Burnt Cookie from its new icon. If it asks who you are, enter your player code from above.</li><li>Come back to this screen and tap <b>Turn on alerts</b>.</li></ol>`
  :!can?'<p>This browser can\'t show alerts. Your turns will still be waiting on the home screen.</p>':Notification.permission=='denied'?'<p>Alerts are blocked for this site. You can allow them in your device\'s notification settings for Burnt Cookie.</p>'
  :`<p>I'll let you know when it's your turn, and never overnight. When your device asks, tap <b>Allow</b>.</p>${btn('push','Turn on alerts')}`;
 return`<div class="in page">${topBar()}<div class="stack"><h2>Profile</h2>${ME?`<form class="row2" data-f="rename"><input type="text" name="n" maxlength="16" aria-label="Your name" value="${esc(ME.name)}" style="flex:1 1 220px"><button class="lite">Save name</button></form>
 <div class="panel stack"><h3>Your player code</h3><p>Use this to play on another device, or to get back in if this one forgets you. Take a screenshot, and keep it private. Anyone who has it can play as you.</p><div class="code">${esc(V.code||'…')}</div></div>
 <div class="panel stack"><h3>Turn alerts</h3>${al}</div>`:`<p>You don't need a profile to play on this device. To play apart, pick a name.</p><p>${btn('hello','Pick a name')}</p>`}
 <div class="panel stack"><h3>Bigger text</h3>${segs('big',[[0,'Regular'],[1,'Bigger']],SET.big?1:0,'Text size')}</div></div></div>`}

/* ---------- routing ---------- */
const route=()=>{const h=location.hash.slice(1);const i=h.indexOf('=');return i<0?[h]:[h.slice(0,i),h.slice(i+1)]};
const go=h=>{if(location.hash.slice(1)==h)nav();else location.hash=h};
function render(){if(frozen)return;const[r]=route(),th=M&&r=='m'?M.opts.th:SET.th,lv=M&&r=='m'?M.opts.lv:SET.lv;document.body.className=`${th=='every'?'every ':''}lv${lv}${SET.big?' big':''}`;
 const f=r=='m'?(M?matchView:()=>`<p class="mid" style="padding:60px">Finding your game…</p>`):{new:newView,scores:scoresView,me:meView,hello:helloView,j:helloView,code:codeView}[r]||homeView;$('#app').innerHTML=f();
 const a=document.activeElement;if(a&&a!=document.body&&!a.isConnected)a.blur()}
async function nav(){
 const[r,v]=route();scrollTo(0,0);if(r!='m')M=null;
 if(r=='k'){const[id,token]=v.split('.');if(id&&token&&!ME){ME={id,token,name:''};try{const h=await rpc('home');ME.name=h.me.name;store.set('me',ME);HOME=h;listen()}catch{ME=null}}history.replaceState(null,'','#');return nav()}
 if(r=='m'&&M?.id!=v){V={};M=LOCAL.find(m=>m.id==v)||null;if(!M){render();if(!ME)return go('hello');try{M=await rpc('get',{p_match:v})}catch(e){toast(e.message);return go('')}}}
 if(r=='j'){V={};if(ME){try{M=await rpc('join',{p_code:v});ping(M);history.replaceState(null,'','#m='+M.id)}catch(e){toast(e.message);if(ME)return go('')}}
  if(!ME){try{const i=await rpc('invite',{p_code:v},false);if(i){V.host=i.host;V.hgame=i.game}else toast(NICE.no_match)}catch(e){toast(e.message)}}}
 if(r=='me'){V={};if(ME){rpc('move_code').then(c=>{V.code=c.match(/.{4}/g).join('-');render()}).catch(e=>toast(e.message));if(iOS&&!installed)history.replaceState(null,'','#me')}}
 if(r=='scores'||!r)V={};
 render();if(r=='m')floaters();if(!r||r=='scores'||r=='new')refresh()}
async function signIn(id,token,name){ME={id,token,name};const h=await rpc('home');ME.name=h.me.name;store.set('me',ME);HOME=h;store.set('home',h);listen()}
const need=next=>{if(ME)return true;store.set('next',next);go('hello');return false};

const A={
 home:()=>go(''),new(){N={};go('new')},scores:()=>go('scores'),profile:()=>go('me'),code:()=>need('code')&&go('code'),hello:()=>{store.set('next','me');go('hello')},more(){V.more=1;render()},open:v=>go('m='+v),
 th(v){SET.th=v;save();render()},lv(v){SET.lv=+v;save();render()},big(v){SET.big=v=='1';save();render()},sd(v){V.sd=v;render()},
 where(v){N.apart=v=='1';if(N.apart&&!need('new-apart'))return;render();scrollTo(0,0)},game(v){N.game=v;if(N.who||N.keep){return N.apart?A.start():startLocal(SET.names)}render();scrollTo(0,0)},
 addp(){grab();SET.names.push('');render()},subp(){grab();SET.names.pop();render()},
 friend(v){N.who??=[];const i=N.who.indexOf(v);i<0?N.who.push(v):N.who.splice(i,1);render()},inv(v){N.inv=+v;render()},
 start(){const F=HOME?.friends||[],inv=N.inv??(F.length?0:1),ps=[{id:ME.id},...(N.who||[]).map(id=>({id})),...Array(N.keep?0:inv).fill(null)];if(ps.length<2)return toast('Pick someone to play with first.');if(ps.length>4)return toast('Four players is the most I can seat.');begin(N.game,ps,false)},
 ready(){V.ready=mySeat()+':'+(M.state.i??0);V.cur='';V.msg='';render()},how(v){const h=store.get('how',{});h[v]=1;store.set('how',h);render()},
 key:k=>press(k),clue(){const c=wordCtx(part(),mySeat(),M.seats);act((p,s,q)=>wordCtx2(p,s,q,c.i).k++)},count(){SET.mine.push(V.rej);save();V.rej='';wordKey('Enter')},
 unhold(){V.hold=null;V.msg='';V.mood='';V.cur='';render();scrollTo(0,0)},partseen(){const o=store.get('part',{});o[M.id]=(o[M.id]||0)+1;store.set('part',o);V.hold=null;V.ready=null;V.msg='';render();scrollTo(0,0)},
 quiz(v){if(busy||V.hold)return;const me=mySeat();V.seat=me;const i=part().an[me].length;V.hold={i,p:M.state.i};if(+v==part().qs[i].a)party();act((p,s)=>p.an[s].push(+v))},
 table(v){if(busy)return;const L=part().qs[0].length,own=part().own[mySeat()].length<L;act((p,s)=>(own?p.own:p.gs)[s].push(+v))},
 spin(){if(busy||frozen)return;const i=Math.random()*12|0,box=$('.wheel'),t=(360-(i*30+15)+(Math.random()*18-9)+360)%360,rot=(V.rot||0)+1440+((t-(V.rot||0)%360)+360)%360;V.solve=0;frozen=true;if(box)box.style.transform=`rotate(${rot}deg)`;V.rot=rot;act((p,s,n)=>GAMES.spin.spin(p,i,n));setTimeout(()=>{frozen=false;render()},calm?300:3400)},
 solve(){V.solve=!V.solve;render();$('[data-f=solve] input')?.focus()},
 who(v){V.ft=+v;render()},card(v){V.fr=+v;render()},ask(){const q=V.ft,r=V.fr;V.fr=null;act((p,s,n)=>GAMES.fish.ask(p,q,r,n));const L=M?.state.log?.at(-1);if(L)toast(fishLine(L))},
 clueword(v){V.sel=+v;V.cur='';render()},cell(v){const p=part(),w=p.words.map((x,i)=>i).filter(i=>p.words[i].by==null&&cellsOf(p.words[i]).some(c=>c+''==v));if(!w.length||!p.wait.includes(mySeat()))return;V.sel=w.includes(V.sel)&&w.length>1?w.find(i=>i!=V.sel):w[0];V.cur='';render()},
 xpass(){V.sel=null;act((p,s,n)=>GAMES.cross.pass(p,n))},
 tile(v){v=+v;const p=part();if(p.o[v]==v)return;if(V.tile==null||V.tile<0){V.tile=v;return render()}const a=V.tile;V.tile=-1;if(a==v)return render();act(p=>{[p.o[a],p.o[v]]=[p.o[v],p.o[a]];p.m++})},
 phr(){V.phr=1;render()},async react(k){floatOne(k,'You');V.phr=0;try{const m=await rpc('react',{p_match:M.id,p_kind:k});M.reactions=m.reactions;ping(M)}catch(e){toast(e.message)}},
 async nudge(){try{const ok=await rpc('nudge',{p_match:M.id});toast(ok?'Nudge sent! If they have alerts on, their device will buzz.':'You already nudged today. Try a text instead!');if(ok)ping(M)}catch(e){toast(e.message)}},
 async share(){const u=link(M);try{if(navigator.share)await navigator.share({title:'Burnt Cookie',text:'Come play Burnt Cookie with me! 🍪',url:u});else{await navigator.clipboard.writeText(u);toast('Link copied!')}}catch(e){if(e.name!='AbortError')toast('Copy this link: '+u)}},
 rematch(){const s=M.state,n=M.seats,f=s.winner>=0?s.scores.indexOf(Math.min(...s.scores)):((s.f??0)+1)%n;const th=SET.th,lv=SET.lv;SET.th=M.opts.th;SET.lv=M.opts.lv;begin(M.game,M.players,M.local,f,M.local?null:M.id);SET.th=th;SET.lv=lv},
 another(){N={apart:!M.local,keep:true};if(M.local)SET.names=M.players.map(p=>p.name);else{N.who=M.players.filter(p=>p&&p.id!=ME.id).map(p=>p.id)}go('new')},
 async push(){try{const reg=await navigator.serviceWorker.register('sw.js');await navigator.serviceWorker.ready;const ok=await Notification.requestPermission();if(ok!='granted')return render();const{key}=await(await fetch(API+'/functions/v1/push',{headers:{apikey:KEY}})).json();
  const b=Uint8Array.from(atob(key.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-key.length%4)%4)),c=>c.charCodeAt(0)),sub=(await(await reg.pushManager.getSubscription()||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b}))).toJSON();
  await rpc('subscribe',{p_endpoint:sub.endpoint,p_p256dh:sub.keys.p256dh,p_auth:sub.keys.auth});store.set('push',true);fetch(API+'/functions/v1/push',{method:'POST',headers:{apikey:KEY}});toast('Alerts are on! You should get a test alert in a moment.');render()}catch(e){toast('I couldn\'t turn on alerts. '+(e.message||''))}},
 async pushoff(){try{await rpc('unsubscribe');const r=await navigator.serviceWorker.getRegistration();await(await r?.pushManager.getSubscription())?.unsubscribe()}catch{}store.set('push',false);render()}
};
const grab=()=>{const f=$('[data-f=local]');if(f)SET.names=SET.names.map((x,i)=>f['n'+i].value.trim())};
const startLocal=a=>begin(N.game,a.map((x,i)=>({name:x||'Player '+(i+1)})),true);
const F={
 local(){grab();save();startLocal(SET.names)},
 async hello(f){const n=f.n.value.trim();if(!n)return toast('Type a name first.');const r=await rpc('register',{p_name:n,p_tz:Intl.DateTimeFormat().resolvedOptions().timeZone},false);await signIn(r.id,r.token,n);after()},
 async claim(f){const r=await rpc('claim',{p_code:f.c.value},false);if(!r)return toast('That code doesn\'t match anyone. Check it and try again.');await signIn(r.id,r.token,'');toast('Welcome back, '+ME.name+'!');after()},
 async rename(f){const n=f.n.value.trim();if(!n)return;await rpc('rename',{p_name:n});ME.name=n;store.set('me',ME);toast('Saved!')},
 join(f){const c=f.c.value.trim();if(c)go('j='+c.toUpperCase())},
 solve(f){const t=f.t.value;if(!t.trim())return;V.solve=0;act((p,s,n)=>GAMES.spin.solve(p,t,n))},
 stump(f){const w=f.w.value.trim().toUpperCase(),k=[0,1,2].map(i=>f['k'+i].value.trim());V.fw=w;V.fc=f.c.value;V.fk=k;
  if(!/^[A-Z]{4,7}$/.test(w)){V.err='Just letters, please: 4 to 7 of them, no spaces.';return render()}
  if(!real(w)&&V.sure!=w){V.sure=w;V.err=`${w} isn't in my dictionary. Is it a name or nickname? Tap again to use it anyway.`;return render()}
  const o={w,cat:f.c.value.trim()||'Secret word',clues:madeClues(w,k)};V.fw=V.fc=V.fk=V.err=V.sure=null;act((p,s)=>p.set[s]=o)}
};
function after(){const n=store.get('next','');store.set('next','');if(route()[0]=='j')return nav();if(n=='new-apart'){N={...N,apart:true};return go('new')}go(n||'')}
function press(k){if(busy||frozen||!M)return;if(V.kb=='word')return wordKey(k);const p=part();
 if(V.kb=='cross'){const w=p.words[V.sel],m=crossShown(p),gaps=cellsOf(w).filter(c=>!m[c+'']).length;V.cur??='';if(k=='Backspace')V.cur=V.cur.slice(0,-1);else if(k=='Enter'){if(V.cur.length<gaps)return toast('Fill in every square first.');let i=0;const a=cellsOf(w).map(c=>m[c+'']||V.cur[i++]).join(''),x=V.sel;V.sel=null;V.cur='';return act((q,s,n)=>GAMES.cross.answer(q,x,a,n))}else if(V.cur.length<gaps)V.cur+=k;return render()}
 if(V.kb=='spin'&&/^[A-Z]$/.test(k)){if(p.used.includes(k))return;const v=VOW.includes(k),free=!lettersLeft(p,CONS).length;if(v?!(p.val==null&&(free||p.plate[p.t]>=250)):p.val==null)return;act((q,s,n)=>GAMES.spin.letter(q,k,n))}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;e.preventDefault();A[b.dataset.a]?.(b.dataset.v);if(e.detail)b.blur()});
document.addEventListener('submit',async e=>{e.preventDefault();const b=e.target.querySelector('button:not([data-a])');if(b?.disabled)return;if(b)b.disabled=true;try{await F[e.target.dataset.f]?.(e.target)}catch(x){toast(x.message)}if(b)b.disabled=false});
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey||e.target.tagName=='INPUT'||e.key=='Enter'&&e.target.tagName=='BUTTON')return;const k=e.key.length==1?e.key.toUpperCase():e.key;if(/^[A-Z]$|^Enter$|^Backspace$/.test(k)&&V.kb)press(k)});
addEventListener('hashchange',nav);document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
navigator.serviceWorker?.addEventListener('message',e=>{if(e.data?.go)go('m='+e.data.go)});
setInterval(refresh,20000);loadDict();listen();nav();
