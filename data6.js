'use strict';
/* なんでもモンスターズ：装備と素材（行を足すだけで増やせる） */
const SAVEV=10;
/* 装備のレアリティ：[名前, 色, 強さ, はじめの特別効果の数] */
const GR=[['通常','#9aa3b2',1,0],['銀','#7f9cc4',1.25,0],['金','#e0a010',1.6,1],['虹','#e85aa8',2.05,2],['黒曜','#4a2f78',2.3,2],['星','#3f58c8',2.3,2],['創世','#ff7a5a',2.9,3]];
const GS={w:'武器',a:'防具',c:'アクセサリー',m:'モンスター装備'};
/* 特別効果：[名前, 1段階の強さ] */
const EF={atk:['援護の威力',6],cut:['ダメージ軽減',2],crit:['援護の会心',5],heal:['毎ターン回復',1],scout:['スカウト率',2],hatch:['卵の孵化',10],shiny:['色ちがい率',14],ride:['ライド速度',6],gold:['お金',10],exp:['けいけんち',5],drop:['素材ドロップ',10],mhp:['HP',5],matk:['こうげき',5],mdef:['まもり',5],mmag:['かしこさ',5],mspd:['すばやさ',5],mel:['得意属性の威力',6]};
const HEF=['atk','cut','crit','heal','scout','hatch','shiny','ride','gold','exp','drop'],MEF=['mhp','matk','mdef','mmag','mspd','mel'];
/* 系統|素材3段階|武器:形|防具:形|アクセ:形|モンスター装備:形:主効果|得意な効果|属性 */
const EQ={},MAT={};
const FTB=`
beast|けものの毛皮,するどい爪,霊獣のたてがみ|獣爪のナックル:fist|毛皮のマント:scarf|肉球のお守り:bell|けもの首輪:belt:matk|atk crit|
bird|ふわふわの羽,風切り羽,天空鳥の尾羽|羽ばたきの弓:bow|羽がさねの服:feather|風見鶏のブローチ:feather|風切りブースター:reactor:mspd|ride crit|風
dragon|竜の牙,飛竜の翼膜,災害竜の鱗|竜牙の剣:sword|竜鱗のよろい:armor|竜の眼のゆびわ:orb|竜爪の首輪:belt:matk|atk crit|火
ride|ちびタイヤ,がんじょうな車輪,伝説のエンジン|アクセルハンマー:hammer|ドライバージャケット:armor|旅人のハンドル:gear|ニトロブースター:reactor:mspd|ride exp|
hero|マントの切れ端,ヒーローのバッジ,伝説のベルト|正義のグローブ:fist|勇気のマント:scarf|変身ベルト:belt|ヒーローの首輪:belt:matk|atk cut|光
human|手ぬぐい,職人の道具,達人の巻物|見習いの木刀:sword|旅人の服:armor|名人のたすき:scarf|訓練のハーネス:belt:mhp|exp scout|
nature|やわらか若葉,古木の枝,世界樹のしずく|若木の杖:staff|葉っぱのポンチョ:leaf|花かんむり:flower|森の首輪:leaf:mhp|heal hatch|土
ghost|ひんやり布,さまよう鎖,冥界のともしび|幽霊ランタン:lantern|透けるローブ:mask|のろいの指輪:skull|たましいの石:crystal:mel|shiny drop|霊
mono|ピカピカのねじ,なつかしい部品,付喪神のかけら|巨大えんぴつ:pencil|ダンボールアーマー:armor|思い出のボタン:coin|ご近所バッジ:coin:mdef|gold drop|
aya|いたずら札,妖しい煙,百鬼の印|いたずらうちわ:fan|かくれみの:umbrella|化かしの葉:leaf|妖気の石:crystal:mel|shiny scout|闇
aqua|ぬれたうろこ,深海の貝がら,海神の真珠|三つまたの槍:trident|うろこの胴着:wave|貝がらのペンダント:pearl|潮の石:crystal:mel|cut heal|水
bug|かたい殻,虹いろの羽,森の王の角|角カブトの槍:horn|殻のよろい:shield|虫の知らせ:bulb|甲虫プロテクター:shield:mdef|crit drop|毒
machine|古い歯車,制御チップ,永久動力炉|電磁レンチ:wrench|スカウトゴーグル:visor|ふかしタイマー:clock|出力ブースター:reactor:matk|scout hatch|鋼
angel|白い羽根,光のわっか,天界の涙|祈りの杖:staff|天使の衣:halo|いやしの鈴:bell|光輪チョーカー:halo:mmag|heal cut|光
demon|小さな角,契約書のきれはし,魔王の爪|小悪魔のフォーク:trident|闇夜のコート:mask|契約の指輪:horn|魔角の首輪:horn:matk|atk shiny|闇
god|ありがたい砂,神殿のかけら,神々の火種|神鳴りの槌:hammer|神官の法衣:sun|開運の鏡:mirror|神気の石:crystal:mel|heal atk|雷
food|ひみつの調味料,とろける素材,伝説のレシピ|鉄のフライパン:pan|コックコート:hat|おいしいお守り:donut|ごちそうの鈴:bell:mhp|scout gold|火
tool|じょうぶな木材,みがいた鋼,匠の設計図|大工の大木づち:hammer|職人エプロン:armor|万能キーホルダー:key|道具ホルダー:gear:mdef|drop gold|鋼
cosmo|星くず,月の石,ブラックホールの芯|流星のブレード:laser|宇宙服:satellite|銀河のコンパス:planet|重力の石:crystal:mel|shiny exp|無
block|四角い土,赤いキューブ,はての結晶|ブロックつるはし:axe|つみきアーマー:wall|四角いルビー:dice|キューブプロテクター:dice:mdef|drop cut|土
disas|あらしの粒,天変の雲,星砕きの破片|嵐断ちの大剣:axe|災いよけの外套:tornado|災害時計:clock|災厄ブースター:reactor:matk|atk drop|闇
`.trim().split('\n');
FTB.forEach((l,fi)=>{const[f,m,w,a,c,mo,e,el]=l.split('|'),M_=m.split(','),E=e.split(' ');M_.forEach((n,t)=>MAT[f+t]={id:f+t,n,f,t,d:`${FAM[f][0]}の${['F〜C','B〜SS','SSS以上'][t]}ランク`});[['w',w],['a',a],['c',c],['m',mo]].forEach(([s,x])=>{const[n,k,main]=x.split(':');EQ[f+'_'+s]={id:f+'_'+s,n,s,k,f,el:el||'',ef:s=='m'?[main]:E,o:fi}})});
/* 特別な素材と、それで作る特製装備：id|素材名|落とす相手(モチーフ/体)|装備名|種類|形|効果|属性 */
`jelly|スライムゼリー|b:S|ぷるぷるアーマー|a|jelly|cut heal|水
fridge|冷却装置|m:fridge icecream|れいとうブレード|w|fridge|atk crit|氷
wheel|電車の車輪|m:train bus|特急ブーツ|c|train|ride ride|
core|鉄ゴーレムの核|b:g k z R|ゴーレムの大盾|a|shield|cut cut|鋼
thunder|雷鳥の羽|m:bolt|雷鳥の弓|w|bow|crit atk|雷
cape|ヒーローのマント|b:h p Y H|はためく赤マント|a|scarf|cut exp|
sushi|まぼろしのネタ|m:sushi onigiri ramen|大将の包丁|w|sushi|gold atk|水
sweet|とろける蜜|m:donut pudding choco icecream jelly|おかしの首飾り|c|donut|scout scout|
vacuum|吸引モーター|m:vacuum washer fan|ナンデモスイコミ|c|vacuum|drop drop|風
phone|光る基板|m:phone tv gamepad camera|未来のスマホ|c|phone|scout shiny|雷
wing|大空の翼|m:plane heli kite balloon|飛行帽|a|plane|ride hatch|風
star|またたく星核|m:star moon sun planet comet|星空のティアラ|c|star|shiny shiny|光
bone|太古の骨|m:bone skull scythe|太古の骨こん棒|w|bone|atk drop|霊
flower|いのちの花弁|m:flower leaf tree mushroom|花束のステッキ|w|flower|heal hatch|土
fang|ギザギザの歯|b:x X|ニヤリ仮面|a|mask|shiny drop|闇
eye|見通す瞳|b:e|千里眼のモノクル|c|eye|scout crit|霊
music|ひびく弦|m:guitar drum trumpet flute bell|勝利のギター|w|guitar|exp atk|雷
sport|汗のしみた球|m:soccerball baseball shoe belt|黄金のシューズ|c|shoe|exp ride|
clock|止まらない秒針|m:clock gear|ふかしの懐中時計|c|clock|hatch hatch|鋼
fire|消えない炎|m:flame volcano chili candle|炎神のたいまつ|w|candle|atk heal|火
ice|とけない氷|m:snow crystal|氷晶の盾|a|crystal|cut crit|氷
book|しゃべるページ|m:book wand staff|賢者の書|w|book|exp shiny|無
crown|王家の金|m:crown coin gem|王さまの冠|a|crown|gold gold|光
cube|完全な立方体|b:K|次元のキューブ|c|dice|drop exp|無`.split('\n').forEach((l,i)=>{const[id,mn,by,n,s,k,e,el]=l.split('|'),[t,v]=by.split(':');MAT['x_'+id]={id:'x_'+id,n:mn,sp:1,t:1,by:t,v:v.split(' '),d:'特別な素材'};EQ['x_'+id]={id:'x_'+id,n,s,k,f:'',x:id,el:el||'',ef:e.split(' '),o:100+i}});
MAT.sai={id:'sai',n:'災いのかけら',t:2,d:'災害級と戦うと手に入る。災害級の配合に使う'};MAT.en={id:'en',n:'縁の結晶',t:2,d:'限定マスターに勝つと手に入る。星砕・創世の配合に使う'};MAT.gen={id:'gen',n:'創世のしずく',t:2,d:'特別ランクの相手、隠しダンジョン、マスターリーグ'};
const XM=Object.values(MAT).filter(m=>m.sp),xmOf=s=>s.xp?[MAT.x_kira]:s.g?XM.filter(m=>m.v.includes(m.by=='b'?s.b:s.mo)):[],mtOf=s=>s.f+(s.r<4?0:s.r<8?1:2);
/* 作るのに必要な素材：段階0〜2（特製は段階なし） */
const NEEDM=(q,t)=>q.x?{['x_'+q.x]:q.nk||4}:{[q.f+t]:[3,3,3][t],...(t?{[q.f+(t-1)]:3}:{})};
const CRR=(q,t)=>{const hi=['disas','demon','ghost','aya'].includes(q.f)||q.x=='fang'||q.x=='bone'?4:5;return q.x?[[1,30],[2,45],[3,20],[hi,5]]:[[[0,64],[1,32],[2,4]],[[1,40],[2,48],[3,12]],[[2,40],[3,38],[hi,22]]][t]};
/* 装備ガチャ：[名前, 説明, メダル, 種類, 出る割合, 色, 開いているか] */
const EGC={
qh:['通常装備ガチャ','きみの武器・防具・アクセサリー',5,'wac',[38,32,20,7,1.5,1.5,0],'#3f6fd0'],
qm:['モンスター装備ガチャ','首輪・よろい・ブースター・属性石',5,'m',[38,32,20,7,1.5,1.5,0],'#5f9a45'],
qz:['素材ガチャ','クラフト素材・強化石・限界の結晶',4,'z',[],'#a8703a'],
qx:['災害装備ガチャ','黒曜・星が出やすい。土日と毎月25日から月末だけ',10,'wacm',[0,14,40,18,14,14,0],'#2a2438',1]};
const PITY=40;
QS.push(['はじめての鍛冶','装備を1つ作る','craft',1,300,'ore9'],['一人前の鍛冶師','装備を15個作る','craft',15,8000,'geq2'],['伝説の鍛冶師','装備を50個作る','craft',50,60000,'geq3'],['みがけば光る','装備を10回強化する','enh',10,1500,'ore9'],['限界のむこう','装備の★を5回ふやす','star',5,15000,'geq3'],['先頭に立つ人','主人公レベル20になる','hlv',20,3000,'geq2'],['伝説のマスター','主人公レベル60になる','hlv',60,50000,'geq3'],['素材コレクター','素材を40種類見つける','mats',40,20000,'geq2'],['装備コレクター','装備を60種類手に入れる','eqs',60,60000,'geq3']);
