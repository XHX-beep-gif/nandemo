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
const KDG=['xp_kin','xp_tori','xp_hako','xp_ou'];for(const i of XPM)if(!SP[i].kd)SP[i].kd=KDG.includes(i)?'g':'s';
/* 配合の組み合わせ */
`xp_kin:g131_1,g148_1 xp_tori:g83_1,g88_1 xp_hako:g133_1,g26_1 xp_ou:g73_2,g194_2 xg_buta:g148_1,g207_1 xg_ryu:g101_2,g194_2
xs_pur:g131_1,g133_1 xp_hon:g87_1,g161_1 xs_fuku:g87_2,g161_2 xp_kumo:g57_2,g63_2 xs_kishi:g133_2,g99_2 xs_okami:g70_2,g60_2 xw_puru:xp_kin,xs_pur`.split(/\s+/).forEach(x=>{const[c,p]=x.split(':'),[a,b]=p.split(','),R={c,a,b};REC.push(R);(RECC[c]=RECC[c]||[]).push(R);for(const q of[a,b])(RECP[q]=RECP[q]||[]).push(R)});
const KDN={g:['金色・お金','#d8a000','たおすと、お金がとても多い。仲間にすると、お金+10%','金'],s:['銀色・経験値','#7f90a8','たおすと、経験値がとても多い。仲間にすると、経験値+10%','銀'],b:['白金・両方','#b89a4a','仲間にすると、お金も経験値も+10%','白']};
