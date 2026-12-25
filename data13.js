'use strict';
/* 名前つきの影：id|名前|系統|属性|役割|サイズ|ランク|体|形|色|存在|よびおこせる相手の系統|そのことば */
const SNM=[];`
sw_ken|影剣のヴァルド|human|闇|攻|1|8|h|sword|241f42,7f8cff|無口な影の剣士。主のくつひもがほどけていると、だまって結びなおす|human|人間
sw_yari|影槍のランゼ|hero|闇|攻|1|8|H|trident|1f2a4a,5fd0ff|だれよりも早くかけつける影の槍使い。かっこいい登場の練習を、毎晩している|hero|英雄
sw_tate|影盾のガンドロ|beast|闇|守|2|8|j|shield|2a2440,a08aff|小山のような影の大熊。ころんだ仲間の前に、かならず立っている|beast|獣
sw_tsume|影爪のザキラ|bug|闇|攻|1|9|i|scissors|1f1a34,c86aff|群れの頂点に立つ影の虫。だれにも負けないが、ほめられると固まってしまう|bug|虫
sw_neko|影猫のヨミ|mono|闇|助|1|6|q|bell|2a2646,ff9ae0|足音のしない影の猫。さびしい夜は、鈴を一度だけ鳴らしてくれる|mono food tool block|日常・食べ物・道具・ブロック
sw_jutsu|影術師モルガ|ghost|闇|妨|1|9|p|staff|241c3c,8affc8|影から影へ歩く術師。呪文より、薬草茶をいれるのがうまい|aya ghost|アヤカシ・亡霊
sw_yumi|影弓のシエラ|angel|闇|攻|1|7|a|bow|262248,ffe08a|三つ先の山から、落としたどんぐりだけを射ぬく影の射手|angel nature|天使・植物
sw_hane|影翼のクロウェル|bird|闇|乗|2|9|b|feather|1c1a30,6fa0ff|月のない夜を飛ぶ影の大鳥。背中は、ふしぎとあたたかい|bird|鳥
sw_kujira|影鯨のナギル|aqua|闇|癒|3|9|f|wave|1c2444,7fe0ff|海の底でねむる影の鯨。歌声をきくと、けがも悲しみも少し軽くなる|aqua cosmo ride|水棲・宇宙・乗り物
sw_oni|影鬼のドグマ|demon|闇|攻|3|10|Y|axe|281a38,ff6a8a|戦場でいちばん先に走り、いちばん最後に帰る影の鬼。夕飯までには帰りたい|demon|悪魔
sw_ryu|影竜ノクスヴェル|dragon|闇|攻|3|11|D|moon|1a1830,9a7aff|月をおおう影の竜。よばれるたびに、少しだけうれしそうに翼をひろげる|dragon|龍
sw_kyojin|影巨人ゴルムダ|disas|闇|守|4|12|z|fist|221e38,8f9ac0|立ちあがるだけで夜になる影の巨人。小さい声で話そうと、いつも努力している|disas god machine|災害・神・機械
sw_ou|影帝ネビュロス|god|闇|攻|4|13|X|crown|16122a,b48aff|すべての影が、頭をさげる主。きみのうしろに立つ時だけ、ひざをつく||
`.trim().split('\n').forEach((l,i)=>{const[id,n,f,e,ro,z,r,b,mo,co,d,fs,ft]=l.split('|');SP[id]={id,n,f,e,z:+z,r:+r,t:ELT[e],t2:R2[ro]||BT[b],d:d+'。',ro,st:r>9?4:3,no:1900+i,w:[],ph:1,sn:fs?fs.split(' '):[],sft:ft,b,mo,co:co.split(',').map(c=>'#'+c),k:3};if(SP[id].t2==SP[id].t)SP[id].t2='star';SNM.push(id)});
`sw_ken:g282_2,g162_2 sw_yari:g173_2,g171_2 sw_tate:g70_2,g99_2 sw_tsume:g112_2,g118_2 sw_neko:g72_1,g74_1 sw_jutsu:g284_2,g136_2 sw_yumi:g177_1,g171_1 sw_hane:g82_2,g87_2 sw_kujira:g110_2,g109_2 sw_oni:g182_2,g135_2 sw_ryu:g96_2,g101_2 sw_kyojin:sw_tate,sw_oni sw_ou:sw_ryu,sw_kyojin`.split(/\s+/).forEach(x=>{const[c,p]=x.split(':'),[a,b]=p.split(','),R={c,a,b};REC.push(R);(RECC[c]=RECC[c]||[]).push(R);for(const q of[a,b])(RECP[q]=RECP[q]||[]).push(R)});
