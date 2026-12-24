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
const SRC=fs.readFileSync('assets/js/site.js','utf8'),list=n=>eval(SRC.match(new RegExp('var '+n+'=(\\[[\\s\\S]*?\\n  \\]);'))[1]),XP=list('XP'),ATTR=list('ATTR');
const say=(x,k,l)=>Object.assign({},x,(I[l][k]||{})[x.id]);
const items=(page,l)=>({'@context':'https://schema.org','@type':'ItemList',name:plain((I[l][page==='experiences'?'xp_h1':'attr_h2'])||I.en[page==='experiences'?'xp_h1':'attr_h2']),numberOfItems:(page==='experiences'?XP:ATTR).length,inLanguage:undefined,
  itemListElement:(page==='experiences'?XP:ATTR).map((x,i)=>{const t=say(x,page==='experiences'?'xp':'attr',l);return {'@type':'ListItem',position:i+1,item:Object.assign({'@type':page==='experiences'?'TouristTrip':'TouristAttraction',name:t.title,description:t.desc,image:SITE+x.img},page==='experiences'?{provider:{'@id':SITE+'#hotel'}}:{address:{'@type':'PostalAddress',addressLocality:'Thoddoo',addressCountry:'MV'}})};})});
const TAG='<!-- list -->';
const alts=f=>LANGS.map(l=>`<link rel="alternate" hreflang="${l}" href="${url(f,l)}">`).join('')+`<link rel="alternate" hreflang="x-default" href="${url(f,'en')}">`;
for(const [page,f] of Object.entries(PAGES)){
  let en=fs.readFileSync(f,'utf8').replace(/\n<!-- languages -->.*(?=\n)/,'');
  en=en.replace(/(<link rel="canonical"[^>]*>)/,(m)=>m+'\n<!-- languages -->'+alts(f));
  en=en.replace(/\n<!-- list -->.*(?=\n)/,'').replace(/<script type="application\/ld\+json">\{"@context": "https:\/\/schema.org", "@type": "ItemList"[\s\S]*?<\/script>/,'');
  if(page!=='home')en=en.replace('</head>',()=>TAG+'<script type="application/ld+json">'+JSON.stringify(items(page,'en'))+'</script>\n</head>');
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
      else if(d['@type']==='ItemList')Object.assign(d,items(page,l));
      else return '';
      if(d['@type']==='FAQPage')d.inLanguage=l;
      return `\n<script type="application/ld+json">${JSON.stringify(d)}</script>`;});
    fs.writeFileSync(file(f,l),h);
  }
}
const IMG={home:['front-garden','room-double','room-double-view','room-double-wide','room-mirror','room-veranda','room-bathroom','room-shower','room-shower-full','room-veranda-evening','room-basin-wide','stay-garden-path','stay-breakfast','stay-coconuts','pink-blossom','heron-moon','harbour-walk','sunset-boat','harbour-rocks','palm-road','beach-clouds','beach-branches','driftwood','sunset-branches','palm-swing','beach-palm','flame-tree','passion-flower','banana-farm','banana-blossom','garden-lizard','screwpine-cluster'],experiences:XP.map(x=>x.img.replace(/^img\/|\.jpg$/g,'')).concat('exp/beach-ceremony','exp/beach-family'),thoddoo:['festive-palm-avenue','festive-palm-fields','festive-beach-road','festive-light-arches','thoddoo-beach-aerial','sunset','papaya','harbour','banyan','palm-avenue','frangipani','mosque','golden-clouds','street','coconuts']};
const today=new Date().toISOString().slice(0,10);let x='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';
for(const [page,f] of Object.entries(PAGES))for(const l of LANGS)x+=`  <url><loc>${url(f,l)}</loc><lastmod>${today}</lastmod>${alts(f).replace(/<link /g,'<xhtml:link ').replace(/">/g,'"/>')}${IMG[page].map(i=>`<image:image><image:loc>${SITE}img/${i}.jpg</image:loc></image:image>`).join('')}</url>\n`;
fs.writeFileSync('sitemap.xml',x+'</urlset>\n');
console.log('Built',Object.keys(PAGES).length*(LANGS.length-1),'language pages and sitemap.xml');
