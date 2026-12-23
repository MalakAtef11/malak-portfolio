(() => {
  const page = document.getElementById('teaching');
  const t = (en,ar) => document.documentElement.lang==='ar' ? ar : en;
  const row = html => '<div class="row">'+html+'</div>';
  const label = text => '<div class="eyebrow">'+text+'</div>';
  const button = (action,text,attrs='') => '<button type="button" data-action="'+action+'" '+attrs+'>'+text+'</button>';
  const pill = text => '<span class="tag">'+text+'</span>';
  const link = (url,text) => '<a class="textlink" href="'+url+'">'+text+' ↗</a>';
  let current=0, data;
  function reset(){
    data={on:[true,true],received:[0,0],updates:0,items:[3,1,5],next:6,removed:null,
      bars:[5,2,4,1,3],pass:0,i:0,last:[],role:0,sent:false,test:0,result:null,answer:null};
  }
  const topics=()=>[
    ['Observer',t('Design patterns','أنماط التصميم'),t('Who gets the update?','من يصله التحديث؟'),
      t('A SafeRoute report notifies its subscribers when its status changes. Switch one subscriber off, then update the report.','عند تغيّر حالة بلاغ في SafeRoute يصل إشعار للمشتركين. ألغِ اشتراك أحد الطرفين ثم حدّث البلاغ.')],
    ['Stack',t('Data structures','هياكل البيانات'),t('Undo the last edit','تراجع عن آخر تعديل'),t('Push adds an edit to the right. Pop removes the most recent one. Predict which number will disappear.','تضيف Push تعديلاً إلى اليمين، وتحذف Pop آخر تعديل. توقّع الرقم الذي سيختفي.')],
    ['Queue',t('Data structures','هياكل البيانات'),t('Who is next?','من التالي؟'),t('Requests join on the right. Serve the oldest request on the left first, just like a line at a ticket counter.','تنضم الطلبات من اليمين. نخدم أول طلب وصل من اليسار، كما في طابور التذاكر.')],
    ['Bubble sort',t('Algorithm analysis','تحليل الخوارزميات'),t('Sort one pair at a time','رتّب الأرقام خطوة بخطوة'),t('Compare adjacent bars. Swap them if the left bar is taller. Each pass puts one more value in its final position.','قارن عمودين متجاورين وبدّل بينهما إذا كان الأيسر أعلى. في كل جولة يستقر رقم إضافي في مكانه الصحيح.')],
    ['OOP',t('Object-oriented programming','البرمجة كائنية التوجّه'),t('One method, two channels','دالة واحدة وقناتان'),t('Email and SMS inherit from Notification. Each overrides send() with a different implementation. Choose a channel and call the same method.','يرث الصنفان Email وSMS من Notification ويطبّق كل منهما الدالة send() بطريقته. اختر قناة وجرّب نفس الاستدعاء.')],
    ['Testing',t('Software testing','اختبار البرمجيات'),t('Catch a boundary bug','اكتشف خطأ عند الحدّ الأدنى'),t('A report needs at least 3 characters. The code checks length > 3. Which input exposes the bug?','الوصف يحتاج إلى 3 أحرف على الأقل. الكود يفحص <bdi>length > 3</bdi>. أي مدخل يكشف الخطأ؟')]
  ];
  function lab(){
    const d=data, list=topics(), [name,subject,title,desc]=list[current];
    let stage='',tools='',note='';
    const action=(key,text,disabled=false)=>button(key,text,'class="do" '+(disabled?'disabled':''));
    const choice=(key,text,on)=>button(key,text,'aria-pressed="'+on+'"');
    if(current===0){
      const status=[t('New','جديد'),t('Under review','قيد المراجعة'),t('In progress','قيد المعالجة'),t('Resolved','تم الحل')];
      stage='<div class="node lit">#024 · '+status[d.updates]+'</div>'+row(d.on.map((on,i)=>choice('sub'+i,
        (i?t('Field team','الفريق الميداني'):t('Reporter','مقدّم البلاغ'))+' · '+(on?t('On','مشترك'):t('Off','غير مشترك'))+'<small>'+t('Received ','الإشعارات ')+d.received[i]+'</small>',on)).join(''));
      tools=action('update',t('Update status','تحديث الحالة'),d.updates===3);
      note=d.updates===3?t('Report resolved. Reset to try a different subscription.','تم حل البلاغ. أعد التجربة لاختبار اشتراك مختلف.'):t('Next status · ','الحالة التالية · ')+status[d.updates+1];
    }else if(current<3){
      const stack=current===1;
      stage='<div dir="ltr">'+row(d.items.map((x,i)=>'<span class="num '+(i===(stack?d.items.length-1:0)?'lit':'')+'">'+x+'</span>').join('')||t('Empty','فارغ'))+'</div>'+pill(stack?'LIFO · Last in, first out':'FIFO · First in, first out');
      tools=action('add',(stack?'Push ':'Enqueue ')+d.next,d.items.length>=6)+button('remove',stack?'Pop':'Dequeue',d.items.length?'':'disabled');
      note=d.items.length===6?t('Display full. Remove an item first.','امتلأت مساحة العرض. احذف عنصرًا أولاً.'):d.removed===null?t('The highlighted item leaves next.','العنصر الملوّن سيخرج أولاً.') : t('Last removed · ','آخر عنصر خرج · ')+d.removed;
    }else if(current===3){
      stage='<div dir="ltr" class="row" style="align-items:end">'+d.bars.map((v,j)=>'<span class="num '+(d.last.includes(j)?'lit':'')+'" style="height:'+(24+v*19)+'px">'+v+'</span>').join('')+'</div>';
      tools=action('step',t('Compare next pair','قارن الزوج التالي'),d.pass===4);
      note=d.pass===4?t('Sorted in 10 comparisons.','اكتمل الترتيب بعشر مقارنات.'):(d.message?d.message()+' · ':'')+t('Pass ','الجولة ')+(d.pass+1)+' · '+t('Next ','التالي ')+d.bars[d.i]+' / '+d.bars[d.i+1];
    }else if(current===4){
      stage='<code dir="ltr">Notification.send()</code>'+row(['Email','SMS'].map((v,i)=>choice('role'+i,v,i===d.role)).join(''));
      tools=action('send','send()');
      note=d.sent?(d.role?t('Simulation · SMS sent to a phone number.','محاكاة · أُرسلت رسالة إلى رقم الهاتف.'):t('Simulation · Email delivered to an inbox.','محاكاة · وصلت الرسالة إلى البريد الإلكتروني.')):t('Choose a subclass. No real messages are sent.','اختر صنفًا فرعيًا. لن تُرسل رسائل حقيقية.');
    }else{
      stage=row(['AB','ABC','ABCD'].map((v,i)=>choice('test'+i,v,i===d.test)).join(''))+'<code dir="ltr">length = '+(d.test+2)+'</code>';
      tools=action('run',t('Run test','شغّل الاختبار'));
      note=d.result===null?t('Compare the requirement with the code.','قارن المطلوب بما ينفذه الكود.'):d.result?t('Pass. Both '+(d.test===0?'reject':'accept')+' this input. Try exactly 3.','نجح الاختبار وتطابقت النتيجتان. جرّب 3 أحرف بالضبط.'):t('Fail. Expected acceptance, got rejection. Fix: length >= 3.','فشل الاختبار. توقّعنا القبول لكن الكود رفضه. التصحيح <bdi>length >= 3</bdi>.');
    }
    document.getElementById('lab').innerHTML=label('0'+(current+1)+' / 06 · '+subject)+'<div class="row topic">'+list.map(([n],i)=>button('tab'+i,n,'aria-pressed="'+(current===i)+'" class="'+(current===i?'current':'')+'"')).join('')+'</div><h3>'+title+'</h3><p>'+desc+'</p><div class="stage">'+stage+'</div>'+row(tools+button('reset',t('Reset','إعادة')))+'<p class="note">'+note+'</p>';
  }
  function render(){
    const lessons=[
      ['oop',t('Introduction to OOP','مدخل إلى البرمجة الكائنية'),t('Model a report, then give two notification channels the same interface.','نمذجة بلاغ وتوحيد طريقة استدعاء قناتين للإشعارات.')],
      ['patterns',t('Software design patterns','أنماط تصميم البرمجيات'),t('Use Observer to decide who receives each report update.','تطبيق نمط المراقب لتحديد من تصله تحديثات البلاغ.')],
      ['testing',t('Software testing','اختبار البرمجيات'),t('Turn a requirement into test cases and isolate a boundary error.','تحويل متطلب إلى حالات اختبار وتحديد الخطأ عند الحدود.')]];
    page.innerHTML='<section class="split"><div>'+label(t('Teaching & learning','التدريس والتعلّم'))+
      '<h1>'+t('How does<br>the code<br><em>behave?</em>','كيف يتصرّف<br><em>الكود؟</em>')+'</h1><p class="lead">'+t('When I tutored classmates, I explained programming in Arabic and kept the English terms they saw in code. Here, I invite you to predict what happens, try it and explain the result.','كنت أشرح البرمجة لزملائي بالعربية وأستخدم المصطلحات الإنجليزية التي يرونها في الكود. في هذه التجارب أدعوك لتوقّع النتيجة أولًا، ثم اختبارها وتفسيرها.')+'</p>'+
      row('<a class="btn primary" href="#lab">'+t('Try a lab','جرّب المختبر')+' ↓</a><a class="btn secondary" href="#lectures">'+t('Sample lectures','نماذج المحاضرات')+'</a>')+
      '</div><div class="lab box" id="lab" style="scroll-margin-top:105px"></div></section>'+
      '<section id="lectures">'+label(t('Lecture notes · Arabic & English','مذكرات محاضرات · العربية والإنجليزية'))+'<h2>'+t('Three lessons from <em>SafeRoute.</em>','ثلاثة دروس من <em>SafeRoute</em>')+'</h2><div class="cards">'+lessons.map(([slug,title,desc],i)=>{
        const url='assets/lecture-'+slug+'.pdf';
        return '<article class="box">'+label('0'+(i+1)+' / PDF')+'<h3>'+title+'</h3><p>'+desc+'</p>'+row(link(url,t('View PDF','عرض الملف'))+'<a class="btn secondary" href="'+url+'" download>'+t('Download','تحميل')+' ↓</a>')+'</article>';
      }).join('')+'</div></section>'+
      '<section class="study box split"><div>'+label(t('Project-based learning','التعلّم القائم على المشاريع'))+'<h2>'+t('Follow a <em>road report.</em>','تتبّع <em>بلاغًا مروريًا</em>')+'</h2><p>'+t('A resident reports a pothole. What needs to happen before a field team can close the case?','أبلغ أحد السكان عن حفرة في الطريق. ما الذي يجب أن يحدث قبل أن يتمكن الفريق الميداني من إغلاق البلاغ؟')+'</p>'+link('analysis-safe-route.html',t('See my SafeRoute analysis','تحليل مشروع SafeRoute'))+'</div><div>'+
      [[t('Requirements','المتطلبات'),t('Define who can submit, assign and resolve a report. Write one acceptance rule for each role.','حدّد من يرسل البلاغ ومن يسنده ومن يغلقه، واكتب شرط قبول لكل دور.')],
      [t('Database design','تصميم قواعد البيانات'),t('Sketch the relationship between Report and StatusHistory. One report can have many dated changes.','ارسم العلاقة بين البلاغ وسجل الحالات. يمكن أن يرتبط البلاغ الواحد بعدة تغييرات مؤرّخة.')],
      [t('Software architecture','معمارية البرمجيات'),t('Trace a status change from a React form through the ASP.NET Core API to SQL Server. Where should permission checks live?','تتبّع تغيير الحالة من نموذج React عبر واجهة ASP.NET Core إلى SQL Server. أين يجب فحص الصلاحيات؟')],
      [t('Verification','التحقق'),t('Try closing the report as a resident and as an assigned team member. Check the response and stored status after each attempt.','جرّب إغلاق البلاغ بحساب مواطن ثم بحساب عضو الفريق المكلّف. افحص الاستجابة والحالة المخزّنة بعد كل محاولة.')]].map(([q,a],i)=>'<details '+(!i?'open':'')+'><summary>0'+(i+1)+' · '+q+'</summary><p>'+a+'</p></details>').join('')+'</div></section>'+
      '<section class="split"><div>'+label(t('Teaching interests','مجالات التدريس'))+'<h2>'+t('Beyond the labs','مواضيع إضافية')+'</h2>'+row(t(['OOP','Design patterns','Architecture','Testing','Data structures','Algorithms','Discrete mathematics','Databases','Systems analysis'],['البرمجة الكائنية','أنماط التصميم','المعمارية','الاختبار','هياكل البيانات','الخوارزميات','الرياضيات المتقطعة','قواعد البيانات','تحليل النظم']).map(pill).join(''))+'</div><article class="box">'+label(t('Academic highlights','إنجازات أكاديمية'))+'<h3 style="margin-top:16px">'+t('B.Sc. in Software Engineering','بكالوريوس هندسة البرمجيات')+'</h3><p>'+t('Al-Zaytoonah University of Jordan · Excellent standing. Recognized on both the faculty and university honor rolls.','جامعة الزيتونة الأردنية بتقدير امتياز. أُدرج اسمي على لوحتي شرف الكلية والجامعة.')+'</p><strong>'+t('1st place · ACM Crack the Code, 2025','المركز الأول في مسابقة ACM Crack the Code عام 2025')+'</strong></article></section>';
    lab();
  }
  page.addEventListener('click',event=>{
    const key=event.target.closest('button')?.dataset.action;
    if(!key)return;
    const d=data, n=Number(key.slice(-1));
    if(key.startsWith('tab')){current=n;reset();}
    else if(key==='reset')reset();
    else if(key.startsWith('sub')) d.on[n]=!d.on[n];
    else if(key==='update'){d.updates++;d.on.forEach((v,i)=>{if(v)d.received[i]++});}
    else if(key==='add') d.items.push(d.next++);
    else if(key==='remove') d.removed=current===1?d.items.pop():d.items.shift();
    else if(key==='step'){
      const i=d.i, b=d.bars, swap=b[i]>b[i+1];
      d.last=[i,i+1];
      if(swap)[b[i],b[i+1]]=[b[i+1],b[i]];
      d.message=()=>swap?t('Swapped','تم التبديل'):t('Kept order','بقي الترتيب');
      if(++d.i===b.length-1-d.pass){d.pass++;d.i=0;}
    }else if(key.startsWith('role')){d.role=n;d.sent=false;}
    else if(key==='send')d.sent=true;
    else if(key.startsWith('test')){d.test=n;d.result=null;}
    else if(key==='run'){const len=d.test+2;d.result=(len>=3)===(len>3);}
    lab();
    const target=page.querySelector('[data-action="'+key+'"]');
    (target.disabled?page.querySelector('[data-action="reset"]'):target).focus({preventScroll:true});
  });
  reset();render();
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();