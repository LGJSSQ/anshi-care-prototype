/* 安时智护 · views / family: patient, missed, records, refill */
VIEWS.patient = function(){
  var tc=takenCount(), pct=weeklyPct(), days=onTimeDays(); var a=state.doses.aspirin.status; var all=allTaken(); var next=all||a==='missed'?'明天 08:00':'20:00';
  var banner='';
  if(a==='missed'){
    if(state.missedMarked){ banner='<div class="missed-alert"><div class="ma-ico">'+ic('clock-alert','',21)+'</div><div class="ma-txt"><b>20:00 阿司匹林已标记漏服</b><span class="ma-sub">处理人：张女士 · 可继续补充备注</span></div></div>'; }
    else { banner='<div class="missed-alert"><div class="ma-ico">'+ic('clock-alert','',21)+'</div><div class="ma-txt"><b>20:00 阿司匹林未确认服用</b><span class="ma-sub">已等 18 分钟 · 已提醒 '+state.alerts+' 次</span></div><button type="button" class="resetbtn ma-go" data-action="nav" data-view="missed">立即处理 '+ic('chevron-right','',16,2.3)+'</button></div>'; }
  } else if(all){
    banner='<div class="pat-good"><span class="pg-ico">'+ic('circle-check','',20,2.3)+'</span><div><b>今天全部按时完成</b><span class="pg-sub">3 / 3 已服 · 近 7 天按时率升至 '+pct+'%</span></div><button type="button" class="resetbtn pg-link" data-action="nav" data-view="records">查看记录 '+ic('chevron-right','',13,2.2)+'</button></div>';
  } else if(state.phase==='due'){
    banner='<div class="pat-good blue"><span class="pg-ico">'+ic('bell-ring','',20,2.1)+'</span><div><b>20:00 到点提醒中</b><span class="pg-sub">还没有收到服药确认</span></div><button type="button" class="resetbtn pg-link" data-action="nav" data-view="reminder">查看提醒 '+ic('chevron-right','',13,2.2)+'</button></div>';
  } else {
    banner='<div class="pat-good blue"><span class="pg-ico">'+ic('clock','',20,2.1)+'</span><div><b>今天进行中，暂无异常</b><span class="pg-sub">已服 '+tc+' / 3 · 下一次 20:00 阿司匹林肠溶片</span></div><button type="button" class="resetbtn pg-link" data-action="nav" data-view="records">查看记录 '+ic('chevron-right','',13,2.2)+'</button></div>';
  }
  var rows=DRUG_ORDER.map(function(id){ var d=DRUGS[id], st=state.doses[id].status; var cls='medday-row'+(st==='missed'?' missed':''); var chip= st==='taken' ? '<span class="chip green">已服 '+esc(state.doses[id].at)+'</span>' : st==='missed' ? '<span class="chip coral">'+(state.missedMarked?'已标记漏服':'漏服 18 分钟')+'</span>' : '<span class="chip blue">'+(state.phase==='due'&&id==='aspirin'?'提醒中':'待服')+'</span>'; return '<div class="'+cls+'"><div class="mdr-time"><b>'+d.time+'</b><small>'+d.slotLabel+'</small></div><div class="mdr-main"><b>'+d.name+'</b><span>'+d.doseText+' · '+d.meal+'</span></div>'+chip+'</div>'; }).join('');
  return phone(
    statusBar(false,state.time)+
    navI('患者详情',{right:'<button type="button" data-action="patient-more" aria-label="更多">'+ic('ellipsis','',22,2.2)+'</button>',fallback:'patient'})+
    '<div class="content pat-content">' +
      '<div class="card pat-card"><div class="pat-top">'+avatar('李','warm',58)+'<div class="pat-info"><div class="pat-name"><b>李爷爷</b><span>78 岁</span></div><p>男 · 高血压 · 2 型糖尿病</p></div><div class="pat-ring" style="background:conic-gradient(#2E6BFF 0 '+pct+'%,#E5EEFB '+pct+'% 100%)"><div class="pri"><b>'+pct+'%</b><small>依从性</small></div></div></div><div class="pat-meta-line"><span>近 7 天按时 <b>'+days+' / 7 天</b></span><i class="pdot"></i><span>今日已服 <b>'+tc+' / 3</b></span><i class="pdot"></i><span>下次 <b>'+next+'</b></span></div></div>' +
      banner +
      '<div class="section-head"><span class="sh-title">今日服药</span><button type="button" class="resetbtn sh-more" data-action="nav" data-view="records">今日记录 '+ic('chevron-right','',13,2.2)+'</button></div>' +
      '<div class="card medday-card">'+rows+'</div>' +
      '<div class="quick-head"><b>照护快捷操作</b><span>都会记入照护日志</span></div>' +
      '<div class="quick-grid"><button type="button" class="quick resetbtn" data-action="quick-remind"><span class="q-ico">'+ic('volume-2','',16,2.1)+'</span>设备提醒</button><button type="button" class="quick resetbtn" data-action="quick-call"><span class="q-ico">'+ic('phone-call','',16,2.1)+'</span>打电话</button><button type="button" class="quick resetbtn" data-action="quick-note"><span class="q-ico">'+ic('notebook-pen','',16,2.1)+'</span>记录备注</button><button type="button" class="quick resetbtn" data-action="quick-doctor"><span class="q-ico">'+ic('stethoscope','',16,2.1)+'</span>联系医生</button></div>' +
    '</div>' +
    tabbarI('family','patient')
  );
};

