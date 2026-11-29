(function(){
var $=function(i){return document.getElementById(i)};
var S=function(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
var W=function(k,v){localStorage.setItem(k,JSON.stringify(v))};
var lang=S('lang','ar');
var T={
ar:{title:'منشئ العقود',lang:'English',nNew:'عقد جديد',nList:'العقود المحفوظة',nSet:'بيانات المؤسسة',
 opt:'(اختياري)',lCN:'اسم العميل',lCP:'رقم الجوال',lCE:'البريد الإلكتروني',lReg:'الرقم الموحد (السجل)',lSD:'تاريخ بداية العقد',lED:'تاريخ نهاية العقد',
 lSv:'اسم الخدمة',lVal:'قيمة الخدمة',lVis:'عدد الزيارات',lCL:'لغة العقد',lTerms:'بنود العقد',bPrev:'معاينة',bSave:'حفظ العقد (PDF)',bReset:'مسح',
 lOrg:'اسم المؤسسة',lAddr:'العنوان',lTel:'أرقام التواصل',lLogo:'اللوقو',lDef:'البنود الافتراضية (تظهر تلقائياً في كل عقد جديد)',bSet:'حفظ البيانات',
 setHint:'تُحفظ البيانات على هذا الجهاز فقط.',units:{day:'بالأيام',week:'بالأسابيع',month:'بالأشهر'},
 contract:'عقد خدمة',client:'العميل',phone:'الجوال',email:'البريد',reg:'الرقم الموحد (السجل)',from:'تاريخ البداية',to:'تاريخ النهاية',svc:'الخدمة',val:'قيمة الخدمة',vis:'عدد الزيارات',
 terms:'بنود العقد',p1:'الطرف الأول (المؤسسة)',p2:'الطرف الثاني (العميل)',noList:'لا توجد عقود محفوظة بعد.',dl:'تحميل PDF',del:'حذف',date:'التاريخ',saved:'تم حفظ العقد وتنزيل ملف PDF',
 need:'من فضلك املأ: ',cols:['العميل','الخدمة','القيمة','من','إلى','']},
en:{title:'Contract Generator',lang:'عربي',nNew:'New contract',nList:'Saved contracts',nSet:'Company details',
 opt:'(optional)',lCN:'Client name',lCP:'Mobile number',lCE:'Email',lReg:'Unified number (registry)',lSD:'Contract start date',lED:'Contract end date',
 lSv:'Service name',lVal:'Service value',lVis:'Number of visits',lCL:'Contract language',lTerms:'Contract terms',bPrev:'Preview',bSave:'Save contract (PDF)',bReset:'Clear',
 lOrg:'Company name',lAddr:'Address',lTel:'Contact numbers',lLogo:'Logo',lDef:'Default terms (pre-filled in every new contract)',bSet:'Save details',
 setHint:'Details are stored on this device only.',units:{day:'per day',week:'per week',month:'per month'},
 contract:'Service Contract',client:'Client',phone:'Mobile',email:'Email',reg:'Unified number (registry)',from:'Start date',to:'End date',svc:'Service',val:'Service value',vis:'Number of visits',
 terms:'Contract terms',p1:'First party (Company)',p2:'Second party (Client)',noList:'No saved contracts yet.',dl:'Download PDF',del:'Delete',date:'Date',saved:'Contract saved and PDF downloaded',
 need:'Please fill: ',cols:['Client','Service','Value','From','To','']}};
var LBL={ar:T.ar,en:T.en};
function t(){return T[lang]}
function setLang(l){lang=l;W('lang',l);document.documentElement.lang=l;document.documentElement.dir=l=='ar'?'rtl':'ltr';
 var x=t();$('appTitle').textContent=x.title;$('langBtn').textContent=x.lang;
 ['nNew','nList','nSet','bPrev','bSave','bReset','bSet','setHint'].forEach(function(i){$(i).textContent=x[i]});
 ['lCN','lCP','lCE'].forEach(function(i,n){$(i).innerHTML=x[i]+' <small>'+x.opt+'</small>'});
 ['lReg','lSD','lED','lSv','lVal','lVis','lCL','lTerms','lOrg','lAddr','lTel','lLogo','lDef'].forEach(function(i){$(i).textContent=x[i]});
 var u=$('visitUnit'),cur=u.value||'day';u.innerHTML='';['day','week','month'].forEach(function(k){var o=document.createElement('option');o.value=k;o.textContent=x.units[k];u.appendChild(o)});u.value=cur;
 renderList()}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function settings(){return S('settings',{orgName:'',orgAddr:'',orgTel:'',logo:'',defTerms:'1. يلتزم الطرف الأول بتنفيذ الخدمة الموضحة أعلاه وفق المدة المتفق عليها.\n2. يلتزم الطرف الثاني بسداد قيمة الخدمة في المواعيد المتفق عليها.\n3. أي تعديل على هذا العقد لا يعتد به إلا بموافقة كتابية من الطرفين.'})}
function loadSettings(){var s=settings();$('orgName').value=s.orgName;$('orgAddr').value=s.orgAddr;$('orgTel').value=s.orgTel;$('defTerms').value=s.defTerms;
 if(s.logo){$('logoPrev').src=s.logo;$('logoPrev').style.display='block'}else $('logoPrev').style.display='none'}
$('logoFile').onchange=function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){var img=new Image();img.onload=function(){
 var c=document.createElement('canvas'),m=300,k=Math.min(1,m/Math.max(img.width,img.height));c.width=img.width*k;c.height=img.height*k;c.getContext('2d').drawImage(img,0,0,c.width,c.height);
 var s=settings();s.logo=c.toDataURL('image/png');W('settings',s);loadSettings()};img.src=r.result};r.readAsDataURL(f)};
$('bSet').onclick=function(){var s=settings();s.orgName=$('orgName').value;s.orgAddr=$('orgAddr').value;s.orgTel=$('orgTel').value;s.defTerms=$('defTerms').value;W('settings',s);
 if(!$('terms').value)$('terms').value=s.defTerms;alert('✔')};
function data(){return{id:Date.now(),clientName:$('clientName').value.trim(),clientPhone:$('clientPhone').value.trim(),clientEmail:$('clientEmail').value.trim(),reg:$('reg').value.trim(),
 start:$('start').value,end:$('end').value,service:$('service').value.trim(),value:$('value').value,cur:$('cur').value.trim(),visits:$('visits').value,visitUnit:$('visitUnit').value,clang:$('clang').value,terms:$('terms').value.trim()}}
function missing(d){var m=[],x=t();if(!d.reg)m.push(x.lReg);if(!d.start)m.push(x.lSD);if(!d.end)m.push(x.lED);if(!d.service)m.push(x.lSv);if(!d.value)m.push(x.lVal);return m}
function sheetHTML(d,L){var x=T[L],s=settings(),dir=L=='ar'?'rtl':'ltr';
 var rows=[];if(d.clientName)rows.push([x.client,d.clientName]);if(d.clientPhone)rows.push([x.phone,d.clientPhone]);if(d.clientEmail)rows.push([x.email,d.clientEmail]);
 rows.push([x.reg,d.reg],[x.from,d.start],[x.to,d.end],[x.svc,d.service],[x.val,d.value+' '+d.cur]);
 if(d.visits)rows.push([x.vis,d.visits+' ('+x.units[d.visitUnit]+')']);
 return '<div class="sheet" dir="'+dir+'" style="text-align:'+(L=='ar'?'right':'left')+'"><div class="head">'+(s.logo?'<img src="'+s.logo+'">':'')+
 '<div class="org"><h2>'+esc(s.orgName)+'</h2><div>'+esc(s.orgAddr)+'</div><div>'+esc(s.orgTel)+'</div></div><div style="font-size:12.5px;white-space:nowrap">'+x.date+': '+new Date().toISOString().slice(0,10)+'</div></div>'+
 '<h3>'+x.contract+'</h3><table>'+rows.map(function(r){return'<tr><th>'+esc(r[0])+'</th><td>'+esc(r[1])+'</td></tr>'}).join('')+'</table>'+
 '<b>'+x.terms+'</b><div class="terms">'+esc(d.terms)+'</div><div class="sign"><div>'+x.p1+'<br>'+esc(s.orgName)+'</div><div>'+x.p2+'<br>'+esc(d.clientName)+'</div></div></div>'}
function fullHTML(d){var Ls=d.clang=='both'?['ar','en']:[d.clang];return Ls.map(function(L){return sheetHTML(d,L)}).join('')}
$('bPrev').onclick=function(){var d=data(),m=missing(d);if(m.length){alert(t().need+m.join('، '));return}var b=$('prevBox');b.hidden=false;b.innerHTML=fullHTML(d);b.scrollIntoView({behavior:'smooth'})};
function pdf(d,name){var w=$('sheet'),od=document.documentElement.dir;w.innerHTML=fullHTML(d);document.documentElement.dir='ltr';
 return html2pdf().set({margin:0,filename:name,image:{type:'jpeg',quality:.95},html2canvas:{scale:2,useCORS:true,foreignObjectRendering:true,scrollX:0,scrollY:0},jsPDF:{unit:'mm',format:'a4',orientation:'portrait'},pagebreak:{mode:[]}}).from(w).save().then(function(){document.documentElement.dir=od},function(e){document.documentElement.dir=od;throw e})}
function fname(d){return 'contract-'+(d.clientName||d.service||d.id).replace(/[^\w\u0600-\u06FF-]+/g,'_')+'-'+d.start+'.pdf'}
$('f').onsubmit=function(e){e.preventDefault();var d=data(),m=missing(d);if(m.length){alert(t().need+m.join('، '));return}
 var a=S('contracts',[]);a.unshift(d);W('contracts',a);renderList();pdf(d,fname(d)).then(function(){alert(t().saved)})};
$('f').onreset=function(){setTimeout(function(){$('terms').value=settings().defTerms;$('prevBox').hidden=true},0)};
function renderList(){var a=S('contracts',[]),x=t(),b=$('listBox');if(!a.length){b.innerHTML='<p>'+x.noList+'</p>';return}
 b.innerHTML='<table><tr>'+x.cols.map(function(c){return'<th>'+c+'</th>'}).join('')+'</tr>'+a.map(function(d){return'<tr><td>'+esc(d.clientName||'-')+'</td><td>'+esc(d.service)+'</td><td>'+esc(d.value+' '+d.cur)+'</td><td>'+esc(d.start)+'</td><td>'+esc(d.end)+'</td><td><button class="btn" data-dl="'+d.id+'">'+x.dl+'</button> <button class="btn red" data-del="'+d.id+'">'+x.del+'</button></td></tr>'}).join('')+'</table>'}
$('listBox').onclick=function(e){var a=S('contracts',[]),id=e.target.getAttribute('data-dl'),dl=e.target.getAttribute('data-del');
 if(id){var d=a.filter(function(c){return String(c.id)==id})[0];if(d)pdf(d,fname(d))}
 if(dl){W('contracts',a.filter(function(c){return String(c.id)!=dl}));renderList()}};
document.querySelectorAll('nav button').forEach(function(b){b.onclick=function(){document.querySelectorAll('nav button,.tab').forEach(function(n){n.classList.remove('on')});b.classList.add('on');$('t-'+b.dataset.t).classList.add('on')}});
$('langBtn').onclick=function(){setLang(lang=='ar'?'en':'ar')};
loadSettings();$('terms').value=settings().defTerms;setLang(lang);
})();
