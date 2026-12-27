'use strict';
/* 18.5 新しいランク：いちばん上の「極光」(18) と、Fの下の「卵」(-1)。番号 9242〜9259 */
RANK.push('極光');RKC.push('#0fa88c');RKD.push('極光級：夜明け前の空に、一度だけ見える光。創世のあとに生まれた、12の存在');
RANK[-1]='卵';RKC[-1]='#c9a06a';RKD[-1]='まだ、からをかぶっている子。とても弱いけれど、育つと、からをやぶる';
`
kk_ryu|天幕の極光龍ソラオビ|dragon|光|4|D5|comet|6affd0,1a3a6a|とばりを引く朝|攻|s|三つの首で、夜空のはしをくわえて引く龍。引ききった所から、朝が始まる
kk_shika|銀枝の白鹿ヨアケヅノ|beast|氷|3|Lq|snow|e8f4ff,8a7af0|枝先の最初の光|守|b|角の先に、その日いちばん早い光がとまる。冬の長い国では、この鹿が時計のかわり
kk_cho|星織りの蝶王トキメグリ|bug|風|2|Lb|clock|3a2a7a,ffb0e8|はねの裏の千年|妨|b|羽の右がきのう、左があした。羽ばたくたびに、だれかの一日が少しだけ長くなる
kk_tsuki|千夜の月守ミカヅキノユメ|human|闇|1|b6|moon|2a2a5a,ffe8a0|つづきは、また明日|癒|s|月にこしかけて、毎晩ひとつだけ話をする。最後の話を聞いた者は、まだいない
kk_koto|無音の竪琴シズカノネ|mono|霊|2|b3|harp|4a3a6a,a0ffe8|弦にふれない曲|助|s|弦が一本もない竪琴。それでも、聞いた者はみんな、同じ曲を思い出す
kk_ki|光の大樹ハジメノコズエ|nature|土|4|Sy|leaf|2a5a4a,b8ffb0|根もとの約束|癒|b|どの森のいちばん古い木も、この大樹の枝だったという。葉が光る夜は、土がやわらかくなる
kk_kishi|黎明騎士アサボラケ|hero|火|2|K2|sun|f0a878,3a4aa0|いちばん長い夜のあとで|守|c|朝が来るまで、門の前に立ちつづけた騎士。盾のきずは、ぜんぶ夜がつけたもの
kk_hitomi|深空の灯籠ホシワタリ|cosmo|無|3|b1|lantern|c8b0ff,1c1c3a|眠る人の数だけ|乗|w|だれもいない空に、ひとつだけともる灯籠。あかりの数は、いま眠っている人の数と、いつも同じ
kk_tou|七重の天塔カサネガミ|god|鋼|4|a0|bell|5a6a8a,ffc8f0|七つめのとびら|守|c|一つの階に、一つの空がしまってある塔。七階の空は、まだだれの物でもない
kk_hebi|蛇冠の女王トワノワヅラ|demon|毒|3|D4|crown|3a1a5a,7affb0|終わりをかじる|妨|w|自分の終わりを見つけて、食べてしまった女王。だから、退くつだけがきらい
kk_mizu|水鏡の巫女ミナモウツシ|aya|水|2|S3|mirror|d8f0ff,e87ab8|もう一人のあなた|癒|b|水面のむこうに住む巫女。のぞいた者の、いちばんうれしかった日の顔を映す
kk_kikan|光年機関ハテナシゴウ|ride|雷|4|Vb|gear|2a4a7a,ffe86a|つぎの駅は、星の外|攻|c|線路のない空を走る機関。切符には行き先がなく、「行ける所まで」と書いてある
`.trim().split('\n').forEach((l,i)=>{const[id,n,f,e,z,bz,mo,co,sk,ro,ds,d]=l.split('|'),T0=TR[ELT[e]][1],t='KK'+i;TR[t]=['極光の'+TR[ELT[e]][0],T0.slice(0,4).map(s=>({...s,p:s.p*1.1})).concat({n:sk,k:'pm'[i%2],p:2.2,mp:30,all:true,el:e=='無'?'':e,x:[{db:['atk',.82]},{db:['def',.82]},{db:['spd',.78]}][i%3],sp:true})];SP[id]={id,n,f,e,z:+z,r:18,t,t2:'roar',d:d+'。',ro,st:5,no:9242+i,w:[],xo:'xk',b:'b',bz,mo,co:co.split(',').map(c=>'#'+c),k:3,ds,pt:'夜明け前の空（クリア後の、星のカギ・黒曜より上の卵）'}});
`
to_nemu|からかぶりのネムタマ|beast|無|無地のからから、耳だけ出している。起こすと、からごと寝がえりをうつ|f4e8d0,c89a6a
to_pika|ひび割れのピリタマ|bird|雷|からのひびから、小さな光がもれている。くしゃみをすると、ひびが一つふえる|fff0a8,e8a030
to_shizu|しずく玉のポタタマ|aqua|水|いつも少しぬれている卵。日なたに置くと、自分で日かげまで転がっていく|c8e8f8,4a9ad0
to_koke|こけ玉のモコタマ|nature|土|からにこけが生えていて、朝になると小さな花が一つ咲く|b8d89a,6a8a4a
to_neji|ぜんまい卵のカチタマ|machine|鋼|巻くと三歩だけ歩く。四歩めを歩いた日、からをやぶると決めている|d0d8e0,d87a4a
to_hoshi|よふかし卵のマタタマ|cosmo|闇|夜になると、からの星もようが光る。まだ、星の名前は一つも知らない|4a4a8a,ffe08a
`.trim().split('\n').forEach((l,i)=>{const[id,n,f,e,d,co]=l.split('|');SP[id]={id,n,f,e,z:1,r:-1,t:ELT[e],t2:'buff',d:d+'。',ro:'助',st:1,no:9254+i,w:[0],b:'b',bz:'eg',eg:i,mo:'egg',co:co.split(',').map(c=>'#'+c),k:0,ds:'khbkhs'[i],pt:'草むらの、あたたかい所'}});
/* 卵ランクの子は、Lv10でからをやぶって、Fランクの子になる */
for(const x of 'to_nemu:poteneko to_pika:piyoball to_shizu:purupurin to_koke:happan to_neji:katakart to_hoshi:fuwaoba'.split(' ')){const[a,b]=x.split(':');SP[a].evo=[b,10,0];if(!SP[b].from)SP[b].from=[a,10]}