VIEWS.missed = function(){
  var a=state.doses.aspirin.status; var locked=state.missedMarked;
  var note=state.notes&&state.notes.length ? '<div class="safety-note">'+ic('notebook-pen','',13)+'<span>最新备注：'+esc(state.notes[state.notes.length-1].text)+'</span></div>' : '';
  var manualSub = locked ? '本次漏服已处理' : '已确认服用，只是药盒没记录';
  var markSub = locked ? '已标记今日漏服' : '确认未服用，结束本次提醒';
  return phone(
    statusBar(false,'20:18')+
    navI('处理漏服',{right:helpBtn(),fallback:'patient'})+
    '<div class="content miss-content">' +
      '<div class="miss-banner"><div class="mb-main"><div class="mb-ico">'+ic('clock-alert','',23)+'</div><div class="grow"><div class="mb-kicker">20:00 · 第 3 格</div><div class="mb-title">阿司匹林肠溶片</div><div class="mb-sub">100mg × 1 片 · 晚饭后</div></div><span class="chip coral mb-chip">'+(locked?'已标记漏服':'漏服 18 分钟')+'</span></div><div class="mb-note">'+ic('bell-ring','',14)+' 药盒已提醒 '+state.alerts+' 次，仍未检测到取药</div></div>' +
      '<button type="button" class="manual-link resetbtn" data-action="miss-manual" style="margin-left:auto">'+(locked?'已处理，查看记录':'老人已经吃了？手动补记')+' '+ic('chevron-right','',13,2.2)+'</button>' +
      '<div class="miss-section"><div class="ms-head"><b>先联系本人</b><span>确认是否已经服药</span></div><div class="contact-grid"><button type="button" class="contact-tile primary resetbtn" data-action="miss-voice"><div class="ct-top"><span class="ct-ico">'+ic('volume-2','',18,2.1)+'</span><span class="ct-arrow">'+ic('arrow-up-right','',15,2.1)+'</span></div><b>设备语音提醒</b><span class="ct-sub">让药盒大声提醒他</span></button><button type="button" class="contact-tile resetbtn" data-action="miss-call"><div class="ct-top"><span class="ct-ico">'+ic('phone-call','',18,2.1)+'</span><span class="ct-arrow">'+ic('arrow-up-right','',15,2.1)+'</span></div><b>拨打电话</b><span class="ct-sub">呼叫 138 **** 1234</span></button></div></div>' +
      '<div class="miss-section"><div class="ms-head"><b>再记录处理</b><span>让下次照护有据可循</span></div><div class="card action-list">' +
        '<button type="button" class="action-row resetbtn" data-action="miss-note"><span class="action-ico">'+ic('notebook-pen','',16,2.1)+'</span><div class="action-main"><b>记录备注</b><span>记下未服药的原因</span></div><span class="chev">'+ic('chevron-right','',17,2)+'</span></button>' +
        '<button type="button" class="action-row resetbtn" data-action="miss-doctor"><span class="action-ico">'+ic('stethoscope','',16,2.1)+'</span><div class="action-main"><b>联系家庭医生</b><span>王医生 · 先咨询再处理</span></div><span class="chev">'+ic('chevron-right','',17,2)+'</span></button>' +
        '<button type="button" class="action-row resetbtn" data-action="miss-manual"><span class="action-ico">'+ic('pencil','',16,2.1)+'</span><div class="action-main"><b>手动补记已服用</b><span>'+manualSub+'</span></div><span class="chev">'+ic('chevron-right','',17,2)+'</span></button>' +
        '<button type="button" class="action-row resetbtn" data-action="miss-mark"><span class="action-ico coral">'+ic('circle-x','',16,2.1)+'</span><div class="action-main"><b>标记为今日漏服</b><span>'+markSub+'</span></div><span class="chev">'+ic('chevron-right','',17,2)+'</span></button>' +
      '</div></div>' +
      '<div class="safety-note">'+ic('info','',13)+'<span>是否需要补服，请先咨询医生或药师。应用不会自动给出补服建议。</span></div>' + note +
    '</div>'
  );
};

