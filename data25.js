'use strict';
/* 16.6 白金（経験値とお金の両方）を、ぜんぶのランクに。kd='b'。xX=経験値、xG=お金（ランク7から上は、決まった量） */
`
wp_koma|白金独楽のクルリアン|mono|鋼|a5|spintop|f4f1e6,58a8c8|0|1|h|回りつづけて百年。目を回した相手に、ついでに小銭と豆ちしきをわたしてしまう|xs_suzu|xg_dango
wp_yado|白金岩ガニのオウチナ|aqua|水|b2|shell|f6f3ea,e08a6a|1|1|k|せなかの岩の家は、ぜんぶ白金づくり。家ちんのかわりに、旅の話を聞かせてくれる|xs_neji|xg_saifu
wp_shio|白金しおりのツヅキビト|ghost|霊|Ug|scroll|f2efe4,7a5ab0|2|1|u|読みかけの本から、ふらりと出てくる。続きを知っているけど、教えてくれない|xs_kasa|xg_hana
wp_meshi|白金べんとう汽車のメシドキ|food|火|b0|spoon|f7f3e8,d8583a|2|1|h|ごはんの時間になると、汽笛を鳴らして現れる。みんなが食べおわるまで、ぜったいに発車しない|xs_saji|xg_dango
wp_risu|白金リスのタメコンデ|beast|土|Q2|bag|f3eee0,a8743a|3|1|k|ほおぶくろに、きのみと金貨と、きのう習ったことを、ぜんぶつめこんでいる|xs_pen|xg_neji
wp_kaza|白金風見のトマルキ|bird|風|Br|kite|f5f2ea,4a9a78|4|1|c|屋根のてっぺんで、一日じゅう風を読んでいる。もうかる方角も、わかるらしい|xp_hon|xg_buta
wp_hasa|白金蜘蛛のハサミオリ|bug|鋼|Bi|scissors|f1eee4,3a4a5a|5|1|c|糸をはっては、ハサミでちょんと切る。切れた糸に、金貨とひらめきが、いつもひっかかっている|xs_fuku|xg_hachi2
wp_kamen|白金の仮面売りソノヒト|human|闇|a2|mask|f4f0e6,5a2a4a|5|1|u|売っているのは、きみの顔の仮面。いつ作ったのかは、聞かない方がいい|xs_haguru|xp_hako
wp_me|白金ひとつ目の門番メバンカ|tool|雷|Um|lens|f6f4ec,e8b020|6|1|u|まばたきを、いちどもしたことがない。通りたいなら、目をそらさずに進むこと|xs_kabu|xg_koi
wp_kura|白金海月のユラメキ|aqua|雷|V2|jelly|f8f5ee,78b8f0|7|1|b|満月の海で、ゆっくり光っている。さわると、しびれるほど かしこくなる|xs_kagami|xg_ebisu
wp_dril|白金掘削巨人のドリルバンチ|machine|鋼|Rm|drill|f0ede2,c85a2a|8|2|c|地面の下の宝だけを、まっすぐ掘りあてる。道は、いつも穴だらけ|xs_same|xg_neko
wp_kage|白金影ふみのカゲリ|demon|闇|X3|scythe|efebe0,2a2438|8|1|w|影をふまれた人は、その日ぶんの けいけんを ひとつ落とす。ひろうのは、早い者勝ち|xp_kumo|xg_go
wp_yumi|白金弓のトオメガネ|hero|風|Fk|bow|f5f2e8,2a7a5a|10|1|c|となりの国のリンゴを射ぬいたことがある。リンゴの代金は、あとで、はらいに行った|xs_ookami|xg_koto
wp_yomi|白金角の冥馬ヨミガケ|ghost|霊|a6|skull|ece8dc,3a5a8a|12|2|w|生きている者の国と、そうでない国を、ひと晩で往復する。みやげは、いつも白金|xs_maou|xg_shiro
wp_yuki|白金雪灯のユキアカリ|aya|氷|L3|snow|faf8f4,8ac8e8|12|1|b|雪の夜にだけ、ひとりで道をてらしている。足あとは、いつも途中で消えている|xs_ryu|xg_tsuki
wp_hone|白金骸のシラホネガルム|dragon|霊|D2|bone|f2eee2,8a2a3a|14|3|w|骨だけになっても、王のままの竜。かぶとの下で、いまも笑っている|xs_arashi|xg_rai
wp_toki|白金時計の神トキワカツ|god|雷|S2|clock|f7f4ea,b08a2a|15|2|s|一秒を、千こに分けて使う神。会っているあいだに、一年ぶんの けいけんが すぎる|xs_mine|xg_ten
wp_kuji|白金星鯨アマノクジラ|cosmo|水|f|planet|f6f3ec,3a4a9a|16|4|s|星と星のあいだを、歌いながら泳ぐ白い鯨。せなかの砂つぶが、ひとつ残らず白金|xs_hoshik|xg_hoshi
`.trim().split('\n').forEach((l,i)=>{const[id,n,f,e,bz,mo,co,r,z,ds,d,a,b]=l.split('|');SP[id]={id,n,f,e,z:+z,r:+r,t:'star',t2:'buff',d:d+'。',ro:'助',st:3,no:9180+i,w:[],xp:14,ph:1,b:'b',bz,mo,co:co.split(',').map(c=>'#'+c),k:+r>9?3:2,kd:'b',ds,pt:'どこにも決まっていない'};XPM.push(id);const R={c:id,a,b};REC.push(R);(RECC[id]=RECC[id]||[]).push(R);for(const q of[a,b])(RECP[q]=RECP[q]||[]).push(R)});
/* 白金の報酬：同じランクの銀の経験値・金のお金より、どちらも1.25倍。低いランクは、Lvに合わせて多い */
const PXX=[0,0,0,0,0,0,0,14,20,30,42,62,94,190,325,560,800,1100],PXG=[0,0,0,0,0,0,0,15,19,23,28,33,38,46,65,92,122,185];
for(const i of XPM){const s=SP[i];if(s.kd!='b')continue;if(s.r>6){s.xX=PXX[s.r]*1e4;s.xG=PXG[s.r]*1e3}else s.xp=16+s.r}
/* 銀・金・白金を、たおす・逃がさない・仲間にするのが得意な子。hn:[銀金白金への威力+%, 会心+%, 逃げにくくする(0〜1), 銀金白金のスカウト+%, まもり無視%, 先制の速さ+%] */
`
hu_gari|鉄くい虫のガリボネ|bug|鋼|C4|tooth|6a6f7a,c8b48a|2|1|u|攻|nmet|30,5,0,0,10,0|1,4|かたい物しか食べない虫。フライパンの底に、小さな歯がたがあったら、この子のしわざ|鉄くず置き場
hu_ban|門番犬ゲンカンバン|beast|無|Bl|door|8a5a3a,e8d8a0|4|1|c|守|npla|15,0,.5,0,0,0|0,3|おすわりしたら、もう だれも通れない。逃げようとする相手ほど、よくわかる|古い門の前
hu_kinko|金庫やぶりのカチャリ|human|闇|C2|key|2a2f3a,f0b83a|5|2|h|妨|nhld|15,0,.35,30,0,0|3,5|どんな金庫も三秒であける。中身は取らずに、名刺だけ置いて帰る|うら通り
hu_iai|いなずま抜刀イアイドリ|bird|雷|b4|katana|2f5fc0,ffe04a|7|1|c|攻|ncri|30,12,0,0,0,40|3,7|ぬいた時には、もう終わっている。まばたきした人は、みんな見そこねる|かみなり雲の下
hu_yari|徹甲騎士ツラヌキ|hero|鋼|K5|trident|9aa4b4,b02a3a|8|2|c|攻|npla|40,5,0,0,30,0|5,7|まがったことと、まがった槍が大きらい。まっすぐ行って、まっすぐ帰る|とりでのあと
hu_toki|時ぬすびとのチクタクス|ghost|霊|V3|clock|4a3a6a,9ae0c8|9|1|u|妨|nhld|20,0,.6,0,0,60|6,9|きみの五秒を、もう ぬすんでいる。返してと言うと、三秒だけ返してくれる|止まった時計塔
hu_yoroi|砕鎧の巨鬼ヨロイワリ|aya|土|M3|axe|7a2f24,d8b070|11|3|w|攻|nmet|70,8,0,0,35,0|7,10|よろいを割った数だけ、角に傷をきざむ。角は、もう傷のほうが多い|割れた岩の谷
hu_nerai|星よみ狩人ネライボシ|cosmo|光|Fc|visor|1f2f5a,ffe89a|12|2|s|誘|nmsc|30,8,0,60,0,20|9,11|あした光る所に、きょう矢をはなつ。矢の先には、かならず、おみやげが結んである|星のふる丘
hu_gin|銀喰みの魔獣ギンガミ|demon|闇|X2|jaws|3a1f3f,e4e8f0|12|3|w|攻|npla|90,10,.5,0,20,20|10,11|銀と金と白金だけを追いつづける魔獣。食べたあとは、すこし ねむくなって、やさしい|銀のにおいのする夜
`.trim().split('\n').forEach((l,i)=>{const[id,n,f,e,bz,mo,co,r,z,ds,ro,t,hn,w,d,pt]=l.split('|');SP[id]={id,n,f,e,z:+z,r:+r,t,t2:['fist','guard','hex','wind','iron','hex','terra','star','drain'][i],d:d+'。',ro,st:3,no:9198+i,w:w.split(',').map(Number),b:'b',bz,mo,co:co.split(',').map(c=>'#'+c),k:2,ds,pt,hn:hn.split(',').map(Number)}});

