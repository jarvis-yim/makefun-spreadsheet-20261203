import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=c=>({e:c}),Y=v=>v&&v.e,F=Math.floor,_='#VALUE!',th=c=>{throw{e:c}};
const K=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){const t=[];let m,i=0;K.lastIndex=0;while(m=K.exec(s))t.push(m);
const o=v=>t[i]?.[5]===v;
const B=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const r=()=>{const q=t[i++];
if(q[1]!==undefined)return['l',+q[1]];
if(q[2]!==undefined)return['l',q[2].slice(1,-1).replaceAll('""','"')];
if(q[3]!==undefined){const u=q[3].replaceAll('$','').split(':').map(at),w=u[1]||u[0];return u[1]?['g',Math.min(u[0][0],w[0]),Math.min(u[0][1],w[1]),Math.max(u[0][0],w[0]),Math.max(u[0][1],w[1])]:['r',u[0][0],u[0][1]]}
if(q[4]!==undefined){const w=q[4].toUpperCase();
if(o('(')){i++;const a=[];while(!o(')')){a.push(c());if(o(','))i++}i++;return['f',w,a]}
return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['w',w]}
const e=c();i++;return e};
const u=()=>o('-')||o('+')?['n',t[i++][5],u()]:r();
const pc=()=>{let a=u();while(o('%')){i++;a=['p',a]}return a};
const c=B(B(B(B(B(pc,'^'),'*/'),'+-'),'&'),'<><=>=');
return c()}
function W(t){
const L=new Map(),R=[];
for(const u of t.split('\n')){if(!u)continue;
const[q,s]=u.split('\t'),[c,r]=at(q),x={c,r,f:q};
if(s[0]==='='){x.a=P(s.slice(1));R.push(x)}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
L.set(r*32+c,x)}
const N=(n,o)=>{const k=n[0];
if(k==='r')o.push([n[1],n[2],n[1],n[2]]);
else if(k==='g')o.push(n.slice(1));
else if(k==='b'){N(n[2],o);N(n[3],o)}
else if(k==='n'||k==='p')N(n[2]||n[1],o);
else if(k==='f')n[2].forEach(a=>N(a,o))};
for(const f of R){const q=[];N(f.a,q);const s=new Set();
for(const a of q)for(const g of R)if(g.c>=a[0]&&g.c<=a[2]&&g.r>=a[1]&&g.r<=a[3])s.add(g);
f.d=s}
const A=new Set(),rc=(o,f,s)=>{for(const w of f.d){if(w===o)return 1;if(!s.has(w)){s.add(w);if(rc(o,w,s))return 1}}return 0};
for(const f of R)if(rc(f,f,new Set([f])))A.add(f);
const g=(c,r)=>{const x=L.get(r*32+c);
if(!x)return null;
if(!x.a)return x.v;
if(A.has(x))return E('#CIRC!');
if(x.v===undefined)try{x.v=V(x.a)??0}catch(e){x.v=e}
return x.v};
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n=v=>{if(Y(v))throw v;if(typeof v=='number')return v;if(v===null)return 0;if(typeof v=='boolean')return v?1:0;
const m=NR.exec(v);if(!m)th(_);return m[2]?+m[1]/100:+m[1]};
const s=v=>{if(Y(v))throw v;if(typeof v=='string')return v;if(v===null)return '';
return typeof v=='boolean'?(v?'TRUE':'FALSE'):String(+v.toPrecision(15))};
const b=v=>{if(Y(v))throw v;if(typeof v=='boolean')return v;if(v===null)return false;if(typeof v=='number')return v!==0;
return{TRUE:true,FALSE:false}[v.toUpperCase()]??th(_)};
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=(v,w)=>v===null?(typeof w=='number'?0:typeof w=='string'?'':false):v;
const o=(a,b)=>{a=bl(a,b);b=bl(b,a);
const x=k(a),y=k(b);if(x!==y)return x<y?-1:1;
if(x===1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}
return a<b?-1:a>b?1:0};
const z=e=>e[0]==='g'?e:e[0]==='r'?['g',e[1],e[2],e[1],e[2]]:null;
const A2=e=>{const o=[];for(let r=e[2];r<=e[4];r++)for(let c=e[1];c<=e[3];c++)o.push(g(c,r));return o};
const f=x=>isFinite(x)?x:E('#NUM!');
const M=a=>{const o=[];for(const u of a){const e=z(u);
if(e){for(const v of A2(e)){if(Y(v))throw v;if(typeof v=='number')o.push(v)}}
else o.push(n(V(u)))}
return o};
const lk=(v,l,t)=>{let f=-1;
for(let j=0;j<l.length;j++){const x=l[j];if(x===null||Y(x)||k(x)!==k(v))continue;const d=o(x,v);
if(t===0){if(d===0)return j}else if(t===1?d<=0:d>=0)f=j;else break}
return f};
const ac=(a,l,h)=>{if(a.length<l||a.length>h)th(_)};
const tb=(a,i)=>{const e=z(a[i]);if(!e)th(_);return e};
const wn=a=>Math.trunc(n(V(a)));
const sd=(a,l)=>{ac(a,1,2);
const t=s(V(a[0])),x=a.length===2?wn(a[1]):1;
if(x<0)th(_);return l?t.slice(0,x):x===0?'':t.slice(-x)};
const pt=(a,j)=>{ac(a,1,1);const x=F(n(V(a[0])));
if(x<61||x>2958465)th('#NUM!');
const w=new Date((x-25569)*864e5);return[w.getUTCFullYear(),w.getUTCMonth()+1,w.getUTCDate()][j]};
const X=(a,h)=>{const x=M(a);let m=x.length?x[0]:0;for(const y of x)if(h?y>m:y<m)m=y;return m};
const U={
SUM:a=>f(M(a).reduce((p,y)=>p+y,0)),
AVERAGE:a=>{const x=M(a);return x.length?f(x.reduce((p,y)=>p+y,0)/x.length):E('#DIV/0!')},
MIN:a=>X(a,0),MAX:a=>X(a,1),
COUNT:a=>{let t=0;
for(const x of a){const e=z(x);
if(e){for(const v of A2(e))if(typeof v=='number')t++;continue}
let v;try{v=V(x)}catch{continue}
if(typeof v=='string'?NR.test(v):typeof v!='object')t++}
return t},
IF:a=>{ac(a,2,3);
const c=b(V(a[0]));return c?V(a[1]):a.length===3?V(a[2]):false},
VLOOKUP:a=>{ac(a,3,4);
const v=V(a[0]);if(Y(v))throw v;if(v===null)th('#N/A');
const e=tb(a,1),c=wn(a[2]),p=a.length===4?b(V(a[3])):true;
if(c<1)th(_);if(c>e[3]-e[1]+1)th('#REF!');
const j=lk(v,A2(['g',e[1],e[2],e[1],e[4]]),p?1:0);
if(j<0)th('#N/A');return g(e[1]+c-1,e[2]+j)},
INDEX:a=>{ac(a,2,3);
const e=tb(a,0);
let r=wn(a[1]),c=1;
if(a.length===3)c=wn(a[2]);
else if(e[2]===e[4]&&e[3]>e[1]){c=r;r=1}
if(r<1||c<1)th(_);
if(r>e[4]-e[2]+1||c>e[3]-e[1]+1)th('#REF!');
return g(e[1]+c-1,e[2]+r-1)},
MATCH:a=>{ac(a,2,3);
const v=V(a[0]);if(Y(v))throw v;if(v===null)th('#N/A');
const e=tb(a,1);
let t=1;if(a.length===3)t=Math.sign(wn(a[2]));
if(e[2]!==e[4]&&e[1]!==e[3])th('#N/A');
const j=lk(v,A2(e),t);if(j<0)th('#N/A');return j+1},
CONCAT:a=>{let t='';
for(const x of a){const e=z(x);
for(const v of e?A2(e):[V(x)])t+=s(v)}
return t},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{ac(a,1,1);return s(V(a[0])).length},
DATE:a=>{ac(a,3,3);
const y=wn(a[0]),m=wn(a[1]),d=wn(a[2]);
if(y<1900||y>9999)th('#NUM!');
const v=Date.UTC(y,m-1,d)/864e5+25569;
if(v!==F(v)||v<61||v>2958465)th('#NUM!');return v},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function V(t){const e=t[0];
if(e==='l')return t[1];
if(e==='r')return g(t[1],t[2]);
if(e==='g'||e==='w')th(e==='g'?_:'#NAME?');
if(e==='n'){const v=V(t[2]);return t[1]==='+'?v:-n(v)||0}
if(e==='p')return n(V(t[1]))/100;
if(e==='f')return(U[t[1]]||(()=>th('#NAME?')))(t[2]);
const a=V(t[2]),c=V(t[3]),p=t[1];
if(p==='&')return s(a)+s(c);
if(p[0]==='='||p[0]==='<'||p[0]==='>'){if(Y(a))throw a;if(Y(c))throw c;
const d=o(a,c);return{'=':d===0,'<>':d!==0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[p]}
const x=n(a),y=n(c);
if(p==='/')return y===0?E('#DIV/0!'):f(x/y);
if(p==='^'){if(x===0&&y===0)th('#NUM!');if(x===0&&y<0)th('#DIV/0!');const r=x**y;if(r!==r)th('#NUM!');return f(r)}
return f({'+':x+y,'-':x-y,'*':x*y}[p])}
const fm=v=>Y(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':String(v);
return R.map(x=>x.f+'\t'+fm(g(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I)){const d=O+'/'+id;fs.mkdirSync(d,{recursive:true});
fs.writeFileSync(d+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
