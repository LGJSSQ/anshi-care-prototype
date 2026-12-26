/* 安时智护 · views / onboarding: login, scan, wifi, selfcheck, permissions */
VIEWS.login = function(){
  var sel = state.role;
  var err = state.authError ? '<div class="form-error">'+ic('circle-alert','',13,2.2)+'<span>'+esc(state.authError)+'</span></div>' : '';
  return phone(
    statusBar() +
    '<div class="content login-content">' +
      '<div class="login-top"><div class="brandline">'+mark(38)+'<span class="brandname">安时智护</span><span class="brand-en">CARE, ON TIME</span></div><button type="button" class="help resetbtn" data-action="help" aria-label="帮助">'+ic('circle-help','',19)+'</button></div>' +
      '<div class="login-head"><h1 class="h1">欢迎回来</h1><p class="sub">把按时用药，变成一件简单的事。</p></div>' +
      '<div class="card login-card">' +
        '<div class="field"><span class="country">+86</span><span class="fdiv"></span><input class="ifield" id="login-phone" inputmode="tel" autocomplete="tel" maxlength="13" placeholder="请输入手机号" value="'+esc(state.login.phone)+'"></div>' +
        '<div class="field">'+ic('shield-check','cal-icon',18)+'<input class="ifield" id="login-code" inputmode="numeric" maxlength="6" placeholder="请输入验证码" value="'+esc(state.login.code)+'"><button type="button" class="codelink" data-action="send-code">获取验证码</button></div>' +
        err +
        '<button type="button" class="btn login-btn" data-action="login">登录</button>' +
        '<button type="button" class="alt-login resetbtn" data-action="login-wechat">'+ic('message-square-text','',16)+' 微信快捷登录</button>' +
      '</div>' +
      '<div class="role-head"><span class="rh-title">选择你的身份</span><span class="rh-hint">可随时在「我的」中切换</span></div>' +
      '<div class="role-cards">' +
        '<button type="button" class="role-card resetbtn '+(sel==='elder'?'selected':'')+'" data-action="pick-role" data-role="elder" aria-pressed="'+(sel==='elder')+'">'+(sel==='elder'?'<span class="selcheck">'+ic('check','',13,2.8)+'</span>':'')+'<div class="ico-circle blue">'+ic('user-round','',22)+'</div><div class="rc-title">我是老人</div><div class="rc-desc">看今天几点吃什么</div></button>' +
        '<button type="button" class="role-card resetbtn '+(sel==='family'?'selected':'')+'" data-action="pick-role" data-role="family" aria-pressed="'+(sel==='family')+'">'+(sel==='family'?'<span class="selcheck">'+ic('check','',13,2.8)+'</span>':'')+'<div class="ico-circle blue">'+ic('heart-handshake','',22)+'</div><div class="rc-title">家属照护</div><div class="rc-desc">为家人安排用药与提醒</div></button>' +
      '</div>' +
      '<div class="privacy"><span class="checkbox">'+ic('check','',11,3)+'</span><span>我已阅读并同意 <button type="button" class="linkish" data-action="legal" data-which="user">《用户协议》</button> 与 <button type="button" class="linkish" data-action="legal" data-which="privacy">《隐私政策》</button></span></div>' +
      '<div class="login-foot">'+ic('shield-check','',13)+' 家庭数据加密存储，仅授权成员可见</div>' +
    '</div>'
  );
};

VIEWS.scan = function(){
  return phone(
    statusBar() +
    navI('添加药盒',{right:helpBtn(),fallback:'login'}) +
    '<div class="content scan-content">' +
      stepper(1) +
      '<div class="pagehead"><h1 class="h1">扫描药盒上的二维码</h1><p class="sub">二维码在药盒底部，对准后会自动识别。</p></div>' +
      '<div class="scanner"><div class="scan-top"><span class="chip ghost">'+ic('scan-qr-code','',14,2)+' 扫码绑定</span><span class="scan-hint">保持 15–25 cm 距离</span></div><div class="qr-stage" data-action="scan" role="button" tabindex="0" aria-label="模拟扫描药盒二维码"><span class="corner tl"></span><span class="corner tr"></span><span class="corner bl"></span><span class="corner br"></span><div class="qr-wrap">'+qrSvg(164)+'</div><i class="scanbeam"></i></div><div class="scanner-foot">'+ic('scan-line','',13)+' 点击二维码画面，模拟扫描成功</div></div>' +
      '<button type="button" class="scan-alt card resetbtn" data-action="device-code"><div class="ico-circle blue">'+ic('qr-code','',20)+'</div><div class="grow"><b class="scan-alt-title">扫不出来？</b><span class="scan-alt-sub">输入药盒底部的 8 位设备码</span></div>'+chevron(19)+'</button>' +
      '<div class="scan-tip">'+ic('shield-check','',14)+' 仅支持绑定安时智能药盒 M1</div>' +
    '</div>'
  );
};

