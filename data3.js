'use strict';
/* なんでもモンスターズ：追加データその2（アヤカシ系・進化する仲間・SSS/X/Z） */
// ランクは F〜SS → SSS → X → Z の一本道。嵐・天変・星砕・創世は別枠の「災害級」
for(const k in SP)if(SP[k].r>7)SP[k].r+=3;
RANK.splice(8,0,'SSS','X','Z');RKC.splice(8,0,'#c21f6a','#1f9fd8','#111827');RKD.splice(8,0,'','','');
const DIS=11,rkL=r=>r<DIS?RANK[r]+'ランク':RANK[r]+'級',pwr=s=>s.r<DIS?s.r:s.r-2;
FAM.aya=['アヤカシ','#c0508f',[1,1,.95,1.15,1.1]];
`kagikakushi|カギカクシ|aya|0|1|闇|hex|急いでいる朝ほど、カギをじょうずにかくす。
judengire|ジュウデンギレ|aya|1|1|雷|drain|残り1%からが本番だと思っている。
katakutsu|カタッポソックス|aya|1|1|水|wind|くつ下が片方だけ消えるのは、この子の家出。
nidonerin|ニドネリン|aya|2|1|光|hex|「あと5分」とささやいて、1時間もっていく。
atomawashi|アトマワシ|aya|2|1|風|guard|やる気はある。明日から。
nagagutsu|アメフラシブーツ|aya|2|1|水|water|傘をわすれた日にかぎって、うれしそうに歩く。
tsuchioni|ツウチオニ|aya|3|1|雷|volt|夜中にピコンと鳴らして、おどろく顔を集めている。
wasuren|ワスレンボ|aya|3|1|闇|buff|なにをしに来たか思い出せない。でも楽しそう。
nodojiman|ノドジマン|aya|4|1|火|light|おふろ場でうたうと、サビだけハモってくれる。
oyatsuyasha|ヨナカノオヤツ|aya|4|2|火|fire|夜11時のおなかのすき具合は、だいたいこの子のせい。
shimekiri|シメキリ大王|aya|5|2|火|sword|近づくほど大きくなる。すぎると急にやさしい。
bakepon|バケポン支配人|aya|5|2|風|hex|化けるのは得意。ただし、しっぽのしまい忘れが多い。
yakoubus|百鬼夜行バス|aya|6|3|闇|ram|終点は朝。のりすごすと昼。
kuukinushi|クウキノヌシ|aya|7|2|風|wind|その場の空気をぜんぶにぎっている。本人は読めない。
kagenoshacho|カゲノ社長|aya|8|2|闇|dark|なやみごとの会社をひとつにまとめた、やり手のアヤカシ。
amanoking|アマノジャクオー|aya|10|3|闇|star|「仲間にならない」と言ったら、なりたいという意味。
matchmole|マッチモル|beast|1|1|火|fire|頭の火で地面の下を照らす。くしゃみをすると消える。
lantamole|ランタモル|beast|3|1|火|fire|迷子を見つけると、いちばん明るくなる。
toudaimole|トウダイモール|beast|5|3|火|light|地面からぬっと出て、船も飛行機も家まで送る。
takocup|タコップ|nature|1|1|水|water|コップの中がいちばん落ちつく。飲まないであげて。
yakandako|ヤカンダコ|nature|3|1|水|fire|わいてくると、足がピーッと鳴る。
onsenkraken|オンセンクラーケン|nature|5|3|水|heal|つかった人はみんな友だち。そのまま温泉街になった。
tanekoro|タネコロリス|bird|1|1|風|wind|しっぽの種で、3秒だけ飛べる。
propelis|プロペラリス|bird|3|1|風|wind|木の実を空輸する、森の宅配便。
fushario|フウシャリオ|bird|5|3|風|star|しっぽの風車で、村ひとつぶんの電気を作る。
mamekata|マメデンデン|mono|1|1|雷|volt|こわがると、からの電球がぱちぱちする。
dendenlamp|デンデンランプ|mono|3|1|雷|light|本を読むときに、横にいてほしい。
shandemai|シャンデリマイマイ|mono|5|3|雷|light|せなかで舞踏会がひらける、歩くお屋敷。
mayubon|マユボン|ghost|1|1|闇|guard|中でなにになるか、本人もまだ迷っている。
yorugaga|ヨルガガ|ghost|3|1|闇|hex|月の光をあつめて、寝ている子の枕もとに置く。
tsukiyohime|ツキヨノジョオウ|ghost|5|2|闇|star|はねの模様は、ゆうべ見た夢の地図。
perawan|ペラワン|mono|1|1|光|ram|紙きれみたいにうすいが、友情はぶあつい。
oridog|オリドッグ|mono|3|1|光|sword|折り目がつくほど強くなる。水たまりは回り道。
paperdragon|ペーパードラゴン|dragon|5|2|光|ryu|千回折られてドラゴンになった。最初のしわが宝物。
bigpanda|ビッグバンパンダ|beast|8|3|闇|star|笹を食べたつもりが、星をひとつ食べていた。
asatori|アサヲツレテクル|bird|8|3|光|light|この鳥が鳴くまで、世界は朝を待っている。
prisma|ダイヤ竜プリズマ|dragon|8|3|光|ryu|光をわけあうと、にじになると知っている。
zenbunose|特装車ゼンブノセ|ride|8|3|火|gun|はしごも、クレーンも、カフェものせた夢の車。
hajimari|はじまりのヒーロー|hero|8|1|光|fist|最初に「だいじょうぶ？」と言った、名もなき人。
futsuu|宇宙一ふつうの人|human|8|1|風|buff|なんでもふつう。それを一生つづけた、すごい人。
fourseason|フォーシーズン|nature|8|3|風|earth|体の四方に、春夏秋冬がひとつずつ住んでいる。
masquerade|マスカレード伯爵|ghost|8|1|闇|drain|仮面は百枚。素顔のほうが、ずっとかわいい。
omochashogun|おもちゃばこ将軍|mono|8|2|雷|gun|かたづけられるたびに、強くなって帰ってくる。
gingacat|銀河ネコ・ミルキー|beast|9|2|水|star|のびをすると天の川が広がる。だいたい寝ている。
wormdragon|ワームホール竜|dragon|9|4|闇|ryu|首としっぽが、別の銀河にある。
kinougou|タイムマシン・キノウ号|ride|9|3|雷|star|きのうのおやつを取りに行って、毎回しかられる。
omurice|究極のオムライス|mono|9|3|火|heal|ひとくちで、いちばん幸せだった日を思い出す。
lastjustice|ラスト・エール|hero|9|2|水|buff|たおれた人の数だけ、声援を力にかえる。
kimeran|オールスター・キメラン|beast|10|4|火|ram|みんなのいいところを、ひとつずつもらった。
finale|グランドフィナーレ|hero|10|3|光|star|物語のいちばんいいところで、かならず来る。
`.trim().split('\n').forEach((l,i)=>{const [id,n,f,r,z,e,t,d]=l.split('|');SP[id]={id,n,f,r:+r,z:+z,e,t,d,no:149+i}});
`mothergaia|マザー・ガイアナ|nature|10|4|水|heal|星がつかれた夜は、ひざまくらをしてくれる。
zcube|ゼット・キューブ|mono|10|2|雷|star|最後の文字の、そのまた先をさがしている立方体。`.split('\n').forEach((l,i)=>{const [id,n,f,r,z,e,t,d]=l.split('|');SP[id]={id,n,f,r:+r,z:+z,e,t,d,no:199+i}});
/* 進化：[もと, さき, レベル] */
[['matchmole','lantamole',14],['lantamole','toudaimole',32],['takocup','yakandako',14],['yakandako','onsenkraken',32],['tanekoro','propelis',14],['propelis','fushario',32],['mamekata','dendenlamp',14],['dendenlamp','shandemai',32],['mayubon','yorugaga',14],['yorugaga','tsukiyohime',32],['perawan','oridog',14],['oridog','paperdragon',32]].forEach(([a,b,l])=>{SP[a].evo=[b,l];SP[b].from=[a,l]});
REC.push(...`yakoubus:shimekiri+minibus,kuukinushi:yakoubus+gorogoro,kagenoshacho:kuukinushi+zero,amanoking:kagenoshacho+finale,bigpanda:shimagame+aurorafox,asatori:auroraroc+sage10,prisma:aurum+crystalgo,zenbunose:dodecania+gachidar,hajimari:giantpeace+minarai,futsuu:zero+gakusei,fourseason:planetpo+yakoubus,masquerade:nightgate+pieron,omochashogun:nandemobox+capsuleking,gingacat:bigpanda+asatori,wormdragon:prisma+omegadrag,kinougou:zenbunose+futsuu,omurice:omochashogun+fourseason,lastjustice:hajimari+masquerade,kimeran:gingacat+wormdragon,finale:lastjustice+hajimari,mothergaia:omurice+fourseason,zcube:kinougou+omurice,shimekiri:atomawashi+mezamachin,bakepon:wasuren+tencho,oyatsuyasha:reizokong+fuwaoba,nodojiman:tsuchioni+rockstar,tsuchioni:kagikakushi+televin`.split(',').map(s=>{const[c,p]=s.split(':'),[a,b]=p.split('+');return{c,a,b}}));
[['kagikakushi','matchmole','perawan','katakutsu'],['judengire','mamekata','tanekoro','atomawashi'],['takocup','nidonerin','mayubon','nagagutsu'],['tsuchioni','dendenlamp','wasuren','judengire'],['yakandako','yorugaga','nodojiman','lantamole'],['shimekiri','oyatsuyasha','oridog','propelis'],['bakepon','oridog','nodojiman','wasuren'],['toudaimole','fushario','tanekoro','lantamole'],['paperdragon','shandemai','tsukiyohime','yorugaga'],['yakoubus','onsenkraken','shimekiri','paperdragon']].forEach((l,i)=>W[i].ex.push(...l));
QS.find(q=>q[0]=='なんでもマスター')[3]=200;
QS.push(['しんかの芽','仲間を1回進化させる','evo',1,500,'gift3'],['しんか研究家','仲間を12回進化させる','evo',12,8000,'egg2'],['アヤカシ友の会','アヤカシを8種仲間にする','aya',8,5000,'egg2'],['昇格への道','昇格試験でCランクになる','exam',4,3000,'egg1'],['一流のあかし','昇格試験でSSランクになる','exam',8,30000,'egg3'],['Zをこえて','昇格試験でZランクになる','exam',11,150000,'egg3']);
const EXLV=[5,10,16,23,31,40,50,62,75,88,102];
TOWN[0][4].push('さっき机に置いたカギがないんだ……。あ、いま小さい子が笑いながら走っていった！');TOWN[3][4].push('アリーナの昇格試験、知ってる？FからZまで、きみ自身のランクが上がるんだ。');TOWN[6][4].push('進化した子の、進化する前の写真を集めた本があるんだ。みんな泣くよ。');
