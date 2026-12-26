/* 安时智护 · 高保真屏幕定义（截图通过 ?screen=login 切换） */
const ICON = window.ICONS || {};
const ic = (n, cls = '', sz = 22, sw = 1.9) => `<svg class="ic ${cls}" width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n] || ICON['circle-help'] || ''}</svg>`;

const statusBar = (light = false, time = '9:41') => `<div class="statusbar ${light ? 'light' : ''}"><span class="sbtime">${time}</span><div class="sbicons">${ic('signal-high', '', 18, 2.4)}${ic('wifi', '', 17, 2.2)}${ic('battery-full', '', 23, 1.9)}</div></div>`;
const homeBar = (light = false) => `<div class="homebar ${light ? 'light' : ''}"></div>`;
const phone = (content, opts = {}) => `<div class="phone ${opts.cls || ''}"><i class="ambient a"></i><i class="ambient b"></i><div class="screen">${content}</div>${homeBar(!!opts.lightHome)}</div>`;

const mark = (sz = 38) => `<svg width="${sz}" height="${sz}" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="brandG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5B92FF"/><stop offset="1" stop-color="#1D59EE"/></linearGradient></defs><rect width="48" height="48" rx="15" fill="url(#brandG)"/><circle cx="24" cy="24" r="10.5" fill="none" stroke="#fff" stroke-width="3"/><path d="M24 17.6v7l4.5 2.6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="36.5" cy="11.5" r="3.5" fill="#FFD36E"/></svg>`;
const appbar = (title, o = {}) => { const light = o.light ? ' light' : ''; const left = o.noBack ? '<span></span>' : `<span class="abbtn">${ic('chevron-left', '', 26, 2.2)}</span>`; return `<div class="appbar${light}">${left}<div class="abtitle">${title}</div><div class="abright">${o.right || ''}</div></div>`; };

const stepper = (active) => { const labels = ['扫码绑定', '连接网络', '设备自检', '权限引导']; return '<div class="stepper">' + labels.map((l, i) => { const n = i + 1; const state = n < active ? ' done' : n === active ? ' on' : ''; return `<div class="step${state}"><span class="sdot">${n < active ? ic('check', '', 12, 2.6) : n}</span>${l}</div>`; }).join('<span class="sline"></span>') + '</div>'; };

const TABS = { elder: [['house', '今日', 'home'], ['pill', '用药', 'plan'], ['clipboard-list', '记录', 'records'], ['user-round', '我的', 'me']], family: [['heart-pulse', '患者', 'patient'], ['calendar-days', '计划', 'plan'], ['clipboard-list', '记录', 'records'], ['cpu', '设备', 'device']] };
const tabbar = (role, active) => `<div class="tabbar">${TABS[role].map(([icon, label, id]) => `<div class="tab ${id === active ? 'active' : ''}"><span class="tabico">${ic(icon, '', 22, id === active ? 2.2 : 1.8)}</span><span>${label}</span></div>`).join('')}</div>`;

const avatar = (txt, tone = 'blue', size = 46, extra = '') => `<div class="avatar ${tone}" style="width:${size}px;height:${size}px;font-size:${Math.round(size * 0.4)}px;${extra}">${txt}</div>`;
const chevron = (sz = 19, col = '#9CA9BA') => `<span style="color:${col};display:flex">${ic('chevron-right', '', sz, 2)}</span>`;

