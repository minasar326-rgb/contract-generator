(function(){
var $=function(i){return document.getElementById(i)};
var S=function(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
var W=function(k,v){localStorage.setItem(k,JSON.stringify(v))};
var lang=S('lang','ar'),curTheme=S('theme',0),curLay=S('layout',0),clang='ar',editing=null,user=null,db=null,unsub=null;
var THEMES=[
 {n:'Navy',c1:'#1e3a5f',c2:'#1e3a5f',c3:'#8a6d3b',soft:'#f4f6f8'},
 {n:'Slate',c1:'#334155',c2:'#334155',c3:'#64748b',soft:'#f1f5f9'},
 {n:'Forest',c1:'#1f4d3a',c2:'#1f4d3a',c3:'#8a6d3b',soft:'#f2f6f4'},
 {n:'Burgundy',c1:'#6b2737',c2:'#6b2737',c3:'#8a6d3b',soft:'#f8f3f4'},
 {n:'Charcoal',c1:'#1f2933',c2:'#1f2933',c3:'#6b7280',soft:'#f3f4f6'}];
var DEF_AR='يلتزم الطرف الأول بتنفيذ الخدمة الموضحة أعلاه وفق المدة المتفق عليها وبأعلى معايير الجودة.\nيلتزم الطرف الثاني بسداد قيمة الخدمة في المواعيد المتفق عليها.\nتُعتبر بيانات الطرفين سرية ولا يجوز الإفصاح عنها لأي جهة دون موافقة كتابية.\nأي تعديل على هذا العقد لا يُعتد به إلا بموافقة كتابية من الطرفين.';
var DEF_EN='The First Party shall deliver the service described above within the agreed period and to a high standard of quality.\nThe Second Party shall pay the service value on the agreed dates.\nBoth parties shall keep all shared information confidential.\nAny amendment to this contract is valid only with written consent of both parties.';
var T={
ar:{title:'استوديو العقود',sub:'أنشئ عقداً احترافياً في دقيقة',lang:'English',nDash:'لوحة التحكم',nNew:'+ عقد جديد',nList:'العقود المحفوظة',nSet:'بيانات المؤسسة',
 heroT:'أهلاً بك',heroP:'أنشئ، احفظ، وحمّل عقودك بصيغة PDF بتصميم أنيق وألوان تختارها بنفسك. بياناتك تتزامن على كل أجهزتك.',heroBtn:'+ إنشاء عقد جديد',
 recentT:'آخر العقود',fT:'بيانات العقد',pvT:'المعاينة المباشرة',listT:'العقود المحفوظة',setT:'بيانات المؤسسة',
 lCN:'اسم العميل',lCP:'رقم الجوال',lCE:'البريد الإلكتروني',opt:'(اختياري)',lReg:'الرقم الموحد (السجل) *',lNo:'رقم العقد',lSD:'تاريخ بداية العقد *',lED:'تاريخ نهاية العقد *',lSv:'اسم الخدمة *',lVal:'قيمة الخدمة *',lVis:'عدد الزيارات',lCL:'لغة العقد',lTheme:'تصميم العقد',lTerms:'بنود العقد',
 bSave:'💾 حفظ وتحميل PDF',bPdf:'⬇ تحميل PDF فقط',bPrint:'🖨 طباعة',bReset:'مسح',
 lOrg:'اسم المؤسسة',lAddr:'العنوان',lTel:'أرقام التواصل',lLogo:'اللوقو',lDef:'البنود الافتراضية (تظهر تلقائياً في كل عقد جديد)',bSet:'حفظ البيانات',
 units:{day:'بالأيام',week:'بالأسابيع',month:'بالأشهر'},cl:{ar:'عربي',en:'English',both:'عربي + English'},
 contract:'عقد خدمة',no:'رقم العقد',client:'العميل',phone:'الجوال',email:'البريد',reg:'الرقم الموحد (السجل)',from:'تاريخ البداية',to:'تاريخ النهاية',svc:'الخدمة',val:'قيمة الخدمة',vis:'عدد الزيارات',sched:'جدول الزيارات',visit:'زيارة',
 terms:'بنود العقد',p1:'الطرف الأول (المؤسسة)',p2:'الطرف الثاني (العميل)',sig:'التوقيع',date:'التاريخ',
 noList:'لا توجد عقود محفوظة بعد.',dl:'PDF',del:'حذف',edit:'تعديل',saved:'تم حفظ العقد وتنزيل PDF ✔',need:'من فضلك املأ: ',cols:['الرقم','العميل','الخدمة','القيمة','الفترة',''],
 q:'بحث...',exp:'تصدير نسخة احتياطية',imp:'استيراد',
 st:['عدد العقود','إجمالي القيمة','عقود هذا الشهر','إجمالي الزيارات'],
 local:'● محلي',cloud:'☁ متزامن',auth:'☁ تسجيل الدخول للمزامنة',out:'خروج',aT:'تسجيل الدخول للمزامنة',aP:'سجّل دخولك لتظهر عقودك على كل أجهزتك.',gBtn:'تسجيل الدخول بحساب Google',aOr:'أو بالبريد الإلكتروني',aIn:'دخول',aUp:'إنشاء حساب',aClose:'إغلاق',
 setHintL:'تُحفظ البيانات على هذا الجهاز. سجّل الدخول لمزامنتها على كل الأجهزة.',setHintC:'بياناتك متزامنة مع حسابك على كل الأجهزة.',editing:'أنت تعدّل العقد رقم ',defTerms:DEF_AR,confirm:'حذف هذا العقد؟',noCloud:'المزامنة غير مفعّلة بعد.'},
en:{title:'Contract Studio',sub:'Create a professional contract in a minute',lang:'عربي',nDash:'Dashboard',nNew:'+ New contract',nList:'Saved contracts',nSet:'Company details',
 heroT:'Welcome',heroP:'Create, save and download contracts as PDF with an elegant design and colors you choose. Your data syncs across all your devices.',heroBtn:'+ Create new contract',
 recentT:'Latest contracts',fT:'Contract details',pvT:'Live preview',listT:'Saved contracts',setT:'Company details',
 lCN:'Client name',lCP:'Mobile number',lCE:'Email',opt:'(optional)',lReg:'Unified number (registry) *',lNo:'Contract no.',lSD:'Contract start date *',lED:'Contract end date *',lSv:'Service name *',lVal:'Service value *',lVis:'Number of visits',lCL:'Contract language',lTheme:'Contract design',lTerms:'Contract terms',
 bSave:'💾 Save & download PDF',bPdf:'⬇ Download PDF only',bPrint:'🖨 Print',bReset:'Clear',
 lOrg:'Company name',lAddr:'Address',lTel:'Contact numbers',lLogo:'Logo',lDef:'Default terms (pre-filled in every new contract)',bSet:'Save details',
 units:{day:'by days',week:'by weeks',month:'by months'},cl:{ar:'عربي',en:'English',both:'عربي + English'},
 contract:'Service Contract',no:'Contract no.',client:'Client',phone:'Mobile',email:'Email',reg:'Unified number (registry)',from:'Start date',to:'End date',svc:'Service',val:'Service value',vis:'Number of visits',sched:'Visit schedule',visit:'Visit',
 terms:'Contract terms',p1:'First party (Company)',p2:'Second party (Client)',sig:'Signature',date:'Date',
 noList:'No saved contracts yet.',dl:'PDF',del:'Delete',edit:'Edit',saved:'Contract saved and PDF downloaded ✔',need:'Please fill: ',cols:['No.','Client','Service','Value','Period',''],
 q:'Search...',exp:'Export backup',imp:'Import',
 st:['Contracts','Total value','This month','Total visits'],
 local:'● Local',cloud:'☁ Synced',auth:'☁ Sign in to sync',out:'Sign out',aT:'Sign in to sync',aP:'Sign in so your contracts appear on all your devices.',gBtn:'Sign in with Google',aOr:'or with email',aIn:'Sign in',aUp:'Create account',aClose:'Close',
 setHintL:'Data is stored on this device. Sign in to sync across devices.',setHintC:'Your data is synced with your account on all devices.',editing:'You are editing contract ',defTerms:DEF_EN,confirm:'Delete this contract?',noCloud:'Cloud sync is not enabled yet.'}};
function t(){return T[lang]}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function toast(m){var e=$('toast');e.textContent=m;e.hidden=false;clearTimeout(toast.h);toast.h=setTimeout(function(){e.hidden=true},3000)}
/* ---------- storage (local cache + optional Firebase) ---------- */
var ADMIN=false,ADM=[],ORGS=[],OWNER='minasar326@gmail.com',PINH='0491716f989de4d6766670bc28671a5145baf9703d5e2ec5a7cc13f079f37e3a';
function contracts(){return ADMIN?ADM:S('contracts',[])}
function settings(){var d={orgName:'',orgAddr:'',orgTel:'',logo:'',defTerms:''};var s=S('settings',d);if(!s.defTerms)s.defTerms=T[lang].defTerms;return s}
function saveContracts(a){if(!ADMIN)W('contracts',a)}
function cloudSaveContract(d){if(user&&db&&!ADMIN)db.collection('users').doc(user.uid).collection('contracts').doc(String(d.id)).set(d).catch(fail)}
function cloudDelContract(id){if(user&&db&&!ADMIN)db.collection('users').doc(user.uid).collection('contracts').doc(String(id)).delete().catch(fail)}
function cloudSaveSettings(s){if(user&&db&&!ADMIN)db.collection('users').doc(user.uid).collection('meta').doc('settings').set(Object.assign({},s,{ownerUid:user.uid,email:user.email||''})).catch(fail)}
function fail(e){toast('⚠ '+(e&&e.message||e))}
/* ---------- helpers ---------- */
function fmtNum(n){return Number(n||0).toLocaleString('en-US')}
function addStep(d,i,unit){var x=new Date(d+'T00:00:00');if(isNaN(x))return null;if(unit=='month')x.setMonth(x.getMonth()+i);else x.setDate(x.getDate()+i*(unit=='week'?7:1));var p=function(n){return String(n).padStart(2,'0')};return x.getFullYear()+'-'+p(x.getMonth()+1)+'-'+p(x.getDate())}
function nextNo(){var y=new Date().getFullYear(),a=contracts().filter(function(c){return String(c.no||'').indexOf('CT-'+y)==0});return 'CT-'+y+'-'+String(a.length+1).padStart(4,'0')}
function data(){return{id:editing?editing.id:Date.now(),no:$('no').value||nextNo(),clientName:$('clientName').value.trim(),clientPhone:$('clientPhone').value.trim(),clientEmail:$('clientEmail').value.trim(),reg:$('reg').value.trim(),
 start:$('start').value,end:$('end').value,service:$('service').value.trim(),value:$('value').value,cur:$('cur').value.trim(),visits:$('visits').value,visitUnit:$('visitUnit').value,clang:clang,theme:curTheme,layout:curLay,terms:$('terms').value.trim(),created:editing?editing.created:new Date().toISOString().slice(0,10)}}
function missing(d){var m=[],x=t();if(!d.reg)m.push(x.lReg.replace(' *',''));if(!d.start)m.push(x.lSD.replace(' *',''));if(!d.end)m.push(x.lED.replace(' *',''));if(!d.service)m.push(x.lSv.replace(' *',''));if(!d.value)m.push(x.lVal.replace(' *',''));return m}
/* ---------- contract sheet ---------- */
function sheetHTML(d,L,ph){var x=T[L],s=(ADMIN&&d._uid&&ORGS.filter(function(o){return o._uid==d._uid})[0])||settings(),th=THEMES[d.theme||0]||THEMES[0],dir=L=='ar'?'rtl':'ltr',P=function(v){return esc(v||(ph?'—':''))};
 var terms=(d.terms||'').split(/\n+/).map(function(l){return l.replace(/^\s*\d+[\.\-\)]\s*/,'').trim()}).filter(Boolean);
 var chips='',n=parseInt(d.visits)||0;if(n>0&&d.start){var a=[];for(var i=0;i<Math.min(n,30);i++){var dt=addStep(d.start,i,d.visitUnit);if(dt)a.push('<span class="chip">'+x.visit+' '+(i+1)+' · '+dt+'</span>')}chips=a.join('')+(n>30?'<span class="chip">+'+(n-30)+'</span>':'')}
 var logo=s.logo?'<img src="'+s.logo+'">':'<span>'+esc((s.orgName||'C').trim().charAt(0).toUpperCase())+'</span>';
 return '<div class="sheet lay'+(d.layout||0)+'" dir="'+dir+'" style="--c1:'+th.c1+';--c2:'+th.c2+';--c3:'+th.c3+';--soft:'+th.soft+';text-align:'+(L=='ar'?'right':'left')+'">'+
 '<div class="wm">'+esc((s.orgName||'C').trim().charAt(0).toUpperCase())+'</div><div class="band"><div class="lg">'+logo+'</div><div class="org"><h2>'+P(s.orgName)+'</h2><div>'+esc(s.orgAddr)+'</div><div>'+esc(s.orgTel)+'</div></div><div class="tt"><h3>'+x.contract+'</h3><div>'+x.no+': '+esc(d.no||'')+'</div></div></div>'+
 '<div class="body"><div class="parties"><div class="pc"><small>'+x.p1+'</small><b>'+P(s.orgName)+'</b><span>'+esc(s.orgTel)+'</span></div>'+
 '<div class="pc"><small>'+x.p2+'</small><b>'+P(d.clientName)+'</b><span>'+esc([d.clientPhone,d.clientEmail].filter(Boolean).join(' · '))+'</span></div></div>'+
 '<div class="grid2"><div class="cell w2"><small>'+x.svc+'</small><b>'+P(d.service)+'</b></div><div class="cell"><small>'+x.reg+'</small><b>'+P(d.reg)+'</b></div>'+
 '<div class="cell"><small>'+x.from+'</small><b>'+P(d.start)+'</b></div><div class="cell"><small>'+x.to+'</small><b>'+P(d.end)+'</b></div><div class="cell"><small>'+x.vis+'</small><b>'+(n?n+' ('+x.units[d.visitUnit]+')':'—')+'</b></div></div>'+
 '<div class="value"><small>'+x.val+'</small><b>'+(d.value?fmtNum(d.value)+' '+esc(d.cur):'—')+'</b></div>'+
 (chips?'<h4>'+x.sched+'</h4><div class="chips">'+chips+'</div>':'')+
 '<h4>'+x.terms+'</h4>'+terms.map(function(l,i){return'<div class="tm"><i>'+(i+1)+'</i><p>'+esc(l)+'</p></div>'}).join('')+
 '<div class="sign"><div class="sg"><small>'+x.p1+'</small><b>'+esc(s.orgName)+'</b></div><div class="sg"><small>'+x.p2+'</small><b>'+esc(d.clientName)+'</b></div></div>'+
 '<p style="text-align:center;color:#9ca3af;font-size:11px;margin:10px 0 0">'+x.date+': '+(d.created||new Date().toISOString().slice(0,10))+'</p></div><div class="foot"></div></div>'}
function fullHTML(d,ph){var Ls=d.clang=='both'?['ar','en']:[d.clang||'ar'];return Ls.map(function(L){return sheetHTML(d,L,ph)}).join('')}
function livePreview(){var d=data(),b=$('pvBox'),sc=$('pvScale');sc.innerHTML=fullHTML(d,true);var w=b.clientWidth-24,k=Math.min(1,w/794);sc.style.transform='scale('+k+')';sc.style.margin='0';b.style.height=(sc.offsetHeight*k+24)+'px';b.style.padding='12px'}
function pdf(d,name){var w=$('sheet'),od=document.documentElement.dir;w.innerHTML=fullHTML(d);document.documentElement.dir='ltr';
 w.querySelectorAll('.sheet').forEach(function(s){var h=s.scrollHeight,pages=Math.max(1,Math.ceil(h/1122));s.style.height=(pages*1122)+'px'});
 var wait=document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve();
 return wait.then(function(){return html2pdf().set({margin:0,filename:name,image:{type:'jpeg',quality:.97},html2canvas:{scale:2,useCORS:true,foreignObjectRendering:true,scrollX:0,scrollY:0},jsPDF:{unit:'mm',format:'a4',orientation:'portrait'},pagebreak:{mode:[]}}).from(w).save()}).then(function(){document.documentElement.dir=od},function(e){document.documentElement.dir=od;throw e})}
function fname(d){return (d.no||'contract')+'-'+(d.clientName||d.service||'').replace(/[^\w\u0600-\u06FF-]+/g,'_')+'.pdf'}
/* ---------- UI text ---------- */
function setLang(l){lang=l;W('lang',l);document.documentElement.lang=l;document.documentElement.dir=l=='ar'?'rtl':'ltr';var x=t();
 $('appTitle').textContent=x.title;$('appSub').textContent=x.sub;$('langBtn').textContent=x.lang;
 ['nDash','nNew','nList','nSet','heroT','heroP','recentT','fT','pvT','listT','setT','bSave','bPdf','bPrint','bReset','bSet','aT','aP','aOr','aIn','aUp','aClose','gBtn'].forEach(function(i){$(i).textContent=x[i]});
 $('heroBtn').textContent=x.heroBtn;$('bExport').textContent=x.exp;$('bImportL').firstChild.textContent=x.imp;$('q').placeholder=x.q;
 [['lCN',1],['lCP',1],['lCE',1]].forEach(function(p){$(p[0]).innerHTML=x[p[0]]+' <small>'+x.opt+'</small>'});
 ['lReg','lNo','lSD','lED','lSv','lVal','lVis','lCL','lTheme','lTerms','lOrg','lAddr','lTel','lLogo','lDef'].forEach(function(i){$(i).textContent=x[i]});
 var u=$('visitUnit'),cur=u.value||'day';u.innerHTML='';['day','week','month'].forEach(function(k){var o=document.createElement('option');o.value=k;o.textContent=x.units[k];u.appendChild(o)});u.value=cur;
 document.querySelectorAll('#clangSeg button').forEach(function(b){b.textContent=x.cl[b.dataset.v]});
 if($('cur').value==='ر.س'||$('cur').value==='SAR')$('cur').value=l=='ar'?'ر.س':'SAR';
 $('authBtn').textContent=user?x.out+' ('+(user.email||'')+')':x.auth;badge();$('setHint').textContent=user?x.setHintC:x.setHintL;
 if(!editing||!$('terms').value)$('terms').value=settings().defTerms;
 renderAll()}
function badge(){var b=$('syncBadge');b.className='badge '+(user?'on':'off');b.textContent=user?t().cloud:t().local}
var LAYS=['رسمي','بإطار','بسيط','رأس ملوّن خفيف'];
function layoutsUI(){var b=$('layouts');if(!b)return;b.innerHTML='';LAYS.forEach(function(n,i){var e=document.createElement('button');e.type='button';e.className='lay'+(i==curLay?' on':'');e.textContent=n;e.onclick=function(){curLay=i;W('layout',i);layoutsUI();livePreview()};b.appendChild(e)})}
function themesUI(){layoutsUI();var b=$('themes');b.innerHTML='';THEMES.forEach(function(th,i){var e=document.createElement('div');e.className='th'+(i==curTheme?' on':'');e.title=th.n;e.style.background=th.c1;e.onclick=function(){curTheme=i;W('theme',i);themesUI();livePreview()};b.appendChild(e)})}

function renderCharts(){var a=contracts(),en=lang=='en',now=new Date(),M=[],i;
 for(i=5;i>=0;i--){var d=new Date(now.getFullYear(),now.getMonth()-i,1);M.push({k:d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'),l:d.toLocaleDateString(en?'en-US':'ar-EG',{month:'short'}),v:0})}
 a.forEach(function(c){var k=(c.created||c.start||'').slice(0,7);M.forEach(function(m){if(m.k==k)m.v+=Number(c.value||0)})});
 var mx=Math.max.apply(null,M.map(function(m){return m.v}).concat([1])),bw=100/6,s='<svg viewBox="0 0 300 150" class="bars">';
 M.forEach(function(m,j){var h=Math.max(m.v?4:2,m.v/mx*110),x=j*50+10;s+='<rect class="bar" x="'+x+'" y="'+(120-h)+'" width="30" height="'+h+'" rx="'+Math.min(8,h/2)+'" style="animation-delay:'+(j*70)+'ms"/><text x="'+(x+15)+'" y="141" text-anchor="middle">'+m.l+'</text>'});
 $('barC').innerHTML=s+'</svg>';
 var td=new Date().toISOString().slice(0,10),act=0,soon=0,exp=0,up=0;
 a.forEach(function(c){if(c.end&&c.end<td)exp++;else if(c.start&&c.start>td)up++;else{var dd=c.end?(new Date(c.end)-new Date(td))/864e5:999;if(dd<=30)soon++;else act++}});
 var L=en?['Active','Ending soon','Upcoming','Expired']:['ساري','ينتهي قريباً','قادم','منتهي'],C=['#1e3a5f','#8a6d3b','#64748b','#a8b2bf'],V=[act,soon,up,exp],T=V.reduce(function(p,q){return p+q},0),R=44,CI=2*Math.PI*R,off=0;
 var ds='<div class="donw"><svg viewBox="0 0 120 120" class="don"><circle cx="60" cy="60" r="'+R+'" fill="none" stroke="#e5e8ec" stroke-width="16"/>';
 if(T)V.forEach(function(v,j){if(!v)return;var len=v/T*CI;ds+='<circle cx="60" cy="60" r="'+R+'" fill="none" stroke="'+C[j]+'" stroke-width="16" stroke-dasharray="'+len+' '+(CI-len)+'" stroke-dashoffset="'+(-off)+'" transform="rotate(-90 60 60)"/>';off+=len});
 ds+='<text x="60" y="66" text-anchor="middle" class="dt">'+T+'</text></svg><ul class="leg">'+L.map(function(n,j){return'<li><i style="background:'+C[j]+'"></i>'+n+' <b>'+V[j]+'</b></li>'}).join('')+'</ul></div>';
 $('donC').innerHTML=ds;
 $('chT1').textContent=en?'Contract value · last 6 months':'قيمة العقود · آخر 6 أشهر';$('chT2').textContent=en?'Contract status':'حالة العقود'}
function renderStats(){renderCharts();var a=contracts(),x=t(),m=new Date().toISOString().slice(0,7),tot=a.reduce(function(s,c){return s+Number(c.value||0)},0),vis=a.reduce(function(s,c){return s+(parseInt(c.visits)||0)},0),mo=a.filter(function(c){return (c.created||'').slice(0,7)==m}).length;
 var cs=['#1e3a5f','#1e3a5f','#1e3a5f','#1e3a5f'],v=[a.length,fmtNum(tot),mo,vis];
 $('stats').innerHTML=x.st.map(function(n,i){return'<div class="stat" style="--c:'+cs[i]+'"><em>'+['📄','💰','📅','🔧'][i]+'</em><b>'+v[i]+'</b><span>'+n+'</span></div>'}).join('')}
function rows(a){var x=t();return a.length?'<table class="lt"><tr>'+x.cols.map(function(c){return'<th>'+c+'</th>'}).join('')+'</tr>'+a.map(function(d){return'<tr><td><span class="pill">'+esc(d.no||'')+'</span></td><td>'+esc(d.clientName||'-')+'</td><td>'+esc(d.service)+'</td><td><b>'+esc(fmtNum(d.value)+' '+d.cur)+'</b></td><td>'+esc(d.start+' → '+d.end)+'</td><td style="white-space:nowrap"><button class="btn sm" data-dl="'+d.id+'">'+x.dl+'</button> <button class="btn sm alt" data-ed="'+d.id+'">'+x.edit+'</button> <button class="btn sm red" data-del="'+d.id+'">'+x.del+'</button></td></tr>'}).join('')+'</table>':'<div class="empty">'+x.noList+'</div>'}
function renderAll(){renderStats();var a=contracts();$('recent').innerHTML='<div class="card">'+rows(a.slice(0,5))+'</div>';renderList();themesUI();livePreview();loadSettings()}
function renderList(){var q=($('q').value||'').toLowerCase(),a=contracts().filter(function(c){return !q||JSON.stringify(c).toLowerCase().indexOf(q)>-1});$('listBox').innerHTML=rows(a)}
function actions(e){var a=contracts(),g=function(k){return e.target.getAttribute(k)};var id;
 if(id=g('data-dl')){var d=a.filter(function(c){return String(c.id)==id})[0];if(d)pdf(d,fname(d))}
 if(id=g('data-ed')){var d2=a.filter(function(c){return String(c.id)==id})[0];if(d2)loadForm(d2)}
 if(id=g('data-del')){if(confirm(t().confirm)){saveContracts(a.filter(function(c){return String(c.id)!=id}));cloudDelContract(id);renderAll()}}}
$('listBox').onclick=actions;$('recent').onclick=actions;$('q').oninput=renderList;
function loadForm(d){editing=d;['clientName','clientPhone','clientEmail','reg','start','end','service','value','cur','visits','visitUnit','terms','no'].forEach(function(k){$(k).value=d[k]==null?'':d[k]});clang=d.clang||'ar';curTheme=d.theme||0;curLay=d.layout||0;segUI();show('new');$('editHint').hidden=false;$('editHint').textContent=t().editing+d.no;themesUI();livePreview()}
function segUI(){document.querySelectorAll('#clangSeg button').forEach(function(b){b.classList.toggle('on',b.dataset.v==clang)})}
function show(n){document.querySelectorAll('#tabs button,.tab').forEach(function(e){e.classList.remove('on')});document.querySelector('#tabs [data-t='+n+']').classList.add('on');$('t-'+n).classList.add('on');if(n=='new')setTimeout(livePreview,30)}
document.querySelectorAll('#tabs button').forEach(function(b){b.onclick=function(){show(b.dataset.t)}});
$('heroBtn').onclick=function(){resetForm();show('new')};
document.querySelectorAll('#clangSeg button').forEach(function(b){b.onclick=function(){clang=b.dataset.v;segUI();livePreview()}});
$('f').addEventListener('input',livePreview);$('f').addEventListener('change',livePreview);window.addEventListener('resize',livePreview);
function resetForm(){editing=null;$('f').reset();$('editHint').hidden=true;$('cur').value=lang=='ar'?'ر.س':'SAR';$('terms').value=settings().defTerms;$('no').value=nextNo();clang='ar';segUI();livePreview()}
$('f').onreset=function(){setTimeout(resetForm,0)};
function saveCurrent(){var d=data(),m=missing(d);if(m.length){toast(t().need+m.join('، '));return null}
 var a=contracts().filter(function(c){return c.id!=d.id});a.unshift(d);saveContracts(a);cloudSaveContract(d);editing=null;return d}
$('f').onsubmit=function(e){e.preventDefault();var d=saveCurrent();if(!d)return;renderAll();pdf(d,fname(d)).then(function(){toast(t().saved);resetForm()},fail)};
$('bPdf').onclick=function(){var d=data(),m=missing(d);if(m.length){toast(t().need+m.join('، '));return}pdf(d,fname(d)).then(function(){toast(t().saved)},fail)};
$('bPrint').onclick=function(){var d=data(),m=missing(d);if(m.length){toast(t().need+m.join('، '));return}var w=window.open('','_blank');if(!w)return;
 w.document.write('<!doctype html><html><head><meta charset="utf-8"><base href="'+document.baseURI+'"><link rel="stylesheet" href="style.css"><style>body{background:#fff}.sheet{break-after:page;margin:0}@page{size:A4;margin:0}</style></head><body>'+fullHTML(d)+'</body></html>');w.document.close();setTimeout(function(){w.print()},700)};
/* settings */
function loadSettings(){var s=settings();$('orgName').value=s.orgName;$('orgAddr').value=s.orgAddr;$('orgTel').value=s.orgTel;$('defTerms').value=s.defTerms;if(s.logo){$('logoPrev').src=s.logo;$('logoPrev').style.display='block'}else $('logoPrev').style.display='none'}
$('logoFile').onchange=function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){var img=new Image();img.onload=function(){var c=document.createElement('canvas'),m=300,k=Math.min(1,m/Math.max(img.width,img.height));c.width=img.width*k;c.height=img.height*k;c.getContext('2d').drawImage(img,0,0,c.width,c.height);
 var s=settings();s.logo=c.toDataURL('image/png');W('settings',s);cloudSaveSettings(s);loadSettings();livePreview()};img.src=r.result};r.readAsDataURL(f)};
$('bSet').onclick=function(){var s=settings();s.orgName=$('orgName').value;s.orgAddr=$('orgAddr').value;s.orgTel=$('orgTel').value;s.defTerms=$('defTerms').value;W('settings',s);cloudSaveSettings(s);if(!editing)$('terms').value=s.defTerms;livePreview();toast('✔')};
$('bExport').onclick=function(){var b=new Blob([JSON.stringify({contracts:contracts(),settings:settings()},null,1)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='contracts-backup.json';a.click()};
$('bImport').onchange=function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{var j=JSON.parse(r.result),cur=contracts();(j.contracts||[]).forEach(function(c){if(!cur.some(function(x){return x.id==c.id})){cur.push(c);cloudSaveContract(c)}});saveContracts(cur);if(j.settings){W('settings',j.settings);cloudSaveSettings(j.settings)}renderAll();toast('✔')}catch(e){fail(e)}};r.readAsText(f)};
$('langBtn').onclick=function(){setLang(lang=='ar'?'en':'ar')};
/* ---------- Firebase auth + sync ---------- */
var CFG=window.FIREBASE_CONFIG;
if(CFG&&window.firebase){try{firebase.initializeApp(CFG);db=firebase.firestore();firebase.auth().onAuthStateChanged(onUser)}catch(e){console.error(e)}}
function onUser(u){user=u;if(unsub){unsub();unsub=null}$('authBtn').textContent=u?t().out+' ('+(u.email||'')+')':t().auth;badge();$('setHint').textContent=u?t().setHintC:t().setHintL;if(ADMIN){if(!u){$('authModal').hidden=false;$('aP').textContent='سجّل الدخول بحساب المسؤول لعرض البيانات.'}else adminLoad();return}if(!u)return;
 var base=db.collection('users').doc(u.uid);
 base.collection('meta').doc('settings').get().then(function(s){if(s.exists)W('settings',s.data());else cloudSaveSettings(settings());loadSettings();livePreview()}).catch(fail);
 var first=true;unsub=base.collection('contracts').onSnapshot(function(q){var cloud=[];q.forEach(function(d){cloud.push(d.data())});
  if(first){first=false;contracts().forEach(function(c){if(!cloud.some(function(x){return x.id==c.id})){cloud.push(c);cloudSaveContract(c)}})}
  cloud.sort(function(a,b){return b.id-a.id});saveContracts(cloud);renderAll();if(!editing&&!$('no').value)$('no').value=nextNo()},fail)}
$('authBtn').onclick=function(){if(!CFG){toast(t().noCloud);return}if(user){firebase.auth().signOut();return}$('authModal').hidden=false};
$('aClose').onclick=function(){$('authModal').hidden=true};
function authDone(){$('authModal').hidden=true;$('aMsg').textContent=''}
$('gBtn').onclick=function(){firebase.auth().signInWithPopup(new firebase.auth.GoogleAuthProvider()).then(authDone).catch(function(e){$('aMsg').textContent=e.message})};
$('aIn').onclick=function(){firebase.auth().signInWithEmailAndPassword($('aMail').value,$('aPass').value).then(authDone).catch(function(e){$('aMsg').textContent=e.message})};
$('aUp').onclick=function(){firebase.auth().createUserWithEmailAndPassword($('aMail').value,$('aPass').value).then(authDone).catch(function(e){$('aMsg').textContent=e.message})};

/* ---------- private admin (hidden route #admin) ---------- */
function sha(x){return crypto.subtle.digest('SHA-256',new TextEncoder().encode(x)).then(function(b){return Array.prototype.map.call(new Uint8Array(b),function(v){return v.toString(16).padStart(2,'0')}).join('')})}
function enterAdmin(){
 ADMIN=true;document.body.classList.add('admin');if(unsub){unsub();unsub=null}
 show('dash');$('heroT').textContent='لوحة المسؤول';$('heroP').textContent='كل العقود وبيانات المؤسسات. للعرض والتحميل فقط، ولا يراها أي زائر.';$('heroBtn').hidden=true;
 if(user)adminLoad();
 renderAll()}
function adminStart(){
 if(S('adminUnlock','')===PINH){W('role','admin');enterAdmin();return}
 $('pinIn').value='';$('pinMsg').textContent='';$('pinModal').hidden=false;setTimeout(function(){$('pinIn').focus()},50);
 function go(){sha($('pinIn').value.trim()).then(function(h){if(h!==PINH){$('pinMsg').textContent='رمز غير صحيح';return}
  W('adminUnlock',PINH);W('role','admin');$('pinModal').hidden=true;$('gate').hidden=true;enterAdmin()})}
 $('pinGo').onclick=go;$('pinIn').onkeydown=function(e){if(e.key=='Enter')go()};$('pinX').onclick=function(){$('pinModal').hidden=true}}
$('gAdmin').onclick=function(){adminStart()};
$('gClient').onclick=function(){W('role','client');$('gate').hidden=true;show('new')};
$('roleBtn').onclick=function(){if(ADMIN){localStorage.removeItem('adminUnlock')}localStorage.removeItem('role');location.hash='';location.reload()};
function adminLoad(){
 if(!user||user.email!==OWNER){toast('هذا الحساب غير مصرّح له بلوحة المالك');ADM=[];ORGS=[];renderAll();return}
 db.collectionGroup('contracts').get().then(function(q){ADM=[];q.forEach(function(d){var c=d.data();c._uid=d.ref.parent.parent.id;ADM.push(c)});ADM.sort(function(a,b){return b.id-a.id});renderAll()}).catch(fail);
 db.collectionGroup('meta').get().then(function(q){ORGS=[];q.forEach(function(d){if(d.id=='settings'){var o=d.data();o._uid=d.ref.parent.parent.id;ORGS.push(o)}});renderOrgs()}).catch(fail)}
function renderOrgs(){var a=ORGS.filter(function(o){return o.orgName||o.orgTel||o.orgAddr});$('orgBox').innerHTML=a.length?'<table class="lt"><tr><th>المؤسسة</th><th>العنوان</th><th>التواصل</th><th>الحساب</th><th>عدد العقود</th></tr>'+a.map(function(o){var n=ADM.filter(function(c){return c._uid==o._uid}).length;return'<tr><td><b>'+esc(o.orgName||'-')+'</b></td><td>'+esc(o.orgAddr||'')+'</td><td>'+esc(o.orgTel||'')+'</td><td>'+esc(o.email||'')+'</td><td>'+n+'</td></tr>'}).join('')+'</table>':'<div class="empty">لا توجد بيانات مؤسسات بعد</div>'}
/* init */
$('no').value=nextNo();$('cur').value=lang=='ar'?'ر.س':'SAR';setLang(lang);var role=S('role',null);
if(location.hash=='#admin'){$('gate').hidden=false;adminStart()}
else if(role=='admin'&&S('adminUnlock','')===PINH){$('gate').hidden=true;enterAdmin()}
else if(role=='client'){$('gate').hidden=true;show('new')}
else{$('gate').hidden=false;show('new')}
window.addEventListener('pageshow',function(e){if(e.persisted)location.reload()});
})();
