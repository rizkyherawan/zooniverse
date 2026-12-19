from playwright.sync_api import sync_playwright
import json,time,os
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required'])
 page=b.new_page(viewport={'width':1536,'height':1000},device_scale_factor=1,accept_downloads=True);errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto('http://127.0.0.1:39565/#beranda',wait_until='networkidle')
 page.locator('#z62-hero-select').wait_for()
 first=page.locator('#z62-hero-select').input_value()
 page.wait_for_timeout(3200)
 assert page.locator('#z62-hero-select').input_value()!=first
 page.locator('#carouselPause').click()
 print('hero options',page.locator('#z62-hero-select option').count(),'catalog',page.locator('.z62-gallery-item').count(),flush=True)
 assert page.locator('#z62-hero-select option').count()==18
 assert page.locator('.z62-gallery-item').count()==56
 assert page.locator('.home64-photo img').count()==56
 assert page.locator('.home64-photo img').evaluate_all("async xs=>{for(const x of xs)x.loading='eager';await Promise.all(xs.map(x=>x.decode()));return xs.every(x=>x.naturalWidth>0&&getComputedStyle(x).objectFit==='contain')}")
 assert page.locator('.home64-photo-empty').count()==0
 print('56 full catalog images decoded',flush=True)
 for i in range(18):
  page.locator('#z62-hero-select').select_option(str(i))
  img=page.locator('.z62-slide:not(.leaving) .z6-hero-img')
  img.evaluate('e=>e.decode()')
  assert img.evaluate("e=>getComputedStyle(e).objectFit==='contain' && e.naturalWidth>800 && e.naturalWidth/e.naturalHeight>=1.49 && e.naturalWidth/e.naturalHeight<=1.51")
 assert page.locator('.z62-photo-blur').count()==0
 page.locator('#z62-hero-select').select_option('0');page.wait_for_timeout(550);page.screenshot(path='/tmp/z65-home.png')
 page.goto('http://127.0.0.1:39565/#peta',wait_until='networkidle')
 page.locator('#msvg').wait_for()
 svg=page.locator('#msvg');print('map elements',svg.locator('*').count(),'bytes',len(svg.evaluate('e=>e.outerHTML')),'animations',svg.evaluate('e=>e.getAnimations({subtree:true}).length'),flush=True)
 assert svg.locator('*').count()<280
 page.wait_for_timeout(250)
 def running():return svg.evaluate("e=>e.getAnimations({subtree:true}).filter(a=>a.playState==='running').length")
 assert running()==20,running()
 tiger=svg.locator('[data-kind="tiger"] .map65-idle')
 x=tiger.evaluate('e=>getComputedStyle(e).transform');page.wait_for_timeout(500)
 assert tiger.evaluate('e=>getComputedStyle(e).transform')!=x
 selected=page.locator('[data-route-check]:checked').count()
 zones=page.evaluate("Z.map(z=>[z.id,S.filter(s=>s.z===z.id).length])")
 for id,count in zones:
  page.locator(f'[data-v63="zoneCatalog"][data-value="{id}"]').click()
  assert page.locator('.map65-catalog-item').count()==count
  assert page.locator('[data-route-check]:checked').count()==selected
  print('catalog',id,count,flush=True)
 page.locator('[data-v63="zoneCatalog"][data-value="hutan-tropis"]').click()
 page.locator('#map65-zone-catalog').screenshot(path='/tmp/z65-catalog.png')
 page.evaluate("window.scrollTo(0,document.documentElement.scrollHeight)")
 page.wait_for_timeout(350)
 assert running()==0,running()
 svg.scroll_into_view_if_needed();page.wait_for_timeout(200)
 page.locator('#msvg').screenshot(path='/tmp/z65-map.png')
 page.screenshot(path='/tmp/z65-desktop.png')
 # Click through every sprite, verify feedback and running animation.
 for id in ['harimau-sumatera','rafflesia-arnoldii','komodo','jalak-bali','jati','buaya-muara','bekantan','elang-jawa','edelweis-jawa','penyu-hijau','hiu-paus','bakau']:
  el=page.locator(f'[data-map-species="{id}"]')
  el.locator(".map63-hit").click(timeout=4000)
  assert el.get_attribute('aria-pressed')=='true',id
  assert el.locator('.map64-sprite').evaluate('e=>e.getAnimations().length')==1,id
  print('act',id,page.locator('#z6-map-info').inner_text(),flush=True)
  if id=='harimau-sumatera':page.wait_for_timeout(450);page.locator('#msvg').screenshot(path='/tmp/z65-tiger-action.png')
 page.wait_for_timeout(1700)
 assert running()==20
 # Route updates do not replace SVG, terrain or sprite nodes.
 page.evaluate("window.__mapref=document.querySelector('#msvg');window.__spriteref=document.querySelector('.map64-sprite')")
 page.locator('[data-v4="routeClear"]').click()
 assert page.evaluate("window.__mapref===document.querySelector('#msvg')&&window.__spriteref===document.querySelector('.map64-sprite')")
 assert page.locator('[data-map64-route]').first.get_attribute('d')==''
 page.locator('[data-zroute="savana"]').click()
 assert len(page.locator('[data-map64-route]').first.get_attribute('d'))>0
 assert page.locator('[data-v63="zoneCatalog"][data-value="savana"]').get_attribute('aria-pressed')=='true' 
 assert page.evaluate("window.__mapref===document.querySelector('#msvg')")
 page.locator('[data-v6="mapZoomIn"]').click();assert page.locator('#z6-zoom-label').inner_text()=='135%'
 before=svg.get_attribute('viewBox')
 box=svg.bounding_box();page.mouse.move(box['x']+box['width']*.48,box['y']+box['height']*.84);page.mouse.down();page.mouse.move(box['x']+box['width']*.60,box['y']+box['height']*.94,steps=12);page.mouse.up();page.wait_for_timeout(300)
 assert svg.get_attribute('viewBox')!=before
 page.locator('[data-v6="mapReset"]').click()
 page.locator('[data-v6="mapPause"]').click();page.locator('[data-map-species="harimau-sumatera"] .map63-hit').click()
 assert running()==0
 page.locator('[data-v6="mapPause"]').click()
 # Optional sound is off by default; explicit toggle and click play true original.
 assert page.locator('[data-v63="soundToggle"]').get_attribute('aria-pressed')=='false'
 page.locator('[data-v63="soundToggle"]').click()
 page.locator('[data-map-species="harimau-sumatera"] .map63-hit').click()
 page.wait_for_timeout(350)
 assert page.evaluate("M63.sound && M63.sound.currentTime>0")
 page.locator('[data-map-species="penyu-hijau"] .map63-hit').click()
 assert page.evaluate("M63.sound===null")
 page.locator('[data-v63="soundToggle"]').click()
 page.locator('[data-map-species="harimau-sumatera"] .map63-hit').click()
 # Actual audio on explicit button.
 page.locator('[data-v63="audio"]').click()
 player=page.locator('#map63-audio audio')
 player.wait_for();player.evaluate('e=>e.play()');page.wait_for_timeout(350);assert player.evaluate('e=>e.currentTime>0')
 player.evaluate('e=>e.pause()')
 page.locator('[data-v63="mode"][data-value="habitat"]').click();assert 'map63-habitat-mode' in svg.get_attribute('class')
 with page.expect_download() as d:page.locator('[data-v4="downloadMap"]').click()
 d.value.save_as('/tmp/z65-export.svg')
 export=open('/tmp/z65-export.svg').read();assert export.count('data:image/webp;base64,')==13 and '/assets/map/' not in export
 print('export',len(export),flush=True)
 # Check all MP3s load, decode and play in actual Chromium.
 manifest=page.evaluate("ANIMAL_AUDIO");print('audio',len(manifest),flush=True)
 for id,a in manifest.items():
  assert page.evaluate("async src=>{const a=new Audio(src);await a.play();await new Promise(r=>setTimeout(r,110));const ok=a.duration>0&&a.currentTime>0;a.pause();return ok}",a['file']),id
 # Mobile reduced motion and map layout.
 mobile=b.new_page(viewport={'width':390,'height':844},device_scale_factor=1,is_mobile=True,has_touch=True,reduced_motion='reduce')
 mobile.on('pageerror',lambda e:errors.append(str(e)))
 mobile.goto('http://127.0.0.1:39565/#beranda',wait_until='networkidle');mobile.locator('#v6-hero-photo').wait_for()
 mobile.screenshot(path='/tmp/z65-mobile-home.png')
 assert mobile.evaluate('document.documentElement.scrollWidth<=innerWidth')
 mobile.goto('http://127.0.0.1:39565/#peta',wait_until='networkidle');mobile.locator('#msvg').wait_for()
 mobile.locator('[data-map-species="penyu-hijau"] .map63-hit').tap()
 assert mobile.locator('#msvg').evaluate("e=>e.getAnimations({subtree:true}).filter(a=>a.playState==='running').length")==0
 assert mobile.evaluate('document.documentElement.scrollWidth<=innerWidth')
 mobile.screenshot(path='/tmp/z65-mobile-map.png')
 print('errors',errors,flush=True);assert not errors
 b.close()
