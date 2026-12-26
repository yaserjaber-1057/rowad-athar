(function(){
const Y='أ/ ياسر جابر',A='أ/ أحمد ورسمة';
const G={j1:['أحمد الأحمدي','حسن الجدعاني','فهد الشيخ','مهاب سليمان','يزن الحبيشي'],j2:['حمزة الخطيب','محمد الثبيتي','عبدالرحمن المالكي','خلف العمري','عمر الزهراني'],j3:['زهير دوبح','عبدالعزيز السلمي','رائد عصام','ماهر عبدالرحمن','ناصر المالكي'],w1:['منصور القرني','معاذ المالكي','مساعد الزهراني','فارس السلمي','عقيل الشيخي'],w2:['محمد عسيري','تركي الزهراني','عبدالله السلمي','بتال الزبالي','مهند الشيخ'],w3:['أصيل محمد','أواب عماد','جلال السلمي','عبدالإله المالكي','عمر الشيخ']};
// [group, title, type, text, files, video]
const LABS=[
 {t:['اسم الله الرحيم','أصحاب القرية'],p:[
  ['j1','من النص إلى الأثر','خريطة','أصحاب القرية',['l1-06-min-alnass-ila-alathar']],
  ['j2','رسالة إلى حكماء القرية','رسالة','أصحاب القرية',['l1-07-risala-hukama-alqarya']],
  ['j3','فكرة في دقيقة: الرحيم','فيديو','اسم الله الرحيم',['l1-03-fikra-fi-daqiqa-alraheem'],1],
  ['w1','قرأتُ فتغيّر قراري','بطاقة','اسم الله الرحيم',['l1-01-qara2tu-fataghayyar-qarari']],
  ['w2','أصحاب القرية','فيديو رسوم متحركة','أصحاب القرية',['l1-05-rusum-mutaharrika-ashab-alqarya'],1],
  ['w3','ارحموا من في الأرض','مطوية','اسم الله الرحيم',['l1-02-matwiya-irhamu-1','l1-02-matwiya-irhamu-2']]]},
 {t:['كلكم راعٍ: المسؤولية أمانة','من سنّ سنة حسنة'],p:[
  ['j1','يوم طالب مسؤول','فيديو','كلكم راع',['l2-j1-fidyo-yawm-talib-mas2ul'],1],
  ['j2','لماذا لا نلقي اللوم على غيرنا؟','مقال','كلكم راع',['l2-j2-maqal-la-nulqi-allawm']],
  ['j3','إلى صاحب الصُّرّة','رسالة','من سن سنة حسنة',['l2-j3-risala-ila-alansari']],
  ['w1','عقد التزام: أنا راعٍ','بطاقة','كلكم راع',['l2-w1-aqd-iltizam']],
  ['w2','دوائر رعيتي','خريطة','كلكم راع',['l2-w2-dawair-ra3iyyati']],
  ['w3','السنة الحسنة في حياتنا اليوم','مقال','من سن سنة حسنة',['l2-w3-taqrir-alsunna-alhasana']]]},
 {t:['حب الوطن عمل ومسؤولية','قد سمع الله: اسم الله السميع'],p:[
  ['j1','جواز المواطن المسؤول','بطاقة','حب الوطن',['l3-j1-jawaz-almuwatin']],
  ['j2','السميع.. ثلاثة أسماء لا تخلط بينها','مقال','اسم الله السميع',['l3-j2-maqal-thalathat-asmaa']],
  ['j3','لماذا يرانا العالم من خلال سلوكنا؟','مقال','حب الوطن',['l3-j3-maqal-majallat-rihla']],
  ['w1','من بيتي.. إلى العالم','خريطة','حب الوطن',['l3-w1-min-bayti-ila-alalam']],
  ['w2','يوم في حياة مقعد','فيديو رسوم متحركة','حب الوطن',['l3-w2-rusum-yawm-fi-hayat-maq3ad'],1],
  ['w3','ولو كانت همسة..','بطاقة','اسم الله السميع',['l3-w3-mawjat-alsawt']]]},
 {t:['اسم الله الرقيب','اسم الله العظيم'],p:[
  ['j1','من 146 كلمة إلى 23','مقال','الرقيب والعظيم',['l4-j1-min-146-ila-23-1','l4-j1-min-146-ila-23-2']],
  ['j2','60 ثانية في قاعة الاختبار','فيديو','اسم الله الرقيب',['l4-j2-60-thaniya-fi-qaat-alikhtibar'],1],
  ['j3','مسار الرقيب','خريطة','اسم الله الرقيب',['l4-j3-masar-alraqib']],
  ['w1','طمأنينة الركوع','بطاقة','اسم الله العظيم',['l4-w1-tumaninat-alrukoo']],
  ['w2','حجم الأشياء','فيديو','اسم الله العظيم',['l4-w2-hajm-alashyaa'],1],
  ['w3','شجرة العظمة','خريطة','اسم الله العظيم',['l4-w3-shajarat-alazama']]]},
 {t:['اسم الله الملك','يوم التأسيس: جذور راسخة'],p:[
  ['j1','قبل أن أتباهى','بطاقة','اسم الله الملك',['l5-j1-qabla-an-atabaha']],
  ['j2','ثلاثة قرون','مقال','يوم التأسيس',['l5-j2-thalathat-qurun']],
  ['j3','من الدرعية إلى الرياض','فيديو','يوم التأسيس',['l5-j3-min-aldiriyah-ila-alriyadh'],1],
  ['w1','طبقات الجذور','خريطة','يوم التأسيس',['l5-w1-tabaqat-aljuthur']],
  ['w2','إلى نفسي','رسالة','اسم الله الملك',['l5-w2-ila-nafsi']],
  ['w3','مُلك يزول ومُلك يدوم','مقال','اسم الله الملك',['l5-w3-mulk-yazul-wa-mulk-yadum']]]},
 {t:['منجزات بلادي','الوقت رأس مالك'],p:[
  ['j1','لوحة الرحلات','خريطة','منجزات بلادي',['l6-j1-lawhat-alrihlat']],
  ['j2','من 2016 إلى 2034','مقال','منجزات بلادي',['l6-j2-min-2016-ila-2034']],
  ['j3','86400 ثانية','فيديو','الوقت رأس مالك',['l6-j3-86400-thaniya'],1],
  ['w1','تقرير وقت الشاشة','بطاقة','الوقت رأس مالك',['l6-w1-taqrir-waqt-alshasha']],
  ['w2','منجز في دقيقة','فيديو','منجزات بلادي',['l6-w2-munjaz-fi-daqiqa'],1],
  ['w3','كشف حساب','مقال','الوقت رأس مالك',['l6-w3-kashf-hisab']]]}
];
const ORD=['الأول','الثاني','الثالث','الرابع','الخامس','السادس'];
// [no, file, student, ambassador, title, type, text, idea, audience, video]
const IND=[
 [1,'ahmed-alahmadi','أحمد الأحمدي',Y,'لماذا نحب أوطاننا؟','فيديو','حب الوطن','حب الوطن فطرة أحبها النبي ﷺ، وصدقه أفعال صغيرة نلتزم بها كل يوم.','زملائي الطلاب',1],
 [2,'hasan-aljadani','حسن الجدعاني',Y,'ارحموا من في الأرض','بطاقة','اسم الله الرحيم','من أراد رحمة الله فليرحم من حوله.','زملائي الطلاب'],
 [3,'fahd-alsheikh','فهد الشيخ',Y,'خطاب تسليم','رسالة','من سن سنة حسنة','العادة الحسنة التي أبدؤها يبقى أجرها لي ما دام غيري يعمل بها بعدي.','المجتمع المدرسي'],
 [4,'muhab-sulaiman','مهاب سليمان',Y,'دليل الزائر 2030','مقال','منجزات وطني','منجزات الوطن ثمرة تخطيط وعمل، ودوري أن أحافظ عليها وأضيف إليها.','المجتمع العام'],
 [5,'yazan-alhubaishi','يزن الحبيشي',Y,'من الشكوى إلى الفرج','خريطة','اسم الله السميع','الله يسمع شكواي ودعائي مهما خفي، فلا أشكو همّي إلا إليه.','زملائي الطلاب'],
 [6,'hamza-alkhatib','حمزة الخطيب',Y,'مرآة حمزة','بطاقة','الوقت رأس مالك','الوقت هو العمر، ومن نظّمه بقرارات صغيرة كل يوم وجد فيه البركة.','زملائي الطلاب'],
 [7,'mohammed-althubaiti','محمد الثبيتي',Y,'مدرسة بلا رُعاة','فيديو','كلكم راع','كل فرد مسؤول عمّا تحت يده، ولا يصلح المكان إذا قال كل واحد: «ليس شأني».','المجتمع المدرسي',1],
 [8,'abdulrahman-almalki','عبدالرحمن المالكي',Y,'أسبوع مع الرقيب','مقال','اسم الله الرقيب','استحضار أن الله يراني يغيّر تصرفاتي في الخلوة قبل العلن.','زملائي الطلاب'],
 [9,'khalaf-alomari','خلف العمري',Y,'إلى جدي الذي حكى لي عن الدرعية','رسالة','يوم التأسيس','يوم التأسيس يذكّرنا بجذور بلادنا منذ 1727م، وواجبنا أن نحفظ حكايتها ونورّثها.','أفراد الأسرة'],
 [10,'omar-alzahrani','عمر الزهراني',Y,'بوصلة التعظيم','خريطة','اسم الله العظيم','من عرف عظمة الله عظّم صلاته ومصحفه ومسجده واستحيا من معصيته.','زملائي الطلاب'],
 [11,'zuhair-dawbah','زهير دوبح',Y,'الحل الثالث','فيديو','أصحاب القرية','الحكمة أن نعالج المشكلة من مصدرها، لا أن نسكت عنها ولا أن نهدم كل شيء.','المجتمع العام',1],
 [12,'abdulaziz-alsulami','عبدالعزيز السلمي',Y,'لوحة سماوية في غرفتي','بطاقة','اسم الله العظيم','التأمل في سعة السماء وكثرة النجوم يدلني على عظمة خالقها.','زملائي الطلاب'],
 [13,'raed-essam','رائد عصام',Y,'وصفة اليوم المبارك','مقال','الوقت رأس مالك','اليوم المبارك يُصنع بخطة مسبقة، والبدء بالأهم، والبعد عمّا يضيّع الوقت.','زملائي الطلاب'],
 [14,'maher-abdulrahman','ماهر عبدالرحمن',Y,'إلى أمي التي تدعو لي في الليل','رسالة','اسم الله السميع','الدعاء الخفي مسموع عند الله، فأحرص أن يكون لساني بالخير دائمًا.','أفراد الأسرة'],
 [15,'nasser-almalki','ناصر المالكي',Y,'سُلّم المُنجَز','خريطة','منجزات وطني','المنجز لا يأتي صدفة، بل بحلم ثم خطة ثم عمل ثم محافظة.','زملائي الطلاب'],
 [16,'mansour-alqarni','منصور القرني',A,'أين ملوك الأرض؟','فيديو','اسم الله الملك','كل مُلك في الأرض يزول، والمُلك الدائم الكامل لله وحده.','المجتمع العام',1],
 [17,'muadh-almalki','معاذ المالكي',A,'حجرٌ واحد يُسقط مئة','بطاقة','من سن سنة حسنة','عمل حسن واحد أبدؤه قد يتبعه كثيرون، ويصلني أجرهم جميعًا.','زملائي الطلاب'],
 [18,'musaed-alzahrani','مساعد الزهراني',A,'الرحمة في 24 ساعة داخل مدرستي','مقال','اسم الله الرحيم','الرحمة أفعال صغيرة صامتة حولنا كل يوم، والراحمون يرحمهم الرحمن.','المجتمع المدرسي'],
 [19,'fares-alsulami','فارس السلمي',A,'مخطط القرار','خريطة','اسم الله الرقيب','سلوكي لا يتغير بوجود الناس أو غيابهم لأن الله يراني دائمًا.','زملائي الطلاب'],
 [20,'aqeel-alshekhi','عقيل الشيخي',A,'رسالة وداع إلى جوالي','رسالة','الوقت رأس مالك','ساعات الجوال تُحسب من عمري، فأضع له حدودًا تحفظ وقتي.','زملائي الطلاب'],
 [21,'mohammed-asiri','محمد عسيري',A,'قد سمع الله','فيديو','اسم الله السميع','الله وسع سمعه الأصوات، فلا يوجد همس أخفى من أن يسمعه.','المجتمع العام',1],
 [22,'turki-alzahrani','تركي الزهراني',A,'ورقة طوابع: حكاية التأسيس','بطاقة','يوم التأسيس','التأسيس جذور نحافظ عليها، وكل واحد منا غصن يكمل الحكاية.','المجتمع المدرسي'],
 [23,'abdullah-alsulami','عبدالله السلمي',A,'قطرة واحدة','مقال','أصحاب القرية','التلوث يبدأ صغيرًا ثم لا يُستدرك، فالعلاج الحكيم يكون عند المصدر.','زملائي الطلاب'],
 [24,'battal-alzubali','بتال الزبالي',A,'إلى عامل النظافة في حيّنا','رسالة','حب الوطن','حب الوطن أفعال يومية، ومنها شكر من يخدمه والحفاظ على نظافته.','المجتمع العام'],
 [25,'muhannad-alsheikh','مهند الشيخ',A,'القضية: من المسؤول؟','خريطة','كلكم راع','المسؤولية على الجميع، كلٌّ في حدود رعيته، ولا أحد خارجها.','المجتمع المدرسي'],
 [26,'aseel-mohammed','أصيل محمد',A,'من رسمة إلى قطار','فيديو','منجزات وطني','منجزات وطني لم تأتِ مصادفة، بل بتخطيط وعمل وصبر سنوات.','زملائي الطلاب',1],
 [27,'awab-emad','أواب عماد',A,'حبة رمل','بطاقة','اسم الله العظيم','إذا كانت المخلوقات الصغيرة بهذا الإتقان، فكيف بعظمة خالقها؟','المجتمع العام'],
 [28,'jalal-alsulami','جلال السلمي',A,'5 أسئلة عن اسم الله الملك','مقال','اسم الله الملك','ما أملكه أمانة من الملك الحق، فلا أتكبّر به وأستعمله فيما يرضيه.','زملائي الطلاب'],
 [29,'abdulilah-almalki','عبدالإله المالكي',A,'إلى صاحب الحساب المستعار','رسالة','اسم الله الرقيب','الحساب المستعار يخفيني عن الناس لا عن الله، وكل كلمة أكتبها مسجّلة.','المجتمع العام'],
 [30,'omar-alsheikh','عمر الشيخ',A,'دوائر في الماء','خريطة','من سن سنة حسنة','أثر العادة الحسنة يتسع كدوائر الماء من نفسي إلى أسرتي ومدرستي ومن بعدي.','المجتمع المدرسي']
];
const NOM=[26,4];
const IDEAS={
'L1-j1':'المشكلة تُحل بالحكمة من مصدرها، فلا نسكت عن الضرر ولا نهدم كل شيء.',
'L1-j2':'الرأي الحكيم يعالج الضرر ويحفظ مصالح الناس في الوقت نفسه.',
'L1-j3':'رحمة الله وسعت كل شيء، ومن أراد رحمته فليرحم من حوله.',
'L1-w1':'الرحمة قرار أتخذه كل يوم مع أهلي وزملائي ومن هو أضعف مني.',
'L1-w2':'التلوث الصغير يكبر حتى يفسد الحياة، والحل في التعاون والتفكير الحكيم.',
'L1-w3':'«الراحمون يرحمهم الرحمن»، فالرحمة بالناس والحيوان طريق إلى رحمة الله.',
'L2-j1':'الطالب المسؤول يعترف بخطئه ويصلحه بدل أن يلقي اللوم على غيره.',
'L2-j2':'تحمّل المسؤولية يبني الثقة، وإلقاء اللوم على الآخرين يهدمها.',
'L2-j3':'مبادرة واحدة صادقة قد تفتح باب الخير لكثيرين من بعدها.',
'L2-w1':'كل واحد منا راعٍ ومسؤول عما تحت يده، وأنا ألتزم برعيتي.',
'L2-w2':'مسؤوليتي تبدأ بنفسي، ثم تتسع إلى أسرتي ومدرستي ومجتمعي.',
'L2-w3':'السنة الحسنة ممكنة اليوم بأفعال بسيطة يقتدي بنا فيها غيرنا.',
'L3-j1':'المواطنة الحقيقية سلوك يومي في احترام النظام والممتلكات العامة.',
'L3-j2':'الله السميع يسمع كل صوت، ولكل اسم من أسمائه أثر في سلوكي.',
'L3-j3':'سلوك كل واحد منا صورة لوطنه أمام العالم.',
'L3-w1':'حب الوطن يبدأ من بيتي ثم مدرستي وحيّي، حتى يصل أثره إلى العالم.',
'L3-w2':'المحافظة على الممتلكات العامة جزء من حب الوطن.',
'L3-w3':'الله يسمع حتى الهمسة، فأختار كلماتي بعناية.',
'L4-j1':'التلخيص يعلّمني التمييز بين الفكرة الأساسية والتفاصيل التي يمكن حذفها.',
'L4-j2':'الأمانة في غياب المراقب تأتي من استحضار أن الله يراني.',
'L4-j3':'مراقبة الله تتحول إلى سلوكيات أثبت عليها كل يوم.',
'L4-w1':'من استشعر عظمة الله اطمأن في ركوعه وقال «سبحان ربي العظيم» بقلبه.',
'L4-w2':'كلما تأملت اتساع الكون أدركت عظمة خالقه.',
'L4-w3':'معرفة عظمة الله جذرٌ يثمر تعظيم شعائره في حياتي.',
'L5-j1':'ما أملكه عارية مؤقتة من الملك الحق، فلا أتكبّر به.',
'L5-j2':'بلادنا جذورها ثلاثة قرون من البناء، ويوم التأسيس غير اليوم الوطني.',
'L5-j3':'بدأت الدولة السعودية من الدرعية عام 1727م وامتدت حتى توحيد المملكة.',
'L5-w1':'تاريخ التأسيس جذور عميقة يقوم عليها حاضرنا.',
'L5-w2':'كل مُلك في الدنيا يزول، والملك الحقيقي لله وحده.',
'L5-w3':'ملك البشر ناقص ومؤقت، وملك الله كامل دائم.',
'L6-j1':'كل منجز لوطني محطة في رحلة، ورحلتي أنا تبدأ بإتقان عملي.',
'L6-j2':'المنجزات لم تأتِ مصادفة، بل هي ثمرة تخطيط وعمل وطموح.',
'L6-j3':'في اليوم 86400 ثانية، وكل ثانية رأس مال إن ضاعت لا تعود.',
'L6-w1':'وقت الشاشة يُحسب من عمري، فأضع لنفسي حدًّا.',
'L6-w2':'منجزات وطني صنعها التخطيط والعمل، ومنجزي القادم يبدأ مني.',
'L6-w3':'وقتي رصيد يُستثمر أو يُهدر، وسأُسأل عنه.'};
const labNo=(i,g)=>i+1;

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const ifile=r=>'i-'+pad(r[0])+'-'+r[1];


const REG={};
LABS.forEach((l,i)=>l.p.forEach(p=>{REG[`L${i+1}-${p[0]}`]={kind:'lab',lab:i,g:p[0],title:p[1],type:p[2],text:p[3],files:p[4],v:!!p[5],idea:IDEAS[`L${i+1}-${p[0]}`]}}));
IND.forEach(r=>{REG['I'+r[0]]={kind:'ind',r,title:r[4],type:r[5],text:r[6],files:[ifile(r)],v:!!r[9]}});
const GN=['الأولى','الثانية','الثالثة'];
const groupOf=name=>Object.keys(G).find(k=>G[k].includes(name));
const st=document.createElement('style');st.textContent=`dialog{border:0;padding:0;border-radius:20px;width:min(1100px,96vw);max-height:94vh;background:var(--card);color:var(--ink);overflow:hidden}
dialog::backdrop{background:#050c18d0}
.dv{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);max-height:94vh}
.dv .media{background:#0c1c36;display:flex;flex-direction:column;align-items:center;gap:10px;overflow:auto;padding:14px;max-height:94vh}
.dv .media img{max-height:none;width:100%;height:auto;border-radius:8px}
.dv .media video{width:100%;max-height:88vh;border-radius:8px;background:#000}
.dv .info{padding:clamp(18px,2.5vw,30px);overflow:auto;display:flex;flex-direction:column;gap:12px}
.dv h3{font-size:clamp(22px,2.6vw,30px);font-weight:900}
.dv dl{margin:0;display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px 14px;font-size:16px}
.dv dt{color:var(--mut)}
.dv dd{margin:0;font-weight:700}
.dv .idea{background:var(--tealb);border-radius:14px;padding:14px 16px;font-size:17px}
.x{position:absolute;top:10px;inset-inline-end:10px;width:44px;height:44px;border-radius:50%;border:0;background:#ffffffe6;color:#13294b;font-size:26px;line-height:1;z-index:3}
@media(max-width:760px){.dv{grid-template-columns:minmax(0,1fr);overflow:auto}.dv .media{max-height:none}}

.ribbon{display:inline-block;align-self:flex-start;background:#e2a726;color:#1d1606;font-weight:800;font-size:14px;padding:5px 12px;border-radius:30px}`;
document.head.appendChild(st);
document.body.insertAdjacentHTML('beforeend','<dialog id="dlg" aria-label="عرض المنتج"><button class="x" id="x" aria-label="إغلاق">×</button><div class="dv"><div class="media" id="dm"></div><div class="info" id="di"></div></div></dialog>');
const dlg=document.getElementById('dlg'),dm=document.getElementById('dm'),di=document.getElementById('di');
let lastK=null;
function openK(k){
 const o=REG[k];if(!o)return;lastK=k;
 dm.innerHTML=o.v?`<video controls playsinline preload="metadata" poster="img/${o.files[0]}-t.jpg" src="vid/${o.files[0]}.mp4"></video>`:o.files.map(f=>`<img class="zi" src="img/${f}.jpg" alt="${esc(o.title)}" title="اضغط للتكبير">`).join('')+(o.files.length?'<p class="zh">اضغط على الصورة لتكبيرها</p>':'');
 let dl;
 if(o.kind==='lab'){const amb=o.g[0]==='j'?Y:A;dl=[['المختبر','المختبر '+labNo(o.lab,o.g)+' من مختبرات السفير'],['السفير',amb],['المجموعة',GN[+o.g[1]-1]],['الطلاب',G[o.g].join('، ')],['نوع المنتج',o.type],['النص',o.text]];di.innerHTML=`<span class="ribbon" style="background:#e3f3f3;color:#1c8c94">منتج جماعي</span><h3>${esc(o.title)}</h3><dl>${dl.map(([a,b])=>`<dt>${a}</dt><dd>${esc(b)}</dd>`).join('')}</dl><p class="idea"><b>الفكرة التي تعلّمناها:</b> ${esc(o.idea)}</p>`}
 else{const r=o.r;dl=[['الطالب',r[2]],['السفير',r[3]],['نوع المنتج',r[5]],['النص',r[6]],['الجمهور',r[8]]];di.innerHTML=`${NOM.includes(r[0])?'<span class="ribbon">مرشّح من المدرسة</span>':''}<h3>${esc(r[4])}</h3><dl>${dl.map(([a,b])=>`<dt>${a}</dt><dd>${esc(b)}</dd>`).join('')}</dl><p class="idea"><b>الفكرة التي تعلّمها:</b> ${esc(r[7])}</p>`}
 dlg.showModal();
}

const zst=document.createElement('style');zst.textContent=`.dv .media img.zi{cursor:zoom-in}.zh{color:#b9cde3;font-size:13px;margin:0}
#zoom{position:fixed;inset:0;z-index:2147483000;background:#050c18f2;display:none;overflow:auto;touch-action:pan-x pan-y pinch-zoom}
#zoom.on{display:block}#zoom img{display:block;margin:auto;max-width:none;cursor:zoom-out;transition:width .15s}
#zoom .zb{position:fixed;top:12px;inset-inline-end:12px;display:flex;gap:8px;z-index:2}
#zoom .zb button{width:48px;height:48px;border-radius:50%;border:0;background:#fff;color:#13294b;font-size:24px;font-weight:800;cursor:pointer;box-shadow:0 4px 14px #0008}`;document.head.appendChild(zst);
document.body.insertAdjacentHTML('beforeend','<div id="zoom" dir="ltr" role="dialog" aria-label="تكبير الصورة"><div class="zb"><button id="zin" aria-label="تكبير">+</button><button id="zout" aria-label="تصغير">−</button><button id="zx" aria-label="إغلاق">×</button></div><img id="zimg" alt=""></div>');
const zoom=document.getElementById('zoom'),zimg=document.getElementById('zimg');let zw=1;
const zset=()=>{zimg.style.width=Math.round(zw*Math.min(innerWidth,zimg.naturalWidth||innerWidth))+'px'};
function zopen(src){zimg.onload=()=>{zw=1.6;zset();requestAnimationFrame(()=>{zoom.scrollLeft=(zoom.scrollWidth-zoom.clientWidth)/2;zoom.scrollTop=0})};zimg.src=src;zoom.classList.add('on');if(dlg.open)dlg.close();zoom.dataset.back=src}
dm.addEventListener('click',e=>{const im=e.target.closest('img.zi');if(im){e.stopPropagation();zopen(im.src)}});
document.getElementById('zin').onclick=()=>{zw=Math.min(zw*1.4,5);zset()};
document.getElementById('zout').onclick=()=>{zw=Math.max(zw/1.4,.5);zset()};
const zclose=()=>{zoom.classList.remove('on');zimg.removeAttribute('src');if(lastK)openK(lastK)};
document.getElementById('zx').onclick=zclose;zimg.addEventListener('click',zclose);
addEventListener('keydown',e=>{if(e.key==='Escape'&&zoom.classList.contains('on'))zclose()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b){e.preventDefault();openK(b.dataset.k)}});
const closeD=()=>{dlg.close()};
document.getElementById('x').addEventListener('click',closeD);
dlg.addEventListener('click',e=>{if(e.target===dlg)closeD()});
dlg.addEventListener('close',()=>{const v=dm.querySelector('video');if(v)v.pause();dm.innerHTML=''});
addEventListener('claude:export',e=>{const rows=[];LABS.forEach((l,i)=>l.p.forEach(p=>rows.push({'القسم':'المختبر '+labNo(i,p[0])+' · '+(p[0][0]==='j'?Y:A),'العنوان':p[1],'النوع':p[2],'النص':p[3],'السفير':p[0][0]==='j'?Y:A,'الطلاب':G[p[0]].join('، ')})));IND.forEach(r=>rows.push({'القسم':'المنتجات الفردية','العنوان':r[4],'النوع':r[5],'النص':r[6],'السفير':r[3],'الطلاب':r[2]}));e.detail.setRows('main',rows)});
window.GAL={Y,A,G,LABS,ORD,IND,NOM,IDEAS,labNo,esc,pad,ifile,REG,GN,groupOf,openK};
})();
