/* 安时智护 · views / plan: compartments, med entry, medication plan */
VIEWS.compartments = function(){
  var sel=state.selection.compartment||3; var watch=DRUG_ORDER.filter(function(id){return state.stock[id]<=7;}).length;
  function cell(d){ var n=d.slot; var on=(sel===n); if(state.stock[d.id]!=null){ var low=state.stock[d.id]<=7; return '<button type="button" class="comp-cell resetbtn '+(low?'low ':'')+(on?'sel':'')+'" data-action="select-slot" data-slot="'+n+'"><div class="comp-num">'+n+'</div><div class="comp-name">'+d.short+'</div><div class="comp-count">'+state.stock[d.id]+' 片'+(low?' · 预警':'')+'</div></button>'; } return '<button type="button" class="comp-cell empty resetbtn '+(on?'sel':'')+'" data-action="select-slot" data-slot="'+n+'"><div class="comp-num">'+n+'</div><div class="comp-name">待配置</div></button>'; }
  var cells=''; for(var i=1;i<=7;i++){ var d=DRUG_ORDER.map(function(id){return DRUGS[id];}).filter(function(x){return x.slot===i;})[0]; cells += d ? cell(d) : '<button type="button" class="comp-cell empty resetbtn '+(sel===i?'sel':'')+'" data-action="select-slot" data-slot="'+i+'"><div class="comp-num">'+i+'</div><div class="comp-name">待配置</div></button>'; }
  var selDrug=DRUG_ORDER.map(function(id){return DRUGS[id];}).filter(function(x){return x.slot===sel;})[0]; var selLow=selDrug && state.stock[selDrug.id]<=7;
  var detail = selDrug ? '<div class="grow"><b>第 '+sel+' 格 · '+selDrug.name+'</b><span>'+selDrug.spec+' × '+selDrug.dose+' · 每日 1 次 · '+selDrug.time+'</span></div><span class="chip '+(selLow?'amber':'green')+'">'+(selLow?'低余量':'已配置')+'</span>' : '<div class="grow"><b>第 '+sel+' 格 · 待配置</b><span>点击查看后可继续录入药品</span></div><span class="chip slate">待配置</span>';
  return phone(
    statusBar()+
    navI('药仓配置',{right:helpBtn(),fallback:'permissions'})+
    '<div class="content comp-content">' +
      '<div class="pagehead"><h1 class="h1">为 7 个药仓安排药品</h1><p class="sub">已配置 3 格 · 待配置 4 格 · 余量预警 '+watch+' 格</p></div>' +
      '<div class="comp-board"><div class="comp-grid">'+cells+'<div class="comp-tile summary"><span>已配置</span><b>3 / 7</b><small>个药仓</small></div></div></div>' +
      '<button type="button" class="card comp-selected resetbtn" data-action="slot-edit" style="width:100%;text-align:left"><span class="selico">'+ic(selDrug?'pill':'plus','',20)+'</span>'+detail+chevron(17)+'</button>' +
      '<div class="comp-tip">'+ic('info','',14)+'<span>点击药仓可查看或修改绑定信息；1–7 号仓位与药盒面板一一对应。</span></div>' +
    '</div>' +
    '<div class="bottomcta comp-bottom"><button type="button" class="btn" style="width:100%" data-action="save-compartments">保存配置</button></div>'
  );
};

VIEWS.medentry = function(){
  var d=DRUGS.aspirin;
  return phone(
    statusBar()+
    navI('药品录入',{right:helpBtn(),fallback:'compartments'})+
    '<div class="content med-content">' +
      '<div class="med-hero card"><div class="scan-ring"></div><div class="scan-ok">'+ic('check','',12,2.8)+' 识别成功</div><div class="medbox"><div class="mb-arc"></div><div class="mb-arc2"></div><div class="mb-brand">安时智护 · 药品识别</div><div class="mb-name">阿司匹林</div><div class="mb-kind">肠溶片 · 100 mg</div><div class="mb-otc">OTC</div><div class="mb-code"></div></div><div class="med-caption">扫描药盒，自动获取药品信息</div></div>' +
      '<div class="card med-info"><div class="med-name"><span class="mlabel">药品名称</span><b>'+d.name+'</b>'+ic('circle-check','',20,2.1)+'</div><div class="med-row"><span class="mlabel">规格</span><b>100 mg</b></div><div class="med-row"><span class="mlabel">每次用量</span><b>1 片</b></div><div class="med-row"><span class="mlabel">提醒周期</span><b>每日 1 次 · 20:00</b></div></div>' +
      '<div class="card med-slot"><div class="slotrow"><span>药仓</span><b>第 3 格</b>'+chevron(18)+'</div><div class="slotrow"><span>当前存量</span><div class="num">'+state.stock.aspirin+' <span class="unit">片</span></div>'+chevron(18)+'</div></div>' +
    '</div>' +
    '<div class="bottomcta med-bottom"><button type="button" class="btn" style="width:100%" data-action="med-confirm">确认录入</button><div class="med-actions"><button type="button" class="btn ghost smallbtn" data-action="med-rescan">重新扫描</button><button type="button" class="btn ghost smallbtn" data-action="med-manual">手动输入</button></div></div>'
  );
};

