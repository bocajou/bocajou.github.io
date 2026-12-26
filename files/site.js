(() => {
  const body = document.body;
  const mobile = matchMedia('(max-width: 767px)');
  const toggle = document.querySelector('.hamburger');
  const menu = document.getElementById('mobile-menu');
  function setMenu(open) {
    body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    menu.inert = !open;
  }
  setMenu(false);
  toggle.addEventListener('click', e => {
    e.preventDefault();
    setMenu(!body.classList.contains('nav-open'));
  });
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && body.classList.contains('nav-open')) {setMenu(false); toggle.focus();} });
  const nav = document.querySelector('.cento-header .nav-wrap');
  const landing = body.classList.contains('landing-page');
  function sticky() {
    if (landing || mobile.matches) {
      body.classList.remove('affix'); body.style.paddingTop = ''; return;
    }
    const header = document.querySelector('.cento-header');
    const height = nav.offsetHeight;
    const threshold = header.offsetHeight - (body.classList.contains('affix') ? 0 : height);
    const fixed = window.scrollY > threshold;
    body.classList.toggle('affix',fixed);
    body.style.paddingTop = fixed ? height+'px' : '';
  }
  window.addEventListener('scroll', sticky, {passive:true});
  window.addEventListener('resize', () => {if (!mobile.matches) setMenu(false); sticky();});
  document.fonts.ready.then(sticky);
  const links = Array.from(document.querySelectorAll('a[rel^="lightbox"]'));
  if (!links.length) return;
  const viewer = document.createElement('dialog');
  viewer.className = 'site-lightbox';
  viewer.setAttribute('aria-label','Image gallery');
  viewer.innerHTML = '<button class="close" aria-label="Close image">×</button><button class="previous" aria-label="Previous image">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="next" aria-label="Next image">›</button>';
  body.append(viewer);
  const image = viewer.querySelector('img'), caption = viewer.querySelector('figcaption');
  let group = [], index = 0, trigger, startX;
  function show(n){
    index = (n+group.length)%group.length;
    const a=group[index];
    image.src = a.href;
    image.alt = a.querySelector('img')?.alt || '';
    caption.textContent = a.title || '';
    caption.hidden = !caption.textContent;
    viewer.querySelector('.previous').hidden = viewer.querySelector('.next').hidden = group.length<2;
  }
  links.forEach(a => a.addEventListener('click', e => {
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey) return;
    e.preventDefault(); trigger = a;
    group = links.filter(b=>b.rel===a.rel); show(group.indexOf(a));
    viewer.showModal(); body.style.overflow='hidden'; viewer.querySelector('.close').focus();
  }));
  viewer.querySelector('.close').onclick=()=>viewer.close();
  viewer.querySelector('.previous').onclick=()=>show(index-1);
  viewer.querySelector('.next').onclick=()=>show(index+1);
  viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close();});
  viewer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(index-1);if(e.key==='ArrowRight')show(index+1);});
  viewer.addEventListener('touchstart',e=>startX=e.changedTouches[0].clientX,{passive:true});
  viewer.addEventListener('touchend',e=>{const delta=e.changedTouches[0].clientX-startX;if(Math.abs(delta)>50)show(index+(delta<0?1:-1));},{passive:true});
  viewer.addEventListener('close',()=>{body.style.overflow='';trigger?.focus();});
})();

// Cloudflare Web Analytics
(() => {
  if (location.hostname !== 'www.oujiunyou.com') return;
  const key = 'oujiunyou.analytics.exclude';
  const url = new URL(location.href);
  const preference = url.searchParams.get('exclude');
  let excluded;
  try {
    if (preference === '1') localStorage.setItem(key, '1');
    if (preference === '0') localStorage.removeItem(key);
    excluded = localStorage.getItem(key) === '1';
  } catch {
    return;
  }
  if (preference === '1' || preference === '0') {
    url.searchParams.delete('exclude');
    history.replaceState(history.state, '', url.pathname + url.search + url.hash);
  }
  if (excluded) return;
  const beacon = document.createElement('script');
  beacon.type = 'module';
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  beacon.setAttribute('data-cf-beacon', JSON.stringify({
    token: '1146ff2115824b679e52b41efed71507'
  }));
  document.body.appendChild(beacon);
})();
