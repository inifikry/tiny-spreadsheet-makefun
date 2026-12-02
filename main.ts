import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output'
const E=x=>({e:x}),V=E('#VALUE!'),U=E('#NUM!'),G=E('#DIV/0!'),K=E('#N/A'),Y=E('#REF!'),Z=E('#NAME?'),J=v=>v?.e!==undefined,F=Math.floor,M=Math.min,X=Math.max
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)]
let m,u,g
function P(s){let t=[],i=0,R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
while(m=R.exec(s))t.push(m)
const o=v=>t[i]?.[5]===v
const B=(n,q)=>()=>{let a=n();while(t[i]&&q.includes(t[i][5]))a=[5,t[i++][5],a,n()];return a}
const pr=()=>{let x=t[i++]
if(x[1])return[0,+x[1]]
if(x[2])return[0,x[2].slice(1,-1).replaceAll('""','"')]
if(x[3]){let[p,q=p]=x[3].replace(/\$/g,'').split(':'),[c1,r1]=at(p),[c2,r2]=at(q);return p===q?[1,c1,r1]:[2,M(c1,c2),M(r1,r2),X(c1,c2),X(r1,r2)]}
if(x[4]){let w=x[4].toUpperCase(),a=[]
if(!o('('))return w==='TRUE'||w==='FALSE'?[0,w==='TRUE']:[3,w]
for(i++;!o(')');o(',')&&i++)a.push(cm());i++;return[4,w,a]}
let e=cm();i++;return e}
const un=()=>{let a=o('-')||o('+')?[6,t[i++][5],un()]:pr();for(;o('%');i++)a=[7,a];return a}
const cm=B(B(B(B(B(un,'^'),'*/'),'+-'),'&'),'=<> <= >=')
return cm()}
function W(t){
const A=new Map(),Fs=[]
for(let l of t.split('\n')){if(!l)continue;let[r,s]=l.split('\t'),[c,w]=at(r),x={c,r:w,f:r},y=s.slice(1)
if(s[0]==='='){x.a=P(y);Fs.push(x)}else x.v=s[0]==="'"?y:s==='TRUE'?true:s==='FALSE'?false:s&&+s==s?+s:s
A.set(w*32+c,x)}
const nm=n=>n[0]>0&&n[0]<3?[n]:n[0]===5?nm(n[2]).concat(nm(n[3])):n[0]===6?nm(n[2]):n[0]===7?nm(n[1]):n[0]===4?n[2].flatMap(nm):[]
const dc=g=>g[0]<2?[A.get(g[2]*32+g[1])].filter(x=>x&&x.a):Fs.filter(h=>h.c>=g[1]&&h.c<=g[3]&&h.r>=g[2]&&h.r<=g[4]);for(let f of Fs)f.d=nm(f.a).flatMap(dc)
const CI=new Set()
for(let f of Fs){let s=new Set(f.d),q=[...s];while(q.length){let w=q.pop();if(w===f){CI.add(f);break}for(let x of w.d)if(!s.has(x)){s.add(x);q.push(x)}}}
const fi=x=>isFinite(x)?x:U,
cv=(c,r)=>{let x=A.get(r*32+c);return x?!x.a?x.v:CI.has(x)?E('#CIRC!'):(x.v??=(ev(x.a)??0)):null},
NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const $n=v=>typeof v=='number',$s=v=>typeof v=='string',$b=v=>typeof v=='boolean',
tn=v=>$n(v)?v:v==null?0:J(v)?v:$b(v)?v?1:0:(m=NT.exec(v))===null?V:m[2]==='%'?+m[1]/100:+m[1],
tt=v=>$s(v)?v:v==null?'':J(v)?v:$b(v)?v?'TRUE':'FALSE':v===0?'0':''+(+v.toPrecision(15)),
tb=v=>$b(v)?v:J(v)?v:v==null?false:$n(v)?v!=0:(u=v.toUpperCase())==='TRUE'?true:u==='FALSE'?false:V,
rk=v=>$n(v)?0:$s(v)?1:2,
z=v=>$n(v)?0:$s(v)?'':false
const od=(a,b)=>{a??=z(b);b??=z(a);let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0},rc=n=>n[0]===2?n:n[0]===1?[2,n[1],n[2],n[1],n[2]]:null,cs=q=>{let o=[],r,c;for(r=q[2];r<=q[4];r++)for(c=q[1];c<=q[3];c++)o.push(cv(c,r));return o},ns=a=>{let o=[],v;for(let n of a){let q=rc(n);if(q)for(let x of cs(q)){if(J(x))return x;if($n(x))o.push(x)}else if(J(v=tn(ev(n))))return v;else o.push(v)}return o},lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||v===null||J(x)||J(v)||rk(x)!=rk(v))continue;let o=od(x,v);if(t===0){if(o===0)return k}else if(o*t<=0)f=k;else break}return f},wn=a=>{let v=tn(ev(a));return J(v)?v:Math.trunc(v)},ct=(a,l,h)=>a.length>=l&&a.length<=h,ex=(x,h)=>{let m=x.length?x[0]:0;for(let v of x)if(h?v>m:v<m)m=v;return m},N=(a,f)=>{let x=ns(a);return x.pop?f(x):x},sm=x=>x.reduce((s,v)=>s+v,0),C=(f,l,h)=>(a,...r)=>ct(a,l,h)?f(a,...r):V
const FN={SUM:a=>N(a,x=>fi(sm(x))),AVERAGE:a=>N(a,x=>x.length?fi(sm(x)/x.length):G),MIN:a=>N(a,x=>ex(x,0)),MAX:a=>N(a,x=>ex(x,1)),COUNT:a=>{let n=0;for(let x of a){let q=rc(x);if(q){for(let v of cs(q))if($n(v))n++}else{let v=ev(x);if($n(v)||$b(v)||$s(v)&&!J(tn(v)))n++}}return n},IF:C(a=>{let c=tb(ev(a[0]));return J(c)?c:c?ev(a[1]):a.length===3?ev(a[2]):false},2,3),VLOOKUP:C(a=>{let v=ev(a[0]);if(J(v))return v;if(v===null)return K;let q=rc(a[1]);if(!q)return V;let c=wn(a[2]);if(J(c))return c;let p=a.length===4?tb(ev(a[3])):true;if(J(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return Y;let k=lk(v,cs([2,q[1],q[2],q[1],q[4]]),p?1:0);return k<0?K:cv(q[1]+c-1,q[2]+k)},3,4),INDEX:C(a=>{let q=rc(a[0]);if(!q)return V;let r=wn(a[1]);if(J(r))return r;let c=1;if(a.length===3){c=wn(a[2]);if(J(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1||r>q[4]-q[2]+1||c>q[3]-q[1]+1)return r<1||c<1?V:Y;return cv(q[1]+c-1,q[2]+r-1)},2,3),MATCH:C(a=>{let v=ev(a[0]);if(J(v))return v;if(v===null)return K;let q=rc(a[1]);if(!q)return V;let t=1;if(a.length===3){t=wn(a[2]);if(J(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return K;let k=lk(v,cs(q),t);return k<0?K:k+1},2,3),CONCAT:a=>{let s='',t;for(let x of a){let q=rc(x);for(let v of q?cs(q):[ev(x)])if(J(t=tt(v)))return t;else s+=t}return s},LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:C(a=>{let t=tt(ev(a[0]));return J(t)?t:t.length},1,1),DATE:C(a=>{let p=a.map(wn);for(let v of p)if(J(v))return v;let[y,m,d]=p;if(y<1900||y>9999)return U;let s=Date.UTC(y,m-1,1)/864e5+(d-1)+25569;return s<61||s>2958465?U:s},3,3),YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)}
function sd(a,l){if(!ct(a,1,2))return V;let t=tt(ev(a[0]));if(J(t))return t;let n=a.length===2?wn(a[1]):1;if(J(n=n<0?V:n))return n;return l?t.slice(0,n):n===0?'':t.slice(-n)}
const pt=C((a,k)=>{let n=tn(ev(a[0]));if(J(n))return n;n=F(n);return n<61||n>2958465?U:[(g=new Date((n-25569)*864e5)).getUTCFullYear(),g.getUTCMonth()+1,g.getUTCDate()][k]},1,1)
function ev(n){let k=n[0]
if(k===0)return n[1]
if(k===1)return cv(n[1],n[2])
if(k===2)return V
if(k===3)return Z
if(k===6){let v=ev(n[2]);if(n[1]==='+')return v;let x=tn(v);return J(x)?x:x===0?0:-x}
if(k===7){let x=tn(ev(n[1]));return J(x)?x:x/100}
if(k===4){let f=FN[n[1]];return f===undefined?Z:f(n[2])}
return bn(n[1],ev(n[2]),ev(n[3]))}
function bn(o,a,b){
if(o==='&'){let s=tt(a),t=tt(b);return J(s)?s:J(t)?t:s+t}
if(o>'/'&&o<'^'){if(J(a))return a;if(J(b))return b;let d=od(a,b);return{'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}
let x=tn(a);if(J(x))return x;let y=tn(b);if(J(y))return y
if(o==='/')return y===0?G:fi(x/y)
if(o=='^'){if(x==0)return y==0?U:y<0?G:0;let p=x**y;return p!=p?U:fi(p)}
return fi(o==='+'?x+y:o==='-'?x-y:x*y)}
const fv=v=>J(v)?v.e:$b(v)?(v?'TRUE':'FALSE'):$s(v)?JSON.stringify(v):''+v
return Fs.map(x=>x.f+'\t'+fv(cv(x.c,x.r))+'\n').join('')}
for(let id of b(I)){let q='/'+id,p=O+q;a(p,{recursive:true});d(p+'/values.txt',W(c(I+q+'/workbook.txt')+''))}
