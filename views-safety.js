/* 安时智护 · views / safety & settings: caregivers, SOS, device, me */
VIEWS.caregivers = function(){
  var groups=[{key:'admin',title:'管理员',desc:'可管理设备、计划、成员与补药'},{key:'view',title:'查看与提醒',desc:'可看记录、发提醒'},{key:'emergency',title:'紧急联系人',desc:'仅接收呼救与紧急通知'}];
  var html=groups.map(function(g){ var rows=state.caregivers.filter(function(c){return c.permission===g.key;}); if(!rows.length) return ''; var rowHtml=rows.map(function(c){ return '<button type="button" class="cg-row resetbtn" data-action="caregiver-detail" data-id="'+c.id+'">'+avatar(c.initial,c.tone,38)+'<div class="cg-meta"><b>'+esc(c.name)+'<em>'+esc(c.relation)+'</em></b><span>'+esc(c.desc)+'</span></div><span class="chip">'+PERM_LABEL[c.permission]+'</span><span class="chev">'+ic('chevron-right','',17,2)+'</span></button>'; }).join(''); return '<div class="cg-group"><div class="cg-gtitle"><b>'+g.title+'</b><span>'+g.desc+'</span></div><div class="card cg-card">'+rowHtml+'</div></div>'; }).join('');
  return phone(
    statusBar(false,state.time)+
    navI('协助者管理',{right:'<button type="button" data-action="add-caregiver">邀请</button>',fallback:'device'})+
    '<div class="content cg-content">' +
      '<div class="cg-hero"><div class="cg-top">'+avatar('李','warm',46)+'<div><h2>李爷爷的照护圈</h2><p>家人、医生和邻居一起守护</p></div><div class="cg-count"><b>'+state.caregivers.length+'</b><span>位协助者</span></div></div></div>' + html +
      '<div class="cg-note">'+ic('shield-check','',13)+' 新成员需验证手机号；所有查看和修改都会记录在照护日志中。</div>' +
    '</div>' +
    '<div class="bottomcta cg-bottom"><button type="button" class="btn" style="width:100%" data-action="add-caregiver">'+ic('user-round-plus','',21)+' 添加协助者</button><p class="footnote">每位成员只能看到授权范围内的信息，操作会留痕</p></div>'
  );
};

var sosLeft=5;
VIEWS.sos = function(){
  var armed=!!state.sosArmed; var test=!!state.sosTest; var headText=test?'正在测试一键呼救':'需要帮助时，点一下'; var headSub=test?'点击后开始 5 秒倒计时；本次不会通知真实联系人':'会立刻通知家人和紧急联系人';
  var orb = armed ? '<div class="sos-orb armed"><div class="sos-count" id="sos-count">'+sosLeft+'</div><small>秒后通知家人</small></div>' : '<button type="button" class="sos-orb resetbtn" data-action="sos-arm" aria-label="点击呼救">'+ic('phone-call','',44,2.2)+'<b>点击呼救</b><span>SOS</span></button>';
  var hint = armed ? '<div class="sos-cancel-zone"><button type="button" class="sos-cancel-btn" data-action="sos-cancel">取消呼救</button><span class="sos-cancel-hint">立即取消，不会通知任何人</span></div>' : '<div class="sos-hint">'+ic('shield-check','',14)+' 点击后 5 秒启动 · 可随时取消</div>';
  var banner=test?'<div class="test-banner">'+ic('shield-check','',14)+' 测试模式 · 不会通知真实联系人</div>':'';
  return phone(
    statusBar(false,state.time)+
    navI('一键呼救',{right:helpBtn(),fallback:'home'})+
    '<div class="content sos-content">'+banner+'<div class="sos-head"><h1 class="h1">'+headText+'</h1><p>'+headSub+'</p></div><div class="sos-orb-wrap">'+orb+'</div>'+hint+'<div class="card sos-contacts"><div class="sc-head"><b>将同时通知</b><span>2 位紧急联系人</span></div><div class="sc-row">'+avatar('张','rose',34)+'<div class="sc-meta"><b>张女士<em>女儿</em></b><span>138 **** 1234</span></div><a class="sc-call" href="tel:13800001234" aria-label="呼叫张女士">'+ic('phone','',16,2.1)+'</a></div><div class="sc-row">'+avatar('王','blue',34)+'<div class="sc-meta"><b>王医生<em>家庭医生</em></b><span>010 **** 5678</span></div><a class="sc-call" href="tel:01088885678" aria-label="呼叫王医生">'+ic('phone','',16,2.1)+'</a></div></div><a class="sos-120" href="tel:120" style="text-decoration:none">'+ic('ambulance','',18,2)+' 情况危急？直接拨打 120</a><p class="sos-foot">误触后可在 5 秒倒计时内取消，不会发出通知。</p></div>'
  ,{cls:'sos-phone'});
};