VIEWS.records = function(){
  var tc=takenCount(), onDays=onTimeDays(), pct=weeklyPct(); var todayBad=state.doses.aspirin.status==='missed'; var todayState=allTaken()?'ok':(todayBad?'bad':'pending');
  var day=['日','一','二','三','四','五','六']; var states=['ok','ok','ok','bad','ok','ok',todayState]; var dots=day.map(function(d,i){ var st=states[i]; var ico=st==='ok'?'check':st==='bad'?'x':'clock'; return '<div class="rh-day '+st+(i===6?' today':'')+'"><span class="rh-dot">'+ic(ico,'',st==='pending'?10:12,st==='pending'?2.2:2.8)+'</span><span>'+d+'</span></div>'; }).join('');
  var missedCount=DRUG_ORDER.filter(function(id){return state.doses[id].status==='missed';}).length; var pendingCount=3-tc-missedCount; var counts={all:3,taken:tc,missed:missedCount,pending:pendingCount};
  var f=state.recordFilter||'all'; if(!['all','taken','missed','pending'].includes(f)) f='all';
  function tab(key,dots,label){ var cls='rtab'+(f===key?' active':''); return '<button type="button" class="'+cls+'" data-action="record-filter" data-filter="'+key+'">'+(dots?'<i class="rdot '+dots+'"></i>':'')+label+' <span class="rnum">'+counts[key]+'</span></button>'; }
  var tabs=tab('all','','全部')+tab('taken','green','已服')+tab('missed','coral','漏服')+tab('pending','gray','待服');
  var list=DRUG_ORDER.filter(function(id){ return f==='all'||state.doses[id].status===f; });
  var listHtml=list.map(function(id){ var d=DRUGS[id], st=state.doses[id].status; var cls='rec-card'+(st==='missed'?' missed':''); var chip, small; if(st==='taken'){ chip='<span class="chip green">已服</span>'; small=esc(state.doses[id].at)+' '+(state.manualDose===id?'手动补记':'确认'); } else if(st==='missed'){ chip='<span class="chip coral">漏服</span>'; small=''; } else { chip='<span class="chip blue">'+(state.phase==='due'&&id==='aspirin'?'提醒中':'待服')+'</span>'; small=id==='aspirin'&&state.phase==='due'?'20:00 到点':'20:00 待提醒'; } var foot=''; if(st==='missed'){ foot='<div class="rec-missed-foot"><span>'+ic('bell-ring','',12)+' '+(state.missedMarked?'已标记今日漏服 · 处理人 张女士':'已等 18 分钟 · 已提醒 '+state.alerts+' 次')+'</span>'+(state.missedMarked?'<span>已处理</span>':'<button type="button" class="resetbtn rec-go" data-action="record-handle">去处理 '+ic('chevron-right','',13,2.3)+'</button>')+'</div>'; } return '<div class="'+cls+'"><div class="rec-line"><div class="rec-time"><b>'+d.time+'</b><small>'+d.slotLabel+'</small></div><div class="rec-main"><b>'+d.name+'</b><span>'+d.doseText+' · '+d.meal+'</span></div><div class="rec-status">'+chip+(small?'<small>'+small+'</small>':'')+'</div></div>'+foot+'</div>'; }).join('');
  if(!listHtml) listHtml='<div class="rec-empty"><b>没有符合条件的记录</b>今天还没有这个状态的服药记录，切换一下筛选看看。</div>';
  return phone(
    statusBar(false,state.time)+
    navI('服药记录',{right:'<button type="button" data-action="record-calendar" aria-label="选择日期">'+ic('calendar-days','',21,2)+'</button>',fallback:state.role==='elder'?'home':'patient'})+
    '<div class="content rec-content">' +
      '<div class="rec-hero"><div class="rh-top"><span>近 7 天用药情况</span><span class="rh-date">12.20 – 12.26</span></div><div class="rh-main"><div><div class="rh-left"><span class="rh-percent">'+pct+'%</span><span class="rh-unit">按时率</span></div><div class="rh-cap">按时 '+onDays+' 天 / 共 7 天</div></div><div class="rh-days">'+dots+'</div></div><div class="rh-legend"><span><i></i>按时 '+onDays+' 天</span><span><i class="bad"></i>有漏服 '+(1+(todayBad?1:0))+' 天</span><span class="today-tip">今天 · 12.26</span></div></div>' +
      '<div class="rec-tabs">'+tabs+'</div>' +
      '<div class="rec-datehead"><b>今天 · 12 月 26 日 周六</b><span>'+(f==='all'?'3 条记录':list.length+' 条 / 共 3 条')+'</span></div>' +
      '<div class="rec-list">'+listHtml+'</div>' +
      '<div class="rec-sync">'+ic('shield-check','',13)+' 来自药盒开合与重量感应 · '+esc(state.time)+' 已同步</div>' +
      '<button type="button" class="rec-nextup resetbtn" data-action="record-next" style="width:100%;text-align:left"><span class="nu-ico">'+ic('alarm-clock','',16,2.1)+'</span><div class="nu-main"><small>下一次服药</small><b>'+currentNextUp()+'</b></div>'+ic('chevron-right','',17,2)+'</button>' +
    '</div>' +
    tabbarI(state.role==='elder'?'elder':'family','records')
  );
};

