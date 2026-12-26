'use strict';
/* 第8版：デザインの7分類。k かわいい c かっこいい u 不気味 w 怖い s 神秘 b 美しい h 変 */
const DSN={k:['かわいい','#ff8fb0'],c:['かっこいい','#2f5fd0'],u:['不気味','#6a4f8f'],w:['怖い','#a01f2f'],s:['神秘','#c09a20'],b:['美しい','#3fa8c0'],h:['変','#e08a2a']};
/* 進化系統ごとの4段階（系統の番号順。足すときは data4.js の行の10番目に書く） */
const DSL=('kkch khhc khcc kkcu kkcc kkbs khhc kkch khhc kkhh kkbs kkhw kkbb khhh kkhc khcc kkcu khhb kkcc kuuu hccc hccc kccw kkbs khch kkuc kkcc kkkh kkbs kccc '
+'kkhs hhhs kkcc kkhc kkcb kkcc khhc kkkh kuus khhh hhcc khhw khhc kkcc kkcs hhcs cccc kccw kccw kkcc kkcc kkcc kccc kkcc kkcc kkcc huuw huuw kkcc kkbb '
+'kucs kkhs kcww kkcc kkbs kuus kkcc kkbs kkcc kkbs kcbs kccw kkcs kkbs kkhh kcuw kcww kccc kbss kkhs kccb kccw kucc kkcc kkcc kkbs kcbb kkus kkhh kkcs '
+'kccw kcbs kccc kccw kcbs kccw kcww kcss kuuw kccc kuuw kcss kccw kcbw kkcw kkbb kbbb kkcc kkuw kuuw kkbs kkcb kccw kccc kkbs kubw kbbs kkcc kkcc kccc '
+'kkbb kkhs kkbs kkcw hhcc kuuw khcw kkcc kccw kkhw kkbs kkkh kkkc kkcc kuuw kubu kuuw uucw kkbb kubs kkuw kkuh kuuw kuuw hhuu kkbb khcw kkhh hhhh uuuh '
+'kkcc kkbs hhhc uuuw kkcc kkcs kccc kccc hccc kucw kkbs hhcs kccc kkcc kkbb hhhc kccc hccw kccs kccu kccc kkcb kccc hccu kkcs kccs kkbs kbbs kcbc kbbs '
+'hsss kkbu kcww kccw kucw kccw uccw kuuw kbcs kbbs kccs kkcs kcss kccs kkhs ksss kkkh kkhw uuuw kccc ucww hhhh kccw kkkb kkhc khhh kkcu kkcc kkkh kkcc '
+'hhhc khhs kkcc hhcu kkbs kccc kbss kuww kwww uwww kwww kwsw uuww ksss sbss uwww kccw hccs hccw huww kkbb uuuw uuww ubcw uccw uhbw kccw kuww kcbw hccc '
+'hccw uccw uuuu uuuw kccw uuuw hhuu uucw uucw ucww kccs kccc kccc kwww kwww kccc hhcc huww khhc kkcs kkcc kkcc kkcs kkkh kkbb kkhc kkcc kkkb uuuw kkhs '
+'kccc kccc kccc kkcc kkcc kkhs hhhc hhhs hhhs hhhc hhhh hhhh kccw uucw uuuw kccu kccs kkcw kkcs kccc khcu kccc kkcw kucc uuww kkcs kuuw kccc hwww huuw '
+'hccu kccc kkbb kkkb kbbb hcbw hhuu hhhu hcww kccc hhcc hccb hhcc kccc uccs kccw kccs kccw kccc kbuw hhcc kuuw uuww kkcc kubs hhhh kkkb kkcs kucw uuuw '
+'kccc kkcs kkcw kkcc kccw kkhs kcuw uuww kccc kccc kkcc kccc kccc kkcc kccs kkcc kccc kccc kccc kcuw suss kccw kccs kkcb kccc kccc kccs uuww kkkc kkkc '
+'cwww kkhc kkkh kkkb kkkk kccc kbbs hccs uubu kkcc kccc kccc kccc kkcc kccc kkhh kkcw kccc kkcs kkks kccc kccw uccu uccs uccw uuuw kccc kccs khhs kccs '
+'hhhb kkcs kkkb hhhh hhhh kkhh hhhh kkcc kccc kkcc kccb kkcs kkhc kkcc kccw kbss uuss kkww kbbb kuus kwww').split(' ');
/* 手づくりの子と、特別な子 */
const DSX={c:'mosainu yoroisai raioneon gekkouru kazetaka fenicle auroraroc yoroiryu twindra omegadrag jetton gigashovel auroraexp dodecania speedgirl neongirl capgocha gachidar rockstar hacker capsuleking blaze crow rei spanner blaze2 hunter holysword doronuma garekiryu tsurugiryu drilltank karappo mayubon amanoking zenbunose hajimari lastjustice finale lg_shishi lg_kikai lg_tori xg_ryu ev_newyr2 cs_roul xs_kishi xs_okami sw_ken sw_yari sw_hane sw_ryu ph_neji lg_ryusei',
u:'kagamioba honedancer yorucurtain pieron yureisen mugeneye lili minaraigami kagikakushi atomawashi tsuchioni wasuren shimekiri yakoubus kagenoshacho grimoire hacodoro ph_yuki ph_radio ph_hito lg_hon ev_hallo2 cs_joker sw_tsume sw_jutsu ph_shuden lg_tako lg_yomi',
w:'gigantzau magmarock kazangolem nightgate gochamaze hornking necro onsenkraken gorogoro honeryu tempest sunakyojin wormdragon lg_yuki lg_kage lg_honoo lg_sai ev_hallo3 cs_king sw_tate sw_oni sw_kyojin sw_ou ph_fuda ph_moe',
s:'sorakujira shimagame shinkairyu planetpo zero crystalgo sandclock origin raikaku leogrande chrono alpha novaark yggdra tokoyami morinonushi mothergaia zcube fourseason ph_yume ph_suna lg_iwa lg_umi lg_sou ev_xmas3 ev_newyr3 sw_kujira ph_shiro lg_kujira lg_hou',
b:'kujaqueen princess himawariking pianole astera saint summoner houseki shirogumo aurorafox aurum etoile crystalbana tsukiyohime prisma asatori masquerade reijo gingacat ph_toki ph_umi ph_mushi ph_tsuki lg_hoshi xp_ou ev_natsu3 ev_xmas2 xs_fuku sw_yumi ph_ame lg_shiro',
h:'penginja maskpost burgerman trampoline megatonlady giantpeace cookman gakusei soccer tencho toaston mezamachin televin reizokong cakecastle nandemobox grandma nimotsu merchant slowlife lv1maou sage10 makura hakodoro hammerdachi judengire katakutsu nidonerin nagagutsu nodojiman oyatsuyasha bakepon kuukinushi takocup yakandako fushario dendenlamp shandemai toudaimole perawan bigpanda futsuu omochashogun kinougou omurice kimeran ph_shoku ev_natsu2 cs_card cs_chip cs_slot xp_hako xp_kumo xg_buta kitchen'};
{const X={};for(const k in DSX)for(const i of DSX[k].split(' '))X[i]=k;for(const i in SP){const s=SP[i];s.ds=s.g?s.ds||(DSL[s.li]||'kkcc')[s.k]:X[i]||'k'}}
/* 新しい系統の得意技：いちばん強い技が、その系統だけの名前になる */
for(const i in SP){const s=SP[i];if(!s.sk||s.k<2)continue;const t='S'+s.li,T0=TR[ELT[s.e]][1];if(!TR[t])TR[t]=[TR[ELT[s.e]][0],T0.map((q,j)=>j==4?{...q,n:s.sk}:q)];s.t=t}
/* 出る場所：[書き方, 世界, 地形, ] */
const SDN={cv:'ほら穴',ft:'深い森',rn:'古い遺跡',lk:'しずかな湖',fl:'大きな滝',ws:'廃墟',ug:'地下道',sn:'雪のほら穴',lv:'溶岩の道',fo:'化石の復元',ky:'鍵の世界'};
const PLC={wa:['荒野の岩場',[1,7,10],'land'],sp:['星の見える発着場',[5,9,10],'land'],to:['通信塔のそば',[3,6,10],'land'],po:['港と波止場',[0,4,8,9],'sea'],ar:['空港のあと地',[1,3,10],'land'],hn:['花畑',[0,2,8,11],'vale'],mk:['月明かりの湖',[4,8,9],'vale'],yk:['雪山のおく',[2,8,11],'vale'],hk:['宝石の洞窟',[5,8,11],'vale'],ma:['街の中',[3,6,10],'land'],ie:['だれかの家のまえ',[0,3,6],'land'],ba:['ひみつ基地のまわり',[3,9,10],'land'],sy:['古い社',[6,7,11],'vale'],se:['海のむこうの神殿',[4,8,11],'isle'],mr:['深い森',[0,2,7],'vale'],hi:['廃墟',[5,6,10],'land'],ho:['星見の丘',[4,8,9],'vale']},
FPL={beast:['草むら','land'],bird:['高い木の上','land'],dragon:['岩山のかげ','land'],ride:['大きな道','land'],hero:['広場','land'],human:['道ばた','land'],nature:['森のはずれ','land'],ghost:['ひと気のない所','land'],mono:['だれかの家のまえ','land'],aya:['うす暗い路地','land'],aqua:['水べ','sea'],bug:['葉っぱのうら','land'],machine:['工場のあと','land'],angel:['日の当たる丘','vale'],demon:['くらがり','land'],god:['古い社','vale'],food:['いいにおいのする方','land'],tool:['道具置き場','land'],cosmo:['星の見える所','vale'],block:['積み石のそば','land'],disas:['空の色がちがう所','land']},
PX={k:['まだ小さくて、よくころぶ','なでると、目を細める','ごはんの時間だけは、まちがえない'],c:['その背中を、みんなが追いかける','ひとりで立つ姿が、いちばん絵になる','勝ったあとも、息ひとつ乱れない'],u:['目をそらしたほうが、負け','足音が、ひとつ多い','写真には、なぜか写らない'],w:['影が見えた時には、もう遅い','大地が、先に逃げだす','ほえると、空の色がかわる'],s:['見あげた人は、しばらく言葉を忘れる','ふれた所から、時間がゆっくりになる','なぜか、なつかしい光がする'],b:['通ったあとに、いい風がのこる','見とれているうちに、日がくれる','思わず、ため息がもれる'],h:['なぜその形になったのかは、だれも知らない','本人は、いたって大まじめ','つっこんだら負け']};
for(const i in SP){const s=SP[i];if(!s.pc){if(s.ds=='b'&&s.f!='aqua')s.pt=s.e=='氷'?'雪のきれいな所':'花畑',s.pz='vale';else if(s.ds=='s'&&s.f!='aqua')s.pt='しずかな遺跡',s.pz='vale';else{s.pt=FPL[s.f][0];if(FPL[s.f][1]!='land'&&s.f!='aqua')s.pz=FPL[s.f][1]}continue}
 const[p,c]=s.pc.split(':'),P=PLC[p];if(!P){s.sdk=p;s.pt='寄り道：'+SDN[p];s.d=`${s.cc}。${PX[s.ds][(s.li+s.k)%3]}。`;for(const w of s.w){const e=W[w].ex,j=e.indexOf(i);if(j>=0)e.splice(j,1)}s.w=[];continue}s.pt=P[0];s.pz=P[2]=='sea'?'':P[2];if(c)s.cn=c;s.d=`${s.cc}。${PX[s.ds][(s.li+s.k)%3]}。`;
 for(const w of s.w){const e=W[w].ex,j=e.indexOf(i);if(j>=0)e.splice(j,1)}s.w=s.r<10?P[1].filter(w=>s.r>=W[w].r[0]-1&&s.r<=W[w].r[1]):[];
 if(!s.k&&!s.w.length)s.w=[P[1].slice().sort((a,b)=>Math.abs(W[a].r[1]-s.r)-Math.abs(W[b].r[1]-s.r))[0]];for(const w of s.w)W[w].ex.push(i)}
