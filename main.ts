F=require('fs');I='/input/';X=e=>{throw e};T=v=>typeof v;Z=v=>T(v)=='string'&&v[0]=='#';H=v=>isFinite(v)?v:X('#NUM!')
N=(v,m)=>T(v)=='number'?v:v==null?0:T(v)=='boolean'?+v:(m=/^\s*([+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v))?m[5]?m[1]/100:+m[1]:X('#VALUE!')
S=v=>T(v)=='string'?v:v==null?'':T(v)=='boolean'?v?'TRUE':'FALSE':v?''+ +v.toPrecision(15):'0'
B=(v,u)=>T(v)=='boolean'?v:v==null?!1:T(v)=='number'?v!=0:(u=v.toUpperCase())=='TRUE'||(u=='FALSE'?!1:X('#VALUE!'))
K=v=>T(v)=='number'?0:T(v)=='string'?1:2
Q=(a,b)=>(a==null&&(a=b==null?0:K(b)?K(b)<2&&'':0),b==null&&(b=K(a)?K(a)<2&&'':0),K(a)-K(b)||(K(a)==1&&(a=a.toLowerCase(),b=b.toLowerCase()),a<b?-1:a>b?1:0))
W=v=>Math.trunc(N(v))
P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5}
G=(m,a,b,c,r,q=[],w,x,y)=>{[a,b=a]=m.replace(/\$/g,'').split(':');c=[a,b].map(x=>x.charCodeAt(0)).sort((x,y)=>x-y);r=[a,b].map(x=>+x.slice(1)).sort((x,y)=>x-y);for(y=r[0];y<=r[1];y++)for(q.push(w=[]),x=c[0];x<=c[1];x++)w.push(String.fromCharCode(x)+y);return q}
for(d of F.readdirSync(I)){C={};V={};z=[]
for(l of F.readFileSync(I+d+'/workbook.txt','utf8').split('\n'))if(l){[k,c]=l.split('\t');C[k]=c;c[0]=='='&&z.push(k)}
J=k=>C[k]?.[0]=='='
D=k=>(C[k].match(/\$?[A-Z]\$?\d+(:\$?[A-Z]\$?\d+)?/g)||[]).flatMap(m=>G(m).flat().filter(J))
Y=(k,s=new Set,t=D(k),x)=>{while(t.length)if((x=t.pop())==k)return 1;else s.has(x)||(s.add(x),t.push(...D(x)))}
E=(k,c=C[k],v)=>{if(k in V)return V[k];if(c==null)return null;if(c[0]!='=')return V[k]=c[0]=="'"?c.slice(1):c=='TRUE'||c!='FALSE'&&(/^-?\d+(\.\d+)?$/.test(c)?+c:c)
if(Y(k))return V[k]='#CIRC!';try{v=U(c.slice(1))()}catch(e){v=e}return V[k]=v??0}
R=(k,v=E(k))=>Z(v)?X(v):v
M=a=>a.flatMap(f=>f.r?f.r.flat().map(x=>R(x)).filter(v=>T(v)=='number'):[N(f())])
A=a=>a.reduce((s,x)=>s+x,0)
L=(v,l,t,f=-1,k,x,o)=>{for(k in l){x=l[k];if(x==null||Z(x)||K(x)-K(v))continue;o=Q(x,v);if(!t){if(!o)return+k}else if(t>0?o<=0:o>=0)f=+k;else break}return f}
n=(a,l,h)=>a.length<l|a.length>h&&X('#VALUE!')
p=(a,k,g)=>(n(a,1,1),g=Math.floor(N(a[0]())),g<61|g>2958465&&X('#NUM!'),g=new Date((g-25569)*864e5),[g.getUTCFullYear(),g.getUTCMonth()+1,g.getUTCDate()][k])
e=(a,l,t,g)=>(n(a,1,2),t=S(a[0]()),g=a[1]?W(a[1]()):1,g<0&&X('#VALUE!'),l?t.slice(0,g):g?t.slice(-g):'')
FN={SUM:a=>H(A(M(a))),AVERAGE:(a,g=M(a))=>g.length?H(A(g)/g.length):X('#DIV/0!'),MIN:(a,g=M(a))=>g.length?Math.min(...g):0,MAX:(a,g=M(a))=>g.length?Math.max(...g):0,
COUNT:a=>a.reduce((s,f)=>s+(f.r?f.r.flat().filter(x=>T(E(x))=='number').length:((v)=>{try{v=f();return T(v)=='number'||T(v)=='boolean'||T(v)=='string'&&(N(v),1)}catch{return 0}})()),0),
IF:a=>(n(a,2,3),B(a[0]())?a[1]():a[2]?a[2]():!1),
VLOOKUP:(a,v,q,c,b,k)=>{n(a,3,4);v=a[0]();v==null&&X('#N/A');q=a[1].r||X('#VALUE!');c=W(a[2]());b=a[3]?B(a[3]()):1;c<1&&X('#VALUE!');c>q[0].length&&X('#REF!');k=L(v,q.map(r=>E(r[0])),b?1:0);return k<0?X('#N/A'):R(q[k][c-1])},
INDEX:(a,q,r,c)=>{n(a,2,3);q=a[0].r||X('#VALUE!');r=W(a[1]());c=1;a[2]?c=W(a[2]()):q.length==1&&q[0].length>1&&(c=r,r=1);(r<1|c<1)&&X('#VALUE!');(r>q.length|c>q[0].length)&&X('#REF!');return R(q[r-1][c-1])},
MATCH:(a,v,q,t,k)=>{n(a,2,3);v=a[0]();v==null&&X('#N/A');q=a[1].r||X('#VALUE!');t=a[2]?Math.sign(W(a[2]())):1;q.length>1&&q[0].length>1&&X('#N/A');k=L(v,q.flat().map(x=>E(x)),t);return k<0?X('#N/A'):k+1},
CONCAT:a=>a.map(f=>(f.r?f.r.flat().map(x=>R(x)):[f()]).map(S).join('')).join(''),
LEFT:a=>e(a,1),RIGHT:a=>e(a,0),LEN:a=>(n(a,1,1),S(a[0]()).length),
DATE:(a,y,m,g,s)=>{n(a,3,3);y=W(a[0]());m=W(a[1]());g=W(a[2]());(y<1900|y>9999)&&X('#NUM!');s=Date.UTC(y,m-1,g)/864e5+25569;return s<61|s>2958465?X('#NUM!'):s},
YEAR:a=>p(a,0),MONTH:a=>p(a,1),DAY:a=>p(a,2)}
O=(o,a,b)=>o=='&'?(_,x=S(a()))=>x+S(b()):P[o]<2?(_,r=Q(a(),b()))=>o=='='?!r:o=='<>'?!!r:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0:(_,x=N(a()),y=N(b()),h)=>o=='+'?H(x+y):o=='-'?H(x-y):o=='*'?H(x*y):o=='/'?y?H(x/y):X('#DIV/0!'):x||y?!x&&y<0?X('#DIV/0!'):isNaN(h=x**y)?X('#NUM!'):H(h):X('#NUM!')
U=s=>{t=s.match(/"[^"]*"|[\w.$:]+\(?|<>|<=|>=|\S/g);i=0;return Ex(1)}
Ex=l=>{let a=Un(),o;while((o=t[i])&&P[o]>=l)i++,a=O(o,a,Ex(P[o]+1));return a}
Un=()=>{let x=t[i++],a,u,q,g;if(x=='-')u=Un(),a=_=>-N(u())||0;else if(x=='+')a=Un();else if(x=='(')a=Ex(1),i++;else if(x[0]=='"')g=x.slice(1,-1),a=_=>g
else if(/^[\d.]/.test(x))a=_=>+x;else if(x.at(-1)=='('){q=[];if(t[i]!=')')for(q.push(Ex(1));t[i]==',';i++,q.push(Ex(1)));i++;g=FN[x.slice(0,-1).toUpperCase()];a=g?_=>g(q):_=>X('#NAME?')}
else if(/^(TRUE|FALSE)$/i.test(x))g=/^t/i.test(x),a=_=>g;else if(/^\$?[A-Z]\$?\d+(:\$?[A-Z]\$?\d+)?$/.test(x))q=G(x),a=q.length*q[0].length>1?_=>X('#VALUE!'):_=>R(q[0][0]),a.r=q;else a=_=>X('#NAME?')
while(t[i]=='%')i++,a=(u=>_=>N(u())/100)(a);return a}
F.mkdirSync('/output/'+d,{recursive:!0});F.writeFileSync('/output/'+d+'/values.txt',z.map(k=>(v=E(k),k+'\t'+(T(v)=='string'?v[0]=='#'?v:JSON.stringify(v):T(v)=='boolean'?v?'TRUE':'FALSE':''+(v||0))+'\n')).join(''))}
