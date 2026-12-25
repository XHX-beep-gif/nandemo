'use strict';
/* 第7版の姿：カジノ限定。金のふちどりと、足もとのチップ */
CSM.forEach((id,i)=>{const s=SP[id];MK[id]=(b,l,r)=>{const p=BD[s.b](b,l,r,s,s.k,i*3+2),[y,z,w,x=0]=p;b.o=0;ringN(10,(a,j)=>b.cyl(Math.sin(a)*1.02,.05,Math.cos(a)*.86,.12,.12,.05,j%2?'#ffd84a':'#e8303a'));b.o=1;if(s.z>1){const q=new B;M.crown(q,'#ffd84a','#e8303a');b.put(q,x,y+.05,z,.45)}};WP[id]=wpOf(s.b);if('Gabf'.includes(s.b))FLY[id]=1});
