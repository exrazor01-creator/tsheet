import{readdirSync as a,readFileSync as b,writeFileSync as c,mkdirSync as d}from'fs';
const E={};['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].forEach((k,i)=>E['DVRNAUC'[i]]={e:k});
const I=v=>v&&v.e;
const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const G=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const C=s=>({c:s.charCodeAt()-64,r:+s.slice(1)});
const F2=[v=>+v,v=>v.slice(1,-1).replaceAll('""','"'),v=>v.replaceAll('$',''),v=>v.toUpperCase(),v=>v];
function T(s){const o=[];let i=0;while(i<s.length){R.lastIndex=i;const m=R.exec(s);if(!m)break;i=R.lastIndex;let j=1;while(m[j]===undefined)j++;o.push({t:j-1,v:F2[j-1](m[j])})}return o}
function P(s){const t=T(s);let i=0;const O=v=>t[i]&&t[i].t===4&&t[i].v===v;
const X=p=>{let a=U();for(;;){const q=t[i];if(!q||q.t!==4)break;const z='111233445'['=<>&+-*/^'.indexOf(q.v[0])]||0;if(z<p)break;i++;a={k:0,o:q.v,a,b:X(+z+1)}}return a};
function U(){let a=O('-')||O('+')?{k:6,o:t[i++].v,a:U()}:Q();while(O('%'))a={k:7,a},i++;return a}
function Q(){const m=t[i++];if(!m)throw 0;if(m.t<2)return{k:1,v:m.v};
if(m.t===2){const w=m.v.split(':'),A=C(w[0]);if(w.length<2)return{k:2,...A};const B=C(w[1]);return{k:3,c1:Math.min(A.c,B.c),r1:Math.min(A.r,B.r),c2:Math.max(A.c,B.c),r2:Math.max(A.r,B.r)}}
if(m.t===3){if(O('(')){i++;const a=[];for(;!O(')');i++){a.push(X(1));if(!O(','))break}i++;return{k:4,n:m.v,a}}if(m.v==='TRUE'||m.v==='FALSE')return{k:1,v:m.v==='TRUE'};return{k:5,v:m.v}}
if(m.v==='('){const x=X(1);if(!O(')'))throw 0;i++;return x}throw 0}
const r=X(1);if(t[i])throw 0;return r}
function N(n,s,q){if(n.k===2)s.push(n);else if(n.k===3)q.push(n);else for(const x of n.k===0?[n.a,n.b]:n.k===4?n.a:n.a?[n.a]:[])N(x,s,q)}
const O=c=>c[0]==="'"?c.slice(1):c==='TRUE'?true:c==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c;
const Z=v=>I(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v||0);
function S(x){const A=new Map();for(const l of x.split('\n')){if(!l)continue;const[t,y]=l.split('\t'),c=t.charCodeAt()-64,r=+t.slice(1),f=y[0]==='=';A.set(r*32+c,{d:t,c,r,f,a:f&&P(y.slice(1)),v:f?undefined:O(y)})}
const s=[...A.values()].filter(v=>v.f);
for(const v of s){const g=[],q=[];N(v.a,g,q);const o=[];for(const y of g){const u=A.get(y.r*32+y.c);if(u&&u.f)o.push(u)}for(const h of q)for(const u of s)if(u.c>=h.c1&&u.c<=h.c2&&u.r>=h.r1&&u.r<=h.r2)o.push(u);v.g=o}
const ci=new Set();
for(const v of s){const seen=new Set([v]),st=[...v.g];for(let w;w=st.pop();){if(w===v){ci.add(v);break}if(!seen.has(w)){seen.add(w);st.push(...w.g)}}}
const fn=x=>isFinite(x)?x:E.U;
const cv=(c,r)=>{const v=A.get(r*32+c);if(!v)return null;if(!v.f)return v.v;if(ci.has(v))return E.C;return v.v===undefined?v.v=ev(v.a)??0:v.v};
const n=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(I(v))throw v;if(typeof v=='boolean')return v?1:0;const m=G.exec(v);if(!m)throw E.V;return m[2]?+m[1]/100:+m[1]};
const u=v=>{if(typeof v=='string')return v;if(v===null)return'';if(I(v))throw v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return ''+ +v.toPrecision(15)};
const j=v=>{if(I(v))throw v;if(typeof v=='boolean')return v;if(v===null)return false;if(typeof v=='number')return v!==0;const w={TRUE:true,FALSE:false}[v.toUpperCase()];if(w===undefined)throw E.V;return w};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=(a,b)=>{a=a??(typeof b=='number'?0:typeof b=='string'?'':false);b=b??(typeof a=='number'?0:typeof a=='string'?'':false);const p=rk(a),q=rk(b);if(p!==q)return p-q;if(p===1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
const q=v=>v.k===3?v:v.k===2?{c1:v.c,r1:v.r,c2:v.c,r2:v.r}:null;
const e=(v,x)=>{const o=[];for(let r=v.r1;r<=v.r2;r++)for(let c=v.c1;c<=(x||v.c2);c++)o.push(cv(c,r));return o};
const M=a=>{const o=[];for(const v of a){const h=q(v);for(const y of h?e(h):[ev(v)]){const x=h?y:n(y);if(I(x))throw x;if(typeof x=='number')o.push(x)}}return o};
const Y=(v,l,t)=>{let f=-1;const r=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x===null||I(x)||rk(x)!==r)continue;const o=z(x,v);if(t===0){if(o===0)return k}else if((t===1?o:-o)<=0)f=k;else break}return f};
const wn=v=>Math.trunc(v);
const W=f=>a=>f(M(a));
const H=(a,l,h,f)=>a.length<l||a.length>h?E.V:f(a);
const L2=a=>{const v=ev(a[0]);if(I(v))throw v;if(v===null)throw E.A;return v};
function sd(a,l){if(a.length<1||a.length>2)throw E.V;const t=u(ev(a[0]));const p=a[1]?wn(n(ev(a[1]))):1;if(p<0)throw E.V;return l?t.slice(0,p):p?t.slice(-p):''}
function pt(a,k){if(a.length!==1)throw E.V;let p=Math.trunc(n(ev(a[0])));if(p<61||p>2958465)throw E.U;const s=new Date((p-25569)*864e5).toISOString();return +s.slice([0,5,8][k],[4,7,10][k])}
const F={
SUM:W(x=>fn(x.reduce((s,v)=>s+v,0))),
AVERAGE:W(x=>x.length?fn(x.reduce((s,v)=>s+v,0)/x.length):E.D),
MIN:W(x=>x.length?Math.min(...x):0),
MAX:W(x=>x.length?Math.max(...x):0),
COUNT:a=>{let p=0;for(const g of a){const h=q(g);if(h){for(const v of e(h))typeof v=='number'&&p++;continue}const v=ev(g);if(typeof v=='string'?G.test(v):typeof v!='object')p++}return p},
IF:a=>H(a,2,3,a=>{const c=j(ev(a[0]));return c?ev(a[1]):a[2]?ev(a[2]):false}),
VLOOKUP:a=>H(a,3,4,a=>{const v=L2(a);const h=q(a[1]);if(!h)throw E.V;const c=wn(n(ev(a[2])));const p=a[3]?j(ev(a[3])):true;if(c<1)throw E.V;if(c>h.c2-h.c1+1)throw E.R;const k=Y(v,e(h,h.c1),p?1:0);if(k<0)throw E.A;return cv(h.c1+c-1,h.r1+k)}),
INDEX:a=>H(a,2,3,a=>{const h=q(a[0]);if(!h)throw E.V;let r=wn(n(ev(a[1]))),c=a[2]?wn(n(ev(a[2]))):1;if(!a[2]&&h.r1===h.r2&&h.c2>h.c1)c=r,r=1;if(r<1||c<1)throw E.V;if(r>h.r2-h.r1+1||c>h.c2-h.c1+1)throw E.R;return cv(h.c1+c-1,h.r1+r-1)}),
MATCH:a=>H(a,2,3,a=>{const v=L2(a);const h=q(a[1]);if(!h)throw E.V;let t=1;if(a[2])t=Math.sign(wn(n(ev(a[2]))));if(h.r1!==h.r2&&h.c1!==h.c2)throw E.A;const k=Y(v,e(h),t);if(k<0)throw E.A;return k+1}),
CONCAT:a=>{let s='';for(const g of a){const h=q(g);for(const v of h?e(h):[ev(g)])s+=u(v)}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>H(a,1,1,a=>u(ev(a[0])).length),
DATE:a=>H(a,3,3,a=>{const[y,m,d]=a.map(g=>wn(n(ev(g))));if(y<1900||y>9999)throw E.U;const s=Date.UTC(y,m-1,d)/864e5+25569;if(s<61||s>2958465)throw E.U;return s}),
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(nd){try{switch(nd.k){
case 1:return nd.v;
case 2:return cv(nd.c,nd.r);
case 3:return E.V;
case 5:return E.N;
case 6:{const v=ev(nd.a);if(nd.o==='+')return v;const x=n(v);return x===0?0:-x}
case 7:return n(ev(nd.a))/100;
case 4:return Object.hasOwn(F,nd.n)?F[nd.n](nd.a):E.N;
default:return bn(nd.o,ev(nd.a),ev(nd.b))}}catch(e){return e}}
function bn(o,a,b){if(o==='&')return u(a)+u(b);
if('<=>'.includes(o[0])){if(I(a))return a;if(I(b))return b;const p=z(a,b);return p<0?o[0]==='<':p>0?o[0]==='>'||o==='<>':o[0]==='='||o[1]==='='}
const x=n(a),y=n(b);
if(o==='^'){if(x===0&&y===0)return E.U;if(x===0&&y<0)return E.D;const p=x**y;return p!==p?E.U:fn(p)}
return o==='/'?y===0?E.D:fn(x/y):fn(o==='+'?x+y:o==='-'?x-y:x*y)}
return s.map(v=>v.d+'\t'+Z(cv(v.c,v.r))+'\n').join('')}
const I2=process.env.MAKEFUN_INPUT_DIR||'/input',O2=process.env.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of a(I2).sort())d(O2+'/'+id,{recursive:true}),c(O2+'/'+id+'/values.txt',S(b(I2+'/'+id+'/workbook.txt','utf8')));
