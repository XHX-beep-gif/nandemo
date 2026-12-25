'use strict';
/* 第6版の姿：季節の仲間。足もとと頭の上に、その季節の飾りがつく */
const EVD={natsu:'firework',hallo:'candle',xmas:'star',newyr:'fan'};
const wpOf=b=>b=='b'?[.34,.66,-.05]:b=='a'?[.3,.75,-.18]:[.24,.95,-.24];
Object.values(EVM).flat().forEach((id,i)=>{const s=SP[id],k=i%3+1;MK[id]=(b,l,r)=>{const p=BD[s.b](b,l,r,s,k,i*3+1),[y,z,w,x=0]=p,q=new B;M[EVD[s.ev]](q,'#ffd84a','#ffffff');b.put(q,x,y+.06,z,k>2?.55:.34);b.o=0;if(k>1)ringN(8,(a,j)=>b.oct(Math.sin(a)*1.02,.95+Math.cos(a)*.98,-.44,.06,j%2?s.co[1]:'#ffffff',1.5,-a));b.o=1};WP[id]=wpOf(s.b);if('Gabf'.includes(s.b))FLY[id]=1});
