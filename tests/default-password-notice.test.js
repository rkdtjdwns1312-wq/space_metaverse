import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {io} from 'socket.io-client';
import {createClassroomServer} from '../server/app.js';
const call=(s,event,data={})=>s.timeout(5000).emitWithAck(event,data);
test('default PIN notice repeats on student/master login and resume, stops after change, and is never broadcast',async t=>{
 const dir=await mkdtemp(join(tmpdir(),'default-pin-notice-')),game=createClassroomServer({teacherKey:'isolated-default-pin',studentHours:false,dataDir:dir});
 const {port}=await game.listen(),sockets=[];
 t.after(async()=>{for(const s of sockets)s.disconnect();await game.close();await rm(dir,{recursive:true,force:true});});
 async function connect(){const s=io('http://127.0.0.1:'+port,{transports:['websocket'],reconnection:false});sockets.push(s);await new Promise((yes,no)=>{s.once('connect',yes);s.once('connect_error',no);});return s;}
 const teacher=await connect(),created=await call(teacher,'room:create',{teacherKey:'isolated-default-pin',title:'검사',studentAccounts:[{nickname:'학생',pin:'1234'},{nickname:'변경한학생',pin:'5678'}]});
 assert(created.ok,created.error);assert(!('passwordChangeRecommended' in created));const code=created.room.code;
 assert((await call(teacher,'master:create',{nickname:'마스터',pin:'1234',constellationId:'hercules'})).ok);
 for(const nickname of ['학생','마스터']){
  let s=await connect();let result=await call(s,'room:join',{code,nickname,pin:'1234'});assert(result.ok,result.error);assert.equal(result.passwordChangeRecommended,true);
  assert(!JSON.stringify(result.room).includes('passwordChangeRecommended'));
  await call(s,'room:leave');result=await call(s,'room:join',{code,nickname,pin:'1234'});assert.equal(result.passwordChangeRecommended,true);
  const token=result.token;s.disconnect();await new Promise(r=>setTimeout(r,30));s=await connect();
  const resumed=await call(s,'session:resume',{token});assert(resumed.ok,resumed.error);assert.equal(resumed.passwordChangeRecommended,true);
  const changed=await call(s,'student:password',{currentPin:'1234',pin:'5678'});assert(changed.ok,changed.error);
  await call(s,'room:leave');result=await call(s,'room:join',{code,nickname,pin:'5678'});assert.equal(result.passwordChangeRecommended,false);
  await call(s,'room:leave');
 }
 const safe=await call(await connect(),'room:join',{code,nickname:'변경한학생',pin:'5678'});assert.equal(safe.passwordChangeRecommended,false);
 const teacherRoom=game.store.snapshot(game.store.rooms.get(code),game.store.rooms.get(code).players.get(created.selfId));
 assert(!JSON.stringify(teacherRoom).includes('passwordChangeRecommended'));
});
