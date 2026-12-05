import { createElement } from 'react';
import { createRoot } from 'react-dom/client';

export function initSubaxisSite() {
const icon = (name, size = 16) => {
      const paths = {
        arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', check: '<path d="m5 12 4 4L19 6"/>', spark: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"/>',
        cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 9h6v6H9zM9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/>',
        code: '<path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 14"/>', image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 15-5-5L5 20"/>',
        audio: '<path d="M2 10v4m4-8v12m4-15v18m4-13v8m4-11v14m4-10v6"/>', search: '<circle cx="10.8" cy="10.8" r="6.5"/><path d="m16 16 4.5 4.5"/>',
        plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="m18 6-12 12M6 6l12 12"/>',
        lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
        globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18m0-18a14 14 0 0 0 0 18"/>',
        zap: '<path d="m13 2-3 8h7l-6 12 2-9H6l7-11Z"/>', wallet: '<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 9h18m-5 5h2"/>',
        chart: '<path d="M3 3v18h18M8 15l4-4 3 3 6-7"/>', book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22V5.5Z"/><path d="M4 17a2.5 2.5 0 0 1 2.5-2.5H20"/>',
        mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
        box: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="M3 8v9l9 5 9-5V8M12 13v9"/>',
        clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
        sliders: '<path d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M2 14h4m4-6h4m4 6h4"/>',
        user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
        cloud: '<path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 20 10a4 4 0 0 1-1 8H7Z"/>',
        help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4.3 1.7c-1 .9-1.8 1.3-1.8 2.8m0 3v.01"/>',
        shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
        refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9A7 7 0 0 1 18 6.5L20 12M4 12l2 5.5A7 7 0 0 0 18.4 15"/>',
        copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
        menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
        external: '<path d="M14 3h7v7m0-7-9 9"/><path d="M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"/>',
      };
      return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.spark}</svg>`;
    };
    const modelData = [
      {id:'qwen-coder', name:'Qwen2.5 Coder 32B', org:'Qwen', category:'Code', kind:'code', rate:.18, unit:'1M input tokens', output:.72, license:'Apache 2.0', speed:'Depends on hardware and load', limits:'Deployment configured', source:'https://huggingface.co/Qwen/Qwen2.5-Coder-32B-Instruct', description:'A code-focused model for generating, explaining, and editing code across popular languages.', featured:true, prompt:'Write a TypeScript function that groups an array of objects by a key.'},
      {id:'mistral-small', name:'Mistral Small 3.1', org:'Mistral AI', category:'Chat', kind:'chat', rate:.20, unit:'1M input tokens', output:.60, license:'Apache 2.0', speed:'Depends on hardware and load', limits:'128,000 tokens', source:'https://huggingface.co/mistralai/Mistral-Small-3.1-24B-Instruct-2503', description:'A compact instruction model for everyday assistance, extraction, and multilingual tasks.', featured:true, prompt:'Summarize this support thread into three clear next steps.'},
      {id:'flux-schnell', name:'FLUX.1 schnell', org:'Black Forest Labs', category:'Image', kind:'image', rate:.025, unit:'per image', output:null, license:'Apache 2.0', speed:'~4 steps', limits:'Text-to-image', source:'https://huggingface.co/black-forest-labs/FLUX.1-schnell', description:'A fast text-to-image model for concept art, product scenes, and visual experiments.', featured:true, prompt:'A small glass greenhouse on a windswept coast at blue hour, editorial photo.'},
      {id:'whisper-v3', name:'Whisper large-v3', org:'OpenAI', category:'Audio', kind:'audio', rate:.006, unit:'per audio minute', output:null, license:'Apache 2.0', speed:'Near real-time', limits:'Up to 30 sec per chunk', source:'https://huggingface.co/openai/whisper-large-v3', description:'Speech recognition and translation for recorded audio in many languages.', featured:true, prompt:'[audio file]'},
      {id:'llama-33', name:'Llama 3.3 70B', org:'Meta', category:'Chat', kind:'chat', rate:.45, unit:'1M input tokens', output:1.2, license:'Llama 3.3 Community', speed:'Depends on hardware and load', limits:'128,000 tokens', source:'https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct', description:'A capable multilingual model for conversation, summarization, and structured generation.', featured:false, prompt:'Explain the trade-offs between a relational database and a document store.'},
      {id:'qwen-72', name:'Qwen2.5 72B', org:'Qwen', category:'Chat', kind:'chat', rate:.40, unit:'1M input tokens', output:1.20, license:'Qwen License', speed:'Depends on hardware and load', limits:'32,768 tokens by default', source:'https://huggingface.co/Qwen/Qwen2.5-72B-Instruct', description:'A large multilingual model for complex reasoning, long-form writing, and assistant workflows.', featured:false, prompt:'Create a short project plan for migrating a small team onto a new CRM.'},
    ];
    const planData = [
      {id:'free', name:'Free trial', desc:'Try a few requests and wire up your first call.', monthly:0, annual:0, units:'$5 credits', items:['$5 in inference credits','Access to public models','Community documentation']},
      {id:'starter', name:'Starter', desc:'For side projects and early prototypes.', monthly:9, annual:7, units:'$10 included usage', items:['$10 monthly usage credit','Standard queue','One API key']},
      {id:'pro', name:'Pro', desc:'For regular workloads and small teams.', monthly:29, annual:23, units:'$35 included usage', featured:true, items:['$35 monthly usage credit','Priority queue','Five API keys','Usage analytics']},
      {id:'business', name:'Business', desc:'For teams with shared billing needs.', monthly:99, annual:79, units:'$125 included usage', items:['$125 monthly usage credit','Shared workspace','Role-based access','Invoice billing option']},
    ];
    const storage = {
      get(key, fallback) { try { const v=localStorage.getItem('subaxis:'+key); return v ? JSON.parse(v) : fallback; } catch { return fallback; } },
      set(key, value) { try { localStorage.setItem('subaxis:'+key, JSON.stringify(value)); } catch {} },
    };
    const state = { cart: storage.get('cart', []), theme: storage.get('theme', 'dark'), filter:'All', query:'', cadence:'monthly', docLang:'python', loginMode:'login', coupon:false };
    if(state.cart.some(item=>item.kind==='gpu')){state.cart=state.cart.filter(item=>item.kind!=='gpu');storage.set('cart',state.cart);}
    const controller = new AbortController();
    const main = document.getElementById('main');
    const money = (value, digits=2) => '$' + Number(value).toLocaleString('en-US', {minimumFractionDigits:digits, maximumFractionDigits:digits});
    const modelGlyph = (kind, size=17) => `<span class="model-glyph ${kind}">${icon(kind === 'image' ? 'image' : kind === 'audio' ? 'audio' : kind === 'code' ? 'code' : 'spark', size)}</span>`;
    const route = () => (location.hash.replace(/^#/, '') || 'home').replace(/^\//,'');
    const pageBase = () => route().split('/')[0];
    const toast = (message) => {
      const el = document.createElement('div'); el.className='toast'; el.innerHTML=`${icon('check',15)}<span>${escapeHtml(message)}</span>`;
      document.getElementById('toasts').appendChild(el); setTimeout(()=>el.remove(), 3100);
    };
    const escapeHtml = (s='') => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const addCart = (item) => { state.cart.push(item); storage.set('cart', state.cart); updateCartCount(); toast(`${item.name} added to your cart`); };
    const updateCartCount = () => { const el=document.getElementById('cart-count'); el.textContent=state.cart.length; el.hidden=state.cart.length===0; };
    const updateNav = () => {
      const base=pageBase(); document.querySelectorAll('[data-nav]').forEach(a=>{if(a.dataset.nav===base)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
    };
    const modelCard = (m, button=true) => `<article class="model-card">
      <div class="model-card-top">${modelGlyph(m.kind)}<span class="pill pill-green">Open weights</span></div>
      <h3><a href="#model/${m.id}">${escapeHtml(m.name)}</a></h3><div class="model-org">${escapeHtml(m.org)} · ${escapeHtml(m.category)}</div>
      <p class="model-card-desc">${escapeHtml(m.description)}</p>
      <div class="model-card-bottom"><div class="model-price">${money(m.rate, m.rate < .1 ? 3 : 2)}<small>${escapeHtml(m.unit)}</small></div>
      ${button ? `<div class="model-card-actions"><a class="text-link" href="#model/${m.id}">View details ${icon('arrow',12)}</a><button class="button button-primary button-small add-model" type="button" data-id="${m.id}" aria-label="Buy ${escapeHtml(m.name)}">Buy</button></div>` : ''}</div>
    </article>`;
    const footerMarkup = () => `<div class="container"><div class="footer-top">
      <div class="footer-brand"><a class="brand" href="#home" aria-label="Subaxis home"><img class="brand-logo" src="${import.meta.env.BASE_URL}assets/subaxis-logo.svg" alt=""><span class="brand-domain">.dev</span></a><p>Affordable hosted open-weight AI for people building useful things.</p></div>
      <div class="footer-col"><h3>Platform</h3><a href="#models">AI models</a><a href="#pricing">Pricing</a><a href="#dashboard">Dashboard</a></div>
      <div class="footer-col"><h3>Resources</h3><a href="#docs">Documentation</a><a href="#faq">FAQ</a><a href="#contact">Contact</a><a href="#about">About Subaxis</a></div>
      <div class="footer-col"><h3>Account</h3><a href="#signup">Create account</a><a href="#login">Log in</a><a href="#cart">Cart</a></div>
    </div><div class="footer-bottom"><span>© ${new Date().getFullYear()} Subaxis. Preview storefront.</span><div class="footer-legal"><a href="#terms">Terms</a><a href="#privacy">Privacy</a><a href="#refunds">Refund policy</a><span>Preview rates · checkout disabled</span></div></div></div>`;
    const homePage = () => `<div class="page">
      <section class="hero"><div class="container hero-grid"><div class="hero-copy">
        <div class="eyebrow"><span class="eyebrow-dot"></span> Affordable open-weight AI models</div>
        <h1>Run open AI models.<br><span class="gradient-text">Keep your costs low.</span></h1>
        <p class="hero-lead">Subaxis gives developers, students, and small teams affordable access to open-weight models through one simple platform.</p>
        <div class="hero-ctas" data-liquid-root><span class="glass-atmosphere" aria-hidden="true"></span><div class="hero-liquid-slot" data-liquid-button="hero"><a class="button button-primary" href="#signup">Get started ${icon('arrow',15)}</a></div><a class="button button-secondary" data-liquid-glass data-config='{"blurAmount":0.16,"refraction":0.48,"chromAberration":0.025,"edgeHighlight":0.2,"specular":0.1,"fresnel":0.9,"cornerRadius":11,"zRadius":8,"tintStrength":0.12,"shadowOpacity":0.18,"shadowSpread":10,"shadowOffsetY":3,"button":true}' href="#pricing">View pricing</a></div>
        <div class="hero-meta"><span>${icon('check',14)} No long-term commitment</span><span>${icon('check',14)} Open-weight catalog</span><span>${icon('check',14)} API-ready</span></div>
      </div><div class="terminal-wrap"><div class="terminal-glow"></div><div class="terminal" aria-label="Example model response interface">
        <div class="terminal-top"><div class="window-dots"><i></i><i></i><i></i></div><div class="terminal-top-label">${modelGlyph('code',14)} playground / completion</div><span class="terminal-live">● ready</span></div>
        <div class="terminal-body"><div class="terminal-line"><strong>model</strong> = "qwen2.5-coder-32b"</div>
          <div class="terminal-prompt">${icon('spark',14)}<p>Write a Python function that retries a request up to three times with exponential backoff.</p></div>
          <div class="terminal-response"><p><strong>Here’s a reusable version:</strong></p><p>Use a short delay that doubles after each failed attempt, then raise the final exception if all retries fail.</p><p style="color:#89b6ff;font-family:ui-monospace,monospace">def retry_request(request, attempts=3):</p><p style="font-family:ui-monospace,monospace">&nbsp;&nbsp;for attempt in range(attempts): ...</p></div>
        </div><div class="terminal-footer"><span class="mini-model">${modelGlyph('code',15)} Qwen2.5 Coder 32B</span><span class="token-count">84 tokens · 1.2s</span></div>
      </div></div></div></section>
      <div class="container trust-row"><span>A simple way to start with open-weight AI</span><div class="trust-items"><span>${icon('zap',14)} Pay for what you use</span><span>${icon('globe',14)} Open model choices</span><span>${icon('lock',14)} API access</span></div></div>
      <section class="section"><div class="container"><div class="section-head"><div><div class="section-kicker">How it works</div><h2>From model to API in three steps</h2><p>Choose a model, add a little usage, and send your first request from the SDK or playground.</p></div><a class="text-link" href="#docs">Read the quick start ${icon('arrow',14)}</a></div>
        <div class="steps-grid"><article class="step-card"><div class="step-icon">${icon('search',18)}</div><h3>Choose a model</h3><p>Browse chat, code, image, and audio models with their license and preview rate in one place.</p></article><article class="step-card"><div class="step-icon">${icon('wallet',18)}</div><h3>Pick how to pay</h3><p>Start with trial credits, use a plan, or choose a plan that matches your project.</p></article><article class="step-card"><div class="step-icon">${icon('code',18)}</div><h3>Connect your app</h3><p>Create an API key and send requests using a familiar endpoint and straightforward examples.</p></article></div>
      </div></section>
      <section class="section section-alt"><div class="container"><div class="section-head"><div><div class="section-kicker">Model catalog</div><h2>Start with a model that fits</h2><p>Explore a focused set of open-weight models for common workloads.</p></div><a class="text-link" href="#models">Browse all models ${icon('arrow',14)}</a></div><div class="model-grid">${modelData.filter(m=>m.featured).slice(0,4).map(m=>modelCard(m)).join('')}</div></div></section>
      <section class="section"><div class="container"><div class="section-head"><div><div class="section-kicker">Why Subaxis</div><h2>AI access built around your budget</h2></div></div><div class="benefit-grid"><article class="benefit-main"><span class="pill pill-blue">Usage-based access</span><h3>Put more of your budget into building.</h3><p>Start small, compare model costs, and scale usage when the project is ready. Every rate on this preview is clearly labeled as illustrative.</p><a class="text-link" href="#pricing">Compare plans ${icon('arrow',14)}</a></article><div class="benefit-list"><article class="benefit-item"><div class="step-icon">${icon('globe',17)}</div><div><h3>Open-weight options</h3><p>See each model’s license before adding it to your workflow.</p></div></article><article class="benefit-item"><div class="step-icon">${icon('zap',17)}</div><div><h3>A simple API for your workflow</h3><p>Use hosted endpoints with familiar tools and clear usage visibility.</p></div></article><article class="benefit-item"><div class="step-icon">${icon('code',17)}</div><div><h3>Made for real projects</h3><p>Get API examples, usage visibility, and keys from a single workspace.</p></div></article></div></div></div></section>
      <section class="section section-alt"><div class="container"><div class="section-head"><div><div class="section-kicker">FAQ</div><h2>Common questions</h2></div><a class="text-link" href="#faq">See all questions ${icon('arrow',14)}</a></div>${faqMarkup(3)}</div></section>
      <section class="section"><div class="container"><div class="cta-band home-cta" data-liquid-root><span class="glass-atmosphere" aria-hidden="true"></span><div><h2>Start with a model. Scale when you’re ready.</h2><p>Create a workspace and explore the Subaxis catalog.</p></div><a class="button button-primary" data-liquid-glass data-config='{"blurAmount":0.14,"refraction":0.46,"chromAberration":0.025,"edgeHighlight":0.23,"specular":0.14,"fresnel":0.95,"cornerRadius":11,"zRadius":8,"tintStrength":0.15,"shadowOpacity":0.2,"shadowSpread":12,"shadowOffsetY":3,"button":true}' href="#signup">Create your account ${icon('arrow',14)}</a></div></div></section>
    </div>`;
    const faqs = [
      ['What is Subaxis?', 'Subaxis provides affordable hosted access to open-weight AI models through a simple API. This build is a front-end preview; live inference is not connected.'],
      ['Are the prices live?', 'No. Rates and plan amounts in this preview are illustrative examples. Set final rates, taxes, billing terms, and regional availability before launch.'],
      ['Can I use the models commercially?', 'Each model has its own license. Review the linked model license and any provider terms for your use case before deploying it commercially.'],
      ['Does checkout process payments?', 'No. This preview does not collect payment details or process charges. Payment methods and a payment provider need to be configured for production.'],
      ['Can I bring my own model?', 'This preview shows a fixed catalog. A production Subaxis service could add custom endpoints or deploy-your-own-model flows when its API supports them.'],
    ];
    const faqMarkup = (limit=faqs.length) => `<div class="faq-list">${faqs.slice(0,limit).map((q,i)=>`<details class="faq-item" ${i===0&&limit===3?'open':''}><summary class="faq-question">${escapeHtml(q[0])}${icon('plus',16)}</summary><div class="faq-answer">${escapeHtml(q[1])}</div></details>`).join('')}</div>`;
    const modelsPage = () => `<div class="page page-shell"><div class="container"><div class="page-head"><div><div class="section-kicker">Catalog</div><h1>AI models</h1><p>Compare tasks, license terms, and preview rates before choosing an endpoint.</p></div><div class="page-head-side"><span class="pill pill-blue">${modelData.length} models</span></div></div>
      <div class="notice">Preview catalog and rates. Model availability, deployment limits, and final commercial terms must be confirmed before launch.</div>
      <div class="catalog-toolbar"><label class="searchbox">${icon('search',16)}<span class="sr-only">Search models</span><input id="model-search" type="search" placeholder="Search models or tasks" value="${escapeHtml(state.query)}"></label><div class="filter-row" role="group" aria-label="Filter models">${['All','Chat','Code','Image','Audio'].map(f=>`<button class="filter-chip" type="button" data-filter="${f}" aria-pressed="${state.filter===f}">${f}</button>`).join('')}</div></div>
      <div class="catalog-meta"><span id="model-result-count">Showing ${modelData.length} models</span><span>Preview rates · USD</span></div><div class="catalog-grid" id="catalog-grid"></div>
    </div></div>`;
    const renderCatalog = () => { const grid=document.getElementById('catalog-grid'); if(!grid)return; const q=state.query.toLowerCase(); const list=modelData.filter(m=>(state.filter==='All'||m.category===state.filter)&&(m.name+' '+m.org+' '+m.category+' '+m.description).toLowerCase().includes(q)); document.getElementById('model-result-count').textContent=`Showing ${list.length} of ${modelData.length} models`; grid.innerHTML=list.length?list.map(m=>modelCard(m)).join(''):'<div class="empty-state">No models match that search. Try another name or category.</div>'; };
    const detailPage = (id) => { const m=modelData.find(x=>x.id===id); if(!m)return notFoundPage(); const output=m.output?`<div class="buy-fact"><span>Output rate</span><strong>${money(m.output,2)} / 1M tokens</strong></div>`:''; return `<div class="page page-shell"><div class="container"><a class="text-link" href="#models">${icon('arrow',14)} Back to models</a><div class="details-grid mt-24"><div><div class="detail-title-row">${modelGlyph(m.kind,22)}<div><h1>${escapeHtml(m.name)}</h1><p>${escapeHtml(m.org)} · ${escapeHtml(m.category)} model</p></div></div><div class="detail-tags"><span class="pill pill-green">Open weights</span><span class="pill">${escapeHtml(m.category)}</span><a class="pill" href="${m.source}" target="_blank" rel="noopener noreferrer">${escapeHtml(m.license)} · model card ${icon('external',11)}</a></div><p class="detail-copy">${escapeHtml(m.description)} Run it through the Subaxis hosted API using a compatible OpenAI client.</p><div class="detail-points"><div class="detail-point">${icon('zap',15)} ${escapeHtml(m.speed)} · indicative</div><div class="detail-point">${icon('box',15)} ${escapeHtml(m.limits)}</div><div class="detail-point">${icon('globe',15)} License: ${escapeHtml(m.license)}</div><div class="detail-point">${icon('lock',15)} API endpoint preview</div></div><h2 class="subheading">Example request</h2><div class="code-window"><div class="code-head"><span>curl · chat completions</span><button class="text-link copy-code" type="button">Copy ${icon('copy',13)}</button></div><pre><code>curl https://api.subaxis.dev/v1/chat/completions \\
  -H "Authorization: Bearer $SUBAXIS_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"${escapeHtml(m.id)}","messages":[{"role":"user","content":"${escapeHtml(m.prompt)}"}]}'</code></pre></div><h2 class="subheading">Example input and output</h2><div class="code-window"><div class="code-head"><span>playground response</span><span>Preview</span></div><pre><code><span class="code-blue">input</span>  ${escapeHtml(m.prompt)}

<span class="code-green">output</span> A concise response generated by ${escapeHtml(m.name)}. The live model response will appear here when inference is connected.</code></pre></div></div><aside class="buy-panel"><span class="pill pill-blue">Preview rate</span><div class="price-big">${money(m.rate,m.rate<.1?3:2)}</div><div class="price-caption">${escapeHtml(m.unit)}</div><div class="buy-facts"><div class="buy-fact"><span>Model</span><strong>${escapeHtml(m.category)}</strong></div>${output}<div class="buy-fact"><span>License</span><strong>${escapeHtml(m.license)}</strong></div><div class="buy-fact"><span>Billing</span><strong>Usage based</strong></div></div><div class="detail-buy-action" data-liquid-root><span class="glass-atmosphere" aria-hidden="true"></span><button class="button button-primary add-model" data-liquid-glass data-config='{"blurAmount":0.13,"refraction":0.48,"chromAberration":0.025,"edgeHighlight":0.24,"specular":0.14,"fresnel":0.95,"cornerRadius":11,"zRadius":8,"tintStrength":0.16,"shadowOpacity":0.22,"shadowSpread":12,"shadowOffsetY":3,"button":true}' type="button" data-id="${m.id}">Add to cart ${icon('arrow',14)}</button></div><p class="fine">Preview rate only. Final billing depends on the deployed endpoint and model configuration.</p></aside></div></div></div>`; };
    const pricingPage = () => `<div class="page page-shell"><div class="container"><div class="page-head"><div><div class="section-kicker">Plans and usage</div><h1>Pricing that scales with you</h1><p>Start with a small project, then move to a plan when your usage becomes predictable.</p></div><div class="pricing-toggle" role="group" aria-label="Billing cadence"><button type="button" data-cadence="monthly" aria-pressed="${state.cadence==='monthly'}">Monthly</button><button type="button" data-cadence="annual" aria-pressed="${state.cadence==='annual'}">Annual <span class="pill pill-green">Save 20%</span></button></div></div><div class="notice">All amounts are illustrative preview rates in USD. Taxes, included credits, billing rules, and discounts need confirmation.</div><div class="plan-grid">${planData.map(p=>`<article class="plan-card ${p.featured?'featured':''}">${p.featured?'<span class="pill pill-blue">Most popular</span>':'<span class="pill">Flexible usage</span>'}<h3>${p.name}</h3><p>${p.desc}</p><div class="plan-price">${p.monthly?money(state.cadence==='annual'?p.annual:p.monthly,0):'$0'}</div><div class="plan-period">${p.monthly?(state.cadence==='annual'?'per month, billed yearly':'per month'):'to start'}</div><div class="subtle mt-24">${p.units}</div><button class="button ${p.featured?'button-primary':'button-secondary'} select-plan" type="button" data-plan="${p.id}">${p.id==='free'?'Start free trial':`Choose ${p.name}`}</button><ul class="plan-includes">${p.items.map(x=>`<li>${icon('check',13)} ${x}</li>`).join('')}</ul></article>`).join('')}</div>
      <section class="section-compact mt-32"><div class="section-head"><div><div class="section-kicker">Plan comparison</div><h2>What’s included</h2></div></div><div class="table-wrap"><table><thead><tr><th>Feature</th>${planData.map(p=>`<th>${p.name}</th>`).join('')}</tr></thead><tbody><tr><td>Monthly usage credit</td><td>$5 trial</td><td>$10</td><td>$35</td><td>$125</td></tr><tr><td>Hosted model access</td>${planData.map(()=>'<td class="check">Included</td>').join('')}</tr><tr><td>API keys</td><td>1</td><td>1</td><td>5</td><td>Team-managed</td></tr><tr><td>Invoice billing</td><td>—</td><td>—</td><td>—</td><td>Option</td></tr></tbody></table></div></section>
      <section class="section-compact"><div class="section-head"><div><div class="section-kicker">Usage estimate</div><h2>Estimate a monthly bill</h2><p>Adjust the inputs to see an example based on the preview catalog rates.</p></div></div><div class="calculator-grid"><div class="calculator"><h3>Monthly usage</h3><div class="field"><div class="range-row"><label for="calc-tokens">Input tokens per month</label><span class="range-value" id="tokens-label">10M</span></div><input id="calc-tokens" type="range" min="1" max="100" value="10"><span class="subtle">Millions of tokens</span></div><div class="field"><label for="calc-model">Model</label><select id="calc-model">${modelData.filter(m=>m.output).map(m=>`<option value="${m.id}">${escapeHtml(m.name)}</option>`).join('')}</select></div></div><div class="estimate-card"><div><span class="pill pill-blue">Estimated usage</span><div class="estimate-number" id="estimate-number">$1.80</div><div class="estimate-period">per month, before tax</div></div><p class="estimate-note">This preview estimate includes output usage at 35% of input volume. Actual charges depend on the selected model and deployed endpoint.</p></div></div></section>
    </div></div>`;
    const cartPage = () => {
      const subtotal=state.cart.reduce((sum,item)=>sum+item.total,0);
      const discount=state.coupon?subtotal*.1:0;
      const total=subtotal-discount;
      if(!state.cart.length)return '<div class="page page-shell"><div class="container"><div class="page-head"><div><div class="section-kicker">Your account</div><h1>Shopping cart</h1><p>Review your model access.</p></div></div><div class="empty-cart"><div class="step-icon">'+icon('box',19)+'</div><h2>Your cart is empty</h2><p>Add a model to see it here.</p><a class="button button-primary" href="#models">Browse models '+icon('arrow',14)+'</a></div></div></div>';
      const items=state.cart.map((item,index)=>'<article class="cart-item">'+modelGlyph(item.modelKind,17)+'<div><h3>'+escapeHtml(item.name)+'</h3><p>'+escapeHtml(item.description)+'</p></div><div class="cart-item-price">'+money(item.total)+'</div><button class="remove-button remove-cart" type="button" data-index="'+index+'" aria-label="Remove '+escapeHtml(item.name)+'">'+icon('x',15)+'</button></article>').join('');
      return '<div class="page page-shell"><div class="container"><div class="page-head"><div><div class="section-kicker">Your account</div><h1>Shopping cart</h1><p>Review the items and estimates in your order.</p></div><a class="text-link" href="#models">Continue browsing '+icon('arrow',14)+'</a></div><div class="cart-layout"><div class="cart-items">'+items+'</div><aside class="cart-summary"><h2>Order summary</h2><form id="coupon-form" class="coupon-row"><label class="sr-only" for="coupon">Coupon code</label><input id="coupon" placeholder="Coupon code" value="'+(state.coupon?'START10':'')+'"><button class="button button-quiet button-small" type="submit">Apply</button></form><div class="summary-lines"><div class="summary-line"><span>Subtotal</span><span>'+money(subtotal)+'</span></div>'+(discount?'<div class="summary-line"><span>Preview coupon</span><span>−'+money(discount)+'</span></div>':'')+'<div class="summary-line"><span>Estimated tax</span><span>Calculated at launch</span></div><div class="summary-line total"><span>Estimated total</span><span>'+money(total)+'</span></div></div><button class="button button-primary" type="button" id="checkout-preview">Review checkout '+icon('arrow',14)+'</button><div class="demo-note">Prototype checkout. Payment methods are not configured, and no payment details or charges are collected.</div></aside></div></div></div>';
    };
    const authPage = (mode) => { state.loginMode=mode; const signup=mode==='signup'; return `<div class="page auth-wrap"><div class="auth-card"><div class="auth-brand"><a class="brand" href="#home"><span class="brand-mark">${icon('box',18)}</span><span>subaxis</span></a></div><h1>${signup?'Create your account':'Welcome back'}</h1><p>${signup?'Set up a workspace to try the preview experience.':'Sign in to manage your workspace.'}</p><form id="auth-form">${signup?'<div class="field"><label for="auth-name">Name</label><input id="auth-name" name="name" autocomplete="name" required placeholder="Your name"></div>':''}<div class="field"><label for="auth-email">Work email</label><input id="auth-email" name="email" type="email" autocomplete="email" required placeholder="you@company.com"></div><div class="field"><label for="auth-password">Password</label><input id="auth-password" name="password" type="password" autocomplete="${signup?'new-password':'current-password'}" minlength="8" required placeholder="At least 8 characters"></div><button class="button button-primary" type="submit">${signup?'Create account':'Log in'} ${icon('arrow',14)}</button></form><div class="auth-divider">or</div><button type="button" class="button google-button" id="google-login"><span class="google-g">G</span> Continue with Google</button><p class="auth-switch">${signup?'Already have an account?':'New to Subaxis?'} <a class="text-link" href="#${signup?'login':'signup'}">${signup?'Log in':'Create an account'}</a></p><p class="subtle" style="text-align:center;margin:12px 0 0">Demo interface · authentication is not connected</p></div></div>`; };
    const dashboardPage = () => `<div class="page page-shell"><div class="container"><div class="dashboard-top"><div><div class="section-kicker">Workspace overview</div><h1>Good morning</h1><p>Your Subaxis usage at a glance.</p></div><button class="button button-primary" type="button" id="dash-create-key">${icon('plus',14)} Create API key</button></div><div class="notice">Dashboard data below is sample interface content. It does not reflect a live account or actual usage.</div><div class="stat-grid"><article class="stat-card"><div class="stat-card-top"><span>Current plan</span>${icon('box',15)}</div><div class="stat-value">Pro</div><div class="stat-sub">Preview account</div></article><article class="stat-card"><div class="stat-card-top"><span>Credits remaining</span>${icon('wallet',15)}</div><div class="stat-value">$24.80</div><div class="stat-sub">of $35.00 monthly credit</div></article><article class="stat-card"><div class="stat-card-top"><span>Requests this month</span>${icon('chart',15)}</div><div class="stat-value">18,420</div><div class="stat-sub">Across 3 models</div></article><article class="stat-card"><div class="stat-card-top"><span>Active API keys</span>${icon('lock',15)}</div><div class="stat-value" id="key-count">2</div><div class="stat-sub">Rotate keys regularly</div></article></div><div class="dashboard-grid"><section class="dash-panel"><div class="dash-panel-head"><h2>Token usage</h2><select aria-label="Chart time range"><option>Last 30 days</option><option>Last 7 days</option></select></div><svg class="chart" viewBox="0 0 620 180" role="img" aria-label="Sample chart showing token usage over thirty days"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#6ea8ff" stop-opacity=".23"/><stop offset="1" stop-color="#6ea8ff" stop-opacity="0"/></linearGradient></defs><path class="chart-grid" d="M40 22H610M40 63H610M40 104H610M40 145H610"/><path class="chart-fill" d="M40 140 C70 135 79 121 98 127 S132 108 151 116 S182 96 202 107 S234 84 252 93 S280 76 302 88 S332 55 351 71 S379 62 399 70 S428 42 449 58 S478 37 496 53 S529 30 548 47 S580 23 610 28 L610 145H40Z"/><path class="chart-line" d="M40 140 C70 135 79 121 98 127 S132 108 151 116 S182 96 202 107 S234 84 252 93 S280 76 302 88 S332 55 351 71 S379 62 399 70 S428 42 449 58 S478 37 496 53 S529 30 548 47 S580 23 610 28"/></svg><div class="chart-labels"><span>Nov 6</span><span>Nov 13</span><span>Nov 20</span><span>Nov 27</span><span>Dec 5</span></div></section><section class="dash-panel"><div class="dash-panel-head"><h2>API keys</h2><a href="#docs" class="text-link">Docs ${icon('arrow',13)}</a></div><p class="subtle">Use a key in your server environment. Keys shown here are for preview only.</p><div class="api-key-row"><code class="api-key-value" id="api-key-value">sk-subaxis-demo-••••••••••••</code><button class="icon-button" id="reveal-key" type="button" aria-label="Reveal demo API key">${icon('lock',15)}</button><button class="icon-button" id="copy-key" type="button" aria-label="Copy API key">${icon('copy',15)}</button></div><div class="api-key-controls"><button class="button button-quiet button-small" id="rotate-key" type="button">Rotate key</button><a class="button button-quiet button-small" href="#docs">Quick start</a></div></section></div><section class="dash-panel mt-24"><div class="dash-panel-head"><h2>Recent billing activity</h2><a class="text-link" href="#pricing">Manage plan ${icon('arrow',13)}</a></div><div class="table-wrap billing-table"><table><thead><tr><th>Description</th><th>Date</th><th>Status</th><th>Amount</th></tr></thead><tbody><tr><td>Monthly Pro preview</td><td>Dec 1, 2026</td><td><span class="pill pill-green">Paid</span></td><td>$29.00</td></tr><tr><td>Qwen2.5 Coder usage</td><td>Nov 28, 2026</td><td><span class="pill">Usage</span></td><td>$4.21</td></tr></tbody></table></div></section></div></div>`;
    const docsPage = () => `<div class="page page-shell"><div class="container"><div class="page-head"><div><div class="section-kicker">Developer resources</div><h1>Documentation</h1><p>Make your first request with an API key and a compatible client.</p></div><span class="pill pill-blue">API preview</span></div><div class="docs-layout"><nav class="docs-sidebar" aria-label="Documentation sections"><button type="button" data-doc-target="doc-quickstart" aria-current="page">Quick start</button><button type="button" data-doc-target="doc-auth">Authentication</button><button type="button" data-doc-target="doc-chat">Chat completions</button><button type="button" data-doc-target="doc-image">Image generation</button><button type="button" data-doc-target="doc-audio">Audio transcription</button><button type="button" data-doc-target="doc-limits">Errors and limits</button></nav><article class="docs-content"><h2 id="doc-quickstart">Quick start</h2><p>Subaxis is designed around a familiar API shape. Create a key in your dashboard, choose a model, then send a request from your application. The endpoint below is a preview route and is not connected to a live API.</p><h3 id="doc-auth">1. Create an API key</h3><p>Open the <a class="text-link" href="#dashboard">dashboard ${icon('arrow',12)}</a> and create a key for your project. Store it in an environment variable; do not put secrets in browser code.</p><h3 id="doc-chat">2. Send a chat completion</h3><div class="docs-tabs" role="tablist" aria-label="Code language"><button type="button" data-doc-lang="python" aria-pressed="${state.docLang==='python'}">Python</button><button type="button" data-doc-lang="javascript" aria-pressed="${state.docLang==='javascript'}">JavaScript</button><button type="button" data-doc-lang="curl" aria-pressed="${state.docLang==='curl'}">cURL</button></div><div class="code-window"><div class="code-head"><span id="docs-code-label">${state.docLang==='python'?'quickstart.py':state.docLang==='javascript'?'quickstart.mjs':'terminal'}</span><button class="text-link copy-docs" type="button">Copy ${icon('copy',13)}</button></div><pre><code id="docs-code">${docsCode()}</code></pre></div><h3 id="doc-image">Image generation</h3><p>For image tasks, choose FLUX.1 schnell from the catalog. Confirm the request schema and image output limits for the deployed endpoint before launch.</p><h3 id="doc-audio">Audio transcription</h3><p>For speech recognition, choose Whisper large-v3. Confirm accepted audio formats, duration limits, and transcription options for the deployed endpoint.</p><h3>3. Choose a model</h3><p>Pass a catalog model ID such as <code class="inline-code">qwen-coder</code>. Review the model page for license information, request limits, and preview pricing.</p><h3 id="doc-limits">Errors and limits</h3><p>Request limits, queue behavior, status codes, and retry guidance depend on the final API implementation. Publish those details alongside live service monitoring before launch.</p><div class="notice mt-24">Production launch checklist: configure the API base URL, authentication, rate limits, billing and payment processor, then replace sample dashboard data.</div></article></div></div></div>`;
    const docsCode = () => state.docLang==='javascript' ? `import OpenAI from "openai";\n\nconst client = new OpenAI({\n  baseURL: "https://api.subaxis.dev/v1",\n  apiKey: process.env.SUBAXIS_API_KEY,\n});\n\nconst response = await client.chat.completions.create({\n  model: "qwen-coder",\n  messages: [{ role: "user", content: "Hello" }],\n});\n\nconsole.log(response.choices[0].message.content);` : state.docLang==='curl' ? `curl https://api.subaxis.dev/v1/chat/completions \\\n  -H "Authorization: Bearer $SUBAXIS_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d '{"model":"qwen-coder","messages":[{"role":"user","content":"Hello"}]}'` : `import os\nfrom openai import OpenAI\n\nclient = OpenAI(\n    base_url="https://api.subaxis.dev/v1",\n    api_key=os.environ["SUBAXIS_API_KEY"],\n)\n\nresponse = client.chat.completions.create(\n    model="qwen-coder",\n    messages=[{"role": "user", "content": "Hello"}],\n)\n\nprint(response.choices[0].message.content)`;
    const aboutPage = () => `<div class="page page-shell"><div class="container"><div class="page-head"><div><div class="section-kicker">About</div><h1>AI access for smaller teams</h1><p>Subaxis is built around a straightforward idea: open-weight AI should be practical to try and easier to budget for.</p></div></div><div class="about-grid"><div class="about-copy"><h2>Make useful models easier to reach</h2><p>Hosted AI can be expensive and difficult to predict. Subaxis makes open-weight models easier to compare and access so developers, students, freelancers, and small businesses can start with a smaller commitment.</p><p>The goal is to make model choice, usage, and costs easier to understand, with model licenses shown beside each catalog entry.</p><h2>What this preview shows</h2><p>This website is a front-end prototype. The model responses, rates, dashboard activity, authentication, and checkout are not connected to live services.</p></div><aside class="about-card"><h3>What we’re building</h3><p>A focused catalog of open-weight models, API access that fits existing developer tools, and usage-based model access. The production service details, infrastructure, and final pricing are still to be confirmed.</p></aside></div></div></div>`;
    const contactPage = () => `<div class="page page-shell"><div class="container"><div class="page-head"><div><div class="section-kicker">Contact</div><h1>Talk with Subaxis</h1><p>Ask about model access, API integration, or a small-team plan.</p></div></div><div class="contact-layout"><div class="contact-aside"><h2>Tell us what you’re building</h2><p>Share the model or API workload you have in mind. A production contact form needs a delivery address before launch.</p><div class="benefit-item mt-24"><div class="step-icon">${icon('mail',16)}</div><div><h3>General questions</h3><p>Use the form to describe your project and requirements.</p></div></div></div><form class="contact-form" id="contact-form"><div class="field-grid"><div class="field"><label for="contact-name">Name</label><input id="contact-name" name="name" autocomplete="name" required></div><div class="field"><label for="contact-email">Email</label><input id="contact-email" name="email" type="email" autocomplete="email" required></div></div><div class="field"><label for="contact-topic">Topic</label><select id="contact-topic" name="topic"><option>Model access</option><option>Business plan</option><option>Other</option></select></div><div class="field"><label for="contact-message">How can we help?</label><textarea id="contact-message" name="message" required></textarea></div><button class="button button-primary" type="submit">Send message ${icon('arrow',14)}</button><p class="subtle" style="margin:10px 0 0">Demo form only; messages are not sent.</p></form></div></div></div>`;
    const legalPage = (kind) => { const copy={terms:['Terms of Service','These terms are draft interface copy for a preview website. They are not legal advice and are not ready for production use.'],privacy:['Privacy Policy','This preview does not create accounts, process payments, or send form submissions to a server. A production privacy notice must describe actual data collection, retention, subprocessors, and user rights.'],refunds:['Refund Policy','This page is placeholder policy copy for the preview. Define refund eligibility, credit expiry, dispute handling, and contact routes before accepting payment.']}[kind]||['Policy','Draft preview copy']; return `<div class="page page-shell"><div class="container"><div class="page-head"><div><div class="section-kicker">Subaxis policies</div><h1>${copy[0]}</h1><p>Draft policy content for the website prototype.</p></div></div><div class="notice">Draft only. Have qualified counsel review the final policy and align it with the actual service and jurisdictions before launch.</div><div class="legal-copy"><h2>About this draft</h2><p>${copy[1]}</p><h2>Service scope</h2><p>Subaxis plans to provide access to hosted open-weight AI models. Service limits, supported regions, availability, pricing, and license obligations should be stated in the final version.</p><h2>Accounts and billing</h2><p>Final terms should describe account security, usage measurement, subscriptions, taxes, payment methods, cancellation, service suspension, and handling of disputed charges.</p><h2>Contact</h2><p>Provide a monitored business contact and legal entity details before publishing a final policy.</p></div></div></div>`; };
    const faqPage = () => `<div class="page page-shell"><div class="container"><div class="page-head"><div><div class="section-kicker">Support</div><h1>Frequently asked questions</h1><p>Answers about models, pricing, and this preview.</p></div></div>${faqMarkup()}</div></div>`;
    const notFoundPage = () => `<div class="page page-shell"><div class="container"><div class="empty-cart"><div class="step-icon">${icon('help',18)}</div><h2>That page isn’t here</h2><p>Return to the catalog or head back to the Subaxis home page.</p><a class="button button-primary" href="#home">Go to home ${icon('arrow',14)}</a></div></div></div>`;
    let liquidGlassGeneration=0, liquidGlassTimer=null, liquidGlassModule=null;
    let liquidButtonGeneration=0, liquidButtonRoot=null;
    let scrollRevealObserver=null;
    function clearLiquidButton(){
      liquidButtonGeneration++;
      liquidButtonRoot?.unmount();
      liquidButtonRoot=null;
    }
    function mountLiquidButton(){
      const slot=main.querySelector('[data-liquid-button="hero"]');
      if(!slot)return;
      const generation=liquidButtonGeneration;
      import('./components/ui/liquid-button.jsx').then(({default:LiquidButton})=>{
        if(generation!==liquidButtonGeneration||!slot.isConnected)return;
        liquidButtonRoot=createRoot(slot);
        liquidButtonRoot.render(createElement(LiquidButton,{href:'#signup',text:'Get started',className:'hero-liquid-button','aria-label':'Get started'}));
      }).catch(()=>{});
    }
    function initScrollReveals(){
      scrollRevealObserver?.disconnect();
      scrollRevealObserver=null;
      const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if(reduceMotion||!('IntersectionObserver' in window)){
        document.documentElement.classList.remove('motion-ready');
        return;
      }
      const selector='.section,.section-compact,.page-head,.catalog-toolbar,.step-card,.model-card,.benefit-main,.benefit-item,.plan-card,.table-wrap,.calculator,.estimate-card,.stat-card,.dash-panel,.contact-aside,.contact-form,.faq-item';
      const targets=[...main.querySelectorAll(selector)];
      if(!targets.length)return;
      const staggerParents='.steps-grid,.model-grid,.catalog-grid,.benefit-list,.plan-grid,.stat-grid,.dashboard-grid';
      main.querySelectorAll(staggerParents).forEach(parent=>[...parent.children].forEach((child,index)=>child.style.setProperty('--reveal-delay',`${Math.min(index,3)*40}ms`)));
      scrollRevealObserver=new IntersectionObserver(entries=>{
        entries.forEach(entry=>{
          if(!entry.isIntersecting)return;
          entry.target.classList.add('is-revealed');
          scrollRevealObserver?.unobserve(entry.target);
        });
      },{threshold:.08,rootMargin:'0px 0px 80px 0px'});
      targets.forEach(target=>{
        target.classList.add('scroll-reveal');
        scrollRevealObserver.observe(target);
      });
      document.documentElement.classList.add('motion-ready');
    }
    const liquidGlassInstances=[];
    function clearLiquidGlass(){
      liquidGlassGeneration++;
      if(liquidGlassTimer){clearTimeout(liquidGlassTimer);liquidGlassTimer=null;}
      liquidGlassInstances.splice(0).forEach(instance=>instance.destroy());
      document.querySelectorAll('[data-liquid-root].liquid-glass-active').forEach(root=>root.classList.remove('liquid-glass-active'));
    }
    function prepareLiquidGlassTargets(){
      const defaultConfig=JSON.stringify({blurAmount:.16,refraction:.38,chromAberration:.018,edgeHighlight:.22,specular:.1,fresnel:.9,cornerRadius:11,zRadius:8,tintStrength:.11,shadowOpacity:.18,shadowSpread:10,shadowOffsetY:2,button:true});
      document.querySelectorAll('button,a.button,a.icon-button').forEach(control=>{
        const root=control.parentElement;
        if(!root)return;
        root.setAttribute('data-liquid-root','');
        control.setAttribute('data-liquid-glass','');
        if(!control.dataset.config)control.dataset.config=defaultConfig;
      });
    }
    async function enhanceLiquidGlass(generation){
      if(window.matchMedia('(prefers-reduced-transparency: reduce)').matches||!window.WebGLRenderingContext)return;
      prepareLiquidGlassTargets();
      const roots=[...document.querySelectorAll('.hero-ctas[data-liquid-root],.home-cta[data-liquid-root],.detail-buy-action[data-liquid-root]')];
      if(!roots.length)return;
      try{
        liquidGlassModule ||= import('https://cdn.jsdelivr.net/npm/@ybouane/liquidglass@1.0.3/dist/index.js');
        const {LiquidGlass}=await liquidGlassModule;
        if(generation!==liquidGlassGeneration)return;
        for(const root of roots){
          if(!root.isConnected)continue;
          const glassElements=[...root.children].filter(child=>child.matches('[data-liquid-glass]'));
          if(!glassElements.length)continue;
          const instance=await LiquidGlass.init({root,glassElements,defaults:{blurAmount:.14,refraction:.44,chromAberration:.025,edgeHighlight:.2,specular:.12,fresnel:.9,tintStrength:.14,shadowOpacity:.2,shadowSpread:12,shadowOffsetY:3}});
          if(generation!==liquidGlassGeneration){instance.destroy();return;}
          liquidGlassInstances.push(instance);root.classList.add('liquid-glass-active');
        }
      }catch(_error){/* CSS glass remains as the no-WebGL and offline fallback. */}
    }
    function scheduleLiquidGlass(){
      const generation=liquidGlassGeneration;
      const prefersReducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const delay=document.body.classList.contains('is-opening')&&!prefersReducedMotion?980:100;
      liquidGlassTimer=window.setTimeout(()=>{liquidGlassTimer=null;enhanceLiquidGlass(generation);},delay);
    }
    function render() {
      clearLiquidButton();
      clearLiquidGlass();
      const r=route(); const base=pageBase();
      if(base==='home') main.innerHTML=homePage();
      else if(base==='models') { main.innerHTML=modelsPage(); renderCatalog(); }
      else if(base==='model') main.innerHTML=detailPage(r.split('/')[1]);
      else if(base==='pricing') main.innerHTML=pricingPage();
      else if(base==='cart') main.innerHTML=cartPage();
      else if(base==='login'||base==='signup') main.innerHTML=authPage(base);
      else if(base==='dashboard') main.innerHTML=dashboardPage();
      else if(base==='docs') main.innerHTML=docsPage();
      else if(base==='about') main.innerHTML=aboutPage();
      else if(base==='contact') main.innerHTML=contactPage();
      else if(base==='faq') main.innerHTML=faqPage();
      else if(base==='terms'||base==='privacy'||base==='refunds') main.innerHTML=legalPage(base);
      else main.innerHTML=notFoundPage();
      mountLiquidButton();
      document.getElementById('footer').innerHTML=footerMarkup(); updateNav(); updateCartCount();
      document.getElementById('primary-nav').classList.remove('open');
      window.scrollTo({top:0,behavior:'auto'});
      scheduleLiquidGlass();
      initScrollReveals();
    }
    document.documentElement.dataset.theme=state.theme;
    const themeToggle=document.getElementById('theme-toggle');
    function updateThemeToggle(){
      const target=state.theme==='dark'?'light':'dark';
      themeToggle.dataset.themeTarget=target;
      themeToggle.setAttribute('aria-label',`Switch to ${target} theme`);
      themeToggle.title=`Switch to ${target} theme`;
      document.getElementById('theme-switch-label').textContent=target==='light'?'Light':'Dark';
    }
    updateThemeToggle();
    themeToggle.addEventListener('click',()=>{
      state.theme=state.theme==='dark'?'light':'dark';
      document.documentElement.dataset.theme=state.theme;
      storage.set('theme',state.theme);
      updateThemeToggle();
      liquidGlassInstances.forEach(instance=>instance.markChanged());
    },{signal:controller.signal});
    window.addEventListener('hashchange',render,{signal:controller.signal});
    document.addEventListener('click',async e=>{
      const filter=e.target.closest('[data-filter]'); if(filter){state.filter=filter.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===filter)));renderCatalog();}
      const add=e.target.closest('.add-model'); if(add){const m=modelData.find(x=>x.id===add.dataset.id);if(m)addCart({name:m.name,description:`${m.unit} · usage preview`,total:m.rate,kind:'model',modelKind:m.kind});}
      const remove=e.target.closest('.remove-cart'); if(remove){state.cart.splice(Number(remove.dataset.index),1);storage.set('cart',state.cart);render();}
      const cadence=e.target.closest('[data-cadence]'); if(cadence){state.cadence=cadence.dataset.cadence;render();}
      const plan=e.target.closest('.select-plan'); if(plan){if(plan.dataset.plan==='free'){location.hash='#signup';return;}addCart({name:`${planData.find(p=>p.id===plan.dataset.plan).name} plan`,description:`${state.cadence} subscription · preview amount`,total:planData.find(p=>p.id===plan.dataset.plan)[state.cadence],kind:'plan'});}
      const tab=e.target.closest('[data-doc-lang]'); if(tab){state.docLang=tab.dataset.docLang;render();}
      const docLink=e.target.closest('[data-doc-target]'); if(docLink){e.preventDefault();document.getElementById(docLink.dataset.docTarget)?.scrollIntoView({behavior:'smooth',block:'start'});document.querySelectorAll('[data-doc-target]').forEach(b=>b.removeAttribute('aria-current'));docLink.setAttribute('aria-current','page');}
      if(e.target.closest('#checkout-preview'))toast('Checkout preview only. No payment was collected.');
      if(e.target.closest('#google-login'))toast('Google sign-in is not connected in this preview.');
      if(e.target.closest('#dash-create-key')){const count=document.getElementById('key-count');count.textContent=String(Number(count.textContent)+1);toast('Demo API key created in this browser session.');}
      if(e.target.closest('#reveal-key')){const k=document.getElementById('api-key-value');if(k){const shown=k.dataset.shown==='true';k.textContent=shown?'sk-subaxis-demo-••••••••••••':'sk-subaxis-demo-' + Math.random().toString(36).slice(2,18);k.dataset.shown=String(!shown);}}
      if(e.target.closest('#rotate-key')){const k=document.getElementById('api-key-value');if(k){k.textContent='sk-subaxis-demo-' + Math.random().toString(36).slice(2,18);k.dataset.shown='true';toast('Demo key rotated locally.');}}
      if(e.target.closest('#copy-key')){const k=document.getElementById('api-key-value');if(k)copyText(k.textContent);}
      if(e.target.closest('.copy-code')){const pre=e.target.closest('.code-window').querySelector('pre');if(pre)copyText(pre.innerText);}
      if(e.target.closest('.copy-docs')){const code=document.getElementById('docs-code');if(code)copyText(code.innerText);}
    },{signal:controller.signal});
    document.addEventListener('input',e=>{if(e.target.id==='model-search'){state.query=e.target.value;if(state.query.trim())state.filter='All';document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===state.filter)));renderCatalog();}if(e.target.id==='calc-tokens'){const label=document.getElementById('tokens-label');if(label)label.textContent=e.target.value+'M';updateEstimate();}if(e.target.id==='calc-model')updateEstimate();},{signal:controller.signal});
    document.addEventListener('submit',e=>{
      if(e.target.id==='coupon-form'){e.preventDefault();const value=document.getElementById('coupon').value.trim().toUpperCase();if(value==='START10'){state.coupon=true;render();toast('Preview coupon applied.');}else toast('That preview coupon is not recognized.');}
      if(e.target.id==='auth-form'){e.preventDefault();toast('Authentication is not connected in this preview.');}
      if(e.target.id==='contact-form'){e.preventDefault();toast('Demo form only. Your message was not sent.');e.target.reset();}
    },{signal:controller.signal});
    async function copyText(text){try{await navigator.clipboard.writeText(text);toast('Copied to clipboard.');}catch{toast('Clipboard access is not available in this browser.');}}
    function updateEstimate(){
      const tokenInput=document.getElementById('calc-tokens');
      const modelInput=document.getElementById('calc-model');
      if(!tokenInput||!modelInput)return;
      const model=modelData.find(item=>item.id===modelInput.value);
      if(!model)return;
      const tokens=Number(tokenInput.value);
      const total=tokens*model.rate+(model.output?tokens*model.output*.35:0);
      document.getElementById('estimate-number').textContent=money(total);
    }
    render(); updateEstimate();
    const openingTimer = window.setTimeout(()=>document.body.classList.remove('is-opening'),1400);

    return () => {
      controller.abort();
      window.clearTimeout(openingTimer);
      clearLiquidGlass();
      clearLiquidButton();
      scrollRevealObserver?.disconnect();
      document.documentElement.classList.remove('motion-ready');
    };

}