VIEWS.sos_sent = function(){
  var test=!!state.sosTest; var stamp=test?'测试完成 · 没有通知真实联系人':(state.time+':08 · 已通知 2 位紧急联系人');
  if(test){
    return phone(
      statusBar(false,state.time)+
      navI('呼救测试完成',{right:helpBtn(),noBack:true,fallback:'home'})+
      '<div class="content sent-content"><div class="test-banner" style="margin-top:0">'+ic('shield-check','',14)+' 测试模式 · 本次未发送真实通知</div><div class="sent-visual"><div class="sent-halo"></div><div class="sent-orb">'+ic('check','',46,2.8)+'</div></div><h1 class="sent-title">呼救测试完成</h1><p class="sent-sub">这是一次一键呼救测试，<br>没有通知真实联系人。</p><div class="sent-stamp">'+ic('circle-check','',14,2.3)+' '+stamp+'</div><div class="sent-next"><span class="sn-ic">'+ic('shield-check','',18,2.1)+'</span><div><b>测试通过：流程可以走通</b><p>如果遇到真实紧急情况，可点击呼救并等待 5 秒，或直接拨打 120。</p></div></div></div>' +
      '<div class="bottomcta sent-bottom"><button type="button" class="btn" style="width:100%" data-action="test-sos-back">返回权限设置</button><button type="button" class="textlink resetbtn" data-action="test-sos-home" style="display:block;width:100%">返回首页</button></div>'
    ,{cls:'sent-phone'});
  }
  var row=function(initial,tone,name,rel,phone){ return '<div class="sent-row">'+avatar(initial,tone,34)+'<div class="sent-meta"><b>'+name+'<em>'+rel+'</em></b><span>'+phone+'</span></div><span class="chip green">已通知</span><button type="button" class="sc-call resetbtn" data-action="call-daughter" aria-label="呼叫'+name+'">'+ic('phone','',15,2.1)+'</button></div>'; };
  return phone(
    statusBar(false,state.time)+
    navI('呼救进行中',{noBack:true,right:helpBtn(),fallback:'home'})+
    '<div class="content sent-content"><div class="sent-visual"><div class="sent-halo"></div><div class="sent-orb">'+ic('phone-call','',46,2.1)+'</div></div><h1 class="sent-title">已通知家人</h1><p class="sent-sub">呼救已发送，请保持手机畅通。<br>家人会尽快联系你。</p><div class="sent-stamp">'+ic('circle-check','',14,2.3)+' '+stamp+'</div><div class="card sent-card"><div class="sent-head"><b>紧急联系人</b><span>通知状态</span></div>'+row('张','rose','张女士','女儿','138 **** 1234')+row('王','blue','王医生','家庭医生','010 **** 5678')+'</div><div class="sent-next"><span class="sn-ic">'+ic('shield-alert','',18,2.1)+'</span><div><b>请保持手机畅通</b><p>如果出现胸痛、意识不清等紧急情况，请立即拨打 120。</p></div></div></div>' +
    '<div class="bottomcta sent-bottom"><button type="button" class="btn danger" style="width:100%" data-action="sos-again">'+ic('phone-call','',21)+' 再次呼叫张女士</button><button type="button" class="textlink resetbtn" data-action="sos-end" style="display:block;width:100%">我没事，结束呼救</button></div>'
  ,{cls:'sent-phone'});
};