VIEWS.wifi = function(){
  var w = state.wifi; var err = w.error ? '<div class="wifi-error">'+ic('circle-alert','',19,2.1)+'<div><b>'+esc(w.error)+'</b><span>请检查密码、2.4GHz 频段，或让药盒靠近路由器。</span></div></div>' : '';
  return phone(
    statusBar() +
    navI('药盒配网',{right:helpBtn(),fallback:'scan'}) +
    '<div class="content wifi-content">' +
      stepper(2) +
      '<div class="pagehead"><h1 class="h1">连接家里的 Wi-Fi</h1><p class="sub">让药盒保持在线，才能准时提醒、及时同步。</p></div>' +
      '<div class="wifi-banner"><div class="ico-circle">'+ic('wifi','',25,2.1)+'</div><div class="grow"><b>选择家庭无线网络</b><span>药盒仅支持 2.4GHz 网络</span></div></div>' +
      '<div class="card wifi-card">' +
        '<div class="formlabel">家庭网络<span>当前信号强</span></div>' +
        '<button type="button" class="netfield resetbtn netfield-btn" data-action="network-picker"><div class="net-ico">'+ic('wifi-high','',19)+'</div><div class="grow"><b>'+esc(w.network)+'</b><small>已保存 · 客厅信号最佳</small></div>'+ic('chevron-down','',20,2)+'</button>' +
        err +
        '<div class="formlabel">Wi-Fi 密码<span>区分大小写</span></div>' +
        '<div class="passfield"><input id="wifi-password" type="'+(w.show?'text':'password')+'" value="'+esc(w.password)+'" placeholder="请输入 Wi-Fi 密码" autocomplete="off" spellcheck="false" aria-label="Wi-Fi 密码"><button type="button" class="eye resetbtn" data-action="toggle-pass" aria-label="显示或隐藏密码">'+ic(w.show?'eye':'eye-off','',20)+'</button></div>' +
        '<div class="wifi-helper">'+ic('info','',14)+'<span>找不到网络？请确认路由器已开启 <b>2.4GHz</b> 频段，并让药盒靠近路由器。</span></div>' +
      '</div>' +
      '<div class="wifi-tips"><div class="wt-head">'+ic('lightbulb','',14)+' 配网小提示</div><div class="wt-item"><span class="wt-num">1</span><span>让药盒接通电源，并尽量靠近路由器。</span></div><div class="wt-item"><span class="wt-num">2</span><span>路由器需开启 2.4GHz 频段，暂不支持 5GHz。</span></div><div class="wt-item"><span class="wt-num">3</span><span>忘记密码？可以在手机 Wi-Fi 设置中查看。</span></div></div>' +
    '</div>' +
    '<div class="bottomcta wifi-bottom"><button type="button" class="btn" style="width:100%" data-action="wifi-connect">'+ic(w.error?'refresh-cw':'wifi','',21)+' '+(w.error?'重新连接':'连接并检测')+'</button><p class="footnote">演示密码 12345678 · 密码只用于本次配网</p></div>'
  );
};

VIEWS.selfcheck = function(){
  var r = function(t,v){ return '<div class="check-row"><span class="ck-ic">'+ic('check','',15,2.8)+'</span><span class="ck-title">'+t+'</span><span class="ck-val">'+v+'</span></div>'; };
  return phone(
    statusBar() +
    navI('设备自检',{right:'<button type="button" data-action="recheck">重新检测</button>',fallback:'wifi'}) +
    '<div class="content self-content">' +
      stepper(3) +
      '<div class="self-hero"><div class="self-illu"><div class="pillbox">'+pillbox(155)+'</div><span class="selfcheck-orb">'+ic('check','',23,3)+'</span></div><h1>药盒已就绪</h1><p>全部检查通过，可以开始设置用药了。</p></div>' +
      '<div class="card check-card">'+r('Wi-Fi 连接', esc(state.wifi.network)+' · 信号强')+r('提醒音与震动','播放正常')+r('语音播报','清晰可听')+r('7 个药仓','全部闭合')+'</div>' +
      '<div class="device-meta">'+ic('cpu','',12)+' AS-M1-0826 · 固件 v2.4.0 · 电量 78%</div>' +
    '</div>' +
    '<div class="bottomcta self-bottom"><button type="button" class="btn" style="width:100%" data-action="go-permissions">下一步 · 权限与语音</button><button type="button" class="textlink resetbtn" data-action="skip-permissions" style="display:block;width:100%">稍后再设置</button></div>'
  );
};

