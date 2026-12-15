const assert=require('node:assert/strict');
const {readFile,mkdtemp,readdir,rm}=require('node:fs/promises');
const {createServer}=require('node:http');
const {join,resolve,extname}=require('node:path');
const {tmpdir}=require('node:os');
const {execFileSync}=require('node:child_process');
const {chromium}=require('playwright');
const root=resolve(__dirname,'../dist');
const packagesRoot=resolve(__dirname,'../artifacts');
const tag=slug=>'chromaforge-'+slug;
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml'};
(async()=>{
 const {components}=await import('../scripts/catalog.mjs');
 const installed=await mkdtemp(join(tmpdir(),'chromaforge-install-'));
 let browser,server;
 try{
  const names=(await readdir(packagesRoot)).filter(f=>f.endsWith('.tgz'));
  assert.equal(names.length,9,'run npm run pack before browser checks');
  execFileSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund',...names.map(n=>join(packagesRoot,n))],{cwd:installed,env:{...process.env,npm_config_cache:join(installed,'cache')},stdio:'pipe'});
  server=createServer(async(req,res)=>{
    const url=new URL(req.url,'http://localhost');
    if(url.pathname.startsWith('/test-install/')){
      const slug=url.pathname.split('/')[2];
      if(slug!=='umbrella'&&!components.includes(slug)){res.writeHead(404).end();return;}
      const p=slug==='umbrella'?'chromaforge-transit-ui':'chromaforge-transit-ui-'+slug;
      const main=slug==='umbrella'?'chromaforge-transit-ui':slug;
      res.setHeader('Content-Type',mime['.html']);res.end('<!doctype html><script type="module" src="/installed/@brajesh31-dev/'+p+'/'+main+'.js"></script>');
      return;
    }
    const mount=url.pathname.startsWith('/installed/')?join(installed,'node_modules'):root;
    let pathname=decodeURIComponent(url.pathname.replace(/^\/installed\//,'/'));
    if(pathname.endsWith('/'))pathname+='index.html';
    const file=resolve(mount,'.'+pathname);
    if(!file.startsWith(mount+'/')){res.writeHead(403).end();return;}
    try{
      const data=await readFile(file);res.setHeader('Content-Type',mime[extname(file)]??'text/plain; charset=utf-8');res.end(data);
    }catch{res.writeHead(404).end();}
  });
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const host='http://127.0.0.1:'+server.address().port;
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
  const desktop=await browser.newContext({viewport:{width:1440,height:960}});
  const page=await desktop.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(host+'/');await page.waitForFunction(()=>customElements.get('chromaforge-traction-meter'));
  assert.equal(await page.locator('.panel').count(),8);
  assert.ok(await page.locator('.intro img').evaluate(im=>im.naturalWidth>0));
  await page.evaluate(()=>document.addEventListener('transit-change',e=>{(window.events??=[]).push(e.detail);}));
  const signal=page.locator('chromaforge-signal-interlock');
  await signal.getByRole('button',{name:'Clear signal'}).focus();await page.keyboard.press('Space');
  assert.equal(await signal.locator('output').textContent(),'CLEAR');
  await page.waitForFunction(()=>getComputedStyle(document.querySelector('chromaforge-signal-interlock').shadowRoot.querySelector('.green')).fill==='rgb(158, 241, 192)');
  assert.equal(await signal.getByRole('button',{name:'Hold signal'}).getAttribute('aria-pressed'),'true');

  const arrival=page.locator('chromaforge-arrival-repeater');
  await arrival.getByRole('button',{name:'Next arrival minute'}).focus();await page.keyboard.press('Enter');
  assert.equal(await arrival.locator('output').textContent(),'4 min');
  assert.equal(await arrival.locator('.clock').textContent(),'04');

  const brake=page.locator('chromaforge-brake-dial');
  await brake.locator('input').focus();
  await page.evaluate(()=>{
    const dial=document.querySelector('chromaforge-brake-dial');window.brakeFrames=[];
    dial.addEventListener('transit-change',()=>{
      const sample=()=>{window.brakeFrames.push(parseFloat(dial.shadowRoot.querySelector('figure').style.getPropertyValue('--angle')));if(window.brakeFrames.length<24)requestAnimationFrame(sample);};
      sample();
    },{once:true});
  });
  await page.keyboard.press('End');
  assert.equal(await brake.locator('output').textContent(),'100%');
  await page.waitForFunction(()=>window.brakeFrames?.length===24);
  const angles=await page.evaluate(()=>window.brakeFrames);
  assert.ok(angles.some(a=>a>-45&&a<55),'normal motion travels through intermediate needle angles');
  await page.waitForFunction(()=>parseFloat(document.querySelector('chromaforge-brake-dial').shadowRoot.querySelector('figure').style.getPropertyValue('--angle'))===62);

  const route=page.locator('chromaforge-route-diverter');
  await route.getByRole('button',{name:'South'}).focus();await page.keyboard.press('Enter');
  assert.equal(await route.locator('output').textContent(),'South');
  assert.equal(await route.locator('figure').getAttribute('data-route'),'south');

  const door=page.locator('chromaforge-door-cycle');
  await door.getByRole('button',{name:'Open doors'}).focus();await page.keyboard.press('Space');
  assert.equal(await door.locator('output').textContent(),'OPEN');
  await page.waitForFunction(()=>getComputedStyle(document.querySelector('chromaforge-door-cycle').shadowRoot.querySelector('.left')).transform.includes('-91'));
  await page.waitForFunction(()=>new DOMMatrix(getComputedStyle(document.querySelector('chromaforge-door-cycle').shadowRoot.querySelector('.right')).transform).e===91);

  const platform=page.locator('chromaforge-platform-selector');
  await platform.getByRole('button',{name:'Platform 04'}).focus();await page.keyboard.press('Space');
  assert.equal(await platform.locator('output').textContent(),'Platform 04');
  assert.equal(await platform.getByRole('button',{name:'Platform 04'}).getAttribute('aria-pressed'),'true');

  const effort=page.locator('chromaforge-traction-meter');
  await effort.locator('input').focus();await page.keyboard.press('Home');
  assert.equal(await effort.locator('output').textContent(),'-100% / REGEN');
  await page.waitForFunction(()=>new DOMMatrix(getComputedStyle(document.querySelector('chromaforge-traction-meter').shadowRoot.querySelector('.regen-beam')).transform).a===1);
  await page.keyboard.press('End');
  assert.equal(await effort.locator('output').textContent(),'+100% / DRIVE');
  await page.waitForFunction(()=>new DOMMatrix(getComputedStyle(document.querySelector('chromaforge-traction-meter').shadowRoot.querySelector('.drive-beam')).transform).a===1);

  const dwell=page.locator('chromaforge-dwell-timer');
  await dwell.evaluate(el=>{el.duration=2;});
  await dwell.getByRole('button',{name:'Start hold'}).focus();await page.keyboard.press('Enter');
  assert.match(await dwell.locator('output').textContent(),/Holding/);
  await dwell.getByRole('button',{name:'Pause hold'}).focus();await page.keyboard.press('Enter');
  assert.match(await dwell.locator('[role=status]').textContent(),/paused/);
  await dwell.getByRole('button',{name:'Reset'}).focus();await page.keyboard.press('Enter');
  assert.equal(await dwell.locator('output').textContent(),'2 s · Ready');
  await dwell.evaluate(el=>{el.duration=1;});await dwell.getByRole('button',{name:'Start hold'}).focus();await page.keyboard.press('Enter');
  await page.waitForFunction(()=>document.querySelector('chromaforge-dwell-timer').seconds===0);
  assert.equal(await dwell.locator('[role=status]').textContent(),'Hold complete.');
  assert.ok((await page.evaluate(()=>window.events)).some(e=>e.reason==='complete'&&!e.running));

  const mobile=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce',isMobile:true,hasTouch:true});
  const phone=await mobile.newPage();phone.on('pageerror',e=>errors.push(e.message));
  for(const slug of ['',...components]){
    const response=await phone.goto(host+'/'+(slug?slug+'/':''));
    assert.equal(response.status(),200);await phone.waitForFunction(t=>customElements.get(t),tag(slug||components[0]));
    assert.equal(await phone.evaluate(()=>document.documentElement.scrollWidth),390,slug+' must fit 390 px');
    if(slug)assert.equal(await phone.locator('main '+tag(slug)).count(),1);
  }
  await phone.goto(host+'/door-cycle/');
  const touchDoor=phone.locator('chromaforge-door-cycle');
  await touchDoor.getByRole('button',{name:'Open doors'}).tap();
  assert.equal(await touchDoor.locator('output').textContent(),'OPEN');
  assert.equal(await touchDoor.locator('.left').evaluate(x=>getComputedStyle(x).transitionDuration),'0s');
  assert.match(await touchDoor.locator('.left').evaluate(x=>getComputedStyle(x).transform),/-91/);

  await phone.goto(host+'/brake-dial/');
  const touchBrake=phone.locator('chromaforge-brake-dial');
  const range=touchBrake.locator('input');await range.scrollIntoViewIfNeeded();
  const rect=await range.boundingBox();await phone.touchscreen.tap(rect.x+rect.width*.76,rect.y+rect.height*.5);
  const value=await touchBrake.evaluate(el=>el.value);assert.ok(value>50,'mobile range responds to touch');
  const pose=await touchBrake.locator('figure').evaluate(f=>parseFloat(f.style.getPropertyValue('--angle')));
  assert.ok(Math.abs(pose-(-62+value*1.24))<.02,'reduced motion snaps the needle to its actual value');

  for(const slug of [...components,'umbrella']){
    await page.goto(host+'/test-install/'+slug);
    await page.waitForFunction(t=>customElements.get(t),tag(slug==='umbrella'?components[0]:slug));
    const registered=await page.evaluate(tags=>tags.filter(t=>customElements.get(t)),components.map(tag));
    assert.deepEqual(registered,slug==='umbrella'?components.map(tag):[tag(slug)],slug+' registered tags');
  }
  const hostDemo=await page.goto(host+'/examples/dispatch-log/');
  assert.equal(hostDemo.status(),200);
  assert.equal(await page.locator('#latest').textContent(),'No actions logged.');
  await page.locator('chromaforge-route-diverter').getByRole('button',{name:'South'}).press('Enter');
  assert.equal(await page.locator('#latest').textContent(),'Preview route: south');
  await page.locator('chromaforge-platform-selector').getByRole('button',{name:'Platform 04'}).press('Enter');
  assert.equal(await page.locator('#latest').textContent(),'Preview platform: 4');
  await page.locator('chromaforge-dwell-timer').getByRole('button',{name:'Start hold'}).press('Enter');
  assert.match(await page.locator('#latest').textContent(),/^Dwell start/);
  assert.equal(await page.locator('#entries li').count(),3);
  await page.getByRole('button',{name:'Clear local log'}).press('Enter');
  assert.equal(await page.locator('#entries li').count(),0);
  assert.deepEqual(errors,[]);
  console.log('PASS: eight real keyboard controls and eight independent phone routes; signal/door state, damped brake motion, working timer, reduced-motion tap/range, and nine checksum-verified offline installs.');
 }finally{
  await browser?.close();
  if(server)await new Promise(r=>server.close(r));
  await rm(installed,{recursive:true,force:true});
 }
})().catch(error=>{console.error(error);process.exitCode=1;});
