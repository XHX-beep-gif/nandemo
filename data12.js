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
const KDG=['xp_kin','xp_tori','xp_hako','xp_ou'];for(const i of XPM)if(!SP[i].kd)SP[i].kd=KDG.includes(i)?'g':'s';
/* 配合の組み合わせ */
`xp_kin:g131_1,g148_1 xp_tori:g83_1,g88_1 xp_hako:g133_1,g26_1 xp_ou:g73_2,g194_2 xg_buta:g148_1,g207_1 xg_ryu:g101_2,g194_2
xs_pur:g131_1,g133_1 xp_hon:g87_1,g161_1 xs_fuku:g87_2,g161_2 xp_kumo:g57_2,g63_2 xs_kishi:g133_2,g99_2 xs_okami:g70_2,g60_2 xw_puru:xp_kin,xs_pur`.split(/\s+/).forEach(x=>{const[c,p]=x.split(':'),[a,b]=p.split(','),R={c,a,b};REC.push(R);(RECC[c]=RECC[c]||[]).push(R);for(const q of[a,b])(RECP[q]=RECP[q]||[]).push(R)});
const KDN={g:['金色・お金','#d8a000','たおすと、お金がとても多い。仲間にすると、お金+10%','金'],s:['銀色・経験値','#7f90a8','たおすと、経験値がとても多い。仲間にすると、経験値+10%','銀'],b:['白金・両方','#b89a4a','仲間にすると、お金も経験値も+10%','白']};