Object.assign(SP.ph_ame,{bb:'Lg'});Object.assign(SP.ph_neji,{bb:'Rm'});Object.assign(SP.ph_shiro,{bb:'Sg'});Object.assign(SP.ph_fuda,{bb:'Kd'});Object.assign(SP.ph_shuden,{bb:'Vt'});Object.assign(SP.ph_moe,{bb:'Dg'});Object.assign(SP.lg_kujira,{bb:'Fi'});Object.assign(SP.lg_tako,{bb:'Us'});Object.assign(SP.lg_hou,{bb:'Kt'});Object.assign(SP.lg_ryusei,{bb:'Fk'});
/* 分類をまたぐ進化：[もとの子, 別の姿, 条件] 条件は 0夜 1絆 5先頭で40勝 6実を4個 */
for(const[a,b,c]of[['ノイズの小鬼','電波姫チュウケイア',1],['迎えをまつ影','黒翼の天使ルシエラ',0],['金たてがみの超戦士','重なる戦士フタエ',1],['角かぶりの帝王','破壊神ネムリハテ',5],['ひろいもの名人','金剛姫ディアマンテ',1],['歩く鳥居','瑞獣キリュウ',1],['海賊船ドクロワ','重装潜水艦オルカノス',5],['星間巡航艦レイヴン','可変翼機ソニクス',6],['一本しか立たぬ子','星間放送局キクゾー',0],['瑠璃アゲハ','一夜花ツキミレイ',0],['願い龍コタエル','天空神ホルアーク',6]]){const f=n=>Object.keys(SP).find(i=>SP[i].n==n),x=f(a),y=f(b);if(x&&y&&SP[x].evo&&!SP[y].only)EVB[x]=[...(EVB[x]||[]),{to:y,c,lv:SP[x].evo[1]+3}]}

/* どの世界でも、どの天気・時間でも、その時だけの子に会えるように足す（ver.9.0の子だけ） */
{const N=Object.keys(SP).filter(i=>SP[i].li>545&&SP[i].li<797&&SP[i].cn);W.forEach((w,q)=>{for(const c of 'aenrtygwjlm'){const has=w.ex.filter(i=>SP[i].cn&&!(SP[i].li>796)&&SP[i].cn.includes(c)).length,L=N.filter(i=>{const s=SP[i];return s.cn==c&&!s.w.includes(q)&&s.r<10&&s.r>=w.r[0]-1&&s.r<=w.r[1]&&(s.z<4||q>5)&&(s.z<3||q>1)}).sort((a,b)=>SP[a].w.length-SP[b].w.length||SP[a].no-SP[b].no);for(const i of L.slice(0,Math.max(0,3-has))){SP[i].w.push(q);w.ex.push(i)}}})}
