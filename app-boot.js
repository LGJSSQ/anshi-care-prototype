/* 安时智护 · boot, route guard, console actions */
Object.assign(ACTIONS,{
  'nav': function(el){ go(el.dataset.view); },
  'back': function(el){ actionBack(el); },
  'close-sheet': function(){ closeSheet(); },
  'toggle-console': function(){ toggleConsole(); },
  'demo-role': function(el){ state.role=el.dataset.role; state.loggedIn=true; saveState(); if(state.role==='elder'){ go('home'); showToast('已切换到老人端 · 李爷爷','success'); } else { go('patient'); showToast('已切换到家属端 · 张女士','success'); } },
  'demo-scenario': function(el){ applyScenario(el.dataset.kind); },
  'demo-reset': function(){ clearSosTimer(); state=freshState(); saveState(); closeSheet(); document.body.classList.remove('console-open'); go('login'); showToast('演示已重置，可以重新开始','info'); },
  'demo-jump': function(el){ var to=el.dataset.to; document.body.classList.remove('console-open'); closeSheet(); if(to==='login'){ go('login'); return; } if(to==='home'){ state.role='elder'; state.loggedIn=true; saveState(); go('home'); return; } if(to==='patient'){ state.role='family'; state.loggedIn=true; saveState(); go('patient'); return; } if(to==='missed'){ resetDayStory(); state.role='family'; state.loggedIn=true; state.doses.aspirin.status='missed'; state.scenario='missed'; state.phase='missed'; state.time='20:18'; saveState(); go('missed'); return; } if(to==='refill'){ state.role='family'; state.loggedIn=true; saveState(); go('refill'); return; } if(to==='caregivers'||to==='device'){ state.role='family'; state.loggedIn=true; saveState(); go(to); return; } if(to==='sos'){ state.role='elder'; state.loggedIn=true; state.sosTest=false; state.sosTriggered=false; state.sosArmed=false; saveState(); go('sos'); return; } if(to==='wifi-error'){ state.loggedIn=true; state.wifi.password='00000000'; state.wifi.error='连接失败，请检查 Wi-Fi 密码'; saveState(); go('wifi'); return; } state.loggedIn=true; saveState(); go(to); }
});

function fallbackHome(){ if(!state.loggedIn) return 'login'; if(state.role==='elder') return 'home'; return state.onboarded?'patient':'scan'; }
function handleLocation(){
  var view=parseHash();
  if(!view){ var h=(location.hash||'').replace(/^#\/?/,''); if(h && VIEWS[h]) view=h; else view=fallbackHome(); }
  // route preparation
  if(view==='missed'){
    if(state.doses.aspirin.status==='taken'){ history.replaceState(null,'','#/patient'); currentView='patient'; renderApp(); showToast('当前没有待处理的漏服','info'); return; }
    if(state.doses.aspirin.status==='pending'){ state.doses.aspirin.status='missed'; state.scenario='missed'; state.phase='missed'; state.time='20:18'; saveState(); }
  }
  if(view==='reminder'){
    if(state.doses.aspirin.status==='taken'){ history.replaceState(null,'','#/home'); currentView='home'; renderApp(); showToast('这次服药已经确认过了','info'); return; }
    if(state.doses.aspirin.status==='pending'){ state.phase='due'; state.scenario='due'; state.time='20:00'; state.role='elder'; saveState(); }
  }
  if(view==='confirm' && state.doses.aspirin.status!=='taken'){ history.replaceState(null,'','#/home'); currentView='home'; renderApp(); showToast('请先完成一次到点提醒','info'); return; }
  if(view==='sos_sent' && !state.sosTriggered && !state.sosTest){ history.replaceState(null,'','#/sos'); currentView='sos'; renderApp(); showToast('请先点击呼救，开始 5 秒倒计时','info'); return; }
  if(view==='sos'){ state.sosTest=!!state.sosTest; }
  currentView=view;
  if(location.hash!=='#/'+view){ history.replaceState(null,'','#/'+view); }
  renderApp(); fitPhone(); window.scrollTo(0,0);
}
window.addEventListener('hashchange',function(){ closeSheet(); clearSosTimer(); state.sosArmed=false; handleLocation(); });
window.addEventListener('resize',function(){ fitPhone(); });
window.addEventListener('keydown',function(e){ if(e.key==='Escape'){ closeSheet(); document.body.classList.remove('console-open'); } });
document.addEventListener('click', async function(e){ var el=e.target.closest && e.target.closest('[data-action]'); if(!el) return; if(el.classList.contains('sheet-scrim') && e.target.closest('.sheet')) return; if(el.disabled || el.getAttribute('aria-disabled')==='true' || el.classList.contains('disabled')) return; var fn=ACTIONS[el.dataset.action]; if(!fn) return; if(el.tagName==='A') e.preventDefault(); try{ await fn(el,e); }catch(err){ console.error(err); showToast('演示操作出错：'+err.message,'error',4000); } finally { if(el.closest('#console') && window.innerWidth<=1090 && el.dataset.action!=='toggle-console'){ document.body.classList.remove('console-open'); } } });
document.addEventListener('keydown',function(e){ if((e.key==='Enter'||e.key===' ') && e.target && e.target.matches && e.target.matches('[role="button"][data-action]')){ e.preventDefault(); e.target.click(); } });

function boot(){
  if(state.sosArmed){ state.sosArmed=false; saveState(); }
  var v=parseHash(); if(!v){ v=fallbackHome(); if(location.hash!=='#/'+v) history.replaceState(null,'','#/'+v); }
  currentView=v; handleLocation();
}
boot();
window.anshiApp={getState:function(){return state;},go:go,refresh:refresh,reset:function(){state=freshState();saveState();location.hash='#/login';renderApp();}};

if('serviceWorker' in navigator){ window.addEventListener('load', function(){ navigator.serviceWorker.register('./sw.js').catch(function(){}); }); }