VIEWS.device = function(){
  var ch=''; for(var i=1;i<=7;i++){ ch += i<=3 ? '<div class="ch-cell"><b>'+i+'</b><span>已关</span></div>' : '<div class="ch-cell empty"><b>'+i+'</b><span>空仓</span></div>'; }
  function drow(act,ico,title,sub,chip,tone){ return '<button type="button" class="dev-row resetbtn" data-action="'+act+'" style="width:100%;text-align:left"><span class="dev-ico '+(tone||'')+'">'+ic(ico,'',17,2.1)+'</span><div class="dev-main"><b>'+title+'</b><span>'+sub+'</span></div>'+(chip?'<span class="chip">'+chip+'</span>':'')+'<span class="chev">'+ic('chevron-right','',17,2)+'</span></button>'; }
  return phone(
    statusBar(false,state.time)+
    navI('设备管理',{right:helpBtn(),fallback:'patient'})+
    '<div class="content dev-content">' +
      '<div class="dev-hero"><div class="dev-info"><span class="dev-online"><i></i>在线</span><h2>安时智能药盒 M1</h2><p>客厅 · 设备码 AS-M1-0826</p></div><div class="dev-illu">'+pillbox(146,false)+'</div></div>' +
      '<div class="card dev-metrics"><div class="dev-metric"><span class="dm-label">'+ic('wifi','',13,2)+' 无线网络</span><span class="dm-val ok">已连接</span></div><div class="dev-metric"><span class="dm-label">'+ic('battery-medium','',13,2)+' 电量</span><span class="dm-val">78%</span></div><div class="dev-metric"><span class="dm-label">'+ic('refresh-cw','',13,2)+' 同步状态</span><span class="dm-val ok">已同步</span></div></div>' +
      '<div class="section-head dev-section"><span class="sh-title">药仓状态</span><span class="chip green">'+ic('check','',11,2.5)+' 全部闭合</span></div>' +
      '<div class="card chamber-card"><div class="ch-grid">'+ch+'</div><div class="ch-foot"><span>'+ic('clock','',12)+' 最近开合：第 1 格 · 08:03 已闭合</span><span>今日 4 次</span></div></div>' +
      '<div class="section-head dev-section"><span class="sh-title">设备设置</span><span class="sh-more">固件 v2.4.0</span></div>' +
      '<div class="card dev-actions">'+drow('device-firmware','cpu','固件更新','有新版本 v2.4.1 · 优化提醒音量','有新版本')+drow('device-calibrate','focus','药仓校准','上次校准 12.20 · 开合感应正常')+drow('device-sync','history','同步记录',state.time+' 最近同步 · 全部记录')+drow('device-unbind','unlink','解除绑定','解绑后需重新配网','', 'coral')+'</div>' +
      '<div class="dev-foot">设备已在线 · 最近同步 '+state.time+' · 电量 78%</div>' +
    '</div>' +
    tabbarI('family','device')
  );
};

VIEWS.me = function(){
  return phone(
    statusBar(false,state.time)+
    '<div class="content me-content">' +
      '<div class="me-hero">'+avatar('李','warm',54)+'<div><h2>李爷爷</h2><p>老人端 · 已绑定安时智能药盒 M1</p></div><span class="me-role">老人端</span></div>' +
      '<div class="me-title"><span>照护设置</span><span>所有更改会保存到本机</span></div>' +
      '<div class="card mem-list">' +
        '<button type="button" class="mem-row resetbtn" data-action="me-voice"><span class="mem-ico">'+ic('volume-2','',17,2.1)+'</span><div class="mem-main"><b>语音播报</b><span>播报药名、剂量与提醒时间</span></div><span class="chip '+(state.permissions.voice?'green':'slate')+'">'+(state.permissions.voice?'已开启':'已关闭')+'</span>'+chevron(17)+'</button>' +
        '<button type="button" class="mem-row resetbtn" data-action="me-emergency"><span class="mem-ico">'+ic('phone-call','',17,2.1)+'</span><div class="mem-main"><b>紧急联系人</b><span>张女士 · 女儿 / 王医生 · 家庭医生</span></div><span class="chip green">2 位</span>'+chevron(17)+'</button>' +
        '<button type="button" class="mem-row resetbtn" data-action="me-permissions"><span class="mem-ico">'+ic('shield-check','',17,2.1)+'</span><div class="mem-main"><b>权限管理</b><span>通知 / 蓝牙 / 语音播报</span></div><span class="chip '+(state.permissions.notification&&state.permissions.bluetooth?'green':'amber')+'">'+(state.permissions.notification&&state.permissions.bluetooth?'正常':'需检查')+'</span>'+chevron(17)+'</button>' +
        '<button type="button" class="mem-row resetbtn" data-action="patient-more"><span class="mem-ico">'+ic('user-round','',17,2.1)+'</span><div class="mem-main"><b>患者档案</b><span>李爷爷 · 78 岁</span></div>'+chevron(17)+'</button>' +
      '</div>' +
      '<button type="button" class="btn ghost me-switch" data-action="switch-family">切换为家属端</button>' +
      '<button type="button" class="me-logout" data-action="logout">退出并返回登录</button>' +
    '</div>' +
    tabbarI('elder','me')
  );
};

