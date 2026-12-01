import test from 'node:test';
import assert from 'node:assert/strict';
import {readNotice,saveNotice,validateTemple,koreaDay} from '../server/temple.js';
import {readingFixture,call,ok} from './helpers/reading-fixture.js';
import {MAP,PLAZA_ID} from '../shared/config.js';

test('notice history uses Korea midnight, saved dates descending, and detached read-only views',()=>{
 const before=Date.parse('2026-11-30T14:59:59Z'),room={};
 saveNotice(room,'지난 준비물\n지난 과제',[1],before);
 const today=readNotice(room,undefined,before+1000);
 assert.equal(today.date,'2026-12-01');assert.equal(today.text,'');assert.deepEqual(today.noticeDates,['2026-11-30']);
 const past=readNotice(room,'2026-11-30',before+1000);assert(past.isPast);assert.equal(past.taskLines.length,1);
 past.taskLines.length=0;past.text='변경';assert.equal(readNotice(room,'2026-11-30',before+1000).text,'지난 준비물\n지난 과제');
 for(const date of [null,123,{},'2026-12-02','2026-02-30','2025-01-01'])assert.throws(()=>readNotice(room,date,before+1000));
 assert.equal(readNotice({}).noticeDates.length,0);
});

test('notice selection keeps the existing 30-record limit and survives validation',()=>{
 const room={},start=Date.parse('2026-10-01T01:00:00Z');
 for(let i=0;i<32;i++)saveNotice(room,'알림 '+i,[],start+i*86400000);
 const now=start+31*86400000,today=readNotice(room,undefined,now);
 assert.equal(today.noticeDates.length,29);assert.equal(today.text,'알림 31');
 const copy={temple:validateTemple(room.temple)};
 assert.deepEqual(readNotice(copy,today.noticeDates[0],now),readNotice(room,today.noticeDates[0],now));
 assert.throws(()=>readNotice(room,koreaDay(start),now));
});

test('real notice reads enforce proximity, history is not editable, old dates cannot overwrite today, restart retains history',async t=>{
 const f=await readingFixture(t),objectId='pillar-notice',pillar=MAP.objects.find(o=>o.id===objectId);
 const near=p=>Object.assign(p,{mapId:PLAZA_ID,x:pillar.x+65,y:pillar.y});
 near(f.teacherPlayer);const yesterday=ok(await call(f.teacher,'temple:save',{objectId,text:'지난 알림',taskLineIndexes:[]})).date;
 f.advance(2000);near(f.teacherPlayer);const today=ok(await call(f.teacher,'temple:save',{objectId,text:'오늘 알림',taskLineIndexes:[]})).date;
 assert.notEqual(yesterday,today);near(f.p);
 const past=ok(await call(f.student,'temple:read',{objectId,date:yesterday}));assert.equal(past.text,'지난 알림');assert.equal(past.canEdit,false);
 assert.equal(ok(await call(f.teacher,'temple:read',{objectId,date:yesterday})).canEdit,false);
 assert.equal((await call(f.student,'temple:save',{objectId,text:'위조'})).ok,false);
 assert.equal((await call(f.teacher,'temple:save',{objectId,date:yesterday,text:'과거 덮어쓰기'})).ok,false);
 assert.equal(ok(await call(f.teacher,'temple:read',{objectId})).text,'오늘 알림');
 f.p.mapId='star-street';assert.equal((await call(f.student,'temple:read',{objectId,date:yesterday})).ok,false);
 await f.restart();near(f.p);
 const restored=ok(await call(f.student,'temple:read',{objectId,date:yesterday}));assert.equal(restored.text,'지난 알림');assert.deepEqual(restored.noticeDates,[yesterday]);
});