VIEWS.refill = function(){
  var sel=refillSelected(), before=state.stock[sel.id], amount=state.refill.amount, after=before+amount; var success=state.lastRefill;
  var cards=DRUG_ORDER.map(function(id){ var d=DRUGS[id], stock=state.stock[id]; var low=stock<=7, suggest=stock<=state.threshold&&!low; var tone=(low||suggest)?'amber':'green'; var label=low?'低余量':suggest?'建议补药':'正常'; var chipCls=(low||suggest)?'amber':'green'; var pct=Math.min(100,Math.round(stock/30*100)); var barCls=suggest||low?'':' green'; var footLeft=low?('仅剩 <b>'+stock+' 片</b> · 约够 '+stock+' 天'):('剩余 <b>'+stock+' 片</b> · 约够 '+stock+' 天'); var footRight=low?'建议今明补药':suggest?'余量偏低':'无需补药'; return '<button type="button" class="stock-item resetbtn '+(id===state.refill.selected?'selected':'')+'" data-action="refill-select" data-id="'+id+'"><div class="si-top"><span class="si-ico '+tone+'">'+ic('pill','',18)+'</span><div class="si-main"><b>'+d.name+'</b><span>'+d.spec+' · 每日 1 次 · 每次 1 片</span></div>'+(id===state.refill.selected?'<span class="si-check">'+ic('check','',11,3)+'</span>':'')+'<span class="chip '+chipCls+'">'+label+'</span></div><div class="si-bar"><i class="'+barCls+'" style="width:'+pct+'%"></i></div><div class="si-foot"><span>'+footLeft+'</span><span>'+footRight+'</span></div></button>'; }).join('');
  var successHtml=success ? '<div class="refill-success">'+ic('circle-check','',16,2.4)+'<span>已补药：'+esc(DRUGS[success.drug].name)+' +'+success.amount+' 片，库存 '+success.after+' 片 · 已同步到药盒和家属端</span></div>' : '';
  var rOn=state.refillReminder!==false;
  return phone(
    statusBar(false,state.time)+
    navI('库存补药',{right:'<button type="button" data-action="refill-settings">设置</button>',fallback:'patient'})+
    '<div class="content refill-content">' +
      '<div class="refill-tip">'+ic('info','',13)+'<span>按每日用量估算余量，补药后自动更新库存</span></div>' + successHtml +
      '<div class="stock-list">'+cards+'</div>' +
      '<div class="card refill-card"><div class="rf-kicker"><span>本次补入</span><b>'+sel.name+'</b></div><div class="rf-stepper"><button type="button" class="rf-stepbtn resetbtn" data-action="refill-minus" aria-label="减少补入数量" '+(amount<=0?'disabled':'')+'>'+ic('minus','',20,2.4)+'</button><div class="rf-count"><b>'+amount+'</b><span>片</span></div><button type="button" class="rf-stepbtn resetbtn" data-action="refill-plus" aria-label="增加补入数量">'+ic('plus','',20,2.4)+'</button></div><div class="rf-after"><span>补后剩余 <b>'+after+' 片</b></span><span>约够 '+after+' 天</span></div><div class="rf-remind"><span class="rfric">'+ic('bell','',15,2.1)+'</span><div class="grow"><b>余量提醒</b><span>少于 '+state.threshold+' 片时提醒我</span></div><button type="button" class="toggle '+(rOn?'':'off')+'" data-action="toggle-refill-remind" aria-pressed="'+rOn+'" aria-label="余量提醒"></button></div></div>' +
    '</div>' +
    '<div class="bottomcta refill-bottom"><button type="button" class="btn" style="width:100%" data-action="refill-confirm" '+(amount<=0?'disabled':'')+'>'+(amount>0?'确认补药 +'+amount+' 片':'已补药完成')+'</button><p class="footnote">补药后，库存会同步到药盒和家属端</p></div>'
  );
};

