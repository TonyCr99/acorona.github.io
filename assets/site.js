/* Language (EN/ES) and theme (light/dark) switches shared by every page.
   Both choices are saved in localStorage, same keys as /cv/ ('lang', 'theme'). */
(function(){
  const root=document.documentElement;
  const setLang=l=>{root.dataset.lang=l;root.lang=l;
    for(const x of['en','es']){const b=document.getElementById('b-'+x);if(b)b.setAttribute('aria-pressed',String(x===l));}
    try{localStorage.setItem('lang',l)}catch(e){}};
  const be=document.getElementById('b-en'),bs=document.getElementById('b-es');
  if(be)be.onclick=()=>setLang('en');
  if(bs)bs.onclick=()=>setLang('es');
  let s=null;try{s=localStorage.getItem('lang')}catch(e){}
  if(s==='es'||s==='en')setLang(s);else setLang((navigator.language||'').startsWith('es')?'es':'en');

  const tb=document.getElementById('b-theme');
  const meta=document.querySelector('meta[name=theme-color]');
  const show=()=>{const d=root.dataset.theme==='dark';
    if(tb)tb.setAttribute('aria-pressed',String(!d));
    if(meta)meta.content=d?'#171619':'#68476D';};
  if(tb)tb.onclick=()=>{const t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;
    try{localStorage.setItem('theme',t)}catch(e){}show();};
  show();
})();
