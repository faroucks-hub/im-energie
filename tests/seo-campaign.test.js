const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { URL, URLSearchParams } = require('node:url');

const host = 'https://www.im-energie.com';
const pages = ['index.html', 'about.html', 'solutions.html', 'expertise.html', 'projects.html', 'catalogue.html', 'contact.html', 'ups-industriels.html', 'industrial-ups.html'];
const sitemap = fs.readFileSync('sitemap.xml', 'utf8');
const descriptions = new Set(), titles = new Set();
for (const page of pages) {
  const html = fs.readFileSync(page, 'utf8');
  const head = html.split('</head>')[0];
  const url = host + (page === 'index.html' ? '/' : '/' + page);
  const canonical = [...head.matchAll(/<link rel="canonical" href="([^"]+)">/g)];
  assert.deepEqual(canonical.map(m => m[1]), [url], page + ': canonical');
  const description = head.match(/<meta name="description" content="([^"]+)">/);
  const title = head.match(/<title>([^<]+)<\/title>/);
  assert(description && title, page + ': descriptive metadata');
  assert(!descriptions.has(description[1]) && !titles.has(title[1]), page + ': unique title+description');
  descriptions.add(description[1]); titles.add(title[1]);
  assert(head.includes('<meta property="og:url" content="' + url + '">'));
  assert(head.includes('<meta property="og:title"'));
  assert(head.includes('<meta property="og:description"'));
  assert(head.includes('<meta name="twitter:card" content="summary_large_image">'));
  const image = head.match(/<meta property="og:image" content="([^"]+)">/)[1];
  assert(fs.existsSync(new URL(image).pathname.slice(1)), page + ': real OG image');
  assert(sitemap.includes('<loc>' + url + '</loc>'));
  assert.equal([...html.matchAll(/js\/ime-leads\.js\?v=592/g)].length, 1, page + ': cache-busting');
}
assert.equal([...sitemap.matchAll(/<loc>/g)].length, pages.length);
assert(!sitemap.includes('https://im-energie.com/'));
assert(fs.readFileSync('robots.txt', 'utf8').includes('Sitemap: ' + host + '/sitemap.xml'));
const homepage = fs.readFileSync('index.html', 'utf8');
const org = JSON.parse(homepage.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1]);
assert.equal(org['@type'], 'Organization');
assert.equal(org.url, host + '/');
for (const page of ['ups-industriels.html','industrial-ups.html']) {
  const h = fs.readFileSync(page, 'utf8');
  assert(h.includes('hreflang="fr" href="' + host + '/ups-industriels.html"'));
  assert(h.includes('hreflang="en" href="' + host + '/industrial-ups.html"'));
}

