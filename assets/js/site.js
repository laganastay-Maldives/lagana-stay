/* Lagana Stay Thoddoo: shared site script (header, language, carousels, pop-ups, booking, chat) */
(function(){
  'use strict';
  /* always use the secure address on the real website */
  if(location.protocol==='http:'&&/(^|\.)laganamaldives\.com$/.test(location.hostname)){location.replace('https:'+location.href.slice(5));return;}
  /* ===== EDIT YOUR CONTACT DETAILS HERE ===== */
  var CONTACT={
    whatsapp:'9609118533',          // e.g. 9607771234 (country code, no + or spaces)
    viber:'9609118533',             // e.g. 9607771234
    phone:'+960 911 8533',        // shown on the page
    email:'info@laganamaldives.com', // booking requests are sent here
    instagram:'[HANDLE]',         // e.g. laganamaldives
    facebook:'[PAGE]',            // e.g. laganamaldives
    designer:'rashidmohmednk@gmail.com'   // website designer's email (footer credit link)
  };
  var real=function(v){return String(v).indexOf('[')<0;};
  var LINKS={whatsapp:'https://wa.me/'+CONTACT.whatsapp,viber:'viber://chat?number=%2B'+CONTACT.viber,instagram:'https://instagram.com/'+CONTACT.instagram,facebook:'https://facebook.com/'+CONTACT.facebook,email:'mailto:'+CONTACT.email,designer:real(CONTACT.designer)?'mailto:'+CONTACT.designer+'?subject='+encodeURIComponent('Website enquiry (via Lagana Stay)'):'#',phone:'tel:'+CONTACT.phone.replace(/[^+\d]/g,'')};
  var waText=function(t){return LINKS.whatsapp+'?text='+encodeURIComponent(t);};

  var I18N=window.LS_I18N||{en:{}}, LANGS=window.LS_LANGS||[['en','English']];
  var EN=I18N.en, D={}, LANG='en';
  /* language pages: ru.html, ru-experiences.html ... (made by tools/build.js) */
  var LCODES=LANGS.map(function(l){return l[0];}), known=function(c){return LCODES.indexOf(c)>-1;};
  var baseFile=function(f){var m=/^([a-z]{2})(?:-(experiences|thoddoo))?\.html$/.exec(f);return m&&known(m[1])?(m[2]||'index')+'.html':f;};
  var langFile=function(f,c){f=baseFile(f);return c==='en'||!/^(index|experiences|thoddoo)\.html$/.test(f)?f:f==='index.html'?c+'.html':c+'-'+f;};
  var T=function(k){return D[k]!=null&&D[k]!==''?D[k]:(EN[k]!=null?EN[k]:k);};
  var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
  var $=function(s,r){return (r||document).querySelector(s);}, $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
  var PAGE=document.body.getAttribute('data-page')||'home';
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var fixLink=function(a){var m=/^(\/?)([\w-]+\.html)(#.*)?$/.exec(a.getAttribute('href')||'');if(m){var n=m[1]+langFile(m[2],LANG)+(m[3]||'');if(n!==a.getAttribute('href'))a.setAttribute('href',n);}};

  /* ===== small inline icons ===== */
  var P={
    clock:'<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z"/>',
    sun:'<path d="M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"/>',
    tag:'<path d="M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z"/>',
    arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
    left:'<path d="M15 6l-6 6 6 6"/>', right:'<path d="M9 6l6 6-6 6"/>',
    x:'<path d="M6 6l12 12M18 6L6 18"/>',
    tick:'<path d="M20 6 9 17l-5-5"/>',
    pin:'<path d="M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z"/>',
    wa:'<svg class="app app-wa" width="28" height="28" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="11" fill="#25D366"/><path transform="translate(8.16 8.16) scale(1.320)" fill="#fff" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>',
    play:'<path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/>',
    passport:'<path d="M200,112a8,8,0,0,1-8,8H152a8,8,0,0,1,0-16h40A8,8,0,0,1,200,112Zm-8,24H152a8,8,0,0,0,0,16h40a8,8,0,0,0,0-16Zm40-80V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56ZM216,200V56H40V200H216Zm-80.26-34a8,8,0,1,1-15.5,4c-2.63-10.26-13.06-18-24.25-18s-21.61,7.74-24.25,18a8,8,0,1,1-15.5-4,39.84,39.84,0,0,1,17.19-23.34,32,32,0,1,1,45.12,0A39.76,39.76,0,0,1,135.75,166ZM96,136a16,16,0,1,0-16-16A16,16,0,0,0,96,136Z"/>',
    coins:'<path d="M184,89.57V84c0-25.08-37.83-44-88-44S8,58.92,8,84v40c0,20.89,26.25,37.49,64,42.46V172c0,25.08,37.83,44,88,44s88-18.92,88-44V132C248,111.3,222.58,94.68,184,89.57ZM232,132c0,13.22-30.79,28-72,28-3.73,0-7.43-.13-11.08-.37C170.49,151.77,184,139,184,124V105.74C213.87,110.19,232,122.27,232,132ZM72,150.25V126.46A183.74,183.74,0,0,0,96,128a183.74,183.74,0,0,0,24-1.54v23.79A163,163,0,0,1,96,152,163,163,0,0,1,72,150.25Zm96-40.32V124c0,8.39-12.41,17.4-32,22.87V123.5C148.91,120.37,159.84,115.71,168,109.93ZM96,56c41.21,0,72,14.78,72,28s-30.79,28-72,28S24,97.22,24,84,54.79,56,96,56ZM24,124V109.93c8.16,5.78,19.09,10.44,32,13.57v23.37C36.41,141.4,24,132.39,24,124Zm64,48v-4.17c2.63.1,5.29.17,8,.17,3.88,0,7.67-.13,11.39-.35A121.92,121.92,0,0,0,120,171.41v23.46C100.41,189.4,88,180.39,88,172Zm48,26.25V174.4a179.48,179.48,0,0,0,24,1.6,183.74,183.74,0,0,0,24-1.54v23.79a165.45,165.45,0,0,1-48,0Zm64-3.38V171.5c12.91-3.13,23.84-7.79,32-13.57V172C232,180.39,219.59,189.4,200,194.87Z"/>',
    mobile:'<path d="M176,16H80A24,24,0,0,0,56,40V216a24,24,0,0,0,24,24h96a24,24,0,0,0,24-24V40A24,24,0,0,0,176,16ZM72,64H184V192H72Zm8-32h96a8,8,0,0,1,8,8v8H72V40A8,8,0,0,1,80,32Zm96,192H80a8,8,0,0,1-8-8v-8H184v8A8,8,0,0,1,176,224Z"/>',
    plug:'<path d="M237.66,66.34a8,8,0,0,0-11.32,0L192,100.69,155.31,64l34.35-34.34a8,8,0,1,0-11.32-11.32L144,52.69,117.66,26.34a8,8,0,0,0-11.32,11.32L112.69,44l-53,53a40,40,0,0,0,0,56.57l15.71,15.71L26.34,218.34a8,8,0,0,0,11.32,11.32l49.09-49.09,15.71,15.71a40,40,0,0,0,56.57,0l53-53,6.34,6.35a8,8,0,0,0,11.32-11.32L203.31,112l34.35-34.34A8,8,0,0,0,237.66,66.34ZM147.72,185a24,24,0,0,1-33.95,0L71,142.23a24,24,0,0,1,0-33.95l53-53L200.69,132Z"/>',
    shirt:'<path d="M247.59,61.22,195.83,33A8,8,0,0,0,192,32H160a8,8,0,0,0-8,8,24,24,0,0,1-48,0,8,8,0,0,0-8-8H64a8,8,0,0,0-3.84,1L8.41,61.22A15.76,15.76,0,0,0,1.82,82.48l19.27,36.81A16.37,16.37,0,0,0,35.67,128H56v80a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V128h20.34a16.37,16.37,0,0,0,14.58-8.71l19.27-36.81A15.76,15.76,0,0,0,247.59,61.22ZM35.67,112a.62.62,0,0,1-.41-.13L16.09,75.26,56,53.48V112ZM184,208H72V48h16.8a40,40,0,0,0,78.38,0H184Zm36.75-96.14a.55.55,0,0,1-.41.14H200V53.48l39.92,21.78Z"/>',
    noalc:'<path d="M205.33,103.67,183.56,29.74A8,8,0,0,0,175.89,24H80.11a8,8,0,0,0-7.67,5.74L50.67,103.67a63.46,63.46,0,0,0,17.42,64.67A87.39,87.39,0,0,0,120,191.63V232H88a8,8,0,1,0,0,16h80a8,8,0,1,0,0-16H136V191.63a87.41,87.41,0,0,0,51.91-23.29A63.46,63.46,0,0,0,205.33,103.67ZM86.09,40h83.82L190,108.19c.09.3.17.6.25.9-21.42,7.68-45.54-1.6-58.63-8.23C106.43,88.11,86.43,86.49,71.68,88.93ZM177,156.65a71.69,71.69,0,0,1-98,0,47.55,47.55,0,0,1-13-48.46l.45-1.52c12-4.06,31.07-5.14,57.93,8.47,11.15,5.65,29.16,12.85,48.43,12.85a68.64,68.64,0,0,0,19.05-2.6A47.2,47.2,0,0,1,177,156.65Z"/>',
    cal:'<path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z"/>',
    wallet:'<path d="M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z"/>',
    health:'<path d="M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM216,200H40V72H216V200Zm-56-64a8,8,0,0,1-8,8H136v16a8,8,0,0,1-16,0V144H104a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,160,136Z"/>',
    camera:'<path d="M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H80a8,8,0,0,0,6.66-3.56L100.28,48h55.43l13.63,20.44A8,8,0,0,0,176,72h32a8,8,0,0,1,8,8ZM128,88a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,88Zm0,72a28,28,0,1,1,28-28A28,28,0,0,1,128,160Z"/>',
    bath:'<path d="M240,96H208a8,8,0,0,0-8-8H136a8,8,0,0,0-8,8H64V52A12,12,0,0,1,76,40a12.44,12.44,0,0,1,12.16,9.59,8,8,0,0,0,15.68-3.18A28.32,28.32,0,0,0,76,24,28,28,0,0,0,48,52V96H16a8,8,0,0,0-8,8v40a56.06,56.06,0,0,0,56,56v16a8,8,0,0,0,16,0V200h96v16a8,8,0,0,0,16,0V200a56.06,56.06,0,0,0,56-56V104A8,8,0,0,0,240,96Zm-48,8v32H144V104Zm40,40a40,40,0,0,1-40,40H64a40,40,0,0,1-40-40V112H128v32a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V112h24Z"/>',
    snow:'<path d="M223.77,150.09a8,8,0,0,1-5.86,9.68l-24.64,6,6.46,24.11a8,8,0,0,1-5.66,9.8A8.25,8.25,0,0,1,192,200a8,8,0,0,1-7.72-5.93l-7.72-28.8L136,141.86v46.83l21.66,21.65a8,8,0,0,1-11.32,11.32L128,203.31l-18.34,18.35a8,8,0,0,1-11.32-11.32L120,188.69V141.86L79.45,165.27l-7.72,28.8A8,8,0,0,1,64,200a8.25,8.25,0,0,1-2.08-.27,8,8,0,0,1-5.66-9.8l6.46-24.11-24.64-6a8,8,0,0,1,3.82-15.54l29.45,7.23L112,128,71.36,104.54l-29.45,7.23A7.85,7.85,0,0,1,40,112a8,8,0,0,1-1.91-15.77l24.64-6L56.27,66.07a8,8,0,0,1,15.46-4.14l7.72,28.8L120,114.14V67.31L98.34,45.66a8,8,0,0,1,11.32-11.32L128,52.69l18.34-18.35a8,8,0,0,1,11.32,11.32L136,67.31v46.83l40.55-23.41,7.72-28.8a8,8,0,0,1,15.46,4.14l-6.46,24.11,24.64,6A8,8,0,0,1,216,112a7.85,7.85,0,0,1-1.91-.23l-29.45-7.23L144,128l40.64,23.46,29.45-7.23A8,8,0,0,1,223.77,150.09Z"/>',
    wifi:'<path d="M140,204a12,12,0,1,1-12-12A12,12,0,0,1,140,204ZM237.08,87A172,172,0,0,0,18.92,87,8,8,0,0,0,29.08,99.37a156,156,0,0,1,197.84,0A8,8,0,0,0,237.08,87ZM205,122.77a124,124,0,0,0-153.94,0A8,8,0,0,0,61,135.31a108,108,0,0,1,134.06,0,8,8,0,0,0,11.24-1.3A8,8,0,0,0,205,122.77Zm-32.26,35.76a76.05,76.05,0,0,0-89.42,0,8,8,0,0,0,9.42,12.94,60,60,0,0,1,70.58,0,8,8,0,1,0,9.42-12.94Z"/>',
    cup:'<path d="M80,56V24a8,8,0,0,1,16,0V56a8,8,0,0,1-16,0Zm40,8a8,8,0,0,0,8-8V24a8,8,0,0,0-16,0V56A8,8,0,0,0,120,64Zm32,0a8,8,0,0,0,8-8V24a8,8,0,0,0-16,0V56A8,8,0,0,0,152,64Zm96,56v8a40,40,0,0,1-37.51,39.91,96.59,96.59,0,0,1-27,40.09H208a8,8,0,0,1,0,16H32a8,8,0,0,1,0-16H56.54A96.3,96.3,0,0,1,24,136V88a8,8,0,0,1,8-8H208A40,40,0,0,1,248,120ZM200,96H40v40a80.27,80.27,0,0,0,45.12,72h69.76A80.27,80.27,0,0,0,200,136Zm32,24a24,24,0,0,0-16-22.62V136a95.78,95.78,0,0,1-1.2,15A24,24,0,0,0,232,128Z"/>',
    boat:'<path d="M221.06,110.59,208,106.23V56a16,16,0,0,0-16-16H136V24a8,8,0,0,0-16,0V40H64A16,16,0,0,0,48,56v50.23l-13.06,4.36A16,16,0,0,0,24,125.77V152c0,61.54,97.89,86.72,102.06,87.76a8,8,0,0,0,3.88,0C134.11,238.72,232,213.54,232,152V125.77A16,16,0,0,0,221.06,110.59ZM64,56H192v44.9L130.53,80.41a8,8,0,0,0-5.06,0L64,100.9Zm152,96c0,24.91-23.68,43-43.55,53.83A228.13,228.13,0,0,1,128,223.72,226.85,226.85,0,0,1,83.81,206C47.6,186.35,40,165.79,40,152V125.77L120,99.1V168a8,8,0,0,0,16,0V99.1l80,26.67Z"/>',
    bike:'<path d="M208,112a47.81,47.81,0,0,0-16.93,3.09L165.93,72H192a8,8,0,0,1,8,8,8,8,0,0,0,16,0,24,24,0,0,0-24-24H152a8,8,0,0,0-6.91,12l11.65,20H99.26L82.91,60A8,8,0,0,0,76,56H48a8,8,0,0,0,0,16H71.41L85.12,95.51,69.41,117.06a48.13,48.13,0,1,0,12.92,9.44l11.59-15.9L125.09,164A8,8,0,1,0,138.91,156l-30.32-52h57.48l11.19,19.17A48,48,0,1,0,208,112ZM80,160a32,32,0,1,1-20.21-29.74l-18.25,25a8,8,0,1,0,12.92,9.42l18.25-25A31.88,31.88,0,0,1,80,160Zm128,32a32,32,0,0,1-22.51-54.72L201.09,164A8,8,0,1,0,214.91,156L199.3,129.21A32,32,0,1,1,208,192Z"/>',
    mask:'<path d="M256,136a72.08,72.08,0,0,0-72-72H72A72.08,72.08,0,0,0,0,136a24.06,24.06,0,0,0,17,23c6.06,20.37,37.63,33,55,33a40.07,40.07,0,0,0,39.2-32h33.6A40.07,40.07,0,0,0,184,192c17.33,0,48.9-12.66,55-33A24.06,24.06,0,0,0,256,136ZM45.45,167.74C37,162.76,32,156.88,32,152s4.91-10.61,13.13-15.55l37.21,37.2A23.74,23.74,0,0,1,72,176C64.47,176,53.8,172.68,45.45,167.74Zm48.2-5.4L61,129.7A42.66,42.66,0,0,1,72,128a24,24,0,0,1,24,24A23.74,23.74,0,0,1,93.65,162.34ZM160,152a23.88,23.88,0,0,1,5.46-15.22L201,172.32c-6,2.3-12.15,3.68-17,3.68A24,24,0,0,1,160,152Zm55.63,12.31-35.92-35.92A24.19,24.19,0,0,1,184,128c7.53,0,18.2,3.32,26.55,8.26S224,147.12,224,152C224,155.79,221,160.2,215.63,164.31Zm22.05-22.69C229.34,123.25,200.34,112,184,112a40.07,40.07,0,0,0-39.2,32H111.2A40.07,40.07,0,0,0,72,112c-16.34,0-45.34,11.25-53.68,29.62A8,8,0,0,1,16,136,56.06,56.06,0,0,1,72,80H184a56.06,56.06,0,0,1,56,56A8,8,0,0,1,237.68,141.62Z"/>',
    ruler:'<path d="M235.32,73.37,182.63,20.69a16,16,0,0,0-22.63,0L20.68,160a16,16,0,0,0,0,22.63l52.69,52.68a16,16,0,0,0,22.63,0L235.32,96A16,16,0,0,0,235.32,73.37ZM84.68,224,32,171.31l32-32,26.34,26.35a8,8,0,0,0,11.32-11.32L75.31,128,96,107.31l26.34,26.35a8,8,0,0,0,11.32-11.32L107.31,96,128,75.31l26.34,26.35a8,8,0,0,0,11.32-11.32L139.31,64l32-32L224,84.69Z"/>',
    people:'<path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"/>',
    leaf:'<path d="M223.45,40.07a8,8,0,0,0-7.52-7.52C139.8,28.08,78.82,51,52.82,94a87.09,87.09,0,0,0-12.76,49c.57,15.92,5.21,32,13.79,47.85l-19.51,19.5a8,8,0,0,0,11.32,11.32l19.5-19.51C81,210.73,97.09,215.37,113,215.94q1.67.06,3.33.06A86.93,86.93,0,0,0,162,203.18C205,177.18,227.93,116.21,223.45,40.07ZM153.75,189.5c-22.75,13.78-49.68,14-76.71.77l88.63-88.62a8,8,0,0,0-11.32-11.32L65.73,179c-13.19-27-13-54,.77-76.71,22.09-36.47,74.6-56.44,141.31-54.06C210.2,114.89,190.22,167.41,153.75,189.5Z"/>',
    glasses:'<path d="M200,40a8,8,0,0,0,0,16,16,16,0,0,1,16,16v56H40V72A16,16,0,0,1,56,56a8,8,0,0,0,0-16A32,32,0,0,0,24,72v92a44,44,0,0,0,88,0V144h32v20a44,44,0,0,0,88,0V72A32,32,0,0,0,200,40Zm12.63,137.31L179.31,144H216v20A27.8,27.8,0,0,1,212.63,177.31ZM40,164V147.31l41.31,41.32A28,28,0,0,1,40,164Zm56,0a27.8,27.8,0,0,1-3.37,13.31L59.31,144H96Zm64,0V147.31l41.31,41.32A28,28,0,0,1,160,164Z"/>',
    bottle:'<path d="M174,47.75a254.19,254.19,0,0,0-41.45-38.3,8,8,0,0,0-9.18,0A254.19,254.19,0,0,0,82,47.75C54.51,79.32,40,112.6,40,144a88,88,0,0,0,176,0C216,112.6,201.49,79.32,174,47.75ZM128,216a72.08,72.08,0,0,1-72-72c0-57.23,55.47-105,72-118,16.53,13,72,60.75,72,118A72.08,72.08,0,0,1,128,216Zm55.89-62.66a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68Z"/>',
    pill:'<path d="M216.42,39.6a53.26,53.26,0,0,0-75.32,0L39.6,141.09a53.26,53.26,0,0,0,75.32,75.31h0L216.43,114.91A53.31,53.31,0,0,0,216.42,39.6ZM103.61,205.09h0a37.26,37.26,0,0,1-52.7-52.69L96,107.31,148.7,160ZM205.11,103.6,160,148.69,107.32,96l45.1-45.09a37.26,37.26,0,0,1,52.69,52.69ZM189.68,82.34a8,8,0,0,1,0,11.32l-24,24a8,8,0,1,1-11.31-11.32l24-24A8,8,0,0,1,189.68,82.34Z"/>',
    wave:'<path d="M222.16,177.25a8,8,0,0,1-1,11.25c-17.36,14.39-32.86,19.5-47,19.5-18.58,0-34.82-8.82-49.93-17-25.35-13.76-47.24-25.64-79.07.74a8,8,0,1,1-10.22-12.31c40.17-33.28,70.32-16.92,96.93-2.48,25.35,13.75,47.24,25.63,79.07-.74A8,8,0,0,1,222.16,177.25Zm-11.27-57c-31.83,26.38-53.72,14.5-79.07.74-26.61-14.43-56.76-30.79-96.93,2.49a8,8,0,0,0,10.22,12.31c31.83-26.38,53.72-14.5,79.07-.74,15.11,8.19,31.35,17,49.93,17,14.14,0,29.64-5.11,47-19.5a8,8,0,1,0-10.22-12.31ZM45.11,79.8c31.83-26.37,53.72-14.49,79.07-.74,15.11,8.2,31.35,17,49.93,17,14.14,0,29.64-5.12,47-19.5a8,8,0,1,0-10.22-12.31c-31.83,26.38-53.72,14.5-79.07.74C105.21,50.58,75.06,34.22,34.89,67.5A8,8,0,1,0,45.11,79.8Z"/>',
    foot:'<path d="M228.65,129.11l-60.73-20.24a24,24,0,0,1-14.32-13L130.39,41.6s0-.07,0-.1A16,16,0,0,0,110.25,33L34.53,60.49A16.05,16.05,0,0,0,24,75.53V192a16,16,0,0,0,16,16H240a16,16,0,0,0,16-16V167.06A40,40,0,0,0,228.65,129.11ZM115.72,48l7.11,16.63-21.56,7.85A8,8,0,0,0,104,88a7.91,7.91,0,0,0,2.73-.49l22.4-8.14,4.74,11.07-16.6,6A8,8,0,0,0,120,112a7.91,7.91,0,0,0,2.73-.49l17.6-6.4a40.24,40.24,0,0,0,7.68,10l-14.74,5.36A8,8,0,0,0,136,136a8.14,8.14,0,0,0,2.73-.48l28-10.18,56.87,18.95A24,24,0,0,1,238.93,160H40V75.53ZM40,192h0V176H240v16Z"/>',
    moon:'<path d="M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z"/>',
    home:'<path d="M240,208H224V136l2.34,2.34A8,8,0,0,0,237.66,127L139.31,28.68a16,16,0,0,0-22.62,0L18.34,127a8,8,0,0,0,11.32,11.31L32,136v72H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM48,120l80-80,80,80v88H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48Zm96,88H112V160h32Z"/>',
    bag:'<path d="M216,64H176a48,48,0,0,0-96,0H40A16,16,0,0,0,24,80V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64ZM128,32a32,32,0,0,1,32,32H96A32,32,0,0,1,128,32Zm88,168H40V80H80V96a8,8,0,0,0,16,0V80h64V96a8,8,0,0,0,16,0V80h40Z"/>'
  };
  var ic=function(n,s){s=s||18;if(n==='wa')return P.wa;if(!/^(arrow|left|right|x|tick|play)$/.test(n))return '<svg class="ph-i" width="'+s+'" height="'+s+'" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">'+P[n]+'</svg>';return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(/^(arrow|left|right|x|tick|play)$/.test(n)?2:1.5)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+P[n]+'</svg>';};

  /* ===== contact links ===== */
  var wireLinks=function(root){
    $$('[data-link]',root).forEach(function(a){var k=a.getAttribute('data-link');if(LINKS[k])a.href=LINKS[k];});
    $$('[data-text]',root).forEach(function(el){el.textContent=CONTACT[el.getAttribute('data-text')];});
  };
  wireLinks();
  /* Instagram and Facebook show their icon; it becomes a link once the page name is filled in above */
  var KEYS={whatsapp:1,viber:1,email:1,designer:1};
  [].forEach.call(document.querySelectorAll('[data-link=instagram],[data-link=facebook]'),function(a){if(!real(CONTACT[a.getAttribute('data-link')])){a.removeAttribute('href');a.removeAttribute('target');}});
  /* hide the address until a real one is added (translations keep the [Address] placeholder) */
  [].forEach.call(document.querySelectorAll('[data-i18n=ct_addr]'),function(el){var li=el.closest('li');if(li)li.setAttribute('data-addr','');});
  [].forEach.call(document.querySelectorAll('[data-link]'),function(a){var k=a.getAttribute('data-link');if(KEYS[k]&&!real(CONTACT[k])){var li=a.closest('li');(li&&!li.closest('.social')?li:a).hidden=true;}});

  /* ===== header ===== */
  var hdr=$('.hdr'), mb=$('.menu-btn');
  var setMenu=function(o){hdr.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?T('menu_close'):T('menu_open'));};
  if(mb)mb.addEventListener('click',function(){setMenu(!hdr.classList.contains('open'));});
  $$('.hdr nav a').forEach(function(a){a.addEventListener('click',function(){setMenu(false);});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false);});
  var overHero=document.body.classList.contains('has-hero');
  var onScroll=function(){if(overHero)hdr.classList.toggle('over',window.scrollY<40);};
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  if(PAGE==='home'&&'IntersectionObserver' in window){
    var navLinks={};$$('nav.main a[href^="#"]').forEach(function(a){navLinks[a.getAttribute('href').slice(1)]=a;});
    var so=new IntersectionObserver(function(es){es.forEach(function(e){var l=navLinks[e.target.id];if(l)l.classList.toggle('on',e.isIntersecting);});},{rootMargin:'-45% 0px -50% 0px'});
    Object.keys(navLinks).forEach(function(id){var el=document.getElementById(id);if(el)so.observe(el);});
  }

  /* ===== reveal on scroll ===== */
  var rvo='IntersectionObserver' in window&&!reduce?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rvo.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px'}):null;
  /* safety net: anything already on screen is shown even if the observer missed it */
  var revealVisible=function(){var h=innerHeight;[].forEach.call(document.querySelectorAll('.rv:not(.in)'),function(el){var r=el.getBoundingClientRect();if(r.top<h&&r.bottom>0)el.classList.add('in');});};
  window.addEventListener('scroll',function(){window.requestAnimationFrame(revealVisible);},{passive:true});
  window.addEventListener('load',function(){setTimeout(revealVisible,300);});
  var reveal=function(){$$('.rv:not(.in)').forEach(function(el){if(rvo)rvo.observe(el);else el.classList.add('in');});};

  /* ===== home hero background video: small file on phones, full HD on larger screens ===== */
  /* ===== reliable muted autoplay (phones) ===== */
  var LSwait=[];
  var LSplay=function(v,fail){v.muted=true;try{var p=v.play();if(p&&p.catch)p.catch(function(){if(LSwait.indexOf(v)<0)LSwait.push(v);if(fail)fail();});}catch(e){}};
  var LSkick=function(){var l=LSwait.splice(0);l.forEach(function(v){var r=v.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)LSplay(v);else LSwait.push(v);});};
  ['touchstart','pointerdown','scroll','keydown'].forEach(function(t){window.addEventListener(t,LSkick,{passive:true});});
  document.addEventListener('visibilitychange',function(){if(!document.hidden)[].forEach.call(document.querySelectorAll('video[autoplay]'),function(v){var r=v.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight&&v.paused)LSplay(v);});});
  /* ===== video reels ===== */
  (function(){
    var box=$('.reels'); if(!box)return;
    var vids=$$('video',box), started=false;
    /* each clip downloads only when it comes on screen */
    var load=function(v){var s=v.getAttribute('data-src');if(s){v.removeAttribute('data-src');v.src=s;}};
    var tryPlay=function(v){load(v);LSplay(v,function(){if(!started)box.classList.add('tap');});};
    vids.forEach(function(v){v.muted=true;v.defaultMuted=true;v.playsInline=true;v.setAttribute('muted','');v.addEventListener('playing',function(){box.classList.remove('tap');});});
    $$('.reel-play',box).forEach(function(b){b.addEventListener('click',function(){started=true;box.classList.remove('tap');vids.forEach(function(v){load(v);var p=v.play();if(p&&p.catch)p.catch(function(){});});});});
    if('IntersectionObserver' in window){
      var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;clearTimeout(v._t);if(e.isIntersecting)v._t=setTimeout(function(){tryPlay(v);},vids.indexOf(v)*450);else v.pause();});},{threshold:0.15});
      var watch=function(){vids.forEach(function(v){io.observe(v);});};
      if(document.readyState==='complete')watch();else window.addEventListener('load',watch);
    } else vids.forEach(tryPlay);
  })();


  /* ===== carousels with slider bar ===== */
  var initCarousel=function(c){
    var track=$('.track',c), range=$('.c-range',c), prev=$('.c-prev',c), next=$('.c-next',c);
    if(!track)return;
    var max=function(){return Math.max(0,track.scrollWidth-track.clientWidth);};
    var rtl=function(){return getComputedStyle(track).direction==='rtl';};
    var pos=function(){return Math.abs(track.scrollLeft);};
    var update=function(){var m=max(),p=m?pos()/m*100:0;if(range){range.value=p;range.style.setProperty('--p',p+'%');}
      if(prev)prev.disabled=pos()<4; if(next)next.disabled=pos()>m-4;
      var ctl=$('.c-ctrl',c); if(ctl)ctl.style.visibility=m<4?'hidden':'visible';};
    var step=function(d){var card=track.firstElementChild;var w=card?card.getBoundingClientRect().width+parseFloat(getComputedStyle(track).columnGap||0):track.clientWidth;track.scrollBy({left:(rtl()?-d:d)*w,behavior:reduce?'auto':'smooth'});};
    if(!c.__init){
      c.__init=true;
      track.addEventListener('scroll',function(){window.requestAnimationFrame(update);},{passive:true});
      window.addEventListener('resize',update);
      if(prev)prev.addEventListener('click',function(){step(-1);});
      if(next)next.addEventListener('click',function(){step(1);});
      if(range)range.addEventListener('input',function(){var v=max()*range.value/100;track.style.scrollBehavior='auto';track.scrollLeft=rtl()?-v:v;track.style.scrollBehavior='';range.style.setProperty('--p',range.value+'%');});
      track.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();step(rtl()?-1:1);}if(e.key==='ArrowLeft'){e.preventDefault();step(rtl()?1:-1);}});
    }
    update();
  };
  var ctrlHTML=function(label){return '<div class="c-ctrl"><input class="c-range" type="range" min="0" max="100" step="0.1" value="0" aria-label="'+esc(T('slide_label'))+': '+esc(label)+'"><div class="c-btns"><button class="c-btn c-prev" type="button" aria-label="'+esc(T('prev'))+'">'+ic('left',20)+'</button><button class="c-btn c-next" type="button" aria-label="'+esc(T('next'))+'">'+ic('right',20)+'</button></div></div>';};

  /* ===== pop-up details (modal) ===== */
  var modal=document.createElement('dialog');modal.className='modal';modal.setAttribute('aria-labelledby','mTitle');document.body.appendChild(modal);
  var lastFocus=null;
  var closeModal=function(){if(modal.open){modal.close();}};
  modal.addEventListener('click',function(e){if(e.target===modal)closeModal();});
  modal.addEventListener('close',function(){var v=$('video',modal);if(v)v.pause();document.documentElement.style.overflow='';if(lastFocus)lastFocus.focus();});
  var openModal=function(it,kind){
    lastFocus=document.activeElement;
    var media=it.video?'<video src="'+it.video+'" poster="'+it.img+'" muted loop playsinline autoplay></video>':'<img src="'+it.img+'" alt="'+esc(it.alt||it.title)+'">';
    var facts='';
    if(kind==='xp'){facts='<div class="m-facts"><div>'+ic('clock',20)+'<small>'+T('lbl_dur')+'</small><b>'+esc(it.dur)+'</b></div><div>'+ic('sun',20)+'<small>'+T('lbl_best')+'</small><b>'+esc(it.best)+'</b></div></div>';}
    var list=(it.incl&&it.incl.length)?'<ul class="m-list">'+it.incl.map(function(x){return '<li>'+ic('tick',16)+'<span>'+esc(x)+'</span></li>';}).join('')+'</ul>':'';
    var tip=it.tip?'<p class="m-note"><b>'+T('lbl_tip')+'</b> '+esc(it.tip)+'</p>':'';
    var note=kind==='xp'?'<p class="m-note">'+T('price_note')+(it.note?' '+esc(it.note):'')+'</p>':'';
    var msg=(kind==='xp'?'Hello Lagana Stay! I would like to ask about: ':'Hello Lagana Stay! A question about ')+(it.waTitle||it.title);
    var cta='<div class="m-cta"><a class="btn btn-rust" href="'+waText(msg)+'" target="_blank" rel="noopener noreferrer">'+ic('wa',18)+T(kind==='xp'?'btn_arrange':'btn_ask')+'</a><a class="btn btn-line" href="'+(PAGE==='home'?'#contact':'index.html#contact')+'" data-close>'+T('btn_stay')+'</a></div>';
    modal.innerHTML='<button class="m-x" type="button" aria-label="'+esc(T('close'))+'">'+ic('x',20)+'</button><div class="m-grid'+(it.video||PR(it.img)<1?'':' wide')+'" style="--a:'+(it.video?.5625:PR(it.img))+'"><div class="m-ph">'+media+'</div><div class="m-body"><span class="m-tag">'+esc(it.catName||T('attr_eyebrow'))+'</span><h2 id="mTitle">'+esc(it.title)+'</h2><p>'+esc(it.desc)+'</p>'+facts+list+tip+cta+note+'</div></div>';
    $('.m-x',modal).addEventListener('click',closeModal);
    $$('[data-close]',modal).forEach(function(a){a.addEventListener('click',closeModal);});
    document.documentElement.style.overflow='hidden';
    modal.setAttribute('tabindex','-1');modal.showModal();modal.focus({preventScroll:true});
  };

  /* ===== lightbox ===== */
  var lb=document.createElement('dialog');lb.className='lb';lb.setAttribute('aria-label','Photo viewer');document.body.appendChild(lb);
  var LBI=[],lbi=0;
  lb.innerHTML='<div class="lb-in"><img alt=""><div class="lb-cap"></div><button class="lb-nav lb-prev" type="button" aria-label="Previous photo">'+ic('left',24)+'</button><button class="lb-nav lb-next" type="button" aria-label="Next photo">'+ic('right',24)+'</button><button class="m-x" type="button" aria-label="Close">'+ic('x',20)+'</button></div>';
  var lbShow=function(i){lbi=(i+LBI.length)%LBI.length;var x=LBI[lbi];$('img',lb).src=x.src;$('img',lb).alt=x.alt;$('.lb-cap',lb).innerHTML='<small>'+(lbi+1)+' / '+LBI.length+'</small>';};
  $('.lb-prev',lb).addEventListener('click',function(){lbShow(lbi-1);});
  $('.lb-next',lb).addEventListener('click',function(){lbShow(lbi+1);});
  $('.m-x',lb).addEventListener('click',function(){lb.close();});
  lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('lb-in'))lb.close();});
  lb.addEventListener('keydown',function(e){if(e.key==='ArrowRight')lbShow(lbi+1);if(e.key==='ArrowLeft')lbShow(lbi-1);});
  lb.addEventListener('close',function(){document.documentElement.style.overflow='';});
  var openLB=function(items,i){LBI=items;lbShow(i);document.documentElement.style.overflow='hidden';lb.showModal();};

  /* ===== content: experiences (no prices on the website: guests ask us) ===== */
  var CATS={sea:'cat_sea',island:'cat_island',sunset:'cat_sunset'};
  var XP=[
    {id:'turtles',cat:'sea',img:'img/exp/turtle.jpg',sm:'img/sm/turtle.jpg',title:'Turtle & reef snorkelling',short:'Swim with turtles and colourful reef fish just off Thoddoo’s shore.',desc:'Thoddoo’s reef sits close to the beach, so you can be among coral and tropical fish within minutes. A local guide takes you to the spots where turtles feed, and many trips include an underwater video of your swim.',dur:'1⁠–⁠2 hours',best:'All year',incl:['Local snorkel guide','Underwater video on most trips']},
    {id:'mantas',cat:'sea',img:'img/exp/manta.jpg',sm:'img/sm/manta.jpg',title:'Manta ray snorkelling',short:'Float above graceful manta rays at a cleaning station near Thoddoo.',desc:'Manta rays visit cleaning stations around North Ari Atoll, a short boat ride from Thoddoo, where small fish clean them. You snorkel at the surface while they glide below. Sightings are never guaranteed, but local crews know where to look and often try more than one spot.',dur:'About 2 hours',best:'Most reliable Nov – Apr',incl:['Boat, crew and snorkel gear','Life jackets for every guest','Drinking water on board']},
    {id:'sharks',cat:'sea',img:'img/exp/nurse-shark.jpg',sm:'img/sm/nurse-shark.jpg',title:'Nurse sharks & sandbank',short:'Our guests’ favourite half-day trip: gentle sharks, mantas and a white sandbank.',desc:'A half-day boat trip that combines snorkelling with gentle nurse sharks, a search for manta rays and free time on a white sandbank in the middle of the lagoon. Perfect for photos and suitable for confident swimmers of all ages.',dur:'About 4 hours',best:'All year',incl:['Three stops in one trip','Boat, crew and snorkel gear','Drone and underwater video on request']},
    {id:'whaleshark',cat:'sea',img:'img/exp/whale-shark.jpg',sm:'img/sm/whale-shark.jpg',title:'Whale shark safari',short:'Search for the world’s largest fish in South Ari Atoll.',desc:'South Ari Atoll is one of the few places on Earth where whale sharks are seen all year round. This full-day trip heads south by speedboat to search for them, with snorkel stops along the way. A long day, and an unforgettable one.',dur:'Full day',best:'All year',incl:['Speedboat and experienced crew','Snorkel stops on the way','Lunch can be arranged'],note:'This trip runs with a minimum group size.'},
    {id:'dolphins',cat:'sunset',img:'img/exp/dolphins.jpg',sm:'img/sm/dolphins.jpg',title:'Sunset dolphin cruise',short:'Watch spinner dolphins leap beside the boat as the sky turns gold.',desc:'Leave the harbour in the late afternoon and cruise towards Rasdhoo, where pods of spinner dolphins are often seen racing and leaping beside the boat. Stay out for the sunset on the way home.',dur:'2⁠–⁠3 hours',best:'All year, late afternoon',incl:['Departs around 16:30','Soft drinks and fruit on board','Sunset on the open sea']},
    {id:'diving',cat:'sea',img:'img/exp/scuba.jpg',sm:'img/sm/scuba.jpg',title:'Scuba diving',short:'Dive the channels and coral gardens of Ari Atoll, one of the world’s great dive regions.',desc:'Ari Atoll is famous for its channels, overhangs and thilas full of life. Thoddoo’s local dive centre offers fun dives for certified divers, and try-dives and courses for beginners. We will introduce you and help plan your dives.',dur:'Half day (1⁠–⁠2 dives)',best:'All year',incl:['Fun dives for certified divers','Try-dives and courses for beginners','Equipment rental available']},
    {id:'sandbank',cat:'sea',img:'img/exp/sandbank.jpg',sm:'img/sm/sandbank.jpg',title:'Sandbank escape',short:'A strip of pure white sand surrounded by turquoise water.',desc:'Spend a few hours on a sandbank in the middle of the atoll: swim, snorkel, take photos and enjoy the Maldives at its most beautiful. A picnic can be added.',dur:'Half day',best:'Calm days, Nov – Apr',incl:['Boat transfer and crew','Fish feeding on many trips']},
    {id:'fishing',cat:'sunset',img:'img/exp/fishing.jpg',sm:'img/sm/fishing.jpg',title:'Sunset & night fishing',short:'Try traditional Maldivian hand-line fishing with local fishermen.',desc:'Head out as the sun goes down and learn the traditional Maldivian way of fishing with a hand line. Your catch can be grilled for dinner back on the island. Big-game fishing trips can also be arranged.',dur:'About 2 hours',best:'All year',incl:['Boat, lines and bait','Local fishermen as guides','Barbecue of your catch on request']},
    {id:'hopping',cat:'island',img:'img/exp/island-hopping.jpg',sm:'img/sm/island-hopping.jpg',title:'Island hopping',short:'Visit Rasdhoo, Ukulhas or Mathiveri, neighbouring islands each with their own character.',desc:'A short boat ride takes you to the neighbouring islands of Alif Alif Atoll, each with its own cafés, beaches and village life. Resort day visits, with lunch and drinks, can also be arranged.',dur:'About 3 hours',best:'All year',incl:['Return boat transfer','Free time on the island','Resort day visits on request']},
    {id:'cycling',cat:'island',img:'img/palm-avenue.jpg',sm:'img/sm/palm-avenue.jpg',title:'Cycle the island',short:'Ride sandy, palm-lined lanes past farms and down to the beaches.',desc:'Thoddoo is small and flat, perfect for exploring by bicycle. Ride along palm-lined sandy lanes, past fruit farms and down to the beaches at your own pace.',dur:'As long as you like',best:'Morning or late afternoon',incl:['Simple island map from us','Stop for fresh coconut on the way']},
    {id:'farms',cat:'island',img:'img/farmer.jpg',sm:'img/sm/farmer.jpg',title:'Fruit farm visit',short:'See where the Maldives’ watermelons, papayas and bananas grow.',desc:'Thoddoo is the Maldives’ farming island and its biggest watermelon grower. Visit a family farm, learn how fruit grows in the island’s sandy soil and taste it fresh. Please always ask the farmer before picking anything.',dur:'1⁠–⁠2 hours',best:'Morning',incl:['Introduction to a local farmer','Seasonal fruit tasting','Great photos among the papaya trees']},
    {id:'kayak',cat:'island',img:'img/kayak.jpg',sm:'img/sm/kayak.jpg',title:'Lagoon kayaking',short:'Paddle the calm turquoise lagoon at your own pace.',desc:'The lagoon around Thoddoo is shallow, calm and incredibly clear. Paddle out in the early morning or just before sunset, when the light is softest.',dur:'1 hour or more',best:'Calm mornings',incl:['Single or double kayaks','Life jackets','Ideal for beginners']},
    {id:'village',cat:'island',img:'img/street.jpg',sm:'img/sm/street.jpg',title:'Village & culture walk',short:'Sandy streets, bougainvillea, mosques and a cup of island tea.',desc:'Walk through quiet sandy streets lined with bougainvillea, see the mosques and the harbour, and stop for tea and hedhikaa (Maldivian snacks) at a local café. Our family will gladly share stories about island life.',dur:'1⁠–⁠2 hours',best:'Late afternoon',incl:['Local tips from our family','Cafés with Maldivian snacks','Please dress modestly in the village']},
    {id:'dinner',cat:'sunset',img:'img/exp/dinner-couple.jpg',sm:'img/sm/dinner-couple.jpg',title:'Romantic beach dinner',short:'A candle-lit table on the sand, just for two.',desc:'A private table on the beach, lit by candles, with a freshly cooked dinner served as the stars come out. Perfect for honeymoons, anniversaries and proposals.',dur:'About 1⁠–⁠1.5 hours',best:'Evenings, all year',incl:['Private set-up with candles and flowers','Freshly cooked dinner','Floating lagoon dinners on request']},
    {id:'sunset',cat:'sunset',img:'img/sunset.jpg',sm:'img/sm/sunset.jpg',title:'Sunset on Sunset Beach',short:'End every day with the sun dropping into the Indian Ocean.',desc:'Thoddoo’s west-facing tourist beach is the place to be at the end of the day. Swim in the warm lagoon, then watch the sky turn orange and pink over the ocean.',dur:'Every evening',best:'Around 17:30 – 18:30',incl:['Swimwear welcome on this beach','Calm, warm water','A short walk or bike ride from us']}
  ];
  /* ===== content: Thoddoo attractions ===== */
  var ATTR=[
    {id:'sunset-beach',img:'img/sunset.jpg',sm:'img/sm/sunset.jpg',title:'Sunset Beach',short:'The larger bikini beach on the west coast, with the island’s best sunsets.',desc:'Thoddoo’s larger tourist beach, on the west coast, has soft white sand, calm turquoise water and the best sunsets on the island. Swimwear is welcome here.',tip:'Arrive around 17:30 to find a good spot for the sunset.'},
    {id:'sunrise-beach',img:'video/thoddoo-aerial.jpg',sm:'img/sm/thoddoo-aerial.jpg',title:'Sunrise Beach',short:'A quieter bikini beach in the north-east, close to the village.',desc:'A calmer tourist beach in the north-east of the island, close to the village. The water is shallow and clear, and the reef is close to shore, so it is great for an easy morning swim and snorkel.',tip:'Best in the soft morning light.'},
    {id:'house-reef',img:'video/house-reef.jpg',sm:'img/sm/house-reef.jpg',video:'video/house-reef.mp4',title:'The house reef',short:'Coral, schools of snapper and turtles, a short swim from the beach.',desc:'Thoddoo’s reef starts just off the beach. Snorkel among coral and schools of yellow snapper, and look out for turtles, rays and small reef sharks.',tip:'Ask us about currents and the best entry points before you swim out.'},
    {id:'farms',img:'img/papaya.jpg',sm:'img/sm/papaya.jpg',title:'Fruit farms',short:'Watermelons, papayas, bananas and more grow across a third of the island.',desc:'About a third of Thoddoo is farmland. Watermelons, papayas, bananas, passion fruit, chillies and betel leaf grow here, and Thoddoo is the country’s largest watermelon producer, most of it shipped to Malé.',tip:'Farmers are friendly. Always ask before taking photos or picking fruit.'},
    {id:'palm-avenue',img:'img/palm-avenue.jpg',sm:'img/sm/palm-avenue.jpg',title:'Palm avenue',short:'A sandy lane under leaning coconut palms.',desc:'One of the most photographed places on the island: a quiet sandy lane lined with tall, leaning coconut palms. Beautiful by bicycle in the late afternoon.',tip:'Go in the golden hour for the best photos.'},
    {id:'banyan',img:'img/banyan.jpg',sm:'img/sm/banyan.jpg',title:'Banyan tunnel',short:'A shady path beneath hanging banyan roots.',desc:'A cool, shady path beneath the hanging roots of old banyan trees, a peaceful escape from the midday sun and a favourite with photographers.',tip:'A nice stop on a bike ride around the island.'},
    {id:'harbour',img:'img/harbour.jpg',sm:'img/sm/harbour.jpg',title:'Thoddoo harbour',short:'Your arrival point, glowing with lights at night.',desc:'Where every journey to Thoddoo begins. Busy with fishing and transfer boats in the morning, and beautiful at night when the harbour lights reflect on the water.',tip:'Lovely for an evening walk after dinner.'},
    {id:'flowers',img:'img/frangipani.jpg',sm:'img/sm/frangipani.jpg',title:'Flower-filled lanes',short:'Frangipani, bougainvillea and hibiscus all year round.',desc:'The village streets are lined with frangipani, bougainvillea and hibiscus that bloom all year, filling the air with scent in the evening.',tip:'The quiet back streets are the prettiest.'},
    {id:'mosque',img:'img/mosque.jpg',sm:'img/sm/mosque.jpg',title:'Mosques & village life',short:'The heart of the island community.',desc:'Thoddoo’s mosques are at the heart of daily life on the island. Visitors are welcome to admire them from outside. Please dress modestly in the village, covering shoulders and knees.',tip:'On Fridays, shops close around midday for prayers.'},
    {id:'dusk',img:'img/golden-clouds.jpg',sm:'img/sm/golden-clouds.jpg',title:'Golden evenings & fruit bats',short:'Hundreds of fruit bats fly across a golden sky at dusk.',desc:'As the sun goes down, the sky over the harbour glows gold, and hundreds of fruit bats fly between the island’s trees, a sight guests always remember.',tip:'Look up from the harbour or the beach around sunset.'}
  ];

  /* translated experience text, falling back to English */
  var loc=function(x,key){var t=D[key||'xp']&&D[key||'xp'][x.id];if(!t)return x;var o={};for(var k in x)o[k]=x[k];for(var j in t)o[j]=t[j];return o;};
  /* photo shapes (width / height), so each photo gets a frame that fits it */
  var SHAPE={'dinner-couple':.75,sunset:2.195,papaya:2.195,farmer:2.195,harbour:1.871,dolphins:1.333,fishing:.666,'palm-avenue':.622,'golden-clouds':.622,banyan:.632,frangipani:.632,mosque:.632,kayak:.632,street:.632,'house-reef':.558,'thoddoo-aerial':.558};
  var PR=function(src){return SHAPE[String(src).split('/').pop().replace(/\.\w+$/,'')]||1.5;};
  var xpCard=function(x0,i){var x=loc(x0);
    return '<button class="card" type="button" data-xp="'+i+'"><div class="ph"><img loading="lazy" src="'+x.sm+'" alt="'+esc(x.title)+'" width="720" height="540"><span class="tagc">'+esc(T(CATS[x.cat]))+'</span></div><div class="in"><h3>'+esc(x.title)+'</h3><p>'+esc(x.short)+'</p><div class="meta"><span>'+ic('clock',15)+esc(x.dur)+'</span></div><span class="more">'+T('btn_details')+ic('arrow',15)+'</span></div></button>';
  };
  /* one design for every screen; on phones the video clips sit right under the booking form */
  var phoneMq=window.matchMedia('(max-width:760.98px)'),isPhone=function(){return false;};
  var placeReels=function(){var r=$('.reels'),h=$('.hero-in'),b=document.getElementById('thoddoo');if(!r||!h||!b)return;if(phoneMq.matches){var k=$('.bookbar-wrap');k.parentNode.insertBefore(r,k.nextSibling);}else $$('.wrap',b).pop().appendChild(r);};
  placeReels();
  var attrCard=function(a0,i){var a=loc(a0,'attr'),w=PR(a.img)>1,ph=isPhone(); /* photo only; the name is read out for screen readers and shown after a tap */
    return '<button class="'+(ph?'card over':'place'+(w?' wide':''))+' only" type="button" style="--a:'+PR(a.img)+'" data-attr="'+i+'" aria-label="'+esc(a.title)+'"><div class="ph"><img loading="lazy" src="'+(w||ph?a.img:a.sm)+'" alt="'+esc(a.title)+'"></div></button>';
  };
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-xp],[data-attr]');if(!b)return;
    if(b.hasAttribute('data-xp')){var x=loc(XP[+b.getAttribute('data-xp')]);x.waTitle=XP[+b.getAttribute('data-xp')].title;x.catName=T(CATS[x.cat]);openModal(x,'xp');}
    else{var a0=ATTR[+b.getAttribute('data-attr')],at=loc(a0,'attr');at.waTitle=a0.title;openModal(at,'attr');}
  });
  var set=function(id,html){var el=document.getElementById(id);if(el)el.innerHTML=html;return el;};
  var carousel=function(id,items,cardFn,label){
    var el=document.getElementById(id);if(!el)return;
    el.innerHTML='<div class="track" tabindex="0" role="region" aria-label="'+esc(label)+'">'+items.map(function(p){return cardFn(p[0],p[1]);}).join('')+'</div>'+ctrlHTML(label);
    el.__init=false;initCarousel(el);
  };

  /* ===== render translatable lists ===== */
  var tick='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+P.tick+'</svg>';
  var GAL=[['palm-avenue','Palm avenue (Vaau Magu)','Sandy path under leaning coconut palms'],['sunset','Island sunset','Red sun setting over the ocean'],['kayak','Lagoon kayaking','Two people kayaking on turquoise water'],['papaya','Papaya farms','Rows of papaya trees heavy with fruit'],['heron','Grey heron','Grey heron on the sea wall'],['frangipani','Frangipani blooms','Pink and white frangipani flowers'],['banyan','Banyan tunnel','Path through hanging banyan roots'],['harbour','Harbour at night','Thoddoo harbour lit up at night'],['screwpine','Screwpine fruit','Ripe red and green screwpine fruit'],['street','Bougainvillea lane','Quiet island street with bougainvillea'],['golden-clouds','Golden evening','Golden clouds over the harbour'],['farmer','Watermelon harvest','Local farmer carrying a watermelon'],['mosque','Mosque at dusk','Mosque minaret against a golden sky'],['coconuts','King coconuts','Bunch of orange king coconuts on a palm'],['night-street','Evening lane','Quiet village lane in the evening'],['banana-flower','Banana groves','Banana flower and young bananas'],
    /* client photos shown without any words: the last text is only for search engines and screen readers */
    ['pink-blossom','','Bright pink blossoms on Thoddoo'],
    ['heron-moon','','Heron in a treetop under the moon'],
    ['harbour-walk','','Birds flying over the harbour path'],
    ['sunset-boat','','Small boat at golden sunset'],
    ['harbour-rocks','','Clear harbour water at night'],
    ['palm-road','','Shady road lined with coconut palms'],
    ['beach-clouds','','Beach under rows of white clouds'],
    ['beach-branches','','Bare tree on a quiet white beach'],
    ['driftwood','','Driftwood on the beach at sunset'],
    ['sunset-branches','','Branches over the shore at sunset'],
    ['palm-swing','','Swing on a palm by the turquoise sea'],
    ['beach-palm','','Young palm on the beach'],
    ['flame-tree','','Red flame tree over a village street'],
    ['passion-flower','','Passion fruit flowers'],
    ['banana-farm','','Banana farm on Thoddoo'],
    ['banana-blossom','','Banana blossom seen from below'],
    ['garden-lizard','','Colourful garden lizard in the grass'],['screwpine-cluster','','Screwpine fruit hanging from the tree']];
  var render=function(){
    var AI=['snow','wifi','cup','boat'];set('amen',(D.amen||['Air-conditioned rooms','Free Wi-Fi','Daily breakfast','Airport transfer help']).map(function(a,i){return '<span><i class="ai">'+ic(AI[i]||'tick',24)+'</i>'+esc(a)+'</span>';}).join(''));
    var gal=GAL.map(function(x,i){var t=(D.gal&&D.gal[i])||[x[1],x[2]];return {src:'img/'+x[0]+'.jpg',sm:'img/sm/'+x[0]+'.jpg',cap:t[0],alt:t[1]};});
    /* gallery rows: [photo, width / height]; each row fills the page width without cutting the photos */
    /* third number: place in the phone gallery, so every phone row is full too */
    /* gallery rule: only photos that are not used anywhere else on the website */
    var GR=[[[26,.632,1],[24,.632,2],[29,2.195,0],[17,.632,3]],[[22,.632,11],[28,.632,12],[33,2.195,10],[20,.632,13]],[[30,2.195,20],[27,.632,21],[4,.632,22],[32,.632,23]],[[18,.632,41],[16,.632,42],[25,.632,43],[21,.632,51],[15,.632,52],[13,.632,53]],[[23,.632,31],[31,2.195,30],[8,.632,32],[14,.632,33]]];
    var gg=set('gallery-grid',isPhone()?gal.map(function(g,i){return i===1||i===11?'':'<button type="button" data-g="'+i+'" aria-label="'+esc(g.cap||g.alt)+'"><img loading="lazy" src="'+g.sm+'" alt="'+esc(g.alt)+'">'+(g.cap?'<span>'+esc(g.cap)+'</span>':'')+'</button>';}).join(''):GR.map(function(row){return '<div class="jrow">'+row.map(function(o){var g=gal[o[0]];return '<button type="button"'+(o[1]>1?' class="wide"':o[2]>90?' class="pair"':'')+' style="--a:'+o[1]+';--o:'+o[2]+'" data-g="'+o[0]+'" aria-label="'+esc(g.cap||g.alt)+'"><img loading="lazy" src="'+(o[1]>1?g.src:g.sm)+'" alt="'+esc(g.alt)+'">'+(g.cap?'<span>'+esc(g.cap)+'</span>':'')+'</button>';}).join('')+'</div>';}).join(''));
    if(gg)gg.onclick=function(e){var b=e.target.closest('[data-g]');if(!b)return;var k=$$('[data-g]',gg).map(function(q){return +q.getAttribute('data-g');});openLB(k.map(function(j){return gal[j];}),k.indexOf(+b.getAttribute('data-g')));};
    var facts=[['Location','Alif Alif Atoll','About 67 km north-west of Malé'],['Size','About 1.6 × 1.2 km','Easy to explore by bicycle'],['People','Around 1,900','Residents at the 2022 census'],['Known for','Watermelons','The country’s largest watermelon grower'],['From the airport','About 1 hr 15 min','By speedboat from Velana Airport'],['Best season','November – April','Dry season, sunny and calm · 27⁠–⁠30 °C all year']];
    var FI=['pin','ruler','people','leaf','boat','sun'];set('facts',(D.facts||facts).map(function(f,i){return '<div class="fact"><span class="fi">'+ic(FI[i]||'pin',28)+'</span><small>'+esc(f[0])+'</small><b>'+esc(f[1])+'</b><span>'+esc(f[2])+'</span></div>';}).join(''));
    var hl=[['Fruit farms','Papaya, banana, watermelon, passion fruit and more, grown in the island’s fertile soil. On a farm visit you can pick fruit straight from the tree; always ask the farmer first.'],['Bikini beaches & sunsets','Sunrise Beach in the north-east is quieter. Sunset Beach on the west coast is larger, and its sunsets are a nightly highlight.'],['Beaches & marine life','Powdery white sand, warm turquoise water and beaches that are usually uncrowded. The reef sits just below the surface, with colourful coral, tropical fish, turtles, reef sharks and manta rays (mantas mostly November to March).'],['Evening fruit bats','At dusk, hundreds of fruit bats fly between the island’s trees, a memorable sight.'],['Centuries of history','Once an important trading hub valued for its farm produce. Before Islam reached the Maldives the island had Buddhist influences, and archaeological finds, including remains of Buddhist structures, suggest it played a key role in the country’s pre-Islamic era.'],['Everyday island life','Walk the village, see traditional fishing life and taste home-cooked Maldivian food.']];
    var HI=['leaf','sun','wave','moon',null,'home'];set('highlights',(D.hl||hl).map(function(h,i){if(i===4)return '';return '<div class="hl-item"><span class="hi">'+ic(HI[i]||'pin',30)+'</span><div><b>'+esc(h[0])+'</b><span>'+esc(h[1])+'</span></div></div>';}).join(''));
    var tips=[['Dress code.','Swimwear is for the bikini beaches only. Away from the tourist beach, dress modestly and cover shoulders and knees.'],['Alcohol.','Not allowed on local islands, including Thoddoo. It is available on excursion boats or at resorts.'],['Fridays.','Shops and services close around midday for prayers.'],['Money.','There is an ATM. Carry some cash: US dollars and Maldivian rufiyaa are both used.'],['Health.','A health centre and pharmacy handle minor needs. Travel insurance is recommended.'],['Be respectful.','Ask before taking close-up photos of local people.']];
    var TI=['shirt','noalc','cal','wallet','health','camera'];set('tips',(D.tips||tips).map(function(t,i){return '<li><span class="ti">'+ic(TI[i]||'tick',24)+'</span><span><strong>'+esc(String(t[0]).replace(/[.:]$/,''))+'</strong> '+esc(t[1])+'</span></li>';}).join(''));
    var pr=[['Visa','Free 30-day visa on arrival for most visitors. You need a passport valid 6+ months, a confirmed booking and the online traveller declaration (IMUGA).'],['Currency','Maldivian rufiyaa (MVR). US dollars are widely accepted and many places take cards.'],['Phone & internet','Buy a local SIM at the airport. Guesthouses, including Lagana Stay, offer free Wi-Fi.'],['Power','Type G plugs (UK style). Bring an adapter.'],['Weather','Warm all year, around 27⁠–⁠30 °C. Driest November to April.']];
    var PI=['passport','coins','mobile','plug','sun'];set('practical',(D.pr||pr).map(function(p,i){return '<div><span class="pi">'+ic(PI[i]||'pin',24)+'</span><p><b>'+esc(p[0])+'</b><span>'+esc(p[1])+'</span></p></div>';}).join(''));
    var KI=['shirt','wave','foot','sun','glasses','bag','bottle','pill','health'];set('pack',(D.pack||['Light cotton clothes','Swimwear & cover-ups','Sandals','Reef-safe sunscreen','Hat & sunglasses','Dry bag for boat trips','Reusable water bottle','Seasickness tablets','Basic first-aid kit']).map(function(k,i){return '<span>'+ic(KI[i]||'tick',20)+esc(k)+'</span>';}).join(''));
    /* rooms: five rooms, same size and features; only the beds differ. "inside" holds the room photos and captions */
    var inside=[['room-double-view','Door to the veranda','Double room with ceiling fan, warm wall lamps and sliding doors to the veranda',1600,900],['room-double','Double Room','Double bed decorated with flowers, with a kettle, mini-fridge and door to the veranda',1600,900],['room-double-wide','The whole room','The whole room: double bed, air conditioning, wardrobe corner, bedside table and bathroom door',1224,688],['room-mirror','Mirror & mini-fridge','Round mirror, hairdryer, open wardrobe and mini-fridge',1600,900],['room-veranda','Room veranda','Covered veranda with a wooden table and two chairs outside the room',720,960],['room-bathroom','Bathroom','Bathroom with a round mirror and basin on a wooden counter',992,1239],['room-shower','Shower','Stone-tiled rain shower in natural light',759,950],['room-shower-full','Shower and toilet','Walk-in rain shower with dark stone tiles beside the toilet',900,1200],['room-veranda-evening','Veranda in the evening','Wooden table and chairs on the room veranda in warm evening sun',900,1200],['room-basin-wide','Basin and mirror','Bathroom with round mirror, basin on a long wooden counter and soap bottles',735,980]];
    var RP=inside.map(function(x,i){var c=D.inside&&D.inside[i];return {src:'img/'+x[0]+'.jpg',cap:c||x[1],alt:c||x[2],a:(x[3]/x[4]).toFixed(3)};});
    var rshot=function(i){var x=RP[i];return '<button type="button" data-rp="'+i+'" style="--a:'+x.a+'" aria-label="'+esc(x.cap)+'"><img loading="lazy" src="'+x.src+'" alt="'+esc(x.alt)+'"><span class="cap">'+esc(x.cap)+'</span></button>';};
    var rp=set('room-photos','<div class="jrow">'+[0,1].map(rshot).join('')+'</div><div class="jrow">'+[2,3].map(rshot).join('')+'</div><div class="jrow">'+[4,7,9,8,5,6].map(rshot).join('')+'</div>');
    if(rp)rp.onclick=function(e){var b=e.target.closest('[data-rp]');if(b)openLB(RP,+b.getAttribute('data-rp'));};
    /* room types: information only (add photos of the twin and triple beds here when available) */
    var rooms=[['Double Room','One double bed · Private bathroom · A/C · Free Wi-Fi'],['Twin Room','Two single beds · Private bathroom · A/C · Free Wi-Fi'],['Triple Room','Sleeps three · Private bathroom · A/C · Free Wi-Fi']];
    var BI=['<path d="M216,72H32V48a8,8,0,0,0-16,0V208a8,8,0,0,0,16,0V176H240v32a8,8,0,0,0,16,0V112A40,40,0,0,0,216,72ZM32,88h72v72H32Zm88,72V88h96a24,24,0,0,1,24,24v48Z"/>','<path d="M216,72H32V48a8,8,0,0,0-16,0V208a8,8,0,0,0,16,0V176H240v32a8,8,0,0,0,16,0V112A40,40,0,0,0,216,72ZM32,88h72v72H32Zm88,72V88h96a24,24,0,0,1,24,24v48Z"/>','<path d="M216,72H32V48a8,8,0,0,0-16,0V208a8,8,0,0,0,16,0V176H240v32a8,8,0,0,0,16,0V112A40,40,0,0,0,216,72ZM32,88h72v72H32Zm88,72V88h96a24,24,0,0,1,24,24v48Z"/>'];
    set('room-list',rooms.map(function(r,i){var t=(D.rooms&&D.rooms[i])||r,m=t[1].split(' · ');return '<article class="rtype rv"><div class="rt-top"><span class="rt-ic"><svg class="ph-i" width="30" height="30" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">'+BI[i]+'</svg></span><div><h3>'+esc(t[0])+'</h3><span class="bed">'+esc(m[0])+'</span></div></div><ul>'+m.slice(1).map(function(x,j){return '<li>'+ic(['bath','snow','wifi'][j]||'tick',20)+esc(x)+'</li>';}).join('')+'</ul><a class="btn btn-green" href="#contact" data-room="'+esc(r[0])+'">'+T('nav_book')+'</a></article>';}).join(''));
    /* room choice buttons */
    $$('[data-seg]').forEach(function(g){var q=document.getElementById(g.getAttribute('data-seg')),sh=D.room_short||['Double','Twin','Triple'];g.setAttribute('aria-label',T('f_room'));g.innerHTML=rooms.map(function(r,i){var t=(D.rooms&&D.rooms[i])||r;return '<button type="button" value="'+esc(r[0])+'" title="'+esc(t[0])+'" aria-pressed="'+(q.value===r[0])+'">'+esc(sh[i])+'</button>';}).join('');});
    /* a day on Thoddoo */
    var day=document.getElementById('day');
    if(day){
      var DX=function(id){return loc(XP.filter(function(x){return x.id===id;})[0]);},DS=[DX('hopping'),DX('turtles'),DX('farms'),DX('sunset'),DX('dinner')];
      $('#day-steps').innerHTML=DS.map(function(x,i){return '<button type="button" data-day="'+i+'"><i></i><span>'+esc(T('day_'+(i+1)))+'</span></button>';}).join('');
      $('#day-ph').innerHTML=DS.map(function(x){return '<img loading="lazy" src="'+x.img+'" alt="'+esc(x.title)+'">';}).join('');
      var dayGo=function(n){day.setAttribute('data-t',n);
        $$('[data-day]',day).forEach(function(b,i){b.setAttribute('aria-pressed',String(i===n));});
        $$('#day-ph img').forEach(function(m,i){m.classList.toggle('on',i===n);m.setAttribute('aria-hidden',String(i!==n));});
        var x=DS[n],id=XP.map(function(y){return y.id;}).indexOf(x.id);
        $('#day-tx').innerHTML='<div class="in"><span class="eyebrow">'+esc(T('day_'+(n+1)))+'</span><h3>'+esc(x.title)+'</h3><p>'+esc(x.short)+'</p>'+'<button class="btn btn-rust" type="button" data-xp="'+id+'">'+T('btn_details')+'</button>'+'</div>';};
      dayGo(+day.getAttribute('data-t')||0);
      day.onclick=function(e){var b=e.target.closest('[data-day]');if(b)dayGo(+b.getAttribute('data-day'));day.setAttribute('data-stop','1');};
      /* with a mouse, resting the cursor on a time of day opens it; no click needed */
      day.onpointerover=function(e){if(e.pointerType!=='mouse')return;clearTimeout(day._hv);var b=e.target.closest('[data-day]');if(!b||b.getAttribute('aria-pressed')==='true')return;day._hv=setTimeout(function(){dayGo(+b.getAttribute('data-day'));},90);};
      day.onpointerleave=function(){clearTimeout(day._hv);};
      /* plays through the day once when it comes into view; stops as soon as the guest touches it */
      if(!day._io&&!isPhone()&&!reduce&&'IntersectionObserver' in window){var seen=false,left=4;
        day.addEventListener('pointerenter',function(){day.setAttribute('data-stop','1');});day.addEventListener('focusin',function(){day.setAttribute('data-stop','1');});
        day._io=new IntersectionObserver(function(es){seen=es[es.length-1].isIntersecting;},{threshold:.5});day._io.observe(day);
        var tm=setInterval(function(){if(day.hasAttribute('data-stop')||left<1){clearInterval(tm);return;}if(seen){left--;day._go(+day.getAttribute('data-t')+1);}},4200);}
      day._go=dayGo;
    }
    /* experiences */
    var all=XP.map(function(x,i){return [x,i];});
    carousel('xp-home',all.slice(0,8),xpCard,T('nav_exp'));
    Object.keys(CATS).forEach(function(c){carousel('xp-'+c,all.filter(function(p){return p[0].cat===c;}),xpCard,T(CATS[c]));});
    var cnt=function(c){return c==='all'?XP.length:XP.filter(function(x){return x.cat===c;}).length;};
    $$('.chips-f button').forEach(function(b){var s=$('small',b);if(s)s.textContent=cnt(b.getAttribute('data-cat'));});
    /* attractions */
    var at=document.getElementById('attr');
    if(at){at.className=isPhone()?'carousel c3':'places';at.innerHTML='';
      if(isPhone())carousel('attr',ATTR.map(function(a,i){return [a,i];}),attrCard,T('attr_eyebrow'));
      else set('attr',[[0,1,2],[4,3,5],[6,7,8,9]].map(function(r){return '<div class="prow'+(r.length>3?' four':'')+'">'+r.map(function(i){return attrCard(ATTR[i],i);}).join('')+'</div>';}).join(''));}
    /* season bar with localised month names */
    var sb=document.getElementById('season');
    if(sb){var kind=['dry','dry','dry','dry','mid','wet','wet','wet','wet','wet','dry','dry'],fmt;try{fmt=new Intl.DateTimeFormat(LANG,{month:'short'});}catch(e){fmt=null;}
      sb.innerHTML=kind.map(function(k,m){var n=fmt?fmt.format(new Date(2026,m,15)):['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m];return '<div class="'+k+'"><i></i>'+esc(n)+'</div>';}).join('');}
    reveal();
  };

  /* ===== experiences page filter ===== */
  $$('.chips-f button').forEach(function(b){b.addEventListener('click',function(){
    var c=b.getAttribute('data-cat');$$('.chips-f button').forEach(function(x){x.setAttribute('aria-pressed',x===b);});
    $$('.xp-group').forEach(function(g){g.hidden=!(c==='all'||g.getAttribute('data-cat')===c);});
    $$('.xp-group:not([hidden]) .carousel').forEach(function(el){el.__init=true;initCarousel(el);});
  });});

  $$('[data-jump]').forEach(function(a){a.addEventListener('click',function(){var b=$('.chips-f button[data-cat="'+a.getAttribute('data-jump')+'"]');if(b)b.click();});});
  /* ===== up/down guest counters ===== */
  /* room choice buttons keep the (hidden) room field in step */
  var segSync=function(){$$('[data-seg]').forEach(function(g){var v=document.getElementById(g.getAttribute('data-seg')).value;$$('button',g).forEach(function(b){b.setAttribute('aria-pressed',String(b.value===v));});});};
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-seg] button');if(!b)return;document.getElementById(b.closest('[data-seg]').getAttribute('data-seg')).value=b.value;segSync();});
  var stSync=function(inp){var v=+inp.value,mn=+inp.min,mx=+inp.max,w=inp.closest('.stepper');if(!w)return;
    $('[data-step="-1"]',w).disabled=v<=mn;$('[data-step="1"]',w).disabled=v>=mx;};
  $$('.stepper input').forEach(stSync);
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.st-btn');if(!b)return;e.preventDefault();
    var inp=$('input',b.closest('.stepper')),v=Math.min(+inp.max,Math.max(+inp.min,(+inp.value||0)+(+b.getAttribute('data-step'))));
    if(String(v)!==inp.value){inp.value=v;inp.dispatchEvent(new Event('change',{bubbles:true}));}stSync(inp);});
  document.addEventListener('keydown',function(e){var inp=e.target;if(!inp.matches||!inp.matches('.stepper input'))return;
    var d=e.key==='ArrowUp'||e.key==='ArrowRight'?1:e.key==='ArrowDown'||e.key==='ArrowLeft'?-1:0;if(!d)return;e.preventDefault();
    var v=Math.min(+inp.max,Math.max(+inp.min,(+inp.value||0)+d));inp.value=v;inp.dispatchEvent(new Event('change',{bubbles:true}));stSync(inp);});
  /* ===== booking form (home) ===== */
  (function(){
    var f=document.getElementById('bookForm');if(!f)return;
    var countries='Afghanistan|Albania|Algeria|Andorra|Angola|Antigua and Barbuda|Argentina|Armenia|Australia|Austria|Azerbaijan|Bahamas|Bahrain|Bangladesh|Barbados|Belarus|Belgium|Belize|Benin|Bhutan|Bolivia|Bosnia and Herzegovina|Botswana|Brazil|Brunei|Bulgaria|Burkina Faso|Burundi|Cabo Verde|Cambodia|Cameroon|Canada|Central African Republic|Chad|Chile|China|Colombia|Comoros|Congo|Costa Rica|Côte d’Ivoire|Croatia|Cuba|Cyprus|Czechia|Democratic Republic of the Congo|Denmark|Djibouti|Dominica|Dominican Republic|Ecuador|Egypt|El Salvador|Equatorial Guinea|Eritrea|Estonia|Eswatini|Ethiopia|Fiji|Finland|France|Gabon|Gambia|Georgia|Germany|Ghana|Greece|Grenada|Guatemala|Guinea|Guinea-Bissau|Guyana|Haiti|Honduras|Hong Kong|Hungary|Iceland|India|Indonesia|Iran|Iraq|Ireland|Israel|Italy|Jamaica|Japan|Jordan|Kazakhstan|Kenya|Kiribati|Kosovo|Kuwait|Kyrgyzstan|Laos|Latvia|Lebanon|Lesotho|Liberia|Libya|Liechtenstein|Lithuania|Luxembourg|Macau|Madagascar|Malawi|Malaysia|Maldives|Mali|Malta|Marshall Islands|Mauritania|Mauritius|Mexico|Micronesia|Moldova|Monaco|Mongolia|Montenegro|Morocco|Mozambique|Myanmar|Namibia|Nauru|Nepal|Netherlands|New Zealand|Nicaragua|Niger|Nigeria|North Korea|North Macedonia|Norway|Oman|Pakistan|Palau|Palestine|Panama|Papua New Guinea|Paraguay|Peru|Philippines|Poland|Portugal|Qatar|Romania|Russia|Rwanda|Saint Kitts and Nevis|Saint Lucia|Saint Vincent and the Grenadines|Samoa|San Marino|São Tomé and Príncipe|Saudi Arabia|Senegal|Serbia|Seychelles|Sierra Leone|Singapore|Slovakia|Slovenia|Solomon Islands|Somalia|South Africa|South Korea|South Sudan|Spain|Sri Lanka|Sudan|Suriname|Sweden|Switzerland|Syria|Taiwan|Tajikistan|Tanzania|Thailand|Timor-Leste|Togo|Tonga|Trinidad and Tobago|Tunisia|Türkiye|Turkmenistan|Tuvalu|Uganda|Ukraine|United Arab Emirates|United Kingdom|United States|Uruguay|Uzbekistan|Vanuatu|Vatican City|Venezuela|Vietnam|Yemen|Zambia|Zimbabwe'.split('|');
    var sel=document.getElementById('country');
    countries.forEach(function(c){var o=document.createElement('option');o.value=c;o.textContent=c;sel.appendChild(o);});
    /* country calling codes: same order as the country list */
    var dials='AF:93|AL:355|DZ:213|AD:376|AO:244|AG:1|AR:54|AM:374|AU:61|AT:43|AZ:994|BS:1|BH:973|BD:880|BB:1|BY:375|BE:32|BZ:501|BJ:229|BT:975|BO:591|BA:387|BW:267|BR:55|BN:673|BG:359|BF:226|BI:257|CV:238|KH:855|CM:237|CA:1|CF:236|TD:235|CL:56|CN:86|CO:57|KM:269|CG:242|CR:506|CI:225|HR:385|CU:53|CY:357|CZ:420|CD:243|DK:45|DJ:253|DM:1|DO:1|EC:593|EG:20|SV:503|GQ:240|ER:291|EE:372|SZ:268|ET:251|FJ:679|FI:358|FR:33|GA:241|GM:220|GE:995|DE:49|GH:233|GR:30|GD:1|GT:502|GN:224|GW:245|GY:592|HT:509|HN:504|HK:852|HU:36|IS:354|IN:91|ID:62|IR:98|IQ:964|IE:353|IL:972|IT:39|JM:1|JP:81|JO:962|KZ:7|KE:254|KI:686|XK:383|KW:965|KG:996|LA:856|LV:371|LB:961|LS:266|LR:231|LY:218|LI:423|LT:370|LU:352|MO:853|MG:261|MW:265|MY:60|MV:960|ML:223|MT:356|MH:692|MR:222|MU:230|MX:52|FM:691|MD:373|MC:377|MN:976|ME:382|MA:212|MZ:258|MM:95|NA:264|NR:674|NP:977|NL:31|NZ:64|NI:505|NE:227|NG:234|KP:850|MK:389|NO:47|OM:968|PK:92|PW:680|PS:970|PA:507|PG:675|PY:595|PE:51|PH:63|PL:48|PT:351|QA:974|RO:40|RU:7|RW:250|KN:1|LC:1|VC:1|WS:685|SM:378|ST:239|SA:966|SN:221|RS:381|SC:248|SL:232|SG:65|SK:421|SI:386|SB:677|SO:252|ZA:27|KR:82|SS:211|ES:34|LK:94|SD:249|SR:597|SE:46|CH:41|SY:963|TW:886|TJ:992|TZ:255|TH:66|TL:670|TG:228|TO:676|TT:1|TN:216|TR:90|TM:993|TV:688|UG:256|UA:380|AE:971|GB:44|US:1|UY:598|UZ:998|VU:678|VA:39|VE:58|VN:84|YE:967|ZM:260|ZW:263'.split('|').map(function(x,i){x=x.split(':');return {n:countries[i],iso:x[0],code:'+'+x[1]};});
    var flag=function(iso){return String.fromCodePoint.apply(null,iso.split('').map(function(c){return 127397+c.charCodeAt(0);}));};
    var dsel=document.getElementById('dial'),dshow=document.getElementById('dialShow');
    if(dsel){
      dials.slice().sort(function(a,b){return a.n.localeCompare(b.n);}).forEach(function(d){var o=document.createElement('option');o.value=d.code;o.setAttribute('data-iso',d.iso);o.textContent=flag(d.iso)+'  '+d.n+' ('+d.code+')';dsel.appendChild(o);});
      var showDial=function(){var o=dsel.options[dsel.selectedIndex];dshow.textContent=o&&o.value?flag(o.getAttribute('data-iso'))+' '+o.value:'+ ‒';dshow.classList.toggle('set',!!(o&&o.value));};
      var pickIso=function(iso){for(var i=0;i<dsel.options.length;i++){if(dsel.options[i].getAttribute('data-iso')===iso){dsel.selectedIndex=i;showDial();return true;}}return false;};
      dsel.addEventListener('change',showDial);
      /* choosing a country also sets its calling code */
      sel.addEventListener('change',function(){var d=dials.filter(function(x){return x.n===sel.value;})[0];if(d)pickIso(d.iso);});
      /* first guess from the visitor's browser region, e.g. ru-RU -> Russia */
      try{var lr=(navigator.languages&&navigator.languages[0]||navigator.language||'').split('-')[1];if(lr&&lr.length===2)pickIso(lr.toUpperCase());}catch(e){}
      showDial();
    }
    var kids=document.getElementById('kids'), agesWrap=document.getElementById('agesWrap');
    kids.addEventListener('change',function(){agesWrap.hidden=kids.value==='0';});
    var today=new Date().toISOString().slice(0,10), fin=document.getElementById('in'), fout=document.getElementById('out');
    fin.min=today; fout.min=today;
    var nextDay=function(v){if(!v)return today;var d=new Date(v+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+1);return d.toISOString().slice(0,10);};
    fin.addEventListener('change',function(){fout.min=nextDay(fin.value); if(fout.value&&fout.value<=fin.value) fout.value='';});
    /* date boxes: calendar icon and "Select date", then the chosen day written nicely */
    var dts=$$('.dt input[type=date]');
    var dtShow=function(){var dfmt=null;try{dfmt=new Intl.DateTimeFormat(LANG==='en'?'en-GB':LANG==='ar'?'ar-u-nu-latn':LANG,{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});}catch(e){}
      dts.forEach(function(i){var b=i.parentNode,v=i.value;b.classList.toggle('set',!!v);
      b.querySelector('.dt-v').textContent=v?(dfmt?dfmt.format(new Date(v+'T12:00:00Z')).replace(/\s*г\.$/,''):v):'';});};
    var dtSoon=function(){setTimeout(dtShow,0);};
    dts.forEach(function(i){i.addEventListener('input',dtSoon);i.addEventListener('change',dtSoon);
      i.addEventListener('click',function(){if(i.showPicker&&window.matchMedia('(hover:hover)').matches){try{i.showPicker();}catch(e){}}});});
    f.addEventListener('reset',dtSoon);window.addEventListener('pageshow',dtSoon);dtShow();
    /* booking bar in the hero copies its values into the form */
    var bb=document.getElementById('bookbar');
    if(bb){var bi=$('[name=bin]',bb),bo=$('[name=bout]',bb);bi.min=today;bo.min=today;
      bi.addEventListener('change',function(){bo.min=nextDay(bi.value);if(bo.value&&bo.value<=bi.value)bo.value='';});
      bb.addEventListener('submit',function(e){e.preventDefault();fin.value=bi.value;fout.value=bo.value;fout.min=nextDay(fin.value);dtShow();
        document.getElementById('adults').value=$('[name=badults]',bb).value;stSync(document.getElementById('adults'));kids.value=$('[name=bkids]',bb).value;stSync(kids);agesWrap.hidden=kids.value==='0';document.getElementById('room').value=$('[name=broom]',bb).value;segSync();
        document.getElementById('contact').scrollIntoView({behavior:reduce?'auto':'smooth'});setTimeout(function(){document.getElementById('who').focus({preventScroll:true});},reduce?0:700);});}
    document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-room]');if(a){var r=document.getElementById('room');[].forEach.call(r.options,function(o){if(o.value===a.getAttribute('data-room'))r.value=o.value;});segSync();}});
    f.addEventListener('submit',function(e){
      e.preventDefault();
      if(f._honey&&f._honey.value)return; /* filled only by spam robots */
      var out=document.getElementById('sent'), btn=document.getElementById('sendBtn');
      var party=f.adults.value+' adult(s)'+(f.kids.value!=='0'?', '+f.kids.value+' child(ren)'+(f.ages.value?' aged '+f.ages.value:''):'');
      var data={Room:f.room.value,Guests:party,'Check-in':f['in'].value,'Check-out':f.out.value,Name:((f.ttl&&f.ttl.value?f.ttl.value+' ':'')+f.who.value).trim(),Country:f.country.value,Email:f.email.value,Phone:(/^\s*(\+|00)/.test(f.phone.value)?f.phone.value:(f.dial?f.dial.value+' ':'')+(f.dial&&f.dial.value==='+39'?f.phone.value.trim():f.phone.value.replace(/^\s*0+/,''))).trim()};
      if(f.notes&&f.notes.value)data.Notes=f.notes.value;
      var lines=Object.keys(data).map(function(k){return k+': '+data[k];}).join('\n');
      var msg='Hello Lagana Stay Thoddoo! I would like to book:\n'+lines;
      var mail='mailto:'+CONTACT.email+'?subject='+encodeURIComponent('Booking request: '+f.room.value+', '+f['in'].value)+'&body='+encodeURIComponent(msg);
      var choices='<div class="row"><a class="btn btn-rust btn-sm" href="'+mail+'">'+T('f_by_email')+'</a><a class="btn btn-wa btn-sm" href="'+waText(msg)+'" target="_blank" rel="noopener noreferrer">'+T('f_by_wa')+'</a></div>';
      /* after sending, WhatsApp opens with the booking details already written */
      var toWa=function(){setTimeout(function(){location.href=waText(msg);},1600);};
      var waBtn='<p>'+T('f_wa_go')+'</p><div class="row"><a class="btn btn-wa btn-sm" href="'+waText(msg)+'">'+T('f_wa_btn')+'</a></div>';
      var fallback=function(){out.innerHTML=T('f_ready')+choices+'<p>'+T('f_wa_go')+'</p>'; out.hidden=false; btn.disabled=false; btn.textContent=T('f_send'); toWa();};
      if(!real(CONTACT.email)||!window.fetch){fallback();return;}
      btn.disabled=true; btn.textContent=T('f_sending');
      data._subject='New booking request: '+f.room.value+' ('+f['in'].value+' to '+f.out.value+')';
      data._replyto=f.email.value; data._template='table'; data._captcha='false';
      fetch('https://formsubmit.co/ajax/'+encodeURIComponent(CONTACT.email),{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data)})
        .then(function(r){return r.json();})
        .then(function(j){ if(String(j.success)!=='true') throw 0;
          out.innerHTML=T('f_thanks').replace('{name}',esc(f.who.value))+waBtn; toWa();
          out.hidden=false; f.reset(); segSync(); agesWrap.hidden=true; $$('.stepper input',f).forEach(stSync); btn.disabled=false; btn.textContent=T('f_send'); })
        .catch(fallback);
    });
  })();

  /* hide review cards until real reviews are pasted in */
  (function(){var r=document.getElementById('reviews');if(!r)return;var real=$$('figure',r).filter(function(f){return f.textContent.indexOf('[')<0;});
    $$('figure',r).forEach(function(f){if(f.textContent.indexOf('[')>-1)f.remove();});if(!real.length)r.classList.add('no-reviews');
    var sw=document.getElementById('shareWa'),sm=document.getElementById('shareMail');
    if(sw)sw.addEventListener('click',function(){sw.href='https://wa.me/'+CONTACT.whatsapp+'?text='+encodeURIComponent(T('share_msg'));});
    if(sm)sm.addEventListener('click',function(){sm.href='mailto:'+CONTACT.email+'?subject='+encodeURIComponent(T('share_subj'))+'&body='+encodeURIComponent(T('share_msg'));});
    $$('a[href="#reviews"]').forEach(function(a){if(!real.length)a.remove();});})();

  /* ===== language switcher ===== */
  (function(){
    var FONTS={ar:'arabic-phone.css'};
    var loaded={};
    var btn=$('.lang-btn'), menu=$('.lang-menu'), row=$('.lang-row'), cur=$('.lang-cur');
    menu.innerHTML=LANGS.map(function(l){return '<button type="button" role="menuitemradio" data-lang="'+l[0]+'" lang="'+l[0]+'"><span>'+l[1]+'</span><small>'+l[0].toUpperCase()+'</small></button>';}).join('');
    row.innerHTML=LANGS.map(function(l){return '<button type="button" data-lang="'+l[0]+'" lang="'+l[0]+'">'+l[1]+'</button>';}).join('');
    var openMenu=function(o){menu.hidden=!o;btn.setAttribute('aria-expanded',o);};
    btn.addEventListener('click',function(e){e.stopPropagation();openMenu(menu.hidden);});
    document.addEventListener('click',function(e){if(!e.target.closest||!e.target.closest('.lang'))openMenu(false);});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')openMenu(false);});
    var relink=function(){$$('a[href]').forEach(fixLink);};
    document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(a)fixLink(a);},true);
    var apply=function(code,save){
      if(!known(code)||!I18N[code])code='en'; LANG=code; D=code==='en'?{}:I18N[code];
      var h=document.documentElement; h.lang=code; h.dir=code==='ar'?'rtl':'ltr';
      if(FONTS[code]&&!loaded[code]){loaded[code]=1;var l=document.createElement('link');l.rel='stylesheet';l.href=(PAGE==='404'?'/':'')+'assets/fonts/'+FONTS[code];document.head.appendChild(l);}
      $$('[data-i18n]').forEach(function(el){var keep=el.tagName==='SELECT'?el.value:null;el.innerHTML=T(el.getAttribute('data-i18n'));if(keep){el.value=keep;if(el.selectedIndex<0)el.selectedIndex=0;}});
      $$('[data-i18n-ph]').forEach(function(el){el.placeholder=T(el.getAttribute('data-i18n-ph'));});
      $$('[data-i18n-alt]').forEach(function(el){el.alt=T(el.getAttribute('data-i18n-alt'));});
      $$('[data-i18n-aria]').forEach(function(el){el.setAttribute('aria-label',T(el.getAttribute('data-i18n-aria')));});
      $$('#room option,#broom option').forEach(function(o,i){var k=i%3;o.textContent=(D.rooms&&D.rooms[k])?D.rooms[k][0]:o.value;});
      render();
      $$('li[data-addr]').forEach(function(li){li.hidden=li.textContent.indexOf('[')>-1;});
      if(mb) mb.setAttribute('aria-label',hdr.classList.contains('open')?T('menu_close'):T('menu_open'));
      cur.textContent=code.toUpperCase();
      $$('[data-lang]').forEach(function(b){var on=b.getAttribute('data-lang')===code;b.classList.toggle('on',on);b.setAttribute('aria-checked',on);});
      var seo=(I18N[code]||{}).seo;seo=seo&&seo[PAGE];if(seo){document.title=seo[0];var md=$('meta[name=description]');if(md)md.content=seo[1];}
      relink();
      if(save){try{sessionStorage.setItem('lagana-lang',code);}catch(e){}
        if(/^http/.test(location.protocol)&&seo){try{var nf=langFile(PAGE==='home'?'index.html':PAGE+'.html',code);history.replaceState(null,'',(nf==='index.html'?'./':nf)+location.hash);}catch(e){}}}
      if(save){try{if(localStorage.getItem('lagana-consent')==='all')localStorage.setItem('lagana-lang',code);}catch(e){}}
    };
    $$('[data-lang]').forEach(function(b){b.addEventListener('click',function(){apply(b.getAttribute('data-lang'),true);openMenu(false);});});
    var pick=null;
    try{var q=new URLSearchParams(location.search).get('lang');if(q&&known(q))pick=q;}catch(e){}
    if(!pick){var pl=document.documentElement.getAttribute('data-page-lang');if(known(pl))pick=pl;}
    if(!pick){try{var ss=sessionStorage.getItem('lagana-lang');if(known(ss))pick=ss;}catch(e){}}
    if(!pick){try{var sv=localStorage.getItem('lagana-lang');if(known(sv))pick=sv;}catch(e){}}
    if(!pick){var nl=(navigator.languages||[navigator.language||'en']);for(var i=0;i<nl.length&&!pick;i++){var c=String(nl[i]).slice(0,2).toLowerCase();if(known(c))pick=c;}}
    apply(pick||'en',false);
    var onPhone=function(){placeReels();apply(LANG,false);};if(phoneMq.addEventListener)phoneMq.addEventListener('change',onPhone);
  })();

  var PAGES={rooms:'index.html#rooms',contact:'index.html#contact',gallery:'index.html#gallery',faq:'index.html#faq',experiences:'experiences.html',thoddoo:'thoddoo.html','getting-here':'thoddoo.html#getting-here'};
  var here=function(id){var p=PAGES[id]||('#'+id);var file=p.split('#')[0];var cur=baseFile(location.pathname.split('/').pop()||'index.html');if(file===cur&&p.indexOf('#')>-1)return '#'+p.split('#')[1];return p;};

  /* ===== Chat assistant: edit answers in the FAQ list below ===== */
  (function(){
    var launch=document.querySelector('.cb-launch'), panel=document.getElementById('cbPanel'), log=document.getElementById('cbLog'), form=document.getElementById('cbForm'), inp=document.getElementById('cbIn');
    var WA=function(t){return '<a href="'+LINKS.whatsapp+'" target="_blank" rel="noopener noreferrer">'+(t||'message us on WhatsApp')+'</a>';};
    var GO=function(id,t){if(id==='activities')id='experiences';return '<a href="'+here(id)+'" data-close>'+t+'</a>';};
    var FAQ=[
      {id:'season',label:'Best time to visit',k:['best time','when','season','month','weather','rain','rainy','monsoon','temperature','hot','climate','sunny','december','january','february','march','april','may','june','july','august','september','october','november','visit'],
       a:'<p>Thoddoo is warm all year, around <b>27⁠–⁠30 °C</b>.</p><ul><li><b>November – April:</b> dry season, sunny with calm seas and the clearest water. Peak time, so book early.</li><li><b>Late April and early May:</b> great value, still lots of sunshine.</li><li><b>May – October:</b> green season with some showers and windier days, but quieter and lower prices.</li></ul><p>Manta rays are seen most from November to March.</p>',rel:['transfer','activities','pack']},
      {id:'transfer',label:'Getting to Thoddoo',k:['seaplane','sea plane','get','getting','reach','arrive','arrival','transfer','speedboat','speed boat','boat','ferry','airport','male','malé','velana','how far','distance','journey','travel to','pickup','pick up','jetty','speedboat','ferry','transfer','transfers','the speedboat','speedboat cost','speedboat price','boat cost','boat price','transfer cost','transfer price','cost of transfer'],
       a:'<p>Thoddoo is about <b>1 hour 15 minutes by speedboat</b> from Velana International Airport (Malé). We book your transfer and meet you at the Thoddoo jetty.</p><ul><li><b>Shared speedboat:</b> every day, about 1 hour 15 minutes.</li><li><b>Private speedboat:</b> about 1 hour, any time.</li><li><b>Seaplane:</b> about 30 minutes of scenic flying, daylight only, then a short boat ride.</li></ul><p>See the full '+GO('getting-here','transfer guide')+'.</p>',rel:['timetable','late','price']},
      {id:'timetable',label:'Speedboat timetable',k:['timetable','schedule','time','times','depart','departure','leave','leaving','return','back to airport','what time','last boat','first boat'],
       a:'<p>Shared speedboat, every day:</p><ul><li><b>Malé airport → Thoddoo:</b> 10:15 and 16:00</li><li><b>Thoddoo → Malé airport:</b> 06:45 and 13:00 (Fridays 14:00 instead of 13:00)</li></ul><p>Times depend on the weather and can change. Book 2⁠–⁠3 days ahead and we will confirm your seat.</p>',rel:['late','transfer','price']},
      {id:'late',label:'Arriving late',k:['late','lands','landing','land at','flight lands','pm','night','evening','missed','miss','after 4','after 16','delay','delayed','overnight','early flight','early morning'],
       a:'<p>The last shared speedboat leaves the airport at <b>16:00</b>. If you land later, you can take a <b>private speedboat</b> or spend one night near the airport and join the morning boat.</p><p>For early flights home, the 06:45 boat reaches the airport in good time. Send us your flight times and we will plan it for you.</p>',rel:['transfer','timetable','human']},
      {id:'price',label:'Rooms & rates',k:['price','prices','rate','rates','cost','how much','cheap','expensive','per night','budget','room','rooms','availability','available','double','twin','triple','family room'],
       a:'<p>All our rooms are the same size, with the same comforts:</p><ul><li><b>Double Room</b>: one double bed</li><li><b>Twin Room</b>: two single beds</li><li><b>Triple Room</b>: sleeps three</li></ul><p>Every room has air conditioning, free Wi-Fi, a balcony with garden view, a private bathroom with shower, bathrobes and a fridge. Breakfast is included. Check '+GO('rooms','the rooms')+' or '+GO('contact','send your dates')+' and we will reply with availability and the price.</p>',rel:['book','breakfast','tax']},
      {id:'book',label:'How to book',k:['book','booking','reserve','reservation','pay','payment','deposit','card','cancel','cancellation','refund','confirm','direct'],
       a:'<p>Book direct with our family for the best rate: fill in the '+GO('contact','booking form')+' or '+WA()+'. We reply within a few hours with availability, the total price and our payment and cancellation terms.</p>',rel:['price','human','tax']},
      {id:'tax',label:'Taxes',k:['tax','taxes','green tax','fee','fees','service charge','gst','tgst','extra charge'],
       a:'<p>The Maldives government charges a <b>Green Tax</b> per guest per night, and tourism tax applies to accommodation. We will show every charge clearly in your quote, so there are no surprises.</p>',rel:['book','price']},
      {id:'visa',label:'Visa & entry',k:['visa','passport','entry','immigration','imuga','declaration','arrival card','enter','border','requirements','document','documents'],
       a:'<p>Most visitors get a <b>free 30-day tourist visa on arrival</b>. You will need:</p><ul><li>A valid passport (many airlines ask for 6 months validity)</li><li>A confirmed hotel or guesthouse booking</li><li>A return or onward ticket</li><li>The free online traveller declaration on the official <b>IMUGA</b> portal, within 96 hours before you arrive</li></ul><p>Rules can change, so please check with Maldives Immigration before you travel.</p>',rel:['money','transfer','pack']},
      {id:'money',label:'Money & ATM',k:['money','currency','cash','atm','dollar','dollars','usd','rufiyaa','mvr','exchange','bank','credit card','debit','pay by card'],
       a:'<p>The local currency is the <b>Maldivian rufiyaa (MVR)</b>, and US dollars are widely accepted. Thoddoo has an <b>ATM</b>, but carry some cash, as small shops may be cash only and card payments can have minimums.</p>',rel:['friday','price']},
      {id:'dress',label:'Dress code',k:['dress','wear','clothes','clothing','bikini','swimsuit','swimwear','cover','modest','shorts','what to wear'],
       a:'<p>Thoddoo is a local island, so:</p><ul><li><b>Swimwear and bikinis</b> are for the tourist (bikini) beaches only.</li><li>In the village, please cover <b>shoulders and knees</b>. Light cotton tops, sarongs or loose trousers are perfect.</li></ul>',rel:['beach','alcohol','pack']},
      {id:'beach',label:'Beaches',k:['beach','beaches','swim','swimming','sunset beach','sunrise beach','bikini beach','sand','lagoon','sunset','sunrise'],
       a:'<p>Thoddoo has two tourist beaches where swimwear is welcome: <b>Sunrise Beach</b> in the north-east, quiet and close to the village, and <b>Sunset Beach</b> on the west, larger, with beautiful sunsets every evening. The water is warm, clear and turquoise, with the reef close to shore.</p>',rel:['activities','dress','season']},
      {id:'alcohol',label:'Alcohol',k:['alcohol','beer','wine','drink','drinks','bar','cocktail','liquor','pork'],
       a:'<p>Alcohol is not allowed on local islands, including Thoddoo, and cannot be brought in. If you would like a drink, we can arrange an excursion boat or a day trip to a resort.</p>',rel:['activities','food']},
      {id:'food',label:'Food & breakfast',k:['food','breakfast','dinner','lunch','meal','meals','eat','restaurant','cafe','vegetarian','vegan','halal','diet','allergy','cook','cooking','maldivian food','fruit'],
       a:'<p><b>Breakfast is included</b>, Maldivian style: mas huni (tuna, coconut and chilli) with warm roshi, plus fresh island fruit. Our family kitchen also cooks local dishes like grilled reef fish and tuna curry. Tell us about any dietary needs and we will gladly cook for you. Thoddoo also has several small cafés.</p>',rel:['price','activities']},
      {id:'activities',label:'Things to do',k:['things to do','what to do','what can we do','what can i do','activity','activities','excursion','excursions','trip','trips','tour','tours','snorkel','snorkelling','snorkeling','dive','diving','scuba','manta','mantas','shark','sharks','turtle','turtles','dolphin','dolphins','fishing','sandbank','kayak','romantic','cycle','cycling','bike','bicycle','farm','farms'],
       a:'<p>We arrange every trip with trusted local crews:</p><ul><li>Snorkelling (day and night) with turtles and reef fish</li><li>Scuba diving with local dive centres</li><li>Manta and shark trips (mantas mostly November–March)</li><li>Dolphin watching at sunset</li><li>Fishing, sandbank trips and romantic dinners</li></ul><p>See all '+GO('experiences','experiences')+'.</p>',rel:['season','beach','book']},
      {id:'wifi',label:'Wi-Fi & SIM',k:['wifi','wi-fi','internet','sim','esim','data','mobile','phone signal','4g','5g','network','connection'],
       a:'<p>We offer <b>free Wi-Fi</b>. Mobile coverage on Thoddoo is good, and you can buy a local SIM or eSIM (Ooredoo or Dhiraagu) at the airport for reliable data.</p>',rel:['power','pack']},
      {id:'power',label:'Plugs & power',k:['plug','plugs','socket','power','adapter','adaptor','voltage','electric','charger','charging'],
       a:'<p>The Maldives uses <b>Type G plugs</b> (UK style, three square pins), 230 V. Please bring an adapter if your devices use a different plug.</p>',rel:['pack','wifi']},
      {id:'pack',label:'What to pack',k:['pack','packing','bring','luggage','suitcase','sunscreen','what should i bring','essentials'],
       a:'<p>Pack light: cotton clothes, swimwear and a cover-up, sandals, <b>reef-safe sunscreen</b>, hat and sunglasses, a dry bag for boat trips, a reusable water bottle, seasickness tablets and a small first-aid kit.</p>',rel:['dress','power','season']},
      {id:'friday',label:'Fridays',k:['friday','fridays','prayer','prayers','closed','open','shops','shop','opening hours','ramadan','holiday'],
       a:'<p>On <b>Fridays</b>, shops and services close around midday for prayers. The shared speedboat back to the airport leaves at 14:00 instead of 13:00. During Ramadan, cafés and shops may keep shorter hours.</p>',rel:['timetable','money']},
      {id:'health',label:'Health & safety',k:['health','hospital','doctor','clinic','pharmacy','medicine','sick','emergency','insurance','safe','safety','secure','crime','mosquito','vaccine','vaccination'],
       a:'<p>Thoddoo is a friendly, quiet and safe island. There is a <b>health centre and pharmacy</b> for minor needs; serious cases go to Malé, so we recommend travel insurance. Bring insect repellent for the evenings.</p>',rel:['visa','pack']},
      {id:'family',label:'Travelling with kids',k:['kid','kids','child','children','baby','babies','infant','family','families','toddler','cot','crib'],
       a:'<p>Families are very welcome! Our <b>Triple Room</b> sleeps three, the beaches are calm and shallow, and children love the farm visits. Add your children and their ages in the '+GO('contact','booking form')+' and we will prepare everything.</p>',rel:['price','activities','book']},
      {id:'island',label:'About Thoddoo',k:['thoddoo','island','where','location','located','atoll','alif','map','about','farm island','watermelon','population','history'],
       a:'<p>Thoddoo is in <b>Alif Alif Atoll</b>, about 67 km north-west of Malé. It is the Maldives\' green farming island, famous for watermelons, papaya and bananas, with white beaches, a rich reef and around 1,900 friendly residents. '+GO('thoddoo','Discover Thoddoo')+'.</p>',rel:['beach','activities','transfer']},
      {id:'human',label:'Talk to a person',k:['human','person','someone','staff','owner','contact','call','phone','email','whatsapp','viber','talk','speak','help','agent'],
       a:'<p>Of course! '+WA('Message our family on WhatsApp')+', or use the '+GO('contact','contact form')+'. We usually reply within a few hours.</p>',rel:['book','price']}
    ];
    var BY={}; FAQ.forEach(function(f){BY[f.id]=f;});
    var START=['season','transfer','price','visa','activities','dress'];
    var norm=function(t){return (' '+t.toLowerCase().replace(/[^a-z0-9é\s-]/g,' ').replace(/\s+/g,' ')+' ');};
    var match=function(t){
      var n=norm(t),best=null,score=0;
      FAQ.forEach(function(f){var sc=0;f.k.forEach(function(k){if(n.indexOf(' '+k+' ')>-1||(k.length>4&&n.indexOf(k)>-1))sc+=k.indexOf(' ')>-1?3:1;});if(sc>score){score=sc;best=f;}});
      return best;
    };
    var add=function(cls,html){var d=document.createElement('div');d.className='cb-msg '+cls;d.innerHTML=html;log.appendChild(d);log.scrollTop=log.scrollHeight;return d;};
    var chips=function(ids){var c=document.createElement('div');c.className='cb-chips';ids.forEach(function(id){var f=BY[id];if(!f)return;var b=document.createElement('button');b.type='button';b.textContent=f.label;b.addEventListener('click',function(){c.remove();ask(f.label,f);});c.appendChild(b);});log.appendChild(c);log.scrollTop=log.scrollHeight;};
    var reply=function(html,rel){var t=document.createElement('div');t.className='cb-typing';t.innerHTML='<i></i><i></i><i></i>';log.appendChild(t);log.scrollTop=log.scrollHeight;
      setTimeout(function(){t.remove();add('cb-bot',html);if(rel)chips(rel);},550);};
    var ask=function(text,forced){
      add('cb-me',esc(text));
      var n=norm(text);
      if(!forced&&/ (hi|hello|hey|salam|assalamu|good morning|good evening) /.test(n)&&n.length<26){reply('<p>Hello and welcome! How can I help you plan your stay on Thoddoo?</p>',START);return;}
      if(!forced&&/ (thanks|thank you|thx|great|perfect|ok thanks|shukuriyya) /.test(n)){reply('<p>You are very welcome! Anything else I can help with?</p>',['book','human']);return;}
      var f=forced||(/(^|\D)(1[0-2]|[4-9]) ?(pm|p\.m)/.test(text.toLowerCase())&&/land|arriv|flight|reach/.test(text.toLowerCase())?BY.late:null)||match(text);
      if(f){reply(f.a,f.rel);}else{reply('<p>Good question! I don\'t have the answer to that one here, but our family will gladly help. '+WA('Ask us on WhatsApp')+' or use the '+GO('contact','contact form')+'.</p><p>Or choose a topic:</p>',START);}
    };
    var opened=false;
    var open=function(o){panel.hidden=!o;launch.setAttribute('aria-expanded',o);
      if(o&&!opened){opened=true;add('cb-bot','<p><b>Hello, and welcome to Lagana Stay!</b></p><p>I can answer common questions about your trip to Thoddoo. Choose a topic or type your question.</p>');chips(START);}
      if(o&&window.matchMedia('(min-width:601px)').matches)inp.focus(); if(!o)launch.focus();};
    launch.addEventListener('click',function(){open(true);});
    panel.querySelector('.cb-x').addEventListener('click',function(){open(false);});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!panel.hidden)open(false);});
    log.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-close]');if(a&&window.matchMedia('(max-width:600px)').matches)open(false);});
    form.addEventListener('submit',function(e){e.preventDefault();var t=inp.value.trim();if(!t)return;inp.value='';ask(t);});
  })();

  /* ===== privacy notice, direct-booking offer and modern touches ===== */
  (function(){
    var store={get:function(k,ss){try{return (ss?sessionStorage:localStorage).getItem(k);}catch(e){return null;}},set:function(k,v,ss){try{(ss?sessionStorage:localStorage).setItem(k,v);}catch(e){}}};
    /* scroll progress + back to top */
    var prog=document.createElement('div');prog.className='progress';prog.setAttribute('aria-hidden','true');document.body.appendChild(prog);
    var top=document.createElement('button');top.type='button';top.className='to-top';top.setAttribute('aria-label',T('top'));top.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';document.body.appendChild(top);
    top.addEventListener('click',function(){window.scrollTo({top:0,behavior:reduce?'auto':'smooth'});});
    var depth=0;
    var sc=function(){var h=document.documentElement,m=h.scrollHeight-h.clientHeight,p=m>0?window.scrollY/m:0;depth=Math.max(depth,p);prog.style.transform='scaleX('+p+')';var cl=document.querySelector('.cb-launch');if(cl)cl.classList.toggle('at-top',window.scrollY<260);var ct=document.getElementById('contact'),cr=ct&&ct.getBoundingClientRect(),inCt=!!cr&&cr.top<window.innerHeight*.8&&cr.bottom>window.innerHeight*.35;var fr=document.querySelector('.ftr'),inF=!!fr&&fr.getBoundingClientRect().top<window.innerHeight*.72;if(cl)cl.classList.toggle('in-ftr',inF);top.classList.toggle('in-ftr',inF);if(cl)cl.classList.toggle('in-contact',inCt);top.classList.toggle('in-contact',inCt);top.classList.toggle('show',window.scrollY>900);if(depth>.45)maybeOffer('scroll');};
    window.addEventListener('scroll',sc,{passive:true});
    /* live time on Thoddoo (UTC+5) */
    var clk=document.getElementById('tclock');
    if(clk){var tick2=function(){var d=new Date(Date.now()+(new Date().getTimezoneOffset()+300)*60000);clk.textContent=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);};tick2();setInterval(tick2,20000);}
    /* share buttons */
    document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-share]');if(!b)return;var url=location.href.split('#')[0],t=document.title;
      if(navigator.share){navigator.share({title:t,url:url}).catch(function(){});}
      else if(navigator.clipboard){navigator.clipboard.writeText(url).then(function(){var o=b.textContent;b.textContent=T('copied');setTimeout(function(){b.innerHTML=b.__h;},1800);});b.__h=b.innerHTML;}});
    /* Google map: opens by itself when the guest accepted all, otherwise after a tap */
    var mb=document.getElementById('mapBox'), openMap=function(){
      if(!mb||mb.querySelector('iframe'))return;
      var f=document.createElement('iframe');f.title=T('map_h');f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';f.allowFullscreen=true;
      f.src='https://www.google.com/maps?q=4.4336589,72.9604679&z=16&hl='+LANG+'&output=embed';
      document.addEventListener('securitypolicyviolation',function(e){if(/frame-src|child-src/.test(e.violatedDirective)){f.remove();mb.classList.remove('on');mb.classList.add('no');}});
      mb.classList.add('on');mb.appendChild(f);};
    if(mb){document.getElementById('mapShow').addEventListener('click',openMap);if(store.get('lagana-consent')==='all')openMap();}
    /* privacy notice */
    var ck=null;
    if(!store.get('lagana-consent')){
      ck=document.createElement('section');ck.className='ck';ck.setAttribute('role','dialog');ck.setAttribute('aria-live','polite');ck.setAttribute('aria-label',T('ck_t'));
      ck.innerHTML='<div class="ck-ic" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 9 9 4 4 0 0 1-5-5 4 4 0 0 1-4-4z"/><circle cx="8.5" cy="11" r="1"/><circle cx="12" cy="16" r="1"/><circle cx="15.5" cy="13" r="1"/></svg></div><div class="ck-tx"><b data-i18n="ck_t">'+T('ck_t')+'</b><p data-i18n="ck_p">'+T('ck_p')+'</p></div><div class="ck-act"><button type="button" class="btn btn-line btn-sm" data-ck="essential" data-i18n="ck_essential">'+T('ck_essential')+'</button><button type="button" class="btn btn-green btn-sm" data-ck="all" data-i18n="ck_accept">'+T('ck_accept')+'</button></div>';
      document.body.appendChild(ck);requestAnimationFrame(function(){ck.classList.add('in');});
      $$('[data-ck]',ck).forEach(function(b){b.addEventListener('click',function(){var v=b.getAttribute('data-ck');store.set('lagana-consent',v);if(v==='all'){store.set('lagana-lang',LANG);openMap();}ck.classList.remove('in');setTimeout(function(){ck.remove();ck=null;if(pending)maybeOffer('after-consent');},350);});});
    }
    /* direct-booking offer, once per visit: after 8 seconds on computers and tablets, even while the privacy notice is open; after 15 on phones */
    var desk=function(){return window.matchMedia('(min-width:761px)').matches;};
    var pending=false, shown=store.get('lagana-offer',true);
    /* never interrupt a guest who is at the booking form or has started it */
    var bf=document.getElementById('bookForm'), started=false;
    if(bf)['input','change','click'].forEach(function(n){bf.addEventListener(n,function(){started=true;});});
    var atForm=function(){if(!bf)return false;if(started)return true;var r=bf.getBoundingClientRect();return r.top<window.innerHeight*.85&&r.bottom>0;};
    var busy=function(){return atForm()||modal.open||lb.open||(document.getElementById('cbPanel')&&!document.getElementById('cbPanel').hidden)||document.querySelector('.hdr.open')||document.activeElement&&/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName);};
    var dp=document.createElement('dialog');dp.className='offer';dp.setAttribute('aria-labelledby','dpTitle');document.body.appendChild(dp);
    var book=PAGE==='home'?'#contact':'index.html#contact';
    var tk='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
    var tkFine='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
    var fill=function(){dp.innerHTML='<button class="m-x offer-x" type="button" aria-label="'+esc(T('close'))+'">'+ic('x',16)+'</button>'
      +'<div class="offer-ph"><img src="img/offer-garden.jpg" alt="" width="900" height="675"></div>'
      +'<div class="offer-in"><h2 id="dpTitle">'+T('dp_h')+'</h2><p>'+T('dp_p')+'</p>'
      +'<div class="offer-cta"><a class="btn btn-rust" href="'+book+'" data-go>'+T('nav_book')+'</a></div>'
      +'<button type="button" class="offer-later">'+T('dp_later')+'</button></div>';
      $('.m-x',dp).addEventListener('click',function(){dp.close();});$('.offer-later',dp).addEventListener('click',function(){dp.close();});$('[data-go]',dp).addEventListener('click',function(){dp.close();});};
    dp.addEventListener('click',function(e){if(e.target===dp)dp.close();});
    dp.addEventListener('close',function(){document.documentElement.style.overflow='';});
    var maybeOffer=function(){if(shown)return;if((ck&&!desk())||busy()){pending=true;setTimeout(function(){if(!shown&&(!ck||desk())&&!busy())maybeOffer();},desk()?3000:6000);return;}
      shown='1';store.set('lagana-offer','1',true);fill();document.documentElement.style.overflow='hidden';dp.setAttribute('tabindex','-1');dp.showModal();dp.focus({preventScroll:true});dp.scrollTop=0;};
    setTimeout(function(){maybeOffer('timer');},desk()?8000:15000);
    sc();
  })();

  /* ===== motion: photos open softly, wide photos drift, a boat sails the route, waves above the footer ===== */
  (function(){
    if(reduce||!('IntersectionObserver' in window))return;
    var root=document.documentElement;root.classList.add('mo');
    var FR='.jrow > *,.card .ph,.way .ph,.place .ph,.split-media,.collage,.wed-ph,.pano,.cta,#gallery-grid > button,.reel';
    var show=function(el){if(el._mo)return;el._mo=1;var go=function(){el.classList.add('mo-in');};
      var im=el.querySelector('img');if(!im||im.complete){go();return;}
      im.addEventListener('load',go,{once:true});im.addEventListener('error',go,{once:true});setTimeout(go,900);};
    addEventListener('beforeprint',function(){$$('.mo-f,.mo-h').forEach(function(el){el.classList.add('mo-in');});});
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var id=sec(e.target);if(id)setTimeout(function(){seen[id]=1;},400);
      e.target.style.setProperty('--d',Math.max(0,Math.min(.26,e.boundingClientRect.left/innerWidth*.3)).toFixed(2)+'s');show(e.target);});},{rootMargin:'0px 0px 2% 0px'});
    var hio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){hio.unobserve(e.target);e.target.classList.add('mo-in');}});},{rootMargin:'0px 0px -6% 0px'});
    var seen={},sec=function(el){var x=el.closest('section');return x&&x.id;};
    var scan=function(){$$(FR).forEach(function(el){if(!el._ms){el._ms=1;if(seen[sec(el)]){el.classList.add('mo-in','mo-still');return;}el.classList.add('mo-f');io.observe(el);}});
      $$('main h2,main .head .lead').forEach(function(el){if(!el._ms&&!el.closest('dialog')){el._ms=1;el.classList.add('mo-h');hio.observe(el);}});};
    scan();var q=0;new MutationObserver(function(){if(!q){q=1;requestAnimationFrame(function(){q=0;scan();});}}).observe(document.getElementById('main')||document.body,{childList:true,subtree:true});

    /* the boat on the way from the airport */
    var route=document.getElementById('route'),sea=route&&route.querySelector('.rt-sea'),boat,trail,line,len=0,pos=0;
    var draw=function(){if(!sea)return;var w=sea.clientWidth,h=sea.clientHeight,y=h*.8,en=route.querySelectorAll('.rt-end'),x0=en[0].firstElementChild.getBoundingClientRect(),x1=en[1].firstElementChild.getBoundingClientRect(),sr=sea.getBoundingClientRect(),rl=root.dir==='rtl',
      a0=rl?sr.right-(x0.left+x0.width/2):x0.left+x0.width/2-sr.left,a1=w-(rl?(x1.left+x1.width/2)-sr.left:sr.right-(x1.left+x1.width/2)),d='M'+a0+' '+y+'C'+w*.28+' '+h*-.02+' '+w*.72+' '+h*-.02+' '+a1+' '+y;
      sea.innerHTML='<svg width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><path class="rt-dots" d="'+d+'"/><path class="rt-done" d="'+d+'"/><circle class="rt-dot" cx="'+a0+'" cy="'+y+'" r="5"/><circle class="rt-dot" cx="'+a1+'" cy="'+y+'" r="5"/><g class="rt-boat"><g class="rt-bob"><path fill="#fff" stroke="#17506F" stroke-width="1.8" stroke-linejoin="round" d="M-14-11h17l7 9h-26z"/><path fill="#17506F" d="M-10-8h4v4h-4zM-4-8h4v4h-4zM2-8l3.500 4H2z"/><path fill="#17506F" d="M-25-2h51c-3 7-8 11-15 11h-31c-3 0-5-5-5-11z"/><path stroke="#CFAA5B" stroke-width="1.800" d="M-23 2.500h45"/></g></g></svg>';
      line=sea.querySelector('.rt-dots');trail=sea.querySelector('.rt-done');boat=sea.querySelector('.rt-boat');len=line.getTotalLength();trail.style.strokeDasharray=len;place();};
    var place=function(){if(!boat)return;var a=line.getPointAtLength(len*pos),b=line.getPointAtLength(Math.min(len,len*pos+3)),c=line.getPointAtLength(Math.max(0,len*pos-3));
      boat.setAttribute('transform','translate('+a.x.toFixed(1)+' '+(a.y-7).toFixed(1)+') rotate('+(Math.atan2(b.y-c.y,b.x-c.x)*57.3*.55).toFixed(1)+')');trail.style.strokeDashoffset=len*(1-pos);};

    if(route)new IntersectionObserver(function(es){es.forEach(function(e){route.classList.toggle('rt-on',e.isIntersecting);});}).observe(route);

    /* wide photos drift a little while the page moves */
    var wide=$$('.pano,.cta').map(function(f){return {f:f,i:f.querySelector('img')};}).filter(function(o){return o.i;});
    wide.forEach(function(o){o.f.classList.add('mo-w');});
    var busy=0,frame=function(){busy=0;var h=innerHeight,more=0;
      wide.forEach(function(o){var r=o.f.getBoundingClientRect();if(r.bottom<0||r.top>h)return;
        o.i.style.translate='0 '+(((r.top+r.height/2)-h/2)/(h+r.height)*-6).toFixed(2)+'%';});
      if(boat){var r=route.getBoundingClientRect();if(r.top<h&&r.bottom>0){var to=Math.max(0,Math.min(1,(h*.92-r.top)/(h*.62)));pos+=(to-pos)*.09;if(Math.abs(to-pos)<.002)pos=to;else more=1;place();}}
      if(more)tick();},
      tick=function(){if(!busy){busy=1;requestAnimationFrame(frame);}};
    addEventListener('scroll',tick,{passive:true});var rw=0;addEventListener('resize',function(){if(innerWidth!==rw){rw=innerWidth;draw();}tick();});
    rw=innerWidth;draw();tick();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(draw);addEventListener('load',draw);

    /* two slow waves above the footer */
    var ft=$('.ftr');if(ft){var wave=function(y,a){var d='M0 '+y,x;for(x=0;x<2400;x+=300)d+='q75 '+-a+' 150 0t150 0';return d+'V60H0z';},w=document.createElement('div');w.className='ftr-sea';w.setAttribute('aria-hidden','true');
      w.innerHTML='<svg viewBox="0 0 2400 60" preserveAspectRatio="none"><path d="'+wave(26,20)+'"/></svg><svg viewBox="0 0 2400 60" preserveAspectRatio="none"><path d="'+wave(36,18)+'"/></svg>';ft.insertBefore(w,ft.firstChild);
      new IntersectionObserver(function(es){w.classList.toggle('on',es[es.length-1].isIntersecting);}).observe(w);}
  })();
})();
