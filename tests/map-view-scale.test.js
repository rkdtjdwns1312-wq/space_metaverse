import test from 'node:test';
import assert from 'node:assert/strict';
import {mapViewScale,normalizeMapViewLevel} from '../client/map-view-scale.js';
test('four distances widen monotonically and the last fits the whole map on desktop and mobile',()=>{
 for(const rect of [{width:1280,height:900},{width:390,height:844},{width:740,height:360}]){
  const bounds={width:3600,height:4200},scales=[0,1,2,3].map(l=>mapViewScale(rect,bounds,l));
  assert(scales.every(Number.isFinite));assert(scales[0]>scales[1]&&scales[1]>scales[2]&&scales[2]>scales[3]);
  assert(bounds.width*scales[3]<=rect.width+1e-8);assert(bounds.height*scales[3]<=rect.height+1e-8);
 }
});
test('small maps are never cropped to pretend there are more zoom levels; invalid setting resets near',()=>{
 const rect={width:1200,height:760},bounds={width:100,height:100};
 for(const l of [0,1,2,3])assert.equal(mapViewScale(rect,bounds,l),7.6);
 for(const l of [-1,4,Infinity,NaN,1.5,'2',null])assert.equal(normalizeMapViewLevel(l),0);
});
