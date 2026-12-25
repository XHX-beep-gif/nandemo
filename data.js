'use strict';
/* なんでもモンスターズ：データ */
const FAM={beast:['けもの','#e0894a',[1.1,1.15,1,.75,1.05]],bird:['つばさ','#4aa8e0',[.9,1,.85,1,1.3]],dragon:['ドラゴン','#d8503f',[1.1,1.1,1.05,1.1,.85]],ride:['のりもの','#6b7a99',[1.15,1.1,1.25,.6,.95]],hero:['ヒーロー','#f0b21f',[1,1.2,1,.9,1.1]],human:['ニンゲン','#e07a9a',[.95,1,.95,1.15,1.05]],nature:['しぜん','#58a852',[1.2,.95,1.1,1,.8]],ghost:['オバケ','#7a68b8',[.9,.9,.85,1.25,1.15]],mono:['モノ','#2ba79a',[1.1,.95,1.15,1.05,.8]]};
const RANK=['F','E','D','C','B','A','S','SS'],SIZE=['','S','M','ギガ','超ギガ'];
const EL={火:['#f0562e','風'],風:['#3fae6a','雷'],雷:['#e8b010','水'],水:['#2f8fe0','火'],光:['#f2c94c','闇'],闇:['#6a4fa3','光']};
// id|名前|系統|ランク|サイズ|属性|とくぎ|ひとこと
const SP={};`
poteneko|ポテネコ|beast|0|1|風|fist|じゃがいもみたいに丸い。どこでも寝る。
mosainu|モサイヌ|beast|1|1|火|ram|毛の中にだいじな骨を37本かくしている。
haritama|ハリタマ|beast|1|1|雷|volt|さわるとパチッとくる。冬はとくにすごい。
tsunousa|ツノウサ|beast|2|1|光|light|ツノが光る夜は、いいことがあるらしい。
iwaguma|イワグマ|beast|2|2|水|earth|せなかの岩は、じつはシャンプーをさぼった毛。
yoroisai|ヨロイサイ|beast|3|2|火|guard|まっすぐしか走れない。曲がるのは気合い。
raioneon|ライオネオン|beast|4|2|雷|volt|たてがみが夜の街でいちばんまぶしい。
gekkouru|ゲッコウルフ|beast|5|2|闇|dark|月のかけらを飲みこんで、影を走れるようになった。
mantower|マンモスタワー|beast|6|3|水|earth|せなかに小さな展望台があり、予約は3年待ち。
shimagame|シマガメサマ|beast|7|4|水|heal|こうらの上に村がある。村人は動いていると知らない。
piyoball|ピヨボール|bird|0|1|風|wind|飛べないけど、ころがるのは一流。
fuwatsuba|フワツバメ|bird|1|1|風|buff|雲をちぎって巣を作る。
meganefuku|メガネフクロ|bird|1|1|闇|hex|本が好き。昼に読むので目が悪くなった。
kitsutsuki|ビリツツキ|bird|2|1|雷|volt|つついた木が、なぜか充電される。
penginja|ペンギンジャー|bird|2|1|水|sword|氷の上なら足音ゼロ。陸ではぺたぺた。
kazetaka|カゼタカ|bird|3|2|風|wind|急降下の速さは、本人もこわいらしい。
kujaqueen|クジャクイーン|bird|4|2|光|light|羽を広げると、だいたいの敵が拍手する。
fenicle|フェニクル|bird|5|3|火|fire|燃えつきるたび、少しだけおしゃべりになる。
sorakujira|ソラクジラ|bird|6|3|水|water|雲の上を泳ぐ。本人は鳥だと言いはる。
auroraroc|オーロラロック|bird|7|4|光|light|はばたくと空の色が変わる、空の女王。
chibidoran|チビドラン|dragon|0|1|火|fire|火をふく練習中。だいたいケムリになる。
tokagero|トカゲロウ|dragon|1|1|風|fist|まひるの道でゆらゆらしているのは、たぶんこの子。
awaryu|アワリュウ|dragon|1|1|水|water|口からシャボン玉。割れるとちょっと痛い。
sabodora|サボドラ|dragon|2|1|風|guard|水をあげると、よろこんでトゲをのばす。
haneliza|ハネリザード|dragon|2|2|火|wind|羽がじまん。着地はへた。
yoroiryu|ヨロイリュウ|dragon|3|2|水|guard|うろこを1まい落とすと、鍋がひとつ作れる。
twindra|ツインドラコ|dragon|4|2|雷|volt|右の頭はあまい物、左の頭はからい物が好き。
gigantzau|ギガントザウル|dragon|5|3|火|ram|くしゃみで丘がひとつ消えたことがある。
shinkairyu|シンカイリュウ|dragon|6|3|水|water|海の底で1000年、だれかを待っていた。
omegadrag|オメガドラグナ|dragon|7|4|闇|dark|世界の終わりを見て、あきたので帰ってきた。
katakart|カタカタカート|ride|0|1|風|ram|ネジが2本たりないが、元気は100本分。
scootaro|スクータロー|ride|1|1|風|buff|信号はぜったい守る。青になるとほえる。
minibus|ミニバスくん|ride|1|1|光|heal|だれも乗ってないと、さびしくて歌う。
dumpdon|ダンプどん|ride|2|2|火|earth|土を運ぶのが生きがい。花だんは避ける。
patrol9|パトロール9|ride|2|2|雷|guard|悪いことを見つけるとサイレンが止まらない。
hoverkun|ホバーマンタ|ride|3|2|水|water|地面も海もすべる、エイ型ホバークラフト。
jetton|ジェットン|ride|4|2|風|wind|音より速いので、あいさつが後から届く。
gigashovel|ギガショベル|ride|5|3|火|earth|ひとすくいで池ができる。
auroraexp|オーロラ特急|ride|6|3|雷|volt|星と星のあいだを1日3本。遅れたことはない。
dodecania|戦艦ドデカニア|ride|7|4|水|gun|大きすぎて、曲がり終わるころには次の日。
minarai|みならいヒーロー|hero|0|1|光|fist|変身ポーズだけは、もうかんぺき。
maskpost|マスクドポスト|hero|1|1|火|sword|手紙と平和をとどける。顔はふうとう製。
speedgirl|スピードガール|hero|1|1|風|buff|ちこくしそうな日ほど強くなる。
burgerman|バーガーマン|hero|2|1|火|fire|おなかがすいた子の前にあらわれる。
trampoline|トランポリンボーイ|hero|2|1|雷|fist|ジャンプの高さは、その日の気分しだい。
neongirl|ネオンガール|hero|3|1|光|light|暗い路地は、わたしがぜんぶ照らす。
capgocha|キャプテンゴチャ|hero|4|2|雷|gun|武器が多すぎて、どれを使うか毎回なやむ。
megatonlady|メガトンレディ|hero|5|2|火|fist|力の加減がむずかしく、ドアは月に10枚こわす。
gachidar|超合体ガチダー|hero|6|3|雷|gun|5体合体。ただし右足の子がよく寝坊する。
giantpeace|ジャイアントピース|hero|7|4|光|heal|立っているだけで、けんかが終わる。
tabibito|たびびと|human|0|1|風|buff|地図をさかさに持って3年。
cookman|まんぷくコック|human|1|1|火|heal|味見のしすぎで、夕ごはんが入らない。
gakusei|ねぼうの学生|human|1|1|雷|hex|1時間目の先生の顔を、まだ知らない。
daiku|だいくのリン|human|2|1|火|earth|家も船も秘密基地も、3日で建てる。
soccer|サッカー番長|human|2|1|風|ram|あいさつがわりにシュートをうつ。
rockstar|ロックスター|human|3|1|雷|volt|アンプの音量は、いつも最大のひとつ上。
hacker|けんじゃプログラマー|human|4|1|闇|hex|魔法とバグの区別は、もうついていない。
princess|おうじょアリア|human|5|1|光|light|城をぬけだした回数、じつに412回。
tencho|伝説の店長|human|6|1|水|heal|クレームを笑顔ひとつで感謝に変える。
zero|ゼロ|human|7|1|闇|dark|世界をぜんぶ同じにしようとした男。
happan|ハッパン|nature|0|1|風|heal|日なたにいると、ちょっとずつふえる。
kasakinoko|カサキノコ|nature|1|1|闇|hex|雨の日は、ほかの子に傘をかしてあげる。
koroishi|コロイシ|nature|1|1|火|earth|坂道に弱い。いろんな意味で。
togesabon|トゲサボン|nature|2|1|水|guard|だきしめてほしい。だれも来ない。
yukidaruman|ユキダルマン|nature|2|1|水|water|夏は冷蔵庫でバイトしている。
magmarock|マグマロック|nature|3|2|火|fire|おこると体温が900度あがる。
himawariking|ヒマワリキング|nature|4|2|光|light|太陽とにらめっこして、まだ負けなし。
morinonushi|モリノヌシ|nature|5|3|風|earth|歩くだけで、うしろに森ができる。
kazangolem|カザンゴーレム|nature|6|3|火|fire|頭の火山は、照れると噴火する。
planetpo|プラネッポ|nature|7|4|風|earth|まだ小さい星の赤ちゃん。それでも大きい。
fuwaoba|フワオバ|ghost|0|1|闇|dark|おどろかすつもりが、先におどろく。
rousokun|ロウソクン|ghost|1|1|火|fire|ふーっとしないでください。
kabochan|カボチャン|ghost|1|1|闇|drain|10月だけ、すごく人気者。
kagamioba|カガミオバケ|ghost|2|1|光|hex|うつった人より、ちょっとだけ美人にする。
honedancer|ホネダンサー|ghost|2|1|闇|sword|激しくおどると、パーツが2、3個とぶ。
yorucurtain|ヨルノカーテン|ghost|3|2|闇|hex|さわると、そこだけ夜になる。
pieron|マヨナカピエロン|ghost|4|2|雷|drain|笑い声は、なぜかうしろから聞こえる。
yureisen|ユウレイ船モヤモヤ|ghost|5|3|水|drain|霧のなかで迷って、もう200年。
mugeneye|ムゲンノメ|ghost|6|3|闇|hex|目が合うと、昨日の夕飯までばれる。
nightgate|ナイトメアゲート|ghost|7|4|闇|dark|開くと、だれかの悪い夢につながっている。
purupurin|プルプリン|mono|0|1|光|guard|ゆらすと、しばらくゆれつづける。
toaston|トーストン|mono|1|1|火|fire|きつね色の自分がいちばん好き。
mezamachin|メザマシン|mono|1|1|雷|volt|朝6時に、ぜったい鳴る。休みの日も。
televin|テレビン|mono|2|1|雷|hex|チャンネルを変えると、性格も変わる。
icecrin|アイスクリン|mono|2|1|水|water|あつい戦いは苦手。本当に苦手。
reizokong|レイゾウコング|mono|3|2|水|fist|おなかをあけると、つめたいジュースが入っている。
pianole|ピアノール|mono|4|2|光|buff|きげんがいいと勝手に鳴る。わるいと低音。
cakecastle|ケーキキャッスル|mono|5|3|光|heal|王さまは、いちごの部屋に住んでいる。
capsuleking|カプセルキング|mono|6|3|火|gun|中から何が出るかは、本人も知らない。
nandemobox|ナンデモボックス|mono|7|4|闇|buff|なんでも入る。なんでも出る。返品はできない。
gochamaze|ゼロ・ゴチャマゼ|mono|7|4|闇|dark|ぜんぶを同じにした結果、ぜんぶがまざった姿。
`.trim().split('\n').forEach((l,i)=>{const [id,n,f,r,z,e,t,d]=l.split('|');SP[id]={id,n,f,r:+r,z:+z,e,t,d,no:i+1}});
// とくぎ [名前,種類(p物理 m魔法 h回復 b補助),威力,MP,全体?,属性,おまけ]
const TH=[2,9,20,36,56];
const TR={
fire:['ほのお',[['ヒバナ','m',1.3,3,0,'火'],['ファイアレイン','m',.78,7,1,'火'],['火の玉ラッシュ','m',.62,9,0,'火',{hit:4}],['バーニングウェーブ','m',1.15,14,1,'火'],['プロミネンス','m',1.75,26,1,'火']]],
water:['みず',[['アクアボール','m',1.3,3,0,'水'],['にわか雨','m',.78,7,1,'水'],['フリーズキス','m',1.7,9,0,'水',{st:['stun',.35]}],['ビッグウェーブ','m',1.15,14,1,'水'],['ディープブルー','m',1.75,26,1,'水']]],
wind:['かぜ',[['エアカッター','p',1.3,3,0,'風'],['つむじダンス','m',.78,7,1,'風'],['ツバメがえし斬り','p',.95,8,0,'風',{hit:2}],['スカイストーム','m',1.15,14,1,'風'],['天空スパイラル','p',1.7,24,1,'風']]],
volt:['いかずち',[['ビリビリ','m',1.3,3,0,'雷'],['スパークネット','m',.75,7,1,'雷',{st:['stun',.15]}],['ライトニングパンチ','p',2,9,0,'雷'],['サンダーフェス','m',1.12,14,1,'雷'],['ギガボルトライブ','m',1.7,25,1,'雷',{st:['stun',.2]}]]],
light:['ひかり',[['キラリ','m',1.3,3,0,'光'],['まぶしい笑顔','m',.7,7,1,'光',{db:['atk',.8]}],['シャインアロー','m',2,9,0,'光'],['スターシャワー','m',1.15,14,1,'光'],['夜明けのビッグバン','m',1.75,27,1,'光']]],
dark:['やみ',[['くらやみ玉','m',1.3,3,0,'闇'],['影ふみ','m',.72,7,1,'闇',{db:['spd',.75]}],['ダークファング','p',1.9,9,0,'闇',{st:['poison',.4]}],['ブラックホール','m',1.18,15,1,'闇'],['世界がおわる夜','m',1.8,28,1,'闇']]],
heal:['いやし',[['なでなで','h',1.5,4,0],['みんなでおやつ','h',1,9,1],['おきてコール','h',.5,14,0,0,{rev:1}],['ぽかぽかタイム','h',1.7,18,1],['大満腹パーティ','h',2.6,30,1,0,{cure:1}]]],
buff:['おうえん',[['がんばれコール','b',0,4,1,0,{up:['atk',1.3]}],['いそげコール','b',0,5,1,0,{up:['spd',1.35]}],['かたまれコール','b',0,6,1,0,{up:['def',1.4]}],['ひらめきコール','b',0,8,1,0,{up:['mag',1.4]}],['スタンディングオベーション','b',0,18,1,0,{upAll:1.3}]]],
hex:['いたずら',[['くすぐる','m',.7,3,0,0,{db:['def',.7]}],['どくどくジュース','m',.6,6,1,0,{st:['poison',.6]}],['おやすみウェーブ','m',.4,9,1,0,{st:['sleep',.4]}],['やる気どろぼう','m',.8,12,1,0,{db:['atk',.7]}],['システムエラー','m',1.3,22,1,0,{st:['stun',.35]}]]],
sword:['けんぎ',[['スパッと斬り','p',1.35,2,0],['二連斬り','p',.85,5,0,0,{hit:2}],['なぎはらい','p',.85,8,1],['かぶと割り','p',2.1,11,0,0,{db:['def',.7]}],['流星百裂斬','p',.75,20,0,0,{hit:6}]]],
fist:['かくとう',[['ワンツー','p',.75,2,0,0,{hit:2}],['ロケット頭突き','p',1.7,5,0],['ぐるぐるキック','p',.85,8,1],['ばくれつパンチ','p',.6,11,0,0,{hit:5}],['超ド級アッパー','p',3.6,22,0]]],
ram:['とっしん',[['ドーン','p',1.4,2,0],['ころがりタックル','p',1.6,5,0,0,{st:['stun',.2]}],['まきこみ走り','p',.88,8,1],['フルスロットル','p',2.5,12,0],['最終暴走列車','p',1.8,24,1]]],
guard:['まもり',[['ふんばる','b',0,2,0,0,{up:['def',1.7],self:1}],['おとりになる','b',0,4,0,0,{taunt:1,up:['def',1.35],self:1}],['カウンターボディ','p',1.7,7,0],['みんなのカベ','b',0,12,1,0,{up:['def',1.7]}],['鉄壁プレス','p',1.5,20,1,0,{up:['def',1.4]}]]],
drain:['すいとり',[['ちゅーちゅー','m',1.05,4,0,0,{dr:.5}],['つまみぐい','p',1.35,6,0,0,{dr:.5}],['みんなからちょっとずつ','m',.7,10,1,0,{dr:.35}],['元気どろぼう','m',2,13,0,0,{dr:.6}],['まんぷくブラック','m',1.4,25,1,'闇',{dr:.4}]]],
earth:['だいち',[['石なげ','p',1.35,2,0],['地ならし','p',.82,7,1],['岩おとし','p',1.95,8,0,0,{st:['stun',.2]}],['グランドシェイク','p',1.2,14,1],['隕石プレゼント','p',1.8,26,1]]],
gun:['ほうげき',[['パチンコ玉','p',.72,3,0,0,{hit:2}],['スモーク弾','p',.65,6,1,0,{db:['spd',.75]}],['ロケットパンチ','p',2,9,0],['ミサイルパレード','p',.62,14,0,0,{hit:6,rnd:1}],['オールウェポン','p',1.75,26,1]]]};
for(const t in TR)TR[t][1]=TR[t][1].map(([n,k,p,mp,all,el,x])=>({n,k,p,mp,all:!!all,el:el||'',x:x||{}}));
// 特別な配合（親の順番は自由）。ボスもここで手に入る
const REC=`mantower:iwaguma+gigashovel,sorakujira:fenicle+hoverkun,shinkairyu:gigantzau+sorakujira,auroraexp:gigashovel+jetton,gachidar:megatonlady+gigashovel,tencho:princess+cookman,kazangolem:morinonushi+magmarock,mugeneye:yureisen+hacker,capsuleking:cakecastle+televin
shimagame:mantower+shinkairyu,auroraroc:sorakujira+kujaqueen,omegadrag:shinkairyu+mugeneye,dodecania:auroraexp+yureisen,giantpeace:gachidar+princess,zero:tencho+mugeneye,planetpo:kazangolem+mantower,nightgate:mugeneye+gekkouru,nandemobox:capsuleking+tencho,gochamaze:zero+nandemobox
burgerman:minarai+cookman,maskpost:minarai+scootaro,yukidaruman:awaryu+happan,honedancer:fuwaoba+soccer,televin:mezamachin+gakusei,icecrin:purupurin+awaryu,patrol9:minibus+minarai,penginja:piyoball+tabibito,sabodora:chibidoran+togesabon,yureisen:yorucurtain+hoverkun,reizokong:iwaguma+icecrin,neongirl:speedgirl+kitsutsuki,rockstar:gakusei+haritama,cakecastle:pianole+icecrin,twindra:haneliza+haritama,hacker:rockstar+televin,megatonlady:capgocha+daiku,morinonushi:himawariking+kasakinoko,fenicle:kujaqueen+toaston,gekkouru:raioneon+yorucurtain,jetton:kazetaka+scootaro,princess:neongirl+pianole,pieron:honedancer+trampoline,gigashovel:dumpdon+capgocha,gigantzau:yoroiryu+twindra`.split(/[,\n]/).map(s=>{const[c,p]=s.split(':'),[a,b]=p.split('+');return{c,a,b}});
// 世界
const W=[
{n:'はじまり平原',g:'#8fce5a',g2:'#76b848',sky:['#3fa9f0','#d9f3ff'],pr:'tree',lv:[2,6],r:[0,1],boss:['yoroisai'],blv:9,ex:['poteneko','piyoball','happan','minarai','tabibito','mosainu','kasakinoko','purupurin']},
{n:'ジャンク砂漠',g:'#e6bd72',g2:'#d3a55b',sky:['#e08a4a','#ffe6b0'],pr:'junk',lv:[9,13],r:[1,2],boss:['gigashovel','scootaro'],blv:15,ex:['katakart','scootaro','koroishi','togesabon','dumpdon','daiku','tokagero','mezamachin']},
{n:'スイーツ雪原',g:'#f4f0f6',g2:'#e8cfdc',sky:['#8ac6ee','#fff0f4'],pr:'candy',lv:[16,21],r:[1,3],boss:['cakecastle','icecrin'],blv:23,ex:['icecrin','yukidaruman','penginja','toaston','burgerman','iwaguma','cookman','awaryu']},
{n:'ネオンシティ',g:'#4b5570',g2:'#5c6888',sky:['#101b3f','#e0567a'],pr:'city',lv:[23,28],r:[2,4],boss:['gachidar','neongirl'],blv:32,ex:['speedgirl','patrol9','televin','rockstar','trampoline','neongirl','capgocha','raioneon']},
{n:'しんかいガーデン',g:'#2f8f95',g2:'#247a84',sky:['#06304f','#2a9db0'],pr:'coral',lv:[31,36],r:[3,5],boss:['shinkairyu','hoverkun'].slice(0,1),blv:41,ex:['hoverkun','yoroiryu','kagamioba','yorucurtain','reizokong','pieron','kujaqueen','hacker']},
{n:'ゼロの空白',g:'#d9dde6',g2:'#c3c9d6',sky:['#1b1d2b','#c9d0e0'],pr:'cube',lv:[39,45],r:[4,5],boss:['zero','nightgate'].slice(0,1),blv:50,ex:['jetton','twindra','megatonlady','gekkouru','himawariking','princess','fenicle','morinonushi']}];
// 物語  話す人:n=ナビ(コトリ型ドローン「ピコ」) z=ゼロ h=主人公は無言
const ST=[
{in:[['ピコ','おきた？ここは空にうかぶ「ゴチャ大陸」。動物も、車も、ヒーローも、プリンも、みんないっしょに暮らしてるんだ。'],['ピコ','ぼくはナビのピコ。きみは今日から、どんな相手とも仲間になれる「リンカー」だよ！'],['ピコ','でも最近、世界の色を消してまわるヤツがいるんだ。3つの「カラーピース」を集めて、ボスの門をひらこう！']],pre:[['ピコ','うわっ、ヨロイサイが暴れてる！体が白くなりかけてる……だれかに色をぬかれたんだ！']],post:[['ピコ','色がもどった！やっぱり、ひとりでも多く仲間がいるほうが強いね。'],['？？？','……にぎやかだな。だから世界は、いつまでもまとまらない。'],['ピコ','いまの声、だれ……？となりのジャンク砂漠へ追いかけよう！']]},
{in:[['ピコ','ここはジャンク砂漠。すてられた乗り物たちが、第二の人生を楽しんでる場所だよ。'],['ピコ','Mサイズ以上の仲間がいれば「のる」で背中に乗れるよ。すっごく速い！']],pre:[['ギガショベル','ガガ……オナジ形ニ、ホリナオス……ゼンブ、オナジ、穴……'],['ピコ','ギガサイズだ！3枠ぶんの大きさだよ。気をつけて！']],post:[['ギガショベル','ガガ……オレ、もう花だんを ほらなくていいのカ？'],['ピコ','よかった……。色をうばったのは「ゼロ」っていう男らしい。次は雪原だ！']]},
{in:[['ピコ','スイーツ雪原！雪がぜんぶ粉ざとうなんだ。食べすぎ注意だよ。'],['ピコ','そろそろ配合してみた？親2体の力をうけつぐから、レベル1からでもぐんぐん育つよ。']],pre:[['ケーキキャッスル','味がしない……なにを食べても、同じ味なのじゃ……！']],post:[['ケーキキャッスル','おお、いちごの味がもどった！お礼にこの話をしよう。ゼロは昔、リンカーだったのじゃ。'],['ピコ','えっ。ぼくたちと同じ……？']]},
{in:[['ピコ','ネオンシティ、ヒーローと人間の街だよ。でも……みんな同じ顔で、同じ方向に歩いてる。'],['ネオンガール','あなたたち、色が残ってるのね！お願い、ガチダーを止めて！']],pre:[['ガチダー','5人デヒトツ。ヒトツナラ、ケンカシナイ。ゼロガ、ソウ言ッタ。'],['ピコ','ちがうよ！ケンカしても合体できるから、ガチダーはかっこいいんだ！']],post:[['ガチダー','……右足ガ、マタ寝坊シテル。フフ。コレデイイ。'],['ゼロ','なぜだ。みんなバラバラだから傷つく。私の仲間も、そうして去っていった。']]},
{in:[['ピコ','海の底なのに息ができる！しんかいガーデンの空気は、サンゴが作ってるんだって。'],['ピコ','ここには、ゼロの最初の相棒がいるらしい……。']],pre:[['シンカイリュウ','……おまえも、あの子と同じ目をしている。ならば、力をしめせ。']],post:[['シンカイリュウ','あの子は、けんかした仲間とわかれたまま、ひとりで世界を直そうとした。'],['シンカイリュウ','たのむ。あの子に「ちがっていい」と、伝えてくれ。']]},
{in:[['ピコ','ここがゼロの空白……色も、音も、なんにもない。'],['ピコ','だいじょうぶ。ぼくたち、こんなにバラバラで、こんなに強いもん！']],pre:[['ゼロ','よく来た。きみの仲間は、形も大きさもめちゃくちゃだな。'],['ゼロ','そのめちゃくちゃが、いつかきみを傷つける。その前に、私がひとつにしてやろう。']],mid:[['ゼロ','なぜだ……なぜ力が合わさる！？　ならば、私がすべてを、ひとつに――！'],['ピコ','超ギガサイズ！？　いろんな子が、むりやり混ざっちゃってる……！']],post:[['ゼロ','……混ざっても、同じには、ならなかったな。'],['シンカイリュウ','おかえり。待ちくたびれて、うろこが3まい落ちたぞ。'],['ピコ','世界に色がもどった！ゼロも、ちょっと笑ってる！'],['ピコ','ここからは自由だよ。SSランクの配合、ずかんの完成、勝ち抜きの新記録。ぜーんぶやっちゃおう！']]}];
const CPU=[['ホップ','はじめたばかり。すきな子だけ連れてくる',-.12],['ミランダ','サイズ大好き。大きい子が多め',0],['ドクター・ネジ','のりものとモノのコレクター',.05],['ナギサ','属性をそろえてくる技巧派',.12],['チャンピオン・オルガ','ゴチャ大陸の王者。手かげんなし',.28]];
