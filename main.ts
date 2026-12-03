F=require('fs');X=e=>{throw e};T=v=>/^#/.test(v)?X(v):v
N=v=>v.big?(v=+v.replace(/%$/,'e-2'))==v?v:X('#VALUE!'):+v
S=v=>(v??='').big?v:v.toFixed?''+ +v.toPrecision(15):(v+'').toUpperCase()
Q=(a,b)=>(a??=0,b??=0,a.big?b.big?(a=a.toLowerCase(),b=b.toLowerCase()):a=1/0:b.big&&(b=1/0),(a>b)-(a<b))
O=(o,a,b,r)=>s?0:o=='&'?S(a)+S(b):o>';'&o<'^'?o.includes('<=>'[Q(a,b)+1]):isFinite(r=o=='^'?(a=N(a))||(b=N(b))?a**b:NaN:eval(N(a)+o+`(${N(b)})`))?r:X(o=='/'?'#DIV/0!':'#NUM!')
M=a=>a.flatMap(x=>x.map?x.flat().filter(v=>T(v)?.toFixed):N(x))
A=a=>eval(a.join('+'))
L=(v,l,t)=>t?l.filter(x=>x<=v).length-1:l.findIndex(x=>x==v)
Y=(x,k)=>+new Date((x-25569)*864e5).toISOString().split(/\D/)[k]
P={SUM:(...a)=>A(M(a)),AVERAGE:(...a)=>A(a=M(a))/a.length,MIN:(...a)=>Math.min(...M(a)),MAX:(...a)=>Math.max(...M(a)),
COUNT:(...a)=>a.flatMap(x=>x.map?x.flat().filter(v=>v?.toFixed):isNaN(x)?[]:1).length,
VLOOKUP:(v,q,c,b=1,k=q[L(v,q.map(r=>r[0]),b)])=>T(k?.[c-1]??X(k?'#REF!':'#N/A')),
INDEX:(q,r,c=1)=>T(q[r-1]?.[c-1]??X(r?'#REF!':'#VALUE!')),
MATCH:(v,q,t=1)=>L(v,q.flat(),t)+1||X('#N/A'),
CONCAT:(...a)=>a.flat(2).map(v=>S(T(v))).join(''),
LEFT:(x,n=1)=>S(x).slice(0,n),RIGHT:(x,n=1)=>S(x).slice(-n),LEN:x=>S(x).length,
DATE:(y,m,d)=>y<1900?X('#NUM!'):Date.UTC(y,m-1,d)/864e5+25569,
YEAR:x=>Y(x,0),MONTH:x=>Y(x,1),DAY:x=>Y(x,2)}
E=(l,a=U(),p,o)=>{for(;(p='=<> &   +-  */  ^'.indexOf(t[i]?.[0])>>2)>=l;)o=t[i++],a=O(o,a,E(p+1));return a}
Z=(k,v)=>(s+=k,v=E(0),s-=k,i++,v)
U=(x=t[i++],a,c,q=[])=>{if(x=='-')a=-N(U())||0;else if(x=='(')a=Z(0);else if(x<'#')a=x.slice(1,-1);else if(x<':')a=+x;else if(x=='IF(')c=Z(0),c=s||c&&c!='FALSE',a=[Z(!c),Z(!!c)][+!c];else if(x.at(-1)=='('){for(;t[i-1]!=')';)q.push(Z(0));a=s?0:(P[x.slice(0,-1)]||X('#NAME?'))(...q)}else a=x=='TRUE'||x!='FALSE'&&(s?0:x.includes(':')?G(x):R(x));return t[i]=='%'?(i++,N(a)/100):a}
g=(k,u=[t,i,s],v)=>{if(k in V){if(V[k]==g)X('#CIRC!');return V[k]}if(C[k]){V[k]=g;t=C[k];i=s=0;try{v=E(0)??0}catch(e){v=e}[t,i,s]=u;return V[k]=v}}
R=k=>T(g(k))
G=(x,[a,b]=x.split(':'),q=[],r=a.slice(1)-1,c,j)=>{for(;r++<b.slice(1);)for(q.push(c=[]),j=a.charCodeAt();j<=b.charCodeAt();)c.push(g(String.fromCharCode(j++)+r));return q}
for(d of F.readdirSync(I='/input/')){V={};C={};z=[];t=i=s=0
for(l of F.readFileSync(I+d+'/workbook.txt','utf8').split('\n'))[k,c]=l.split('\t'),c&&(c[0]=='='?C[k]=z.push(k)&&c.slice(1).replace(/\$/g,'').match(/"[^"]*"|[\w.:]+\(?|[<>][=>]?|\S/g):V[k]=c[0]=="'"?c.slice(1):c=='TRUE'||c!='FALSE'&&(isNaN(c)?c:+c))
F.mkdirSync(o='/output/'+d);F.writeFileSync(o+'/values.txt',z.map(k=>k+'\t'+((v=g(k)).big?v[0]=='#'?v:'"'+v+'"':v.toFixed?v||0:S(v))+'\n').join(''))}
