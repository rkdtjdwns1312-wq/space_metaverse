import test from 'node:test';
import assert from 'node:assert/strict';
import {scryptSync} from 'node:crypto';
import {mkdtemp,rm,readFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {io} from 'socket.io-client';
import {pinHash,checkPin,hasDefaultPin} from '../server/pin-auth.js';
import {createClassroomServer} from '../server/app.js';

test('student passwords accept legacy digits and exact 4–64 character text without trimming or truncating',()=>{
  for(const value of ['0123','abcd','별빛교실!','Mixed123!',' leading space ','a'.repeat(64)]){
    const p={pin:pinHash(value)};checkPin(p,value);assert.equal(hasDefaultPin(p),false);
    assert.throws(()=>checkPin(p,value+'x'));
  }
  assert(hasDefaultPin({pin:pinHash('1234')}));
  for(const invalid of [null,1234,'','abc','x'.repeat(65),'test\n','test\0'])assert.throws(()=>pinHash(invalid));
  const salt='legacy-salt',password='Existing-Long!';
  checkPin({pin:{salt,hash:scryptSync(password,salt,32).toString('hex'),failures:0,lockedUntil:0}},password);
});

test('wrong text passwords still count toward the five-attempt lock',()=>{
  const p={pin:pinHash('Safe-password!')};
  for(let i=0;i<5;i++)assert.throws(()=>checkPin(p,'Wrong-password!'),/맞지/);
  assert.throws(()=>checkPin(p,'Safe-password!'),/1분/);
});

test('student change, teacher reset, master and creation use long passwords; restart preserves assets and credentials stay private',async t=>{
  const dir=await mkdtemp(join(tmpdir(),'password-length-')),sockets=[],key='isolated-password-test';
  let game=createClassroomServer({teacherKey:key,dataDir:dir,studentHours:false}),address=await game.listen();
  t.after(async()=>{for(const s of sockets)s.disconnect();await game.close();await rm(dir,{recursive:true,force:true});});
  const call=(s,event,data={})=>s.timeout(5000).emitWithAck(event,data);
  async function connect(){const s=io('http://127.0.0.1:'+address.port,{transports:['websocket'],reconnection:false});sockets.push(s);await new Promise((r,j)=>{s.once('connect',r);s.once('connect_error',j);});return s;}
  const teacher=await connect(),created=await call(teacher,'room:create',{teacherKey:key,title:'검사',studentAccounts:[{nickname:'검사학생',pin:'Original!123'}]});assert(created.ok,created.error);
  const code=created.room.code,s=await connect(),login=await call(s,'room:join',{code,nickname:'검사학생',pin:'Original!123'});assert(login.ok,login.error);
  const id=login.selfId;assert((await call(teacher,'shards:give',{playerId:id,amount:7})).ok);
  assert.equal((await call(teacher,'student:password',{currentPin:'Original!123',pin:'Forged!123'})).ok,false);
  assert.equal((await call(s,'student:password',{currentPin:'Incorrect!',pin:'Changed!123'})).ok,false);
  const save=game.store.files.save.bind(game.store.files);game.store.files.save=()=>{throw Error('password test save failure');};
  try{assert.equal((await call(s,'student:password',{currentPin:'Original!123',pin:'Changed!123'})).ok,false);}finally{game.store.files.save=save;}
  const changed=await call(s,'student:password',{currentPin:'Original!123',pin:'Changed!123'});assert(changed.ok,changed.error);assert.notEqual(changed.token,login.token);assert(!game.store.sessions.has(login.token));
  await call(s,'room:leave');assert.equal((await call(s,'room:join',{code,nickname:'검사학생',pin:'Original!123'})).ok,false);
  assert((await call(s,'room:join',{code,nickname:'검사학생',pin:'Changed!123'})).ok);
  const finalPassword='Z'.repeat(62)+'!?';assert((await call(teacher,'student:pin:set',{playerId:id,pin:finalPassword})).ok);
  assert.equal((await call(s,'room:join',{code,nickname:'검사학생',pin:'Changed!123'})).ok,false);
  assert((await call(s,'room:join',{code,nickname:'검사학생',pin:finalPassword})).ok);
  const master=await call(teacher,'master:create',{nickname:'검사마스터',pin:'Master!123',constellationId:'hercules'});assert(master.ok,master.error);
  assert((await call(teacher,'student:update',{playerId:master.playerId,nickname:'검사마스터',pin:'Master-New!'})).ok);
  const stored=await readFile(join(dir,code+'.json'),'utf8');for(const secret of ['Original!123','Changed!123',finalPassword,'Master-New!'])assert(!stored.includes(secret));
  await game.close();game=createClassroomServer({teacherKey:key,dataDir:dir,studentHours:false});address=await game.listen();
  const back=await call(await connect(),'room:join',{code,nickname:'검사학생',pin:finalPassword});assert(back.ok,back.error);assert.equal(back.selfId,id);assert.equal(back.room.players.find(p=>p.id===id).starShards,7);assert(!JSON.stringify(back.room).includes(finalPassword));assert(!('pin' in back.room.players.find(p=>p.id===id)));
  assert((await call(await connect(),'room:join',{code,nickname:'검사마스터',pin:'Master-New!'})).ok);
});
