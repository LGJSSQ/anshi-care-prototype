/* 安时智护 · views / daily loop: home, reminder, confirm */
function takeDose(id, at){ var d=state.doses[id]; if(!d||d.status==='taken') return; d.status='taken'; d.at=at||'20:00'; if(state.stock[id]>0) state.stock[id]-=1; state.phase='confirmed'; state.scenario='taken'; state.lastTakenAt=at||'20:00'; if(id==='aspirin') state.time=at||'20:00'; saveState(); }

VIEWS.home = function(){
  var n=nextDoseInfo(); var allon=true; var tc=takenCount();
  var attention=n.state==='missed'; var due=n.state==='due';
  var dotStyle=attention?'background:var(--coral);box-shadow:0 0 0 4px rgba(223,90,59,.11)':due?'background:var(--blue);box-shadow:0 0 0 4px rgba(46,107,255,.12)':'';
  var labelStyle=attention?'color:var(--coral)':'', ncColor=attention?'color:#8C321A':'';
  var ncCls='nextcard resetbtn home-next '+n.state;
  var ncTopLabel=esc(n.label), ncWhen=esc(n.when), ncTime=esc(n.time), ncDrug=esc(n.drug), ncSub=esc(n.spec+' · '+n.dose+' · '+n.meal);
  if(attention) ncCls=ncCls+' attention';
  var nextCard='<button type="button" class="'+ncCls+'" data-action="home-next" style="width:100%;text-align:left"><div class="nc-top"><div class="nc-eyebrow" style="'+labelStyle+'"><i style="'+dotStyle+'"></i>'+ncTopLabel+'</div><div class="nc-in">'+ncWhen+'</div></div><div class="nc-main"><div class="nc-left"><div class="nc-time" style="'+ncColor+'">'+ncTime+'</div><div class="nc-drug">'+ncDrug+'</div><div class="nc-sub">'+ncSub+'</div></div><div class="nc-slot"><b>'+n.slot+'</b><span>号药仓</span></div></div></button>';
  var doseHtml=DRUG_ORDER.map(function(id){ var d=DRUGS[id], st=state.doses[id].status; var cls=st==='taken'?'done':st==='missed'?'missed':'next'; var ico=st==='taken'?'circle-check':st==='missed'?'clock-alert':'clock'; var label=st==='taken'?'已服':st==='missed'?'漏服':(due&&id==='aspirin'?'到点':'待服'); return '<div class="dose '+cls+'"><span class="d-time">'+d.time+'</span><span class="d-name">'+d.name+'</span><span class="d-state">'+ic(ico,'',13,2.2)+' '+label+'</span></div>'; }).join('');
  var minId=DRUG_ORDER.slice().sort(function(a,b){return state.stock[a]-state.stock[b];})[0]; var md=DRUGS[minId], ms=state.stock[minId]; var warn=ms<=state.threshold; var ok=!warn; var stockText=ok?('余量充足：'+md.short+'还有 '+ms+' 片'):(ms<=7?md.short+'仅剩 '+ms+' 片，约够 '+ms+' 天':md.short+'余 '+ms+' 片，建议补药');
  var stockHtml='<div class="stock-alert'+(ok?' ok':'')+'"><span class="sa-ico">'+ic(ok?'circle-check':'pill-bottle','',19)+(ok?'':'')+'</span><span class="sa-text">'+stockText+'</span>'+(warn?'<button type="button" class="sa-link resetbtn" data-action="go-refill">去补药 '+ic('chevron-right','',15,2.2)+'</button>':'<span class="sa-link" style="font-weight:500">状态良好</span>')+'</div>';
  return phone(
    statusBar(true,state.time)+
    '<div class="home-hero"></div>' +
    '<div class="content home-content">' +
      '<div class="home-top"><div class="home-brand">'+mark(31)+'<span class="brandname">安时智护</span></div>'+avatar('李','glass',42)+'</div>' +
      '<div class="home-greet"><div class="hello">'+(state.time>='20:00'?'晚上好':'下午好')+'，李爷爷</div><div class="home-meta"><span>12月26日 周六</span><i class="dotline"></i><i class="online-dot"></i><span>客厅药盒在线</span></div></div>' +
      nextCard +
      '<div class="section-head home-section"><span class="sh-title">今日服药</span><span class="home-count"><b>'+tc+'</b> / 3 已服</span></div>' +
      '<div class="dose-cards">'+doseHtml+'</div>' +
      stockHtml +
      '<div class="home-note">'+avatar('张','rose',32)+'<div class="hn-txt"><div class="hn-head">张女士 · 女儿 <span>刚刚</span></div><div class="hn-msg">'+(allTaken()?'今天的药都按时吃啦，真棒！':'爸，今晚记得按时吃药，早点休息。')+'</div></div></div>' +
    '</div>' +
    '<div class="home-cta"><button type="button" class="btn danger home-sos" data-action="home-sos">'+ic('phone-call','',22)+' 一键呼救</button><div class="home-hint">'+ic('shield-check','',12)+' 点击后有 5 秒取消时间</div></div>' +
    tabbarI('elder','home')
  ,{cls:'home-phone'});
};

