/* Makes the language pages (ru.html, ru-experiences.html ...) and sitemap.xml from the English pages.
   Run after changing any page or translation:  node tools/build.js   (no installs needed) */
const fs=require('fs'),path=require('path');
process.chdir(path.join(__dirname,'..'));
global.window={};require(path.resolve('assets/js/i18n.js'));
const I=window.LS_I18N,LANGS=window.LS_LANGS.map(l=>l[0]),SITE='https://www.laganamaldives.com/';
const PAGES={home:'index.html',experiences:'experiences.html',thoddoo:'thoddoo.html'};
const LOCALE={en:'en_GB',ru:'ru_RU',es:'es_ES',sk:'sk_SK',de:'de_DE',it:'it_IT',ar:'ar_AR'};
const file=(f,l)=>l==='en'?f:f==='index.html'?l+'.html':l+'-'+f;
const url=(f,l)=>SITE+(l==='en'&&f==='index.html'?'':file(f,l));
const esc=s=>s.replace(/&(?!\w+;)/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const plain=s=>s.replace(/<\/p>\s*<p>/g,' ').replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&nbsp;/g,' ').trim();
const alts=f=>LANGS.map(l=>`<link rel="alternate" hreflang="${l}" href="${url(f,l)}">`).join('')+`<link rel="alternate" hreflang="x-default" href="${url(f,'en')}">`;
for(const [page,f] of Object.entries(PAGES)){
  let en=fs.readFileSync(f,'utf8').replace(/\n<!-- languages -->.*(?=\n)/,'');
  en=en.replace(/(<link rel="canonical"[^>]*>)/,(m)=>m+'\n<!-- languages -->'+alts(f));
  fs.writeFileSync(f,en);
  for(const l of LANGS){if(l==='en')continue;
    const D=I[l],T=k=>D[k]!=null&&D[k]!==''?D[k]:I.en[k],[title,desc]=D.seo[page];
    let h=en.replace('<html lang="en">',`<html lang="${l}" dir="${l==='ar'?'rtl':'ltr'}" data-page-lang="${l}">`);
    h=h.replace(/<title>[\s\S]*?<\/title>/,()=>`<title>${esc(title)}</title>`);
    h=h.replace(/(<meta (?:name|property)="(?:og:|twitter:)?title" content=")[^"]*/g,(m,a)=>a+esc(title));
    h=h.replace(/(<meta (?:name|property)="(?:og:|twitter:)?description" content=")[^"]*/g,(m,a)=>a+esc(desc));
    h=h.replace(/(<link rel="canonical" href="|<meta property="og:url" content=")[^"]*/g,(m,a)=>a+url(f,l));
    h=h.replace(/(<meta property="og:locale" content=")[^"]*/,(m,a)=>a+LOCALE[l]);
    h=h.replace(/(<(\w+)[^>]*\sdata-i18n="([^"]+)"[^>]*>)([\s\S]*?)(<\/\2>)/g,(m,open,tag,k,body,close)=>open+T(k)+close);
    for(const [a,b] of [['ph','placeholder'],['aria','aria-label'],['alt','alt']])
      h=h.replace(new RegExp(`<[^>]*\\sdata-i18n-${a}="([^"]+)"[^>]*>`,'g'),(m,k)=>m.replace(new RegExp(`(\\s${b}=")[^"]*`),(x,p)=>p+esc(T(k))));
    h=h.replace(/href="(index|experiences|thoddoo)\.html/g,(m,p)=>`href="${file(p+'.html',l)}`);
    h=h.replace(/\n?<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,(m,j)=>{const d=JSON.parse(j);
      if(d['@type']==='FAQPage')d.mainEntity=d.mainEntity.map((q,i)=>({'@type':'Question',name:plain(T(`faq${i+1}_q`)),acceptedAnswer:{'@type':'Answer',text:plain(T(`faq${i+1}_a`))}}));
      else if(d['@type']==='BreadcrumbList'){d.itemListElement[0].name='Lagana Stay';d.itemListElement[0].item=url('index.html',l);d.itemListElement[1].name=plain(T(page==='thoddoo'?'nav_thoddoo':'nav_exp'));d.itemListElement[1].item=url(f,l);}
      else if(d['@type']==='Hotel')d.description=desc;
      else return '';
      if(d['@type']==='FAQPage')d.inLanguage=l;
      return `\n<script type="application/ld+json">${JSON.stringify(d)}</script>`;});
    fs.writeFileSync(file(f,l),h);
  }
}
const IMG={home:['room-double','room-double-view','room-veranda','stay-garden-path','stay-breakfast'],experiences:['exp/manta','exp/turtle','exp/whale-shark','exp/sandbank'],thoddoo:['sunset','papaya','harbour','banyan','palm-avenue']};
const today=new Date().toISOString().slice(0,10);let x='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';
for(const [page,f] of Object.entries(PAGES))for(const l of LANGS)x+=`  <url><loc>${url(f,l)}</loc><lastmod>${today}</lastmod>${alts(f).replace(/<link /g,'<xhtml:link ').replace(/">/g,'"/>')}${IMG[page].map(i=>`<image:image><image:loc>${SITE}img/${i}.jpg</image:loc></image:image>`).join('')}</url>\n`;
fs.writeFileSync('sitemap.xml',x+'</urlset>\n');
console.log('Built',Object.keys(PAGES).length*(LANGS.length-1),'language pages and sitemap.xml');
