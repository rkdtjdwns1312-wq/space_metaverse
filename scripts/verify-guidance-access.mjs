import {mapOf} from '../shared/config.js';
import assert from 'node:assert/strict';
import {mkdtemp,rm,mkdir,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {chromium} from 'playwright';
import {createClassroomServer} from '../server/app.js';
import {fillNewClass} from './class-setup.mjs';
import {freshJourney} from '../server/tutorial-journey.js';
const dir=await mkdtemp(join(tmpdir(),'guidance-browser-')),key='isolated-guidance-test';
const game=createClassroomServer({teacherKey:key,dataDir:dir,studentHours:false}),{port}=await game.listen();
const browser=await chromium.launch({headless:true,channel:'msedge',args:['--no-proxy-server']}),errors=[],checks=[];
await mkdir('.local/guidance-access',{recursive:true});
try{
 const page=await browser.newPage({viewport:{width:1280,height:900},hasTouch:true});page.setDefaultTimeout(12000);page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:'+port);await page.locator('#teacher-tab').click();await page.locator('#teacher-key').fill(key);await fillNewClass(page,['검사']);await page.locator('#teacher-form .submit').click();await page.locator('#lobby').waitFor({state:'hidden'});
 const room=[...game.store.rooms.values()][0],student=[...room.players.values()].find(p=>p.role==='student');
 const studentPage=await browser.newPage({viewport:{width:1280,height:900},hasTouch:true});studentPage.setDefaultTimeout(12000);studentPage.on('pageerror',e=>errors.push(e.message));
 async function login(pin,mode){await studentPage.goto('http://127.0.0.1:'+port);await studentPage.locator('#student-tab').click();await studentPage.locator('#join-code').fill(room.code);await studentPage.locator('#nickname').fill('검사');await studentPage.locator('#student-pin').fill(pin);if(mode)await studentPage.locator(`#entry-explanation-choice input[value="${mode}"]`).check();await studentPage.locator('#student-form .submit').click();await studentPage.locator('#lobby').waitFor({state:'hidden'});}
 await login('1234','easy');await studentPage.locator('#password-offer-dialog').waitFor({state:'visible'});assert(!(await studentPage.locator('#tutorial-dialog').isVisible()));
 await studentPage.locator('#password-offer-no').click();await studentPage.locator('#tutorial-dialog').waitFor({state:'visible'});await studentPage.locator('#tutorial-later').click();
 await login('1234');await studentPage.locator('#password-offer-dialog').waitFor({state:'visible'});checks.push('default password reminder repeats after declining and logging in again');
 await studentPage.locator('#password-offer-yes').click();await studentPage.locator('#password-dialog').waitFor({state:'visible'});assert(!(await studentPage.locator('#tutorial-dialog').isVisible()));
 await studentPage.locator('#password-current').fill('1234');await studentPage.locator('#password-new').fill('5678');await studentPage.locator('#password-confirm').fill('5678');await studentPage.locator('#password-save').click();
 await studentPage.locator('#tutorial-dialog').waitFor({state:'visible'});checks.push('password editor stays above onboarding until saved');
 await login('5678');await studentPage.locator('#tutorial-dialog').waitFor({state:'visible'});assert(!(await studentPage.locator('#password-offer-dialog').isVisible()));await studentPage.locator('#tutorial-later').click();checks.push('changed password no longer gets reminder');

 assert.equal(await studentPage.locator('body').getAttribute('data-explanation-mode'),'easy');
 assert.equal(await studentPage.locator('#tutorial-goals li').count(),1);
 // Only toggle via actual helper UI. Actions and student records stay unchanged.
 await studentPage.locator('#dock-help').click();
 await studentPage.locator('#help-explanation-choice input[value="normal"]').check();
 assert.equal(await studentPage.locator('body').getAttribute('data-explanation-mode'),'normal');
 assert((await studentPage.locator('#tutorial-goals li').count())>1);
 await studentPage.locator('#classroom-help-dialog').getByRole('button',{name:/^(창 )?닫기$/}).filter({visible:true}).click();
 await login('5678');assert.equal(await studentPage.locator('body').getAttribute('data-explanation-mode'),'normal');
 await studentPage.locator('#tutorial-later').click();
 await studentPage.locator('#dock-help').click();await studentPage.locator('#help-explanation-choice input[value="easy"]').check();await studentPage.locator('#classroom-help-dialog').getByRole('button',{name:/^(창 )?닫기$/}).filter({visible:true}).click();
 checks.push('easy/normal is mutually exclusive, changes actual tutorial guidance, and remembers this account');
 // Open the real inventory action, then test that normal mode removes only added guidance.
 await studentPage.locator('#dock-inventory').click();
 await studentPage.locator('#inventory-dialog .easy-dialog-guide').waitFor({state:'visible'});
 await studentPage.locator('#inventory-dialog [data-student-help]').click();
 await studentPage.locator('#help-explanation-choice input[value="normal"]').check();
 assert(await studentPage.locator('#inventory-dialog .easy-dialog-guide').isHidden());
 await studentPage.locator('#help-explanation-choice input[value="easy"]').check();
 await studentPage.locator('#classroom-help-dialog').getByRole('button',{name:/^(창 )?닫기$/}).filter({visible:true}).click();
 await studentPage.locator('[data-close=inventory-dialog]').click();
 checks.push('inventory keeps its actions; plain help is shown only in easy mode');
 student.journey={...freshJourney(),goals:['moved']};game.io.to(student.socketId).emit('room:state',game.store.snapshot(room,student));
 for(const viewport of [{width:1280,height:900},{width:390,height:844},{width:740,height:360}]){
  await studentPage.setViewportSize(viewport);
  await studentPage.locator('#journey-arrow[data-mode="world"]').waitFor({state:'visible'});
  const geometry=await studentPage.evaluate(()=>{const a=document.querySelector('#journey-arrow'),c=document.querySelector('#world'),r=c.getBoundingClientRect(),s=Number(c.dataset.viewScale);return {left:parseFloat(a.style.left),top:parseFloat(a.style.top),size:a.offsetWidth,x:r.left+(Number(c.dataset.selfRenderX)-Number(c.dataset.viewX))*s,y:r.top+(Number(c.dataset.selfRenderY)-Number(c.dataset.viewY))*s};});
  assert.equal(geometry.size,48);assert(geometry.top+geometry.size<geometry.y);assert(Math.abs(geometry.left+24-geometry.x)<2||geometry.left===8);
  await studentPage.screenshot({path:`.local/guidance-access/arrow-${viewport.width}.png`});
  const scales=[];
  for(let level=0;level<4;level++){
   if(!(await studentPage.locator('#map-overview').isVisible()))await studentPage.locator('#minimap-toggle').click();
   await studentPage.locator('#map-overview').click();const button=studentPage.locator(`[data-map-view-level="${level}"]`);await button.scrollIntoViewIfNeeded();
   assert(!/^[1-4]/.test((await button.textContent()).trim()));
   if(level===0){const box=await studentPage.locator('.map-view-levels').boundingBox();assert(box.x>=0&&box.x+box.width<=viewport.width+1);await studentPage.screenshot({path:`.local/guidance-access/map-controls-${viewport.width}.png`});}
   await button.click();await studentPage.waitForFunction(value=>document.querySelector('#world').dataset.viewLevel===String(value),level);
   scales.push(await studentPage.locator('#world').evaluate(c=>Number(c.dataset.viewScale)));
  }
  assert(scales[0]>scales[1]&&scales[1]>scales[2]&&scales[2]>scales[3]);checks.push(`${viewport.width}x${viewport.height}: visible head arrow and four real camera scales`);
  await studentPage.locator('#map-overview').click();await studentPage.locator('[data-map-view-level="0"]').click();
 }

 await studentPage.setViewportSize({width:390,height:844});
 async function visit(mapId,kind){
  const obj=mapOf(mapId).objects.find(o=>o.kind===kind);assert(obj,kind);
  Object.assign(student,{mapId,x:obj.x,y:obj.y+85});
  game.io.to(student.socketId).emit('room:state',game.store.snapshot(room,student));
  await studentPage.waitForFunction(name=>document.querySelector('#interact-prompt').textContent.includes(name),obj.name);
  await studentPage.locator('#touch-interact').click();
 }
 for(const kind of ['pet','room','garden']){
  await visit('star-street','cozy-'+kind);
  await studentPage.locator('.cozy-dialog .easy-dialog-guide[data-guide-key="cozy-'+kind+'"]').waitFor({state:'visible'});
  const text=await studentPage.locator('.cozy-dialog .easy-dialog-guide').textContent();assert(text.includes(kind==='pet'?'12번':kind==='room'?'가구':'씨앗'));
  await studentPage.screenshot({path:'.local/guidance-access/easy-'+kind+'-390.png'});
  await studentPage.locator('.cozy-close').filter({visible:true}).click();
 }
 checks.push('same cozy dialog refreshes pet, room and garden guidance on actual interaction');
 await visit('space-plaza','starlight-archive');
 await studentPage.locator('[data-archive-new]').waitFor({state:'visible'});
 await studentPage.locator('.star-archive .easy-dialog-guide').waitFor({state:'visible'});
 await studentPage.locator('[data-archive-kind=reading]').click();
 await studentPage.locator('[data-archive-new]').click();
 await studentPage.locator('.star-archive input[name=title]').waitFor();
 await studentPage.locator('.star-archive .easy-dialog-guide').waitFor({state:'visible'});
 assert(await studentPage.locator('.archive-header').evaluate(h=>h.nextElementSibling.classList.contains('easy-dialog-guide')));
 await studentPage.screenshot({path:'.local/guidance-access/easy-archive-390.png'});
 await studentPage.locator('[data-archive-close]').click();
 checks.push('archive guide survives async loading, tab switching and new-record editor; sits beneath heading');
 await studentPage.goto('http://127.0.0.1:'+port);await studentPage.locator('#student-tab').click();
 await studentPage.locator('#join-code').fill(room.code);await studentPage.locator('#nickname').fill('검사');
 assert(await studentPage.locator('#entry-explanation-choice input[value=easy]').isChecked());
 for(const size of [{width:390,height:844},{width:1280,height:900}]){
  await studentPage.setViewportSize(size);
  const positions=await studentPage.evaluate(()=>{const c=document.querySelector('#entry-explanation-choice').getBoundingClientRect(),b=document.querySelector('#student-form .submit').getBoundingClientRect(),labels=[...document.querySelectorAll('#entry-explanation-choice label')].map(x=>x.getBoundingClientRect());return {below:c.bottom<=b.top,inBounds:c.left>=0&&c.right<=innerWidth,sameRow:Math.abs(labels[0].top-labels[1].top)<1};});assert(Object.values(positions).every(Boolean));
  await studentPage.screenshot({path:'.local/guidance-access/login-'+size.width+'.png'});
 }
 checks.push('entry choices stay side by side above submit on mobile/desktop and remember the selected account');
 assert.deepEqual(errors,[]);await writeFile('.local/guidance-access/result.json',JSON.stringify({checks,errors},null,2));console.log(JSON.stringify({checks,errors}));
}finally{await browser.close();await game.close();await rm(dir,{recursive:true,force:true});}


