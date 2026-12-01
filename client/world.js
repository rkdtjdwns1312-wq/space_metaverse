import {createProjectileEffects} from './projectile-effects.js';
import {createRenderQuality,RENDER_QUALITY_KEY,intersectsView} from './render-quality.js';
import {createAvatarLabelCache} from './avatar-label-cache.js';
import {spiritKingLabelTop,monsterManaLayout} from './boss-label-layout.js';
import {createAquariusEffects,preloadAquarius} from './aquarius-effects.js';
import {preloadWater,drawWaterAura,drawWaterProjectile} from './water-effects.js';
import {drawTranscendentStars} from './transcendent-stars.js';
import {preloadSwan,drawSwanAura} from './swan-effects.js';
import {waterFrameAt,cetusAuraFrameAt} from '/shared/water-skills.js';
import {cetusWalkFrames,drawCetusAura} from './cetus-animation.js';
import {geminiWalkFrames} from './gemini-animation.js';
import {aquariusWalkFrames} from './aquarius-animation.js';
import {capricornWalkFrames} from './capricorn-animation.js';
import {taurusWalkFrames} from './taurus-animation.js';
import {libraWalkFrames} from './libra-animation.js';
import {herculesWalkFrames} from './hercules-animation.js';
import {corvusWalkFrames} from './corvus-animation.js';
import {constellationWalkFrame,locomotionProfile,createLocomotionClock} from './constellation-locomotion.js';
import {locomotionMode} from './locomotion-gait.js';
import {createBodyMotion} from './locomotion-body.js';
import {drawDuelArcade} from './duel-arcade-art.js';
import {drawHallOfFame} from './hall-of-fame-art.js';
import {drawCozyProp} from './cozy-activities-art.js';
import {swanFrameAt} from '/shared/swan-skills.js';
import {preloadOphiuchus,createOphiuchusEffects} from './ophiuchus-effects.js';
import {preloadGemini} from './gemini-effects.js';
import {preloadAries,drawAriesCloud} from './aries-effects.js';
import {drawTaurusDash} from './taurus-effects.js';
import {drawHerculesAttack,drawHerculesShield,drawHerculesBurst} from './hercules-effects.js';
import {drawLibraAura} from './libra-effects.js';
import {drawCoronaAttack,drawCoronaAura,drawCoronaBodyAura,drawCoronaFall} from './corona-effects.js';
import {drawCapricornAttack,drawCapricornBlessing} from './capricorn-effects.js';
import {drawLeoAttack,drawLeoRoar} from './leo-effects.js';
import {drawBlackHoleGround,drawBlackStar} from './black-hole-art.js';
import {createDamageNumbers} from './damage-numbers.js';
import {drawCorvus,preloadCorvus} from './corvus-effects.js';
import {appearanceLevelOf,CORVUS_VFX} from '/shared/character-skills.js';
import {avatarRenderPoint} from '/shared/avatar-boundary.js';
import {equipmentBonus} from '/shared/equipment.js';
import {createInteriorBoardUI} from './interior-board-ui.js';
import {marketInteraction} from '/shared/market.js';
import {drawStarlightArchive,drawPlazaLandmark,drawMissionBoard,drawDepartmentHome,drawBazaar,drawPaintedStarShop,drawPlazaSign} from './plaza-props.js';
import {departmentSite,DEPARTMENT_ZONE,plazaLayoutOf} from '/shared/plaza-layout.js';
import {streetGeometryOf} from '/shared/street-layout.js';
import {originFloor} from '/shared/origin-floor.js';
import {paradiseFloor} from '/shared/paradise-floor.js';
import {visualGateFloor} from './visual-floor.js';
import {VALLEY_POLYGONS} from '/shared/valley-layout.js';
import {propShadowProfile,drawPropShadow,clipPropShadowFloor} from './prop-shadows.js';
import {drawPlazaGround,drawPlazaPillar,drawDepartmentGuide,drawExplorationFlask} from './plaza-art.js';
import {drawExplorationAura} from './exploration-aura.js';
import {drawLifeStar} from './life-star-art.js';
import {drawValleyAltar} from './valley-art.js';
import {drawInteriorFloor,drawInteriorProp,drawInteriorDecoration} from './interior-art.js';
import {drawStreetGround,drawStreetFountain} from './street-art.js';
import {drawCachedStreetProp} from './street-prop-cache.js';
import {prepareMapArt} from './map-art-ready.js';
import {createMapTransitionPreload} from './map-transition-preload.js';
import {whaleMapImage,mapImageReady} from './map-image.js';
import {drawPaintedProp,PAINTED_PROPS} from './painted-props.js';
import {departmentVisualBox} from './department-art.js';
import {drawPaintedGate,gateVisualBox,gateLabelBaseline,gateLabelBelow,gateShadowProfile} from './gate-art.js';
import {drawWaterMonster} from './water-monster-art.js';
import {drawLv2Monster} from './lv2-monster-art.js';
import {drawSunMonster} from './sun-monster-art.js';
import {drawCelestialMonster,CELESTIAL_MONSTER_ART} from './celestial-monster-art.js';
import {drawBossMonster,bossMonsterBounds} from './boss-monster-art.js';
import {drawGuardianMonster} from './guardian-monster-art.js';
import {drawSpiritOrb} from './spirit-orb-art.js';
import {drawDarkStarGround,darkStarObjectLayers,drawDarkStarPuzzleHint} from './dark-star-skills-art.js';
import {drawSpiritBlueStar} from './spirit-blue-star-art.js';
import {prepareMonsterArt} from './monster-art-ready.js';
import {darkStarMap,dormantDarkStar} from '/shared/dark-star.js';
import {drawDarkStarStatue} from './dark-star-art.js';
import {truthCreatorMap,dormantTruthCreator} from '/shared/truth-creator.js';
import {drawTruthCreatorStatue,drawTruthCreatorGround,truthCreatorObjectLayers} from './truth-creator-art.js';
import {forgottenConstellationMap,dormantForgottenConstellation} from '/shared/forgotten-constellation.js';
import {starRecordMap,dormantStarRecord} from '/shared/star-record.js';
import {drawConstellationLine,drawConstellationPoint} from './forgotten-links-art.js';
import {drawNamePortrait} from './forgotten-name-portraits.js';
import {drawForgottenStatue,drawHomingStar} from './forgotten-constellation-art.js';
import {drawGatherCount,drawGatherStar} from './forgotten-gather-art.js';
import {mapViewScale,normalizeMapViewLevel} from './map-view-scale.js';
import {STEADY_WALK_KEY,walkCameraAxis} from './walk-camera.js';
import {drawStarRecordStatue,drawStarRecordRays,drawStarRecordMath} from './star-record-art.js';
import {serenaMap,dormantSerena} from '/shared/serena.js';
import {drawSerenaExplosion} from './serena-art.js';
import {drawNokseraWarning,drawNokseraBurst} from './noksera-skill.js';
import {drawNokseraMoon} from './noksera-moon.js';
import {NOKSERA_HORN_BURST} from '/shared/boss-skills.js';
import {drawSerenaGround,drawSerenaMarks} from './serena-skill-art.js';
import {LEOON_ROAR,LEOON_CHARGE} from '/shared/boss-skills.js';
import {drawLeoonWarning,drawLeoonImpact} from './leoon-skill.js';
import {drawEquipmentAura} from './equipment-aura.js';
import {drawBabyStar} from './baby-star-art.js';
import {drawCraftingMachine} from './crafting-art.js';
import {drawEnergyShop} from './energy-shop-art.js';
import {drawStarCard} from './star-card-art.js';
import {ATTACK_VISUAL} from '/shared/combat.js';
import {skillEffectById} from '/shared/skill-effects.js';
import {drawSkillEffect} from './skill-effects.js';
import {drawSagittarius,preloadSagittarius} from './sagittarius-effects.js';
import { STATIC_MAPS, mapOf, PLAZA_ID, DEPARTMENT_ID, MARKET_ID, PLANET, STREET_ID, GARDEN_ID, VALLEY_ID, MAP, STREET, templateOf, planetIdOfMap, itemOf } from '/shared/config.js';
import { drawCrossroads, drawParadise, drawStarParadise, drawRainbowSpace, drawValley, drawStarOrigin, drawSleepingStars } from './scenery.js';
import {drawOriginStatue} from './origin-art.js';
import * as config from '/shared/config.js';
import { createMotionTrack, createPositionClock } from './motion.js';
import {monsterType,monsterVisualScale} from '/shared/monsters.js';
import {drawMonster} from './monster-art.js';
import {constellationOf} from '/shared/constellations.js';
import {avatarLabel} from '/shared/avatar-label.js';
import {TEACHER_AVATAR} from '/shared/teacher-avatar.js';
import {ENERGY_DROPS} from '/shared/energy-drops.js';
import {avatarSizeOf} from '/shared/avatar-size.js';
const TEACHER_SPRITE=TEACHER_AVATAR.sprite;
const ASTEROID_SPRITE='/assets/avatars/little-asteroid.png';
const ASTEROID_CROP=Object.freeze({x:310,y:347,width:633,height:613});
const asteroidDrawings=new WeakMap();
function asteroidDrawing(sprite){
  if(!asteroidDrawings.has(sprite)){
    // Keep a small oversampled drawing for ordinary world views instead of
    // rescaling its 633x613 original for every student, every frame.
    const drawing=document.createElement('canvas');drawing.width=drawing.height=128;
    const c=drawing.getContext('2d');c.imageSmoothingQuality='high';
    c.drawImage(sprite,ASTEROID_CROP.x,ASTEROID_CROP.y,ASTEROID_CROP.width,ASTEROID_CROP.height,0,0,128,128);
    asteroidDrawings.set(sprite,drawing);
  }
  return asteroidDrawings.get(sprite);
}
import {interiorDecorStyle,interiorDecorColor} from '/shared/interior-decor.js';
const avatarSprites=new Map();
const AVATAR_SPRITE_LIMIT=96;
const portraitPlayers=new WeakMap();
// 초상화 배경은 진화 단계마다 별도로 교체합니다. LV5 변신 전후와 교사는 가장 화려한 신전을 사용합니다.
const portraitBackgrounds=Array.from({length:5},(_,index)=>`/assets/portrait-backgrounds/lv${index+1}.webp`);
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
// 원화는 그대로 두고 주변 성운의 밝기·회전만 천천히 바꿉니다.
function celestialAura(ctx,color,r,time){
  const phase=reducedMotion.matches?0:time/2400;
  ctx.save();ctx.rotate(Math.sin(phase)*.12);
  const glow=ctx.createRadialGradient(0,0,r*.15,0,0,r);
  glow.addColorStop(0,color+'60');glow.addColorStop(.55,color+'30');glow.addColorStop(1,color+'00');
  ctx.fillStyle=glow;ctx.globalAlpha*=.8+Math.sin(phase)*.15;
  ctx.scale(1, .8+Math.sin(phase+.7)*.06);ctx.fillRect(-r,-r,r*2,r*2);
  for(let i=0;i<5;i++){const a=i*Math.PI*2/5+.2;drawStar(ctx,Math.cos(a)*r*.8,Math.sin(a)*r*.8,1.7+(Math.sin(phase+i)+1)*.5,'#fff3cf');}
  ctx.restore();
}
function loadedAvatarSprite(path,onLoad){
  if(!path)return null;
  let image=avatarSprites.get(path);
  if(!image){image=new Image();image.src=path;}
  // Animation masks/poses use WeakMaps keyed by these images. Drop old level
  // art so a long classroom session does not keep every visited pose set alive.
  avatarSprites.delete(path);avatarSprites.set(path,image);
  while(avatarSprites.size>AVATAR_SPRITE_LIMIT)avatarSprites.delete(avatarSprites.keys().next().value);
  if(image.complete&&image.naturalWidth)return image;
  if(onLoad)image.addEventListener('load',onLoad,{once:true});
  return null;
}
const CHAT=config.CHAT||{maxLength:100,bubbleBaseMs:3000,bubblePerCharMs:90,bubbleMaxMs:12000};
const NEAR=(config.RULES?.radius||16)+(config.INTERACT?.radius||40);
// 여러 캔버스(광장 지도·아바타 카드 일러스트)에서 함께 쓰는 별 그리기.
function drawStar(ctx,x,y,r,fill){
  ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,s=i%2?r*.47:r;
    i?ctx.lineTo(x+Math.cos(a)*s,y+Math.sin(a)*s):ctx.moveTo(x+Math.cos(a)*s,y+Math.sin(a)*s);}
  ctx.closePath();ctx.fillStyle=fill;ctx.fill();
}
// Canvas renderer만 교체하면 서버 규칙을 바꾸지 않고 그림을 바꿀 수 있습니다.
// 행성은 정적 목록이 아니라 room.planets 스냅샷(가변 개수, 최대 PLANET.maxPerRoom)입니다.
function starRecordNow(effects){
  // Countdown deadlines are server timestamps. A PC clock that is fast must not shorten them.
  return Number.isFinite(effects?.serverNow)&&Number.isFinite(effects?.receivedAt)
    ?effects.serverNow+Math.max(0,performance.now()-effects.receivedAt):Date.now();
}
export function createWorld(canvas) {
  let savedQuality;try{savedQuality=localStorage.getItem(RENDER_QUALITY_KEY);}catch{}
  const FRIEND_WALK_REDUCTION_KEY='woozooclass-friend-walk-reduction-v1';
  let friendWalkReduction=false;try{friendWalkReduction=localStorage.getItem(FRIEND_WALK_REDUCTION_KEY)==='true';}catch{}
  let steadyWalk=true;try{steadyWalk=localStorage.getItem(STEADY_WALK_KEY)!=='false';}catch{}
  let followView=null;
  const quality=createRenderQuality({mode:savedQuality,lowPower:navigator.hardwareConcurrency<=2||navigator.deviceMemory<=2});
  const avatarLabels=createAvatarLabelCache();
  const interiorBoard=createInteriorBoardUI(canvas);
  const ctx=canvas.getContext('2d'); let players=[],selfId=null,planets=[],proposals=[],myMapId=PLAZA_ID,placement=null,placing=false;
  const points=new Map(),tracks=new Map(),bubbles=new Map();
  let positionTime=createPositionClock();
  const cetusLastPoint=new Map(),cetusMovingUntil=new Map();
  const geminiLastPoint=new Map(),geminiMovingUntil=new Map(),geminiMovingSince=new Map();
  const aquariusLastPoint=new Map(),aquariusMovingUntil=new Map(),aquariusMovingSince=new Map();
  const capricornLastPoint=new Map(),capricornMovingUntil=new Map(),capricornMovingSince=new Map();
  const taurusLastPoint=new Map(),taurusMovingUntil=new Map(),taurusMovingSince=new Map();
  const libraLastPoint=new Map(),libraMovingUntil=new Map(),libraMovingSince=new Map();
  const herculesLastPoint=new Map(),herculesMovingUntil=new Map(),herculesMovingSince=new Map();
  const corvusLastPoint=new Map(),corvusMovingUntil=new Map(),corvusMovingSince=new Map();
  const extraLocomotion=createLocomotionClock();
  const bodyMotion=createBodyMotion();
  const projectiles=createProjectileEffects(canvas);
  const aquarius=createAquariusEffects(canvas);
  const poisonZones=createOphiuchusEffects(canvas);
  let hits=[],starCards=[],campaignSigns=[],energyDrops=[],lootRolls=[],exploration=null,objectUpdateIds=new Set(),serena=dormantSerena(),darkStar=dormantDarkStar(),starRecord=dormantStarRecord(),forgottenConstellation=dormantForgottenConstellation(),truthCreator=dormantTruthCreator();
  let waterAuras=[],waterPulses=[],swanAuras=[],ariesClouds=[],taurusDashes=[],herculesShields=[],herculesBursts=[],libraAuras=[],coronaAuras=[],coronaFalls=[],capricornBlessings=[],leoRoars=[];
  const lastSwanAura=new Map();
  function swanVisualFor(playerId,live,time){
    if(live){lastSwanAura.set(playerId,{...live,vanishedAt:null});return live;}
    const previous=lastSwanAura.get(playerId);if(!previous)return null;
    previous.vanishedAt??=time;
    if(time-previous.vanishedAt>=500){lastSwanAura.delete(playerId);return null;}
    return {...previous,startsAt:time-(previous.durationMs-500)-(time-previous.vanishedAt)};
  }
  let sagittariusCasts=[],sagittariusEffects=[];
  const myEnergyDrops=()=>energyDrops.filter(d=>d.mapId===myMapId&&d.expiresAt>Date.now()&&
    (d.publicAt<=Date.now()?d.remaining>0:d.shares.some(s=>s.playerId===selfId&&s.amount>0)));
  const damageNumbers=createDamageNumbers();
  let monsters=[],spiritOrbs=[],spiritBlueStars=[];const monsterAttacks=new Map();const monsterTracks=new Map(),monsterPoints=new Map();
  const linksHint=document.getElementById('constellation-links-hint');
  function setMonsters(data){
    monsters=data;const now=performance.now();
    for(const m of monsters)if(m.serenaSkillEffects)m.serenaSkillEffects={...m.serenaSkillEffects,receivedAt:now};
    for(const m of monsters)if(m.darkStarEffects)m.darkStarEffects={...m.darkStarEffects,receivedAt:now};
    for(const m of monsters)if(m.truthCreatorEffects)m.truthCreatorEffects={...m.truthCreatorEffects,receivedAt:now};
    for(const m of monsters)if(m.homingStar)m.homingStar={...m.homingStar,receivedAt:now};
    for(const m of monsters)if(m.homingStars)m.homingStars=m.homingStars.map(shot=>({...shot,receivedAt:now}));
    for(const m of monsters)if(m.constellationLinks)m.constellationLinks={...m.constellationLinks,receivedAt:now};
    for(const m of monsters)if(m.constellationNames)m.constellationNames={...m.constellationNames,receivedAt:now};
    for(const m of monsters)if(m.constellationGather)m.constellationGather={...m.constellationGather,receivedAt:now};
    for(const m of monsters)if(m.starRecordEffects)m.starRecordEffects={...m.starRecordEffects,receivedAt:now};
    for(const m of monsters)if(m.mapId===myMapId)void prepareMonsterArt(monsterType(m.typeId)?.shape);
    for(const m of monsters){if(!monsterTracks.has(m.id))monsterTracks.set(m.id,createMotionTrack());monsterTracks.get(m.id).push(m.x,m.y,m.mapId,now);}
    for(const id of monsterTracks.keys())if(!monsters.some(m=>m.id===id)){monsterTracks.delete(id);monsterPoints.delete(id);}
  }
  let view={x:0,y:0,scale:1},viewLevel=0,mapArt=null;
  const mapPreload=createMapTransitionPreload({prepare:prepareMapArt,mapOf});
  function recordPosition(p,now,options){
    if(!tracks.has(p.id))tracks.set(p.id,createMotionTrack());
    tracks.get(p.id).push(p.x,p.y,p.mapId||PLAZA_ID,now,options);
  }
  const stars=Array.from({length:105},(_,i)=>({x:(i*137+41)%1200,y:(i*191+23)%760,r:i%5===0?2:1}));
  const star=(x,y,r,fill)=>drawStar(ctx,x,y,r,fill);
  function currentMap(){return forgottenConstellationMap(truthCreatorMap(starRecordMap(darkStarMap(serenaMap(mapOf(myMapId,planets.map(p=>({...p,kind:'planet'}))),serena),darkStar),starRecord),truthCreator),forgottenConstellation);}
  let placementPlanetId=null;
  function placementOk(pt){
    const r=PLANET.radius+(config.RULES?.radius||16);
    if(!departmentSite(pt.x,pt.y,r))return false;
    if(pt.x<r||pt.y<r||pt.x>mapOf(DEPARTMENT_ID).width-r||pt.y>mapOf(DEPARTMENT_ID).height-r)return false;
    if((PLANET.reserved||[]).some(z=>{const cx=Math.max(z.x,Math.min(pt.x,z.x+z.width)),cy=Math.max(z.y,Math.min(pt.y,z.y+z.height));return Math.hypot(pt.x-cx,pt.y-cy)<PLANET.radius;}))return false;
    const bodies=[...mapOf(DEPARTMENT_ID,[]).objects,...planets.filter(p=>p.id!==placementPlanetId),...proposals];
    return !bodies.some(o=>Math.hypot(pt.x-o.x,pt.y-o.y)<PLANET.radius+(o.radius||PLANET.radius)+PLANET.minGap);
  }
  // 행성 종류(templateOf(o.templateId).look)에 따라 겉모습을 다르게 꾸며 줍니다. 종류를 모르면 장식 없이 기본 모양만 그립니다.
  function drawPlanetLook(o,template,time){
    const look=template.look;
    if(look==='ribbon'){
      ctx.save();ctx.beginPath();ctx.arc(o.x,o.y,o.radius,0,Math.PI*2);ctx.clip();
      ctx.translate(o.x,o.y);ctx.rotate(-.5);ctx.fillStyle='#ffffff59';ctx.fillRect(-o.radius*1.3,-10,o.radius*2.6,20);
      ctx.restore();
    } else if(look==='stripes'){
      ctx.save();ctx.beginPath();ctx.arc(o.x,o.y,o.radius,0,Math.PI*2);ctx.clip();
      ctx.fillStyle='#ffffff4a';for(let i=-1;i<=1;i++)ctx.fillRect(o.x-o.radius,o.y+i*16-6,o.radius*2,8);
      ctx.restore();
    } else if(look==='pages'){
      ctx.strokeStyle='#ffffff66';ctx.lineWidth=2;
      for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(o.x,o.y+6,o.radius*.5+i*8,.15*Math.PI,.85*Math.PI);ctx.stroke();}
    } else if(look==='shield'){
      ctx.strokeStyle='#ffffff80';ctx.lineWidth=3;ctx.beginPath();ctx.arc(o.x,o.y,o.radius-6,0,Math.PI*2);ctx.stroke();
      ctx.strokeStyle='#ffffff45';ctx.lineWidth=2;ctx.beginPath();ctx.arc(o.x,o.y,o.radius-12,0,Math.PI*2);ctx.stroke();
    } else if(look==='ball'){
      for(let i=0;i<5;i++){const a=-Math.PI/2+i*2*Math.PI/5,r=o.radius*.55;
        ctx.fillStyle='#5c5470aa';ctx.beginPath();ctx.arc(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r,4,0,Math.PI*2);ctx.fill();}
    } else if(look==='plate'){
      ctx.strokeStyle='#ffffff70';ctx.lineWidth=2;
      ctx.beginPath();ctx.arc(o.x,o.y,o.radius-8,0,Math.PI*2);ctx.stroke();
      ctx.beginPath();ctx.arc(o.x,o.y,o.radius-16,0,Math.PI*2);ctx.stroke();
    } else if(look==='bolts'){
      for(let i=0;i<6;i++){const a=i*Math.PI/3,r=o.radius-9;
        ctx.fillStyle='#5c5470cc';ctx.beginPath();ctx.arc(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r,3,0,Math.PI*2);ctx.fill();}
    } else if(look==='coins'){
      for(const [dx,dy] of [[-14,-8],[10,-14],[2,12]]){
        ctx.fillStyle='#fff3b0cc';ctx.beginPath();ctx.arc(o.x+dx,o.y+dy,7,0,Math.PI*2);ctx.fill();
        ctx.strokeStyle='#c9a13ecc';ctx.lineWidth=1.4;ctx.stroke();
      }
    } else if(look==='heart'){
      const hg=ctx.createRadialGradient(o.x,o.y,4,o.x,o.y,o.radius*1.3);hg.addColorStop(0,'#ff9fc355');hg.addColorStop(1,'#ff9fc300');
      ctx.fillStyle=hg;ctx.fillRect(o.x-o.radius*1.3,o.y-o.radius*1.3,o.radius*2.6,o.radius*2.6);
    } else if(look==='sparkle'){
      for(let i=0;i<3;i++){const phase=(time||0)/300+i*2,r=o.radius*.6;
        const sx=o.x+Math.cos(phase+i)*r*.5,sy=o.y+Math.sin(phase*1.3+i)*r*.5;
        ctx.save();ctx.globalAlpha=(Math.sin(phase*2+i)+1)/2*.7+.3;star(sx,sy,5,'#ffe59b');ctx.restore();
      }
    } else if(look==='splash'){
      for(const [c,dx,dy] of [['#ff8fa8',-16,-10],['#8fd0ff',10,-14],['#ffe08f',-4,12],['#b78fff',14,8]]){
        ctx.fillStyle=c+'cc';ctx.beginPath();ctx.arc(o.x+dx,o.y+dy,5,0,Math.PI*2);ctx.fill();
      }
    } else if(look==='stars'){
      star(o.x-14,o.y-16,6,'#fff3c2');star(o.x+16,o.y-10,5,'#fff3c2');
      ctx.strokeStyle='#ffffff55';ctx.lineWidth=2;ctx.beginPath();ctx.arc(o.x,o.y,o.radius-5,0,Math.PI*2);ctx.stroke();
    } else if(look==='eye'){
      ctx.strokeStyle='#4a4361aa';ctx.lineWidth=3;ctx.beginPath();ctx.arc(o.x,o.y,o.radius*.5,0,Math.PI*2);ctx.stroke();
      ctx.fillStyle='#4a4361cc';ctx.beginPath();ctx.arc(o.x,o.y,6,0,Math.PI*2);ctx.fill();
    }
  }
  // 광장 지도의 행성 하나(구체+하이라이트+내 소속 테두리+종류별 장식+가운데 아이콘)를 그립니다.
  function drawPlanet(o,myDept,time){
    drawDepartmentHome(ctx,o,myDept,templateOf(o.templateId));
  }
  function drawMap(map,time){
    drawPlazaGround(ctx,map,time);
    ctx.save();clipPropShadowFloor(ctx,plazaLayoutOf(map).polygons);
    for(const o of map.objects)if(streetPropVisible(o))drawPropShadow(ctx,propShadowProfile(o));
    ctx.restore();
    if(map.id===PLAZA_ID&&exploration?.festival&&!quality.reducedEffects){
      // 바닥 위에만 나타나는 축제 별빛. 움직임과 충돌 판정은 건드리지 않습니다.
      for(const [index,[x,y]] of [[1310,1050],[1470,1580],[1700,900],[2020,930],[2280,1190],[2220,1570],[1850,1700],[1150,1310],[1800,1320],[600,510],[600,2100],[2940,2070]].entries()){
        const pulse=1+Math.sin(time/530+index*1.7)*.17;
        ctx.save();ctx.globalAlpha=.76;const light=ctx.createRadialGradient(x,y,2,x,y,52*pulse);
        light.addColorStop(0,'#fff9c9bb');light.addColorStop(1,'#fff9c900');ctx.fillStyle=light;ctx.fillRect(x-55,y-55,110,110);
        star(x,y,11*pulse,index%3===0?'#fff0af':'#fffefa');ctx.restore();
      }
    }
    for(const sign of map.id===PLAZA_ID?campaignSigns:[]){
      ctx.save();ctx.translate(sign.x,sign.y);
      ctx.fillStyle='#64507c55';ctx.beginPath();ctx.ellipse(0,30,52,15,0,0,Math.PI*2);ctx.fill();
      ctx.fillStyle='#796493';ctx.fillRect(-4,0,8,35);
      ctx.fillStyle='#d8c8e9';ctx.beginPath();ctx.roundRect(-56,-38,112,47,8);ctx.fill();
      ctx.strokeStyle='#8265af';ctx.lineWidth=3;ctx.stroke();
      ctx.fillStyle='#fff9e8';ctx.beginPath();ctx.roundRect(-50,-32,100,35,5);ctx.fill();
      ctx.textAlign='center';ctx.fillStyle='#75538f';ctx.font='600 15px "Jua","Malgun Gothic",sans-serif';ctx.fillText('✦ 우리 반 약속 ✦',0,-10);
      ctx.font='12px "Jua","Malgun Gothic",sans-serif';ctx.fillText(sign.nickname,0,23);ctx.restore();
    }
    const me=players.find(p=>p.id===selfId),myDept=me?.departmentId;
    for(const o of map.objects){
      // Known building bounds include labels, the roof and pending-report badge.
      // Unknown art and every combat layer remain uncropped by this predicate.
      if(o.kind==='planet'&&!intersectsView(view,departmentVisualBox(o),220))continue;
      if(o.kind==='life-star'){
        drawLifeStar(ctx,o,time,reducedMotion.matches);
      } else if(o.kind==='exploration'){
        if(exploration?.festival)drawExplorationAura(ctx,o,time,reducedMotion.matches,quality.low);
        drawExplorationFlask(ctx,o,time);
      } else if(o.kind==='star'){
        const glow=ctx.createRadialGradient(o.x,o.y,10,o.x,o.y,110);glow.addColorStop(0,'#ffe9a970');glow.addColorStop(1,'#ffe9a900');
        ctx.fillStyle=glow;ctx.fillRect(o.x-110,o.y-110,220,220);star(o.x,o.y,o.radius,'#fff2c9');star(o.x,o.y,o.radius-7,o.color);
      } else if(o.kind==='gate'){
        drawGate(o);continue;
      } else if(o.kind==='black-hole'){
        drawBlackHole(o,time);continue;
      } else if(o.kind==='andromeda'){
        drawAndromeda(o,time);continue;
      } else if(o.kind==='mission-board'){
        drawMissionBoard(ctx,o);continue;
      } else if(o.kind==='market'){
        drawBazaar(ctx,o);continue;
      } else if(o.kind==='pillar'||o.kind==='starlight-archive'){
        // 기둥은 아래에서 아바타와 발 위치 순서로 함께 그립니다.
        continue;
      } else {
        drawPlanet(o,myDept,time);
      }
      // 가장자리 행성의 긴 이름이 캔버스 밖으로 잘리지 않도록 이름표 x를 안쪽으로 밀어 넣습니다.
      ctx.font='600 17px "Jua","Malgun Gothic",sans-serif';ctx.textAlign='center';ctx.fillStyle='#716389';
      const half=ctx.measureText(o.name).width/2+8,lx=Math.min(map.width-half,Math.max(half,o.x));
      if(o.kind==='pillar'){
        // scenery의 받침대 중심은 o.y입니다. 글씨를 이미지 바닥에 겹쳐 붙입니다.
        ctx.save();ctx.strokeStyle='#fff6fc';ctx.lineWidth=4;ctx.lineJoin='round';
        ctx.strokeText(o.name,lx,o.y+5);ctx.fillText(o.name,lx,o.y+5);ctx.restore();
      }else ctx.fillText(o.name,lx,o.kind==='exploration'?o.y+38:o.y+o.radius+37);
      if(o.kind==='planet'){ctx.font='12px "Jua","Malgun Gothic",sans-serif';ctx.fillStyle='#938aab';ctx.fillText('소속 '+(o.memberCount||0)+'명',lx,o.y+o.radius+53);}
      if(o.kind==='planet'&&o.reportPending){
        ctx.font='16px "Jua","Malgun Gothic",sans-serif';const width=ctx.measureText('실적제출확인요함').width+20;
        const badgeY=departmentVisualBox(o).y-32;
        ctx.fillStyle='#fff1bf';ctx.beginPath();ctx.roundRect(lx-width/2,badgeY,width,28,12);ctx.fill();
        ctx.fillStyle='#805218';ctx.fillText('실적제출확인요함',lx,badgeY+19);
      }
    }
    for(const o of map.id===DEPARTMENT_ID?proposals:[]){
      ctx.save();ctx.globalAlpha=.6;ctx.setLineDash([5,7]);ctx.strokeStyle=o.color;ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(o.x,o.y,PLANET.radius,0,Math.PI*2);ctx.stroke();ctx.restore();
      const template=templateOf(o.templateId);
      if(template){ctx.save();ctx.globalAlpha=.85;ctx.font='22px "Jua","Malgun Gothic",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(template.icon,o.x,o.y);ctx.restore();}
      ctx.font='600 15px "Jua","Malgun Gothic",sans-serif';ctx.textAlign='center';ctx.fillStyle='#716389';
      ctx.fillText(o.name,o.x,o.y+PLANET.radius+22);
      ctx.font='11px "Jua","Malgun Gothic",sans-serif';ctx.fillStyle='#a09ab7';
      ctx.fillText('승인 기다리는 중',o.x,o.y+PLANET.radius+38);
    }
    for(const card of map.id===PLAZA_ID?starCards:[])drawStarCard(ctx,card,time);
    if(placing||placement){
      drawDepartmentGuide(ctx);
      // 배치 모드: 행성을 만들 수 없는 예약 구역(이동 버튼 자리)을 빗금으로 보여 줍니다.
      for(const z of PLANET.reserved||[]){
        ctx.save();ctx.fillStyle='#9a92b41f';ctx.fillRect(z.x,z.y,z.width,z.height);
        ctx.strokeStyle='#9a92b4';ctx.lineWidth=1;ctx.setLineDash([3,5]);ctx.strokeRect(z.x+.5,z.y+.5,z.width-1,z.height-1);ctx.restore();
        ctx.font='12px "Jua","Malgun Gothic",sans-serif';ctx.textAlign='center';ctx.fillStyle='#8f84a6';ctx.fillText(z.label||'만들 수 없는 자리',z.x+z.width/2,z.y+22);
      }
    }
    if(placement){
      // 서버와 같은 규칙으로 미리 보여 주기만 합니다(경계·별·행성·신청과의 간격·예약 구역). 최종 판정은 서버가 합니다.
      const ok=placementOk(placement),color=ok?'#6353ae':'#d0506a';
      ctx.save();ctx.setLineDash([6,6]);ctx.strokeStyle=color;ctx.lineWidth=2;
      ctx.beginPath();ctx.arc(placement.x,placement.y,PLANET.radius,0,Math.PI*2);ctx.stroke();ctx.restore();
      ctx.font='600 13px "Jua","Malgun Gothic",sans-serif';ctx.textAlign='center';ctx.fillStyle=color;
      ctx.fillText(ok?(placementPlanetId?'여기로 이동하기':'여기에 만들기'):'여기는 안 돼요 · 다른 자리를 골라요',placement.x,placement.y+PLANET.radius+20);
    }
  }
  function drawBlackHole(o,time){
    drawPlazaLandmark(ctx,o);
  }
  function drawAndromeda(o,time){drawPlazaLandmark(ctx,o);}
  // 모든 정적 맵과 부서 출구에 공통 원화를 적용합니다.
  function drawGate(o){
    if(!intersectsView(view,gateVisualBox(o),200))return;
    const map=mapOf(myMapId),floor=map.theme==='plaza'?plazaLayoutOf(map).polygons:map.theme==='starlight-street'?streetGeometryOf(map).polygons:myMapId===VALLEY_ID?VALLEY_POLYGONS:visualGateFloor(originFloor(map)||paradiseFloor(map),map)?.points;
    // Gates own this one shadow; the shared prop pass intentionally skips them.
    // On irregular islands only draw where a known floor mask is available.
    if(floor){ctx.save();clipPropShadowFloor(ctx,floor);drawPropShadow(ctx,gateShadowProfile(o));ctx.restore();}
    const box=drawPaintedGate(ctx,o);
    if(o.hideLabel){if(myMapId!==PLAZA_ID||!['gate-assignment','gate-market','gate-department'].includes(o.id))drawPlazaSign(ctx,{x:o.x,y:o.y+65,lines:[(STATIC_MAPS[o.target]?.name||o.name)+' 가는 길']});return;}
    if(myMapId===STREET_ID)return;
    ctx.font='600 19.5px "Jua","Malgun Gothic",sans-serif';ctx.textAlign='center';ctx.fillStyle='#6a5f8a';
    const destination=STATIC_MAPS[o.target],bounds=mapOf(myMapId);
    const labelX=o.x;
    const width=Math.max(78,Math.min(345,2*Math.min(o.x,bounds.width-o.x)-12));
    const label=o.destinationLabel||destination?.name||String(o.name).replace(/[←↑→↓↔↕⬅⬆➡⬇]/gu,'').trim();
    ctx.strokeStyle='#fff9fc';ctx.lineWidth=5;
    const labelY=gateLabelBaseline(ctx,label,box,gateLabelBelow(o,bounds));
    ctx.strokeText(label,labelX,labelY,width);ctx.fillText(label,labelX,labelY,width);
  }
  // 맵 아래쪽의 작은 집 상점. 지붕 위에 간판을 붙입니다.
  function drawShop(o){drawPaintedStarShop(ctx,o);}

  function drawLamp(o){
    const poleTop=o.y-o.radius*1.6;
    ctx.strokeStyle='#c8bde8';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(o.x,o.y+o.radius*.6);ctx.lineTo(o.x,poleTop);ctx.stroke();
    const glow=ctx.createRadialGradient(o.x,poleTop,2,o.x,poleTop,42);
    glow.addColorStop(0,'#fff2c9cc');glow.addColorStop(1,'#fff2c900');
    ctx.fillStyle=glow;ctx.fillRect(o.x-42,poleTop-42,84,84);
    ctx.fillStyle=o.color||'#fff2c9';ctx.beginPath();ctx.arc(o.x,poleTop,10,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='#e8dba0';ctx.lineWidth=2;ctx.stroke();
  }
  const streetPropVisible=o=>!(o.x+300<view.x||o.x-300>view.x+view.width||o.y+150<view.y||o.y-360>view.y+view.height);
  function drawStreet(map,time){
    drawStreetGround(ctx,map,{fountain:false});
    // Ground shadows precede every prop/avatar, including depth-sorted stations.
    ctx.save();clipPropShadowFloor(ctx,streetGeometryOf(map).polygons);
    for(const o of map.objects)if(streetPropVisible(o))drawPropShadow(ctx,propShadowProfile(o,PAINTED_PROPS[o.kind]));
    ctx.restore();
    for(const o of map.objects){
      // Include the complete roof, sign and glow, even with the foot offscreen.
      // The old loop repainted every station and arcade at the opposite end.
      // 발전소는 캐릭터와 발밑 깊이를 비교해 아래 레이어 단계에서 한 번만 그립니다.
      if(o.kind?.endsWith('-station')||o.kind==='star-angel-statue'||!streetPropVisible(o))continue;
      if(drawCachedStreetProp(ctx,o,mapArt?.status==='ready'))continue;
      if(o.kind==='gate'){drawGate(o);continue;}
      if(o.kind==='shop'){drawShop(o);continue;}
      if(o.kind==='energy-shop'){drawEnergyShop(ctx,o);continue;}
      if(o.kind==='crafting'){drawCraftingMachine(ctx,o);continue;}
      if(o.kind==='lamp'){drawLamp(o);continue;}
      if(o.kind==='duel-arcade'){drawDuelArcade(ctx,o);continue;}
      if(o.kind==='hall-of-fame'){drawHallOfFame(ctx,o,time);continue;}
      if(o.kind==='arcade'){
        if(drawPaintedProp(ctx,o))continue;
        ctx.fillStyle=o.color;ctx.beginPath();ctx.roundRect(o.x-33,o.y-58,66,92,12);ctx.fill();ctx.strokeStyle='#ffffffbb';ctx.lineWidth=3;ctx.stroke();
        ctx.fillStyle='#565078';ctx.beginPath();ctx.roundRect(o.x-25,o.y-46,50,43,7);ctx.fill();star(o.x,o.y-24,12,'#fff2b2');
        ctx.fillStyle='#faf2ff';ctx.beginPath();ctx.arc(o.x-13,o.y+12,7,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(o.x+15,o.y+12,4,0,Math.PI*2);ctx.fill();
        ctx.font='14px Jua,sans-serif';ctx.textAlign='center';ctx.fillStyle='#514771';ctx.fillText(o.name,o.x,o.y+58);
      }
    }
    ctx.font='13px "Jua","Malgun Gothic",sans-serif';ctx.fillStyle='#ded6f5';ctx.textAlign='center';
  }
  function drawInterior(map,time){
    if(map.id==='black-hole')return drawBlackHoleInterior(map,time);
    if(map.theme==='whale-stomach')return drawWhaleStomach(map,time);
    const planet=planets.find(p=>p.id===map.planetId);
    drawInteriorFloor(ctx,map,planet);
    ctx.save();ctx.beginPath();ctx.rect(0,0,map.width,map.height);ctx.clip();
    for(const o of map.objects)drawPropShadow(ctx,propShadowProfile(o));
    ctx.restore();
    for(const o of map.objects){
      if(o.kind==='door'){drawGate({...o,target:DEPARTMENT_ID});drawInteriorDecoration(ctx,o,interiorDecorStyle(planet?.interiorDecor,o.id));}
      else drawInteriorProp(ctx,o,planet);
    }
  }
  function drawWhaleStomach(map,time){
    const w=map.width,h=map.height;
    const floor=ctx.createRadialGradient(w/2,h/2,35,w/2,h/2,w*.62);
    floor.addColorStop(0,'#273149');floor.addColorStop(.55,'#171d31');floor.addColorStop(1,'#0c1021');
    ctx.fillStyle=floor;ctx.fillRect(0,0,w,h);
    const background=whaleMapImage();
    if(mapImageReady(background))ctx.drawImage(background,0,0,w,h);
    ctx.save();
    // 원화의 넓은 바닥은 아바타가 보이도록 비워 두고 작은 별빛만 덧그립니다.
    for(let i=0;i<30;i++){
      const x=70+(i*181)%1060,y=50+(i*223)%660,pulse=reducedMotion.matches ? .3 : .3+.15*Math.sin(time*.001+i);
      ctx.globalAlpha=pulse;ctx.fillStyle=i%3?'#a9c7ee':'#e9d5f7';ctx.beginPath();ctx.arc(x,y,i%4===0?2:1,0,Math.PI*2);ctx.fill();
    }
    ctx.globalAlpha=1;ctx.textAlign='center';ctx.font='700 34px "Jua","Malgun Gothic",sans-serif';ctx.fillStyle='#f5edff';
    ctx.shadowColor='#080d29';ctx.shadowBlur=12;ctx.shadowOffsetY=2;ctx.fillText(map.name,w/2,95);
    ctx.restore();
  }
  function drawBlackHoleInterior(map,time){
    drawBlackHoleGround(ctx,map);
    const darkStar=map.objects?.find(o=>o.kind==='black-star');
    if(darkStar){
      drawBlackStar(ctx,darkStar,time);
      ctx.save();ctx.textAlign='center';ctx.font='700 17px "Jua","Malgun Gothic",sans-serif';ctx.fillStyle='#e9e5f2';ctx.fillText(darkStar.name,darkStar.x,darkStar.y+darkStar.radius+32);ctx.restore();
    }
    const door=map.objects?.find(o=>o.kind==='gate');if(door)drawGate(door);
  }
  function drawBubble(id,x,y){
    const b=bubbles.get(id);if(!b)return;
    if(Date.now()>b.until){bubbles.delete(id);return;}
    ctx.font='600 13px "Jua","Malgun Gothic",sans-serif';
    // 글자 단위로 폭을 재어 230px 안에서 줄바꿈하고, 카메라 화면 안으로 좌우를 맞춥니다.
    const maxTextWidth=208,lines=[];let line='';
    for(const char of Array.from(b.text)){
      const next=line+char;
      if(line&&ctx.measureText(next).width>maxTextWidth){lines.push(line);line=char;}else line=next;
    }
    if(line||!lines.length)lines.push(line);
    const w=Math.min(230,Math.max(44,...lines.map(value=>ctx.measureText(value).width+22)));
    const lineHeight=18,h=lines.length*lineHeight+12;
    const visibleWidth=view.width;
    const visibleLeft=view.x+8,visibleRight=view.x+visibleWidth-8;
    const bx=Math.max(visibleLeft+w/2,Math.min(visibleRight-w/2,x)),by=Math.max(view.y+8,y-38-h);
    ctx.fillStyle='#ffffff';ctx.strokeStyle='#d8d3ea';ctx.lineWidth=1.5;
    ctx.beginPath();ctx.roundRect(bx-w/2,by,w,h,10);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(bx-6,by+h-1);ctx.lineTo(bx+6,by+h-1);ctx.lineTo(bx,by+h+8);ctx.closePath();ctx.fillStyle='#ffffff';ctx.fill();
    ctx.fillStyle='#524969';ctx.textAlign='center';
    lines.forEach((value,index)=>ctx.fillText(value,bx,by+lineHeight+index*lineHeight));
  }
  function drawAvatar(p,time,gatherCount=0){
    const point=points.get(p.id)||{x:p.x,y:p.y};
    const x=point.x,y=point.y,aura=waterAuras.find(c=>c.playerId===p.id),swan=swanAuras.find(c=>c.playerId===p.id),dash=taurusDashes.find(c=>c.playerId===p.id),shield=herculesShields.find(c=>c.playerId===p.id),libra=libraAuras.find(c=>c.playerId===p.id),corona=coronaAuras.find(c=>c.playerId===p.id),blessing=capricornBlessings.find(c=>c.playerId===p.id);
    const size=avatarSizeOf(p)*(aura?.kind==='cetus'?2:1);
    const trackWalkMotion=(!friendWalkReduction&&!quality.low)||p.id===selfId;
    const allowWalkFrames=trackWalkMotion&&!reducedMotion.matches;
    if(p.id===selfId)canvas.dataset.equipmentAura=p.equipmentAura||'';
    const effects=(p.effects||[]).slice(0,3);
    ctx.save();ctx.globalAlpha=p.connected?1:.45;
    const constellation=p.avatar?.level>=2?constellationOf(p.avatar.constellationId,appearanceLevelOf(p)):null;
    const floating=p.role==='teacher'&&!p.avatar?.teacherPreview?false:!constellation||constellation.celestial||locomotionMode(constellation.id,constellation.assetLevel)==='floating';
    const pose=trackWalkMotion?bodyMotion.sample(p.id,`${myMapId}:${constellation?.sprite||p.role}`,x,y,time,reducedMotion.matches||!!dash||!!p.avatar?.blackStar,floating):{y:0,angle:0};
    const bodyPose=steadyWalk?{y:pose.y*.25,angle:0}:pose;
    const whaleSprite=constellation?.id==='cetus'?loadedAvatarSprite(constellation.sprite):null;
    if(aura?.kind==='cetus'){
      const elapsed=time-aura.startsAt,opacity=Math.max(0,Math.min(1,elapsed/450,(aura.durationMs-elapsed)/450));
      drawCetusAura(ctx,whaleSprite,x,y,size,aura.stage,reducedMotion.matches?0:cetusAuraFrameAt(elapsed),opacity,
        (p.facingX===-1?-1:1)*(constellation?.spriteFacingX||1));
      canvas.dataset.cetusAuraFrame=String(cetusAuraFrameAt(elapsed));
    }else if(aura)drawWaterAura(ctx,{...aura,elapsedMs:time-aura.startsAt},x,y,avatarSizeOf(p),reducedMotion.matches);
    const swanVisual=swanVisualFor(p.id,swan,time);
    if(swanVisual)drawSwanAura(ctx,{...swanVisual,elapsedMs:time-swanVisual.startsAt},x,y,avatarSizeOf(p),reducedMotion.matches);
    if(!quality.reducedEffects&&effects.some(e=>e.style==='glow')){
      const glow=ctx.createRadialGradient(x,y,4,x,y,40);glow.addColorStop(0,'#fff2b880');glow.addColorStop(1,'#fff2b800');
      ctx.fillStyle=glow;ctx.fillRect(x-40,y-40,80,80);
    }
    ctx.fillStyle='#7f719a29';ctx.beginPath();ctx.ellipse(x,y+19,19,6,0,0,Math.PI*2);ctx.fill();
    if(!dash&&p.id===selfId&&p.role==='teacher'&&(p.avatar?.level>=2||!p.avatar?.teacherPreview)&&constellation?.assetLevel!==2&&!constellation?.celestial){ctx.strokeStyle='#8061b0';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y+18,23,8,0,0,Math.PI*2);ctx.stroke();}
    ctx.translate(x,y);
    if(libra){ctx.save();ctx.translate(0,-size*.28);drawLibraAura(ctx,libra,time-libra.startsAt,reducedMotion.matches);ctx.restore();}
    if(corona)drawCoronaAura(ctx,corona,time-corona.startsAt,reducedMotion.matches);
    if(shield){ctx.save();ctx.translate(-(p.facingX||1)*size*.16,-size*.34);drawHerculesShield(ctx,shield,time-shield.startsAt,reducedMotion.matches);ctx.restore();}
    if(p.role==='teacher'&&!p.avatar?.teacherPreview){
      if(!quality.reducedEffects)celestialAura(ctx,'#e9c77b',58,time);
      const sprite=loadedAvatarSprite(TEACHER_SPRITE);
      if(sprite){
        const pose=trackWalkMotion?extraLocomotion.sample(p.id,`${myMapId}:teacher`,x,y,time,115/2,reducedMotion.matches):{moving:false,index:0};
        const visible=pose.moving&&allowWalkFrames?constellationWalkFrame(sprite,'teacher',1,pose.index)||sprite:sprite;
        ctx.save();ctx.translate(0,bodyPose.y);ctx.rotate(bodyPose.angle);drawEquipmentAura(ctx,visible,p,96,time,reducedMotion.matches,quality.reducedEffects);ctx.drawImage(visible,-48,-48,96,96);ctx.restore();
      }
      else star(0,0,26,'#e9c77b');
    }else if(p.avatar?.blackStar){
      const radius=24;
      star(0,0,radius,'#050509');ctx.strokeStyle='#b18cff';ctx.lineWidth=3;ctx.stroke();
      ctx.fillStyle='#fff';ctx.font='20px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('✦',0,1);ctx.textBaseline='alphabetic';
    }else if(dash){
      drawTaurusDash(ctx,dash,time-dash.startsAt,reducedMotion.matches);
    }else if(constellation){
      const sprite=loadedAvatarSprite(constellation.sprite);
      if(constellation.celestial&&!quality.reducedEffects)celestialAura(ctx,constellation.color,size*.63,time);
      // 몸 그림만 반전합니다. 이름표·말풍선·HP 글자는 원래 방향을 유지합니다.
      if(sprite){
        let visible= sprite;
        if(constellation.id==='cetus'&&constellation.assetLevel<=4&&trackWalkMotion){
          const previous=cetusLastPoint.get(p.id);
          if(previous&&Math.hypot(x-previous.x,y-previous.y)>.12)cetusMovingUntil.set(p.id,time+180);
          cetusLastPoint.set(p.id,{x,y});
          if(allowWalkFrames&&cetusMovingUntil.get(p.id)>time){
            const frames=cetusWalkFrames(sprite,constellation.assetLevel);
            const index=Math.floor(time/(185/3))%24;
            if(frames)visible=frames[index];
            canvas.dataset.cetusWalkFrame=String(index);
          }
        }
        if(constellation.id==='gemini'&&constellation.assetLevel<=4&&trackWalkMotion){
          const previous=geminiLastPoint.get(p.id),moving=previous&&Math.hypot(x-previous.x,y-previous.y)>.12;
          geminiLastPoint.set(p.id,{x,y});
          if(moving){
            if((geminiMovingUntil.get(p.id)||0)<time)geminiMovingSince.set(p.id,time);
            geminiMovingUntil.set(p.id,time+190);
          }
          if(allowWalkFrames&&geminiMovingUntil.get(p.id)>time){
            const frames=geminiWalkFrames(sprite,constellation.assetLevel);
            const index=Math.floor((time-(geminiMovingSince.get(p.id)||time))/(110/2))%(frames?.length||16);
            if(frames)visible=frames[index];
            canvas.dataset.geminiWalkFrame=String(index);
          }
        }
        if(constellation.id==='aquarius'&&constellation.assetLevel<=4&&trackWalkMotion){
          const previous=aquariusLastPoint.get(p.id),moving=previous&&Math.hypot(x-previous.x,y-previous.y)>.12;
          aquariusLastPoint.set(p.id,{x,y});
          if(moving){
            if((aquariusMovingUntil.get(p.id)||0)<time)aquariusMovingSince.set(p.id,time);
            aquariusMovingUntil.set(p.id,time+190);
          }
          if(allowWalkFrames&&aquariusMovingUntil.get(p.id)>time){
            const frames=aquariusWalkFrames(sprite,constellation.assetLevel);
            const index=Math.floor((time-(aquariusMovingSince.get(p.id)||time))/(135/2))%(frames?.length||16);
            if(frames)visible=frames[index];
            canvas.dataset.aquariusWalkFrame=String(index);
          }
        }
        if(constellation.id==='capricorn'&&constellation.assetLevel<=4&&trackWalkMotion){
          const previous=capricornLastPoint.get(p.id),moving=previous&&Math.hypot(x-previous.x,y-previous.y)>.12;
          capricornLastPoint.set(p.id,{x,y});
          if(moving){
            if((capricornMovingUntil.get(p.id)||0)<time)capricornMovingSince.set(p.id,time);
            capricornMovingUntil.set(p.id,time+190);
          }
          if(allowWalkFrames&&capricornMovingUntil.get(p.id)>time){
            const frames=capricornWalkFrames(sprite,constellation.assetLevel);
            const index=Math.floor((time-(capricornMovingSince.get(p.id)||time))/(125/2))%(frames?.length||16);
            if(frames)visible=frames[index];
            canvas.dataset.capricornWalkFrame=String(index);
          }
        }
        if(constellation.id==='taurus'&&constellation.assetLevel<=4&&trackWalkMotion){
          const previous=taurusLastPoint.get(p.id),moving=previous&&Math.hypot(x-previous.x,y-previous.y)>.12;
          taurusLastPoint.set(p.id,{x,y});
          if(moving){
            if((taurusMovingUntil.get(p.id)||0)<time)taurusMovingSince.set(p.id,time);
            taurusMovingUntil.set(p.id,time+190);
          }
          if(allowWalkFrames&&taurusMovingUntil.get(p.id)>time){
            const frames=taurusWalkFrames(sprite,constellation.assetLevel);
            const index=Math.floor((time-(taurusMovingSince.get(p.id)||time))/(135/2))%(frames?.length||16);
            if(frames)visible=frames[index];
            canvas.dataset.taurusWalkFrame=String(index);
          }
        }
        if(constellation.id==='libra'&&constellation.assetLevel>=2&&constellation.assetLevel<=4&&trackWalkMotion){
          const previous=libraLastPoint.get(p.id),moving=previous&&Math.hypot(x-previous.x,y-previous.y)>.12;
          libraLastPoint.set(p.id,{x,y});
          if(moving){
            if((libraMovingUntil.get(p.id)||0)<time)libraMovingSince.set(p.id,time);
            libraMovingUntil.set(p.id,time+190);
          }
          if(allowWalkFrames&&libraMovingUntil.get(p.id)>time){
            const frames=libraWalkFrames(sprite,constellation.assetLevel);
            const index=Math.floor((time-(libraMovingSince.get(p.id)||time))/(135/2))%(frames?.length||16);
            if(frames)visible=frames[index];
            canvas.dataset.libraWalkFrame=String(index);
          }
        }
        if(constellation.id==='hercules'&&constellation.assetLevel>=2&&constellation.assetLevel<=4&&trackWalkMotion){
          const previous=herculesLastPoint.get(p.id),moving=previous&&Math.hypot(x-previous.x,y-previous.y)>.12;
          herculesLastPoint.set(p.id,{x,y});
          if(moving){
            if((herculesMovingUntil.get(p.id)||0)<time)herculesMovingSince.set(p.id,time);
            herculesMovingUntil.set(p.id,time+190);
          }
          if(allowWalkFrames&&herculesMovingUntil.get(p.id)>time){
            const frames=herculesWalkFrames(sprite,constellation.assetLevel);
            const index=Math.floor((time-(herculesMovingSince.get(p.id)||time))/(130/2))%(frames?.length||16);
            if(frames)visible=frames[index];
            canvas.dataset.herculesWalkFrame=String(index);
          }
        }
        if(constellation.id==='corvus'&&constellation.assetLevel>=2&&constellation.assetLevel<=4&&trackWalkMotion){
          const previous=corvusLastPoint.get(p.id),moving=previous&&Math.hypot(x-previous.x,y-previous.y)>.12;
          corvusLastPoint.set(p.id,{x,y});
          if(moving){
            if((corvusMovingUntil.get(p.id)||0)<time)corvusMovingSince.set(p.id,time);
            corvusMovingUntil.set(p.id,time+190);
          }
          if(allowWalkFrames&&corvusMovingUntil.get(p.id)>time){
            const frames=corvusWalkFrames(sprite,constellation.assetLevel);
            const index=Math.floor((time-(corvusMovingSince.get(p.id)||time))/(130/2))%(frames?.length||16);
            if(frames)visible=frames[index];
            canvas.dataset.corvusWalkFrame=String(index);
          }
        }
        const walkProfile=locomotionProfile(constellation.id,constellation.assetLevel);
        if(walkProfile&&trackWalkMotion){
          const pose=extraLocomotion.sample(p.id,`${myMapId}:${constellation.sprite}`,x,y,time,(walkProfile.ms||110)/2,reducedMotion.matches);
          if(pose.moving&&allowWalkFrames)visible=constellationWalkFrame(sprite,constellation.id,constellation.assetLevel,pose.index)||sprite;
          if(p.id===selfId){canvas.dataset.locomotionId=constellation.id;canvas.dataset.locomotionLevel=String(constellation.assetLevel);canvas.dataset.locomotionFrame=String(pose.index);canvas.dataset.locomotionMoving=String(pose.moving);}
        }else if(p.id===selfId){delete canvas.dataset.locomotionId;delete canvas.dataset.locomotionLevel;delete canvas.dataset.locomotionFrame;delete canvas.dataset.locomotionMoving;}
        ctx.save();ctx.translate(0,bodyPose.y);ctx.rotate(bodyPose.angle);ctx.scale((p.facingX===-1?-1:1)*(constellation.spriteFacingX||1),1);
        drawEquipmentAura(ctx,visible,p,size,time,reducedMotion.matches,quality.reducedEffects);
        if(corona)drawCoronaBodyAura(ctx,visible,corona,time-corona.startsAt,size,reducedMotion.matches);
        ctx.drawImage(visible,-size/2,-size/2,size,size);
        if(constellation.celestial&&!quality.reducedEffects)drawTranscendentStars(ctx,constellation.id,size,time,reducedMotion.matches,sprite);
        ctx.restore();
      }
      else{const radius=size*.4;
        star(0,0,radius,constellation.color);ctx.strokeStyle='#ffffffcf';ctx.lineWidth=1.5;ctx.stroke();
        ctx.fillStyle='#fff';ctx.font='18px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(constellation.icon,0,1);ctx.textBaseline='alphabetic';}
    }else{
    const sprite=loadedAvatarSprite(ASTEROID_SPRITE);
    if(sprite){ctx.save();ctx.translate(0,bodyPose.y);ctx.rotate(bodyPose.angle);ctx.scale(p.facingX===-1?-1:1,1);
      const transform=ctx.getTransform(),pixels=size*Math.max(Math.hypot(transform.a,transform.b),Math.hypot(transform.c,transform.d));
      if(pixels<=128)ctx.drawImage(asteroidDrawing(sprite),-size/2,-size/2,size,size);
      else ctx.drawImage(sprite,ASTEROID_CROP.x,ASTEROID_CROP.y,ASTEROID_CROP.width,ASTEROID_CROP.height,-size/2,-size/2,size,size);
      ctx.restore();}
    else{
    ctx.beginPath();for(let i=0;i<9;i++){const a=i*2*Math.PI/9,r=16+[1,0,2,-1,1,0,1,-1,0][i];
      i?ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r):ctx.moveTo(Math.cos(a)*r,Math.sin(a)*r);}
    ctx.closePath();ctx.fillStyle='#c9c1e6';ctx.fill();ctx.strokeStyle='#aaa0ce';ctx.lineWidth=2;ctx.stroke();
    ctx.fillStyle='#afa4d0';ctx.beginPath();ctx.arc(-6,-7,4,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(9,8,3,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#524969';ctx.beginPath();ctx.arc(-4,1,1.6,0,Math.PI*2);ctx.arc(4,1,1.6,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='#66577e';ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(0,5,3,.15,Math.PI-.15);ctx.stroke();
    }
    }
    if(!quality.reducedEffects&&effects.some(e=>e.style==='sparkle')){
      for(let i=0;i<3;i++){
        const phase=(time||0)/260+i*2.1,r=24+i*3;
        const sx=Math.cos(phase)*r,sy=Math.sin(phase*1.4)*r*.6-14;
        ctx.save();ctx.globalAlpha=((Math.sin(phase*2)+1)/2*.85+.15)*(p.connected?1:.45);star(sx,sy,3.5,'#ffe59b');ctx.restore();
      }
    }
    if(blessing)drawCapricornBlessing(ctx,blessing,time-blessing.startsAt,size,reducedMotion.matches);
    ctx.translate(-x,-y);
    // 사용 중 아이템은 내정보/게시판에서 확인하며 머리 위에는 아이콘을 겹치지 않습니다.
    const label=avatarLabel(p),top=y+(p.role==='teacher'&&!p.avatar?.teacherPreview?44:constellation?size/2+4:29);
    const w=avatarLabels.draw(ctx,label,p.id===selfId,x,top);
    ctx.textAlign='center';
    if(p.id===selfId){canvas.dataset.selfLabelName=label.name;canvas.dataset.selfLabelDetail=label.detail;canvas.dataset.selfSprite=p.role==='teacher'&&!p.avatar?.teacherPreview?TEACHER_SPRITE:constellation?.sprite||'';canvas.dataset.selfSize=String(size);canvas.dataset.selfFacingX=String(p.facingX||1);canvas.dataset.selfLabelY=String(top);}
    const recordBoss=monsters.find(monster=>monster.typeId==='star-record'&&monster.alive&&monster.mapId===p.mapId),
      recordPrompt=recordBoss?.starRecordEffects?.challenge?.prompts?.find(prompt=>prompt.playerId===p.id),
      flowPrompt=recordBoss?.starRecordEffects?.flow?.prompts?.find(prompt=>prompt.playerId===p.id);
    if(recordPrompt){
      const seconds=Math.max(0,Math.ceil((recordPrompt.endsAt-starRecordNow(recordBoss.starRecordEffects))/1000)),py=y-size/2-50;
      ctx.save();ctx.font='16px "Jua","Malgun Gothic",sans-serif';ctx.textAlign='center';
      ctx.fillStyle='#fff7dff2';ctx.strokeStyle='#b99548';ctx.lineWidth=2;
      ctx.beginPath();ctx.roundRect(x-66,py-20,132,42,11);ctx.fill();ctx.stroke();
      ctx.fillStyle='#58412c';ctx.fillText(`${recordPrompt.planet} · ${seconds}초`,x,py+7);ctx.restore();
      if(p.id===selfId){canvas.dataset.starRecordPrompt=recordPrompt.planet;canvas.dataset.starRecordSeconds=String(seconds);}
    }else if(p.id===selfId){canvas.dataset.starRecordPrompt='';canvas.dataset.starRecordSeconds='';}
    if(flowPrompt){
      const seconds=Math.max(0,Math.ceil((flowPrompt.endsAt-starRecordNow(recordBoss.starRecordEffects))/1000)),py=y-size/2-54;
      ctx.save();ctx.textAlign='center';ctx.fillStyle='#fff7dff2';ctx.strokeStyle='#b99548';ctx.lineWidth=2;
      ctx.beginPath();ctx.roundRect(x-102,py-34,204,58,11);ctx.fill();ctx.stroke();
      ctx.font='bold 17px "Jua","Malgun Gothic",sans-serif';ctx.fillStyle='#5a4028';
      ctx.fillText(flowPrompt.remaining.join('  '),x,py-5);ctx.fillText(seconds+'초',x,py+16);ctx.restore();
    }
    if(effects.some(e=>e.style==='happy')){ctx.font='14px "Jua","Malgun Gothic",sans-serif';ctx.fillStyle='#c9628f';ctx.fillText('♪',x+w/2+11,y+46);}
    drawBubble(p.id,x,y-Math.max(0,size/2-16));
    drawGatherCount(ctx,x,y-size/2-13,gatherCount,quality.low||reducedMotion.matches);
    ctx.restore();
  }
  function frame(t){
    requestAnimationFrame(frame);
    // The lobby and hidden tabs have no visible world. Do not run collision,
    // canvas allocation or background rendering there.
    if(!selfId||document.hidden){mapPreload.cancel();quality.pause();return;}
    if(!quality.shouldRender(t))return;
    avatarLabels.beginFrame();
    const renderStarted=performance.now();
    if(mapArt?.status==='loading'){
      const rect=canvas.getBoundingClientRect(),dpr=quality.dpr(window.devicePixelRatio);
      const w=Math.max(1,Math.round(rect.width*dpr)),h=Math.max(1,Math.round(rect.height*dpr));
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
      ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='#252c4d';ctx.fillRect(0,0,rect.width,rect.height);
      ctx.textAlign='center';ctx.font='22px "Jua","Malgun Gothic",sans-serif';ctx.fillStyle='#fff4d9';
      ctx.fillText('별빛 풍경을 불러오고 있어요',rect.width/2,rect.height/2);
      canvas.dataset.artStatus='loading';return;
    }
    canvas.dataset.artStatus=mapArt?.status||'ready';
    // Resolve unchanged geometry once per draw, not once per nearby avatar.
    const map=currentMap();
    mapPreload.update({map,player:players.find(p=>p.id===selfId),planets,ready:mapArt?.status==='ready',time:t});
    // 도착한 위치를 시간순으로 재생합니다. 화면 프레임 수와 관계없이 같은 시각은
    // 같은 위치가 되며, 카메라의 추적 범위도 이 좌표를 기준으로 계산합니다.
    for(const p of players){
      if(p.mapId!==myMapId)continue;
      const position=tracks.get(p.id)?.at(t)||{x:p.x,y:p.y};
      const previous=points.get(p.id);
      // 모서리에서 막힌 보간을 복구할 때도 한 프레임에 밀린 거리를 뛰지 않습니다.
      const maxDistance=previous?p.renderSpeed*Math.max(0,t-previous.time)/1000+.1:Infinity;
      points.set(p.id,{...avatarRenderPoint(map,position,{x:p.x,y:p.y},p,monsters,
        previous?.mapId===p.mapId?previous:null,maxDistance,taurusDashes.some(d=>d.playerId===p.id&&d.mapId===p.mapId&&t-d.startsAt<d.durationMs)),mapId:p.mapId,time:t});
    }
    for(const m of monsters)if(m.mapId===myMapId)monsterPoints.set(m.id,monsterTracks.get(m.id)?.at(t)||m);
    // 그림 비율을 유지하며 화면을 가득 채우고 내 위치를 따라갑니다.
    const rect=canvas.getBoundingClientRect(),dpr=quality.dpr(window.devicePixelRatio);
    const w=Math.max(1,Math.round(rect.width*dpr)),h=Math.max(1,Math.round(rect.height*dpr));
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
    const zone=placing&&myMapId===DEPARTMENT_ID?DEPARTMENT_ZONE:null;
    const bounds=map.viewBounds||{x:0,y:0,width:map.width,height:map.height};
    const scale=zone?Math.min(rect.width/(zone.rx*2+300),rect.height/(zone.ry*2+300)):placing?Math.min(rect.width/bounds.width,rect.height/bounds.height):mapViewScale(rect,bounds,viewLevel);
    const me=points.get(selfId),cw=rect.width/scale,ch=rect.height/scale;
    const following=steadyWalk&&me&&!placing&&viewLevel<3;
    const previous=followView?.width===cw&&followView.height===ch?followView:null;
    const x=bounds.x+(following?walkCameraAxis(me.x-bounds.x,cw,bounds.width,previous?previous.x-bounds.x:undefined,dpr*scale):
      cw>=bounds.width?(bounds.width-cw)/2:Math.max(0,Math.min(bounds.width-cw,(zone?.x??me?.x??bounds.x+bounds.width/2)-bounds.x-cw/2)));
    const y=bounds.y+(following?walkCameraAxis(me.y-bounds.y,ch,bounds.height,previous?previous.y-bounds.y:undefined,dpr*scale):
      ch>=bounds.height?(bounds.height-ch)/2:Math.max(0,Math.min(bounds.height-ch,(zone?.y??me?.y??bounds.y+bounds.height/2)-bounds.y-ch/2)));
    view={x,y,scale,width:cw,height:ch};
    followView=following?view:null;
    interiorBoard.update({map,planet:planets.find(p=>p.id===map.planetId),view,rect,visible:!!selfId&&document.body.classList.contains('joined')});
    canvas.dataset.viewX=x;canvas.dataset.viewY=y;canvas.dataset.viewScale=scale;canvas.dataset.viewLevel=String(viewLevel);
    if(me){canvas.dataset.selfRenderX=me.x;canvas.dataset.selfRenderY=me.y;}
    ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=map.theme==='sleeping-stars'?'#010203':'#e5e5f5';ctx.fillRect(0,0,w,h);
    ctx.setTransform(dpr*scale,0,0,dpr*scale,-x*dpr*scale,-y*dpr*scale);
    if(map.theme==='plaza')drawMap(map,t);else if(map.theme==='starlight-street')drawStreet(map,t);else if(map.theme==='sleeping-stars'){drawSleepingStars(ctx,map);for(const o of map.objects.filter(o=>o.kind==='gate'))drawGate(o);}else if(map.theme==='star-origin'){drawStarOrigin(ctx,map,t);for(const o of map.objects.filter(o=>o.kind==='gate'))drawGate(o);}else if(myMapId===GARDEN_ID||myMapId===VALLEY_ID||['sun-paradise','moon-paradise','star-paradise'].includes(map.theme)){
      if(myMapId===GARDEN_ID)drawCrossroads(ctx,map);else if(myMapId===VALLEY_ID)drawValley(ctx,map,t);else if(map.theme==='star-paradise')drawStarParadise(ctx,map);else drawParadise(ctx,map);
      if(myMapId===VALLEY_ID){ctx.save();clipPropShadowFloor(ctx,VALLEY_POLYGONS);for(const o of map.objects)drawPropShadow(ctx,propShadowProfile(o));ctx.restore();}
      for(const o of map.objects){if(o.kind==='gate')drawGate(o);else if(o.kind==='evolution'||o.kind==='growth')drawValleyAltar(ctx,o,t);}
    }else drawInterior(map,t);
    if(map.theme==='sleeping-stars'||map.theme==='star-origin'){
      const floor=originFloor(map);
      if(floor){ctx.save();clipPropShadowFloor(ctx,floor.points);for(const o of map.objects)if(streetPropVisible(o))drawPropShadow(ctx,propShadowProfile(o));ctx.restore();}
    }
    // 물의 영역은 바닥 위·캐릭터 아래에 깔아 얼굴과 몸을 가리지 않습니다.
    aquarius.draw(ctx,t,reducedMotion.matches);
    poisonZones.draw(ctx,t,reducedMotion.matches);
    const visibleMonsters=monsters.filter(m=>m.alive&&m.mapId===myMapId);
    canvas.dataset.monsterCount=String(visibleMonsters.length);
    const firstMonster=visibleMonsters[0],firstMonsterPoint=firstMonster&&(monsterPoints.get(firstMonster.id)||firstMonster);
    canvas.dataset.monsterRenderX=firstMonsterPoint?.x??'';
    canvas.dataset.monsterRenderY=firstMonsterPoint?.y??'';
    const links=visibleMonsters.find(m=>m.constellationLinks)?.constellationLinks;
    const remaining=links?Math.ceil((links.endsAt-starRecordNow(links))/1000):0;
    linksHint.hidden=remaining<=0;
    if(remaining>0){
      const hint='이어지는 별 · 점 '+(links.linked+1)+'개부터 · '+links.linked+'/5 · '+remaining+'초';
      if(linksHint.textContent!==hint)linksHint.textContent=hint;
      const boss=visibleMonsters.find(m=>m.constellationLinks===links),point=boss&&(monsterPoints.get(boss.id)||boss);
      if(point){
        const wrap=canvas.parentElement.getBoundingClientRect(),rect=canvas.getBoundingClientRect();
        linksHint.style.left=(rect.left-wrap.left+(point.x-x)*scale)+'px';
        linksHint.style.top=(rect.top-wrap.top+(point.y-y-boss.radius*1.4)*scale)+'px';
        linksHint.style.transform='translate(-50%,-100%)';
      }
      drawConstellationLine(ctx,links,scale);
    }
    const gatherBoss=visibleMonsters.find(m=>m.constellationGather),gather=gatherBoss?.constellationGather;
    const gatherRemaining=gather?Math.max(0,Math.ceil((gather.endsAt-starRecordNow(gather))/1000)):0;
    canvas.dataset.forgottenGatherPickupCount=String(gather?.stars?.length||0);
    canvas.dataset.forgottenGatherSeconds=String(gatherRemaining);
    canvas.dataset.forgottenGatherSelfCount=String(gather?.counts?.[selfId]||0);
    canvas.dataset.forgottenGatherRowCount=String(Object.entries(gather?.counts||{}).filter(([id,count])=>count>0&&players.some(p=>p.id===id&&p.mapId===myMapId&&!p.away)).length);
    const darkEffects=visibleMonsters.filter(m=>m.darkStarEffects).map(m=>({boss:m,e:m.darkStarEffects,now:starRecordNow(m.darkStarEffects)}));
    canvas.dataset.darkStarCardCount=String(darkEffects.reduce((n,{e})=>n+(e.cards?.length||0),0));
    canvas.dataset.darkStarSatelliteCount=String(darkEffects.reduce((n,{e})=>n+(e.satellites?.length||0),0));
    for(const {e,now} of darkEffects)drawDarkStarGround(ctx,e,now);
    const truthEffects=visibleMonsters.filter(m=>m.truthCreatorEffects).map(m=>m.truthCreatorEffects);
    for(const e of truthEffects)drawTruthCreatorGround(ctx,e,starRecordNow(e),reducedMotion.matches);
    for(const monster of visibleMonsters)if(monster.starRecordEffects)drawStarRecordRays(ctx,monster.starRecordEffects,starRecordNow(monster.starRecordEffects));
    for(const monster of visibleMonsters)if(monster.starRecordEffects?.math)drawStarRecordMath(ctx,monster.starRecordEffects.math,starRecordNow(monster.starRecordEffects),{stars:false});
    const drawMonsterLayer=m=>{
      if(m.typeId==='dark-star-card')return;
      const pos=monsterPoints.get(m.id)||m,type=monsterType(m.typeId);if(!type)return;
      const attack=monsterAttacks.get(m.id);
      if(attack&&t-attack.startedAt>attack.durationMs)monsterAttacks.delete(m.id);
      const visualRadius=m.radius*monsterVisualScale(m.mapId,m.typeId);
      const body={...type,...m,...pos,radius:visualRadius},activeAttack=monsterAttacks.get(m.id);
      if(!drawBossMonster(ctx,body,t,activeAttack)&&!drawGuardianMonster(ctx,body,t,activeAttack)&&!drawBabyStar(ctx,body,t,activeAttack)&&!drawCelestialMonster(ctx,body,t,activeAttack)&&!drawSunMonster(ctx,body,t,activeAttack)&&!drawLv2Monster(ctx,body,t,activeAttack)&&!drawWaterMonster(ctx,body,t,activeAttack))drawMonster(ctx,body,t);
      drawNokseraMoon(ctx,body);
      const isWater=['star-crab','water-star'].includes(type.shape);
      // 별전갈의 높이 솟은 꼬리를 체력바가 가리지 않도록 원화 높이를 반영합니다.
      const celestial=CELESTIAL_MONSTER_ART[type.shape];
      const barScale=type.boss?1.75:type.shape==='star-guardian'?1.9:type.shape==='baby-energy-star'?1.45:celestial?celestial.scale*2:type.shape==='star-scorpion'?2.15:type.shape==='warm-star'?1.9:type.shape==='grown-warm-star'?2:isWater?1.8:1;
      const bossBounds=type.boss?bossMonsterBounds(body,(m.moving||m.leoonSkill?.stage==='stomp')&&!activeAttack):null;
      if(type.id==='spirit-king')bossBounds.top=spiritKingLabelTop(body,t,activeAttack);
      const nameY=type.boss?bossBounds.top-64:pos.y+visualRadius*(celestial?celestial.scale:type.shape==='grown-warm-star'?.9:isWater?1.65:1)+13;
      const barWidth=type.boss?200:64,barY=type.boss?bossBounds.top-48:nameY+7;
      const barHeight=type.boss?14:9;
      ctx.save();ctx.fillStyle='#302843';ctx.beginPath();ctx.roundRect(pos.x-barWidth/2,barY,barWidth,barHeight,4);ctx.fill();
      ctx.fillStyle=type.boss?'#ffcf75':'#f2a3b7';ctx.fillRect(pos.x-barWidth/2+1,barY+1,(barWidth-2)*Math.max(0,Math.min(1,m.hp/m.maxHp)),barHeight-2);
      ctx.fillStyle='#fff';ctx.font='11px "Jua","Malgun Gothic",sans-serif';ctx.textAlign='center';ctx.strokeStyle='#554762';ctx.lineWidth=3;ctx.strokeText(m.hp+' / '+m.maxHp,pos.x,type.boss?barY+11:barY+barHeight+12);ctx.fillText(m.hp+' / '+m.maxHp,pos.x,type.boss?barY+11:barY+barHeight+12);ctx.restore();
      if(m.maxMp>0){
        const mana=monsterManaLayout(type.boss,barY,barHeight),manaY=mana.y;
        ctx.save();ctx.fillStyle='#252d4a';ctx.beginPath();ctx.roundRect(pos.x-barWidth/2,manaY,barWidth,mana.height,type.boss?4:3);ctx.fill();
        ctx.fillStyle='#82c9ff';ctx.fillRect(pos.x-barWidth/2+1,manaY+1,(barWidth-2)*Math.max(0,Math.min(1,m.mp/m.maxMp)),mana.height-2);
        ctx.font='11px "Jua","Malgun Gothic",sans-serif';ctx.textAlign='center';ctx.strokeStyle='#263a67';ctx.lineWidth=3;ctx.fillStyle='#fff';
        const label=`MP ${Math.floor(m.mp)} / ${m.maxMp}`;ctx.strokeText(label,pos.x,mana.textY);ctx.fillText(label,pos.x,mana.textY);ctx.restore();
      }
      const monsterStatuses=[m.poisoned&&'poison',m.sleeping&&'sleep',m.stunned&&'stun',m.cursed&&'curse'].filter(Boolean);
      monsterStatuses.forEach((id,index)=>{
        const icon=loadedAvatarSprite('/assets/status/'+id+'.svg');
        if(icon){ctx.save();ctx.shadowColor='#f7efff';ctx.shadowBlur=quality.reducedEffects?0:7;
          ctx.drawImage(icon,pos.x-(monsterStatuses.length*22)/2+index*22,type.boss?bossBounds.top-(type.id==='star-record'&&m.starRecordEffects?.challenge?185:120):pos.y-visualRadius*barScale-61,20,20);ctx.restore();}
      });
      if(m===firstMonster){canvas.dataset.monsterVisualScale=String(monsterVisualScale(m.mapId,m.typeId));canvas.dataset.monsterHp=String(m.hp);canvas.dataset.monsterMaxHp=String(m.maxHp);canvas.dataset.monsterMp=String(m.mp??'');canvas.dataset.monsterMaxMp=String(m.maxMp??'');}
      ctx.save();ctx.font='14px "Jua","Malgun Gothic",sans-serif';ctx.textAlign='center';ctx.fillStyle='#e5ddff';
      // 보스 이름은 머리 위 월드 좌표에 고정합니다. 화면 위 경계에서 따로 내려오지 않습니다.
      if(type.boss){
        ctx.font='bold 30px "Jua","Malgun Gothic",sans-serif';ctx.fillStyle=type.id==='leoon'?'#fff0b2':'#edf3ff';
        ctx.shadowColor=type.id==='leoon'?'#ff9d32':'#89a5f8';ctx.shadowBlur=quality.reducedEffects?0:15;
        ctx.strokeStyle='#29264e';ctx.lineWidth=8;ctx.lineJoin='round';ctx.strokeText(type.name,pos.x+2,nameY+3);
        ctx.fillText(type.name,pos.x,nameY);
        if(type.id==='forgotten-constellation'&&m.constellationGather&&gatherRemaining>0){
          const headerY=nameY-169,timerY=nameY-147;
          ctx.save();ctx.textAlign='center';ctx.font='bold 19px "Jua","Malgun Gothic",sans-serif';
          ctx.fillStyle='#fffdf8';ctx.strokeStyle='#25252b';ctx.lineWidth=5;ctx.lineJoin='round';
          ctx.strokeText('별의 힘을 모아',pos.x,headerY);ctx.fillText('별의 힘을 모아',pos.x,headerY);
          ctx.font='bold 15px "Jua","Malgun Gothic",sans-serif';ctx.strokeText(gatherRemaining+'초',pos.x,timerY);ctx.fillText(gatherRemaining+'초',pos.x,timerY);ctx.restore();
        }
        if(type.id==='forgotten-constellation'&&m.constellationNames?.remaining?.length){
          const challenge=m.constellationNames,remaining=Math.max(0,Math.ceil((challenge.endsAt-starRecordNow(challenge))/1000));
          if(remaining>0){
          const narrow=canvas.clientWidth<500,slots=challenge.remaining.slice(0,2);let centerY=nameY-(narrow?52:72);
          ctx.save();ctx.textAlign='center';ctx.font='bold 15px "Jua","Malgun Gothic",sans-serif';
          ctx.fillStyle='#fff1b8';ctx.strokeStyle='#29264e';ctx.lineWidth=4;
          const header='별자리에게 새겨진 이름',headerWidth=ctx.measureText(header).width;
          ctx.font='bold 14px "Jua","Malgun Gothic",sans-serif';ctx.fillStyle='#fff';
          const timer=`채팅으로 이름을 맞혀요 · ${remaining}초`,textWidth=Math.max(headerWidth,ctx.measureText(timer).width);
          if(narrow){
            const canvasRect=canvas.getBoundingClientRect(),minimap=document.getElementById('minimap'),mapRect=minimap&&!minimap.hidden?minimap.getBoundingClientRect():null;
            const half=textWidth*scale/2,screenX=(pos.x-x)*scale,screenY=(centerY-47-y)*scale;
            const left=screenX-half,right=screenX+half,top=screenY,bottom=(centerY+38-y)*scale;
            const mapLeft=mapRect?mapRect.left-canvasRect.left:Infinity,mapRight=mapRect?mapRect.right-canvasRect.left:-Infinity;
            const mapTop=mapRect?mapRect.top-canvasRect.top:Infinity,mapBottom=mapRect?mapRect.bottom-canvasRect.top:-Infinity;
            const obscured=!!mapRect&&mapRect.width>0&&mapRect.height>0&&left<mapRight&&right>mapLeft&&top<mapBottom&&bottom>mapTop;
            if(obscured&&canvas.clientWidth-mapRight>78){
              const sideWidth=canvas.clientWidth-mapRight-6,hudX=x+(mapRight+sideWidth/2)/scale;
              const sideY=y+(mapTop+12)/scale,compact=sideWidth<textWidth*scale+8;
              ctx.textAlign='center';ctx.fillStyle='#fff1b8';ctx.strokeStyle='#29264e';ctx.lineWidth=3;
              if(compact){
                const unit=1/scale;ctx.font=`bold ${12*unit}px "Jua","Malgun Gothic",sans-serif`;
                for(const [line,index] of [['별자리에게',0],['새겨진 이름',1]]){const lineY=sideY+(index?15:0)*unit;ctx.strokeText(line,hudX,lineY);ctx.fillText(line,hudX,lineY);}
                ctx.font=`bold ${11*unit}px "Jua","Malgun Gothic",sans-serif`;const shortTimer=`맵 채팅 · ${remaining}초`;ctx.strokeText(shortTimer,hudX,sideY+32*unit);ctx.fillText(shortTimer,hudX,sideY+32*unit);
                const gap=36*unit,start=hudX-gap/2;slots.forEach(entry=>{ctx.save();ctx.shadowColor='#a98cff';ctx.shadowBlur=quality.reducedEffects?0:8;drawNamePortrait(ctx,entry.constellationId,start+entry.slot*gap,sideY+66*unit,30*unit);ctx.restore();});
              }else{
                const unit=1/scale;ctx.font=`bold ${13*unit}px "Jua","Malgun Gothic",sans-serif`;ctx.strokeText(header,hudX,sideY+16*unit);ctx.fillText(header,hudX,sideY+16*unit);
                ctx.font=`bold ${12*unit}px "Jua","Malgun Gothic",sans-serif`;const shortTimer=`맵 채팅 · ${remaining}초`;ctx.strokeText(shortTimer,hudX,sideY+34*unit);ctx.fillText(shortTimer,hudX,sideY+34*unit);
                const gap=44*unit,start=hudX-gap/2;slots.forEach(entry=>{ctx.save();ctx.shadowColor='#a98cff';ctx.shadowBlur=quality.reducedEffects?0:8;drawNamePortrait(ctx,entry.constellationId,start+entry.slot*gap,sideY+69*unit,36*unit);ctx.restore();});
              }
            }else{
              const clamped=Math.max(half+5,Math.min(canvas.clientWidth-half-5,screenX)),hudX=x+clamped/scale;
              ctx.strokeText(timer,hudX,centerY-22);ctx.fillText(timer,hudX,centerY-22);ctx.strokeText(header,hudX,centerY-42);ctx.fillText(header,hudX,centerY-42);
              const gap=66,start=hudX-gap/2;slots.forEach(entry=>{ctx.save();ctx.shadowColor='#a98cff';ctx.shadowBlur=quality.reducedEffects?0:12;drawNamePortrait(ctx,entry.constellationId,start+entry.slot*gap,centerY+12,50);ctx.restore();});
            }
            ctx.restore();
          }else{
            ctx.strokeText(timer,pos.x,centerY-22);ctx.fillText(timer,pos.x,centerY-22);
            const gap=66,start=pos.x-gap/2;
          slots.forEach(entry=>{const x=start+entry.slot*gap,y=centerY+12;ctx.save();ctx.shadowColor='#a98cff';ctx.shadowBlur=quality.reducedEffects?0:12;
            drawNamePortrait(ctx,entry.constellationId,x,y,50);ctx.restore();
            });ctx.restore();}
          }
        }
        if(type.id==='star-record'&&(m.starRecordEffects?.challenge||m.starRecordEffects?.math||m.starRecordEffects?.flow)){
          const line=m.starRecordEffects.challenge?.line||m.starRecordEffects.math?.line||m.starRecordEffects.flow?.line;
          ctx.shadowColor='#f4ca68';ctx.shadowBlur=quality.reducedEffects?0:12;ctx.fillStyle='#ffe7a0';ctx.font='bold 21px "Jua","Malgun Gothic",sans-serif';
          ctx.strokeText(line,pos.x,nameY-40);ctx.fillText(line,pos.x,nameY-40);
        }
      }else{ctx.strokeStyle='#554762';ctx.lineWidth=3;ctx.lineJoin='round';ctx.strokeText(type.name,pos.x,nameY);ctx.fillText(type.name,pos.x,nameY);}
      ctx.restore();
    };
    const visibleDrops=myEnergyDrops();canvas.dataset.energyDropCount=String(visibleDrops.length);
    for(const drop of visibleDrops){
      if(!intersectsView(view,{x:drop.x-250,y:drop.y-70,width:500,height:150}))continue;
      if(drop.kind==='recipe'||drop.kind==='item'){
        const bob=reducedMotion.matches?0:Math.sin(t/350+drop.x)*3;
        ctx.save();ctx.translate(drop.x,drop.y+bob);ctx.shadowColor=drop.kind==='item'?'#ffdd9e':'#cfabff';ctx.shadowBlur=quality.reducedEffects?0:12;
        const icon=drop.kind==='item'&&loadedAvatarSprite(itemOf(drop.itemId)?.art);
        if(icon)ctx.drawImage(icon,-22,-26,44,44);
        else{ctx.fillStyle='#fff4db';ctx.strokeStyle='#8d69b2';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(-15,-23,30,37,5);ctx.fill();ctx.stroke();
          ctx.shadowBlur=0;ctx.fillStyle='#9c73bb';ctx.font='20px "Jua","Malgun Gothic",sans-serif';ctx.textAlign='center';ctx.fillText('✦',0,2);}
        ctx.shadowBlur=0;
        ctx.font='13px "Jua","Malgun Gothic",sans-serif';ctx.strokeStyle='#463052';ctx.lineWidth=3;ctx.fillStyle='#fff3d9';
        const label=itemOf(drop.itemId)?.name||'아이템';ctx.strokeText(label,0,34);ctx.fillText(label,0,34);ctx.restore();continue;
      }
      const amount=drop.publicAt<=Date.now()?drop.remaining:drop.shares.find(s=>s.playerId===selfId)?.amount??0;
      const bob=reducedMotion.matches?0:Math.sin(t/350+drop.x)*3;
      const icon=loadedAvatarSprite('/assets/currencies/cosmic-energy.svg');
      ctx.save();ctx.shadowColor='#62cfff';ctx.shadowBlur=quality.reducedEffects?0:15;ctx.fillStyle='#8adfff35';
      ctx.beginPath();ctx.ellipse(drop.x,drop.y+14,22,9,0,0,Math.PI*2);ctx.fill();
      if(icon)ctx.drawImage(icon,drop.x-18,drop.y-22+bob,36,36);
      ctx.shadowBlur=0;ctx.textAlign='center';ctx.font='14px "Jua","Malgun Gothic",sans-serif';ctx.fillStyle='#e7faff';ctx.strokeStyle='#294776';ctx.lineWidth=3;
      ctx.strokeText('우주에너지 '+amount,drop.x,drop.y+35);ctx.fillText('우주에너지 '+amount,drop.x,drop.y+35);ctx.restore();
    }
    const warnings=visibleMonsters.filter(m=>m.warning&&m.warning.endsAt>Date.now());
    const leoonWarnings=visibleMonsters.filter(m=>m.leoonSkill?.stage==='warning');
    canvas.dataset.monsterWarningCount=String(warnings.length+leoonWarnings.length);
    for(const m of leoonWarnings)drawLeoonWarning(ctx,m,Date.now());
    for(const m of warnings){
      if(m.warning.kind===NOKSERA_HORN_BURST.kind){drawNokseraWarning(ctx,m.warning);continue;}
      const mark=m.warning,remaining=Math.max(0,(mark.endsAt-Date.now())/1000);
      ctx.save();ctx.translate(mark.x,mark.y);
      ctx.fillStyle='#a495ff30';ctx.strokeStyle='#ffebad';ctx.shadowColor='#bfa9ff';ctx.shadowBlur=15;ctx.lineWidth=4;
      ctx.beginPath();ctx.arc(0,0,mark.radius,0,Math.PI*2);ctx.fill();ctx.stroke();
      ctx.shadowBlur=0;ctx.strokeStyle='#fff7d9';ctx.lineWidth=2;
      ctx.beginPath();ctx.arc(0,0,mark.radius*.22,0,Math.PI*2);ctx.stroke();
      ctx.font='bold 24px "Jua","Malgun Gothic",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.fillStyle='#fff6df';ctx.strokeStyle='#61529d';ctx.lineWidth=5;
      ctx.strokeText(remaining.toFixed(1),0,0);ctx.fillText(remaining.toFixed(1),0,0);
      ctx.restore();
    }
    const visiblePlayers=players.filter(p=>!p.away&&(p.mapId||PLAZA_ID)===myMapId);
    const serenaEffects=visibleMonsters.filter(m=>m.serenaSkillEffects).map(m=>m.serenaSkillEffects);
    canvas.dataset.serenaMarkCount=String(serenaEffects.reduce((n,e)=>n+(e.marks||[]).filter(m=>m.endsAt>starRecordNow(e)).length,0));
    canvas.dataset.serenaWarningCount=String(serenaEffects.reduce((n,e)=>n+(e.warnings||[]).filter(w=>w.endsAt>starRecordNow(e)).length,0));
    for(const effects of serenaEffects)drawSerenaGround(ctx,effects,visiblePlayers,points,starRecordNow(effects),reducedMotion.matches);
    canvas.dataset.waterAuraCount=String(waterAuras.length);
    canvas.dataset.waterAuraKind=waterAuras[0]?.kind||'';
    canvas.dataset.waterAuraFrame=waterAuras[0]?String(waterFrameAt(t-waterAuras[0].startsAt,waterAuras[0].durationMs)):'';
    canvas.dataset.swanAuraCount=String(swanAuras.length);
    canvas.dataset.swanRemainingAttacks=String(swanAuras[0]?.remainingAttacks??'');
    canvas.dataset.swanAuraFrame=swanAuras[0]?String(swanFrameAt(t-swanAuras[0].startsAt,swanAuras[0].durationMs)):'';
    canvas.dataset.ariesCloudCount=String(ariesClouds.length);
    canvas.dataset.taurusDashCount=String(taurusDashes.length);
    canvas.dataset.herculesShieldCount=String(herculesShields.length);
    canvas.dataset.libraAuraCount=String(libraAuras.length);
    canvas.dataset.coronaAuraCount=String(coronaAuras.length);
    canvas.dataset.capricornBlessingCount=String(capricornBlessings.length);
    // 포효 소환체와 파동은 캐릭터를 그리기 전에 배치해 몸과 얼굴을 가리지 않습니다.
    leoRoars=leoRoars.filter(roar=>roar.until>t);
    canvas.dataset.leoRoarCount=String(leoRoars.length);
    for(const roar of leoRoars){
      const caster=visiblePlayers.find(p=>p.id===roar.playerId&&p.connected);if(!caster)continue;
      const point=points.get(caster.id)||caster;
      canvas.dataset.leoRoarX=String(point.x);canvas.dataset.leoRoarY=String(point.y);
      drawLeoRoar(ctx,{...roar,x:point.x,y:point.y},t-roar.startsAt,reducedMotion.matches);
    }
    if(myMapId===PLAZA_ID){
      const layers=[...visiblePlayers.map(p=>({y:points.get(p.id)?.y??p.y,draw:()=>drawAvatar(p,t,gatherRemaining?gather.counts?.[p.id]:0)})),
        ...map.objects.filter(o=>o.kind==='pillar'&&intersectsView(view,{x:o.x-180,y:o.y-220,width:360,height:280})).map(o=>({y:o.y,draw:()=>drawPlazaPillar(ctx,o)})),
        ...map.objects.filter(o=>o.kind==='starlight-archive').map(o=>({y:o.y,draw:()=>drawStarlightArchive(ctx,o,{replyUnread:players.some(p=>p.id===selfId&&p.role==='student'&&p.archiveReplyUnread)})}))];
      for(const layer of layers.sort((a,b)=>a.y-b.y))layer.draw();
    }else{
      const visibleOrbs=spiritOrbs.filter(orb=>orb.mapId===myMapId&&Date.now()>=(orb.startsAt??0)&&Date.now()<(orb.endsAt??Infinity));
      const visibleBlueStars=spiritBlueStars.filter(star=>star.mapId===myMapId&&Date.now()<star.endsAt);
      const activeGather=gather&&gatherRemaining>0?gather:null;
      const gatherStars=activeGather?(activeGather.stars||[]).filter(star=>star.appearsAt<=starRecordNow(activeGather)&&star.expiresAt>starRecordNow(activeGather)):[];
      const layers=[...visiblePlayers.map(p=>({y:(points.get(p.id)?.y??p.y)+avatarSizeOf(p)*.5,draw:()=>drawAvatar(p,t,gatherRemaining?gather.counts?.[p.id]:0)})),
        ...visibleOrbs.map(orb=>({y:orb.y,draw:()=>drawSpiritOrb(ctx,orb,t,reducedMotion.matches)})),
        ...visibleBlueStars.map(star=>({y:star.y+star.radius,draw:()=>drawSpiritBlueStar(ctx,star,Date.now())})),
        ...gatherStars.map(star=>({y:star.y+star.radius,draw:()=>drawGatherStar(ctx,star.x,star.y,star.radius,quality.low||reducedMotion.matches)})),
        ...visibleMonsters.flatMap(m=>(m.starRecordEffects?.math?.stars||[]).map(star=>({y:star.y+38,
          draw:()=>drawStarRecordMath(ctx,{...m.starRecordEffects.math,stars:[star]},starRecordNow(m.starRecordEffects),{timer:false})}))),
        ...(remaining>0?links.stars.map(star=>({y:star.y+30,draw:()=>drawConstellationPoint(ctx,star,links.linked,Math.max(30,13/scale),quality.low||reducedMotion.matches?0:t+star.number*230)})):[]),
        ...truthEffects.flatMap(e=>truthCreatorObjectLayers(ctx,e,starRecordNow(e))),
        ...darkEffects.flatMap(({e,now})=>darkStarObjectLayers(ctx,e,now,reducedMotion.matches)),
        ...visibleMonsters.map(m=>({y:(monsterPoints.get(m.id)?.y??m.y)+m.radius*.8,draw:()=>drawMonsterLayer(m)})),
        ...map.objects.filter(o=>o.kind==='goddess-statue').map(o=>({y:o.y,draw:()=>drawOriginStatue(ctx,map)})),
        ...map.objects.filter(o=>o.kind==='dark-star-statue').map(o=>({y:o.y+30,draw:()=>drawDarkStarStatue(ctx,o)})),
        ...map.objects.filter(o=>o.kind==='truth-creator-statue').map(o=>({y:o.y+30,draw:()=>drawTruthCreatorStatue(ctx,o)})),
        ...map.objects.filter(o=>o.kind==='forgotten-constellation-statue').map(o=>({y:o.y+30,draw:()=>drawForgottenStatue(ctx,o)})),
        ...map.objects.filter(o=>o.kind==='star-record-statue').map(o=>({y:o.y+30,draw:()=>drawStarRecordStatue(ctx,o)})),
        ...map.objects.filter(o=>o.kind==='shelter-fountain').map(o=>({y:o.y,draw:()=>drawStreetFountain(ctx,t,reducedMotion.matches)})),
        ...map.objects.filter(o=>map.theme==='starlight-street'&&(o.kind?.endsWith('-station')||o.kind==='star-angel-statue')&&streetPropVisible(o)).map(o=>({y:o.y+PAINTED_PROPS[o.kind].foot,draw:()=>{if(!drawCachedStreetProp(ctx,o,mapArt?.status==='ready'))drawPaintedProp(ctx,o);}})),
        ...map.objects.filter(o=>o.kind?.startsWith('cozy-')).map(o=>({y:o.y,draw:()=>drawCozyProp(ctx,o,t,reducedMotion.matches)}))];
      for(const layer of layers.sort((a,b)=>a.y-b.y))layer.draw();
    }
    for(const m of visibleMonsters){const shots=Array.isArray(m.homingStars)?m.homingStars:m.homingStar?[m.homingStar]:[];for(const shot of shots)drawHomingStar(ctx,shot,starRecordNow(shot),quality.low||reducedMotion.matches);}
    for(const {boss,e,now} of darkEffects)drawDarkStarPuzzleHint(ctx,e,boss.x,boss.y+boss.radius+70,now);
    for(const effects of serenaEffects)drawSerenaMarks(ctx,effects,visiblePlayers,points,avatarSizeOf,starRecordNow(effects),reducedMotion.matches);
    // 파티 아이템은 한 개만 지급됩니다. 주사위 눈을 각 참여자의 머리 위에 보여 줍니다.
    for(const roll of lootRolls)if(roll.mapId===myMapId&&roll.expiresAt>Date.now())
      for(const result of roll.rolls||[]){
        const player=visiblePlayers.find(p=>p.id===result.playerId);if(!player)continue;
        const point=points.get(player.id)||player,x=point.x,y=point.y-avatarSizeOf(player)/2-34;
        ctx.save();ctx.fillStyle=roll.winnerId===player.id?'#fff0b8':'#f5edff';
        ctx.strokeStyle='#694c91';ctx.lineWidth=3;ctx.shadowColor='#a388de';ctx.shadowBlur=quality.reducedEffects?0:10;
        ctx.beginPath();ctx.roundRect(x-21,y-15,42,28,9);ctx.fill();ctx.stroke();
        ctx.shadowBlur=0;ctx.fillStyle='#493a71';ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.font='bold 16px "Jua","Malgun Gothic",sans-serif';ctx.fillText('⚄ '+result.value,x,y);ctx.restore();
      }
    // 내용이 바뀐 물체 위에 크기에 맞춘 작은 별빛 느낌표를 얹습니다.
    for(const o of map.objects||[]){
      if(!objectUpdateIds.has(myMapId+':'+o.id))continue;
      const visual=o.kind==='planet'?o.radius*2.1:o.kind==='pillar'?o.radius*4:o.radius*1.6;
      const size=Math.max(18,Math.min(34,o.radius*.32+9)),x=o.x+Math.min(visual*.55,110),y=o.y-visual;
      ctx.save();ctx.shadowColor='#fff4a9';ctx.shadowBlur=quality.reducedEffects?0:size*.65;
      ctx.fillStyle='#fff6c9';ctx.strokeStyle='#a77941';ctx.lineWidth=2.5;
      ctx.beginPath();ctx.arc(x,y,size*.55,0,Math.PI*2);ctx.fill();ctx.stroke();
      ctx.shadowBlur=0;ctx.fillStyle='#7b4c82';ctx.font=`${Math.round(size*.8)}px "Jua","Malgun Gothic",sans-serif`;
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('!',x,y+1);ctx.restore();
    }
    for(const cloud of ariesClouds)drawAriesCloud(ctx,{...cloud,elapsedMs:t-cloud.startsAt},reducedMotion.matches);
    herculesBursts=herculesBursts.filter(burst=>burst.until>t);
    for(const burst of herculesBursts)drawHerculesBurst(ctx,burst,t-burst.startsAt,reducedMotion.matches);
    coronaFalls=coronaFalls.filter(fall=>fall.until>t);
    for(const fall of coronaFalls)drawCoronaFall(ctx,fall,t-fall.startsAt,reducedMotion.matches);
    sagittariusEffects=sagittariusEffects.filter(e=>e.until>t&&e.mapId===myMapId);
    sagittariusCasts=sagittariusCasts.filter(e=>e.until>t&&e.mapId===myMapId);
    for(const cast of sagittariusCasts){
      const mix=1-Math.exp(-Math.min(100,t-(cast.frameAt||t))/70);cast.frameAt=t;
      cast.displayX+=(cast.x-cast.displayX)*mix;cast.displayY+=(cast.y-cast.displayY)*mix;
      drawSagittarius(ctx,{...cast,x:cast.displayX,y:cast.displayY},0,t,reducedMotion.matches);
    }
    for(const effect of sagittariusEffects)if(t>=effect.startsAt)drawSagittarius(ctx,effect,1-(effect.until-t)/effect.durationMs,t,reducedMotion.matches);
    canvas.dataset.sagittariusCasts=String(sagittariusCasts.length);
    hits=hits.filter(hit=>hit.until>t&&hit.mapId===myMapId);
    canvas.dataset.attackCount=String(hits.length);
    for(const hit of hits){
      if(hit.kind==='damage')continue;
      if(hit.kind==='monster'&&hit.skillKind===NOKSERA_HORN_BURST.kind){drawNokseraBurst(ctx,hit,1-(hit.until-t)/NOKSERA_HORN_BURST.durationMs,reducedMotion.matches);continue;}
      if(hit.kind==='monster'&&[LEOON_ROAR.kind,LEOON_CHARGE.kind].includes(hit.skillKind)){drawLeoonImpact(ctx,hit,1-(hit.until-t)/hit.durationMs);continue;}
      if(hit.kind==='monster'&&hit.shape==='serena'){drawSerenaExplosion(ctx,hit,1-(hit.until-t)/800);continue;}
      if(hit.kind==='monster'&&['star-crab','water-star'].includes(monsterType(monsters.find(m=>m.id===hit.monsterId)?.typeId)?.shape))continue;
      const effect=hit.kind==='skill'&&skillEffectById(hit.effectId);
      const progress=1-(hit.until-t)/(['hercules-attack','hercules-slam','corona-attack','capricorn-attack','leo-attack'].includes(hit.kind)?hit.durationMs:CORVUS_VFX[hit.vfxId]?.durationMs??effect?.durationMs??ATTACK_VISUAL.durationMs);
      if(drawHerculesAttack(ctx,hit,progress*(hit.durationMs||550),reducedMotion.matches))continue;
      if(drawCoronaAttack(ctx,hit,progress*(hit.durationMs||500),reducedMotion.matches))continue;
      if(drawCapricornAttack(ctx,hit,progress*(hit.durationMs||500),reducedMotion.matches))continue;
      if(drawLeoAttack(ctx,hit,progress*(hit.durationMs||500),reducedMotion.matches))continue;

      if(drawCorvus(ctx,hit,progress,reducedMotion.matches))continue;
      if(effect){
        ctx.save();ctx.translate(hit.x+hit.dx*(hit.originOffset||0),hit.y+hit.dy*(hit.originOffset||0));ctx.rotate(Math.atan2(hit.dy,hit.dx));
        drawSkillEffect(ctx,effect,progress,{reducedMotion:reducedMotion.matches,quality:hits.length>18?'low':quality.effectQuality});ctx.restore();continue;
      }
      const reach=hit.reach??ATTACK_VISUAL.reach;
      const hx=hit.x+hit.dx*reach,hy=hit.y+hit.dy*reach;
      ctx.save();ctx.translate(hx,hy);ctx.rotate(Math.atan2(hit.dy,hit.dx));ctx.globalAlpha=Math.max(0,1-progress);
      const monsterHit=hit.kind==='monster';
      const playerAttack=!monsterHit&&hit.kind!=='skill';
      const radius=playerAttack?(hit.radius??ATTACK_VISUAL.hitRadius):12+progress*22;ctx.strokeStyle=hit.kind==='skill'?'#a3caff':monsterHit?'#ff8a9d':'#f1ad69';ctx.lineWidth=3;
      ctx.beginPath();ctx.ellipse(0,0,playerAttack?radius:radius*.7,radius,0,0,Math.PI*2);ctx.stroke();
      star(0,0,19*(1-progress)+6,hit.kind==='skill'?'#d8eaff':monsterHit?'#ffc078':'#fff3be');
      ctx.strokeStyle=monsterHit?'#fff0dc':'#fffdf0';ctx.lineWidth=4;
      for(let i=0;i<6;i++){const a=i*Math.PI/3;ctx.beginPath();ctx.moveTo(Math.cos(a)*radius,Math.sin(a)*radius);ctx.lineTo(Math.cos(a)*(radius+9),Math.sin(a)*(radius+9));ctx.stroke();}ctx.restore();
    }
    projectiles.draw(ctx,t,reducedMotion.matches);
    waterPulses=waterPulses.filter(p=>t-p.startedAt<850);
    for(const pulse of waterPulses)drawWaterProjectile(ctx,{kind:'cetus-attack',vfxId:'attack',
      x:pulse.x,y:pulse.y,dx:pulse.direction,dy:0,size:pulse.size,durationMs:850},t-pulse.startedAt,reducedMotion.matches);
    canvas.dataset.waterPulseCount=String(waterPulses.length);
    damageNumbers.draw(ctx,t,reducedMotion.matches);
    canvas.dataset.damageNumberCount=String(damageNumbers.size);
    if(mapArt?.status==='error'){
      ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='#332843e8';ctx.fillRect(12,12,Math.min(490,rect.width-24),40);
      ctx.font='15px "Jua","Malgun Gothic",sans-serif';ctx.textAlign='left';ctx.fillStyle='#fff1d4';
      ctx.fillText('일부 그림을 불러오지 못했어요. 새로고침하면 다시 시도해요.',22,38);
    }
    quality.recordRender(performance.now()-renderStarted);
    const stats=quality.stats();
    canvas.dataset.renderMode=stats.mode;canvas.dataset.renderQuality=stats.quality;
    canvas.dataset.renderDpr=String(dpr);canvas.dataset.renderFrames=String(stats.frames);
    canvas.dataset.renderCpuMs=stats.cpuMs.toFixed(2);
  }
  requestAnimationFrame(frame);
  return {
    setQuality(mode){quality.setMode(mode);try{localStorage.setItem(RENDER_QUALITY_KEY,quality.stats().mode);}catch{}},
    friendWalkReduction:()=>friendWalkReduction,
    steadyWalk:()=>steadyWalk,
    setSteadyWalk(enabled,persist=true){
      steadyWalk=!!enabled;followView=null;bodyMotion.clear();
      if(persist)try{localStorage.setItem(STEADY_WALK_KEY,String(steadyWalk));}catch{}
    },
    setFriendWalkReduction(enabled,persist=true){friendWalkReduction=!!enabled;if(persist)try{localStorage.setItem(FRIEND_WALK_REDUCTION_KEY,String(friendWalkReduction));}catch{}},
    qualityStats:()=>quality.stats(),
    labelCacheStats:()=>avatarLabels.stats(),
    setObjectUpdates(ids){objectUpdateIds=new Set(ids||[]);canvas.dataset.objectUpdateCount=String(objectUpdateIds.size);},
    setRoom(room,id){
      serena=room?.serena||dormantSerena();darkStar=room?.darkStar||dormantDarkStar();starRecord=room?.starRecord||dormantStarRecord();forgottenConstellation=room?.forgottenConstellation||dormantForgottenConstellation();truthCreator=room?.truthCreator||dormantTruthCreator();
      linksHint.hidden=true;
      const nextMap=room?.players.find(p=>p.id===id)?.mapId||PLAZA_ID;
      if(nextMap!==myMapId||id!==selfId){mapPreload.cancel();extraLocomotion.clear();bodyMotion.clear();positionTime=createPositionClock();followView=null;}
      if(nextMap!==myMapId||id!==selfId){aquarius.clear();poisonZones.clear();projectiles.clear();damageNumbers.clear();points.clear();tracks.clear();cetusLastPoint.clear();cetusMovingUntil.clear();geminiLastPoint.clear();geminiMovingUntil.clear();geminiMovingSince.clear();aquariusLastPoint.clear();aquariusMovingUntil.clear();aquariusMovingSince.clear();capricornLastPoint.clear();capricornMovingUntil.clear();capricornMovingSince.clear();taurusLastPoint.clear();taurusMovingUntil.clear();taurusMovingSince.clear();libraLastPoint.clear();libraMovingUntil.clear();libraMovingSince.clear();herculesLastPoint.clear();herculesMovingUntil.clear();herculesMovingSince.clear();corvusLastPoint.clear();corvusMovingUntil.clear();corvusMovingSince.clear();monsterTracks.clear();monsterPoints.clear();monsterAttacks.clear();bubbles.clear();hits=[];sagittariusCasts=[];sagittariusEffects=[];waterAuras=[];waterPulses=[];swanAuras=[];lastSwanAura.clear();ariesClouds=[];taurusDashes=[];herculesShields=[];herculesBursts=[];libraAuras=[];coronaAuras=[];capricornBlessings=[];leoRoars=[];}
      players=(room?.players||[]).map(p=>({...p,renderSpeed:(config.RULES?.speed||620)*(1+equipmentBonus(p).speed)}));selfId=id;
      extraLocomotion.retain(players.filter(p=>p.mapId===nextMap).map(p=>p.id));
      bodyMotion.retain(players.filter(p=>p.mapId===nextMap).map(p=>p.id));
      const localPlayers=players.filter(p=>(p.mapId||PLAZA_ID)===nextMap);
      if(localPlayers.some(p=>p.avatar?.constellationId==='aquarius'))preloadAquarius();
      for(const p of localPlayers)if(['cancer','cetus','pisces'].includes(p.avatar?.constellationId))preloadWater(p.avatar.constellationId,['attack',`skill-lv${Math.max(2,Math.min(4,p.avatar.level))}`]);
      if(localPlayers.some(p=>p.avatar?.constellationId==='cygnus'))preloadSwan(['attack',...new Set(localPlayers.filter(p=>p.avatar?.constellationId==='cygnus').map(p=>`skill-lv${Math.max(2,Math.min(4,p.avatar.level))}`))]);
      if(localPlayers.some(p=>p.avatar?.constellationId==='ophiuchus'))preloadOphiuchus(['attack',...new Set(localPlayers.filter(p=>p.avatar?.constellationId==='ophiuchus').map(p=>`skill-lv${Math.max(2,Math.min(4,p.avatar.level))}`))]);
      if(localPlayers.some(p=>p.avatar?.constellationId==='gemini'))preloadGemini(['attack',...new Set(localPlayers.filter(p=>p.avatar?.constellationId==='gemini').map(p=>`skill-lv${Math.max(2,Math.min(4,p.avatar.level))}`))]);
      if(localPlayers.some(p=>p.avatar?.constellationId==='aries'))preloadAries(['attack',...new Set(localPlayers.filter(p=>p.avatar?.constellationId==='aries').map(p=>`skill-lv${Math.max(2,Math.min(4,p.avatar.level))}`))]);
      if(localPlayers.some(p=>p.avatar?.constellationId==='sagittarius'))preloadSagittarius(['attack',...new Set(localPlayers.filter(p=>p.avatar?.constellationId==='sagittarius').map(p=>`skill-lv${Math.max(2,Math.min(4,p.avatar.level))}`))]);
      if(localPlayers.some(p=>p.avatar?.constellationId==='corvus'))preloadCorvus(['attack',...new Set(localPlayers.filter(p=>p.avatar?.constellationId==='corvus').map(p=>'skill-lv'+Math.max(2,Math.min(4,p.avatar.level))))]);
      planets=room?.planets||[];proposals=room?.proposals||[];
      starCards=room?.starCards||[];campaignSigns=room?.campaignSigns||[];exploration=room?.exploration||null;
      energyDrops=room?.energyDrops||[];lootRolls=room?.lootRolls||[];
      myMapId=players.find(p=>p.id===id)?.mapId||PLAZA_ID;
      mapArt=selfId?prepareMapArt(currentMap(),planets):null;
      setMonsters(room?.monsters||[]);spiritOrbs=Array.isArray(room?.spiritOrbs)?room.spiritOrbs:[];
      spiritBlueStars=Array.isArray(room?.spiritBlueStars)?room.spiritBlueStars:[];
      for(const key of points.keys())if(!players.some(p=>p.id===key))points.delete(key);
      for(const key of tracks.keys())if(!players.some(p=>p.id===key))tracks.delete(key);
      const now=positionTime(room?.positionTime,performance.now());for(const p of players)recordPosition(p,now,{snapshot:true});
      for(const key of bubbles.keys())if(!players.some(p=>p.id===key))bubbles.delete(key);
    },
    projectileEnd(data){if(data.mapId===myMapId)projectiles.end(data);},
    herculesBurst(data){if(data.mapId===myMapId)herculesBursts.push({...data,startsAt:performance.now(),until:performance.now()+550});},
    coronaFall(data){if(data.mapId===myMapId)coronaFalls.push({...data,startsAt:performance.now(),until:performance.now()+350});},
    leoRoar(data){if(data.mapId===myMapId)leoRoars.push({...data,startsAt:performance.now(),until:performance.now()+data.durationMs});},
    positions(data){
      const now=performance.now();
      if(data.mapId&&data.mapId!==myMapId)return;
      const sampleTime=positionTime(data.positionTime,now);
      for(const [id,x,y,facingX] of data.positions||[]){const p=players.find(p=>p.id===id);if(p){p.x=x;p.y=y;if(facingX===-1||facingX===1)p.facingX=facingX;recordPosition(p,sampleTime);}}
      if(data.truthCreator)truthCreator=data.truthCreator;if(data.darkStar)darkStar=data.darkStar;if(data.starRecord)starRecord=data.starRecord;if(data.forgottenConstellation)forgottenConstellation=data.forgottenConstellation;if(data.serena)serena=data.serena;
      if(data.spiritBlueStars)spiritBlueStars=data.spiritBlueStars;if(data.aquarius)aquarius.sync(data.aquarius.filter(p=>p.mapId===myMapId));if(data.ophiuchus)poisonZones.sync(data.ophiuchus.filter(p=>p.mapId===myMapId));if(data.water){const previous=new Map(waterAuras.map(a=>[a.playerId,a]));waterAuras=data.water.filter(p=>p.mapId===myMapId).map(a=>{const expected=now-a.elapsedMs,old=previous.get(a.playerId);return {...a,startsAt:old&&Math.abs(old.startsAt-expected)<150?old.startsAt:expected};});}if(data.swan){const previous=new Map(swanAuras.map(a=>[a.playerId,a]));swanAuras=data.swan.filter(p=>p.mapId===myMapId).map(a=>{const expected=now-a.elapsedMs,old=previous.get(a.playerId);return {...a,startsAt:old&&Math.abs(old.startsAt-expected)<150?old.startsAt:expected};});}if(data.aries){const previous=new Map(ariesClouds.map(a=>[a.id,a]));ariesClouds=data.aries.filter(c=>c.mapId===myMapId).map(c=>{const expected=now-c.elapsedMs,old=previous.get(c.id);return {...c,startsAt:old&&Math.abs(old.startsAt-expected)<150?old.startsAt:expected};});}if(data.taurus){const previous=new Map(taurusDashes.map(a=>[a.playerId,a]));taurusDashes=data.taurus.filter(c=>c.mapId===myMapId).map(a=>{const expected=now-a.elapsedMs,old=previous.get(a.playerId);return {...a,startsAt:old&&Math.abs(old.startsAt-expected)<150?old.startsAt:expected};});}if(data.hercules){const previous=new Map(herculesShields.map(a=>[a.playerId,a]));herculesShields=data.hercules.filter(c=>c.mapId===myMapId).map(a=>{const expected=now-a.elapsedMs,old=previous.get(a.playerId);return {...a,startsAt:old&&Math.abs(old.startsAt-expected)<150?old.startsAt:expected};});}if(data.libra){const previous=new Map(libraAuras.map(a=>[a.playerId,a]));libraAuras=data.libra.filter(c=>c.mapId===myMapId).map(a=>{const expected=now-a.elapsedMs,old=previous.get(a.playerId);return {...a,startsAt:old&&Math.abs(old.startsAt-expected)<150?old.startsAt:expected};});}if(data.corona){const previous=new Map(coronaAuras.map(a=>[a.playerId,a]));coronaAuras=data.corona.filter(c=>c.mapId===myMapId).map(a=>{const expected=now-a.elapsedMs,old=previous.get(a.playerId);return {...a,startsAt:old&&Math.abs(old.startsAt-expected)<150?old.startsAt:expected};});}if(data.capricorn){const previous=new Map(capricornBlessings.map(a=>[a.playerId,a]));capricornBlessings=data.capricorn.filter(c=>c.mapId===myMapId).map(a=>{const expected=now-a.elapsedMs,old=previous.get(a.playerId);return {...a,startsAt:old&&Math.abs(old.startsAt-expected)<150?old.startsAt:expected};});}if(data.projectiles)projectiles.sync(data.projectiles.filter(p=>p.mapId===myMapId));},
    waterPulse(data){if(data.mapId!==myMapId)return;const player=players.find(p=>p.id===data.playerId);for(const pulse of data.pulses||[]){const monster=monsters.find(m=>m.id===pulse.targetId);if(monster&&player)waterPulses.push({x:monster.x,y:monster.y,direction:pulse.direction,size:avatarSizeOf(player),startedAt:performance.now()});}},
    monsters(data){if(data.mapId&&data.mapId!==myMapId)return;setMonsters(data.monsters||[]);if(Array.isArray(data.spiritOrbs))spiritOrbs=data.spiritOrbs;},
    energyDrops(data){energyDrops=data.drops||[];},
    sagittariusState(data){
      const previous=new Map(sagittariusCasts.map(c=>[c.id,c])),now=performance.now();
      sagittariusCasts=(data.casts||[]).filter(e=>e.mapId===myMapId).map(e=>{
        const old=previous.get(e.id);return {...e,displayX:old?.displayX??e.x,displayY:old?.displayY??e.y,frameAt:old?.frameAt??now,until:now+e.remainingMs};
      });
    },
    sagittariusEffect(data){
      if(data.mapId!==myMapId)return;
      const startsAt=performance.now()+(data.delayMs||0);
      if(data.projectile)projectiles.add(data);else sagittariusEffects.push({...data,startsAt,until:startsAt+data.durationMs});
      if(sagittariusEffects.length>80)sagittariusEffects.shift();
      canvas.dataset.lastSagittariusEffect=data.kind;canvas.dataset.lastSagittariusSlot=String(data.slot);
    },
    hit(data){
      if(data.mapId!==myMapId||!players.some(p=>p.id===data.playerId))return;
      const effect=data.kind==='skill'&&skillEffectById(data.effectId);
      if(data.projectiles)data.projectiles.forEach(projectiles.add);
      if(!data.projectiles&&data.kind!=='sagittarius-arrow')hits.push({...data,until:performance.now()+(['hercules-attack','hercules-slam','corona-attack','capricorn-attack','leo-attack'].includes(data.kind)?data.durationMs:CORVUS_VFX[data.vfxId]?.durationMs??effect?.durationMs??ATTACK_VISUAL.durationMs)});if(hits.length>60)hits.shift();
      if(data.vfxId)canvas.dataset.lastCorvusVfx=data.vfxId;
      canvas.dataset.lastAttackReach=String(data.reach??ATTACK_VISUAL.reach);canvas.dataset.lastSkillOrigin=String(data.originOffset||0);canvas.dataset.lastAttackPlayer=data.playerId;canvas.dataset.lastAttackDx=String(data.dx);canvas.dataset.lastAttackDy=String(data.dy);
      if(data.kind!=='skill')canvas.dataset.lastAttackRadius=String(data.radius??ATTACK_VISUAL.hitRadius);
      if(data.kind==='skill'){canvas.dataset.lastSkillDx=String(data.dx);canvas.dataset.lastSkillDy=String(data.dy);canvas.dataset.lastSkillEffect=effect?.id||'';}
    },
    monsterHit(data){
      if(data.mapId!==myMapId||!monsters.some(monster=>monster.id===data.monsterId))return;
      // 범위 공격이 여러 명에게 맞아도 같은 물보라 모션은 한 번만 시작합니다.
      const previous=monsterAttacks.get(data.monsterId),startedAt=performance.now();
      const shape=monsterType(monsters.find(m=>m.id===data.monsterId)?.typeId)?.shape;
      const special=data.skillKind===NOKSERA_HORN_BURST.kind,leoonSpecial=[LEOON_ROAR.kind,LEOON_CHARGE.kind].includes(data.skillKind),durationMs=special?NOKSERA_HORN_BURST.durationMs:leoonSpecial?data.durationMs:['spirit-king','serena'].includes(shape)?800:600;
      const newMotion=leoonSpecial||!previous||startedAt-previous.startedAt>80;
      if(newMotion&&!leoonSpecial)monsterAttacks.set(data.monsterId,{...data,startedAt,durationMs});
      canvas.dataset.lastMonsterEffect=shape||'';
      if(!data.noEffect&&((!special&&!leoonSpecial&&shape!=='serena')||newMotion))hits.push({...data,kind:'monster',shape,until:startedAt+(special||leoonSpecial?durationMs:shape==='serena'?800:ATTACK_VISUAL.durationMs)});if(hits.length>60)hits.shift();
      if(leoonSpecial)canvas.dataset.leoonImpactCount=String(hits.filter(hit=>hit.kind==='monster'&&hit.skillKind===data.skillKind&&hit.until>startedAt).length);
      canvas.dataset.lastMonsterDamage=String(data.damage);
      canvas.dataset.lastMonsterTarget=String(data.targetId);
    },
    damageNumbers(data){
      for(const hit of data.hits||[]){
        if(hit.mapId!==myMapId)continue;
        const monster=hit.targetKind==='monster'&&monsters.find(m=>m.id===hit.targetId);
        const player=hit.targetKind==='player'&&players.find(p=>p.id===hit.targetId);
        let head=player?avatarSizeOf(player)/2+24:42;
        if(monster){const type=monsterType(monster.typeId),celestial=CELESTIAL_MONSTER_ART[type?.shape];const scale=type?.boss?1.75:celestial?celestial.scale*2:type?.shape==='star-scorpion'?2.15:type?.shape==='warm-star'?1.9:type?.shape==='grown-warm-star'?2:['star-crab','water-star'].includes(type?.shape)?1.8:1;head=monster.radius*monsterVisualScale(monster.mapId,monster.typeId)*scale+30;}
        damageNumbers.add({...hit,y:Math.max(1,hit.y-head)});
        canvas.dataset.lastDamageNumber=String(hit.damage);canvas.dataset.lastDamageTargetKind=hit.targetKind;
      }
    },
    playerHit(data){
      if(data.mapId!==myMapId||!players.some(p=>p.id===data.targetId))return;
      hits.push({...data,kind:'damage',until:performance.now()+ATTACK_VISUAL.durationMs});if(hits.length>60)hits.shift();
      canvas.dataset.lastPlayerDamage=String(data.damage);canvas.dataset.lastPlayerTarget=data.targetId;
    },
    say(playerId,text,ms){
      if(!playerId)return;const str=String(text);
      const limited=Array.from(str).slice(0,CHAT.maxLength??100).join('');
      const duration=ms==null
        ?Math.min(CHAT.bubbleMaxMs??12000,(CHAT.bubbleBaseMs??3000)+Array.from(str).length*(CHAT.bubblePerCharMs??90))
        :ms;
      bubbles.set(playerId,{text:limited,until:Date.now()+duration});
    },
    nearby(){
      const me=players.find(p=>p.id===selfId);if(!me)return null;
      const drop=myEnergyDrops().filter(d=>Math.hypot(me.x-d.x,me.y-d.y)<=ENERGY_DROPS.pickupDistance)
        .sort((a,b)=>Math.hypot(me.x-a.x,me.y-a.y)-Math.hypot(me.x-b.x,me.y-b.y))[0];
      if(drop)return {...drop,kind:'energy-drop',name:['recipe','item'].includes(drop.kind)?(itemOf(drop.itemId)?.name||'아이템')+' 줍기':'우주에너지 '+(drop.publicAt<=Date.now()?drop.remaining:drop.shares.find(s=>s.playerId===selfId)?.amount)+' 줍기'};
      if(currentMap().theme==='plaza'){
        const market=marketInteraction(me,currentMap().objects,(p,o)=>config.interactionDistance(p,o)<=config.interactionReach(o));
        if(market)return market;
        const cards=starCards.filter(c=>c.expiresAt===null||c.expiresAt>Date.now()).map(c=>({...c,kind:'star-card',name:'별 카드 효과 보기',radius:28}));
        const candidates=[...(myMapId===PLAZA_ID?cards:[]),...(myMapId===PLAZA_ID?campaignSigns:[]),...(myMapId===DEPARTMENT_ID?planets.map(o=>({...o,kind:'planet'})):[]),...currentMap().objects.filter(o=>o.kind==='life-star'||o.kind==='starlight-archive'||o.kind==='exploration'||o.kind==='gate'||o.kind==='pillar'||o.kind==='black-hole'||o.kind==='andromeda'||o.kind==='mission-board')];
        let best=null,bestDist=Infinity;
        for(const o of candidates){
          const d=config.interactionDistance?config.interactionDistance(me,o):Math.hypot(me.x-o.x,me.y-o.y);
          const reach=config.interactionReach?config.interactionReach(o):(o.radius||PLANET.radius)+NEAR;
          if(d<=reach&&d<bestDist){best=o;bestDist=d;}
        }
        if(!best)return null;
        return {...best};
      }
      if(!planetIdOfMap(myMapId)){
        const candidates=[...currentMap().objects.filter(o=>o.kind?.startsWith('cozy-')||o.kind.endsWith('-station')||['gate','shop','energy-shop','arcade','duel-arcade','hall-of-fame','crafting','evolution','growth','black-star','goddess-statue','dark-star-statue','star-record-statue','forgotten-constellation-statue','truth-creator-statue','shelter-fountain','star-angel-statue'].includes(o.kind)),
          ...monsters.filter(m=>m.alive&&m.mapId===myMapId&&m.darkStarEffects).flatMap(m=>(m.darkStarEffects.cards||[]).filter(c=>starRecordNow(m.darkStarEffects)<c.endsAt).map(c=>({...c,kind:'dark-star-card',name:'위성 확인하기'}))),
          ...monsters.filter(m=>m.alive&&m.mapId===myMapId&&m.constellationLinks&&!me.vitals?.defeated&&!me.avatar?.blackStar&&starRecordNow(m.constellationLinks)<m.constellationLinks.endsAt).flatMap(m=>m.constellationLinks.stars.filter(s=>s.number>m.constellationLinks.linked).map(s=>({...s,castId:m.constellationLinks.id,kind:'forgotten-link',name:'점 '+s.number+'개 별 조사하기'}))),
          ...monsters.filter(m=>m.alive&&m.mapId===myMapId&&m.constellationGather&&!me.vitals?.defeated&&!me.avatar?.blackStar&&starRecordNow(m.constellationGather)<m.constellationGather.endsAt).flatMap(m=>m.constellationGather.stars.filter(s=>s.appearsAt<=starRecordNow(m.constellationGather)&&s.expiresAt>starRecordNow(m.constellationGather)).map(s=>({...s,castId:m.constellationGather.id,kind:'forgotten-gather-star',name:'별 모으기'}))),
          ...monsters.filter(m=>m.alive&&m.mapId===myMapId&&m.starRecordEffects?.math).flatMap(m=>m.starRecordEffects.math.stars.map(star=>({...star,kind:'star-record-number',radius:30,name:'숫자 별 풀기'}))),
          ...monsters.filter(m=>m.alive&&m.mapId===myMapId&&m.truthCreatorEffects&&!me.avatar?.blackStar&&!me.vitals?.defeated).flatMap(m=>(m.truthCreatorEffects.blueOrbs||[]).filter(orb=>orb.phase==='landed'&&starRecordNow(m.truthCreatorEffects)<orb.endsAt).map(orb=>({...orb,kind:'truth-creator-blue',name:`파란 구체 해제하기 · ${Math.max(0,Math.ceil((orb.endsAt-starRecordNow(m.truthCreatorEffects))/1000))}초` }))),
          ...spiritBlueStars.filter(star=>star.mapId===myMapId&&Date.now()<star.endsAt).map(star=>({...star,kind:'spirit-blue-star',name:`푸른 별 해체하기 · ${Math.max(0,Math.ceil((star.endsAt-Date.now())/1000))}초`}))];
        let best=null,bestDist=Infinity;
        for(const o of candidates){
          const d=config.interactionDistance(me,o);
          if(d<=config.interactionReach(o)&&d<bestDist){best=o;bestDist=d;}
        }
        if(!best)return null;
        return {...best};
      }
      const door=mapOf(myMapId,planets).objects.find(o=>o.kind==='door');
      if(door&&Math.hypot(me.x-door.x,me.y-door.y)<=door.radius+NEAR)return {...door};
      const document=mapOf(myMapId,planets).objects.find(o=>o.kind==='report-board');
      if(document&&Math.hypot(me.x-document.x,me.y-document.y)<=document.radius+NEAR)return {...document,id:planetIdOfMap(myMapId)};
      const mailbox=mapOf(myMapId,planets).objects.find(o=>o.kind==='mailbox');
      if(mailbox&&Math.hypot(me.x-mailbox.x,me.y-mailbox.y)<=mailbox.radius+NEAR)return {...mailbox,id:planetIdOfMap(myMapId)};
      const board=mapOf(myMapId,planets).objects.find(o=>o.kind==='board');
      if(board&&(me.role==='teacher'||me.departmentId===planetIdOfMap(myMapId))&&Math.hypot(me.x-board.x,me.y-board.y)<=board.radius+NEAR)
        return {...board,id:planetIdOfMap(myMapId),name:'규칙 수정하기'};
      const control=mapOf(myMapId,planets).objects.find(o=>o.kind==='interior-decor-machine');
      if(control&&(me.role==='teacher'||me.departmentId===planetIdOfMap(myMapId))&&Math.hypot(me.x-control.x,me.y-control.y)<=control.radius+NEAR)return {...control};
      const warningRock=mapOf(myMapId,planets).objects.find(o=>o.kind==='warning-rock');
      if(warningRock&&Math.hypot(me.x-warningRock.x,me.y-warningRock.y)<=warningRock.radius+NEAR)
        return {...warningRock,id:planetIdOfMap(myMapId),name:'경고 제어돌'};
      return null;
    },
    currentMapId(){return myMapId;},
    aimAt(event){
      if(!Number.isFinite(event?.clientX)||!Number.isFinite(event?.clientY))return null;
      const player=players.find(p=>p.id===selfId),me=points.get(selfId)||player;if(!me)return null;
      const rect=canvas.getBoundingClientRect(),x=(event.clientX-rect.left)/view.scale+view.x,y=(event.clientY-rect.top)/view.scale+view.y;
      const length=Math.hypot(x-me.x,y-me.y);if(length<1)return null;
      const dx=(x-me.x)/length,dy=(y-me.y)/length,facingX=dx<0?-1:dx>0?1:(player.facingX||1);
      player.facingX=facingX;return {x,y,dx,dy,facingX};
    },
    // Canvas에서 쓰는 카메라·배율과 동일하게 변환해야 물체 옆 안내가 이동 중에도 붙어 있습니다.
    screenPoint(point){const rect=canvas.getBoundingClientRect(),pos=point.kind==='monster'?(monsterPoints.get(point.id)||point):point.kind==='player'?(points.get(point.id)||point):point;return {x:rect.left+(pos.x-view.x)*view.scale,y:rect.top+(pos.y-view.y)*view.scale,scale:view.scale};},
    setOverview(value){viewLevel=value?3:0;followView=null;},
    setViewLevel(value){viewLevel=normalizeMapViewLevel(value);followView=null;},
    setPlacement(point,planetId=null){placement=point;placementPlanetId=planetId;},
    setPlacing(value){placing=Boolean(value);},
    placementOk,
    planetAt(point){
      return planets.find(o=>Math.hypot(point.x-o.x,point.y-o.y)<=(o.radius||PLANET.radius))||null;
    },
    canvasPoint(e){
      // 좁은 화면(휴대폰)에서는 캔버스가 object-fit:contain으로 줄어들어 위아래에 빈 띠가 생깁니다.
      // 그 여백을 빼고 실제 그림이 그려진 영역 기준으로 계산해야 누른 자리와 행성 위치가 맞습니다.
      const rect=canvas.getBoundingClientRect();
      return {x:Math.round((e.clientX-rect.left)/view.scale+view.x),y:Math.round((e.clientY-rect.top)/view.scale+view.y)};
    }
  };
}
// 아바타 카드(.card-art)의 작은 일러스트 캔버스에 그 플레이어의 소행성만 크게 그립니다(이름표 없음).
// player.deptIcon을 넘기면 오른쪽 위에 소속 행성 아이콘을 함께 그립니다(호출하는 쪽에서 미리 조회해 붙여 줍니다).
export function renderPortrait(canvas,player,effects){
  portraitPlayers.set(canvas,player);
  const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
  ctx.clearRect(0,0,w,h);
  const level=player?.role==='teacher'&&!player.avatar?.teacherPreview?5:Math.max(1,Math.min(5,Number(player?.avatar?.level)||1));
  const backdrop=loadedAvatarSprite(portraitBackgrounds[level-1],()=>{
    if(portraitPlayers.get(canvas)===player)renderPortrait(canvas,player,effects);
  });
  if(backdrop)ctx.drawImage(backdrop,0,0,w,h);
  else{ctx.fillStyle='#292445';ctx.fillRect(0,0,w,h);}
  const cx=w/2,cy=h/2+8,list=(effects||player?.effects||[]).slice(0,3);
  if(list.some(e=>e.style==='glow')){
    const glow=ctx.createRadialGradient(cx,cy,6,cx,cy,60);glow.addColorStop(0,'#fff2b880');glow.addColorStop(1,'#fff2b800');
    ctx.fillStyle=glow;ctx.fillRect(cx-60,cy-60,120,120);
  }
  ctx.save();ctx.translate(cx,cy);
  const constellation=player?.avatar?.level>=2?constellationOf(player.avatar.constellationId,appearanceLevelOf(player)):null;
  if(player?.role==='teacher'&&!player.avatar?.teacherPreview){
    celestialAura(ctx,'#e9c77b',76,0);
    const sprite=loadedAvatarSprite(TEACHER_SPRITE,()=>{if(portraitPlayers.get(canvas)===player)renderPortrait(canvas,player,effects);});
    if(sprite)ctx.drawImage(sprite,-72,-78,144,144);
    else drawStar(ctx,0,0,42,'#e9c77b');
  }else if(player?.avatar?.blackStar){
    drawStar(ctx,0,0,45,'#050509');ctx.strokeStyle='#b18cff';ctx.lineWidth=4;ctx.stroke();
    ctx.fillStyle='#fff';ctx.font='38px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('✦',0,2);ctx.textBaseline='alphabetic';
  }else if(constellation){
    const sprite=loadedAvatarSprite(constellation.sprite,()=>{if(portraitPlayers.get(canvas)===player)renderPortrait(canvas,player,effects);});
    if(constellation.celestial)celestialAura(ctx,constellation.color,76,0);
    if(sprite)ctx.drawImage(sprite,-59,-59,118,118);
    else{drawStar(ctx,0,0,43+(Math.min(player.avatar.level,6)-2)*2,constellation.color);
      ctx.strokeStyle='#ffffffa0';ctx.lineWidth=2;ctx.stroke();
      ctx.fillStyle='#fff';ctx.font='38px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(constellation.icon,0,2);ctx.textBaseline='alphabetic';}
  }else{
  const sprite=loadedAvatarSprite(ASTEROID_SPRITE,()=>{if(portraitPlayers.get(canvas)===player)renderPortrait(canvas,player,effects);});
  if(sprite)ctx.drawImage(sprite,ASTEROID_CROP.x,ASTEROID_CROP.y,ASTEROID_CROP.width,ASTEROID_CROP.height,-48,-48,96,96);
  else{
  ctx.beginPath();for(let i=0;i<9;i++){const a=i*2*Math.PI/9,r=34+[2,0,4,-2,2,0,2,-2,0][i];
    i?ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r):ctx.moveTo(Math.cos(a)*r,Math.sin(a)*r);}
  ctx.closePath();ctx.fillStyle='#c9c1e6';ctx.fill();ctx.strokeStyle='#aaa0ce';ctx.lineWidth=3;ctx.stroke();
  ctx.fillStyle='#afa4d0';ctx.beginPath();ctx.arc(-13,-15,8,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(19,17,6,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#524969';ctx.beginPath();ctx.arc(-8,2,3.2,0,Math.PI*2);ctx.arc(8,2,3.2,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#66577e';ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(0,10,6,.15,Math.PI-.15);ctx.stroke();
  }
  }
  if(list.some(e=>e.style==='sparkle')){
    for(let i=0;i<3;i++){
      const phase=Date.now()/260+i*2.1,r=46+i*5;
      const sx=Math.cos(phase)*r,sy=Math.sin(phase*1.4)*r*.6-24;
      ctx.save();ctx.globalAlpha=(Math.sin(phase*2)+1)/2*.85+.15;drawStar(ctx,sx,sy,6,'#ffe59b');ctx.restore();
    }
  }
  ctx.restore();
  if(player?.deptIcon){ctx.save();ctx.font='22px "Jua","Malgun Gothic",sans-serif';ctx.textAlign='right';ctx.textBaseline='top';ctx.fillText(player.deptIcon,w-10,10);ctx.restore();}
}