/* 特化した子の配合 */
`hu_gari:xs_ari,xg_saifu hu_ban:hu_gari,xs_neji hu_kinko:hu_ban,xg_saifu hu_iai:hu_gari,xs_tsubame hu_yari:hu_iai,xs_kishi hu_toki:hu_kinko,xs_kikai hu_yoroi:hu_yari,xg_kabuto hu_nerai:hu_toki,wp_yumi hu_gin:hu_yoroi,xs_maou`.split(' ').forEach(x=>{const[c,p]=x.split(':'),[a,b]=p.split(','),R={c,a,b};REC.push(R);(RECC[c]=RECC[c]||[]).push(R);for(const q of[a,b])(RECP[q]=RECP[q]||[]).push(R)});
KDN.b=['白金色・経験値とお金','#b89a4a','たおすと、経験値もお金も とても多い。仲間にすると、お金も経験値も+10%','白'];
/* 白金のカギ */
KYT.plat=['a','プラチナの','🤍',3,'白金色のモンスターだけが出る（1日に出る数は少なめ）。けいけんちも お金もアップ'];
/* 装備：銀・金・白金狩り。素材「光るけずりくず」で作れる */
Object.assign(EF,{mms:['銀色への威力',18],mmg:['金色への威力',18],mmb:['白金色への威力',22],mfst:['先制の速さ',6],mign:['まもり無視',4],mmsc:['銀・金・白金のスカウト',8],mtsc:['銀・金・白金のスカウト',7]});
MAT.x_kira={id:'x_kira',n:'光るけずりくず',sp:1,t:1,by:'mo',v:[],d:'銀・金・白金の子をたおすと手に入る'};
[['nkm1','銀うちの大槌','hammer','mms','m',8],['nkm2','金わりの手斧','axe','mmg','m',8],['nkm3','白金つらぬきの槍','trident','mmb','m',16],['nkm4','先がけのはちまき','scarf','mfst','m',10],['nkm5','よろい通しの爪','claw','mign','m',14],['nkm6','大追跡のゴーグル','visor','mmsc','m',12],['nkw1','白金追いの長弓','bow','crit mtsc','w',18]].forEach(([id,n,k,e,s,nk],i)=>EQ[id]={id,n,s,k,f:'',g2:1,x:'kira',nk,el:'',ef:e.split(' '),o:310+i});
const NKG=['nkm1','nkm2','nkm3','nkm4','nkm5','nkm6','nkw1'];
QS.push(['きらめき狩り 見習い','銀・金・白金の子を5体たおす','xpw',5,1500,'gmt1'],['きらめき狩り 名人','銀・金・白金の子を25体たおす','xpw',25,12000,'gmt2'],['きらめき狩り 伝説','銀・金・白金の子を80体たおす','xpw',80,60000,'gmt3']);
const HNL=Object.keys(SP).filter(i=>SP[i].hn);