const script = fs.readFileSync('js/ime-leads.js', 'utf8');
const qualified = { score:100, lead_type:'Project', besoin:'UPS 40 kVA', famille:'UPS', company:'Test interne', name:'Test', email:'test@example.com', message:'Demande de test', country:'Côte d’Ivoire' };
const store = () => {
  const data = new Map();
  return { getItem: k => data.get(k) || null, setItem:(k,v)=>data.set(k,v), removeItem:k=>data.delete(k) };
};
function runtime(url, storage) {
  const calls = [];
  const context = {
    console, URLSearchParams,
    location: new URL(url),
    document: {readyState:'complete', querySelector:()=>null, querySelectorAll:()=>[]},
    sessionStorage: storage, crypto:{randomUUID:()=> '10000000-0000-4000-8000-000000000001'},
    fetch:async (_, options) => {calls.push(JSON.parse(options.body).p);return {ok:true,json:async()=>({status:'ok'})};},
    IME_SUPABASE:{url:'https://example.supabase.co',anonKey:'test-anon'},
    LancinetIA:{getLeadSnapshot:()=>qualified}
  };
  context.window=context;
  vm.runInNewContext(script, context);
  return { context, calls };
}
// Exercise the actual website submit handler with a minimal DOM fixture and a
// fake file upload/RPC, using the same URL reached from the product CTA.
function contactRuntime(url, storage, lang) {
  const calls=[], handlers={}, attrs={};
  const node = (name, value='') => ({
    name, value, style:{}, files:[], innerHTML:'Send',
    getAttribute:()=>null, setAttribute(){}, addEventListener(){}, setCustomValidity(){},
    parentNode:{insertBefore(){}}
  });
  const name=node('name','Test interne'), company=node('company','Test uniquement'), email=node('email','qa-seo@example.com');
  const phone=node('phone'), code=node('phone_code','+225'), country=node('country','Côte d’Ivoire'), type=node('project_type','UPS industriel');
  const ta=node('message','Demande fictive de test UPS 40 kVA.'), file=node('attachment'), button=node('submit'), hp=node('website'), status=node('status');
  const fields={
    'input[name="name"]':name,'input[name="company"]':company,'input[name="email"]':email,'input[name="phone"]':phone,
    '.contact-premium-phone-code':code,'select[name="country"]':country,'select[name="project_type"]':type,
    '#contactMessage, textarea[name="message"], textarea':ta,'#contactMessage, textarea':ta,
    '#fileAttachment, input[type="file"]':file,'input[name="website"]':hp,
    'button[type="submit"]':button,'[data-ime-lead-status]':status
  };
  const form={
    querySelector: sel=>fields[sel]||null,
    querySelectorAll: sel=>sel==='input'?[name,company,email,phone,file]:sel==='select'?[code,country,type]:[],
    getAttribute:k=>attrs[k], setAttribute:(k,v)=>{attrs[k]=v;}, appendChild(){},
    addEventListener:(kind,handler)=>{handlers[kind]=handler;}, reset(){}, reportValidity(){}
  };
  const context={
    console, URLSearchParams, location:new URL(url), sessionStorage:storage,
    document:{readyState:'complete',documentElement:{lang},querySelector:sel=>sel==='.contact-v116-form'?form:null,createElement:()=>node('created')},
    crypto:{randomUUID:()=> '10000000-0000-4000-8000-000000000002'},
    FormData:class{append(){}},
    IME_SUPABASE:{url:'https://example.supabase.co',anonKey:'test-anon'},
    fetch:async (url, options)=>{
      if(url.includes('/functions/v1/lancinet-attachment')){
        calls.push({type:'file'});
        return {ok:true,json:async()=>({path:'test-only/mock.pdf'})};
      }
      calls.push({type:'lead',payload:JSON.parse(options.body).p});
      return {ok:true,json:async()=>({status:'ok'})};
    }
  };
  context.window=context;
  vm.runInNewContext(script,context);
  assert.equal(typeof handlers.submit,'function');
  file.files=[{name:'test-only.pdf',size:1024,lastModified:1}];
  return {calls,status,submit:()=>handlers.submit({preventDefault(){}})};
}
async function message(runtime) {
  assert((await runtime.context.IMELeadCapture.captureLancinetMessage('confirm_lead','Transmission',[])).ok);
  assert.equal(runtime.calls.length, 1);
  assert.equal(runtime.calls[0].source, 'lancinet');
  return runtime.calls[0].message;
}
(async () => {
  const storage = store();
  const landing = runtime(host + '/ups-industriels.html?utm_source=linkedin&utm_medium=organic&utm_campaign=ups_40kva&email=private%40example.com',storage);
  assert.equal(landing.calls.length,0, 'landing sends nothing');
  const msg = await message(runtime(host + '/contact.html?type=industrial-ups', storage));
  assert(msg.includes('Campagne : utm_source=linkedin · utm_medium=organic · utm_campaign=ups_40kva'));
  assert(!msg.includes('private@example.com'));
  runtime(host + '/projects.html?utm_source=facebook&utm_campaign=case_studies',storage);
  for (const [lang, page, campaignSource, campaign] of [
    ['fr','ups-industriels.html','linkedin','ups_fr'],
    ['en','industrial-ups.html','facebook','ups_en']
  ]) {
    const session=store();
    runtime(host + '/' + page + '?utm_source=' + campaignSource + '&utm_medium=organic&utm_campaign=' + campaign,session);
    const productHTML=fs.readFileSync(page,'utf8');
    const cta=productHTML.match(/<a class="btn primary" href="([^"]+)"[^>]*>/)[1].replaceAll('&amp;','&');
    const target=new URL(cta,host+'/');
    assert.equal(target.pathname,'/contact.html');
    assert.equal(target.searchParams.get('lang'),lang);
    assert(!target.searchParams.has('utm_source'),'actual CTA does not repeat attribution');
    const visit=contactRuntime(target.href,session,lang);
    await visit.submit();
    assert.deepEqual(visit.calls.map(c=>c.type),['file','lead']);
    const payload=visit.calls[1].payload;
    assert.equal(payload.source,'website');
    assert(payload.message.includes('Campagne : utm_source='+campaignSource+' · utm_medium=organic · utm_campaign='+campaign));
    assert(payload.message.includes('test-only/mock.pdf'));
    assert(visit.status.textContent.includes(lang==='en'?'Your request was sent.':'Votre demande a bien été envoyée.'));
  }
  const replacement = await message(runtime(host + '/contact.html',storage));
  assert(replacement.includes('utm_source=facebook · utm_campaign=case_studies'));
  assert(!replacement.includes('utm_medium=organic'));
  runtime(host + '/?utm_source=foo%40example.com&utm_campaign=' + 'a'.repeat(65),storage);
  assert(!(await message(runtime(host + '/contact.html',storage))).includes('Campagne :'));
  const unavailable = {getItem(){throw Error('blocked')},setItem(){throw Error('blocked')},removeItem(){throw Error('blocked')}};
  assert((await message(runtime(host + '/contact.html?utm_source=instagram', unavailable))).includes('utm_source=instagram'));
  assert(!(await message(runtime(host + '/contact.html',unavailable))).includes('Campagne :'));
  const corrupt = store(); corrupt.setItem('ime_campaign_v1', '{"utm_source":"bad@email.com","utm_medium":"organic","utm_campaign":123}');
  const recovered = await message(runtime(host + '/contact.html',corrupt));
  assert(recovered.includes('Campagne : utm_medium=organic'));
  assert(!recovered.includes('bad@email.com'));
  assert(!(await message(runtime(host + '/contact.html',store()))).includes('Campagne :'));
  console.log('SEO metadata + session-only campaign attribution: tests OK');
})().catch(e => {console.error(e); process.exitCode=1;});
