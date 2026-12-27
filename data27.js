'use strict';
/* 16.8 スカウト・経験値・お金を上げるのが得意な子。tn:{sc:スカウト率, dm:自分の突撃の入り%, ex:けいけんち%, gd:お金%} スタメンで全部、控えで半分効く */
`
ts_ichi|大道芸のテマネキン|human|無|W2|whistle|e8503c,5ac8e0|2|1|h|誘|nmsc|sc3,dm25|0,2,3|玉に乗ったまま、だれにでも手をふる。ふり返した人は、もう友だちに数えられている|人だかりのまん中
ts_kin|金魚すくいのスクイマル|aqua|水|Fi|basket|ff7a5a,fff0e0|5|1|k|誘|nmsc|sc5,dm45|3,5|すくわれるより、すくうほうが好き。困っている子を見つけると、そっと下から持ちあげる|縁日のあかりの下
ts_kisha|相席列車のドウゾドウゾ|ride|霊|b0|bell|3a5a4a,f0d8a8|9|2|u|誘|nmsc|sc8,dm70|6,8,9|どんな子にも、かならず席がある列車。乗った覚えのない人が、いつもひとり多い|霧の停車場
ts_ryu|縁つなぎの竜チカイノオビ|dragon|光|E2|scarf|f0a8c8,8ad8f0|12|3|b|誘|nmsc|sc12,dm100|10,11|長い体で、はなれた者どうしをむすぶ竜。ほどけたことは、まだ一度もない|虹のねもと
te_taka|寺子屋みみずくマナビヤ|bird|風|b5|pencil|8a6a4a,c8e8a0|2|1|k|助|buff|ex15|0,1,4|夜になると、木の上で授業をはじめる。宿題を忘れた子には、いっしょに考えてくれる|大きな木のうろ
te_mon|古文書博士チョウメン|human|闇|S4|scroll|5a4a7a,e0d0a0|5|1|s|助|hex|ex25|4,6|読めない字があると、ねむれない。おかげで、もう三百年起きている|ほこりっぽい書庫
te_iwa|滝行の老師イワオショウ|block|水|Kt|staff|5a7a8a,d8f0f8|9|2|c|守|terra|ex40|7,8|滝にうたれて千年。弟子が一つおぼえると、岩のしわが一本ふえる|滝のうら
te_tou|星学の塔マナビノトウ|cosmo|光|S5|star|4a5ad8,ffe8a8|12|2|s|助|star|ex60|9,11|のぼるたびに、知らなかったことが一つわかる塔。てっぺんには「まだ途中」と書いてある|星のいちばん近い丘
tg_soro|そろばん小僧パチロク|human|土|Fm|coin|3a7a5a,f0c89a|2|1|h|助|fist|gd20|1,3|はじくのが速すぎて、答えが先に出てしまう。おつりを、まちがえたことがない|問屋の店先
tg_fuku|福引きダコのフクビキラ|aqua|光|W4|capsule|e84a6a,fff4c8|5|1|h|妨|light|gd35|2,5|八本の足で、福引きを回してくれる。はずれの玉にも、かならず一言はげましが書いてある|商店街のはずれ
tg_hori|宝掘り怪獣ザクリンゴ|beast|土|Kj|gem|7a4a2a,5ae8c0|9|3|c|攻|terra|gd60|6,8|地面のにおいだけで、宝の深さがわかる。掘った穴には、花の種をうめて帰る|光る鉱山
tg_fune|万両商船カネナガシ|ride|風|Vs|crown|a83a4a,f0d070|12|3|c|助|wind|gd90|9,10|つみ荷を売りきるまで、港に帰らない商船。もうけは、いつも寄った町で使いきる|にぎやかな入り江
`.trim().split('\n').forEach((l,i)=>{const[id,n,f,e,bz,mo,co,r,z,ds,ro,t,tn,w,d,pt]=l.split('|');SP[id]={id,n,f,e,z:+z,r:+r,t,t2:['wind','water','soul','heal','wind','star','guard','heal','guard','gun','drain','gun'][i],d:d+'。',ro,st:3,no:9230+i,w:w.split(',').map(Number),b:'b',bz,mo,co:co.split(',').map(c=>'#'+c),k:2,ds,pt,tn:Object.fromEntries(tn.split(',').map(x=>[x.slice(0,2),+x.slice(2)]))};HNL.push(id)});
`ts_ichi:xs_ari,xg_hiyoko ts_kin:ts_ichi,xs_uo ts_kisha:ts_kin,xg_go ts_ryu:ts_kisha,xw_puru te_taka:xs_pen,xs_kasa te_mon:te_taka,xp_hon te_iwa:te_mon,xs_kishi te_tou:te_iwa,xs_tokei tg_soro:xg_pon,xg_hana tg_fuku:tg_soro,xp_hako tg_hori:tg_fuku,xg_ryu tg_fune:tg_hori,xg_fune`.split(' ').forEach(x=>{const[c,p]=x.split(':'),[a,b]=p.split(','),R={c,a,b};REC.push(R);(RECC[c]=RECC[c]||[]).push(R);for(const q of[a,b])(RECP[q]=RECP[q]||[]).push(R)});
