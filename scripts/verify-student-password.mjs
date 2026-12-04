import assert from 'node:assert/strict';
import {mkdtemp,rm,mkdir} from 'node:fs/promises';
import {tmpdir} from 'node:os';import {join} from 'node:path';
import {chromium} from 'playwright';
import {createClassroomServer} from '../server/app.js';
import {fillNewClass} from './class-setup.mjs';
const dir=await mkdtemp(join(tmpdir(),'password-browser-')),key='isolated-browser-password';
const game=createClassroomServer({teacherKey:key,dataDir:dir,studentHours:false}),{port}=await game.listen(),url='http://127.0.0.1:'+port;
const browser=await chromium.launch({headless:true,channel:'msedge'}),errors=[];
await mkdir('.local/password-browser',{recursive:true});
try{
  const teacher=await browser.newPage();teacher.setDefaultTimeout(15000);
  await teacher.goto(url);await teacher.locator('#teacher-tab').click();await teacher.locator('#teacher-key').fill(key);
  await fillNewClass(teacher,['검사PC','검사모바일','긴암호생성'],{pin:['1234','1234','Created-Long!']});
  assert.equal(await teacher.locator('.student-account-pin').nth(2).inputValue(),'Created-Long!');
  await teacher.locator('#teacher-form .submit').click();await teacher.locator('#lobby').waitFor({state:'hidden'});
  const room=[...game.store.rooms.values()][0];
  for(const mobile of [false,true]){
    const ctx=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1280,height:900},isMobile:mobile,hasTouch:mobile});
    const p=await ctx.newPage();p.setDefaultTimeout(15000);p.on('pageerror',e=>errors.push(e.message));
    const name=mobile?'검사모바일':'검사PC',password=mobile?'새로운별!Ab12':'12345678';
    async function form(pin){await p.locator('#student-tab').click();await p.locator('#join-code').fill(room.code);await p.locator('#nickname').fill(name);await p.locator('#student-pin').fill(pin);assert.equal(await p.locator('#student-pin').inputValue(),pin);await p.locator('#student-form .submit').click();}
    await p.goto(url);await form('1234');await p.locator('#password-offer-yes').click();
    await p.locator('#password-current').fill('1234');await p.locator('#password-new').fill(password);await p.locator('#password-confirm').fill('Mismatch');await p.locator('#password-save').click();
    await p.locator('#password-error').filter({hasText:'서로 달라요'}).waitFor();await p.locator('#password-confirm').fill(password);await p.locator('#password-save').click();await p.locator('#password-dialog').waitFor({state:'hidden'});
    await p.reload();await form('1234');await p.locator('#form-message').filter({hasText:'맞지 않아요'}).waitFor();assert(await p.locator('#lobby').isVisible());
    await p.locator('#student-pin').fill(password);await p.locator('#student-form .submit').click();await p.locator('#lobby').waitFor({state:'hidden'});
    if(await p.locator('#tutorial-dialog').isVisible())await p.locator('#tutorial-later').click();
    if(mobile)await p.locator('#mobile-functions-toggle').click();await p.locator('#dock-menu').click();await p.locator('#my-password').click();
    const longest='x'.repeat(62)+'!?';await p.locator('#password-current').fill(password);await p.locator('#password-new').fill(longest);await p.locator('#password-confirm').fill(longest);await p.locator('#password-save').click();await p.locator('#password-dialog').waitFor({state:'hidden'});
    await p.reload();await p.locator('#student-tab').click();await p.locator('#join-code').fill(room.code);await p.locator('#nickname').fill(name);await p.locator('#student-pin').fill(longest);
    assert.equal(await p.locator('#student-pin').inputValue(),longest);assert.equal(await p.locator('#student-pin').getAttribute('pattern'),null);assert.equal(await p.locator('#student-pin').getAttribute('inputmode'),null);
    assert.equal(await p.locator('label[for="student-pin"]').textContent(),'비밀번호');
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await p.screenshot({path:'.local/password-browser/'+(mobile?'mobile':'pc')+'.png'});
    await p.locator('#student-form .submit').click();await p.locator('#lobby').waitFor({state:'hidden'});assert.equal(await p.locator('#student-pin').inputValue(),'');
    console.log('PASS '+(mobile?'mobile':'PC')+' change, confirmation mismatch, old-password rejection, long password and 64-character re-entry');await ctx.close();
  }
  assert.deepEqual(errors,[]);console.log('PASS browser errors 0; isolated test accounts only');
}finally{await browser.close();await game.close();await rm(dir,{recursive:true,force:true});}