const pillbox = (w = 140, withShadow = true) => `<svg width="${w}" viewBox="0 0 150 112" aria-hidden="true"><defs><linearGradient id="pbBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#DCE9FF"/></linearGradient><linearGradient id="pbCell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4A84FF"/><stop offset="1" stop-color="#2660F2"/></linearGradient></defs>${withShadow ? '<ellipse cx="76" cy="104" rx="54" ry="6" fill="rgba(12,34,85,.17)"/>' : ''}<g transform="rotate(-7 75 56)"><rect x="14" y="14" width="122" height="82" rx="25" fill="url(#pbBody)" stroke="rgba(255,255,255,.95)" stroke-width="1.6"/><rect x="21" y="21" width="108" height="68" rx="18" fill="#EDF4FF" stroke="#D5E4FB" stroke-width="1.4"/><rect x="28" y="29" width="20" height="21" rx="7" fill="url(#pbCell)"/><rect x="53" y="29" width="20" height="21" rx="7" fill="url(#pbCell)"/><rect x="78" y="29" width="20" height="21" rx="7" fill="url(#pbCell)"/><rect x="103" y="29" width="20" height="21" rx="7" fill="#F9FBFF" stroke="#D8E5F7" stroke-width="1.2"/><rect x="40.5" y="55" width="20" height="21" rx="7" fill="#F9FBFF" stroke="#D8E5F7" stroke-width="1.2"/><rect x="65.5" y="55" width="20" height="21" rx="7" fill="#F9FBFF" stroke="#D8E5F7" stroke-width="1.2"/><rect x="90.5" y="55" width="20" height="21" rx="7" fill="#F9FBFF" stroke="#D8E5F7" stroke-width="1.2"/><circle cx="38" cy="39.5" r="2.1" fill="rgba(255,255,255,.9)"/><circle cx="63" cy="39.5" r="2.1" fill="rgba(255,255,255,.9)"/><circle cx="88" cy="39.5" r="2.1" fill="rgba(255,255,255,.9)"/></g></svg>`;

const SCREENS = {};

const qrSvg = (size = 168) => {
  const N = 25; let seed = 20261226;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const finders = [[1, 1], [N - 8, 1], [1, N - 8]];
  const inFinder = (x, y) => finders.some(([fx, fy]) => x >= fx - 1 && x <= fx + 7 && y >= fy - 1 && y <= fy + 7);
  let cells = '';
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let on = false;
    for (const [fx, fy] of finders) {
      if (x >= fx && x <= fx + 6 && y >= fy && y <= fy + 6) { const lx = x - fx, ly = y - fy; on = (lx === 0 || lx === 6 || ly === 0 || ly === 6) || (lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4); break; }
    }
    if (!inFinder(x, y) && rnd() > 0.52) on = true;
    if (on) cells += `<rect x="${x + 1.5}" y="${y + 1.5}" width="1" height="1"/>`;
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 28 28" aria-hidden="true"><rect width="28" height="28" rx="2" fill="#fff"/><g fill="#10233F">${cells}</g></svg>`;
};


