import assert from 'node:assert/strict';
import {mkdtemp,rm,mkdir,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';import {join} from 'node:path';
import {chromium} from 'playwright';import {createClassroomServer} from '../server/app.js';
import {fillNewClass} from './class-setup.mjs';import {MAP,PLAZA_ID} from '../shared/config.js';import {saveNotice} from '../server/temple.js';
const directory=await mkdtemp(join(tmpdir(),'notice-browser-')),key='isolated-notice-history',now=Date.parse('2026-12-01T01:00:00Z');
const game=createClassroomServer({teacherKey:key,dataDir:directory,studentHours:false,clock:()=>now}),{port}=await game.listen(),url='http://127.0.0.1:'+port;
const browser=await chromium.launch({headless:true,channel:'msedge',args:['--no-proxy-server']}),errors=[],checks=[];await mkdir('.local/notice-history',{recursive:true});
try{
 const teacher=await browser.newPage({viewport:{width:1280,height:900}}),student=await browser.newPage({viewport:{width:390,height:844},hasTouch:true});
 for(const p of [teacher,student]){p.setDefaultTimeout(12000);p.on('pageerror',e=>errors.push(e.message));}
 await teacher.goto(url);await teacher.locator('#teacher-tab').click();await teacher.locator('#teacher-key').fill(key);await fillNewClass(teacher,['검사']);await teacher.locator('#teacher-form .submit').click();await teacher.locator('#lobby').waitFor({state:'hidden'});
 const room=[...game.store.rooms.values()][0],t=[...room.players.values()].find(p=>p.role==='teacher'),p=[...room.players.values()].find(p=>p.role==='student');
 game.store.transact(()=>{saveNotice(room,'이틀 전 안내',[],now-2*86400000);saveNotice(room,'어제 안내 <img src=x>\n어제 과제',[1],now-86400000);saveNotice(room,'오늘 준비물\n오늘 과제',[1],now);});
 async function approach(page,who,id='pillar-notice'){const obj=MAP.objects.find(o=>o.id===id);Object.assign(who,{mapId:PLAZA_ID,x:obj.x+65,y:obj.y});game.io.to(who.socketId).emit('room:state',game.store.snapshot(room,who));await page.waitForFunction(name=>document.querySelector('#interact-prompt').textContent.includes(name),obj.name);await page.locator('#touch-interact').click();await page.locator('#temple-dialog').waitFor({state:'visible'});}
 await approach(teacher,t);assert.equal(await teacher.locator('#temple-title').textContent(),'알림장');await teacher.locator('#temple-notice-rows .notice-line').first().fill('작성 중인 오늘 준비물');
 game.io.sockets.sockets.get(t.socketId).use(([event,data],next)=>{if(event==='temple:read'&&data.date)setTimeout(next,600);else next();});
 await teacher.locator('#temple-notice-past').click();
 assert(await teacher.locator('#temple-notice-rows .notice-line').first().isDisabled());assert(await teacher.locator('#temple-add-line').isDisabled());assert(await teacher.locator('#temple-notice-rows .notice-task input').first().isDisabled());assert(await teacher.locator('#temple-notice-rows .notice-remove-line').first().isDisabled());await teacher.waitForFunction(()=>document.querySelector('#temple-description').textContent.includes('2026-11-30'));
 assert(await teacher.locator('#temple-save').isHidden());assert((await teacher.locator('#temple-content').textContent()).includes('어제 안내 <img src=x>'));assert.equal(await teacher.locator('#temple-content img').count(),0);
 await teacher.locator('#temple-notice-date').selectOption('2026-11-29');await teacher.locator('#temple-content').filter({hasText:'이틀 전 안내'}).waitFor();
 await teacher.locator('#temple-notice-today').click();await teacher.locator('#temple-notice-rows').waitFor({state:'visible'});assert.equal(await teacher.locator('#temple-notice-rows .notice-line').first().inputValue(),'작성 중인 오늘 준비물');assert(await teacher.locator('#temple-notice-rows .notice-task input').nth(1).isChecked());
 await teacher.locator('#temple-save').click();await teacher.waitForFunction(()=>!document.querySelector('#temple-save').disabled);assert.equal(room.temple.notices.find(n=>n.date==='2026-12-01').text,'작성 중인 오늘 준비물\n오늘 과제');checks.push('teacher history/date reads are readonly; unsaved current lines and task checks survive round trip; save affects today only');
 await teacher.locator('#temple-close').click();
 await student.goto(url);await student.locator('#student-tab').click();await student.locator('#join-code').fill(room.code);await student.locator('#nickname').fill('검사');await student.locator('#student-pin').fill('1234');await student.locator('#student-form .submit').click();await student.locator('#password-offer-dialog').waitFor({state:'visible'});await student.locator('#password-offer-no').click();await student.locator('#tutorial-dialog').waitFor({state:'visible'});await student.locator('#tutorial-later').click();
 await approach(student,p);await student.locator('#temple-content').getByRole('button',{name:'과제로 가져오기'}).click();await student.locator('#temple-content').getByRole('button',{name:'가져왔어요'}).waitFor();
 await student.locator('#temple-notice-past').click();await student.waitForFunction(()=>document.querySelector('#temple-description').textContent.includes('2026-11-30'));
 assert.equal(await student.locator('#temple-content button').count(),0);assert(await student.locator('#temple-save').isHidden());
 for(const size of [{width:390,height:844},{width:1280,height:900}]){await student.setViewportSize(size);const fit=await student.locator('#temple-dialog').evaluate(d=>d.scrollWidth<=d.clientWidth+1);assert(fit);await student.screenshot({path:'.local/notice-history/past-'+size.width+'.png'});}
 checks.push('student can select stored dates; today task import works, historical content has no misleading import or edit actions; PC/mobile fit');
 await student.locator('#temple-close').click();await approach(student,p,'pillar-timetable');assert(await student.locator('#temple-notice-navigation').isHidden());await student.locator('#temple-close').click();
 game.store.transact(()=>{room.temple.notices=[];});await approach(student,p);await student.locator('#temple-notice-past').click();await student.locator('#temple-content').filter({hasText:'저장된 지난 알림장이 없어요.'}).waitFor();assert(await student.locator('#temple-notice-date-label').isHidden());
 await student.locator('#temple-notice-today').click();await student.locator('#temple-content').filter({hasText:'아직 오늘 내용을 등록하지 않았어요.'}).waitFor();checks.push('empty today/history and other pillars display correctly');
 assert.deepEqual(errors,[]);await writeFile('.local/notice-history/result.json',JSON.stringify({checks,errors},null,2));console.log(JSON.stringify({checks,errors}));
}finally{await browser.close();await game.close();await rm(directory,{recursive:true,force:true});}
