'use strict';
/* 金色と銀色：金はお金、銀は経験値がたくさん。どちらもスカウトも配合もできる。kd：g金 s銀 b両方 */
`
xs_pur|しろがねぷるん|nature|氷|S|star|dde5f0,ffffff|3|7|きのうの練習をぜんぶ覚えている、銀色のぷるぷる。ほめられると、すぐかくれる|s
xs_fuku|ものしりフクロギン|bird|風|b|book|d0dae8,8fa2bc|5|9|夜ふかしして本を読む銀のフクロウ。目があうと、答えをひとつだけ教えてくれる|s
xs_kishi|鍛錬の銀騎士ミガク|human|鋼|h|shield|c8d2e0,f4f8ff|7|11|毎朝よろいを千回みがくので、近づくと自分の顔がよく見える|s
xs_okami|銀月の子狼ハクガル|beast|光|q|moon|e4eaf4,8898b4|8|13|月の光をあびるたびに、ひとつかしこくなる小さな狼|s
xg_buta|ちょきん子ブタブーチャン|mono|土|q|coin|ffcf3a,fff0b0|4|8|歩くとチャリンと鳴る、金色のちょきん箱。割らないであげてほしい|g
xg_ryu|金貨の子竜ザックザ|dragon|火|d|crown|f4b820,fff4c0|9|14|金貨の山でねむる小さな竜。ほんとうは、金貨よりふとんが好き|g
xw_puru|プラチナぷるん|nature|光|S|crown|f8f4e4,ffe08a|9|12|金と銀がなかよくなって生まれた、まぶしいぷるぷる。お金も経験値も、気前よく分けてくれる|b
`.trim().split('\n').forEach((l,i)=>{const[id,n,f,e,b,mo,co,r,m,d,kd]=l.split('|');SP[id]={id,n,f,e,z:1,r:+r,t:'star',t2:'buff',d:d+'。',ro:'助',st:3,no:1893+i,w:[],xp:+m,ph:1,b,mo,co:co.split(',').map(c=>'#'+c),k:2,kd};XPM.push(id)});
`
xs_neji|ねじまきネズミのチクギン|machine|鋼|q|gear|d4dce8,8f9cb4|1|6|せなかのねじを巻いてあげると、九九をぜんぶ言ってくれる、銀のネズミ|s
xs_uo|銀板エイのスイスイム|aqua|水|b|pearl|dfe8f2,9fc0d8|4|9|うすい銀の板みたいな体で、水の上をすべっていく。テスト前の夜だけ、よく見かける|s
xs_kabu|白銀兜のシロガネマル|bug|鋼|q|shield|e4e8f0,7f8ca8|6|10|みがくほど光る甲虫。ころんだ数だけ、からが強くなるらしい|s
xs_kitsu|銀尾ぎつねのギンレイ|aya|氷|q|moon|eef2fa,a8b4d8|9|13|尾のさきで、むかしの人の知恵を書きのこしている。字が、とてもきれい|s
xs_tokei|星よみ銀機アストロギン|cosmo|雷|b|star|dbe2ee,6f86c0|10|14|あすの星の位置まで計算ずみ。きみがここへ来ることも、知っていた|s
xs_ran|銀の騎馬将メッキオー|hero|光|h|sword|e8ecf4,5f7fc0|11|15|百戦して、百回にげきった将。負けたことは、いちどもない|s
xs_ryu|双頭銀竜ハガネガルド|dragon|鋼|d|crown|d8dee8,8a6fc0|12|16|右の頭が問題を出して、左の頭が答える。ひと晩じゅう、それを続けている|s
xg_pon|小判ダヌキのポンザク|beast|土|b|coin|f0b83a,fff0c0|1|6|帽子の中に小判をかくしている。かくした場所は、だいたい忘れている|g
xg_hachi|黄金提灯のトモリキン|ghost|火|b|lantern|ffcf4a,fff6d0|4|9|商店街の福引きの夜に、ふわりとまぎれこむ。ついて行くと、一等が当たるという|g
xg_shika|黄金角のキンカノ|nature|光|q|leaf|f2c040,fff2c0|6|10|角の先に、金の葉がしげる鹿。落ち葉をひろった人は、しばらくお金にこまらない|g
xg_fuku|福ふくろうのコガネホ|bird|光|b|scroll|ffd24a,fff8e0|7|11|家計簿をつけるのが大好き。むだづかいをすると、首をぐるりと一回まわす|g
xg_go|黄金特急ザクザクゴー|ride|土|v|train|f8c030,d8503a|8|12|石炭のかわりに小銭をくべて走る。えんとつから、ときどき金貨がふってくる|g
xg_koto|黄金竪琴のソラミネ|angel|光|b|bell|ffd860,fffae8|10|14|かなでる音が、そのまま金の粒になる。へたな日は、銅の粒になる|g
xg_tou|黄金塔のゴジュウキン|block|土|b|gate|ffc83a,b8562a|11|15|一段のぼるたびに、宝の部屋がひとつ。でも、塔のほうが走ってにげる|g
xg_tsuki|月の長者カグラギン|aya|霊|b|moon|ffe07a,fff8dc|12|16|三日月にすわって、毎晩お金をまいている。夜が明けると、ひろいに来る|g
xw_tou|白金灯台のプラティナ|tool|光|b|sun|f6f2e6,ffd98a|11|14|道にまよった人を、経験と金貨のある方へ、まっすぐ照らしてくれる|b
xw_ou|白金の王竜プラチナロード|dragon|光|d|crown|fbf8ee,d8b850|13|18|金と銀のすべての子がいちど会ってみたいと願う王。会えた人は、もっと少ない|b
`.trim().split('\n').forEach((l,i)=>{const[id,n,f,e,b,mo,co,r,m,d,kd]=l.split('|');SP[id]={id,n,f,e,z:1,r:+r,t:'star',t2:'buff',d:d+'。',ro:'助',st:3,no:9101+i,w:[],xp:+m,ph:1,b,mo,co:co.split(',').map(c=>'#'+c),k:2,kd};XPM.push(id)});
`xs_neji:xs_pur,xp_hon xs_uo:xs_pur,xs_fuku xs_kabu:xs_fuku,xp_kumo xs_kitsu:xs_okami,xs_kabu xs_tokei:xp_kumo,xs_okami xs_ran:xs_kishi,xs_okami xs_ryu:xs_kitsu,xs_tokei xg_pon:xp_kin,xp_tori xg_hachi:xp_kin,xg_buta xg_shika:xp_tori,xp_hako xg_fuku:xp_tori,xg_shika xg_go:xp_hako,xg_buta xg_koto:xg_fuku,xp_ou xg_tou:xg_go,xp_ou xg_tsuki:xg_ryu,xg_koto xw_tou:xs_tokei,xg_koto xw_ou:xs_ryu,xg_ryu`.split(/\s+/).forEach(x=>{const[c,p]=x.split(':'),[a,b]=p.split(','),R={c,a,b};REC.push(R);(RECC[c]=RECC[c]||[]).push(R);for(const q of[a,b])(RECP[q]=RECP[q]||[]).push(R)});
`
xs_tetsu|不滅の銀巨兵ハガネイワオ|block|鋼|b|shield|d6dde8,6f7f9c|13|3|180|0|千年のあいだ、いちども壊れたことがない銀の巨兵。攻撃した者のほうが、かしこくなって帰る|s
xs_yami|月蝕の銀影ギンゲツ|ghost|霊|b|moon|e6eaf6,5a5f9c|13|1|150|0|月がかくれる夜にだけ、銀のかげになって歩く。追いつけた者は、三年ぶんの修行をしたことになる|s
xs_arashi|銀嵐の獣王シルバテンペ|beast|風|q|bolt|e2e9f4,4fa0c0|14|2|260|0|嵐の目の中を走る、銀のたてがみの獣王。足音のかわりに、かみなりが鳴る|s
xs_mine|白銀天変の嶺竜ギンレイガ|dragon|氷|d|snow|eef3fb,7f9cd8|15|3|450|0|雪山そのものが目をさました竜。うろこの一枚ずつに、旅人の思い出がしまってある|s
xs_hoshik|星砕の銀王ギンオウゼ|god|鋼|b|crown|f0f4fc,6a78b8|16|2|640|0|星をひとつくだいて、よろいにした王。会うだけで、人生が三回ぶん進む|s
xg_kame|万両甲羅のオオザイホウ|nature|土|q|coin|f6c23a,8a6a2a|13|3|20|38|甲羅の中に、国が買えるほどの小判をためこんでいる。使いみちは、まだ考え中|g
xg_ou|黄金郷の女王オウゴンナ|human|光|h|crown|ffd650,c84a6a|13|1|20|34|ふれた物が、ぜんぶ金貨になる国の女王。おにぎりだけは、手ぶくろで食べる|g
xg_rai|金雷の獅子神ライゴルド|beast|雷|q|bolt|ffcf30,f07a2a|14|2|28|52|ほえると、金貨が雨のようにふる。本人は、うるさいだけだと思っている|g
xg_ten|天変の黄金鳥キンセンガ|bird|火|b|sun|ffc92a,ff6a3a|15|3|36|74|羽ばたくたびに、空が夕焼け色にかわる黄金の鳥。落ちた羽一枚で、家が建つ|g
xg_hoshi|星砕の福神タカラボシ|god|光|b|star|ffe06a,8a5ad0|16|2|45|98|流れ星をくだいて、みんなのさいふに入れてまわる神。じぶんのさいふは、いつも空っぽ|g
xw_gen|創世の白金神ハジマリノヒカリ|god|光|b|halo|fbf9f2,ffd98a|17|4|900|150|いちばん最初の経験と、いちばん最初の一枚の金貨から生まれた神。すべての金と銀の、ふるさと|b
`.trim().split('\n').forEach((l,i)=>{const[id,n,f,e,b,mo,co,r,z,X,G,d,kd]=l.split('|');SP[id]={id,n,f,e,z:+z,r:+r,t:'star',t2:'buff',d:d+'。',ro:'助',st:3,no:9118+i,w:[],xp:16,xX:+X*1e4,xG:+G*1e3,ph:1,b,mo,co:co.split(',').map(c=>'#'+c),k:3,kd};XPM.push(id)});
`xs_tetsu:xs_kishi,xs_ryu xs_yami:xs_kitsu,xs_ran xs_arashi:xs_okami,xs_yami xs_mine:xs_tetsu,xs_arashi xs_hoshik:xs_mine,xs_ryu xg_kame:xg_tou,xg_ryu xg_ou:xg_koto,xg_tsuki xg_rai:xp_ou,xg_kame xg_ten:xg_fuku,xg_rai xg_hoshi:xg_ten,xg_ou xw_gen:xs_hoshik,xg_hoshi`.split(/\s+/).forEach(x=>{const[c,p]=x.split(':'),[a,b]=p.split(','),R={c,a,b};REC.push(R);(RECC[c]=RECC[c]||[]).push(R);for(const q of[a,b])(RECP[q]=RECP[q]||[]).push(R)});
`
xs_suzu|鈴のギンチリン|mono|鋼|b|bell|dfe6f0,8fa8c8|0|6|歩くたびにチリンと鳴る銀の鈴。鳴った数だけ、だれかが何かを思いだす|s
xs_saji|銀のさじサジッチ|tool|鋼|b|spoon|e6ebf4,a8b8cc|0|6|まずいスープも、これですくうと少しだけ勉強になる味がする|s
xs_ari|白銀アリンコの働き組長|bug|土|q|gear|d8e0ea,7c8aa0|2|7|列のいちばん前を歩く銀のアリ。後ろの仲間に、ずっと豆ちしきを話している|s
xs_kasa|銀雨の傘オバケギン|ghost|水|b|umbrella|dbe6f2,6f9cc8|2|8|雨の日にだけ銀色に光る古い傘。いっしょに入ると、宿題が進む|s
xs_pen|銀ペンのカキマル|mono|無|b|pencil|e2e8f2,5a6f9c|3|8|まちがえた所を、つぎの日にそっと直しておいてくれる、親切な銀のペン|s
xs_haguru|はぐるま銀坊ガチャリコ|machine|雷|b|gear|d4dce8,c0a060|5|10|ひとつ回ると、まわりの歯車もみんな回りだす。やる気も、うつるらしい|s
xs_tsubame|白銀ツバメのハヤギン|bird|風|b|feather|e4eaf4,4f78b8|6|11|北の国から、いちばん新しい勉強法をはこんでくる銀のツバメ|s
xg_dango|きなこ黄金ダンゴロ|food|土|b|mochi|f4c84a,d89a3a|0|6|ころがるたびに、きな粉のかわりに金の粉がつく。食べると歯がきらきらする|g
xg_hiyoko|小銭ひよこのチャリピヨ|bird|光|b|coin|ffd84a,fff0b0|0|6|鳴き声が、小銭の音にそっくり。レジのそばで、よくまちがわれる|g
xg_saifu|がまぐちガマグッチ|mono|水|q|briefcase|eab83a,5f9a4a|1|7|口をあけると金貨がのぞく、がまぐちの妖怪。しめる時、すこし指をはさむ|g
xg_hana|黄金ひまわりヒマリン|nature|光|b|flower|ffce3a,8a5a2a|2|8|種のかわりに金の粒がぎっしり。太陽ではなく、お金のある方を向く|g
xg_neji|金ねじのキンネジロウ|machine|鋼|b|wrench|f2c040,8a94a8|3|8|どんな機械にもぴったりはまる金のねじ。でも、すぐ自分でぬけて逃げる|g
xg_hachi2|はちみつ金蜂ミツコバン|bug|風|q|drop|ffc62a,7a4a1a|5|10|はちみつを売ってためたお金で、巣を三回建てかえた、商売上手な蜂|g
xg_koi|金箔ゴイのノボリュウ|aqua|水|b|fishy|ffcc40,fff4d0|6|11|うろこが一枚はがれるたびに、池の底に金貨がたまっていく|g
`.trim().split('\n').forEach((l,i)=>{const[id,n,f,e,b,mo,co,r,m,d,kd]=l.split('|');SP[id]={id,n,f,e,z:1,r:+r,t:'star',t2:'buff',d:d+'。',ro:'助',st:3,no:9129+i,w:[],xp:+m,ph:1,b,mo,co:co.split(',').map(c=>'#'+c),k:1,kd};XPM.push(id)});
`xs_suzu:xs_saji,xg_hiyoko xs_ari:xs_suzu,xs_neji xs_kasa:xs_saji,xs_pur xs_pen:xs_saji,xp_hon xs_haguru:xs_neji,xs_pen xs_tsubame:xs_kasa,xs_fuku xg_dango:xg_hiyoko,xp_kin xg_saifu:xg_pon,xg_hiyoko xg_hana:xg_dango,xp_kin xg_neji:xg_saifu,xg_buta xg_hachi2:xg_hana,xg_hachi xg_koi:xg_saifu,xg_shika`.split(/\s+/).forEach(x=>{const[c,p]=x.split(':'),[a,b]=p.split(','),R={c,a,b};REC.push(R);(RECC[c]=RECC[c]||[]).push(R);for(const q of[a,b])(RECP[q]=RECP[q]||[]).push(R)});
`
xs_kagami|鏡面の銀姫ミロワール|angel|光|b|mirror|eaf0fa,b8a0e0|7|1|11|0|のぞいた人の、いちばんがんばっていた日の姿をうつす鏡の姫|s
xs_same|白銀ノコギリのギンジョーズ|aqua|水|q|jaws|d6e2ee,3f78a8|8|2|16|0|海の底で、古い本ばかり食べているサメ。だから、だれよりも物知り|s
xs_kikai|銀装騎兵アルゲンタム|machine|雷|b|tank|dce4ef,e05a4a|9|2|24|0|ぜんぶの戦いを記録している銀の機械兵。まけた試合を、いちばんくり返し見る|s
xs_ookami|霜月の銀狼シモハクロウ|beast|氷|q|snow|edf3fc,7f8fd0|10|2|34|0|最初の霜がおりた朝にだけ、丘の上でほえる。声を聞くと、目がさえて眠れない|s
xs_tou|白銀灯台のアカツキギン|block|光|b|sun|e8eef7,ff9a5a|11|3|50|0|朝日をいちばんに受けとる銀の灯台。てっぺんまで登った人は、すこし大人になる|s
xs_maou|銀冠の魔将グランギス|demon|闇|h|horn|dde2f0,8a2f6a|12|1|75|0|勝った相手の弱点を、ていねいに手紙で教えてくれる、まめな魔将|s
xs_hoshi|星海の銀竜アルギュロン|dragon|霊|d|comet|eaf0fc,5a7fe0|13|3|120|0|星と星のあいだを泳ぐ銀の竜。通ったあとには、銀色の知恵の輪がのこる|s
xg_ebisu|商い上手のエビスガネ|human|水|b|fishing|f6c840,d8503a|7|1|3|12|釣った魚を、買った値段の三倍で売る名人。おまけも三倍つけてくれる|g
xg_neko|招福金虎のコトラマル|beast|土|q|bell|ffc93a,2a2430|8|1|4|15|お店の前でひるねをするだけで、お客さんが列をつくる小さな金の虎|g
xg_kabuto|黄金兜のカブキンド|bug|火|q|armor|f8c030,a83a2a|9|2|6|18|角で小判をはじいて遊ぶ、黄金の甲虫。はじいた小判は、だいたい行方不明|g
xg_fune|宝船のタカラマル|ride|風|v|ship|ffce40,d84a5a|10|3|8|22|初夢の夜に、窓の外を通りすぎていく宝船。手をふると、なにか投げてくれる|g
xg_oni|金棒鬼のオウゴンキ|aya|鋼|h|hammer|f5c238,6a3a9a|11|2|10|26|金棒をふるたびに、火花のかわりに金粉がちる鬼。節分の豆も、金にかわる|g
xg_shiro|黄金城のキンシャチホコ|block|光|b|gate|ffd040,3f6fb0|12|4|13|30|屋根の上から、城下町の売上をぜんぶ見ている黄金の城。いちども赤字がない|g
xg_ryuu|億万の金竜オクマンドラ|dragon|火|d|crown|ffcc2e,b03a3a|13|3|18|36|ねがえりを打つと、山がひとつ金貨の山に変わる。本人は、ただ寝ぼけているだけ|g
`.trim().split('\n').forEach((l,i)=>{const[id,n,f,e,b,mo,co,r,z,X,G,d,kd]=l.split('|');SP[id]={id,n,f,e,z:+z,r:+r,t:'star',t2:'buff',d:d+'。',ro:'助',st:3,no:9143+i,w:[],xp:14,xX:+X*1e4,xG:+G*1e3,ph:1,b,mo,co:co.split(',').map(c=>'#'+c),k:2,kd};XPM.push(id)});
`xs_kagami:xs_kishi,xs_tsubame xs_same:xs_uo,xs_fuku xs_kikai:xs_haguru,xs_kagami xs_ookami:xs_okami,xs_kitsu xs_tou:xs_tokei,xs_kikai xs_maou:xs_ran,xs_ookami xs_hoshi:xs_ryu,xs_tou xg_ebisu:xg_koi,xp_tori xg_neko:xg_pon,xg_ebisu xg_kabuto:xg_hachi2,xg_go xg_fune:xg_ebisu,xg_ryu xg_oni:xg_neko,xg_koto xg_shiro:xg_tou,xg_fune xg_ryuu:xg_ryu,xg_oni`.split(/\s+/).forEach(x=>{const[c,p]=x.split(':'),[a,b]=p.split(','),R={c,a,b};REC.push(R);(RECC[c]=RECC[c]||[]).push(R);for(const q of[a,b])(RECP[q]=RECP[q]||[]).push(R)});
const KDG=['xp_kin','xp_tori','xp_hako','xp_ou'];for(const i of XPM)if(!SP[i].kd)SP[i].kd=KDG.includes(i)?'g':'s';
/* 配合の組み合わせ */
`xp_kin:g131_1,g148_1 xp_tori:g83_1,g88_1 xp_hako:g133_1,g26_1 xp_ou:g73_2,g194_2 xg_buta:g148_1,g207_1 xg_ryu:g101_2,g194_2
xs_pur:g131_1,g133_1 xp_hon:g87_1,g161_1 xs_fuku:g87_2,g161_2 xp_kumo:g57_2,g63_2 xs_kishi:g133_2,g99_2 xs_okami:g70_2,g60_2 xw_puru:xp_kin,xs_pur`.split(/\s+/).forEach(x=>{const[c,p]=x.split(':'),[a,b]=p.split(','),R={c,a,b};REC.push(R);(RECC[c]=RECC[c]||[]).push(R);for(const q of[a,b])(RECP[q]=RECP[q]||[]).push(R)});
const KDN={g:['金色・お金','#d8a000','たおすと、お金がとても多い。仲間にすると、お金+10%','金'],s:['銀色・経験値','#7f90a8','たおすと、経験値がとても多い。仲間にすると、経験値+10%','銀'],b:['白金・両方','#b89a4a','仲間にすると、お金も経験値も+10%','白']};