VIEWS.permissions = function(){
  var pm = state.permissions;
  function row(perm, icon, title, desc, extra){ var on=!!pm[perm]; return '<div class="card perm-row"><div class="ico-circle blue">'+ic(icon,'',21)+'</div><div class="perm-main"><div class="perm-title">'+title+' <span class="onstate">'+(on?'已开启':'未开启')+'</span>'+(extra||'')+'</div><div class="perm-desc">'+desc+'</div></div><button type="button" class="toggle '+(on?'':'off')+'" data-action="toggle-permission" data-perm="'+perm+'" aria-pressed="'+on+'" aria-label="'+title+'"></button></div>'; }
  var tryBtn = '<button type="button" class="perm-try resetbtn" data-action="speak-sample">试听 '+ic('chevron-right','',13,2.2)+'</button>';
  return phone(
    statusBar() +
    navI('权限与语音引导',{right:helpBtn(),fallback:'selfcheck'}) +
    '<div class="content perm-content">' +
      stepper(4) +
      '<div class="pagehead"><h1 class="h1">只差一步</h1><p class="sub">开启这些权限，药盒才能按时提醒、及时呼救。</p></div>' +
      '<div class="perm-list">'+row('notification','bell','通知权限','接收服药提醒、漏服提醒与家人消息')+row('bluetooth','bluetooth','蓝牙权限','靠近药盒时，自动连接与同步')+row('voice','volume-2','语音播报','播报药名、剂量与提醒时间',tryBtn)+'</div>' +
      '<div class="sos-test"><div class="sos-ico">'+ic('siren','',21)+'</div><div><b>测试一键呼救</b><span>确认家人都能及时收到消息</span></div><button type="button" class="btn" data-action="test-sos">测试</button></div>' +
      '<div class="perm-note"><span class="pn-ico">'+ic('shield-check','',16,2.1)+'</span><div class="pn-text"><b>只用于照护，不会用于广告</b><span>以上权限仅用于药盒连接与服药提醒，可随时关闭。</span></div></div>' +
    '</div>' +
    '<div class="bottomcta perm-bottom"><button type="button" class="btn" style="width:100%" data-action="finish-permissions">完成设置</button><p class="footnote">权限可在「我的 → 权限管理」中随时修改</p></div>'
  );
};

