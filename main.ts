F=require('fs');X=e=>{throw e};T=v=>/^#/.test(v)?X(v):v;K=[];TRUE=!0;FALSE=!1
S=v=>(v=T(v)??'').big?v:v.toFixed?''+ +v.toPrecision(15):v?'TRUE':'FALSE'
Q=(a,o,b)=>o?([a,b]=[a,b].map(v=>v?.big?v.toLowerCase():b.big?'':v??0),o.includes(a<b?'<':a>b?'>':'=')):a
B=c=>c&&c!='FALSE'
W=f=>(...a)=>f(a.flatMap(x=>x.map?x.flat().filter(v=>T(v)?.toFixed):+x))
A=a=>eval(a.join('+'))
SUM=W(A);AVERAGE=W(a=>A(a)/a.length);MIN=W(a=>Math.min(...a));MAX=W(a=>Math.max(...a))
COUNT=(...a)=>a.flat(2).filter(v=>a[1]?!isNaN(v):v?.toFixed).length
VLOOKUP=(v,q,c,b=1)=>INDEX(q,MATCH(v,q.map(r=>r[0]),b),c)
INDEX=(q,r,c)=>q[r-1]?.[c-1|0]??X(r?'#REF!':'#VALUE!')
MATCH=(v,q,t=1)=>q.flat()[t?'findLastIndex':'findIndex'](x=>t?x<=v:x==v)+1||X('#N/A')
CONCAT=(...a)=>a.flat(2).map(S).join('')
LEFT=(x,n)=>S(x).slice(0,n);RIGHT=(x,n=1)=>S(x).slice(-n);LEN=x=>S(x).length
DATE=(y,m,d)=>y<1900?X('#NUM!'):Date.UTC(y,m-1,d)/864e5+25569;[YEAR,MONTH,DAY]=[0,1,2].map(k=>x=>+new Date((x-25569)*864e5).toJSON().split(/\D/)[k])
g=([k])=>/:/.test(k)?G(k):T(R(k))
R=(k,f=V[k],v=f)=>{f==R&&X('#CIRC!');if(f?.call){V[k]=R;try{v=f()??0;v.toFixed&&v-v!=0&&(v=/\*\*/.test(f)?'#NUM!':'#DIV/0!')}catch(e){v=e.big?e:'#NAME?'}V[k]=v}return v}
G=(x,[,a,r,b,s]=x.match(/(.)(\d+):(.)(\d+)/),q=[])=>{for(;r<=+s;r++)q.push([...'ABCDEFGHIJKLMNOP'].filter(j=>j>=a&j<=b).map(j=>R(j+r)));return q}
J=c=>eval('_=>Q('+c.replace(/\$|--|TRUE&|"([^"]*)"(?=[*+])/g,(m,s)=>s?isNaN(s=s.replace(/%$/,'e-2'))?"X('#VALUE!')":+s:m>'T'?'"TRUE"&':m>'$'?'- -':'').replace(/[A-Z]\d[\w:]*|\w*\(|[<>][=>]?|[=&,)^%]/g,m=>/\d/.test(m)?'g`'+m+'`':m=='IF('?(K.unshift(2),'(B(Q('):m.at(-1)=='('?K.unshift(0)&&m:m==','?K[0]?--K[0]?'))?':':':m:m==')'?(K.shift(),m):{'^':'**','%':'/100','&':"+''+"}[m]||`,'${m}',`)+')')
for(d of F.readdirSync(I='/input/')){V={};z=[]
for([,k,e,c]of(F.readFileSync(I+d+'/workbook.txt')+'').matchAll(/(.+)\t([=']?)(.*)/g))V[k]=e>"'"?z.push(k)&&(c=='0^0'?'#NUM!':J(c)):e?c:global[c]??(isNaN(c)?c:+c)
F.mkdirSync(o='/output/'+d);F.writeFileSync(o+'/values.txt',z.map(k=>`${k}\t${(v=R(k)).big?v[0]=='#'?v:'"'+v+'"':v.toFixed?v||0:S(v)}`).join('\n'))}