Object.assign(ACTIONS,{
  'add-caregiver': function(){ var perm='view'; var opts=[['admin','管理员'],['view','查看与提醒'],['emergency','紧急联系人']].map(function(x){ return '<button type="button" class="choice'+(x[0]===perm?' active':'')+'" data-action="choose-cg-perm" data-perm="'+x[0]+'">'+x[1]+'</button>'; }).join(''); openSheet(sheetTitle('添加协助者','INVITE / 需要手机号验证','邀请一位新成员加入李爷爷的照护圈。')+'<div class="sheet-field"><label>姓名</label><input class="sheet-input" id="cg-name" placeholder="例如：王阿姨" maxlength="10"></div><div class="sheet-field"><label>与李爷爷的关系</label><input class="sheet-input" id="cg-relation" placeholder="例如：邻居 / 女儿" maxlength="12"></div><div class="sheet-field"><label>权限</label><div class="choice-row">'+opts+'</div></div><div class="sheet-actions"><button type="button" class="btn ghost" data-action="close-sheet">取消</button><button type="button" class="btn" data-action="add-caregiver-submit">发送邀请</button></div>'); },
  'choose-cg-perm': function(el){ $$('.choice-row .choice').forEach(function(c){c.classList.remove('active');}); el.classList.add('active'); },
  'add-caregiver-submit': function(){ var name=((document.getElementById('cg-name')||{}).value||'').trim(); var rel=((document.getElementById('cg-relation')||{}).value||'').trim()||'家人'; var active=document.querySelector('#sheetHost .choice.active'); if(!name){ showToast('请先填写姓名','error'); return; } if(!active){ active=document.querySelector('#sheetHost .choice'); } var perm=active?active.dataset.perm:'view'; var tone=['blue','green','violet','rose'][state.cgSeq%4]; var c={id:'cg'+(state.cgSeq++),name:name,initial:name.charAt(0),tone:tone,relation:rel,permission:perm,label:PERM_LABEL[perm],desc:rel+' · 待验证手机号'}; state.caregivers.push(c); saveState(); closeSheet(); refresh(); showToast('邀请已发送给 '+esc(name)+'（'+PERM_LABEL[perm]+'）','success'); },
  'caregiver-detail': function(el){ var c=state.caregivers.filter(function(x){return x.id===el.dataset.id;})[0]; if(!c) return; var remove = c.permission==='admin' ? '<p class="sheet-sub" style="margin-top:10px">主要管理员不可移除，至少保留一位管理员。</p>' : '<button type="button" class="danger-link" data-action="caregiver-remove" data-id="'+c.id+'">移除成员</button>'; openSheet(sheetTitle(c.name,'CAREGIVER / 权限与关系',c.relation+' · '+c.label+'<br>'+esc(c.desc))+'<div class="info-row"><b>当前权限</b><span class="irright">'+c.label+'</span></div><div class="info-row"><b>可查看范围</b><span class="irright">'+(c.permission==='admin'?'全部照护数据':c.permission==='view'?'服药记录与提醒':'紧急通知')+'</span></div>'+(c.permission!=='admin'?'<div class="info-row"><b>操作留痕</b><span class="irright">已开启</span></div>':'')+remove+'<div class="sheet-actions"><button type="button" class="btn" data-action="close-sheet">关闭</button></div>'); },
  'caregiver-remove': function(el){ var id=el.dataset.id; var c=state.caregivers.filter(function(x){return x.id===id;})[0]; if(!c||c.permission==='admin'){ showToast('主要管理员不可移除','error'); return; } state.caregivers=state.caregivers.filter(function(x){return x.id!==id;}); saveState(); closeSheet(); refresh(); showToast('已移除 '+esc(c.name)+'，历史照护日志仍保留','info'); },
  'sos-arm': function(){ if(state.sosArmed) return; state.sosArmed=true; state.sosTriggered=false; state.time=state.time||'20:21'; sosLeft=5; saveState(); refresh(); clearSosTimer(); try{ if(navigator.vibrate) navigator.vibrate(20); }catch(e){} sosTimer=setInterval(function(){ sosLeft--; var n=document.getElementById('sos-count'); if(n) n.textContent=String(Math.max(0,sosLeft)); if(sosLeft<=0){ clearSosTimer(); state.sosArmed=false; state.sosTriggered=true; state.time='20:21'; saveState(); go('sos_sent'); showToast(state.sosTest?'测试完成：本次没有发送真实通知':'已通知 2 位紧急联系人',state.sosTest?'info':'success'); } },1000); },
  'sos-cancel': function(){ clearSosTimer(); state.sosArmed=false; state.sosTriggered=false; if(state.sosTest) state.sosTest=false; saveState(); refresh(); showToast('已取消呼救，没有通知任何人','info'); },
  'sos-again': function(){ openCallSheet('张女士','138 **** 1234','13800001234'); },
  'sos-end': function(){ state.sosTriggered=false; state.sosTest=false; saveState(); go('home'); showToast('已结束呼救，本次记录已保留','info'); },
  'call-daughter': function(){ openCallSheet('张女士','138 **** 1234','13800001234'); },
  'test-sos-back': function(){ state.sosTest=false; saveState(); go('permissions'); showToast('已返回权限设置','info'); },
  'test-sos-home': function(){ state.sosTest=false; saveState(); go('home'); },
  'device-firmware': function(){ openSheet(sheetTitle('发现新版本 v2.4.1','FIRMWARE UPDATE','优化提醒音量与开盖识别。升级时请保持药盒通电并靠近手机。')+'<div class="info-row"><b>当前版本</b><span class="irright">v2.4.0</span></div><div class="info-row"><b>新版本</b><span class="irright">v2.4.1</span></div><div class="sheet-actions"><button type="button" class="btn ghost" data-action="close-sheet">稍后</button><button type="button" class="btn" data-action="firmware-start">开始更新</button></div>'); },
  'firmware-start': function(){ closeSheet(); showToast('正在更新固件（演示）…','info',1600); setTimeout(function(){ showToast('固件已更新至 v2.4.1','success'); },1700); },
  'device-calibrate': function(){ openSheet(sheetTitle('药仓校准','CALIBRATION','确保 7 个药仓的开合感应与重量基准准确。校准过程中请勿打开药仓。')+'<div class="info-row"><b>上次校准</b><span class="irright">12.20</span></div><div class="info-row"><b>开合感应</b><span class="irright">正常</span></div><div class="sheet-actions"><button type="button" class="btn ghost" data-action="close-sheet">取消</button><button type="button" class="btn" data-action="calibrate-start">开始校准</button></div>'); },
  'calibrate-start': function(){ closeSheet(); showToast('正在校准 7 个药仓…','info',1300); setTimeout(function(){ showToast('校准完成：全部药仓感应正常','success'); },1450); },
  'device-sync': function(){ openSheet(sheetTitle('同步记录','SYNC LOG', state.time+' 最近同步 · 全部记录')+'<div class="info-row"><b>20:18 服药确认</b><span class="irright">已同步</span></div><div class="info-row"><b>20:18 药仓状态</b><span class="irright">已同步</span></div><div class="info-row"><b>13:06 服药确认</b><span class="irright">已同步</span></div><div class="info-row"><b>08:03 服药确认</b><span class="irright">已同步</span></div><div class="sheet-actions"><button type="button" class="btn" data-action="close-sheet">关闭</button></div>'); },
  'device-unbind': function(){ openSheet(sheetTitle('解除绑定？','UNBIND DEVICE','解绑后这台药盒会停止同步；服药记录仍会保留在家人账号中。')+'<div class="sheet-actions"><button type="button" class="btn ghost" data-action="close-sheet">先不解绑</button><button type="button" class="btn danger" data-action="device-unbind-confirm">解除绑定</button></div>'); },
  'device-unbind-confirm': function(){ state.loggedIn=false; state.onboarded=false; state.scenario='normal'; state.role='family'; resetDayStory(); saveState(); closeSheet(); go('login'); showToast('已解除绑定（演示），可重新扫码体验','info'); },
  'me-voice': function(){ state.permissions.voice=!state.permissions.voice; saveState(); refresh(); showToast(state.permissions.voice?'语音播报已开启':'语音播报已关闭','info'); },
  'me-emergency': function(){ openSheet(sheetTitle('紧急联系人','EMERGENCY CONTACTS','发生一键呼救时，会同时通知以下 2 位联系人。')+'<div class="info-row"><b>张女士 · 女儿</b><span class="irright">138 **** 1234</span></div><div class="info-row"><b>王医生 · 家庭医生</b><span class="irright">010 **** 5678</span></div><div class="sheet-actions"><button type="button" class="btn" data-action="close-sheet">关闭</button></div>'); },
  'me-permissions': function(){ go('permissions'); },
  'switch-family': function(){ state.role='family'; saveState(); go('patient'); showToast('已切换为家属端 · 张女士','success'); },
  'logout': function(){ state.loggedIn=false; state.sosTest=false; state.sosArmed=false; clearSosTimer(); saveState(); go('login'); showToast('已退出登录（演示）','info'); }
});