/* 安时智护 · 可交互原型 — core state, routing, common UI */
var VIEWS = {};
var ACTIONS = {};
var LS_KEY = 'anshi_proto_v1';
var DRUG_ORDER = ['metformin','amlodipine','aspirin'];
var DRUGS = {
  metformin:{id:'metformin',time:'08:00',name:'二甲双胍缓释片',short:'二甲双胍',spec:'0.5g',dose:'1 片',doseText:'0.5g × 1 片',slot:1,meal:'早餐后',slotLabel:'第 1 格'},
  amlodipine:{id:'amlodipine',time:'13:00',name:'氨氯地平片',short:'氨氯地平',spec:'5mg',dose:'1 片',doseText:'5mg × 1 片',slot:2,meal:'午餐后',slotLabel:'第 2 格'},
  aspirin:{id:'aspirin',time:'20:00',name:'阿司匹林肠溶片',short:'阿司匹林',spec:'100mg',dose:'1 片',doseText:'100mg × 1 片',slot:3,meal:'晚餐后',slotLabel:'第 3 格'}
};
var CAREGIVER_BASE = [
  {id:'cg1',name:'张女士',initial:'张',tone:'rose',relation:'女儿',permission:'admin',label:'管理员',desc:'主要照护者 · 138 **** 1234'},
  {id:'cg2',name:'王医生',initial:'王',tone:'blue',relation:'家庭医生',permission:'view',label:'查看与提醒',desc:'家庭医生 · 查看记录 / 发送提醒'},
  {id:'cg3',name:'赵先生',initial:'赵',tone:'green',relation:'邻居',permission:'emergency',label:'紧急联系人',desc:'紧急联系人 · 138 **** 8866'},
  {id:'cg4',name:'陈阿姨',initial:'陈',tone:'violet',relation:'邻居',permission:'emergency',label:'紧急联系人',desc:'紧急联系人 · 139 **** 2210'}
];
var PERM_LABEL = {admin:'管理员',view:'查看与提醒',emergency:'紧急联系人'};
function freshState(){ return {
  version:1, loggedIn:false, role:'family', onboarded:false, phase:'normal', scenario:'normal', time:'13:06',
  login:{phone:'138 0000 1234', code:'123456'}, authError:'',
  wifi:{network:'Li家_2.4G', password:'12345678', show:false, error:''},
  permissions:{notification:true, bluetooth:true, voice:true},
  doses:{metformin:{status:'taken',at:'08:03'},amlodipine:{status:'taken',at:'13:06'},aspirin:{status:'pending',at:null}},
  stock:{metformin:18,amlodipine:25,aspirin:5}, threshold:20,
  refill:{selected:'aspirin',amount:30},
  selection:{compartment:3}, alerts:2, missedMarked:false, notes:[], recordFilter:'all',
  caregivers: JSON.parse(JSON.stringify(CAREGIVER_BASE)), cgSeq:5,
  sosTest:false, sosTriggered:false, sosArmed:false, lastRefill:null, firstRun:true
}; }
function deepMerge(base, extra){ if(!extra||typeof extra!=='object') return base; var out=Array.isArray(base)?base.slice():Object.assign({},base); Object.keys(extra).forEach(function(k){ if(extra[k]&&typeof extra[k]==='object'&&!Array.isArray(extra[k])&&base&&base[k]&&typeof base[k]==='object'&&!Array.isArray(base[k])) out[k]=deepMerge(base[k],extra[k]); else out[k]=extra[k]; }); return out; }
function loadState(){ try { var raw=localStorage.getItem(LS_KEY); if(!raw) return freshState(); var saved=JSON.parse(raw); if(!saved||saved.version!==1) return freshState(); return deepMerge(freshState(),saved); } catch(e){ return freshState(); } }
var state = loadState();
var currentView = 'login';
var sosTimer = null;
var VIEW_META = {login:'登录',scan:'扫码绑定',wifi:'药盒配网',selfcheck:'设备自检',permissions:'权限与语音',compartments:'药仓配置',medentry:'药品录入',plan:'用药计划',home:'今日首页',reminder:'服药提醒',confirm:'服药确认',patient:'患者详情',missed:'处理漏服',records:'服药记录',refill:'库存补药',caregivers:'协助者管理',sos:'一键呼救',sos_sent:'呼救已通知',device:'设备管理',me:'我的'};
function saveState(){ try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch(e){} }
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]; }); }
function sleep(ms){ return new Promise(function(r){ setTimeout(r,ms); }); }
function $(s,root){ return (root||document).querySelector(s); }
function $$(s,root){ return Array.prototype.slice.call((root||document).querySelectorAll(s)); }
function allTaken(){ return DRUG_ORDER.every(function(id){ return state.doses[id].status==='taken'; }); }
function takenCount(){ return DRUG_ORDER.filter(function(id){ return state.doses[id].status==='taken'; }).length; }
function onTimeDays(){ return 5 + (allTaken()?1:0); }
function weeklyPct(){ return Math.round(onTimeDays()/7*100); }
function refillSelected(){ return DRUGS[state.refill.selected]||DRUGS.aspirin; }
function stockTone(id){ var s=state.stock[id]; if(s<=7) return 'low'; if(s<=state.threshold) return 'lowish'; return 'ok'; }
function nextDoseInfo(){
  if(allTaken()) return {label:'下一次服药', time:'08:00', drug:'二甲双胍缓释片', spec:'0.5g', dose:'1 片', meal:'早餐后', slot:1, when:'明天', state:'tomorrow'};
  if(state.doses.aspirin.status==='missed') return {label:'需要关注', time:'20:00', drug:'阿司匹林肠溶片', spec:'100mg', dose:'1 片', meal:'晚饭后', slot:3, when:'已漏服 18 分钟', state:'missed'};
  if(state.phase==='due') return {label:'现在到点', time:'20:00', drug:'阿司匹林肠溶片', spec:'100mg', dose:'1 片', meal:'晚饭后', slot:3, when:'点击查看提醒', state:'due'};
  return {label:'下一次服药', time:'20:00', drug:'阿司匹林肠溶片', spec:'100mg', dose:'1 片', meal:'晚饭后', slot:3, when:'还有 6 小时 54 分', state:'normal'};
}
function currentNextUp(){ var n=nextDoseInfo(); if(allTaken()) return '明天 08:00 · 二甲双胍缓释片 0.5g × 1 片'; if(n.state==='missed') return '明天 08:00 · 二甲双胍缓释片 0.5g × 1 片'; if(state.phase==='due') return '现在 20:00 · 阿司匹林肠溶片 100mg × 1 片'; return '今天 20:00 · 阿司匹林肠溶片 100mg × 1 片'; }
function resetDayStory(){
  state.doses={metformin:{status:'taken',at:'08:03'},amlodipine:{status:'taken',at:'13:06'},aspirin:{status:'pending',at:null}};
  state.stock={metformin:18,amlodipine:25,aspirin:5}; state.alerts=2; state.missedMarked=false; state.notes=[]; state.lastRefill=null; state.refill={selected:'aspirin',amount:30}; state.selection={compartment:3}; state.sosTest=false; state.sosTriggered=false; state.sosArmed=false; state.recordFilter='all'; state.time='13:06'; state.phase='normal'; state.scenario='normal'; state.manualDose=null; state.lastTakenAt=null; state.refillReminder=true;
}
function applyScenario(kind){
  resetDayStory();
  if(kind==='normal'){ state.role=state.role||'family'; state.scenario='normal'; state.phase='normal'; state.time='13:06'; state.loggedIn=true; go(state.role==='elder'?'home':'patient'); showToast('已重置到 13:06：今天已服 2 / 3，下一次 20:00','success'); return; }
  if(kind==='due'){ state.role='elder'; state.loggedIn=true; state.scenario='due'; state.phase='due'; state.time='20:00'; go('reminder'); showToast('20:00 到点提醒已触发','info'); return; }
  if(kind==='missed'){ state.role='family'; state.loggedIn=true; state.doses.aspirin.status='missed'; state.scenario='missed'; state.phase='missed'; state.time='20:18'; go('patient'); showToast('20:18：阿司匹林已等待 18 分钟，仍未确认','info'); return; }
}
function showToast(msg, tone, ms){ tone=tone||'info'; var host=document.getElementById('toastHost'); if(!host) return; host.innerHTML=''; var d=document.createElement('div'); d.className='toast '+tone; var icon = tone==='success'?ic('circle-check','',15,2.3):tone==='error'?ic('circle-alert','',15,2.3):ic('info','',15,2.3); d.innerHTML=icon+'<span>'+msg+'</span>'; host.appendChild(d); clearTimeout(showToast._t); showToast._t=setTimeout(function(){ d.style.transition='opacity .22s ease'; d.style.opacity='0'; setTimeout(function(){ if(d.parentNode) d.remove(); },240); }, ms||2600); }
function openSheet(inner, cls){ var host=document.getElementById('sheetHost'); host.innerHTML='<div class="sheet-scrim" data-action="close-sheet"><div class="sheet '+(cls||'')+'"><div class="sheet-handle"></div>'+inner+'</div></div>'; host.classList.add('open'); document.body.classList.add('sheet-open'); }
function closeSheet(){ var host=document.getElementById('sheetHost'); if(host){ host.classList.remove('open'); host.innerHTML=''; } document.body.classList.remove('sheet-open'); }
function sheetTitle(title, kicker, sub){ return (kicker?'<div class="sheet-kicker">'+kicker+'</div>':'')+'<h3>'+title+'</h3>'+(sub?'<p class="sheet-sub">'+sub+'</p>':''); }
function openHelp(){ openSheet(sheetTitle('这是一个可交互原型','HELP / 使用提示','所有操作只会改变本地演示数据，不连接真实药盒。你可以直接点击界面，也可以使用右侧「演示台」切换角色与场景；手机上用屏幕顶部的「演示台」。')+'<div class="sheet-actions"><button class="btn " type="button" data-action="close-sheet">知道了</button></div>'); }
function openLegal(which){ var title=which==='privacy'?'隐私政策（演示）':'用户协议（演示）'; openSheet(sheetTitle(title,'LEGAL / 演示文本','本段为原型占位文本。')+'<div class="legal-text" style="margin-top:10px"><p><b>1. 数据范围</b> 本原型仅使用虚构的「李爷爷」家庭演示数据，并保存在当前浏览器的 localStorage 中。</p><p><b>2. 使用范围</b> 原型不连接真实药盒、不发送真实通知，也不提供医疗建议。</p><p><b>3. 你的选择</b> 你可以在演示台点击「重置演示」清除本地状态。</p></div><div class="sheet-actions"><button class="btn" type="button" data-action="close-sheet">关闭</button></div>'); }
function openCallSheet(name, masked, raw){ openSheet(sheetTitle('呼叫 '+name,'CALL / 演示拨号', masked+'<br>在真实设备上会打开系统拨号；演示环境只展示确认。')+'<div class="sheet-actions"><button class="btn ghost" type="button" data-action="close-sheet">取消</button><a class="btn" style="text-decoration:none" href="tel:'+raw+'">呼叫 '+name+'</a></div>'); }
function openNoteSheet(){ openSheet(sheetTitle('记录备注','CARE NOTE','记下这一次的情况，方便下次照护与复诊。')+'<textarea class="sheet-input" id="note-input" placeholder="例如：已电话联系，老人说马上去吃药。" style="margin-top:11px"></textarea><div class="choice-row" id="note-chips"><button class="choice" type="button" data-action="note-chip" data-text="已联系，正在回家">已联系，正在回家</button><button class="choice" type="button" data-action="note-chip" data-text="老人不在家">老人不在家</button><button class="choice" type="button" data-action="note-chip" data-text="已服用，但药盒没记录">已服用，但药盒没记录</button><button class="choice" type="button" data-action="note-chip" data-text="稍后联系医生确认">稍后联系医生确认</button></div><div class="sheet-actions"><button class="btn ghost" type="button" data-action="close-sheet">先不记</button><button class="btn" type="button" data-action="save-note">保存备注</button></div>'); }
function parseHash(){ var h=(location.hash||'').replace(/^#\/?/,''); return h && VIEWS[h] ? h : null; }
function go(view, opts){ opts=opts||{}; closeSheet(); clearSosTimer(); state.sosArmed=false; if(location.hash==='#/'+view){ currentView=view; renderApp(); } else if(opts.replace){ history.replaceState(null,'','#/'+view); currentView=view; renderApp(); } else { currentView=view; location.hash='#/'+view; } }
function clearSosTimer(){ if(sosTimer){ clearInterval(sosTimer); sosTimer=null; } }
function toggleConsole(){ document.body.classList.toggle('console-open'); }
function refresh(){ saveState(); var c=document.querySelector('#phoneHost .content'); var top=c?c.scrollTop:0; renderApp(true,top); }
function consoleHTML(){
  var role=state.role; var sc=state.scenario||'';
  function scenario(kind,t,title,desc,active){ return '<button type="button" class="scenario'+(active?' active':'')+'" data-action="demo-scenario" data-kind="'+kind+'"><span class="stime">'+t+'</span><span><span class="stitle">'+title+'</span><span class="sdesc">'+desc+'</span></span></button>'; }
  var links=[['login','登录 / 选身份'],['home','老人首页'],['patient','患者详情'],['missed','漏服处理'],['records','服药记录'],['refill','库存补药'],['caregivers','协助者'],['device','设备管理'],['sos','一键呼救'],['compartments','药仓配置'],['plan','用药计划'],['wifi-error','配网失败']];
  var lk=links.map(function(x){ return '<button type="button" class="demo-link" data-action="demo-jump" data-to="'+x[0]+'">'+x[1]+'</button>'; }).join('');
  return '<div class="con-top"><div><div class="con-kicker">PROTOTYPE CONSOLE</div><div class="con-title">演示台</div><p class="con-sub">所有点击都会真实改变原型状态；不连接真实药盒。</p></div><button type="button" class="con-close" data-action="toggle-console" aria-label="关闭演示台">×</button></div>' +
   '<div class="con-section"><div class="con-label">当前角色</div><div class="con-seg"><button type="button" class="'+(role==='elder'?'active':'')+'" data-action="demo-role" data-role="elder">老人端</button><button type="button" class="'+(role==='family'?'active':'')+'" data-action="demo-role" data-role="family">家属端</button></div></div>' +
   '<div class="con-section"><div class="con-label">演示场景</div><div class="scenario-list">'+scenario('normal','13:06','午后日常','2 / 3 已服 · 下一次 20:00',sc==='normal')+scenario('due','20:00','到点提醒','点击打开药仓 → 自动确认',sc==='due')+scenario('missed','20:18','漏服待处理','18 分钟 · 已提醒 2 次',sc==='missed')+'</div></div>' +
   '<div class="con-section"><div class="con-label">快速跳转</div><div class="demo-links">'+lk+'</div></div>' +
   '<div class="con-section"><button type="button" class="con-reset" data-action="demo-reset">重置演示</button><p class="con-tip"><b>建议先走一遍：</b>登录 → 扫码 → 配网 → 自检 → 权限 → 药仓 → 录入 → 计划；再切到「20:00 到点提醒」打开第 3 格。另一条主线：切换「20:18 漏服」→ 立即处理 → 记录 → 补药。</p></div>';
}
function renderConsole(){ var c=document.getElementById('console'); if(!c) return; var top=c.scrollTop; c.innerHTML=consoleHTML(); c.scrollTop=top; }
function renderApp(keepScroll, prevTop){
  var view=currentView; if(!VIEWS[view]) view='login'; currentView=view;
  var host=document.getElementById('phoneHost'); host.innerHTML=VIEWS[view]();
  document.documentElement.dataset.view=view;
  document.title=(VIEW_META[view]||'安时智护')+' · 安时智护';
  renderConsole();
  requestAnimationFrame(function(){ var c=document.querySelector('#phoneHost .content'); if(c) c.scrollTop=keepScroll?(prevTop||0):0; });
}
function fitPhone(){
  var fit=document.getElementById('deviceFit'); var dev=document.getElementById('device'); if(!fit||!dev) return;
  if(window.innerWidth<=1090){
    var w=window.innerWidth, h=window.innerHeight; var s=Math.min(w/390,h/844); var x=Math.round((w-390*s)/2), y=Math.round((h-844*s)/2);
    fit.style.position='absolute'; fit.style.left='0'; fit.style.top='0'; fit.style.width=w+'px'; fit.style.height=h+'px';
    dev.style.transformOrigin='top left'; dev.style.transform='translate('+x+'px,'+y+'px) scale('+s+')';
  } else {
    var hd=document.querySelector('.stage-head'); var hh=hd?hd.offsetHeight:90; var availH=window.innerHeight-hh-76; var availW=window.innerWidth-342-50-68; var sc=Math.min(1,Math.max(.55,Math.min(availH/860,availW/406)));
    fit.style.position='relative'; fit.style.left='auto'; fit.style.top='auto'; fit.style.width=Math.round(406*sc)+'px'; fit.style.height=Math.round(860*sc)+'px';
    dev.style.transformOrigin='top left'; dev.style.transform='scale('+sc+')';
  }
}

function navI(title, opts){ opts=opts||{}; var right=opts.right||''; var left=opts.noBack?'<span></span>':'<button type="button" class="abbtn" data-action="back" data-fallback="'+(opts.fallback||'')+'" aria-label="返回">'+ic('chevron-left','',26,2.2)+'</button>'; return '<div class="appbar'+(opts.light?' light':'')+'">'+left+'<div class="abtitle">'+title+'</div><div class="abright">'+right+'</div></div>'; }
function helpBtn(label){ return '<button type="button" data-action="help">'+(label||'帮助')+'</button>'; }
function tabbarI(role, active){ return '<div class="tabbar">'+TABS[role].map(function(t){ var icon=t[0],label=t[1],id=t[2]; var on=id===active; return '<button type="button" class="tab'+(on?' active':'')+'" data-action="nav" data-view="'+id+'"><span class="tabico">'+ic(icon,'',22,on?2.2:1.8)+'</span><span>'+label+'</span></button>'; }).join('')+'</div>'; }
function actionBack(el){ var fb=el&&el.dataset&&el.dataset.fallback; if(history.length>1){ history.back(); } else if(fb){ go(fb); } else { go(state.role==='elder'?'home':'patient'); } }