VIEWS.plan = function(){
  var doses=DRUG_ORDER.map(function(id){return DRUGS[id];});
  var timeline=doses.map(function(d){ return '<div class="plan-item"><div class="ptime"><b>'+d.time+'</b><span>'+d.meal+'</span></div><div class="pdose"><div class="pdose-top"><div class="grow"><div class="pdose-name">'+d.name+'</div><div class="pdose-sub">'+d.doseText+'</div><div class="pdose-meta">'+ic('volume-2','',12)+' 响铃 + 语音播报</div></div><span class="chip">'+d.slotLabel+'</span></div></div></div>'; }).join('');
  var days=['一','二','三','四','五','六','日']; var strip=days.map(function(d,i){ return '<div class="wday'+(i===5?' active':'')+'"><small>'+d+'</small><b>'+(21+i)+'</b></div>'; }).join('');
  var edit=state.role==='family' ? '<button type="button" data-action="plan-edit">编辑</button>' : '';
  var ctaHtml=state.role==='family' ? '<div class="bottomcta plan-bottom"><button type="button" class="btn" style="width:100%" data-action="plan-save">'+ic('cloud-upload','',21)+' 保存并同步至药盒</button><p class="footnote" style="margin-top:8px">修改后同步到药盒才会生效</p></div>' : '<div class="bottomcta plan-bottom"><button type="button" class="btn ghost" style="width:100%" data-action="plan-contact">联系张女士调整计划</button><p class="footnote" style="margin-top:8px">老人端只读 · 用药计划由家属管理</p></div>';
  return phone(
    statusBar(false,'9:41')+
    navI('用药计划',{right:edit,fallback:state.onboarded?'patient':'medentry'})+
    '<div class="content plan-content">' +
      '<div class="plan-head">'+avatar('李','warm',42)+'<div><b>李爷爷的用药计划</b><span>每日 3 次 · 3 个药仓已绑定</span></div><span class="chip green">'+ic('check','',11,2.6)+' 已同步</span></div>' +
      '<div class="weekstrip">'+strip+'</div>' +
      '<div class="plan-timeline">'+timeline+'</div>' +
      '<div class="plan-rule"><div class="pr-title">'+ic('alarm-clock','',14)+' 提醒规则 <span style="margin-left:auto;font-weight:500;color:#8293A8">自动执行</span></div><div class="pr-steps"><div class="pr-step"><b>'+ic('bell-ring','',12)+' 到点</b><span>响铃 · 震动 · 语音</span></div><div class="pr-step"><b>'+ic('timer','',12)+' +10 分钟</b><span>未确认，再次提醒</span></div><div class="pr-step"><b>'+ic('heart-handshake','',12)+' +15 分钟</b><span>未确认，通知家属</span></div></div></div>' +
    '</div>' +
    ctaHtml
  );
};

Object.assign(ACTIONS,{
  'select-slot': function(el){ state.selection.compartment=parseInt(el.dataset.slot,10); saveState(); refresh(); },
  'slot-edit': function(){ var sel=state.selection.compartment; var d=DRUG_ORDER.map(function(id){return DRUGS[id];}).filter(function(x){return x.slot===sel;})[0]; if(d && sel===3){ go('medentry'); } else if(d){ openSheet(sheetTitle('第 '+sel+' 格 · '+d.name,'COMPARTMENT / 已配置',d.doseText+' · 每日 1 次 · '+d.time+'。当前存量 '+state.stock[d.id]+' 片。<br>演示版仅开放第 3 格的录入流程。')+'<div class="sheet-actions"><button type="button" class="btn" data-action="close-sheet">知道了</button></div>'); } else { showToast('第 '+sel+' 格待配置：演示版请先使用第 3 格示例','info'); } },
  'save-compartments': function(){ go('medentry'); },
  'med-confirm': function(){ state.configured=true; state.loggedIn=true; saveState(); showToast('已录入：阿司匹林肠溶片 · 第 3 格','success'); go('plan'); },
  'med-rescan': async function(el){ if(el.disabled)return; el.disabled=true; showToast('正在重新扫描药品追溯码…','info',900); await sleep(900); el.disabled=false; showToast('识别成功：阿司匹林肠溶片 100mg','success'); },
  'med-manual': function(){ openSheet(sheetTitle('手动输入药品信息','MANUAL ENTRY / 演示','手动输入会打开一张可编辑表单。本演示沿用已识别的阿司匹林信息，你可以在下一步核对用量与周期。')+'<div class="info-row"><b>药品名称</b><span class="irright">阿司匹林肠溶片</span></div><div class="info-row"><b>规格</b><span class="irright">100 mg</span></div><div class="info-row"><b>每次用量</b><span class="irright">1 片</span></div><div class="info-row"><b>提醒周期</b><span class="irright">每日 1 次 · 20:00</span></div><div class="sheet-actions"><button type="button" class="btn" data-action="close-sheet">好，继续核对</button></div>'); },
  'plan-edit': function(){ go('compartments'); },
  'plan-contact': function(){ openCallSheet('张女士','138 **** 1234','13800001234'); },
  'plan-save': async function(el){ if(el.disabled)return; el.disabled=true; el.classList.add('is-busy'); el.innerHTML='<span class="spinner"></span>正在同步到药盒…'; await sleep(900); state.loggedIn=true; var first=!state.onboarded; state.onboarded=true; saveState(); if(first){ showToast('计划已同步至药盒，可以开始按时服药了','success'); go(state.role==='elder'?'home':'patient'); } else { renderApp(); showToast('已保存并同步至药盒','success'); } }
});
