import {validStudentPassword,STUDENT_PASSWORD_HINT,STUDENT_PASSWORD_MIN,STUDENT_PASSWORD_MAX} from '/shared/student-password.js';
import {createExplanationMode} from './explanation-mode.js';
import {createTapMove} from './tap-move.js';
import {installMobileViewport} from './mobile-viewport.js';
import {pinDialogHeader} from './dialog-layout.js';
import './dialog-close-bootstrap.js';
import {createStudentReminders} from './student-reminders.js';
import {createStarArchiveUI} from './star-archive-ui.js';
import {createArtStudioUI} from './art-studio-ui.js';
import {createHuntingTimeUI} from './hunting-time-ui.js';
import {appearanceLevelOf} from '/shared/character-skills.js';
import {RULES} from '/shared/config.js';
import {allowsOfflineItemTarget} from '/shared/item-targets.js';
import {createMailboxUI} from './mailbox-ui.js';
import {createMarketUI} from './market-ui.js';
import {createAuxiliarySkills,createSkillGatedRequest} from './auxiliary-skills.js';
import {createLv4ItemUI} from './lv4-item-ui.js';
import {createCraftingUI} from './crafting-ui.js';
import {createStarCardUI} from './star-card-ui.js';
import {createExplorationUI} from './exploration-ui.js';
import {createInventoryPages} from './inventory-pages.js';
import {itemFlavor} from './item-flavor.js';
import {createTeacherInventoryUI} from './teacher-inventory-ui.js';
import {createTeacherCardCatalog} from './teacher-card-catalog.js';
import {createHoldingUI} from './holding-ui.js';
import {createRecipeBookUI} from './recipe-book-ui.js';
import {sellQuote,sellPrice} from '/shared/item-pricing.js';
import {formatShards,hasUnlimitedShards,shardCost} from '/shared/economy.js';
import {renderWallet} from './wallet-ui.js';
import {equipmentOf,equipmentStatText} from '/shared/equipment.js';
import {renderEffectText} from './effect-text-ui.js';
import {createEnergyShopUI} from './energy-shop-ui.js';
import {discountedPurchase} from '/shared/star-card-automation.js';
import {createCombatControls} from './combat-controls.js';
import {createControlSettings} from './control-settings.js';
import {createCharacterSkillsUI} from './character-skills-ui.js';
import {createConstellationAbilityUI} from './constellation-ability-ui.js';
import {createAriesSleepUI} from './aries-sleep-ui.js';
import {createCancerDuelUI} from './cancer-duel-ui.js';
import {createCetusUI} from './cetus-ui.js';
import {createStatusUI} from './status-ui.js';
import {createStatusDockUI} from './status-dock.js';
import {createVitalsUI} from './vitals-ui.js';
import {createTeacherGhostUI} from './teacher-ghost-ui.js';
import { createWorld, renderPortrait } from './world.js';
import { startClassroomClock } from './classroom-clock.js';
import {createAudio} from './audio.js';
import {createLifeStarUI} from './life-star-ui.js';
import {createTutorialUI} from './tutorial-ui.js';
import { createSocialUI } from './social-ui.js';
import {createPartyUI} from './party-ui.js';
import { createAccountsUI } from './accounts-ui.js';
import { createUniverseUI } from './universe-ui.js';
import {createObjectUpdates} from './object-updates.js';
import {createClassroomHelp} from './classroom-help.js';
import {createTeacherUpdates} from './teacher-updates.js';
import {openPlanetDesigner} from './planet-designer.js';
import {drawPlanetDesign} from '/shared/planet-design.js';
import {createDarkStarUI} from './dark-star-ui.js';
import {DARK_STAR_SATELLITES} from '/shared/dark-star.js';
import {createTruthCreatorUI} from './truth-creator-ui.js';
import {createTruthCreatorBlueUI} from './truth-creator-blue-ui.js';
import {createStatueSummonUI,createStarRecordMathUI} from './star-record-ui.js';
import {createSerenaUI} from './serena-ui.js';
import {createBossDialogueUI} from './boss-dialogue-ui.js';
import { createJoystick } from './joystick-ui.js';
import { createTempleUI } from './temple-ui.js';
import { createArcadeUI } from './arcade-ui.js';
import {sessionRecoveryAction} from './session-recovery.js';
import {createDuelArcadeUI} from './duel-arcade-ui.js';
import {createHallOfFameUI} from './hall-of-fame-ui.js';
import {createCozyActivitiesUI} from './cozy-activities-ui.js';
import {createCultureLibrary} from './culture-library.js';
import {createHistoryLibrary} from './history-library.js';
import {createScienceLibrary} from './science-library.js';
import {createLearningStation} from './learning-station.js';
import { createDepartmentWorkUI } from './department-work-ui.js';
import {createPlanetRulesUI} from './planet-rules-ui.js';
import {createEvolutionUI} from './evolution-ui.js';
import {createGrowthUI} from './growth-ui.js';
import {createWarningUI} from './warning-ui.js';
import {createAssignmentUI} from './assignment-ui.js';
import {createMissionUI} from './mission-ui.js';
import {createInteriorDecorUI} from './interior-decor-ui.js';
import {constellationOf} from '/shared/constellations.js';
import { PROGRESSION, STATIC_MAPS, CHAT } from '/shared/config.js';
import { PLAZA_ID, DEPARTMENT_ID, STREET_ID, GARDEN_ID, VALLEY_ID, BLACK_HOLE_ID, WHALE_STOMACH_ID, PLANET, PLANET_COLORS, planetIdOfMap, interiorIdOf, SHOP, ITEM_TYPES, itemOf, ITEM_USE, TRADE, BAG, PLANET_TEMPLATES, templateOf } from '/shared/config.js';
const $=id=>document.getElementById(id),world=createWorld($('world'));
const learningStation=createLearningStation({request});
const objectUpdates=createObjectUpdates();
const teacherUpdates=createTeacherUpdates();
const controlSettings=createControlSettings({
  stop,quality:{get:()=>world.qualityStats().mode,set:mode=>world.setQuality(mode)},
  friendWalkReduction:{get:()=>world.friendWalkReduction(),set:(enabled,persist)=>world.setFriendWalkReduction(enabled,persist)},
  steadyWalk:{get:()=>world.steadyWalk(),set:(enabled,persist)=>world.setSteadyWalk(enabled,persist)},
  onChange:()=>{characterSkills.reset();characterSkills.update(room?.players.find(p=>p.id===selfId));auxiliarySkills.update();}
});
// 글꼴·화면 크기·메뉴 개수가 달라져도 실제 표시된 두 줄의 중심에 맞춥니다.
function updateControlAlignment(){
  const dock=$('bottom-dock');
  const hud=$('vitals-hud'),style=document.documentElement.style;
  if(!dock)return;
  const box=dock.getBoundingClientRect();
  if(!box.width)return;
  style.setProperty('--dock-right',box.right+'px');
  style.setProperty('--dock-left',box.left+'px');
  style.setProperty('--dock-center-y',box.top+box.height/2+'px');
  if(hud&&!hud.hidden){
    const vitalBox=hud.getBoundingClientRect();
    style.setProperty('--vitals-center-y',vitalBox.top+vitalBox.height/2+'px');
    style.setProperty('--vitals-top',vitalBox.top+'px');
  }
}
const mobileFunctions=document.createElement('button');mobileFunctions.id='mobile-functions-toggle';mobileFunctions.type='button';mobileFunctions.textContent='기능';mobileFunctions.setAttribute('aria-controls','bottom-dock');mobileFunctions.setAttribute('aria-expanded','false');document.body.append(mobileFunctions);
installMobileViewport();
const closeMobileFunctions=()=>{document.body.classList.remove('mobile-menu-open');mobileFunctions.setAttribute('aria-expanded','false');};
mobileFunctions.onclick=()=>{stop();const open=document.body.classList.toggle('mobile-menu-open');mobileFunctions.setAttribute('aria-expanded',String(open));};
$('bottom-dock').addEventListener('click',e=>{if(e.target.closest('.dock-button'))closeMobileFunctions();});
const dockResizeObserver=new ResizeObserver(updateControlAlignment);
dockResizeObserver.observe($('bottom-dock'));
window.addEventListener('resize',updateControlAlignment);
updateControlAlignment();
startClassroomClock($('classroom-clock'));
const huntingTime=createHuntingTimeUI({clock:$('classroom-clock'),stop});
const audio=createAudio();
const lifeStarUI=createLifeStarUI({audio,request,stop,toast,onClose:()=>$('world').focus({preventScroll:true})});
const cetusUI=createCetusUI({request,getPlayer:()=>room?.players.find(p=>p.id===selfId),getRoom:()=>room,stop,toast});
const audioPanel=$('audio-panel'),audioToggle=$('audio-toggle'),audioMute=$('audio-mute'),audioVolume=$('audio-volume');
const mobileAudioMute=document.createElement('button');mobileAudioMute.id='mobile-audio-mute';mobileAudioMute.type='button';mobileAudioMute.className='secondary';$('mobile-hunting-row').append(mobileAudioMute);mobileAudioMute.onclick=()=>{const silent=audio.muted||audio.volume===0;if(silent&&audio.volume===0)audio.setVolume(.35);audio.setMuted(!silent);audio.resume();syncAudioControls();};
function syncAudioControls(){
  audioVolume.value=Math.round(audio.volume*100);
  $('audio-volume-value').textContent=audioVolume.value+'%'+(audio.muted?' · 음소거':'');
  audioVolume.setAttribute('aria-valuetext',audioVolume.value+'%'+(audio.muted?' · 음소거':''));
  audioToggle.textContent=audio.muted||audio.volume===0?'🔇':'🔊';
  audioToggle.setAttribute('aria-label',audio.muted||audio.volume===0?'소리 꺼짐 · 소리 설정':'소리 켜짐 · 소리 설정');
  audioMute.textContent=audio.muted?'소리 켜기':'음소거';
  const silent=audio.muted||audio.volume===0;
  mobileAudioMute.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4 5 9H2v6h3l6 5Z"/>'+(silent?'<path d="m16 9 6 6m0-6-6 6"/>':'<path d="M15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>')+'</svg>';
  mobileAudioMute.setAttribute('aria-pressed',String(silent));mobileAudioMute.setAttribute('aria-label',silent?'소리 켜기':'소리 끄기');mobileAudioMute.title=silent?'소리 꺼짐 · 눌러 켜기':'소리 켜짐 · 눌러 끄기';
}
syncAudioControls();
audioToggle.addEventListener('click',()=>{audio.resume();audioPanel.hidden=!audioPanel.hidden;audioToggle.setAttribute('aria-expanded',String(!audioPanel.hidden));});
audioMute.addEventListener('click',()=>{audio.setMuted(!audio.muted);audio.resume();syncAudioControls();});
audioVolume.addEventListener('input',()=>{audio.setVolume(Number(audioVolume.value)/100);if(Number(audioVolume.value)>0)audio.setMuted(false);audio.resume();syncAudioControls();});
function unlockLobbyAudio(){if(!$('lobby').hidden)audio.playBgm('lobby');else audio.resume();}
document.addEventListener('pointerdown',unlockLobbyAudio,{once:true});
document.addEventListener('keydown',unlockLobbyAudio,{once:true});
const socket=window.io({autoConnect:false,reconnectionDelay:500,reconnectionDelayMax:2000});
let selfId=null,room=null,busy=false,toastTimer,mode='student',held=new Set(),touch={x:0,y:0},last={x:0,y:0},chatBusy=false,starRecordPlanetPrompt=null,forgottenNamesPrompt=false,forgottenNamesDeadline=0,forgottenNamesCastId=null,forgottenNamesExpiryTimer=null,forgottenNameDraftCastId=null,planetDialogId=null,placing=false,createPoint=null,useItem=null,selectedSlotId=null;
let reconnectAttempt=null,sessionResumePromise=null,finishReconnectAttempt=null;
const tapMove=createTapMove();let tapStart=null;
let mouseAim=null,aimMap=null,customPlanetDesign=null;
$('world').addEventListener('pointermove',e=>{if(e.pointerType==='mouse')mouseAim={clientX:e.clientX,clientY:e.clientY};});
$('world').addEventListener('pointerleave',()=>{mouseAim=null;});
$('world').addEventListener('pointerdown',e=>{
  if(e.pointerType!=='mouse'){mouseAim=null;return;}
  mouseAim={clientX:e.clientX,clientY:e.clientY};
  if(!selfId||!socket.connected||placing||document.querySelector('dialog:modal')||e.ctrlKey||e.altKey||e.metaKey||![0,2].includes(e.button))return;
  const editing=document.activeElement?.isContentEditable||['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName);
  $('world').focus({preventScroll:true});
  if(editing)return;
  // 광장의 행성 클릭·배치 조작은 기존 상호작용이 우선입니다.
  if(e.button===0&&world.currentMapId()===DEPARTMENT_ID&&world.planetAt(world.canvasPoint(e)))return;
  e.preventDefault();combatControls.act(e.button===0?'attack':'skill');
});
$('world').addEventListener('contextmenu',e=>{if(selfId)e.preventDefault();});
window.addEventListener('blur',()=>{mouseAim=null;});
const explanationMode=createExplanationMode();
const classroomHelp=createClassroomHelp({getRoom:()=>room,getSelfId:()=>selfId,stop});
const helpButton=document.createElement('button');helpButton.id='dock-help';helpButton.type='button';helpButton.className='dock-button';helpButton.setAttribute('aria-label','도우미');helpButton.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5c4-2 6-2 9 0 3-2 5-2 9 0v15c-4-2-6-2-9 0-3-2-5-2-9 0ZM12 5v15"/></svg><span>도우미</span>';$('dock-menu').before(helpButton);helpButton.onclick=()=>classroomHelp.open();
const reconnectOverlay=document.createElement('div');reconnectOverlay.id='reconnect-overlay';reconnectOverlay.hidden=true;reconnectOverlay.setAttribute('role','status');reconnectOverlay.setAttribute('aria-live','polite');
const reconnectPanel=document.createElement('div'),reconnectTitle=document.createElement('p'),reconnectStatus=document.createElement('small'),reconnectButton=document.createElement('button');
reconnectTitle.textContent='연결이 끊겼습니다. 재접속중입니다.';reconnectStatus.textContent='잠시 기다려 주세요. 연결되면 자동으로 돌아갑니다.';
reconnectButton.type='button';reconnectButton.className='secondary';reconnectButton.textContent='재접속하기';reconnectPanel.append(reconnectTitle,reconnectStatus,reconnectButton);reconnectOverlay.append(reconnectPanel);document.body.append(reconnectOverlay);
reconnectOverlay.setAttribute('popover','manual');
function showReconnect(show){reconnectOverlay.hidden=!show;document.body.classList.toggle('reconnecting',show);if(show)reconnectOverlay.showPopover?.();else if(reconnectOverlay.matches(':popover-open'))reconnectOverlay.hidePopover?.();}
async function resumeExistingSession(){
  if(!selfId||!sessionToken)return;
  if(sessionResumePromise)return sessionResumePromise;
  sessionResumePromise=(async()=>{
    const attemptId=socket.id;
    busy=true;controls();
    try{
      const result=await request('session:resume',{token:sessionToken});
      if(!socket.connected||socket.id!==attemptId)throw new Error('socket has been disconnected');
      enter(result);
      accounts.entered(result);
    }
    catch(error){
      const recovery=sessionRecoveryAction(error,{connected:socket.connected,id:socket.id,attemptId});
      if(recovery==='retry'){
        showReconnect(true);reconnectStatus.textContent='요청이 잠시 몰려 기존 교실 연결을 다시 확인하고 있어요.';
        const retryToken=sessionToken;
        setTimeout(()=>{if(selfId&&sessionToken===retryToken&&socket.connected&&socket.id===attemptId&&!reconnectOverlay.hidden)resumeExistingSession();},1100);
      }else if(recovery==='resume'){
        // The old acknowledgement may reject after a new connect event already
        // reused this in-flight promise. Resume that new socket after cleanup.
        setTimeout(()=>{if(selfId&&sessionToken&&socket.connected)resumeExistingSession();},0);
      }else if(recovery==='wait'){
        showReconnect(true);reconnectStatus.textContent='연결이 안정되면 기존 교실로 다시 돌아갑니다.';
        if(!socket.active)socket.connect();
      }else if(recovery==='reconnect'){
        showReconnect(true);reconnectStatus.textContent='서버 응답이 늦어 연결을 새로 열고 다시 확인합니다.';
        if(socket.connected){socket.disconnect();setTimeout(()=>{if(selfId&&sessionToken&&!socket.connected)socket.connect();},150);}
        else if(!socket.active)socket.connect();
      }else reset(error.message);
    }
    finally{busy=false;controls();finishReconnectAttempt?.();finishReconnectAttempt=null;sessionResumePromise=null;}
  })();
  return sessionResumePromise;
}
reconnectButton.onclick=()=>{
  if(reconnectAttempt)return reconnectAttempt;
  reconnectButton.disabled=true;reconnectButton.textContent='재접속 중…';reconnectStatus.textContent='기존 교실 연결을 다시 시도하고 있어요.';
  reconnectAttempt=Promise.resolve().then(async()=>{
    let timeoutId;
    try{
      if(!selfId||!sessionToken){reset('교실 연결이 끝났어요. 교실에 다시 입장해 주세요.');return;}
      if(socket.connected){await resumeExistingSession();return;}
      const resumed=new Promise(resolve=>{finishReconnectAttempt=resolve;});
      if(!socket.active)socket.connect();
      await Promise.race([resumed,new Promise(resolve=>{timeoutId=setTimeout(resolve,10000);})]);
    }catch(error){reconnectStatus.textContent=error.message||'연결을 다시 시도하고 있어요.';}
    finally{
      clearTimeout(timeoutId);finishReconnectAttempt=null;reconnectAttempt=null;
      reconnectButton.disabled=false;reconnectButton.textContent='재접속하기';
      if(!reconnectOverlay.hidden&&!socket.connected)reconnectStatus.textContent='자동 재접속을 계속 시도합니다. 버튼을 눌러 다시 연결할 수 있어요.';
    }
  });
  return reconnectAttempt;
};
const statuses=createStatusUI($('self-statuses'),$('self-status-empty'));
const statusDock=createStatusDockUI($('dock-statuses'),$('status-detail-dialog'),{
  title:$('status-detail-title'),description:$('status-detail-description'),
  expiry:$('status-detail-expiry'),count:$('status-detail-count'),close:$('status-detail-close')
});
const tutorial=createTutorialUI({request,stop,toast,getRoom:()=>room,getSelfId:()=>selfId,screenPoint:point=>world.screenPoint(point)});
const crewCollator=new Intl.Collator('ko-KR',{numeric:true,sensitivity:'base'});
function sortCrewList(){
  const byName=$('crew-sort').value==='name';
  const entries=[...$('players').children];
  entries.sort((a,b)=>byName?crewCollator.compare(a.dataset.name,b.dataset.name)||Number(a.dataset.connectedAt)-Number(b.dataset.connectedAt):
    Number(a.dataset.connectedAt)-Number(b.dataset.connectedAt)||crewCollator.compare(a.dataset.name,b.dataset.name));
  $('players').replaceChildren(...entries);
}
$('crew-sort').onchange=sortCrewList;
const tutorialButton=document.createElement('button');tutorialButton.id='tutorial-open';tutorialButton.className='secondary';tutorialButton.type='button';tutorialButton.textContent='첫 여행 안내 다시 보기';tutorialButton.hidden=true;
$('menu-dialog').insertBefore(tutorialButton,$('my-password'));
tutorialButton.onclick=()=>{$('menu-dialog').close();tutorial.open();};
const holdings=createHoldingUI({request,toast,onChanged:()=>renderBag(myInventory()),onDraw:async()=>{stop();$('draw-dialog').showModal();await loadRabbitDraw();}});
const vitals=createVitalsUI($('bottom-dock'));
const studentReminders=createStudentReminders({hud:$('vitals-hud'),request,stop,toast});
const teacherGhost=createTeacherGhostUI({hud:$('vitals-hud'),request,toast});
dockResizeObserver.observe($('vitals-hud'));
const combatControls=createCombatControls({getKey:controlSettings.code,getPlayer:()=>room?.players.find(p=>p.id===selfId),canAct:()=>socket.connected&&!placing&&!document.querySelector('dialog:modal'),getAim:()=>{const aim=mouseAim?world.aimAt(mouseAim):null;return aim?{x:aim.dx,y:aim.dy}:null;},toast,request:createSkillGatedRequest({getPlayer:()=>room?.players.find(p=>p.id===selfId),request}),onSound:(key,constellationId)=>audio.playSfx('constellation',{key,constellationId})});
const characterSkills=createCharacterSkillsUI({getKey:controlSettings.label});
const constellationAbility=createConstellationAbilityUI({request,getPlayer:()=>room?.players.find(p=>p.id===selfId),getRoom:()=>room,stop,toast});
const ariesSleepUI=createAriesSleepUI({request,getPlayer:()=>room?.players.find(p=>p.id===selfId),getRoom:()=>room,stop,toast});
const cancerDuelUI=createCancerDuelUI({request,getPlayer:()=>room?.players.find(p=>p.id===selfId),getRoom:()=>room,stop,toast});
const auxiliarySkills=createAuxiliarySkills({getPlayer:()=>room?.players.find(p=>p.id===selfId),canAct:()=>!!selfId&&!placing&&!document.querySelector('dialog:modal'),getKey:controlSettings.code,toast,castSkill:combatControls.castSkill,transform:combatControls.transform});
const planetById=id=>room?.planets.find(p=>p.id===id)||null;
const marketUI=createMarketUI({getRoom:()=>room,getSelfId:()=>selfId,request,stop,toast});
const social=createSocialUI({getRoom:()=>room,getSelfId:()=>selfId,request,stop,toast,renderMessage:addChatMessage,clearMessages:clearChat,onMissionCreate:mode=>missionUI.openCreate(mode),onMissionOpen:()=>missionUI.openMine()});
const partyUI=createPartyUI({getRoom:()=>room,getSelfId:()=>selfId,request,stop,toast});
$('avatar-card').append($('experience-panel'));
document.querySelector('.top-right').append($('connection'));
$('connection').setAttribute('role','status');

const universe=createUniverseUI({getRoom:()=>room,getSelfId:()=>selfId,stop,request,toast,onMapInfo:(mapId,opener)=>classroomHelp.openMapGuide(mapId,opener),onAreaView:level=>{world.setViewLevel(level);$('world').focus();}});
const joystick=createJoystick({onMove:value=>{if(!selfId||placing||document.querySelector('dialog:modal'))return;tapMove.cancel();touch=value;input();},onStop:()=>{touch={x:0,y:0};input();}});
const temple=createTempleUI({request,stop,toast,getRoom:()=>room,getSelfId:()=>selfId});
const teacherInventory=createTeacherInventoryUI({request,stop,toast,getPlayer:()=>room?.players.find(p=>p.id===selfId)});
const teacherCardCatalog=createTeacherCardCatalog({request,stop,toast,getPlayer:()=>room?.players.find(p=>p.id===selfId)});
const craftingUI=createCraftingUI({getPlayer:()=>room?.players.find(p=>p.id===selfId),request,stop,toast});
const lv4UI=createLv4ItemUI({request,getPlayer:()=>room?.players.find(p=>p.id===selfId),stop,toast});
const energyShopUI=createEnergyShopUI({getPlayer:()=>room?.players.find(p=>p.id===selfId),
  request:async(event,data)=>{const result=await request(event,data);if(event==='shop:energy:buy')audio.playSfx('shop-buy');return result;},stop,toast});
const starCardUI=createStarCardUI({getRoom:()=>room,getSelfId:()=>selfId,request,stop,toast});
const explorationUI=createExplorationUI({request,stop,toast});
const recipeBook=createRecipeBookUI({request,toast,getPlayer:()=>room?.players.find(p=>p.id===selfId)});
const inventoryPages=createInventoryPages({onChange:()=>{selectedSlotId=null;renderBag(myInventory());},onRecipes:()=>recipeBook.open()});
// 가방을 계속 열어 둔 상태에서도 월요일 갱신 표시가 오래 남지 않게 합니다.
setInterval(()=>{if(selfId&&$('inventory-dialog').open&&selectedSlotId)renderBag(myInventory());},30000);
const interiorDecor=createInteriorDecorUI({request,stop,toast,getRoom:()=>room,getPlayer:()=>room?.players.find(p=>p.id===selfId)});
const duelArcade=createDuelArcadeUI({request,stop,toast,getRoom:()=>room,getSelfId:()=>selfId,socket});
const hallOfFame=createHallOfFameUI({request,stop,toast});
const starArchive=createStarArchiveUI({request,stop,toast,getPlayer:()=>room?.players.find(p=>p.id===selfId)});
const artStudio=createArtStudioUI({request,stop,toast,getPlayer:()=>room?.players.find(p=>p.id===selfId)});
const cozyActivities=createCozyActivitiesUI({request,stop,toast,getPlayer:()=>room?.players.find(p=>p.id===selfId)});
const cultureLibrary=createCultureLibrary({request,stop,getSelf:()=>room?.players.find(p=>p.id===selfId),onWriteReading:book=>starArchive.writeReading(book)});
const historyLibrary=createHistoryLibrary({request,stop,getSelf:()=>room?.players.find(p=>p.id===selfId)});
const scienceLibrary=createScienceLibrary({request,stop});
const subscribe=(event,listener)=>{socket.on(event,listener);return()=>socket.off(event,listener);};
const arcade=createArcadeUI({stop,toast,request,onSound:(gameId,result,signalIndex)=>audio.playSfx('arcade',{gameId,result,signalIndex}),
  subscribeMemoryRanking:listener=>subscribe('memory:ranking',listener),
  subscribeTetrisRanking:listener=>subscribe('tetris:ranking',listener),
  sendDodgeInput:data=>socket.volatile.emit('dodge:input',data),
  subscribeDodgeState:listener=>subscribe('dodge:state',listener),
  subscribeDodgeRanking:listener=>subscribe('dodge:ranking',listener),
  subscribeSignalRanking:listener=>subscribe('signal:ranking',listener)});
const departmentWork=createDepartmentWorkUI({request,stop,toast});
const rulesUI=createPlanetRulesUI({request,stop,toast,isJoined:()=>!!selfId});
const evolutionUI=createEvolutionUI({request,stop,toast,isJoined:()=>!!selfId});
const growthUI=createGrowthUI({request,stop,toast,isJoined:()=>!!selfId});
const mailboxUI=createMailboxUI({request,stop,toast});
const warningUI=createWarningUI({request,stop,toast,getSelfId:()=>selfId});
const assignmentUI=createAssignmentUI({request,stop,toast});
const missionUI=createMissionUI({request,stop,toast,getRoom:()=>room,getSelfId:()=>selfId,onTutorial:()=>tutorial.open(),onCreateMenu:()=>social.openMissionCreate()});
const mobileStatusRail=document.createElement('aside');mobileStatusRail.id='mobile-status-rail';mobileStatusRail.setAttribute('aria-label','알림과 현재 효과');document.body.append(mobileStatusRail);
const statusHomes=['new-mission-notice','student-reminders','dock-statuses'].map(id=>{const node=$(id),slot=document.createComment(id+' original position');node.before(slot);return {node,slot};});
const portraitUI=matchMedia('(max-width:520px) and (orientation:portrait),(max-width:960px) and (pointer:coarse) and (orientation:portrait)');
function syncMobileStatusRail(){closeMobileFunctions();for(const {node,slot}of statusHomes){if(portraitUI.matches)mobileStatusRail.append(node);else slot.after(node);}}
portraitUI.addEventListener('change',syncMobileStatusRail);syncMobileStatusRail();

socket.on('department:changed',event=>departmentWork.changed(event));
const departmentButton=document.createElement('button');departmentButton.id='planet-work';departmentButton.className='small primary';departmentButton.textContent='부서실적 · 분배하기 · 분배결과';
$('planet-rename').after(departmentButton);
departmentButton.onclick=()=>{const id=planetDialogId;$('planet-dialog').close();departmentWork.open(id);};
$('planet-colors').append(...PLANET_COLORS.map((color,i)=>{
  const label=document.createElement('label');label.className='swatch';
  const input=document.createElement('input');input.type='radio';input.name='planet-color';input.value=color;if(i===0)input.checked=true;
  const span=document.createElement('span');span.style.background=color;
  label.append(input,span);return label;
}));
function onPlanetTypeChange(t){
  customPlanetDesign=null;customDesignButton.classList.remove('selected');customDesignButton.textContent='직접 디자인 만들기';customDesignPreview.hidden=true;
  $('planet-name').value=t.name;$('planet-desc').value=t.description;
  const colorInput=[...$('planet-colors').querySelectorAll('input')].find(i=>i.value===t.color);
  if(colorInput)colorInput.checked=true;
  for(const label of $('planet-types').querySelectorAll('label.type'))label.classList.toggle('selected',label.querySelector('input').checked);
}
$('planet-types').append(...PLANET_TEMPLATES.map(t=>{
  const label=document.createElement('label');label.className='type';
  const input=document.createElement('input');input.type='radio';input.name='planet-type';input.value=t.id;
  input.addEventListener('change',()=>onPlanetTypeChange(t));
  const icon=document.createElement('span');icon.className='type-icon';icon.textContent=t.icon;icon.style.background=t.color;
  const name=document.createElement('span');name.className='type-name';name.textContent=t.name;
  label.append(input,icon,name);return label;
}));
const customDesignButton=document.createElement('button');customDesignButton.type='button';customDesignButton.id='planet-custom-design';customDesignButton.className='planet-custom-create secondary';customDesignButton.textContent='직접 디자인 만들기';
const customDesignPreview=document.createElement('canvas');customDesignPreview.id='planet-custom-preview';customDesignPreview.width=96;customDesignPreview.height=96;customDesignPreview.hidden=true;customDesignPreview.setAttribute('aria-label','직접 그린 행성 미리보기');
$('planet-types').append(customDesignButton,customDesignPreview);
customDesignButton.onclick=()=>openPlanetDesigner({design:customPlanetDesign,onSave:design=>{customPlanetDesign=design;for(const label of $('planet-types').querySelectorAll('label.type')){label.querySelector('input').checked=false;label.classList.remove('selected');}customDesignButton.classList.add('selected');customDesignButton.textContent='직접 디자인 수정하기';customDesignPreview.hidden=false;const ctx=customDesignPreview.getContext('2d');ctx.clearRect(0,0,96,96);drawPlanetDesign(ctx,design,0,0,96,96);}});
let sessionToken=null;
let teacherResumeToken=null;
// 공용 교실 기기에서는 새로 연 화면마다 입장 유형을 먼저 선택합니다.
try{teacherResumeToken=sessionStorage.getItem('space-teacher-session');sessionStorage.removeItem('space-session');}catch{}
const saveToken=(token,role)=>{
  sessionToken=token;
  teacherResumeToken=token&&role==='teacher'?token:null;
  try{teacherResumeToken?sessionStorage.setItem('space-teacher-session',teacherResumeToken):sessionStorage.removeItem('space-teacher-session');}catch{}
};
const accounts=createAccountsUI({getRoom:()=>room,getSelfId:()=>selfId,request,toast,saveToken});
// 예전 버전에서 브라우저에 남겨 둔 공용 키를 지웁니다. 접속 코드는 브라우저에 저장하지 않습니다.
try{sessionStorage.removeItem('space-teacher-key');}catch{}
function toast(message){$('toast').textContent=message;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,4500);}
function showLobbyChoice(focusChoice=true){
  $('lobby').dataset.step='choose';$('lobby-choice').hidden=false;$('lobby-details').hidden=true;
  $('lobby').append($('form-message'));
  if(focusChoice)$('student-tab').focus();
}
function setMode(value){
  mode=value;$('lobby').dataset.step='details';$('lobby-choice').hidden=true;$('lobby-details').hidden=false;
  $('lobby-details').insertBefore($('connection'),$('lobby-details').querySelector('.lobby-hours'));
  $('lobby-details').insertBefore($('form-message'),$('lobby-details').querySelector('.lobby-hours'));
  $('lobby-role-title').textContent=value==='student'?'학생 입장하기':'선생님 입장하기';
  $('student-form').hidden=value!=='student';$('teacher-form').hidden=value!=='teacher';
  $('teacher-resume').hidden=value!=='teacher'||!teacherResumeToken;
  if(value==='teacher')chooseClassMode('open');
  $('form-message').textContent='';
  controls();
  $(value==='student'?'join-code':'teacher-key').focus();
}
$('student-tab').onclick=()=>setMode('student');$('teacher-tab').onclick=()=>setMode('teacher');
$('lobby-back').onclick=()=>{$('form-message').textContent='';showLobbyChoice();};
const ownerDialog=$('owner-dialog'),ownerFrame=$('owner-frame');
$('owner-entry').onclick=()=>{
  ownerDialog.showModal();
  ownerFrame.src='/admin.html?embedded=1';
};
$('owner-dialog-close').onclick=()=>ownerDialog.close();
ownerDialog.addEventListener('close',()=>{ownerFrame.src='about:blank';ownerDialog.classList.remove('authenticated');});
window.addEventListener('message',event=>{
  if(event.origin!==location.origin||event.source!==ownerFrame.contentWindow)return;
  if(event.data==='admin:entered')ownerDialog.classList.add('authenticated');
  if(event.data==='admin:logged-out')ownerDialog.classList.remove('authenticated');
});
let classMode='';
function chooseClassMode(value){
  classMode=value;
  const open=value==='open',create=value==='new';
  $('open-class-fields').hidden=!open;$('new-class-fields').disabled=!create;$('new-class-fields').hidden=!create;
  $('open-code').required=open;$('form-message').textContent='';
  for(const [id,selected] of [['choose-open-class',open],['choose-new-class',create]]){
    $(id).classList.toggle('selected',selected);$(id).setAttribute('aria-pressed',String(selected));
  }
  const submitButton=$('teacher-form').querySelector('.submit');
  submitButton.hidden=!value;submitButton.textContent=open?'교실 입장하기':'설정한 교실 생성하기';
}
$('choose-open-class').onclick=()=>chooseClassMode('open');
$('choose-new-class').onclick=()=>chooseClassMode('new');
$('teacher-key').addEventListener('input',()=>{
  const key=$('teacher-key').value.trim();
  const assignedCode=key.startsWith('T-')||/^(?=.*[a-z])(?=.*[A-Z])(?=.*[2-9])(?=.*[!@])[A-Za-z2-9!@]{8}$/.test(key);
  $('choose-new-class').disabled=assignedCode;
  if(assignedCode&&classMode==='new')chooseClassMode('open');
});
const studentAccountDraft=[];
function renderStudentAccountRows(){
  const count=Number($('student-count').value);
  if(!Number.isInteger(count)||count<1||count>RULES.maxStudents)return;
  for(const [index,row] of [...$('student-account-rows').children].entries()){
    studentAccountDraft[index]={name:row.querySelector('.student-account-name').value,
      pin:row.querySelector('.student-account-pin').value};
  }
  const rows=[];
  for(let index=0;index<count;index++){
    const row=document.createElement('div');row.className='student-account-row';
    const nameLabel=document.createElement('label');nameLabel.textContent=(index+1)+'번 학생 이름';
    const name=document.createElement('input');name.className='student-account-name';name.maxLength=12;name.required=true;
    name.autocomplete='off';name.value=studentAccountDraft[index]?.name||'';name.setAttribute('aria-label',(index+1)+'번 학생 이름');
    const pinLabel=document.createElement('label');pinLabel.textContent='비밀번호';
    const pin=document.createElement('input');pin.className='student-account-pin';pin.type='password';
    pin.minLength=STUDENT_PASSWORD_MIN;pin.maxLength=STUDENT_PASSWORD_MAX;pin.required=true;pin.autocomplete='new-password';
    pin.value=studentAccountDraft[index]?.pin||'';pin.setAttribute('aria-label',(index+1)+'번 학생 비밀번호');
    nameLabel.append(name);pinLabel.append(pin);row.append(nameLabel,pinLabel);rows.push(row);
  }
  $('student-account-rows').replaceChildren(...rows);
}
function clearStudentAccountPins(){
  for(const account of studentAccountDraft)if(account)account.pin='';
  for(const pin of $('student-account-rows').querySelectorAll('.student-account-pin'))pin.value='';
}
$('student-count').addEventListener('input',renderStudentAccountRows);
$('student-count').addEventListener('change',()=>{
  const normalized=String(Math.min(RULES.maxStudents,Math.max(1,Number($('student-count').value)||1)));
  if($('student-count').value!==normalized){$('student-count').value=normalized;renderStudentAccountRows();}
});
renderStudentAccountRows();
$('student-count').max=String(RULES.maxStudents);
$('allowed-names').value=Array.from({length:RULES.maxStudents},(_,i)=>String(i+1)).join(', ');
const fragment=new URLSearchParams(location.hash.slice(1));
if(fragment.has('teacher')){
  const key=fragment.get('teacher');$('teacher-key').value=key;setMode('teacher');history.replaceState(null,'',location.pathname);
}
function controls(){for(const b of document.querySelectorAll('.submit, #teacher-resume'))b.disabled=busy||!socket.connected;}
async function request(event,data){
  if(!socket.connected)throw new Error('연결을 기다리고 있어요. 잠시 후 다시 시도해주세요.');
  const reply=await socket.timeout(6000).emitWithAck(event,data);
  if(!reply.ok)throw Object.assign(new Error(reply.error),{retryable:reply.retryable===true});
  return reply;
}
let serenaWorldState=null;
const darkStarUI=createDarkStarUI({request,onClose:()=>$('world').focus({preventScroll:true})});
const truthCreatorUI=createTruthCreatorUI({request,onClose:()=>$('world').focus({preventScroll:true})});
const truthCreatorBlueUI=createTruthCreatorBlueUI({request,getKey:controlSettings.code,getKeyLabel:controlSettings.label,toast,onClose:()=>$('world').focus({preventScroll:true})});
const forgottenUI=createStatueSummonUI({request,id:'forgotten-constellation',messageText:'별자리의 기원을 소환할까요?',onClose:()=>$('world').focus({preventScroll:true})});
const starRecordUI=createStatueSummonUI({request,id:'star-record',messageText:'별 기록의 근원을 소환할까요?',onClose:()=>$('world').focus({preventScroll:true})});
const starRecordMathUI=createStarRecordMathUI({request,onClose:()=>$('world').focus({preventScroll:true})});
const serenaUI=createSerenaUI({request,onClose:()=>$('world').focus({preventScroll:true})});
const bossDialogueUI=createBossDialogueUI({getMapId:()=>room?.players.find(p=>p.id===selfId)?.mapId,onOpen:()=>stop(),onClose:()=>$('world').focus({preventScroll:true})});
function updateBgm(mapId,serenaOverride){
  lifeStarUI.updateMap(mapId);
  const serena=serenaOverride||serenaWorldState||room?.serena;
  const statueMap=mapId==='star-origin-4';
  const state=serena?.state||serenaWorldState?.state;
  audio.playBgm(statueMap&&state==='active'?'serena-battle':statueMap?'serena-dormant':mapId);
}
function updateRoom(value){
  const energy=value.players.find(p=>p.id===selfId)?.effects?.find(e=>e.statusId==='infinite-energy');
  if(energy&&Number.isFinite(energy.remainingMs))energy.until=Date.now()+energy.remainingMs;
  room=value;world.setRoom(room,selfId);starCardUI.update();
  truthCreatorBlueUI.sync(room.monsters,room.players.find(p=>p.id===selfId));
  classroomHelp.update();teacherUpdates.update(room,selfId);
  const currentAimMap=room.players.find(p=>p.id===selfId)?.mapId;if(aimMap!==currentAimMap){mouseAim=null;aimMap=currentAimMap;}
  bossDialogueUI.update();
  if(room.serena)serenaWorldState=room.serena;
  if(room.darkStar)darkStarUI.update(room.darkStar);
  if(room.truthCreator)truthCreatorUI.update(room.truthCreator);
  if(room.forgottenConstellation)forgottenUI.update(room.forgottenConstellation);
  if(room.starRecord)starRecordUI.update(room.starRecord);
  world.setObjectUpdates(objectUpdates.update(room,selfId));
  universe.update();
  $('room-title').textContent=room.title;$('room-code').textContent=room.code;
  const countLabel=room.players.filter(p=>p.connected).length+' / '+room.maxPlayers;
  $('player-count').textContent=countLabel;$('crew-count').textContent=countLabel;
  $('crew-empty').hidden=room.players.some(p=>p.connected);
  const me=room.players.find(p=>p.id===selfId);
  huntingTime.update(me?.huntingTime);
  const isTeacher=me?.role==='teacher';
  $('open-missions').textContent=isTeacher?'미션 만들기':'미션 확인하기';
  tutorialButton.hidden=me?.role!=='student';
  const myMapId=me?.mapId||PLAZA_ID,inPlanet=Boolean(planetIdOfMap(myMapId)),inStreet=myMapId===STREET_ID;
  if(me)updateBgm(myMapId,room.serena);
  $('players').replaceChildren(...room.players.filter(p=>p.connected).map(p=>{
    const li=document.createElement('li');li.classList.toggle('mine',p.id===selfId);li.dataset.name=p.nickname;li.dataset.connectedAt=String(p.connectedAt||0);
    const name=document.createElement('span');name.textContent=p.nickname+(p.id===selfId?' · 나':'');
    if(p.departmentId){
      const dp=planetById(p.departmentId),icon=templateOf(dp?.templateId)?.icon;
      const dept=document.createElement('span');dept.className='dept';dept.textContent=(icon?icon+' ':'')+(dp?.name||'').slice(0,2);
      name.append(dept);
    }
    const insideId=planetIdOfMap(p.mapId),inside=insideId?planetById(insideId):null;
    const state=document.createElement('span');state.textContent=p.away?'수업 밖':!p.connected?'다시 연결 중':inside?inside.name+' 안':p.role==='teacher'?'선생님':p.muted?'채팅 멈춤':p.avatar.level>=PROGRESSION.transcendentLevel?PROGRESSION.transcendentName:'LV '+p.avatar.level;
    li.append(name);
    if(p.id!==selfId){const select=document.createElement('button');select.type='button';select.className='small secondary friend-select';select.dataset.playerId=p.id;select.textContent='대화 · 부르기 · 파티';select.setAttribute('aria-label',p.nickname+' 친구 선택');select.onclick=()=>{social.friend(p.id);partyUI.friend(p.id);};li.append(select);}
    // 별 파편 잔액은 본인과 선생님에게만 보여 줍니다(친구끼리 비교·놀림 방지).
    if(p.role!=='teacher'&&(isTeacher||p.id===selfId)){const shards=document.createElement('span');shards.className='shards-badge';shards.textContent='★ '+formatShards(p);li.append(shards);}
    const effects=document.createElement('span');effects.className='effects';effects.textContent=(p.effects||[]).map(e=>e.icon).join(' ');
    li.append(effects);
    li.append(state);
    if(isTeacher&&p.role!=='teacher'){
      const mute=document.createElement('button');mute.type='button';mute.className='small secondary mute';mute.dataset.playerId=p.id;
      mute.textContent=p.muted?'허용':'금지';mute.setAttribute('aria-label',(p.muted?'채팅 허용: ':'채팅 금지: ')+p.nickname);
      mute.onclick=async()=>{try{await request('chat:mute',{playerId:p.id,muted:!p.muted});}catch(e){toast(e.message);}};
      li.append(mute);
    }
    return li;
  }));sortCrewList();
  $('self-name').textContent=isTeacher?'선생님':me?.nickname||'나의 소행성';
  $('self-attack-power').textContent='공격력 · '+(me?.combat?.attackPower??(me?.avatar.level===1?'LV2부터 사용':'설정 예정'));
  $('self-defense-power').textContent='방어력 · '+(me?.combat?.defensePower??0);
  $('self-description').textContent=me?.role==='teacher'?'친구들에게 교실 코드를 알려주세요. 학생들은 허용한 번호나 닉네임으로 들어올 수 있어요.':'';
  if(me?.avatar.blackStar)$('self-description').textContent='현재 검은별 상태입니다. 선생님이 해제하면 블랙홀 밖으로 나갈 수 있어요.';
  $('self-description').hidden=!$('self-description').textContent;
  const myPlanet=me?.departmentId?planetById(me.departmentId):null,myPlanetIcon=templateOf(myPlanet?.templateId)?.icon;
  $('self-department').textContent=isTeacher?'선생님은 모든 행성에 들어갈 수 있어요.':myPlanet?'소속: '+(myPlanetIcon?myPlanetIcon+' ':'')+(myPlanet.name||''):'아직 소속 행성이 없어요.';
  renderWallet($('bag-currency'),me,{shardsId:'self-shards',energyId:'self-energy'});
  $('bag-currency').hidden=false;
  $('draw-resume').hidden=!me?.rabbitDrawPending;
  const myLv=myLevel();
  const previewLv=isTeacher&&me?.avatar?.teacherPreview?me.avatar.level:null;
  const cardLv=previewLv??myLv;
  vitals.update(me?.vitals);
  studentReminders.update(me,value.studentReminders);
  teacherGhost.update(me);
  // 초기 HTML의 소행성 표기를 진화·별자리 변경·재접속 때 함께 갱신합니다.
  $('self-form-name').textContent=isTeacher&&!previewLv?'별의수호자':cardLv>=2?(constellationOf(me?.avatar?.constellationId,cardLv)?.name||'별자리'):'소행성';
  const transcendent=cardLv>=PROGRESSION.transcendentLevel;
  $('self-level').textContent=isTeacher&&!previewLv?'LV6':transcendent?(isTeacher?'LV5 ':'')+PROGRESSION.transcendentName:'LV '+cardLv+' '+'★'.repeat(cardLv);
  const constellationType=cardLv>=2?constellationOf(me?.avatar?.constellationId,cardLv)?.type:null;
  $('self-constellation-type').hidden=!constellationType;
  $('self-constellation-type').textContent=constellationType||'';
  const abilityConstellation=myLv>=2&&me?.role==='student'?constellationOf(me.avatar.constellationId,appearanceLevelOf(me)):null;
  const required=PROGRESSION.nextLevelXp[cardLv-1]??1,xp=me?.avatar.xp||0;
  $('self-xp').textContent=isTeacher?'교사 전용':transcendent?'최고 단계':xp+' / '+required;
  $('experience-bar').max=transcendent?1:required;$('experience-bar').value=transcendent?1:xp;
  $('experience-next').textContent=isTeacher?'모든 맵을 관리할 수 있어요.':transcendent?'LV5 변신을 해금했어요. 평소에는 LV4 모습이에요.':(myLv+1===PROGRESSION.transcendentLevel?'LV5 초월체':'LV '+(myLv+1))+'까지 '+Math.max(0,required-xp)+' 남았어요.';
  $('card-foot').textContent=room.title+' · '+room.code;
  $('avatar-card').style.setProperty('--card-accent',isTeacher?'#d2a454':(myPlanet?.color||'#b9a8f0'));
  $('avatar-card').classList.toggle('teacher-card',isTeacher);
  $('avatar-card').classList.toggle('celestial-card',!!abilityConstellation?.celestial);
  $('avatar-card').style.setProperty('--celestial-color',abilityConstellation?.color||'#b9a8f0');
  $('avatar-portrait').setAttribute('aria-label',isTeacher&&!previewLv?'별의수호자 아바타 그림':cardLv>=2?(constellationOf(me?.avatar?.constellationId,cardLv)?.name||'별자리')+' 아바타 그림':'내 소행성 그림');
  if(me)renderPortrait($('avatar-portrait'),{...me,deptIcon:myPlanetIcon},me.effects);
  renderEquipmentSlots(me);
  $('hint').textContent=isTeacher
    ?(inStreet?'별상점 가까이에서 조사하기 · 왼쪽 문으로 우주 광장':inPlanet?'위 "우리 행성 정보"에서 규칙 편집 · "광장으로 나가기"로 복귀':'지도의 행성을 클릭해 관리 · "선생님 도구"에서 자원 지급')
    :(inStreet?'별상점 가까이에서 조사하기 · 왼쪽 문으로 우주 광장':inPlanet?'위쪽 게시판에서 규칙 확인 · 아래 문 근처에서 조사하기로 광장':'행성 가까이에서 조사하기 · 오른쪽 문으로 오색별빛 쉼터 · 별 파편은 선생님이 나눠 줘요');
  renderBag(me?.inventory);
  renderMyTasks(me?.tasks||[]);

  missionUI.update();
  $('dock-tasks').hidden=isTeacher;
  renderSelfEffects(me);
  const myProposal=(room.proposals||[]).find(p=>p.playerId===selfId);
  $('self-proposal').hidden=!myProposal;
  if(myProposal)$('self-proposal').textContent='"'+myProposal.name+'" 행성 신청 중 · 선생님 승인을 기다려요';
  $('leave').textContent=me?.role==='teacher'?(room.unattended?'선생님 나가기':room.persistent===true?'수업 마치기':'교실 종료하기'):'교실 나가기';
  $('planet-exit').hidden=!inPlanet;$('planet-new').hidden=myMapId!==DEPARTMENT_ID;$('planet-info').hidden=!inPlanet;
  // 자리 고르는 중에 문으로 다른 맵에 가면 '행성 만들기' 버튼이 사라져 취소할 방법이 보이지 않습니다.
  // 행성 자리는 광장 좌표이므로(서버도 광장에서만 허용) 광장을 벗어나면 자리 고르기를 끝냅니다.
  if(placing&&myMapId!==DEPARTMENT_ID)stopPlacement();
  if(movingPlanetId&&(myMapId!==DEPARTMENT_ID||me?.role!=='student'||me?.departmentId!==movingPlanetId||!planetById(movingPlanetId)||me?.avatar?.blackStar||me?.away)){
    $('planet-move-dialog').close();stopPlacement();
  }
  $('teacher-tools').hidden=!isTeacher;
  teacherInventory.update();
  teacherCardCatalog.update();
  $('copy-student-link').hidden=!isTeacher;
  $('copy-student-qr').hidden=!isTeacher;
  $('pin-panel').hidden=!isTeacher||room.persistent!==true||room.managedAccounts;
  if(!placing)$('map-caption').textContent=mapCaption(myMapId);
  if(!room.players.some(p=>p.role==='teacher'&&p.connected))$('connection').textContent=room.unattended?'우주와 연결되었어요 · 선생님 자리 비움':'선생님 연결 대기 · 잠시 이동을 멈춰요';
  else if(socket.connected)$('connection').textContent='우주와 연결되었어요';
  updateChatUI(me,isTeacher);
  social.update();partyUI.update();craftingUI.update();energyShopUI.update();
  accounts.update();
  updateProposalsPanel(isTeacher);
  updateShardsTargetOptions();
  updatePinTargetOptions();
  marketUI.update();auxiliarySkills.update();controlSettings.refresh();characterSkills.update(me);constellationAbility.update();ariesSleepUI.update();cancerDuelUI.update();cetusUI.update();
  updateTeacherPanels(isTeacher);
  updateTeacherBadge(isTeacher);
  if(isTeacher&&$('teacher-dialog').open){renderTeacherPiscesPairs();renderTeacherSwanCampaigns();renderTeacherCrownPriorities();}
  if($('planet-dialog').open&&planetDialogId)renderPlanetDialog(planetDialogId);
  // 다른 친구의 입퇴장·구매마다 스냅샷이 오므로, 내 잔액·가방이 실제로 바뀐 경우에만 상점 목록을 다시 그립니다(입력 중인 수량 보호).
  if($('shop-dialog').open){const sig=shopSignature();if(sig!==shopSig){shopSig=sig;updateShopShards();renderShopBuyList();renderShopSellList();}}
}
let shopSig='';
function shopSignature(){const me=room?.players.find(p=>p.id===selfId);return myShards()+'|'+(me?.cosmicEnergy??0)+'|'+me?.role+'|'+myLevel()+'|'+JSON.stringify(myInventory())+'|'+JSON.stringify(room?.shopDiscounts||{});}
function mapCaption(myMapId){
  if(myMapId===PLAZA_ID)return '✦ 같은 교실의 친구들과 함께하는 공간';
  if(myMapId==='assignment-archive')return '✦ 과제별서고 · 과제와 별 미션을 확인해요';
  if(myMapId==='star-market')return '✦ 별 시장 · 친구와 아이템과 재화를 거래해요';
  if(myMapId===DEPARTMENT_ID)return '✦ 부서행성 광장 · 행성을 만들고 소속 부서에 들어가요';
  if(myMapId===BLACK_HOLE_ID)return '✦ 블랙홀 내부 · 검은별은 선생님이 해제할 때까지 밖으로 나갈 수 없어요';
  if(myMapId===WHALE_STOMACH_ID)return '🐋 고래자리의 배 속 · 함께 있는 친구와 대화하거나 언제든 탈출할 수 있어요';
  if(myMapId===STREET_ID)return '✦ 오색별빛 쉼터 · 상점과 꾸미기, 북쪽 제작소·남쪽 놀이터 입구가 있어요';
  if(myMapId==='star-station')return '✦ 별 제작소 · 여섯 제작소에서 배우고 사냥 시간을 충전해요';
  if(myMapId==='star-playground')return '✦ 별 놀이터 · 놀이기구와 경쟁 게임을 즐겨요';
  if(myMapId===VALLEY_ID)return '✦ 은하수계곡 · 위쪽 문으로 별의 기원';
  if(myMapId===GARDEN_ID)return '✦ 낙원의 갈림길 · 위로 태양, 아래로 달, 오른쪽으로 별의 기원';
  if(['sun-paradise','moon-paradise','star-paradise'].includes(STATIC_MAPS[myMapId]?.theme))return '✦ '+STATIC_MAPS[myMapId].name+' · 길 끝의 문에서 F로 이동해요';
  if(STATIC_MAPS[myMapId]?.theme==='star-origin')return '✧ '+STATIC_MAPS[myMapId].name+' · 작은 별들이 반짝이는 우주';
  return '✦ '+(planetById(planetIdOfMap(myMapId))?.name||'행성')+' 안 · 소속 친구들만의 공간';
}
function myLevel(){const me=room?.players.find(p=>p.id===selfId);return me?.role==='teacher'?ITEM_USE.teacherLevel:me?.avatar?.level||1;}
function renderMyTasks(tasks){
  const list=$('my-tasks');list.replaceChildren();$('my-tasks-empty').hidden=tasks.length>0;
  for(const task of tasks){
    const li=document.createElement('li'),text=document.createElement('span');text.textContent=task.text;
    const status=document.createElement('strong');status.textContent=task.status==='submitted'?'제출 · 확인 대기':'작성중';
    li.append(text,status);list.append(li);
  }
}
$('tasks-close').onclick=()=>$('tasks-dialog').close();
$('tasks-dialog').addEventListener('close',()=>$('world').focus());
// 레트로 인벤토리 격자: BAG.columns×BAG.rows칸(한 종류당 한 칸). 채워진 칸만 li.slot(검증 스크립트가 세는 '가진 물건 수'), 빈 칸은 div.slot.empty입니다.
function itemVisual(item){
  if(!item.art){const icon=document.createElement('span');icon.className='icon';icon.textContent=item.icon;return icon;}
  const image=document.createElement('img');image.className='item-art';image.src=item.art;image.alt='';image.loading='lazy';return image;
}
function itemUseText(item){
  if(item.mode==='journey-practice')return item.description;
  if(item.mode==='equipment')return '장착하면 '+equipmentStatText(item);
  if(item.mode==='material')return '별빛 조합기에 넣는 재료예요.';
  if(item.passiveOnly)return item.description;
  if(item.mode==='manual')return '게임에서는 사용 사실을 기록해요. 선생님이 현실 교실에서 처리합니다.';
  if(item.mode==='meteor')return '선택한 부서가 나에게 준 활성 경고를 즉시 해제해요.';
  if(item.mode==='uv')return '지정한 친구가 오늘 자정까지 자외선 상태가 돼요.';
  if(item.mode==='moon')return '자외선을 해제하고 오늘 자정까지 타인이 사용하는 효과의 대상이 되지 않아요. 나에게 쓰는 아이템은 사용할 수 있어요.';
  if(item.mode==='draw')return '카드 더미를 누르면 무작위로 한 장을 뽑아요. 아이템·별 파편·경험치 또는 우주 먼지가 나와요.';
  if(item.mode==='exploration-ticket')return '탐사 기회 1번을 열어요. 광장의 우주 탐사 장치에서 사용할 수 있어요.';
  if(item.usable===false)return '이 아이템의 사용 효과는 준비 중이에요.';
  if(item.mode==='lv2'||item.mode==='lv3'||item.mode==='lv4'||item.mode==='star-card'||item.mode==='recipe')return item.description;
  return item.effect.label+' · '+Math.max(1,Math.round(item.effect.durationMs/60000))+'분 동안';
}
// 가방과 상점이 같은 설명을 사용하고, 동일한 본문을 두 번 붙이지 않습니다.
function openItemInfo(item,hints=[]){
  $('item-info-title').textContent=item.icon+' '+item.name;
  $('item-info-level').textContent='Lv '+item.level+' 아이템';
  const description=[...new Set([item.description,itemUseText(item),item.special].filter(Boolean).map(text=>text.trim()))].join('\n\n');
  renderEffectText($('item-info-text'),description+(hints.length?'\n\n'+hints.map(hint=>'조합 힌트 : '+hint).join('\n'):''));
  $('item-info-dialog').showModal();
  if(item.mode==='journey-practice')tutorial.observe('item-info');
}
function renderBag(inventory){
  const allRows=(inventory||[]).map(entry=>({entry,item:itemOf(entry.id)})).filter(row=>row.item);
  const rows=inventoryPages.slice(allRows);
  const me=room?.players.find(p=>p.id===selfId);
  const practice=(me?.practiceItems||[]).map(entry=>({entry,item:itemOf(entry.id)})).filter(row=>row.item);
  let practiceBox=$('journey-practice-items');
  if(!practiceBox){practiceBox=document.createElement('section');practiceBox.id='journey-practice-items';$('bag-list').after(practiceBox);}
  practiceBox.hidden=!practice.length;practiceBox.replaceChildren();
  if(practice.length){
    const label=document.createElement('p');label.textContent='미션 연습칸 · 가방의 자리를 차지하지 않아요';practiceBox.append(label);
    for(const {item} of practice){const slot=document.createElement('div');slot.className='journey-practice-slot';slot.dataset.itemId=item.id;
      const button=document.createElement('button');button.type='button';button.className='secondary';button.append(itemVisual(item),document.createTextNode(item.name));button.onclick=()=>{selectedSlotId=item.id;renderBag(inventory);};slot.append(button);practiceBox.append(slot);}
  }
  const total=BAG.columns*BAG.rows;
  $('bag-empty').hidden=allRows.length>0;
  if(selectedSlotId&&![...rows,...practice].some(r=>r.item.id===selectedSlotId))selectedSlotId=null;
  const cells=[];
  for(let i=0;i<total;i++){
    const row=rows[i];
    if(!row){
      const empty=document.createElement('div');empty.className='slot empty';empty.setAttribute('role','gridcell');
      cells.push(empty);continue;
    }
    const {entry,item}=row;
    const li=document.createElement('li');li.className='slot'+(selectedSlotId===item.id?' selected':'');li.dataset.itemId=item.id;li.setAttribute('role','gridcell');
    const btn=document.createElement('button');btn.type='button';btn.className='slot-btn';btn.setAttribute('aria-label',item.name+' × '+entry.quantity);
    const icon=itemVisual(item);
    const count=document.createElement('span');count.className='count';count.textContent='×'+entry.quantity;
    btn.append(icon,count);
    if(item.id==='supercluster-card'){
      const energy=document.createElement('span');energy.className='slot-energy';energy.textContent=String(room?.players.find(p=>p.id===selfId)?.superclusterEnergy||0);
      energy.setAttribute('aria-label','은하수의 기운 '+energy.textContent);btn.append(energy);
    }
    if(item.level>myLevel()){const lock=document.createElement('span');lock.className='lock';lock.textContent='LV'+item.level;btn.append(lock);}
    btn.onclick=()=>{selectedSlotId=(selectedSlotId===item.id)?null:item.id;renderBag(inventory);};
    li.append(btn);
    cells.push(li);
  }
  $('bag-list').replaceChildren(...cells);
  renderBagDetail([...rows,...practice]);
}
function renderBagDetail(rows){
  const row=rows.find(r=>r.item.id===selectedSlotId);
  if(!row){$('bag-detail').textContent='칸을 눌러 물건을 살펴봐요.';delete $('bag-detail').dataset.itemId;return;}
  const {item,entry}=row,canUse=item.level<=myLevel();
  $('bag-detail').dataset.itemId=item.id;
  const wrap=document.createElement('div');wrap.className='bag-detail-inner';
  const icon=itemVisual(item);
  const picture=document.createElement('div');picture.className='bag-item-icon';
  const level=document.createElement('span');level.className='bag-item-level';level.textContent='Lv'+item.level;level.setAttribute('aria-label','Lv '+item.level+' 아이템');picture.append(icon,level);
  const info=document.createElement('div');info.className='info';
  const name=document.createElement('strong');name.textContent=item.name;
  const flavor=document.createElement('p');flavor.className='bag-flavor';flavor.textContent=itemFlavor(item);
  info.append(name,flavor);
  if(item.temporaryCrown){const expiry=document.createElement('p');expiry.className='muted';expiry.textContent=`유효기간: ${new Date(entry.expiresAt).toLocaleString('ko-KR',{timeZone:'Asia/Seoul'})}까지 · 조합 불가`;info.append(expiry);}
  const summary=document.createElement('div');summary.className='bag-item-summary';summary.append(picture,info);
  const use=document.createElement('button');use.type='button';use.className='small primary use';use.dataset.itemId=item.id;use.textContent='사용';
  use.textContent=item.mode==='equipment'?'장착하기':item.mode==='draw'?'뽑기 카드 보기':'아이템 사용하기';
  if(item.mode==='journey-practice'&&item.practiceKind==='equipment')use.textContent='장착하기';
  if(item.id==='star-crumb')use.hidden=true;
  else if(item.usable===false&&item.mode!=='equipment'){use.disabled=true;use.textContent='사용 효과 준비 중';}
  const equipChoices=document.createElement('div');equipChoices.className='equip-choices';equipChoices.hidden=true;
  if(item.mode==='equipment')for(let slot=1;slot<=3;slot++){
    const choice=document.createElement('button');choice.type='button';choice.className='small secondary';choice.textContent=slot+'번 칸';
    choice.onclick=async()=>{choice.disabled=true;try{const ack=await request('equipment:equip',{itemId:item.id,slot});applyEquipmentAck(ack);toast(item.name+'을 '+slot+'번 칸에 장착했어요.');}catch(error){toast(error.message);choice.disabled=false;}};
    equipChoices.append(choice);
  }
  use.onclick=()=>{
    if(item.mode==='journey-practice'){
      use.disabled=true;request(item.practiceKind==='equipment'?'tutorial:practice-equip':'tutorial:practice-use',{}).then(result=>toast(result.message||'연습용 아이템을 사용했어요. 1분 안에 사용 중인 아이템 기둥에서 확인해요.')).catch(error=>toast(error.message)).finally(()=>{use.disabled=false;});return;
    }
    if(!canUse){toast('캐릭터의 lv보다 높은 아이템으로 사용할 수 없습니다');return;}
    if(item.mode==='equipment'){equipChoices.hidden=!equipChoices.hidden;return;}
    openUseDialog(item);
  };
  const details=document.createElement('button');details.type='button';details.className='small secondary item-info';details.textContent='정보 보기';
  details.onclick=()=>openItemInfo(item);
  const choices=document.createElement('div');choices.className='item-choices';choices.append(details,use);
  const holding=holdings.button(item);if(holding)choices.append(holding);
  wrap.append(summary,choices,equipChoices);
  $('bag-detail').replaceChildren(wrap);
}
function applyEquipmentAck(ack){
  const me=room?.players.find(p=>p.id===selfId);if(!me)return;
  me.inventory=ack.inventory;me.equipmentSlots=ack.equipmentSlots||me.equipmentSlots;
  renderBag(me.inventory);renderEquipmentSlots(me);
}
function renderEquipmentSlots(me){
  const slots=me?.equipmentSlots||[null,null,null];
  $('equipment-slots').replaceChildren(...slots.map((id,index)=>{
    const button=document.createElement('button');button.type='button';button.className='equipment-slot';
    const item=equipmentOf(id);button.setAttribute('aria-label',(index+1)+'번 장비 칸: '+(item?.name||'비어 있음'));
    if(item){const img=document.createElement('img');img.src=item.art;img.alt='';button.append(img);}else button.textContent=(index+1)+'번';
    button.onclick=()=>{
      if(!item){toast('가방에서 장비를 골라 장착해 보세요.');return;}
      $('equipment-title').textContent=item.name;$('equipment-picture').src=item.art;
      renderEffectText($('equipment-description'),itemUseText(item));
      $('equipment-remove').onclick=async()=>{const remove=$('equipment-remove');remove.disabled=true;try{
        const ack=await request('equipment:unequip',{slot:index+1});applyEquipmentAck(ack);$('equipment-dialog').close();toast(item.name+'을 가방에 넣었어요.');
      }catch(error){toast(error.message);}finally{remove.disabled=false;}};
      $('equipment-dialog').showModal();
    };
    return button;
  }));
}
$('equipment-close').onclick=()=>$('equipment-dialog').close();
function effectText(e){
  if(e.until===null)return e.icon+' '+e.label+' · 선생님 처리 대기';
  if(e.statusId==='infinite-energy')return e.icon+' '+e.label+' · '+Math.max(0,Math.ceil((e.until-Date.now())/1000))+'초';
  const mins=Math.max(1,Math.ceil((e.until-Date.now())/60000));
  return e.icon+' '+e.label+' · '+mins+'분';
}
function renderSelfEffects(me){
  statuses.update(me);
  statusDock.update(me);
  const list=(me?.effects||[]).filter(e=>e.until===null||e.until>Date.now());
  if(!list.length){
    const li=document.createElement('li');li.className='muted';li.textContent='지금은 특별한 효과가 없어요.';
    $('self-effects').replaceChildren(li);return;
  }
  $('self-effects').replaceChildren(...list.map(e=>{const li=document.createElement('li');li.textContent=effectText(e);return li;}));
}
async function openUseDialog(item){
  if(item.usable===false){toast('이 아이템의 사용 효과는 준비 중이에요.');return;}
  if(item.level>myLevel()){toast('캐릭터의 lv보다 높은 아이템으로 사용할 수 없습니다');return;}
  const me=room?.players.find(p=>p.id===selfId);
  if(me?.effects?.some(effect=>effect.itemId==='little-sun-card'&&(effect.until||0)>Date.now())&&item.mode!=='moon'){
    toast('자외선 상태라 오늘 자정까지 아이템을 사용할 수 없어요. 꼬마 달은 사용할 수 있어요.');return;
  }
  if(item.mode==='lv4'){await lv4UI.open(item);return;}
  if(item.mode==='draw'){
    rabbitDrawItem=item.id;stop();$('draw-dialog').showModal();await loadRabbitDraw();return;
  }
  if(item.mode==='moon'&&me?.avatar?.blackStar){toast('검은별 상태에서는 꼬마 달을 사용할 수 없어요.');return;}
  let meteorOptions=[];
  if(item.mode==='meteor'){
    try{meteorOptions=(await request('item:meteor:options',{})).planets||[];}catch(error){toast(error.message);return;}
    if(!meteorOptions.length){toast('다른 부서에서 받은 활성 경고가 없어요.');return;}
  }
  useItem=item;
  $('use-exemption-row').hidden=item.id!=='alien-card';$('use-exemption').value='';
  $('use-title').textContent=item.icon+' '+item.name+' 사용하기';
  $('use-description').textContent=item.description;
  const eclipsed=me?.eclipseFeeDue===true;
  renderEffectText($('use-effect'),itemUseText(item)+(eclipsed?'\n현재 개기 일식 상태입니다. 별 1개를 지급 후 사용하시겠습니까?':''));
  $('use-confirm').textContent=eclipsed?'별 1개 지급 후 사용하기':'사용하기';
  $('use-special').textContent=item.special||'';$('use-special').hidden=!item.special;
  $('use-secret-note').hidden=!item.secret;
  if(item.targets==='self-and-two'&&me?.role==='teacher'){toast('선생님은 이 아이템을 사용할 수 없어요.');return;}
  const others=['any','other','pair','three','self-and-two'].includes(item.targets)?room.players.filter(p=>p.id!==selfId&&(p.connected||allowsOfflineItemTarget(item))&&p.role!=='teacher'):[];
  if(item.targets==='three'&&others.length<3){toast('사용할 학생 친구 3명이 필요해요.');return;}
  if(item.targets==='other'&&!others.length){toast('지금 아이템을 사용할 친구가 없어요.');return;}
  if(item.targets==='pair'&&others.length+(me?.role==='student'?1:0)<2){toast('자리를 바꿀 학생 친구 2명이 필요해요.');return;}
  if(item.targets==='self-and-two'&&others.length<2){toast('함께 지정할 학생 친구 2명이 필요해요.');return;}
  const selfAndTwo=item.targets==='self-and-two';
  const targets=[...(item.targets==='other'||item.targets==='three'||selfAndTwo||(item.targets==='pair'&&me?.role!=='student')?[]:[{value:selfId,label:'나에게'}]),...others.map(p=>({value:p.id,label:p.nickname+(p.connected?'':' (미접속)')}))];
  $('use-target').replaceChildren(...targets.map(o=>{
    const opt=document.createElement('option');opt.value=o.value;opt.textContent=o.label;return opt;
  }));
  $('use-second-target-row').hidden=!['pair','three','self-and-two'].includes(item.targets);
  document.querySelector('label[for="use-target"]').textContent=selfAndTwo?'내 앞의 친구':'누구에게';
  $('use-second-target-row').querySelector('label').textContent=selfAndTwo?'내 뒤의 친구':'자리를 바꿀 다른 친구';
  $('use-second-target').replaceChildren(...targets.map(o=>{const opt=document.createElement('option');opt.value=o.value;opt.textContent=o.label;return opt;}));
  if(['pair','three'].includes(item.targets))$('use-second-target').value=targets.find(o=>o.value!==$('use-target').value)?.value||'';
  if(selfAndTwo){$('use-target').value=targets.find(o=>o.value!==selfId)?.value||'';$('use-second-target').value=targets.find(o=>o.value!==selfId&&o.value!==$('use-target').value)?.value||'';}
  $('use-target').disabled=false;
  $('use-target').onchange=()=>{if(selfAndTwo&&$('use-target').value===$('use-second-target').value){$('use-second-target').value=targets.find(o=>o.value!==selfId&&o.value!==$('use-target').value)?.value||'';}};
  $('use-second-target').onchange=()=>{if(selfAndTwo&&$('use-second-target').value===$('use-target').value){$('use-second-target').value=targets.find(o=>o.value!==selfId&&o.value!==$('use-target').value)?.value||'';}};
  $('use-third-target-row').hidden=item.targets!=='three';
  $('use-third-target-row').querySelector('label').textContent='세 번째 친구';
  $('use-third-target').replaceChildren(...targets.map(o=>new Option(o.label,o.value)));
  if(item.targets==='three')$('use-third-target').value=targets[2]?.value||'';
  $('use-third-target').onchange=null;
  $('use-planet-row').hidden=item.mode!=='meteor';
  $('use-planet').replaceChildren(...meteorOptions.map(planet=>{
    const option=document.createElement('option');option.value=planet.id;option.textContent=planet.name+' · 내 경고 '+planet.count+'건';return option;
  }));
  stop();$('use-dialog').showModal();
}
$('use-confirm').onclick=async()=>{
  if(!useItem)return;
  const targetId=$('use-target').value;
  try{
    const reply=await request('item:use',{itemId:useItem.id,targetId,
      ...(['pair','three','self-and-two'].includes(useItem.targets)?{secondTargetId:$('use-second-target').value}:{}),
      ...(useItem.targets==='three'?{targetIds:[targetId,$('use-second-target').value,$('use-third-target').value]}:{}),
      ...(useItem.mode==='meteor'?{planetId:$('use-planet').value}:{}),
      ...(useItem.id==='alien-card'?{exemption:$('use-exemption').value}:{})});
    const me=room?.players.find(p=>p.id===selfId);
    // reply.effects는 '대상'의 효과 목록입니다. 친구에게 썼을 때 이것을 내 효과로 넣으면
    // 다음 스냅샷이 올 때까지 친구의 효과가 내 카드에 잘못 보이므로, 나에게 쓴 경우에만 반영합니다.
    if(me){me.inventory=reply.inventory;if(targetId===selfId&&reply.effects)me.effects=reply.effects;}
    renderBag(reply.inventory);renderSelfEffects(me);
    if(room)world.setRoom(room,selfId);
    toast(reply.message||useItem.name+'을(를) 썼어요.');
    $('use-dialog').close();
    if(reply.starCard)starCardUI.reveal(reply.starCard);
  }catch(e){toast(e.message);}
};
$('use-cancel').onclick=()=>$('use-dialog').close();
$('use-dialog').addEventListener('close',()=>{useItem=null;$('world').focus();});
let rabbitDraw=null,rabbitPicked=false,rabbitDrawing=false,rabbitDrawItem='moon-rabbit-card';
function renderRabbitDraw(){
  $('draw-message').textContent=rabbitDraw?'카드 더미를 눌러 한 장을 뽑아보세요. 진행 중인 뽑기를 이어갈 수 있어요.':
    `카드 더미를 누르면 ${rabbitDrawItem==='silver-draw-card'?'뽑기 카드':'달토끼'} 1장을 사용하고 무작위로 한 장을 뽑아요. 초과 경험치는 별 파편으로 받아요.`;
  const button=document.createElement('button');button.type='button';button.className='draw-card draw-deck';
  button.setAttribute('aria-label','카드 더미에서 한 장 뽑기');button.disabled=rabbitDrawing;
  const star=document.createElement('span');star.className='draw-deck-star';star.textContent='✦';
  const label=document.createElement('span');label.textContent='한 장 뽑기';button.append(star,label);
  button.onclick=async()=>{
    if(rabbitDrawing||rabbitPicked)return;
    rabbitDrawing=true;button.disabled=true;button.classList.add('drawing');$('draw-message').textContent='별빛 카드를 뽑고 있어요…';
    try{
      if(!rabbitDraw){
        const started=await request('draw:start',{itemId:rabbitDrawItem});rabbitDraw=started.draw;
        const me=room?.players.find(p=>p.id===selfId);if(me)me.inventory=started.inventory;renderBag(started.inventory);
      }
      const result=await request('draw:pick',{drawId:rabbitDraw.id});
      rabbitDraw=null;rabbitPicked=true;
      // 창을 닫았다 다시 열었어도 현재 화면의 카드에 결과를 표시합니다.
      const revealed=document.createElement('div');revealed.className='draw-card revealed';revealed.setAttribute('role','status');
      const icon=document.createElement('span');icon.className='draw-deck-star';icon.textContent=result.reward.kind==='none'?'✧':'✦';
      const name=document.createElement('strong');name.textContent=result.reward.name;revealed.append(icon,name);
      $('draw-spread').replaceChildren(revealed);$('draw-message').textContent=result.text;
      const me=room?.players.find(p=>p.id===selfId);if(me){me.starShards=result.starShards;me.inventory=result.inventory;me.avatar=result.avatar;}renderBag(result.inventory);
    }catch(error){$('draw-message').textContent=error.message;toast(error.message);}
    finally{rabbitDrawing=false;for(const card of $('draw-spread').querySelectorAll('button')){card.disabled=false;card.classList.remove('drawing');}}
  };
  $('draw-spread').replaceChildren(button);
}
async function loadRabbitDraw(){
  if(rabbitDrawing)return;
  try{rabbitDraw=(await request('draw:status',{})).draw;rabbitPicked=false;renderRabbitDraw();}
  catch(error){toast(error.message);$('draw-dialog').close();}
}
$('draw-resume').onclick=async()=>{rabbitDrawItem='moon-rabbit-card';stop();$('draw-dialog').showModal();await loadRabbitDraw();};
$('draw-close').onclick=()=>$('draw-dialog').close();
$('draw-dialog').addEventListener('close',()=>$('world').focus());
function updateTeacherPanels(isTeacher){
  if(!isTeacher){$('item-log').replaceChildren();$('item-log-empty').hidden=true;return;}
  const entries=[
    ...(room?.itemLog||[]).map(e=>({at:e.at,text:fmtTime(e.at)+' '+e.userNickname+' → '+e.targetNickname+': '+e.itemName+(e.secret?' (비밀)':'')})),
  ].sort((a,b)=>b.at-a.at).slice(0,20);
  $('item-log-empty').hidden=entries.length>0;
  $('item-log').replaceChildren(...entries.map(e=>{const li=document.createElement('li');li.textContent=e.text;return li;}));
}
function updateTeacherBadge(isTeacher){
  const proposals=room?.proposals||[];
  const campaignRequests=room?.campaignRequests||[];
  const total=proposals.length+campaignRequests.length;
  $('teacher-badge').hidden=!isTeacher||total===0;$('teacher-badge').textContent=String(total);
}
function updateShardsTargetOptions(){
  const select=$('shards-target'),prev=select.value;
  const students=room.players.filter(p=>p.role!=='teacher');
  select.replaceChildren(...[{value:'all',label:'모두에게'},...students.map(p=>({value:p.id,label:p.nickname}))].map(o=>{
    const opt=document.createElement('option');opt.value=o.value;opt.textContent=o.label;return opt;
  }));
  if([...select.options].some(o=>o.value===prev))select.value=prev;
}
function updatePinTargetOptions(){
  const select=$('pin-target'),prev=select.value;
  const students=(room?.players||[]).filter(p=>p.role!=='teacher');
  select.replaceChildren(...students.map(p=>{const opt=document.createElement('option');opt.value=p.id;opt.textContent=p.nickname+(p.away?' · 수업 밖':'');return opt;}));
  if([...select.options].some(o=>o.value===prev))select.value=prev;
}
let lastProposalCount=0;
function updateProposalsPanel(isTeacher){
  const proposals=room.proposals||[];
  // 선생님이 친구 목록 아래의 신청 패널을 놓치지 않도록 새 신청이 오면 알려 줍니다.
  if(isTeacher&&proposals.length>lastProposalCount)toast('새 행성 신청이 왔어요. "선생님 도구"에서 승인하거나 돌려보내 주세요.');
  lastProposalCount=proposals.length;
  $('proposals-empty').hidden=proposals.length>0;
  $('proposals').replaceChildren(...proposals.map(p=>{
    const li=document.createElement('li');
    const strong=document.createElement('strong');strong.textContent=p.name;
    const who=document.createElement('span');who.textContent='신청: '+p.nickname;
    const small=document.createElement('small');small.textContent=p.description||'';
    li.append(strong,who,small);
    if(isTeacher){
      const approve=document.createElement('button');approve.type='button';approve.className='small primary approve';approve.dataset.proposalId=p.id;approve.textContent='승인';
      approve.onclick=async()=>{try{await request('planet:approve',{proposalId:p.id});}catch(e){toast(e.message);}};
      const reject=document.createElement('button');reject.type='button';reject.className='small secondary reject';reject.dataset.proposalId=p.id;reject.textContent='돌려보내기';
      reject.onclick=async()=>{try{await request('planet:reject',{proposalId:p.id});}catch(e){toast(e.message);}};
      li.append(approve,reject);
    }else if(p.playerId===selfId){
      const withdraw=document.createElement('button');withdraw.type='button';withdraw.className='small secondary withdraw';withdraw.dataset.proposalId=p.id;withdraw.textContent='취소';
      withdraw.onclick=async()=>{try{await request('planet:withdraw',{proposalId:p.id});}catch(e){toast(e.message);}};
      li.append(withdraw);
    }
    return li;
  }));
}
function updateChatUI(me,isTeacher){
  const enabled=room.chat?.enabled!==false;
  const nameChallenge=forgottenNamesPrompt&&performance.now()<forgottenNamesDeadline&&me?.mapId==='sleeping-stars-3'&&social.scope().channel==='map';
  $('chat-teacher-controls').hidden=!isTeacher;
  $('chat-toggle').textContent=enabled?'채팅 끄기':'채팅 켜기';
  if(social.scope().channel==='system'){
    $('chat-input').disabled=true;$('chat-status').textContent='안내 보기';
  }else if(isTeacher){
    $('chat-input').disabled=false;$('chat-input').placeholder='친구들에게 말해요 (Enter)';$('chat-status').textContent=enabled?'켜짐':'꺼짐 · 선생님만 말할 수 있어요';
  }else if(starRecordPlanetPrompt){
    $('chat-input').disabled=false;$('chat-input').placeholder=`별 기록 답: ${starRecordPlanetPrompt}`;$('chat-status').textContent='보스 문제 답하기';
  }else if(nameChallenge){
    $('chat-input').disabled=false;$('chat-input').placeholder='별자리 이름 답하기 (Enter)';$('chat-status').textContent='보스 이름 맞히기 · 모바일에서도 입력할 수 있어요';
  }else if(!enabled){
    $('chat-input').disabled=true;$('chat-input').placeholder='선생님이 채팅을 껐어요';$('chat-status').textContent='꺼짐';
  }else if(me?.muted){
    $('chat-input').disabled=true;$('chat-input').placeholder='선생님이 내 채팅을 잠시 멈췄어요';$('chat-status').textContent='내 채팅 멈춤';
  }else{
    $('chat-input').disabled=false;$('chat-input').placeholder='친구들에게 말해요 (Enter)';$('chat-status').textContent='켜짐';
  }
  $('chat-send').disabled=chatBusy||$('chat-input').disabled;
}
function syncForgottenNamesPrompt(namesData){
  const active=!!namesData?.remaining?.length;
  if(active&&namesData.id===forgottenNamesCastId&&performance.now()<forgottenNamesDeadline)return true;
  if(forgottenNamesExpiryTimer){clearTimeout(forgottenNamesExpiryTimer);forgottenNamesExpiryTimer=null;}
  const remainingMs=active?namesData.endsAt-namesData.serverNow:0;
  if(!active||remainingMs<=0){forgottenNamesCastId=null;forgottenNamesDeadline=0;return false;}
  forgottenNamesCastId=active?namesData.id:null;
  forgottenNamesDeadline=performance.now()+remainingMs;
  forgottenNamesExpiryTimer=setTimeout(()=>{forgottenNamesPrompt=false;forgottenNamesCastId=null;forgottenNamesExpiryTimer=null;const me=room?.players.find(p=>p.id===selfId);if(me)updateChatUI(me,me.role==='teacher');},remainingMs);
  return active;
}
$('chat-channel').addEventListener('change',()=>{const me=room?.players.find(p=>p.id===selfId);if(me)updateChatUI(me,me.role==='teacher');});
for(const tab of document.querySelectorAll('[data-chat-tab]'))tab.addEventListener('click',()=>{if(tab.dataset.chatTab!=='map')forgottenNameDraftCastId=null;const me=room?.players.find(p=>p.id===selfId);if(me)updateChatUI(me,me.role==='teacher');});
function renderPlanetDialog(planetId){
  if(!room)return;
  const planet=planetById(planetId);
  if(!planet){if($('planet-dialog').open)$('planet-dialog').close();return;}
  const me=room.players.find(p=>p.id===selfId),isTeacher=me?.role==='teacher';
  const dialogTemplate=templateOf(planet.templateId);
  $('planet-title').textContent=(dialogTemplate?dialogTemplate.icon+' ':'')+planet.name;
  $('planet-description').textContent=planet.description||'소개가 아직 없어요.';
  $('planet-member-count').textContent='소속 친구 '+(planet.memberCount||0)+'명';
  departmentButton.hidden=!(isTeacher||me?.departmentId===planetId);
  departmentButton.textContent=isTeacher&&planet.reportPending?'실적제출확인요함 · 확인하고 별 주기':'부서실적 · 분배하기 · 분배결과';
  const members=room.players.filter(p=>p.departmentId===planetId);
  $('planet-members-empty').hidden=members.length>0;
  $('planet-members').replaceChildren(...members.map(p=>{
    const li=document.createElement('li');
    li.textContent=p.nickname+(p.id===selfId?' · 나':'')+(p.mapId===interiorIdOf(planetId)?' · 안에 있어요':'');
    return li;
  }));
  const rules=planet.rules||[];
  $('planet-rules-list').replaceChildren(...rules.map(line=>{const li=document.createElement('li');li.textContent=line;return li;}));
  $('planet-rules-input').value=rules.join('\n');
  $('planet-rules-editor').hidden=true; // 외부/행성 정보는 읽기 전용, 내부 규칙판에서만 편집합니다.
  $('planet-enter').hidden=!(isTeacher||me?.departmentId===planetId)||me?.mapId!==DEPARTMENT_ID;
  $('planet-join').hidden=isTeacher||me?.departmentId===planetId;
  const mustLeave=!!me?.departmentId&&me.departmentId!==planetId;
  $('planet-join').textContent=mustLeave?'현재 부서에서 먼저 탈퇴해주세요':planet.joinPending?'가입 승인 대기 중':planet.memberCount?'가입 신청하기':'가입하기';
  $('planet-join').disabled=mustLeave||!!planet.joinPending;
  $('planet-join-cancel').hidden=!planet.joinPending;
  const warningGroups=[{label:'1회',count:1},{label:'2회',count:2},{label:'3회',count:3}];
  for(const count of [...new Set((planet.warningStatus||[]).filter(p=>!p.blackStar&&p.count>3).map(p=>p.count))].sort((a,b)=>a-b))warningGroups.push({label:count+'회',count});
  warningGroups.push({label:'검은별',blackStar:true});
  $('planet-warning-status').replaceChildren(...warningGroups.map(group=>{
    const section=document.createElement('section'),heading=document.createElement('h4'),names=document.createElement('p');
    heading.textContent=group.label;names.textContent=(planet.warningStatus||[]).filter(p=>group.blackStar?p.blackStar:!p.blackStar&&p.count===group.count).map(p=>p.nickname).join(', ')||'없어요';
    section.append(heading,names);return section;
  }));
  $('planet-leave-dept').hidden=isTeacher||me?.departmentId!==planetId;
  renderPlanetRename(planet,me,isTeacher);
}
function renderPlanetRename(planet,me,isTeacher){
  const isMember=!isTeacher&&me?.departmentId===planet.id;
  $('planet-rename').hidden=!(isTeacher||isMember);
  const rename=planet.rename;
  $('planet-rename-propose-row').hidden=!(isMember&&!rename);
  $('planet-rename-status').hidden=!rename;
  $('planet-rename-votes').hidden=!(rename&&isMember);
  if(rename){
    $('planet-rename-status').textContent='이름을 "'+rename.name+'"(으)로 바꿀까요? 지금 찬성 '+rename.yes+'명 · 반대 '+rename.no+'명. 우리 행성 친구 '+rename.needed+'명이 찬성하면 바뀌어요. (제안: '+rename.proposedByNickname+')';
    if(isMember){
      const myVote=rename.votes?.[selfId];
      $('planet-vote-yes').classList.toggle('selected',myVote===true);
      $('planet-vote-no').classList.toggle('selected',myVote===false);
    }
  }
  $('planet-rename-teacher-row').hidden=!isTeacher;
  $('planet-remove').hidden=!isTeacher;
  $('planet-move').hidden=!(isMember&&me?.mapId===DEPARTMENT_ID&&!me?.avatar?.blackStar&&!me?.away);
}
function openPlanetDialog(planetId){
  if(!planetById(planetId))return;
  planetDialogId=planetId;$('planet-rules').hidden=true;$('planet-rename-input').value='';$('planet-rename-teacher').value='';
  $('planet-rules-toggle').setAttribute('aria-expanded','false');
  $('planet-warnings').hidden=true;$('planet-warnings-toggle').setAttribute('aria-expanded','false');
  renderPlanetDialog(planetId);stop();
  if(!$('planet-dialog').open)$('planet-dialog').showModal();
  // 대화창을 열 때 첫 버튼에 자동 초점 테두리가 생기지 않도록 창 자체에 초점을 둡니다.
  $('planet-dialog').setAttribute('tabindex','-1');
  $('planet-dialog').focus({preventScroll:true});
}
$('planet-info').onclick=()=>{
  const me=room?.players.find(p=>p.id===selfId);
  const planetId=planetIdOfMap(me?.mapId||PLAZA_ID);
  if(planetId)openPlanetDialog(planetId);
};
$('planet-rename-propose').onclick=async()=>{
  const name=$('planet-rename-input').value.trim();if(!name)return;
  try{await request('planet:rename:propose',{planetId:planetDialogId,name});$('planet-rename-input').value='';}
  catch(e){toast(e.message);}
};
$('planet-vote-yes').onclick=async()=>{try{await request('planet:rename:vote',{planetId:planetDialogId,agree:true});}catch(e){toast(e.message);}};
$('planet-vote-no').onclick=async()=>{try{await request('planet:rename:vote',{planetId:planetDialogId,agree:false});}catch(e){toast(e.message);}};
$('planet-rename-set').onclick=async()=>{
  const name=$('planet-rename-teacher').value.trim();if(!name)return;
  try{await request('planet:rename:set',{planetId:planetDialogId,name});$('planet-rename-teacher').value='';toast('이름을 바꿨어요.');}
  catch(e){toast(e.message);}
};
$('planet-remove').onclick=async()=>{
  const planet=planetById(planetDialogId);if(!planet)return;
  if(!confirm('"'+planet.name+'" 행성을 없앨까요? 소속 친구들은 광장으로 나와요.'))return;
  try{await request('planet:remove',{planetId:planetDialogId});$('planet-dialog').close();}
  catch(e){toast(e.message);}
};
$('planet-rules-toggle').onclick=()=>{
  const show=$('planet-rules').hidden;$('planet-rules').hidden=!show;
  $('planet-rules-toggle').setAttribute('aria-expanded',String(show));
  if(show&&planetDialogId)renderPlanetDialog(planetDialogId);
};
$('planet-warnings-toggle').onclick=()=>{
  const show=$('planet-warnings').hidden;$('planet-warnings').hidden=!show;
  $('planet-warnings-toggle').setAttribute('aria-expanded',String(show));
};
$('planet-close').onclick=()=>$('planet-dialog').close();
$('planet-dialog').addEventListener('close',()=>{if($('planet-dialog').open)return;planetDialogId=null;$('world').focus();});
$('black-hole-info-close').onclick=()=>$('black-hole-info-dialog').close();
$('black-hole-info-dialog').addEventListener('close',()=>$('world').focus());
$('planet-join').onclick=async()=>{try{const reply=await request('planet:join',{planetId:planetDialogId});toast(reply.message);}catch(e){toast(e.message);}};
$('planet-join-cancel').onclick=async()=>{try{await request('planet:join:cancel',{planetId:planetDialogId});toast('가입 신청을 취소했어요.');}catch(e){toast(e.message);}};
$('planet-leave-dept').onclick=async()=>{try{await request('planet:leave',{planetId:planetDialogId});}catch(e){toast(e.message);}};
$('planet-enter').onclick=async()=>{
  try{await request('planet:enter',{planetId:planetDialogId});$('planet-dialog').close();}
  catch(e){toast(e.message);}
};
$('planet-rules-save').onclick=async()=>{
  const rules=$('planet-rules-input').value.split('\n').map(s=>s.trim()).filter(Boolean);
  try{await request('planet:rules:set',{planetId:planetDialogId,rules});toast('규칙을 저장했어요.');}
  catch(e){toast(e.message);}
};
async function exitPlanet(){try{await request('planet:exit',{});}catch(e){toast(e.message);}}
$('planet-exit').onclick=exitPlanet;
async function travelTo(to){try{await request('map:travel',{to});}catch(e){toast(e.message);}}
const darkCardReads=new Map();let darkCardBusy=false;
async function interactDarkCard(card){
  if(darkCardBusy)return;
  const prior=darkCardReads.get(card.id),now=performance.now(),ready=prior&&now<prior.expiresAt;
  if(ready&&now<prior.removeAfter)return;
  darkCardBusy=true;
  try{
    const result=await request('dark-star:reveal',{cardId:card.id,...(ready?{removeToken:prior.token}:{})});
    if(result.removed)darkCardReads.delete(card.id);
    else if(result.canRemove){
      const received=performance.now();
      darkCardReads.set(card.id,{token:result.removeToken,color:result.color,expiresAt:received+(result.revealUntil-result.serverNow),removeAfter:received+(result.removeAfter-result.serverNow)});
    }
    for(const [id,read]of darkCardReads)if(read.expiresAt<=performance.now())darkCardReads.delete(id);
    const satellite=result.canRemove&&DARK_STAR_SATELLITES[result.color];
    toast(satellite?satellite.name+' 위성을 확인했어요. 잘못 제거하면 자신이 쓰러져요.':result.message);
  }catch(e){toast(e.message);}finally{darkCardBusy=false;}
}
function doInteract(){
  if(!selfId||placing||document.querySelector('dialog:modal'))return;
  const n=world.nearby();if(!n)return;
  if(n.id){objectUpdates.acknowledge(world.currentMapId(),n.id);world.setObjectUpdates(objectUpdates.pending());}
  if(n.kind==='energy-drop')request('energy:collect',{dropId:n.id}).then(r=>toast(r.pendingRoll?'파티 주사위를 굴렸어요. 같은 최고 눈은 R로 다시 굴려요.':['recipe','item'].includes(r.kind)?(itemOf(r.itemId)?.name||'아이템')+'을 주웠어요.':'우주에너지 '+r.amount+'을 주웠어요.')).catch(e=>toast(e.message));
  else if(n.kind==='life-star')lifeStarUI.open(room?.players.find(p=>p.id===selfId)?.mapId);
  else if(n.kind==='shelter-fountain')request('shelter-fountain:bless',{}).then(r=>toast(r.message)).catch(e=>toast(e.message));
  else if(n.kind==='star-angel-statue')request('star-angel:bless',{}).then(r=>toast(r.message)).catch(e=>toast(e.message));
  else if(n.kind==='dark-star-card')interactDarkCard(n);
  else if(n.kind==='truth-creator-blue'){stop();truthCreatorBlueUI.open(n,room?.players.find(p=>p.id===selfId));}
  else if(n.kind==='forgotten-link'){stop();request('forgotten-constellation:link',{castId:n.castId,number:n.number}).then(r=>toast(r.message)).catch(e=>toast(e.message));}
  else if(n.kind==='forgotten-gather-star')request('forgotten-constellation:gather',{castId:n.castId,starId:n.id}).catch(e=>toast(e.message));
  else if(n.kind==='star-record-number'){stop();starRecordMathUI.open(n);}
  else if(n.kind==='spirit-blue-star')request('spirit-star:disarm',{starId:n.id}).then(r=>toast(r.message)).catch(e=>toast(e.message));
  else if(n.kind==='hall-of-fame')hallOfFame.open();
  else if(n.kind?.startsWith('cozy-'))cozyActivities.open(n.kind.slice(5));
  else if(n.kind==='starlight-archive'){stop();starArchive.open();}
  else if(n.kind==='exploration')explorationUI.open();
  else if(n.kind==='market')marketUI.open();
  else if(n.kind==='planet')openPlanetDialog(n.id);
  else if(n.kind==='door')exitPlanet();
  else if(n.kind==='gate')travelTo(n.target);
  else if(n.kind==='black-hole')travelTo(n.target);
  else if(n.kind==='black-star'){stop();$('black-hole-info-dialog').showModal();}
  else if(n.kind==='dark-star-statue'){stop();darkStarUI.open();}
  else if(n.kind==='truth-creator-statue'){stop();truthCreatorUI.open();}
  else if(n.kind==='forgotten-constellation-statue'){stop();forgottenUI.open();}
  else if(n.kind==='star-record-statue'){stop();starRecordUI.open();}
  else if(n.kind==='goddess-statue'){stop();serenaUI.open();}
  else if(n.kind==='shop')openShopDialog();
  else if(n.kind==='energy-shop')energyShopUI.open();
  else if(n.kind==='crafting')craftingUI.open();
  else if(n.kind==='pillar')temple.open(n);
  else if(n.kind==='star-card')starCardUI.open(n.id);
  else if(n.kind==='campaign-sign'){stop();$('campaign-sign-author').textContent=n.nickname+'의 캠페인';$('campaign-sign-text').textContent=n.text;$('campaign-sign-dialog').showModal();}
  else if(n.kind==='board')rulesUI.open(n.id);
  else if(n.kind==='evolution')evolutionUI.open();
  else if(n.kind==='growth')growthUI.open();
  else if(n.kind==='report-board')departmentWork.open(n.id);
  else if(n.kind==='mailbox')mailboxUI.open(n.id);
  else if(n.kind==='warning-rock')warningUI.open(n.id,room?.players.find(p=>p.id===selfId)?.role==='student');
  else if(n.kind==='interior-decor-machine')interiorDecor.open(planetIdOfMap(world.currentMapId()),n.id);
  else if(n.kind==='andromeda')assignmentUI.open();
  else if(n.kind==='mission-board')missionUI.openBoard();
  else if(n.kind==='duel-arcade')duelArcade.open(n);
  else if(n.kind==='arcade'){stop();request('arcade:open',{objectId:n.id}).then(r=>{if(selfId&&!document.querySelector('dialog:modal'))arcade.open(r.gameId);}).catch(e=>toast(e.message));}
  else if(n.kind==='math-station'||n.kind==='english-station'){stop();learningStation.open(n.kind);}
  else if(n.kind==='culture-station')cultureLibrary.open();
  else if(n.kind==='art-station')artStudio.open();
  else if(n.kind==='history-station')historyLibrary.open();
  else if(n.kind==='science-station')scienceLibrary.open();
}
$('interact-prompt').onclick=doInteract;
$('touch-interact').onclick=doInteract;
function updateInteractPrompt(){
  const prompt=$('interact-prompt'),touchButton=$('touch-interact'),decorate=$('interior-decorate');
  const hide=()=>{if(!prompt.hidden)prompt.hidden=true;if(!decorate.hidden)decorate.hidden=true;if(!touchButton.disabled)touchButton.disabled=true;};
  if(!selfId||placing||document.querySelector('dialog:modal')){hide();return;}
  const n=world.nearby();
  if(!n){hide();return;}
  const cardRead=n.kind==='dark-star-card'&&darkCardReads.get(n.id);
  const revealed=cardRead&&performance.now()<cardRead.expiresAt&&DARK_STAR_SATELLITES[cardRead.color];
  if(revealed){prompt.style.setProperty('--satellite-color',revealed.ink);prompt.dataset.satelliteColor=cardRead.color;}
  else if(prompt.hasAttribute('data-satellite-color')){delete prompt.dataset.satelliteColor;prompt.style.removeProperty('--satellite-color');}
  const label=revealed?revealed.name+' 위성 · 다시 누르면 제거':n.kind==='door'?'광장으로 나가기':n.kind==='shop'?'별상점 구경하기':n.kind==='goddess-statue'?'아직 잠든 석상':n.name;
  const caption=$('interact-object');
  if(caption.textContent!==label){caption.textContent=label;touchButton.setAttribute('aria-label',label+' · '+controlSettings.label('interact')+' 상호작용하기');}
  if(prompt.hidden)prompt.hidden=false;
  if(touchButton.disabled)touchButton.disabled=false;
  const point=world.screenPoint(n),width=prompt.offsetWidth,height=prompt.offsetHeight,gap=12;
  let x=Math.max(8,Math.min(innerWidth-width-8,point.x-width/2));
  const objectTop=n.kind==='dark-star-card'?90:n.kind==='star-card'?(n.height||90)+20:(n.radius||0);
  let y=n.kind==='dark-star-card'?point.y+24*point.scale+gap:point.y-objectTop*point.scale-height-gap;
  if(n.kind==='dark-star-card'&&y+height>innerHeight-8)y=point.y-objectTop*point.scale-height-gap;
  const navigation=$('world-navigation').getBoundingClientRect();
  // 맵 상단과 미니맵에 가려지는 경우에는 같은 물체 바로 아래에 붙입니다.
  if(y<8||(x<navigation.right&&x+width>navigation.left&&y<navigation.bottom&&y+height>navigation.top))
    y=point.y+(n.radius||0)*point.scale+gap;
  y=Math.max(8,Math.min(innerHeight-height-8,y));
  // 좌표만 바뀔 때 레이아웃을 다시 계산하지 않도록 합성 이동을 사용합니다.
  const transform='translate3d('+Math.round(x)+'px,'+Math.round(y)+'px,0)';
  if(prompt.style.transform!==transform)prompt.style.transform=transform;
  decorate.hidden=true; // 꾸미기는 부서행성 제어장치에서만 엽니다.
  const objectId=n.id||n.target||n.kind;if(prompt.dataset.objectId!==objectId)prompt.dataset.objectId=objectId;
}
window.addEventListener('keydown',e=>{
  if(e.code!==controlSettings.code('interact')||e.repeat||!selfId||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('dialog:modal')||['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)||e.target.isContentEditable)return;
  e.preventDefault();doInteract();
});
let movingPlanetId=null,movePoint=null;
function startPlacement(planetId=null){
  movingPlanetId=planetId;movePoint=null;world.setPlacement(null,planetId);world.setPlacing(true);stop();
  placing=true;document.body.classList.add('placing');
  $('map-caption').textContent=planetId?'✦ 행성을 옮길 자리를 골라주세요 (무료 · Esc 취소)':'✦ 부서행성 광장에 자리를 골라주세요 (Esc 취소)';
  $('planet-new').textContent='취소';
}
function stopPlacement(){
  movingPlanetId=null;movePoint=null;
  placing=false;document.body.classList.remove('placing');
  $('planet-new').textContent='행성 만들기';world.setPlacement(null);world.setPlacing(false);
  if(room&&!$('planet-create-dialog').open)$('map-caption').textContent=mapCaption(room.players.find(p=>p.id===selfId)?.mapId||PLAZA_ID);
}
$('planet-new').onclick=()=>{placing?stopPlacement():startPlacement();$('world').focus();};
// 생성과 동일한 광장 선택 화면을 쓰되, 이동은 종류/이름을 다시 입력하지 않습니다.
$('planet-move').onclick=()=>{
  const id=planetDialogId;const me=room?.players.find(p=>p.id===selfId);
  if(!id||me?.role!=='student'||me.departmentId!==id||me.mapId!==DEPARTMENT_ID)return;
  $('planet-dialog').close();startPlacement(id);$('world').focus();
};
$('planet-move-cancel').onclick=()=>$('planet-move-dialog').close();
$('planet-move-dialog').addEventListener('close',()=>{stopPlacement();$('world').focus();});
$('planet-move-submit').onclick=async()=>{
  if(!movingPlanetId||!movePoint||$('planet-move-submit').disabled)return;
  $('planet-move-submit').disabled=true;$('planet-move-error').textContent='';
  try{
    const result=await request('planet:move',{planetId:movingPlanetId,...movePoint});
    $('planet-move-dialog').close();toast(result.moved?'행성 위치를 옮겼어요.':'현재 위치를 그대로 유지했어요.');
  }catch(e){$('planet-move-error').textContent=e.message;}
  finally{$('planet-move-submit').disabled=false;}
};
window.addEventListener('keydown',e=>{if(e.code==='Escape'&&placing)stopPlacement();});
function openPlanetCreateDialog(point){
  const isTeacher=room?.players.find(p=>p.id===selfId)?.role==='teacher';
  createPoint=point;
  customPlanetDesign=null;customDesignButton.classList.remove('selected');customDesignButton.textContent='직접 디자인 만들기';customDesignPreview.hidden=true;
  $('planet-create-title').textContent=isTeacher?'새 행성 만들기':'새 행성 신청하기';
  $('planet-create-hint').textContent='행성은 우리 반의 역할이에요. 어떤 역할의 행성인지 이름과 소개를 적어요.'+(isTeacher?'':' 선생님이 승인하면 행성이 생기고, 내가 첫 멤버가 돼요.');
  $('planet-name').value='';$('planet-desc').value='';$('planet-create-error').textContent='';
  for(const label of $('planet-types').querySelectorAll('label.type')){label.querySelector('input').checked=false;label.classList.remove('selected');}
  const firstColor=$('planet-colors').querySelector('input');if(firstColor)firstColor.checked=true;
  $('planet-create-submit').textContent=isTeacher?'만들기':'신청하기';
  stop();$('planet-create-dialog').showModal();
}
$('planet-create-cancel').onclick=()=>$('planet-create-dialog').close();
$('planet-create-dialog').addEventListener('close',()=>{world.setPlacement(null);$('map-caption').textContent=mapCaption(room?.players.find(p=>p.id===selfId)?.mapId||PLAZA_ID);$('world').focus();});
$('planet-create-submit').onclick=async()=>{
  const templateId=customPlanetDesign?PLANET_TEMPLATES[0].id:$('planet-types').querySelector('input:checked')?.value;
  if(!templateId){$('planet-create-error').textContent='행성 종류를 골라주세요.';return;}
  const name=$('planet-name').value.trim(),description=$('planet-desc').value.trim();
  const color=$('planet-colors').querySelector('input:checked')?.value||PLANET_COLORS[0];
  const isTeacher=room?.players.find(p=>p.id===selfId)?.role==='teacher';
  if(!createPoint)return;
  try{
    await request(isTeacher?'planet:create':'planet:propose',{name,description,x:createPoint.x,y:createPoint.y,color,templateId,...(customPlanetDesign?{customDesign:customPlanetDesign}:{})});
    $('planet-create-dialog').close();
    toast(isTeacher?'행성을 만들었어요.':'행성을 신청했어요. 선생님의 승인을 기다려요.');
  }catch(e){$('planet-create-error').textContent=e.message;}
};
$('crew-button').onclick=()=>{stop();$('crew-dialog').showModal();};
$('crew-close').onclick=()=>$('crew-dialog').close();
$('crew-dialog').addEventListener('close',()=>$('world').focus());
// 현실 교실의 책상·급식 자리를 선생님이 바로 확인할 수 있게 활성 짝을 표시합니다.
const piscesTeacherSection=document.createElement('section');
piscesTeacherSection.id='teacher-pisces-pairs';
piscesTeacherSection.innerHTML='<h3>물고기자리 짝 자리 확인</h3><ul id="teacher-pisces-pair-list"></ul><p id="teacher-pisces-pair-empty" class="muted">현재 짝 상태인 친구가 없어요.</p>';
$('teacher-dialog').querySelector('.teacher-footer').before(piscesTeacherSection);
function renderTeacherPiscesPairs(){
  const list=$('teacher-pisces-pair-list');list.replaceChildren();
  const players=room?.players||[];
  for(const player of players){
    const pair=player.piscesPair;
    if(!pair||player.id>pair.partnerId||pair.endsAt<=Date.now())continue;
    const partner=players.find(other=>other.id===pair.partnerId);
    if(!partner)continue;
    const row=document.createElement('li');
    row.textContent=`${player.nickname} · ${partner.nickname} — 책상·급식 함께 (${new Date(pair.endsAt).toLocaleString('ko-KR',{timeZone:'Asia/Seoul'})}까지)`;
    list.append(row);
  }
  $('teacher-pisces-pair-empty').hidden=!!list.children.length;
}
const swanTeacherSection=document.createElement('section');
swanTeacherSection.id='teacher-swan-campaigns';
swanTeacherSection.innerHTML='<h3>백조자리 캠페인 푯말 승인</h3><ul id="teacher-swan-campaign-list"></ul><p id="teacher-swan-campaign-empty" class="muted">승인을 기다리는 푯말이 없어요.</p>';
$('teacher-dialog').querySelector('.teacher-footer').before(swanTeacherSection);
function renderTeacherSwanCampaigns(){
  const list=$('teacher-swan-campaign-list');list.replaceChildren();
  for(const entry of room?.campaignRequests||[]){
    const row=document.createElement('li'),title=document.createElement('p'),button=document.createElement('button');
    title.textContent=`${entry.nickname}: ${entry.text}`;button.type='button';button.className='small secondary';button.textContent='승인하고 광장에 세우기';
    button.onclick=async()=>{button.disabled=true;try{const response=await request('constellation-ability:swan-campaign-approve',{playerId:entry.playerId});toast(response.message);}catch(error){toast(error.message);button.disabled=false;}};
    row.append(title,button);list.append(row);
  }
  $('teacher-swan-campaign-empty').hidden=!!list.children.length;
}
const crownTeacherSection=document.createElement('section');
crownTeacherSection.id='teacher-crown-priority';
crownTeacherSection.innerHTML='<h3>왕관자리 Lv5 자리·급식 우선권</h3><ul id="teacher-crown-priority-list"></ul><p id="teacher-crown-priority-empty" class="muted">현재 우선권이 있는 학생이 없어요.</p>';
$('teacher-dialog').querySelector('.teacher-footer').before(crownTeacherSection);
function renderTeacherCrownPriorities(){
  const list=$('teacher-crown-priority-list');list.replaceChildren();
  for(const player of room?.crownPriorities||[]){
    const row=document.createElement('li');row.textContent=player.nickname+' · 자리 바꾸기·급식 자리 선택 우선권';list.append(row);
  }
  $('teacher-crown-priority-empty').hidden=!!list.children.length;
}
const constellationTeacherSection=document.createElement('section');
constellationTeacherSection.id='teacher-constellation';
constellationTeacherSection.innerHTML='<h3>별자리캐릭터 확인</h3>';
$('teacher-dialog').querySelector('.teacher-footer').before(constellationTeacherSection);
const constellationTeacherSections=[piscesTeacherSection,swanTeacherSection,crownTeacherSection];
constellationTeacherSection.append(...constellationTeacherSections);
const lv4TeacherSection=document.createElement('section');
lv4TeacherSection.id='teacher-lv4-item-activity';
lv4TeacherSection.innerHTML='<h3>아이템 사용 확인</h3><p class="teacher-active-title">현재 사용 중인 아이템</p><ul id="teacher-active-items" aria-label="현재 사용 중인 아이템"></ul><p id="teacher-active-empty" class="muted">펼치면 현재 사용 중인 아이템을 불러와요.</p><button id="teacher-active-refresh" class="secondary small" type="button">새로고침</button><button id="teacher-lv4-item-open" class="secondary small" type="button">사용 내역 열기</button><button id="teacher-lv4-process-open" class="secondary small" type="button">Lv4 아이템 처리</button>';
$('teacher-dialog').querySelector('.teacher-footer').before(lv4TeacherSection);
let activeItemsRevision=0;
function clearTeacherActiveItems(){
  activeItemsRevision++;
  $('teacher-active-items').replaceChildren();
  $('teacher-active-empty').hidden=false;
  $('teacher-active-empty').textContent='펼치면 현재 사용 중인 아이템을 불러와요.';
}
async function loadTeacherActiveItems(){
  const revision=++activeItemsRevision,list=$('teacher-active-items'),empty=$('teacher-active-empty');
  const originToken=sessionToken,originSelfId=selfId,originRoomCode=room?.code;
  empty.textContent='불러오는 중이에요.';empty.hidden=false;list.replaceChildren();
  try{
    const {rows=[]}=await request('item:teacher:active',{});
    if(revision!==activeItemsRevision||sessionToken!==originToken||selfId!==originSelfId||room?.code!==originRoomCode)return;
    for(const row of rows){
      const item=itemOf(row.itemId),li=document.createElement('li');
      const minutes=Math.max(0,Math.ceil((Number(row.until)-Date.now())/60000));
      const remain=row.until==null?'종료 전까지':`${Math.floor(minutes/1440)}일 : ${String(Math.floor(minutes/60)%24).padStart(2,'0')}시 : ${String(minutes%60).padStart(2,'0')}분 남음`;
      li.textContent=`${row.icon||item?.icon||'✦'} ${row.nickname} · ${item?.name||row.label||row.itemId} · ${remain}`;
      list.append(li);
    }
    empty.textContent='현재 사용 중인 아이템이 없어요.';empty.hidden=!!rows.length;
  }catch(error){if(revision===activeItemsRevision&&sessionToken===originToken&&selfId===originSelfId&&room?.code===originRoomCode)empty.textContent=error?.message||'아이템 목록을 불러오지 못했어요.';}
}
$('teacher-active-refresh').onclick=()=>{void loadTeacherActiveItems();};
$('teacher-lv4-item-open').onclick=()=>{
  const section=$('teacher-dialog').querySelector('.item-log-panel'),toggle=section.querySelector('.teacher-tool-toggle');
  if(toggle?.getAttribute('aria-expanded')!=='true')toggle?.click();
  section.scrollIntoView({block:'nearest'});
};
$('teacher-lv4-process-open').onclick=()=>{$('teacher-dialog').close();void lv4UI.openTeacher();};
const taskTeacherSection=document.createElement('section');taskTeacherSection.id='teacher-assignment-activity';taskTeacherSection.innerHTML='<h3>과제 제출 확인</h3><button id="teacher-tasks-open" class="secondary" type="button">과제별서고 열기</button>';$('teacher-dialog').querySelector('.teacher-footer').before(taskTeacherSection);
$('teacher-tasks-open').onclick=()=>{$('teacher-dialog').close();assignmentUI.open();};
const activityBadge=document.createElement('span');activityBadge.id='teacher-activity-new';activityBadge.className='teacher-tool-new';activityBadge.textContent='NEW';activityBadge.hidden=true;$('teacher-tools').append(activityBadge);
// 선생님 도구 항목 전체를 클릭해 펼치고, 오른쪽 글자로 현재 동작을 보여 줍니다.
for(const [index,section] of [...$('teacher-dialog').querySelectorAll(':scope > section'),...constellationTeacherSections].entries()){
  const heading=section.querySelector(':scope > h3');
  if(!heading)continue;
  const button=document.createElement('button');
  button.type='button';button.className='teacher-tool-toggle';
  button.setAttribute('aria-expanded','false');
  const label=heading.textContent.trim().replace(/^[\u2460-\u2473]\s*/u,'');
  button.setAttribute('aria-label',label);
  const title=document.createElement('span');title.className='teacher-tool-title';title.textContent=label;
  const indicator=document.createElement('span');indicator.className='teacher-tool-indicator';indicator.setAttribute('aria-hidden','true');indicator.textContent='펼치기';
  button.append(title,indicator);
  if(section===constellationTeacherSection){
    button.id='teacher-constellation-toggle';
  }
  const panel=document.createElement('div');panel.className='teacher-tool-content';panel.id=`teacher-tool-content-${index+1}`;panel.hidden=true;
  button.setAttribute('aria-controls',panel.id);
  const headingRow=document.createElement('h3');headingRow.className='teacher-tool-heading';headingRow.append(button);
  heading.replaceWith(headingRow);headingRow.after(panel);
  for(const child of [...section.children])if(child!==headingRow&&child!==panel)panel.append(child);
  button.onclick=()=>{const expanded=button.getAttribute('aria-expanded')==='true';button.setAttribute('aria-expanded',String(!expanded));indicator.textContent=expanded?'펼치기':'접기';panel.hidden=expanded;if(section===lv4TeacherSection&&!expanded)void loadTeacherActiveItems();};
  const category=section===taskTeacherSection?'tasks':section.classList.contains('black-star-tools')?'warnings':section.classList.contains('item-log-panel')||section===lv4TeacherSection?'items':section.id==='proposals-panel'?'proposals':section===constellationTeacherSection?'constellations':null;
  if(category)teacherUpdates.bind(category,button);
}
$('teacher-tools').onclick=()=>{updateShardsTargetOptions();renderTeacherPiscesPairs();renderTeacherSwanCampaigns();renderTeacherCrownPriorities();$('shards-feedback').textContent='';stop();$('teacher-dialog').showModal();};
$('campaign-sign-close').onclick=()=>$('campaign-sign-dialog').close();
$('teacher-close').onclick=()=>$('teacher-dialog').close();
$('teacher-leave').onclick=()=>{$('teacher-dialog').close();$('leave').click();};
$('teacher-dialog').addEventListener('close',()=>$('world').focus());
let resourceCatalogRevision=0;
$('resource-kind').onchange=async()=>{
  const revision=++resourceCatalogRevision,kind=$('resource-kind').value,isRecipe=kind==='recipe';
  $('resource-amount-label').textContent=isRecipe?'어떤 것':'몇 개';$('resource-amount-label').htmlFor=isRecipe?'shards-recipe':'shards-amount';
  $('shards-amount').hidden=isRecipe;$('shards-recipe').hidden=!isRecipe;$('shards-amount').min=kind==='starShards'?'-999':'1';
  $('shards-amount').max=kind==='cosmicEnergy'?'1000000':'9999';if(kind!=='starShards'&&Number($('shards-amount').value)<1)$('shards-amount').value='1';
  $('resource-hint').textContent=isRecipe?'선택한 조합법 아이템을 1개씩 지급해요. 가방에서 사용하면 조합법이 등록돼요.':kind==='starShards'?'별 파편은 음수를 적으면 거두어요.':'선택한 학생에게 우주에너지를 지급해요.';
  if(!isRecipe){$('shards-give').disabled=false;return;}
  $('shards-recipe').replaceChildren(new Option('조합법을 불러오는 중…',''));$('shards-give').disabled=true;
  try{const result=await request('teacher:resources:catalog',{});if(revision!==resourceCatalogRevision)return;const recipes=result.catalog.filter(item=>item.mode==='recipe').sort((a,b)=>a.level-b.level||a.name.localeCompare(b.name,'ko'));
    $('shards-recipe').replaceChildren(...recipes.map(item=>new Option('LV'+item.level+' · '+item.name,item.id)));if(!recipes.length)$('shards-recipe').append(new Option('지급 가능한 조합법이 없어요.',''));$('shards-give').disabled=!recipes.length;
  }catch(e){if(revision===resourceCatalogRevision){$('shards-feedback').textContent=e.message;$('shards-recipe').replaceChildren(new Option('불러오지 못했어요. 다시 선택해 주세요.',''));}}
};
$('shards-give').onclick=async()=>{
  if($('shards-give').disabled)return;
  const playerId=$('shards-target').value,amount=Number($('shards-amount').value),kind=$('resource-kind').value;
  $('shards-give').disabled=true;$('shards-feedback').textContent='';
  // 모달 뒤에 가려지는 토스트 대신 지급 버튼 옆에도 서버 처리 결과를 남깁니다.
  try{
    if(kind==='starShards')await request('shards:give',{playerId,amount});
    else{const playerIds=playerId==='all'?room.players.filter(p=>p.role==='student').map(p=>p.id):[playerId];
      const payload=kind==='recipe'?{items:[{id:$('shards-recipe').value,quantity:1}]}:{[kind]:amount};
      await request('teacher:resources:grant',{playerIds,...payload});}
    const message=kind==='starShards'&&amount<0?'별 파편을 거두었습니다.':'지급되었습니다';$('shards-feedback').textContent=message;toast(message);}
  catch(e){$('shards-feedback').textContent=e.message;toast(e.message);}
  finally{$('shards-give').disabled=false;}
};
$('pin-save').onclick=async()=>{
  const pin=$('reset-pin').value;
  if(!validStudentPassword(pin)){toast(STUDENT_PASSWORD_HINT);return;}
  try{await request('student:pin:set',{playerId:$('pin-target').value,pin});$('reset-pin').value='';toast('학생 비밀번호를 바꿨어요.');}
  catch(e){toast(e.message);}
};
function myShards(){return room?.players.find(p=>p.id===selfId)?.starShards||0;}
function myInventory(){return room?.players.find(p=>p.id===selfId)?.inventory||[];}
function updateShopShards(){renderWallet($('shop-shards'),room?.players.find(p=>p.id===selfId));}
// 목록을 다시 그릴 때 입력 중인 수량과 스크롤 위치를 유지합니다.
function rerenderList(list,build){
  const prev=new Map([...list.querySelectorAll('li.item')].map(li=>[li.dataset.itemId,li.querySelector('.qty')?.value]));
  const top=list.scrollTop;
  list.replaceChildren(...build());
  for(const li of list.querySelectorAll('li.item')){const q=li.querySelector('.qty');if(q&&prev.has(li.dataset.itemId)){q.value=prev.get(li.dataset.itemId);q.dispatchEvent(new Event('input'));}}
  list.scrollTop=top;
}
function setShopTab(tab){
  $('shop-tab-buy').classList.toggle('selected',tab==='buy');$('shop-tab-buy').setAttribute('aria-selected',String(tab==='buy'));
  $('shop-tab-sell').classList.toggle('selected',tab==='sell');$('shop-tab-sell').setAttribute('aria-selected',String(tab==='sell'));
  $('shop-buy-list').hidden=tab!=='buy';$('shop-sell-list').hidden=tab!=='sell';
  $('shop-level-tabs').hidden=tab!=='buy';
  $('shop-buy-empty').hidden=tab!=='buy'||$('shop-buy-list').children.length>0;
  $('shop-sell-empty').hidden=tab!=='sell'||myInventory().length>0;
}
$('shop-tab-buy').onclick=()=>setShopTab('buy');$('shop-tab-sell').onclick=()=>setShopTab('sell');
function shopQty(input){const q=Math.max(1,Math.min(10,Math.round(Number(input.value))||1));input.value=String(q);return q;}
let shopLevel=1;
const shopItemLevel=item=>item.level??1;
function updateShopLevels(){
  if(shopLevel>myLevel())shopLevel=1;
  for(const button of $('shop-level-tabs').querySelectorAll('[role="tab"]')){
    const level=Number(button.dataset.shopLevel),active=level===shopLevel;
    button.disabled=level>myLevel();button.title=button.disabled?'LV'+level+'부터 열려요.':'';
    button.classList.toggle('selected',active);button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1;
  }
}
function setShopLevel(level){if(level>myLevel())return;shopLevel=level;renderShopBuyList();}
for(const button of $('shop-level-tabs').querySelectorAll('[role="tab"]')){
  button.onclick=()=>setShopLevel(Number(button.dataset.shopLevel));
  button.onkeydown=event=>{
    const tabs=[...$('shop-level-tabs').querySelectorAll('[role="tab"]')].filter(tab=>!tab.disabled);const index=tabs.indexOf(button);
    const next=event.key==='ArrowRight'||event.key==='ArrowDown'?tabs[(index+1)%tabs.length]:event.key==='ArrowLeft'||event.key==='ArrowUp'?tabs[(index+tabs.length-1)%tabs.length]:event.key==='Home'?tabs[0]:event.key==='End'?tabs.at(-1):null;
    if(next){event.preventDefault();next.focus();setShopLevel(Number(next.dataset.shopLevel));}
  };
}
function applyShopAck(reply){
  const me=room?.players.find(p=>p.id===selfId);
  if(me){me.starShards=reply.starShards;me.inventory=reply.inventory;}
  if(reply.shopDiscounts)room.shopDiscounts=reply.shopDiscounts;
  renderWallet($('bag-currency'),me,{shardsId:'self-shards',energyId:'self-energy'});
  shopSig=shopSignature();
  updateShopShards();renderShopBuyList();renderShopSellList();renderBag(reply.inventory);
}
function renderShopBuyList(){
  updateShopLevels();
  const me=room?.players.find(p=>p.id===selfId),shards=myShards(),teacher=me?.role==='teacher';
  const items=SHOP.items.filter(item=>!item.shopHidden&&shopItemLevel(item)===shopLevel&&(teacher||item.forSale!==false||item.pricePending===true||[2,3,4].includes(item.level)));
  $('shop-buy-empty').hidden=$('shop-buy-list').hidden||items.length>0;
  rerenderList($('shop-buy-list'),()=>items.map(item=>{
    const li=document.createElement('li');li.className='item';li.dataset.itemId=item.id;
    if(item.art)li.classList.add('ppt-card');
    const icon=document.createElement('div');icon.className='shop-item-picture';
    const picture=document.createElement('div');picture.className='bag-item-icon';picture.append(itemVisual(item));
    const badge=document.createElement('span');badge.className='bag-item-level';badge.textContent='Lv'+shopItemLevel(item);picture.append(badge);
    const details=document.createElement('button');details.type='button';details.className='small secondary item-info';details.textContent='정보보기';details.onclick=async()=>{details.disabled=true;try{const {hints=[]}=await request('shop:item-hints',{itemId:item.id});if(details.isConnected&&$('shop-dialog').open)openItemInfo(item,hints);}catch(error){if(details.isConnected&&$('shop-dialog').open){openItemInfo(item);toast('조합 힌트를 불러오지 못했어요. '+error.message);}}finally{details.disabled=false;}};
    icon.append(picture,details);
    const info=document.createElement('div');info.className='info';
    const name=document.createElement('strong');name.textContent=item.name;
    const desc=document.createElement('p');desc.className='bag-flavor';desc.textContent=itemFlavor(item);
    info.append(name,desc);
    const row=document.createElement('div');row.className='item-actions';
    if(shopItemLevel(item)>=2&&shopItemLevel(item)<=4&&!teacher){
      const obtain=document.createElement('p');obtain.className='muted';obtain.textContent='별빛 조합기로 만들 수 있어요.';
      info.append(obtain);li.append(icon,info);return li;
    }
    if(item.pricePending===true&&item.forSale===false&&!teacher){
      const pending=document.createElement('span');pending.className='price';pending.textContent='가격 준비 중';
      const buy=document.createElement('button');buy.type='button';buy.className='small primary buy';buy.dataset.itemId=item.id;buy.textContent='가격 준비 중';buy.disabled=true;
      row.append(pending,buy);li.append(icon,info,row);return li;
    }
    const discounts=room?.shopDiscounts?.[item.id]||0;
    const price=document.createElement('span');price.className='price';
    const qty=document.createElement('input');qty.type='number';qty.min='1';qty.max='10';qty.value='1';qty.className='qty';qty.setAttribute('aria-label','수량');
    const buy=document.createElement('button');buy.type='button';buy.className='small primary buy';buy.dataset.itemId=item.id;buy.textContent='사기';
    const updatePrice=()=>{
      const quote=teacher?{cost:0,discounted:0}:discountedPurchase(item.price,shopQty(qty),discounts);
      const cost=shardCost(me,quote.cost);
      price.textContent=hasUnlimitedShards(me)?(teacher?'교사 무료':'마스터 무제한')+' · 합계 ★ 0':'합계 ★ '+quote.cost+(quote.discounted?' · 반값 할인 '+quote.discounted+'개':'');
      buy.disabled=shards<cost;buy.title=buy.disabled?'별 파편이 부족해요.':'';
    };
    qty.oninput=updatePrice;updatePrice();
    buy.onclick=async()=>{
      const quantity=shopQty(qty);
      try{
        const reply=await request('shop:buy',{itemId:item.id,quantity});
        toast(item.name+(quantity>1?' '+quantity+'개':'')+'를 구매했습니다');
        audio.playSfx('shop-buy');applyShopAck(reply);
      }catch(e){toast(e.message);}
    };
    row.append(price,qty,buy);li.append(icon,info,row);
    return li;
  }));
}
function renderShopSellList(){
  const inv=myInventory(),sellTabActive=!$('shop-sell-list').hidden;
  $('shop-sell-empty').hidden=inv.length>0||!sellTabActive;
  rerenderList($('shop-sell-list'),()=>inv.map(entry=>{
    const item=itemOf(entry.id);if(!item)return null;
    const li=document.createElement('li');li.className='item';li.dataset.itemId=item.id;
    const icon=itemVisual(item);
    const info=document.createElement('div');info.className='info';
    const name=document.createElement('strong');name.textContent=item.name;
    const level=document.createElement('span');level.className='shop-level-badge';level.textContent='LV'+shopItemLevel(item);name.append(level);
    const count=document.createElement('p');count.className='muted';count.textContent='가진 개수 '+entry.quantity;
    info.append(name,count);
    const row=document.createElement('div');row.className='item-actions';
    const unitPrice=sellPrice(item),pairOnly=item.level===1&&item.price===1;
    const price=document.createElement('span');price.className='price';price.textContent=unitPrice===null?'가격 준비 중':pairOnly?'2개 묶음 ★ 1':'1개 ★ '+unitPrice;
    const qty=document.createElement('input');qty.type='number';qty.min='1';qty.max='10';qty.value='1';qty.className='qty';qty.setAttribute('aria-label','수량');
    const sell=document.createElement('button');sell.type='button';sell.className='small secondary sell';sell.dataset.itemId=item.id;sell.textContent='팔기';
    sell.disabled=unitPrice===null||(pairOnly&&entry.quantity<2);
    if(pairOnly){qty.min='2';qty.step='2';qty.value='2';}
    sell.onclick=async()=>{
      const quantity=shopQty(qty);
      if(sellQuote(item,quantity).error){toast(pairOnly?'2개씩 묶어 팔아주세요.':'이 아이템의 판매 가격은 준비 중이에요.');return;}
      try{
        const reply=await request('shop:sell',{itemId:item.id,quantity});
        toast(item.name+' '+quantity+'개를 팔았어요. 별 파편 ★ '+formatShards({...room?.players.find(p=>p.id===selfId),starShards:reply.starShards}));
        audio.playSfx('shop-sell');applyShopAck(reply);
      }catch(e){toast(e.message);}
    };
    row.append(price,qty,sell);li.append(icon,info,row);
    return li;
  }).filter(Boolean));
}
pinDialogHeader($('shop-dialog'));
function openShopDialog(){
  shopSig=shopSignature();setShopLevel(1);setShopTab('buy');updateShopShards();renderShopBuyList();renderShopSellList();
  stop();$('shop-dialog').showModal();
}
$('shop-close').onclick=()=>$('shop-dialog').close();
$('shop-dialog').addEventListener('close',()=>$('world').focus());
const fmtTime=ms=>{const d=new Date(ms);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');};
function addChatMessage(msg){
  $('chat-empty').hidden=true;
  const li=document.createElement('li');li.dataset.messageId=msg.id;
  if(['map','department','direct'].includes(msg.channel))li.classList.add('channel-'+msg.channel);
  if(msg.role==='system')li.classList.add('system');
  if(msg.playerId===selfId&&msg.role!=='system')li.classList.add('mine');
  if(msg.flagged)li.classList.add('flagged');
  if(msg.private)li.classList.add('private');
  const who=document.createElement('span');who.className='who';
  who.textContent=msg.role==='system'?'안내':msg.role==='teacher'?'선생님':msg.nickname;
  const text=document.createElement('span');text.className='text';text.textContent=msg.text;
  const time=document.createElement('span');time.className='time';time.textContent=fmtTime(msg.at);
  li.append(who,text,time);
  if(msg.flagged){const badge=document.createElement('span');badge.className='badge';badge.textContent='순화됨';li.append(badge);}
  if(msg.private){const badge=document.createElement('span');badge.className='badge private-badge';badge.textContent='나에게만';li.append(badge);}
  $('chat-log').append(li);
  while($('chat-log').children.length>200)$('chat-log').firstElementChild.remove();

}
function clearChat(){$('chat-log').replaceChildren();$('chat-empty').hidden=false;}
function enter(result,fromForm=false){
  explanationMode.enter(result,fromForm);
  showReconnect(false);
  arcade.setConnected(true);
  clearTeacherActiveItems();
  social.reset();selfId=result.selfId;saveToken(result.token,result.room.players.find(p=>p.id===result.selfId)?.role);updateRoom(result.room);$('lobby').hidden=true;
  $('menu-dialog').prepend($('connection'));
  $('room-badge').hidden=false;$('leave').hidden=false;$('chat-panel').hidden=false;
  $('crew-button').hidden=false;
  social.seed(result.chat?.messages);
  document.body.classList.add('joined');updateControlAlignment();$('world').focus();$('form-message').textContent='';
  $('interact-prompt').hidden=true;$('interior-decorate').hidden=true;if($('planet-dialog').open)$('planet-dialog').close();
  if($('planet-create-dialog').open)$('planet-create-dialog').close();
  if($('planet-move-dialog').open)$('planet-move-dialog').close();if(placing||movingPlanetId)stopPlacement();
  marketUI.reset();auxiliarySkills.reset();selectedSlotId=null;
  if($('use-dialog').open)$('use-dialog').close();
}
function reset(message){
  tapMove.cancel();tapStart=null;closeMobileFunctions();
  lifeStarUI.reset();
  arcade.reset();
  showReconnect(false);classroomHelp.reset();teacherUpdates.reset();mouseAim=null;aimMap=null;
  clearTeacherActiveItems();
  resourceCatalogRevision++;$('resource-kind').value='starShards';$('resource-kind').onchange();
  bossDialogueUI.reset();
  truthCreatorBlueUI.reset();
  recipeBook.reset();
  holdings.reset();
  characterSkills.reset();constellationAbility.reset();ariesSleepUI.reset();cancerDuelUI.reset();cetusUI.reset();
  craftingUI.reset();
  cozyActivities.reset();starArchive.reset();artStudio.reset();darkCardReads.clear();
  huntingTime.reset();
  energyShopUI.reset();lv4UI.reset();
  inventoryPages.reset();
  vitals.reset();
  studentReminders.reset();
  teacherGhost.reset();
  accounts.reset();explanationMode.reset();
  tutorial.reset();tutorialButton.hidden=true;
  clearStudentAccountPins();
  universe.reset();world.setViewLevel(0);
  social.reset();partyUI.reset();document.querySelector('.top-right').append($('connection'));
  stop();audio.playBgm('lobby');selfId=null;room=null;starRecordPlanetPrompt=null;forgottenNamesPrompt=false;forgottenNamesCastId=null;forgottenNameDraftCastId=null;if(forgottenNamesExpiryTimer)clearTimeout(forgottenNamesExpiryTimer);forgottenNamesExpiryTimer=null;saveToken(null);world.setRoom(null,null);
  $('lobby').hidden=false;showLobbyChoice(false);$('room-badge').hidden=true;$('leave').hidden=true;$('chat-panel').hidden=true;
  $('crew-button').hidden=true;$('teacher-tools').hidden=true;$('teacher-badge').hidden=true;
  teacherInventory.update();
  teacherCardCatalog.reset();
  $('players').replaceChildren();$('player-count').textContent=`0 / ${RULES.maxPlayers}`;$('crew-count').textContent=`0 / ${RULES.maxPlayers}`;$('crew-empty').hidden=false;
  clearChat();$('chat-input').value='';updateChatCount();$('chat-feedback').textContent='';$('chat-input').disabled=false;$('chat-input').placeholder='친구들에게 말해요 (Enter)';
  $('room-title').textContent='우리들의 우주 광장';$('self-name').textContent='나의 소행성';
  $('self-description').textContent='교실에 입장하면 내 소행성의 정보를 볼 수 있어요.';
  $('self-department').textContent='아직 소속 행성이 없어요. 행성 가까이 가서 F를 눌러보세요.';
  renderWallet($('bag-currency'),null,{shardsId:'self-shards',energyId:'self-energy'});$('bag-currency').hidden=false;
  statuses.update(null);$('self-attack-power').textContent='공격력 · 설정 예정';
  statusDock.update(null);
  $('self-effects').replaceChildren(Object.assign(document.createElement('li'),{className:'muted',textContent:'지금은 특별한 효과가 없어요.'}));
  $('self-level').textContent='LV 1 ★';$('card-foot').textContent='';
  $('self-form-name').textContent='소행성';
  $('self-constellation-type').hidden=true;$('self-constellation-type').textContent='';
  if($('ability-dialog').open)$('ability-dialog').close();
  $('avatar-card').style.removeProperty('--card-accent');$('avatar-card').classList.remove('teacher-card');
  {const portrait=$('avatar-portrait');portrait.getContext('2d').clearRect(0,0,portrait.width,portrait.height);}
  renderEquipmentSlots(null);if($('equipment-dialog').open)$('equipment-dialog').close();
  objectUpdates.reset();world.setObjectUpdates(new Set());
  $('self-proposal').hidden=true;$('proposals-empty').hidden=false;$('proposals').replaceChildren();lastProposalCount=0;$('pin-panel').hidden=true;$('reset-pin').value='';
  $('planet-exit').hidden=true;$('planet-new').hidden=true;$('planet-info').hidden=true;$('interact-prompt').hidden=true;$('interior-decorate').hidden=true;$('map-caption').textContent='✦ 같은 교실의 친구들과 함께하는 공간';
  selectedSlotId=null;$('bag-list').replaceChildren();$('bag-empty').hidden=false;$('bag-detail').textContent='칸을 눌러 물건을 살펴봐요.';
  $('shop-buy-list').replaceChildren();$('shop-sell-list').replaceChildren();$('shop-sell-empty').hidden=true;
  $('item-log').replaceChildren();$('item-log-empty').hidden=false;
  marketUI.reset();auxiliarySkills.reset();useItem=null;
  if(placing)stopPlacement();
  document.body.classList.remove('joined');$('form-message').textContent=message||'';
  departmentWork.reset();
  rulesUI.reset();
  warningUI.reset();mailboxUI.reset();
  interiorDecor.reset();
  duelArcade.reset();
  cultureLibrary.reset();
  historyLibrary.reset();
  scienceLibrary.reset();
  evolutionUI.reset();growthUI.reset();
  if($('leave-dialog').open)$('leave-dialog').close();
  if($('planet-dialog').open)$('planet-dialog').close();
  if($('planet-move-dialog').open)$('planet-move-dialog').close();
  if($('planet-create-dialog').open)$('planet-create-dialog').close();
  if($('crew-dialog').open)$('crew-dialog').close();
  if($('teacher-dialog').open)$('teacher-dialog').close();
  if($('shop-dialog').open)$('shop-dialog').close();
  if($('use-dialog').open)$('use-dialog').close();

}
async function submit(event,handler){
  event.preventDefault();if(busy)return;busy=true;controls();$('form-message').textContent='';
  try{await accounts.ready;const result=await handler();enter(result,mode==='student');accounts.entered(result,{login:mode==='student'});tutorial.startIfNeeded(result);}catch(e){$('form-message').textContent=e.message==='operation has timed out'?'응답이 늦어지고 있어요. 연결 상태를 확인해주세요.':e.message;}
  finally{busy=false;controls();}
}
$('student-form').onsubmit=e=>submit(e,async()=>{accounts.checkLink();const result=await request('room:join',{code:$('join-code').value,nickname:$('nickname').value,pin:$('student-pin').value});$('student-pin').value='';return result;});
$('teacher-resume').onclick=e=>submit(e,()=>request('session:resume',{token:teacherResumeToken}));
$('teacher-form').onsubmit=e=>submit(e,async()=>{
  const teacherKey=$('teacher-key').value;
  if(classMode==='open')return request('room:open',{teacherKey,code:$('open-code').value});
  if(classMode!=='new')throw new Error('교실 방식을 먼저 골라주세요.');
  const managed=!$('student-setup-fields').disabled;
  const studentAccounts=managed?[...$('student-account-rows').children].map(row=>({
    nickname:row.querySelector('.student-account-name').value.trim(),pin:row.querySelector('.student-account-pin').value
  })):null;
  const allowedNames=managed?studentAccounts.map(account=>account.nickname):$('allowed-names').value.split(/[,\n]/).map(s=>s.trim()).filter(Boolean);
  const result=await request('room:create',{teacherKey,title:$('class-title').value,allowedNames,
    ...(managed?{studentAccounts}:{}),seedPlanets:$('seed-planets').checked});
  if(managed)clearStudentAccountPins();
  return result;
});
$('saved-classes-button').onclick=async()=>{
  const teacherKey=$('teacher-key').value;
  if(!teacherKey){toast('선생님 접속 코드를 먼저 입력해 주세요.');return;}
  try{
    const result=await request('room:list',{teacherKey}),select=$('saved-classes');
    select.replaceChildren(...(result.classes||[]).map(c=>{const option=document.createElement('option');option.value=c.code;option.textContent=c.title+' · '+c.code+(c.open?' · 열림':'');return option;}));
    select.hidden=!result.classes?.length;
    if(result.classes?.length){$('open-code').value=result.classes[0].code;select.onchange=()=>{$('open-code').value=select.value;};}
    else toast('아직 저장된 교실이 없어요. 관리자에게 교실 개설을 요청해 주세요.');
  }catch(e){toast(e.message);}
};
socket.on('connect',async()=>{
  $('connection').textContent='우주와 연결되었어요';$('connection').classList.add('is-connected');controls();
  // 새로 연 화면은 먼저 학생/선생님 선택을 보여 주고, 플레이 중 끊긴 연결만 복구합니다.
  if(selfId&&sessionToken)await resumeExistingSession();
});
socket.on('connect_error',()=>{if(selfId)showReconnect(true);finishReconnectAttempt?.();$('connection').textContent='서버 연결을 기다리는 중…';$('connection').classList.remove('is-connected');controls();});
socket.on('planet:mailbox:changed',()=>mailboxUI.refresh());
socket.on('combat:boss-defeated',event=>bossDialogueUI.receive(event));
socket.on('disconnect',()=>{tapMove.cancel();tapStart=null;lifeStarUI.reset();arcade.setConnected(false);truthCreatorBlueUI.reset();huntingTime.pause();if(selfId)showReconnect(true);finishReconnectAttempt?.();bossDialogueUI.reset();held.clear();touch={x:0,y:0};mouseAim=null;$('connection').textContent='다시 연결 중… 60초 안에 돌아올 수 있어요';$('connection').classList.remove('is-connected');controls();});
socket.on('hunting:state',data=>{if(selfId)huntingTime.update(data);});
socket.on('room:state',data=>{if(selfId){updateRoom(data);duelArcade.update();}});
socket.on('cancer-duel:result',data=>{if(selfId)cancerDuelUI.result(data);});
socket.on('combat:damage-numbers',data=>{if(selfId)world.damageNumbers(data);});
socket.on('combat:projectile-end',data=>{if(selfId)world.projectileEnd(data);});
socket.on('combat:hercules-burst',data=>{if(selfId)world.herculesBurst(data);});
socket.on('combat:corona-fall',data=>{if(selfId)world.coronaFall(data);});
socket.on('combat:leo-roar',data=>{if(selfId)world.leoRoar(data);});
socket.on('combat:hit',data=>{if(selfId){world.hit(data);if(data.playerId!==selfId)audio.playSfx('constellation',{key:String(data.kind||'').includes('skill')?'e':'q',constellationId:room?.players.find(p=>p.id===data.playerId)?.avatar?.constellationId});}});
socket.on('sagittarius:effect',data=>{if(selfId)world.sagittariusEffect(data);});
socket.on('combat:player-hit',data=>{if(selfId)world.playerHit(data);});
socket.on('combat:monster-hit',data=>{if(selfId){world.monsterHit(data);if(!data.noEffect)audio.playSfx('monster-attack',{monsterId:data.monsterId});}});
socket.on('combat:water-pulse',data=>{if(selfId)world.waterPulse(data);});
socket.on('combat:recovered',data=>{if(selfId){stop();toast(data.message);}});
socket.on('life-star:complete',()=>{if(selfId)toast('체력과 마나가 가득 찼어요!');});
socket.on('combat:infinite-energy',({effect,attackPower})=>{
  const me=room?.players.find(p=>p.id===selfId);
  if(!me)return;
  me.effects=(me.effects||[]).filter(e=>e.statusId!=='infinite-energy');
  if(effect)me.effects.push({...effect,until:Date.now()+effect.remainingMs});
  me.combat={...me.combat,attackPower};
  $('self-attack-power').textContent='공격력 · '+(attackPower??'LV2부터 사용');
  renderSelfEffects(me);
});
socket.on('combat:vitals',data=>{
  const player=room?.players.find(p=>p.id===data.playerId);if(!player)return;
  player.vitals=data.vitals;
  partyUI.update();
  if(player.id===selfId){vitals.update(data.vitals);if(data.vitals?.defeated){stop();toast('체력이 다했어요. 잠시 쉬며 회복해요.');}}
});
socket.on('world:positions',data=>{if(selfId){const localMap=!data.mapId||data.mapId===world.currentMapId();if(data.truthCreator){if(room)room.truthCreator=data.truthCreator;truthCreatorUI.update(data.truthCreator);}if(data.darkStar){if(room)room.darkStar=data.darkStar;darkStarUI.update(data.darkStar);}if(data.forgottenConstellation){if(room)room.forgottenConstellation=data.forgottenConstellation;forgottenUI.update(data.forgottenConstellation);}if(data.starRecord){if(room)room.starRecord=data.starRecord;starRecordUI.update(data.starRecord);}if(data.serena){const previous=serenaWorldState?.state;serenaWorldState=data.serena;if(room)room.serena=data.serena;serenaUI.update(data.serena);const mapId=room?.players.find(p=>p.id===selfId)?.mapId;if(mapId&&previous!==data.serena.state)updateBgm(mapId,data.serena);}const prompt=localMap?data.monsters?.find(m=>m.typeId==='star-record')?.starRecordEffects?.challenge?.prompts?.find(p=>p.playerId===selfId)?.planet||null:starRecordPlanetPrompt;const namesData=Array.isArray(data.monsters)?(localMap&&room?.players.find(p=>p.id===selfId)?.mapId==='sleeping-stars-3'?data.monsters.find(m=>m.typeId==='forgotten-constellation')?.constellationNames:null):undefined;const names=namesData===undefined?forgottenNamesPrompt:syncForgottenNamesPrompt(namesData);if(prompt!==starRecordPlanetPrompt||names!==forgottenNamesPrompt){starRecordPlanetPrompt=prompt;forgottenNamesPrompt=names;updateChatUI(room?.players.find(p=>p.id===selfId),room?.players.find(p=>p.id===selfId)?.role==='teacher');}world.positions(data);world.monsters(data);if(localMap)truthCreatorBlueUI.sync(data.monsters,room?.players.find(p=>p.id===selfId));if(localMap&&data.sagittarius){world.sagittariusState(data.sagittarius);combatControls.sync(data.sagittarius);}universe.positions(data);for(const [id,x,y] of data.positions||[]){const p=room?.players.find(p=>p.id===id);if(p){p.x=x;p.y=y;}}marketUI.update();}});
socket.on('energy:drops',data=>{if(selfId&&room){room.energyDrops=data.drops||[];world.energyDrops(data);}});
socket.on('room:closed',data=>reset(data.message));
socket.on('item:notice',data=>{if(selfId)toast(data.text);});
// 서버에서 대화 범위에 맞게 전달한 메시지만 말풍선으로 표시합니다.
// 1:1·부서 대화는 원래 수신자 화면에서만 그려지며 다른 친구에게 전파하지 않습니다.
socket.on('chat:message',msg=>{if(!selfId)return;social.receive(msg);if(msg.playerId&&['map','department','direct'].includes(msg.channel))world.say(msg.playerId,msg.text);});
socket.on('chat:cleared',()=>{if(selfId)social.clear();});
function updateChatCount(){
  const input=$('chat-input');
  input.value=Array.from(input.value).slice(0,CHAT.maxLength).join('');
  $('chat-count').textContent=Array.from(input.value).length+' / '+CHAT.maxLength+'자';
}
// 한글 조합 중에는 자르지 않고 조합이 끝난 뒤 제한합니다. 이모지도 한 글자로 셉니다.
$('chat-input').addEventListener('input',e=>{if($('chat-input').value&&forgottenNamesPrompt&&social.scope().channel==='map')forgottenNameDraftCastId=forgottenNamesCastId;else if(!$('chat-input').value)forgottenNameDraftCastId=null;if(!e.isComposing)updateChatCount();});
$('chat-input').addEventListener('compositionend',updateChatCount);
$('chat-form').onsubmit=async e=>{
  e.preventDefault();const text=$('chat-input').value.trim();if(!text||chatBusy||social.scope().channel==='system')return;
  if(Array.from(text).length>CHAT.maxLength){$('chat-feedback').textContent='채팅은 1~100자로 입력해주세요.';return;}
  $('chat-feedback').textContent='';
  chatBusy=true;$('chat-send').disabled=true;
  try{const result=await request('chat:send',{text,...social.scope(),...(social.scope().channel==='map'&&forgottenNameDraftCastId?{constellationNameCastId:forgottenNameDraftCastId}:{})});$('chat-input').value='';forgottenNameDraftCastId=null;updateChatCount();if(result.starRecordAnswer)toast('별 기록을 맞혔어요!');if(result.constellationNameAnswer==='expired')toast('이름 맞히기 시간이 끝났어요.');else if(result.constellationNameAnswer==='correct')toast('이름을 맞혔어요!');else if(result.constellationNameAnswer==='complete')toast('두 이름을 모두 맞혔어요!');else if(result.constellationNameAnswer==='already')toast('이미 맞힌 이름이에요.');else if(result.constellationNameAnswer==='wrong')toast('아직 이름을 맞히지 못했어요.');}
  catch(err){$('chat-feedback').textContent=err.message;toast(err.message);}
  finally{chatBusy=false;$('chat-send').disabled=$('chat-input').disabled;$('chat-input').focus();}
};
$('chat-toggle').onclick=async()=>{
  const enabled=room?.chat?.enabled!==false;
  try{await request('chat:setEnabled',{enabled:!enabled});}catch(e){toast(e.message);}
};
$('chat-clear').onclick=async()=>{try{await request('chat:clear',{});}catch(e){toast(e.message);}};
$('world').addEventListener('keydown',e=>{if(e.code==='Enter'){e.preventDefault();social.openChat();}});
$('chat-input').addEventListener('keydown',e=>{if(e.code==='Escape'){$('chat-input').blur();$('world').focus();}});
$('copy-code').onclick=async()=>{try{await navigator.clipboard.writeText(room.code);toast('교실 코드를 복사했어요.');}catch{toast('화면의 교실 코드 '+room.code+'를 알려주세요.');}};
$('leave').onclick=()=>{
  stop();const teacher=room?.players.find(p=>p.id===selfId)?.role==='teacher';
  const persistent=room?.persistent===true;
  $('leave-title').textContent=teacher&&persistent?'수업을 마칠까요?':teacher?'모두의 교실을 종료할까요?':'교실에서 나갈까요?';
  $('leave-description').textContent=teacher&&persistent?'저장하고 수업을 마칩니다. 교실 코드와 아이들이 만든 내용은 그대로 유지돼요.':teacher?'모든 친구들이 나가게 되고, 이 교실 코드는 사용할 수 없어요.':'다시 교실 코드로 입장할 수 있어요.';
  if(teacher&&room.unattended){$('leave-title').textContent='선생님 화면에서 나갈까요?';$('leave-description').textContent='학생들은 서버가 켜져 있으면 07~22시에 계속 이용할 수 있어요. 다음에는 기존 교실 열기로 돌아오세요.';}
  $('leave-dialog').showModal();
};
$('stay').onclick=()=>{$('leave-dialog').close();$('world').focus();};
$('confirm-leave').onclick=async()=>{
  try{await request('room:leave',{});reset('다음 여행에서 또 만나요.');}
  catch(e){toast(e.message);}finally{$('leave-dialog').close();}
};
const keys={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],KeyW:[0,-1],KeyS:[0,1],KeyA:[-1,0],KeyD:[1,0]};
function input(){
  if(!selfId||!socket.connected)return;
  let x=touch.x,y=touch.y;for(const code of held){x+=keys[code][0];y+=keys[code][1];}
  if(x||y)tapMove.cancel();
  else if(placing||document.hidden||document.querySelector('dialog:modal'))tapMove.cancel();
  else {const direction=tapMove.steer(room?.players.find(p=>p.id===selfId),performance.now());x=direction.x;y=direction.y;}
  const magnitude=Math.hypot(x,y);if(magnitude>1){x/=magnitude;y/=magnitude;}
  if(x||y||last.x||last.y)socket.volatile.emit('player:input',{x,y});
  last={x,y};
}
function stop(){tapMove.cancel();tapStart=null;held.clear();touch={x:0,y:0};joystick.reset();input();}
window.addEventListener('keydown',e=>{
  if(!selfId||!keys[e.code]||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('dialog:modal')||['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)||e.target.isContentEditable)return;
  if(e.repeat){e.preventDefault();return;}
  e.preventDefault();$('world').focus({preventScroll:true});held.add(e.code);input();
});
window.addEventListener('keyup',e=>{if(keys[e.code]){held.delete(e.code);input();}});
window.addEventListener('blur',stop);
window.addEventListener('game-ui-focus',stop);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
// 네이티브 dialog는 닫히면 열었던 메뉴 버튼으로 초점을 돌립니다.
// 마지막 창이 닫힌 뒤에는 맵으로 복귀해 방향키/Enter가 이전 메뉴를 다시 누르지 않게 합니다.
document.addEventListener('close',e=>{if(e.target.tagName==='DIALOG'&&selfId&&!document.querySelector('dialog:modal'))$('world').focus({preventScroll:true});},true);
$('world').addEventListener('pointerdown',e=>{
  if(e.pointerType!=='touch'&&e.pointerType!=='pen')return;
  if(!e.isPrimary){tapStart=null;tapMove.cancel();return;}
  tapStart={id:e.pointerId,x:e.clientX,y:e.clientY,at:performance.now()};
});
$('world').addEventListener('pointercancel',()=>{tapStart=null;});
$('world').addEventListener('pointerup',e=>{
  const start=tapStart;tapStart=null;
  if(!start||start.id!==e.pointerId||performance.now()-start.at>400||Math.hypot(e.clientX-start.x,e.clientY-start.y)>12||!selfId||!socket.connected||placing||document.querySelector('dialog:modal'))return;
  const point=world.canvasPoint(e),me=room?.players.find(p=>p.id===selfId);
  if(world.currentMapId()===DEPARTMENT_ID&&world.planetAt(point))return;
  closeMobileFunctions();tapMove.start(point,me,performance.now());input();
});
document.addEventListener('pointerdown',e=>{if(e.target.closest('button,input,select,textarea,dialog,[role="button"],#joystick')){tapMove.cancel();if(last.x||last.y)input();}},true);
$('world').addEventListener('click',e=>{
  $('world').focus();
  if(!placing){
    if(world.currentMapId()===DEPARTMENT_ID){
      const planet=world.planetAt(world.canvasPoint(e));
      if(planet)openPlanetDialog(planet.id);
    }
    return;
  }
  const point=world.canvasPoint(e);
  if(movingPlanetId){
    const planet=planetById(movingPlanetId);
    if(!planet){stopPlacement();return;}
    const selected={x:Math.round(point.x),y:Math.round(point.y)};
    // 축소된 광장에서 중심을 클릭할 때 화면 픽셀 반올림으로 미세 이동하지 않게 합니다.
    if(Math.hypot(selected.x-planet.x,selected.y-planet.y)<=6){stopPlacement();toast('현재 위치를 그대로 유지했어요.');return;}
    if(!world.placementOk(selected)){toast('다른 행성과 떨어진 부서행성 광장의 빈자리를 골라주세요.');return;}
    movePoint=selected;world.setPlacement(selected,movingPlanetId);world.setPlacing(false);placing=false;document.body.classList.remove('placing');$('planet-new').textContent='행성 만들기';
    $('planet-move-name').textContent=planet.name+' 행성을 선택한 위치로 옮길까요? 비용은 들지 않아요.';
    $('planet-move-error').textContent='';stop();$('planet-move-dialog').showModal();return;
  }
  world.setPlacement(point);world.setPlacing(false);placing=false;document.body.classList.remove('placing');$('planet-new').textContent='행성 만들기';
  openPlanetCreateDialog(point);
});
for(const button of document.querySelectorAll('[data-dx]')){
  button.addEventListener('pointerdown',e=>{e.preventDefault();touch={x:Number(button.dataset.dx),y:Number(button.dataset.dy)};input();try{button.setPointerCapture(e.pointerId);}catch{}});
  for(const type of ['pointerup','pointercancel','lostpointercapture','pointerleave'])button.addEventListener(type,()=>{touch={x:0,y:0};input();});
  button.addEventListener('contextmenu',e=>e.preventDefault());
}
// 입력 전송 간격은 그대로 두고, 물체 안내만 화면 프레임에 맞춰 카메라를 따라갑니다.
setInterval(input,80);
// 열린 내 정보만 갱신하여 만료된 배지를 통신 대기 없이 없앱니다.
setInterval(()=>{if(!room)return;const me=room.players.find(p=>p.id===selfId);
  if($('avatar-dialog').open)renderSelfEffects(me);else statusDock.update(me);
},1000);
let lastInteractionFrame=-Infinity;
function interactionFrame(time){
  // Only the floating hint is throttled. Key/click handlers resolve nearby()
  // immediately, and the independent 80ms movement input timer is unchanged.
  if(!document.hidden&&time-lastInteractionFrame>=50){updateInteractPrompt();lastInteractionFrame=time;}
  requestAnimationFrame(interactionFrame);
}
requestAnimationFrame(interactionFrame);controls();socket.connect();
