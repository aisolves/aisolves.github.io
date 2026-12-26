/* AI Solves: optional GA4 measurement, no form values, no advertising. */
(function () {
  'use strict';
  var ID = 'G-V2B1Q4Y3EH', KEY = 'aisolves_analytics_consent_v1', active = false, started = false;
  var words = {
    'zh': ['網站流量分析','我們希望以 Google Analytics 統計網站瀏覽與工具使用情形，改善網站。分析非必要，你可以拒絕，所有工具仍可使用。','同意分析','拒絕','分析偏好','已儲存'],
    'en': ['Website analytics','We use optional Google Analytics to understand page visits and tool use. You can decline without losing access to any tools.','Allow analytics','Decline','Analytics preferences','Saved'],
    'ja': ['ウェブサイト分析','Google Analytics で閲覧やツールの利用状況を把握し、サイトを改善します。拒否してもすべてのツールを利用できます。','分析を許可','拒否','分析設定','保存しました']
  };
  function locale(){var lang=(document.documentElement.lang||'zh').toLowerCase();return lang.indexOf('ja')===0?'ja':lang.indexOf('en')===0?'en':'zh';}
  function read(){try{return localStorage.getItem(KEY);}catch(e){return null;}}
  function save(v){try{localStorage.setItem(KEY,v);}catch(e){}}
  function safeLocation(){
    var u=new URL(location.href); var safe=u.origin+u.pathname, source=u.searchParams.get('utm_source'), medium=u.searchParams.get('utm_medium'), lang=u.searchParams.get('lang'), out=new URLSearchParams();
    if(['zh-Hant','en','ja'].indexOf(lang)>=0)out.set('lang',lang);
    if(['linkedin','instagram','facebook','ig','threads','line','direct','newsletter'].indexOf((source||'').toLowerCase())>=0)out.set('utm_source',source.toLowerCase());
    if(['social','organic_social','referral','email','qr'].indexOf((medium||'').toLowerCase())>=0)out.set('utm_medium',medium.toLowerCase());
    return safe+(out.toString()?'?'+out.toString():'');
  }
  function referrer(){try{return document.referrer?new URL(document.referrer).origin+'/':'';}catch(e){return '';}}
  function start(){
    if(started)return; started=true; active=true; window['ga-disable-'+ID]=false;
    window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments);};
    window.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('js',new Date());
    window.gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false,send_page_view:false,page_location:safeLocation(),page_referrer:referrer()});
    window.gtag('event','page_view',{page_location:safeLocation(),page_referrer:referrer(),page_title:document.title});
    var tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(tag);
  }
  function event(name,params){if(active&&typeof window.gtag==='function')window.gtag('event',name,Object.assign({site_language:locale(),page_location:safeLocation()},params||{}));}
  function removeCookies(){document.cookie.split(';').forEach(function(c){var k=c.split('=')[0].trim();if(/^_ga(?:_|$)/.test(k)){document.cookie=k+'=; Max-Age=0; Path=/; SameSite=Lax';document.cookie=k+'=; Max-Age=0; Path=/; Domain='+location.hostname+'; SameSite=Lax';}});}
  function boot(){
    var style=document.createElement('style');style.textContent='#ais-an-panel{position:fixed;z-index:1000;bottom:16px;left:16px;right:16px;max-width:530px;margin:auto;background:#fff;color:#173743;border:1px solid #bdd6d2;border-radius:14px;padding:16px;box-shadow:0 8px 36px #08293745;font:14px/1.55 system-ui,sans-serif}#ais-an-panel[hidden]{display:none}#ais-an-panel p{margin:8px 0 12px}#ais-an-panel button,#ais-an-settings{font:inherit;cursor:pointer;border:1px solid #23645f;border-radius:8px;padding:8px 12px;margin-right:8px;background:white;color:#19423e}#ais-an-panel button:first-of-type{background:#0c625b;color:white}#ais-an-settings{display:block;margin:10px auto;font-size:12px}#ais-an-panel a{color:#165e70;text-decoration:underline}';document.head.appendChild(style);
    var panel=document.createElement('section');panel.id='ais-an-panel';panel.setAttribute('role','region');var heading=document.createElement('strong'),desc=document.createElement('p'),allow=document.createElement('button'),deny=document.createElement('button'),privacy=document.createElement('a');
    allow.type=deny.type='button';privacy.href='https://policies.google.com/privacy';privacy.target='_blank';privacy.rel='noopener noreferrer';privacy.textContent='Google Privacy';
    panel.append(heading,desc,allow,deny,privacy);document.body.appendChild(panel);
    var settings=document.createElement('button');settings.id='ais-an-settings';settings.type='button';(document.querySelector('footer')||document.body).appendChild(settings);
    function translate(){var w=words[locale()];heading.textContent=w[0];desc.textContent=w[1];allow.textContent=w[2];deny.textContent=w[3];settings.textContent=w[4];panel.setAttribute('aria-label',w[0]);}
    function choose(v){save(v);panel.hidden=true;if(v==='allow'){if(started&&!active){location.reload();return;}start();}else{active=false;window['ga-disable-'+ID]=true;removeCookies();if(started)location.reload();}}
    allow.addEventListener('click',function(){choose('allow');});deny.addEventListener('click',function(){choose('deny');});settings.addEventListener('click',function(){panel.hidden=false;});
    translate();var consent=read();panel.hidden=consent==='allow'||consent==='deny';if(consent==='allow')start();
    document.addEventListener('aisolves:localechange',function(){translate();event('language_change_'+locale());});
    document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var href=a.getAttribute('href')||'', target='';
      if(href.indexOf('AKfycbxu4_jfQNM2kGOTc7Nab0h7OdjHRFAd03UAh6oEhJ8bqnYh4tRLc88KOvqIK0rA0ckO')>=0)target='hsr_fast';
      else if(href.indexOf('miaoli-hsr-zhunan-transfer')>=0)target='miaoli_zhunan';
      else if(href.indexOf('thsr-kuokuang-taipei-transfer')>=0)target='hsr_kuokuang';
      else if(href.indexOf('rail-actual-times-justin')>=0)target='rail_actual_times';
      else if(href.indexOf('youbike-zhaonan-tracker')>=0)target='youbike';
      if(target)event('tool_click_'+target,{tool_id:target});
      else if(href.indexOf('https://www.instagram.com/')===0){var card=a.closest('.portfolio-card');var cards=Array.from(document.querySelectorAll('.portfolio-card'));var placement=card?'portfolio_'+(cards.indexOf(card)+1):'social_link';event('instagram_click_'+placement,{placement:placement});}
    },true);
    document.addEventListener('play',function(e){var v=e.target;if(v.tagName!=='VIDEO')return;var card=v.closest('.portfolio-card');if(card){var cards=Array.from(document.querySelectorAll('.portfolio-card'));var videoId='portfolio_'+(cards.indexOf(card)+1);event('portfolio_play_'+videoId,{video_id:videoId});}},true);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
