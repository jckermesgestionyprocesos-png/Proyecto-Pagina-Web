(() => {
  'use strict';
  const id='G-G799EEVP1N', key='kermes-analytics-choice-v1';
  const production=['www.kermesgestionyprocesos.com.ar','kermesgestionyprocesos.com.ar'].includes(location.hostname);
  let choice=null, loaded=false;
  try{choice=localStorage.getItem(key)}catch(e){}
  const panel=document.getElementById('analytics-choice');
  const settings=document.getElementById('analytics-preferences');
  if(!panel||!settings)return;
  const load=()=>{
    if(!production||loaded)return;
    loaded=true;
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){window.dataLayer.push(arguments)};
    gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('consent','update',{analytics_storage:'granted'});
    gtag('js',new Date());
    gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,send_page_view:true,page_location:location.origin+location.pathname});
    const script=document.createElement('script');
    script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);
    document.head.appendChild(script);
  };
  function setChoice(next){
    choice=next;try{localStorage.setItem(key,next)}catch(e){}
    panel.hidden=true;
    if(next==='yes'){delete window['ga-disable-'+id];load();if(loaded)gtag('consent','update',{analytics_storage:'granted'});}
    else {
       window['ga-disable-'+id]=true;
       if(loaded)gtag('consent','update',{analytics_storage:'denied'});
       for(const cookie of document.cookie.split(';')){
          const name=cookie.split('=')[0].trim();
          if(name==='_ga'||name.startsWith('_ga_')){
             document.cookie=name+'=; Max-Age=0; path=/; SameSite=Lax';
             document.cookie=name+'=; Max-Age=0; path=/; domain=.kermesgestionyprocesos.com.ar; SameSite=Lax';
          }
       }
    }
  }
  panel.querySelector('[data-analytics-accept]').addEventListener('click',()=>setChoice('yes'));
  panel.querySelector('[data-analytics-deny]').addEventListener('click',()=>setChoice('no'));
  settings.addEventListener('click',()=>{panel.hidden=false;panel.querySelector('[data-analytics-deny]').focus()});
  if(choice==='yes')load();else if(choice!=='no')panel.hidden=false;
  document.addEventListener('click',e=>{
     if(choice!=='yes'||!loaded)return;
     const a=e.target.closest('a[href]');if(!a)return;
     let channel='';
     if(a.href.startsWith('https://wa.me/'))channel='whatsapp';
     else if(a.href.startsWith('https://www.facebook.com/kermesgestionyprocesos/'))channel='facebook';
     else if(a.href.startsWith('https://www.instagram.com/kermesgestionyprocesos/'))channel='instagram';
     else if(a.href.startsWith('mailto:'))channel='email';
     if(channel)gtag('event','contact_click',{contact_channel:channel,content_page:location.pathname});
     if(a.hasAttribute('data-meeting-request'))gtag('event','meeting_request_click',{contact_channel:'whatsapp',content_page:location.pathname});
  });
})();
