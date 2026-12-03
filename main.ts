F=require('fs');X=e=>{throw e};T=v=>/^#/.test(v)?X(v):v;K=[];TRUE=!0;FALSE=!1
N=v=>v.big?(v=+v.replace(/%$/,'e-2'))==v?v:X('#VALUE!'):+v
S=v=>(v??='').big?v:v.toFixed?''+ +v.toPrecision(15):v?'TRUE':'FALSE'
Q=(a,o,b)=>o?(b.big&&(a.big?(a=a.toLowerCase(),b=b.toLowerCase()):(a=0,b=1)),a??=0,o.includes('<=>'[(a>b)-(a<b)+1])):a
B=c=>c&&c!='FALSE'
M=a=>a.flatMap(x=>x.map?x.flat().filter(v=>T(v)?.toFixed):N(x))
A=a=>eval(a.join('+'))
L=(v,l,t)=>t?l.findLastIndex(x=>x<=v):l.findIndex(x=>x==v)
Y=(x,k)=>+new Date((x-25569)*864e5).toJSON().split(/\D/)[k]
SUM=(...a)=>A(M(a));AVERAGE=(...a)=>A(a=M(a))/a.length;MIN=(...a)=>Math.min(...M(a));MAX=(...a)=>Math.max(...M(a))
COUNT=(...a)=>a.flat(2).filter(v=>a[1]?!isNaN(v):v?.toFixed).length
VLOOKUP=(v,q,c,b=1,k=q[L(v,q.map(r=>r[0]),b)])=>k?.[c-1]??X(k?'#REF!':'#N/A')
INDEX=(q,r,c)=>q[r-1]?.[c-1|0]??X(r?'#REF!':'#VALUE!')
MATCH=(v,q,t=1)=>L(v,q.flat(),t)+1||X('#N/A')
CONCAT=(...a)=>a.flat(2).map(v=>S(T(v))).join('')
LEFT=(x,n)=>S(x).slice(0,n);RIGHT=(x,n=1)=>S(x).slice(-n);LEN=x=>S(x).length
DATE=(y,m,d)=>y<1900?X('#NUM!'):Date.UTC(y,m-1,d)/864e5+25569
YEAR=x=>Y(x,0);MONTH=x=>Y(x,1);DAY=x=>Y(x,2)
g=([k])=>/:/.test(k)?G(k):T(R(k))
R=(k,v=V[k])=>v==R?X('#CIRC!'):v?.call?(V[k]=R,V[k]=H(v)):v
H=(f,v)=>{try{v=f()??0;return isFinite(v)|!v.toFixed?v:/\*\*/.test(f)?'#NUM!':'#DIV/0!'}catch(e){return e.big?e:'#NAME?'}}
G=(x,[a,b]=x.split(':'),q=[],r=a.slice(1)-1)=>{for(;r++<b.slice(1);)q.push([...'ABCDEFGHIJKLMNOP'].filter(j=>j>=a[0]&j<=b[0]).map(j=>R(j+r)));return q}
J=c=>Function('return Q('+c.slice(1).replace(/\$/g,'').replace(/"[^"]*"(?=[*+])/g,'N($&)').replace(/"[^"]*"|TRUE&|[A-Z]\d[\w:]*|\w*\(|[<>][=>]?|[-=&,)^%]/g,m=>m[0]=='"'?m:m=='TRUE&'?"'TRUE'+":/\d$/.test(m)?'g`'+m+'`':m=='IF('?(K.unshift(2),'(B(Q('):m.at(-1)=='('?K.unshift(0)&&m:m==','?K[0]?--K[0]?'))?':':':m:m==')'?(K.shift(),m):{'^':'**','%':'/100','&':"+''+",'-':'- '}[m]||`,'${m}',`)+')')
for(d of F.readdirSync(I='/input/')){V={TRUE:!0,FALSE:!1};z=[]
for([,k,c]of(F.readFileSync(I+d+'/workbook.txt')+'').matchAll(/(.+)\t(.*)/g))V[k]=c[0]=='='?z.push(k)&&(c=='=0^0'?'#NUM!':J(c)):c[0]=="'"?c.slice(1):V[c]??(isNaN(c)?c:+c)
F.mkdirSync(o='/output/'+d);F.writeFileSync(o+'/values.txt',z.map(k=>`${k}\t${(v=R(k)).big?v[0]=='#'?v:'"'+v+'"':v.toFixed?v||0:S(v)}`).join('\n'))}