Object.assign(ACTIONS,{
  'patient-more': function(){ openSheet(sheetTitle('李爷爷 · 78 岁','PATIENT / 档案摘要','男 · 高血压 · 2 型糖尿病。主要照护者：张女士（女儿）<br>当前绑定：安时智能药盒 M1 · 客厅。')+'<div class="info-row"><b>今日已服</b><span class="irright">'+takenCount()+' / 3</span></div><div class="info-row"><b>近 7 天按时率</b><span class="irright">'+weeklyPct()+'%</span></div><div class="sheet-actions"><button type="button" class="btn" data-action="close-sheet">关闭</button></div>'); },
  'quick-remind': function(){ state.alerts++; saveState(); refresh(); showToast('已发送：设备语音提醒，「该吃阿司匹林肠溶片了」','success'); },
  'quick-call': function(){ openCallSheet('李爷爷','138 **** 1234','13800001234'); },
  'quick-note': function(){ openNoteSheet(); },
  'quick-doctor': function(){ openCallSheet('王医生','010 **** 5678','01088885678'); },
  'miss-voice': function(){ state.alerts++; saveState(); refresh(); showToast('已发送到药盒：正在语音提醒李爷爷','success'); },
  'miss-call': function(){ openCallSheet('李爷爷','138 **** 1234','13800001234'); },
  'miss-doctor': function(){ openCallSheet('王医生','010 **** 5678','01088885678'); },
  'miss-note': function(){ openNoteSheet(); },
  'note-chip': function(el){ var t=document.getElementById('note-input'); if(t){ t.value=el.dataset.text; t.focus(); } $$('.choice').forEach(function(c){c.classList.remove('active');}); el.classList.add('active'); },
  'save-note': function(){ var t=document.getElementById('note-input'); var v=(t&&t.value||'').trim(); if(!v){ showToast('请先写下一条备注','error'); return; } state.notes.push({text:v,time:state.time}); saveState(); closeSheet(); refresh(); showToast('备注已保存到照护日志','success'); },
  'miss-manual': function(){ if(state.missedMarked){ showToast('本次漏服已处理，可在记录中查看','info'); return; } state.doses.aspirin.status='taken'; state.doses.aspirin.at='20:18'; state.manualDose='aspirin'; if(state.stock.aspirin>0) state.stock.aspirin-=1; state.phase='confirmed'; state.scenario='taken'; state.lastTakenAt='20:18'; state.time='20:18'; state.recordFilter='all'; saveState(); go('records'); showToast('已手动补记服用 · 来源：手动补记','success'); },
  'miss-mark': function(){ if(state.missedMarked){ showToast('本次漏服已经标记','info'); return; } state.missedMarked=true; state.phase='missed'; state.scenario='missed'; state.recordFilter='all'; saveState(); go('records'); showToast('已标记今日漏服，本次提醒结束','info'); },
  'record-filter': function(el){ state.recordFilter=el.dataset.filter; saveState(); refresh(); },
  'record-handle': function(){ go('missed'); },
  'record-calendar': function(){ showToast('演示日期固定为 2026.12.26 周六','info'); },
  'record-next': function(){ var n=nextDoseInfo(); if(n.state==='due') go('reminder'); else if(n.state==='missed') go('missed'); else if(n.state==='tomorrow') showToast('今天的药都完成了，下一次是明天 08:00','success'); else showToast('下一次：今天 20:00 阿司匹林肠溶片 1 片','info'); },
  'refill-select': function(el){ state.refill.selected=el.dataset.id; if(!(state.refill.amount>0)) state.refill.amount=30; saveState(); refresh(); },
  'refill-minus': function(){ state.refill.amount=Math.max(0,(state.refill.amount||0)-1); saveState(); refresh(); },
  'refill-plus': function(){ state.refill.amount=Math.min(90,(state.refill.amount||0)+1); saveState(); refresh(); },
  'refill-confirm': function(){ if(!(state.refill.amount>0)) return; var sel=refillSelected(); var before=state.stock[sel.id]; var after=before+state.refill.amount; state.stock[sel.id]=after; state.lastRefill={drug:sel.id,amount:state.refill.amount,before:before,after:after}; state.time='20:20'; state.scenario='refilled'; state.refill.amount=0; saveState(); refresh(); showToast('补药成功：'+sel.name+' 库存 '+before+' → '+after+' 片','success'); },
  'toggle-refill-remind': function(){ state.refillReminder=state.refillReminder===false; saveState(); refresh(); showToast(state.refillReminder?'已开启余量提醒':'已关闭余量提醒','info'); },
  'refill-settings': function(){ var opts=[7,14,20,30].map(function(v){ return '<button type="button" class="'+(state.threshold===v?'active':'')+'" data-action="set-threshold" data-value="'+v+'">'+v+' 片</button>'; }).join(''); openSheet(sheetTitle('余量提醒阈值','SETTINGS / 库存提醒','当任一药品的预计剩余片数低于或等于阈值时，在首页与库存补药中提示。')+'<div class="formlabel" style="margin-top:14px">低于多少片时提醒</div><div class="choice-row">'+opts+'</div><div class="sheet-actions"><button type="button" class="btn" data-action="close-sheet">完成</button></div>'); },
  'set-threshold': function(el){ state.threshold=parseInt(el.dataset.value,10); saveState(); closeSheet(); refresh(); showToast('余量提醒阈值已设为 '+state.threshold+' 片','success'); }
});