Object.assign(ACTIONS, {
  'help': function(){ openHelp(); },
  'legal': function(el){ openLegal(el.dataset.which); },
  'send-code': function(){ state.login.code='123456'; var f=document.getElementById('login-code'); if(f) f.value='123456'; showToast('验证码已发送：123456（演示自动填入）','success'); },
  'login': async function(){ await doLogin(); },
  'login-wechat': async function(){ state.login.phone='138 0000 1234'; state.login.code='123456'; await doLogin(true); },
  'pick-role': function(el){ state.role=el.dataset.role; state.authError=''; refresh(); },
  'scan': async function(el){ if(el.dataset.busy==='1') return; el.dataset.busy='1'; el.classList.add('scanning'); showToast('正在识别药盒二维码…','info',900); await sleep(1150); state.loggedIn=true; state.wifi.error=''; saveState(); showToast('已识别：安时智能药盒 M1','success'); go('wifi'); },
  'device-code': function(){ openSheet(sheetTitle('输入设备码','DEVICE CODE','设备码在药盒底部，共 8 位。演示可用 AS-M1-0826。')+'<input class="sheet-input" id="device-code-input" value="AS-M1-0826" style="margin-top:11px" aria-label="设备码"><div class="sheet-actions"><button type="button" class="btn ghost" data-action="close-sheet">取消</button><button type="button" class="btn" data-action="confirm-device-code">绑定药盒</button></div>'); },
  'confirm-device-code': function(){ var v=(document.getElementById('device-code-input')||{}).value||''; if(v.trim().length<4){ showToast('请输入正确的设备码','error'); return; } state.loggedIn=true; state.wifi.error=''; saveState(); closeSheet(); showToast('设备 AS-M1-0826 已识别','success'); go('wifi'); },
  'network-picker': function(){ var n=state.wifi.network; openSheet(sheetTitle('选择家庭网络','WI-FI / 2.4GHZ ONLY','药盒仅支持 2.4GHz 网络；5GHz 网络不会显示。')+'<button type="button" class="sheet-option" data-action="choose-network" data-net="Li家_2.4G"><span class="so-ico">'+ic('wifi-high','',17)+'</span><span><b>Li家_2.4G</b><span>信号强 · 已保存</span></span>'+(n==='Li家_2.4G'?'<span class="so-check">'+ic('check','',12,2.8)+'</span>':'')+'</button><button type="button" class="sheet-option" data-action="choose-network" data-net="Guest_WiFi"><span class="so-ico">'+ic('wifi','',17)+'</span><span><b>Guest_WiFi</b><span>信号中等 · 访客网络</span></span>'+(n==='Guest_WiFi'?'<span class="so-check">'+ic('check','',12,2.8)+'</span>':'')+'</button><div class="sheet-option disabled"><span class="so-ico">'+ic('wifi-off','',17)+'</span><span><b>Li家_5G</b><span>不支持：药盒仅连接 2.4GHz</span></span></div><div class="sheet-actions"><button type="button" class="btn ghost" data-action="close-sheet">取消</button></div>'); },
  'choose-network': function(el){ state.wifi.network=el.dataset.net; state.wifi.error=''; saveState(); closeSheet(); refresh(); showToast('已选择 '+esc(state.wifi.network),'success'); },
  'toggle-pass': function(){ state.wifi.show=!state.wifi.show; refresh(); },
  'wifi-connect': async function(el){ var pw=state.wifi.password||''; if(!pw){ state.wifi.error='请输入 Wi-Fi 密码'; refresh(); return; } var b=el; b.disabled=true; b.classList.add('is-busy'); b.innerHTML='<span class="spinner"></span>正在连接…'; await sleep(850); if(pw!=='12345678'){ state.wifi.error='连接失败，请检查 Wi-Fi 密码'; saveState(); renderApp(); showToast('连接失败：请检查演示密码 12345678','error'); return; } state.wifi.error=''; state.loggedIn=true; saveState(); go('selfcheck'); showToast('连接成功：'+esc(state.wifi.network),'success'); },
  'recheck': async function(el){ if(el.disabled) return; el.disabled=true; showToast('正在重新检测药盒…','info',900); await sleep(900); el.disabled=false; showToast('检查完成：全部通过','success'); },
  'go-permissions': function(){ go('permissions'); },
  'skip-permissions': function(){ go('compartments'); showToast('已跳过权限引导，可稍后在「我的」中调整','info'); },
  'toggle-permission': function(el){ var p=el.dataset.perm; state.permissions[p]=!state.permissions[p]; saveState(); refresh(); showToast((state.permissions[p]?'已开启：':'已关闭：')+({notification:'通知权限',bluetooth:'蓝牙权限',voice:'语音播报'})[p], state.permissions[p]?'success':'info'); },
  'speak-sample': function(){ showToast('正在试听语音播报…','info',1800); try{ if(window.speechSynthesis){ window.speechSynthesis.cancel(); var u=new SpeechSynthesisUtterance('该吃阿司匹林肠溶片了，每次一片，晚饭后服用。'); u.lang='zh-CN'; u.rate=.86; window.speechSynthesis.speak(u); } }catch(e){} },
  'test-sos': function(){ state.sosTest=true; state.sosTriggered=false; go('sos'); },
  'finish-permissions': function(){ state.loggedIn=true; saveState(); go('compartments'); showToast('权限已保存，继续配置药仓','success'); }
});
async function doLogin(wechat){ var p=(state.login.phone||'').replace(/\D/g,''); if(p.length<11){ state.authError='请输入 11 位手机号'; refresh(); return; } if(!(state.login.code||'').trim()){ state.authError='请输入验证码'; refresh(); return; } state.authError=''; state.loggedIn=true; saveState(); showToast(wechat?'微信登录成功（演示）':'登录成功，欢迎回来','success'); if(state.role==='elder'){ go('home'); } else if(!state.onboarded){ go('scan'); } else { go('patient'); } }
document.addEventListener('input', function(e){ if(e.target.id==='login-phone'){ state.login.phone=e.target.value; state.authError=''; saveState(); } else if(e.target.id==='login-code'){ state.login.code=e.target.value; state.authError=''; saveState(); } else if(e.target.id==='wifi-password'){ state.wifi.password=e.target.value; if(state.wifi.error){ state.wifi.error=''; var eb=document.querySelector('.wifi-error'); if(eb) eb.remove(); var btn=document.querySelector('[data-action="wifi-connect"]'); if(btn && !btn.disabled) btn.innerHTML=ic('wifi','',21)+' 连接并检测'; } saveState(); } });
