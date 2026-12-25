/* Curriculum alignment: user's 2022-standard revised PEP Grade 1 Mathematics, upper term.
 * All practice scenarios, distractors and game visuals are original; no textbook pages reproduced. */
(()=>{
const units=[], icons=['🎒','🍎','⭐','🧸','🎋','🍪','🌈'];
let u, L;const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
function unit(n,title){u={id:'book_math_up_r22_'+n,subject:'math',term:'up',num:n,title,icon:icons[n],points:[],questions:[],revised:true};units.push(u)}
function lesson(name){L=name;u.points.push({name,description:'原创新情境练习：'+name})}
function add(q,a,wrong,ex,visual){a=String(a);const opts=[a,...wrong.map(String)].filter((v,i,arr)=>arr.indexOf(v)===i).slice(0,4);if(opts.length<2)throw Error('bad '+q);u.questions.push({sourceId:'q'+u.questions.length,type:'choice',difficulty:1,knowledge_point:L,lessonName:L,question:q,options:opts,answer:a,explanation:ex,visual})}
function num(q,a,ex,visual,max=20){add(q,a,[a+1,a-1,a+2,a-2,a+3,a-3].filter(x=>x>=0&&x<=max),ex,visual)}
function count(n,icon='🍎',limit=10){num('点一点，数一数：一共有多少个？',n,'一个一个地数，不漏数、不重复。一共有 '+n+' 个。',{kind:'count',n,icon},limit)}
function cmp(a,b,icon='⭐'){let v=a>b?'>':a<b?'<':'=';add('比较两边的数量，选出正确的符号。',v,['>','<','='],a+' '+v+' '+b+'。一一对应，多的一边数更大。',{kind:'compare',a,b,icon})}
function ordinal(n,k,fromRight=false){let side=fromRight?'右':'左';num('从'+side+'往'+(fromRight?'左':'右')+'数，点第 '+k+' 个。',k,'从'+side+'边开始数，第 '+k+' 个是目标。',{kind:'ordinal',n,k,fromRight,icon:'🌷'},n)}
function split(n,a){num(n+' 可以分成 '+a+' 和几？',n-a,a+' 和 '+(n-a)+' 合起来是 '+n+'。',{kind:'split',n,a},n)}
function calc(a,b,op='+',visual=true){let v=op==='+'?a+b:a-b;num(a+' '+op+' '+b+' = ?',v,op==='+'?'把 '+a+' 和 '+b+' 合起来是 '+v+'。':'从 '+a+' 里去掉 '+b+'，还剩 '+v+'。',visual?{kind:'calc',a,b,op}:undefined)}
function line(a,missing){let arr=range(a,a+4);num('数字小路上，空格里应该填什么数？',arr[missing],'每往右走一格，数字增加 1。',{kind:'line',arr,missing})}
function story(a,b,op,item='饼干'){let v=op==='+'?a+b:a-b;num(op==='+'?'豆宝先有 '+a+' 个'+item+'，又收到 '+b+' 个，一共有几个？':'豆宝有 '+a+' 个'+item+'，送出 '+b+' 个，还剩几个？',v,a+' '+op+' '+b+' = '+v+'（个）。',{kind:'calc',a,b,op,icon:'🍪'})}
function bundle(n,ask='total'){let t=Math.floor(n/10),o=n%10;num(ask==='total'?'一捆有10根小棒，数一数一共有几根？':ask==='tens'?'这里有几个十？':'这里有几个一（散开的小棒）？',ask==='total'?n:ask==='tens'?t:o,t+' 个十和 '+o+' 个一组成 '+n+'。',{kind:'place',t,o})}
function carry(x,y){let a=Math.max(x,y),b=Math.min(x,y),need=10-a;num(x+' + '+y+' = ?',x+y,'先把 '+a+' 凑成10：'+a+' + '+need+' = 10，再加 '+(b-need)+'，得 '+(x+y)+'。',{kind:'ten',a,b,x,y})}
function choose(q,a,options,ex){add(q,a,options,ex)}
unit(0,'数学游戏');
lesson('校园里找一找 · 数与形');[1,3,4,5,6,8].forEach(n=>count(n,'🌼'));choose('教室的门通常最像哪种平面形状？','长方形',['圆形','三角形','正方形'],'门通常是长长的四边形。');choose('足球摸起来最像什么立体形状？','球',['圆柱','长方体','正方体'],'球可以向不同方向滚动。');
lesson('操场与教室 · 多少、方位和顺序');[[3,4],[5,5],[6,2],[2,6]].forEach(([a,b])=>cmp(a,b,'🌼'));ordinal(5,3);ordinal(6,2,true);choose('豆豆面向黑板，黑板在她的什么方向？','前面',['后面','下面','上面'],'面对的方向就是前面。');choose('抬起自己的左手，再抬起自己的右手：左右是按谁的方向判断？','自己',['黑板','窗户','老师'],'按题目指定的人来判断方向。');choose('每个小朋友坐一张椅子，4个人有3张椅子，少几张？','1',['2','3','4'],'一一对应，还差一张椅子。');
lesson('学习准备 · 观察与表达');choose('把铅笔放在盒子里，铅笔和盒子是什么位置关系？','里面',['外面','右边','上面'],'铅笔在盒子里面。');choose('要知道篮子里有多少球，最可靠的方法是？','逐个数',['猜一猜','只看颜色','只看大小'],'一一对应地数，结果更准确。');
unit(1,'5以内数的认识和加、减法');
lesson('1～5的认识');range(1,5).forEach(n=>count(n,'🍎',5));line(1,2);line(0,3);choose('看到数字4，应该拿出几颗星星？','4',['3','2','5'],'数字4表示4个物体。');
lesson('比大小');[[1,3],[5,2],[3,3],[4,5],[2,1],[4,4]].forEach(([a,b])=>cmp(a,b,'🍓'));
lesson('第几');[[5,1],[5,3],[5,5],[4,2],[5,2],[4,4]].forEach(([n,k],i)=>ordinal(n,k,i%2===1));choose('从左边数，第3个和左边3个，意思一样吗？','不一样',['一样'],'第3个只指一个；左边3个指三个。');
lesson('分与合');for(let n=2;n<=5;n++)for(let a=1;a<n;a++)split(n,a);
lesson('1～5的加法');for(let n=2;n<=5;n++)for(let a=1;a<n;a++)calc(a,n-a);story(2,3,'+','积木');
lesson('1～5的减法');for(let n=2;n<=5;n++)for(let b=1;b<n;b++)calc(n,b,'−');story(5,2,'−','贴纸');
lesson('0的认识和加、减法');count(0,'🍓',5);for(let a=0;a<=5;a++){calc(a,0);calc(a,a,'−');}choose('小盘里一个也没有，用哪个数表示？','0',['1','2','5'],'一个也没有，用0表示。');
lesson('整理与复习');[[2,3],[1,4],[3,1]].forEach(([a,b])=>story(a,b,'+'));[[5,1],[4,2],[3,3]].forEach(([a,b])=>story(a,b,'−'));choose('要把两堆积木合起来，用哪种运算？','加法',['减法','只比较'],'合起来用加法。');
unit(2,'6～10的认识和加、减法');
lesson('6～9的认识、比大小和第几');for(let n=6;n<=9;n++){count(n,'🍒');line(n-3,3);ordinal(n,n-2,n%2===0)}[[6,7],[9,8],[8,8],[5,9]].forEach(([a,b])=>cmp(a,b));
lesson('6～9的分与合');for(let n=6;n<=9;n++)for(let a=1;a<n;a++)split(n,a);
lesson('6和7的加、减法');for(let n=6;n<=7;n++)for(let a=1;a<n;a++){calc(a,n-a);calc(n,a,'−')}
lesson('8和9的加、减法');for(let n=8;n<=9;n++)for(let a=1;a<n;a++){calc(a,n-a);calc(n,a,'−')}
lesson('10的认识与分合');count(10,'🍇');line(6,4);for(let a=1;a<10;a++)split(10,a);cmp(9,10);
lesson('10的加、减法');for(let a=1;a<10;a++){calc(a,10-a);calc(10,a,'−')}
lesson('连加、连减和加减混合');[[2,3,4],[1,4,2],[6,1,3],[3,2,5],[1,3,5]].forEach(([a,b,c])=>num(a+' + '+b+' + '+c+' = ?',a+b+c,'先算 '+a+' + '+b+' = '+(a+b)+'，再加 '+c+'。'));[[10,3,2],[9,4,1],[8,2,3],[7,3,4]].forEach(([a,b,c])=>num(a+' − '+b+' − '+c+' = ?',a-b-c,'从左往右计算。先剩 '+(a-b)+'，再减 '+c+'。'));[[4,3,2],[5,5,4],[6,2,1],[2,5,3]].forEach(([a,b,c])=>num(a+' + '+b+' − '+c+' = ?',a+b-c,'先加得 '+(a+b)+'，再减 '+c+'。'));[[8,3,4],[9,5,2],[6,2,3]].forEach(([a,b,c])=>num(a+' − '+b+' + '+c+' = ?',a-b+c,'先减得 '+(a-b)+'，再加 '+c+'。'));
lesson('解决问题与整理复习');[[3,6],[5,3],[4,6],[2,7]].forEach(([a,b])=>story(a,b,'+','果子'));[[9,4],[10,6],[7,2],[8,3]].forEach(([a,b])=>story(a,b,'−','果子'));choose('有7块饼干，吃了2块，问还剩多少，应该怎样列式？','7 − 2',['7 + 2','2 − 7'],'从总数里去掉吃掉的部分。');
unit(3,'认识立体图形');
const shapes=['正方体','长方体','圆柱','球'];
lesson('辨认四种立体图形');shapes.forEach((s,i)=>add('找一找：哪个是'+s+'？',s,shapes,'这是'+s+'。',{kind:'shapePick',target:s}));shapes.forEach((s,i)=>add('看一看，这个立体图形叫什么？',s,shapes,'这是'+s+'。',{kind:'shapeShow',shape:s}));[['骰子','正方体'],['鞋盒','长方体'],['罐头盒','圆柱'],['皮球','球'],['魔方','正方体'],['饮料罐','圆柱']].forEach(([a,b])=>choose(a+'最接近哪种立体图形？',b,shapes,'它的外形最接近'+b+'。'));
lesson('摸一摸、滚一滚、拼一拼');choose('哪个物体向不同方向都容易滚动？','球',shapes,'球表面是曲面。');choose('哪个能像车轮一样沿侧面滚动？','圆柱',['长方体','正方体'],'圆柱侧面可以滚动。');choose('两个同样大的正方体并排、紧贴拼在一起，整体最像？','长方体',['圆柱','球','正方体'],'并排拼接后有一条边变长。');choose('搭积木时，哪种形状很适合做平稳的底座？','长方体',['球'],'长方体有平平的面。');choose('圆柱立起来时，底面是？','圆形',['三角形','正方形','长方形'],'圆柱有两个圆形底面。');choose('把同样大小的球直接一个个向上叠，容易稳定吗？','不容易',['容易'],'球的表面是弯曲的，容易滚动。');
unit(4,'11～20的认识');
lesson('10的再认识 · 十个一是一十');bundle(10);bundle(12);bundle(20,'tens');bundle(14,'ones');choose('10里面有几个十？','1',['0','2','10'],'10个一合起来是1个十。');choose('10的个位写0表示什么？','个位一个一也没有',['有十个一','没有十位'],'个位的0表示没有散开的一个一。');
lesson('11～20的读写与组成');for(let n=11;n<=20;n++){bundle(n);if(n<20)bundle(n,'ones')}for(let n=11;n<=19;n+=2)line(n-2,2);choose('20是由几个十组成？','2',['1','0','20'],'20里面有2个十。');choose('从右起第二位是什么数位？','十位',['个位'],'从右起第一位是个位，第二位是十位。');choose('15中的1表示什么？','1个十',['1个一','5个十'],'十位上的1表示1个十。');choose('15中的5表示什么？','5个一',['5个十','1个十'],'个位上的5表示5个一。');
lesson('数序、比大小及数数');[[11,12],[17,14],[20,19],[15,15],[12,9]].forEach(([a,b])=>{let v=a>b?'>':a<b?'<':'=';add(a+' ○ '+b,v,['>','<','='],a+' '+v+' '+b+'。')});[[10,2],[14,1],[15,3],[16,2]].forEach(([a,b])=>line(a,b));num('16的前一个数是多少？',15,'往前数一个，少1。');num('19的后一个数是多少？',20,'往后数一个，多1。');num('从第8个到第12个（两个都算），共有几个？',5,'8、9、10、11、12，共5个。');num('小兔排第11，豆宝排第15，两者之间有几人？',3,'12、13、14，一共有3人。');
lesson('简单的加、减法与算式名称');for(let b=1;b<=9;b++){calc(10,b,'+',false);calc(10+b,10,'−',false);calc(10+b,b,'−',false)}[[11,3],[12,4],[13,5],[17,2]].forEach(([a,b])=>calc(a,b,'+',false));[[14,3],[19,5],[18,4],[16,2]].forEach(([a,b])=>calc(a,b,'−',false));choose('在12 + 3 = 15里，15叫作什么？','和',['加数','差','减数'],'加法的结果叫和。');choose('在18 − 4 = 14里，18叫作什么？','被减数',['和','减数','差'],'减号前面叫被减数。');choose('在18 − 4 = 14里，4叫作什么？','减数',['被减数','和','差'],'减号后面叫减数。');choose('在18 − 4 = 14里，14叫作什么？','差',['和','加数','被减数'],'减法的结果叫差。');
lesson('整理和复习');bundle(19,'ones');bundle(20);calc(12,5,'+',false);calc(18,6,'−',false);story(10,7,'+','小玩具');num('豆豆排第5，豆宝排第12，中间有几位？',6,'6、7、8、9、10、11，共6位。');
unit(5,'20以内的进位加法');
lesson('9加几 · 凑十法');for(let b=2;b<=9;b++)carry(9,b);
lesson('8、7、6加几 · 凑十法');for(let a=8;a>=6;a--)for(let b=11-a;b<=9;b++)carry(a,b);
lesson('5、4、3、2加几 · 交换加数与凑十');for(let a=5;a>=2;a--)for(let b=11-a;b<=9;b++)carry(a,b);
lesson('解决问题 · 看图列式');[[8,5],[7,6],[9,4],[6,8],[5,7],[9,9]].forEach(([a,b])=>story(a,b,'+','饼干'));[[6,7],[8,5],[9,3]].forEach(([a,b])=>num('小屋里有一些饼干，豆宝送出 '+a+' 个，还剩 '+b+' 个，原来有多少个？',a+b,'原来的总数是送出的和剩下的合起来：'+a+' + '+b+' = '+(a+b)+'。'));choose('问一共有多少个，哪种情况可以用加法？','把两部分合起来',['去掉一部分求剩下','只比较大小'],'合起来求总数使用加法。');
lesson('整理与复习 · 口算迁移');[[9,7],[8,6],[7,5],[6,9],[5,8],[4,9],[3,8],[2,9]].forEach(([a,b])=>calc(a,b,'+',false));[[9,4,13],[7,9,15],[8,5,14],[6,6,12]].forEach(([a,b,c])=>{let v=a+b>c?'>':a+b<c?'<':'=';add(a+' + '+b+' ○ '+c,v,['>','<','='],a+' + '+b+' = '+(a+b)+'，再比大小。')});
unit(6,'复习与关联');
lesson('数与运算');count(6,'🍓');split(9,4);cmp(8,5);line(13,2);bundle(17);calc(9,5,'+',false);calc(9,6,'−');calc(10,5,'+',false);carry(8,7);choose('3 + 5和5 + 3的得数一样吗？','一样',['不一样'],'交换两个加数的位置，和不变。');num('空格里应该填几：6 + □ = 10',4,'6和4凑成10。');
lesson('数量关系与生活应用');story(7,5,'+');story(8,3,'−');num('小猫排第3，小狗排第8，中间有几位？',4,'第4、5、6、7，共4位。');num('豆宝今天领走5颗星星，手里还剩7颗，原来有几颗？',12,'领走的和剩下的合起来是12。');num('3 + 4 − 2 = ?',5,'先算3+4，再减2。');
lesson('立体图形与综合运用');shapes.forEach(s=>add('找到'+s,s,shapes,'这是'+s+'。',{kind:'shapePick',target:s}));choose('把积木按形状分一分，应该关注哪一点？','外形',['颜色','大小'],'按形状分类时看外形。');count(9,'🧸');ordinal(8,5,true);
(window.DOU_BOOKS=window.DOU_BOOKS||[]).push(...units);
})();