VIEWS.reminder = function(){
  return phone(
    statusBar(true,'20:00') +
    '<div class="rem-nav"><button type="button" class="rem-back resetbtn" data-action="reminder-close" aria-label="收起提醒">'+ic('bell-ring','',18,2)+'</button><span class="rem-title">服药提醒</span><span class="rem-step">第 1 次</span></div>' +
    '<div class="rem-body"><div class="rem-visual"><i class="rr rr1"></i><i class="rr rr2"></i><div class="rem-core">'+ic('bell-ring','',25,2)+'<div class="rem-time">20:00</div><div class="rem-caption">该吃药了</div></div></div><div class="rem-drug">阿司匹林肠溶片</div><div class="rem-meta">100mg · 1 片 · 晚饭后</div><div class="rem-pill"><span class="rem-wave"><i></i><i></i><i></i><i></i></span> 正在语音播报 <span style="color:rgba(255,255,255,.65);font-weight:500">· 音量 70%</span></div></div>' +
    '<div class="rem-sheet"><div class="rem-slotline"><div class="rem-slotico">'+ic('package-open','',19)+'</div><div><b>第 3 格已准备就绪</b><span>打开药仓，取出 1 片后关闭仓门</span></div></div><button type="button" class="btn rem-primary" style="width:100%" data-action="reminder-open">'+ic('package-open','',21)+' 打开第 3 格</button><button type="button" class="rem-snooze resetbtn" style="width:100%" data-action="snooze">稍后提醒 <span>10 分钟后</span></button><div class="rem-foot">服药后药盒会自动记录并同步给家人</div></div>'
  ,{cls:'reminder-phone'});
};

VIEWS.confirm = function(){
  var at=state.lastTakenAt||'20:00'; var d=DRUGS.aspirin; var tc=takenCount(); var pct=Math.round(tc/3*100);
  var proof=function(t,r){ return '<div class="proof-row"><span class="proof-ic">'+ic('check','',13,2.7)+'</span><b>'+t+'</b><span class="pmeta">'+r+'</span></div>'; };
  return phone(
    statusBar(false,at)+
    navI('服药确认',{right:helpBtn(),fallback:'home'})+
    '<div class="content confirm-content">' +
      '<div class="confirm-visual"><span class="confirm-spark s1"></span><span class="confirm-spark s2"></span><span class="confirm-spark s3"></span><div class="confirm-ring"><div class="confirm-orb">'+ic('check','',48,3.2)+'</div></div></div>' +
      '<h1 class="confirm-title">已确认服药</h1><p class="confirm-sub">做得很好，今天的药按时吃啦。</p>' +
      '<div class="card confirm-drug"><div class="cd-icon">'+ic('pill','',21)+'</div><div><b>'+d.name+'</b><span>'+d.doseText+' · '+d.slotLabel+'</span></div><span class="chip green">已服用</span></div>' +
      '<div class="card proof-card">'+proof(d.slotLabel+'已开合',at)+proof('取药 1 片已记录','重量感应确认')+proof('已同步给家人','张女士')+'</div>' +
      '<div class="today-strip"><div class="ts-head"><span>今日已服 <b>'+tc+'</b> / 3</span><span>'+(allTaken()?'下一次 明天 08:00':'下一次 20:00')+'</span></div><div class="ts-bar"><i style="width:'+pct+'%"></i></div></div>' +
    '</div>' +
    '<div class="bottomcta confirm-bottom"><button type="button" class="btn" style="width:100%" data-action="confirm-home">返回首页</button><button type="button" class="textlink resetbtn" data-action="confirm-record" style="display:block;width:100%">查看今日记录</button></div>'
  );
};

Object.assign(ACTIONS,{
  'home-next': function(){ var n=nextDoseInfo(); if(n.state==='due'){ go('reminder'); } else if(n.state==='missed'){ showToast('已通知家属：张女士正在处理这次漏服','info'); } else if(n.state==='tomorrow'){ showToast('今天的药已全部完成，下一次是明天 08:00','success'); } else { showToast('还没到提醒时间：20:00 阿司匹林肠溶片 1 片','info'); } },
  'home-sos': function(){ state.sosTest=false; state.sosTriggered=false; go('sos'); },
  'go-refill': function(){ if(state.role!=='family'){ state.role='family'; showToast('补药由家属完成，已切换到家属端','info'); } go('refill'); },
  'reminder-close': function(){ go('home'); showToast('提醒还在：回到首页也能看到「现在到点」','info'); },
  'reminder-open': async function(el){ if(el.disabled) return; el.disabled=true; el.classList.add('is-busy'); el.innerHTML='<span class="spinner"></span>正在打开第 3 格…'; await sleep(820); showToast('第 3 格已打开，请取出 1 片阿司匹林','info',1500); el.innerHTML='<span class="spinner"></span>检测到取药，记录中…'; await sleep(1300); takeDose('aspirin','20:00'); state.time='20:00'; state.phase='confirmed'; state.scenario='taken'; saveState(); go('confirm'); showToast('已确认：阿司匹林肠溶片 1 片 · 第 3 格','success'); },
  'snooze': function(){ state.phase='due'; state.scenario='due'; saveState(); showToast('已延后 10 分钟：稍后会再次提醒','info'); go('home'); },
  'confirm-home': function(){ go('home'); },
  'confirm-record': function(){ go('records'); }
});
