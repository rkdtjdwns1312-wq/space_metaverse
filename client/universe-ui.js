import {onFloatingCliffReady} from './floating-island.js';
import {drawParadiseFloor} from './paradise-floor.js';
import {darkStarMap} from '/shared/dark-star.js';
import {truthCreatorMap,TRUTH_CREATOR,TRUTH_CREATOR_GATE_MESSAGE} from '/shared/truth-creator.js';
import {drawConstellationLine,drawConstellationPoint} from './forgotten-links-art.js';
import {forgottenConstellationMap} from '/shared/forgotten-constellation.js';
import {starRecordMap} from '/shared/star-record.js';
import {serenaMap} from '/shared/serena.js';
import {drawParadiseBackdrop,onParadiseArtReady} from './paradise-art.js';
import {drawPlazaGround} from './plaza-art.js';
import {drawValleyGround} from './valley-art.js';
import {drawOriginArt,ORIGIN_STATUE_RENDER,onOriginArtReady} from './origin-art.js';
import {drawSleepingStarsArt,onSleepingStarsArtReady} from './sleeping-stars-art.js';
import {drawStreetGround,onStreetArtReady} from './street-art.js';
import {drawCozyProp} from './cozy-activities-art.js';
import {drawBlackHoleGround} from './black-hole-art.js';
import {drawInteriorFloor,drawInteriorProp} from './interior-art.js';
import {DEPARTMENT_ART} from './department-art.js';
import {drawPlanetDesign} from '/shared/planet-design.js';
import {prepareMapArt} from './map-art-ready.js';
import {prepareMapPreviewArt} from './map-preview-ready.js';
import {PAINTED_PROPS} from './painted-props.js';
import {mapOf,PLAZA_ID,STREET_ID,GARDEN_ID,VALLEY_ID,ORIGIN_MAPS,UNIVERSE_MAP_LAYOUT,STATIC_MAPS,interiorIdOf,templateOf} from '/shared/config.js';

// Single selection previews a map; double activation opens a confirmation before server-authorized travel.
export function createUniverseUI({getRoom,getSelfId,stop,onAreaView,onMapInfo,request,toast=()=>{}}) {
  const $=id=>document.getElementById(id),dialog=$('universe-dialog');
  let position=null,selected=null,signature='',pageView='general';
  let lastTap=null,lastDraw=0,artSignature='';const backgrounds=new Map(),watchedArt=new WeakSet();
  const visibleThumbnails=new WeakSet();
  const thumbnailObserver=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting&&dialog.open){
      visibleThumbnails.add(entry.target);thumbnailObserver.unobserve(entry.target);draw(entry.target,entry.target.dataset.mapId);
    }
  },{root:dialog}):null;
  const confirm=document.createElement('dialog');confirm.id='map-travel-confirm';confirm.setAttribute('aria-labelledby','map-travel-question');confirm.innerHTML='<h2 id="map-travel-question">이동하겠습니까?</h2><p id="map-travel-destination"></p><p id="map-travel-error" role="alert"></p><div class="dialog-actions"><button id="map-travel-no" type="button" class="secondary">아니오</button><button id="map-travel-yes" type="button" class="primary">예</button></div>';document.body.append(confirm);let target=null,travelling=false,travelRevision=0;
  $('map-travel-no').onclick=()=>confirm.close();confirm.addEventListener('close',()=>{target=null;travelRevision++;});
  function askTravel(id){if(!me()||travelling||confirm.open)return;const viaGate=id===TRUTH_CREATOR.mapId,destination=viaGate?'sleeping-stars-3':id;if(destination===me().mapId){toast(viaGate?TRUTH_CREATOR_GATE_MESSAGE:'지금 이 맵에 있어요.');return;}target=destination;$('map-travel-question').textContent=viaGate?map(destination).name+'으로 이동할까요?':'이동하겠습니까?';$('map-travel-destination').textContent=viaGate?TRUTH_CREATOR_GATE_MESSAGE:map(destination).name+'으로 이동해요.';$('map-travel-error').textContent='';$('map-travel-yes').disabled=false;stop();confirm.showModal();}
  $('map-travel-yes').onclick=async()=>{if(travelling||!target||!request)return;const revision=travelRevision;travelling=true;$('map-travel-yes').disabled=true;try{await request('map:fast-travel',{to:target});if(revision!==travelRevision)return;confirm.close();dialog.close();toast('맵으로 이동했어요.');}catch(e){if(revision===travelRevision)$('map-travel-error').textContent=e.message;}finally{travelling=false;$('map-travel-yes').disabled=false;}};
  const guide=document.createElement('p');guide.className='muted';guide.textContent='지도를 빠르게 두 번 클릭하거나 터치하면 이동할 수 있어요. 상태·레벨에 따라 이동이 제한될 수 있어요.';
  $('universe-preview').nextElementSibling.replaceWith(guide);
  let minimapOpen=true,links=null;
  function setMinimapOpen(open){
    minimapOpen=open;
    $('world-navigation').classList.toggle('minimap-collapsed',!open);
    $('minimap-title').hidden=!open;
    $('minimap').hidden=!open;
    $('map-overview').hidden=!open;
    $('minimap-toggle').textContent=open?'맵 닫기':'지도 보기';
    $('minimap-toggle').setAttribute('aria-expanded',String(open));
  }
  const compactMap=matchMedia('(max-width:520px),(max-width:960px) and (pointer:coarse)');
  if(compactMap.matches)setMinimapOpen(false);
  compactMap.addEventListener('change',event=>{if(event.matches)setMinimapOpen(false);});
  const me=()=>getRoom()?.players.find(p=>p.id===getSelfId());
  const planets=()=>getRoom()?.planets||[];
  const map=id=>forgottenConstellationMap(truthCreatorMap(starRecordMap(darkStarMap(serenaMap(mapOf(id,planets()),getRoom()?.serena),getRoom()?.darkStar),getRoom()?.starRecord),getRoom()?.truthCreator),getRoom()?.forgottenConstellation);
  const pictures=new Map();
  const picture=src=>{
    if(!src)return null;
    if(!pictures.has(src)){
      const image=new Image();image.onload=refreshArt;image.src=src;pictures.set(src,image);
    }
    const image=pictures.get(src);return image.complete&&image.naturalWidth?image:null;
  };
  // 원화가 늦게 도착해도 열려 있는 지도와 지도 선택 그림을 함께 갱신합니다.
  function refreshArt(){
    backgrounds.clear();
    if(me()&&minimapOpen)draw($('minimap'),me().mapId);
    if(dialog.open&&selected)draw($('universe-preview'),selected,true);
    if(dialog.open){for(const canvas of $('universe-links').querySelectorAll('canvas[data-map-id]'))draw(canvas,canvas.dataset.mapId);
    for(const canvas of $('universe-planets').querySelectorAll('canvas[data-map-id]'))draw(canvas,canvas.dataset.mapId);}
  }
  onFloatingCliffReady(refreshArt);
  onParadiseArtReady(refreshArt);onOriginArtReady(refreshArt);onStreetArtReady(refreshArt);
  onSleepingStarsArtReady(refreshArt);
  function close(){dialog.close();}
  $('universe-close').onclick=close;
  $('universe-footer-close').onclick=close;
  function selectPage(page){pageView=page;selected=null;signature='';lastTap=null;dialog.scrollTop=0;render();}
  $('universe-general-view').onclick=()=>selectPage('general');
  $('universe-department-view').onclick=()=>selectPage('department');
  $('minimap-toggle').onclick=()=>{setMinimapOpen(!minimapOpen);if(minimapOpen&&me())draw($('minimap'),me().mapId);};
  $('map-overview').onclick=()=>{
    if(!me())return;stop();pageView='general';selected=me().mapId;signature='';lastTap=null;
    if(!dialog.open)dialog.showModal();render();
  };
  const viewButtons=[...dialog.querySelectorAll('[data-map-view-level]')];
  function selectViewLevel(level){for(const button of viewButtons)button.setAttribute('aria-pressed',String(Number(button.dataset.mapViewLevel)===level));}
  for(const button of viewButtons)button.onclick=()=>{const level=Number(button.dataset.mapViewLevel);selectViewLevel(level);close();onAreaView(level);};
  $('map-info-current').onclick=()=>{if(me())onMapInfo?.(me().mapId,$('map-info-current'));};
  function node(id,icon){
    const button=document.createElement('div');button.className='universe-node';button.dataset.mapId=id;
    const select=document.createElement('button');select.type='button';select.className='universe-node-select';select.setAttribute('aria-label',map(id).name+' 지도 보기');
    const thumbnail=document.createElement('canvas');thumbnail.width=144;thumbnail.height=84;thumbnail.className='universe-thumbnail';thumbnail.setAttribute('aria-hidden','true');
    thumbnail.dataset.mapId=id;if(thumbnailObserver)thumbnailObserver.observe(thumbnail);else visibleThumbnails.add(thumbnail);
    const name=document.createElement('span');name.textContent=map(id).name;
    if(map(id).planetId){button.classList.add('universe-department');thumbnail.width=320;thumbnail.height=220;select.append(name,thumbnail);}
    else select.append(thumbnail,name);
    draw(thumbnail,id);
    if(id===me()?.mapId){const badge=document.createElement('span');badge.className='location-badge';badge.textContent='내가 있는 곳';select.append(badge);button.classList.add('is-current');select.setAttribute('aria-current','location');}
    button.classList.toggle('is-selected',id===selected);select.setAttribute('aria-pressed',String(id===selected));
    select.style.touchAction='manipulation';
    const info=document.createElement('button');info.type='button';info.className='universe-node-info';info.textContent='맵 정보';info.setAttribute('aria-label',map(id).name+' 맵 정보');
    info.onclick=event=>{event.stopPropagation();lastTap=null;onMapInfo?.(id,info);};
    info.ondblclick=event=>event.stopPropagation();
    button.append(select,info);
    button.onclick=()=>{const now=performance.now(),double=lastTap?.id===id&&now-lastTap.at<(matchMedia('(pointer:coarse)').matches?1200:500);lastTap=double?null:{id,at:now};selected=id;render();if(double)askTravel(id);};button.ondblclick=event=>{event.preventDefault();askTravel(id);};return button;
  }
  // 물체는 게임 화면에서 쓰는 원화의 작은 판을 사용합니다. 축소 지도용 도형을 따로
  // 유지하면 실제 상점·행성·문과 모양이 달라져 아이들이 위치를 알아보기 어렵습니다.
  function drawSilhouette(ctx,o,x,y,r,theme,scale){
    const kind=o.kind||'planet';
    if(kind==='planet'&&o.customDesign){drawPlanetDesign(ctx,o.customDesign,x-r,y-r,r*2,r*2);return;}
    const src=kind==='planet'?DEPARTMENT_ART[o.templateId]?.src:
      PAINTED_PROPS[kind]?'/assets/maps/'+PAINTED_PROPS[kind].file:
      ['gate','door'].includes(kind)?'/assets/maps/star-gate.png':
      kind==='pillar'?'/assets/maps/plaza-pillar.png':
      kind==='market'?'/assets/maps/plaza-bazaar.png':
      kind==='exploration'?'/assets/maps/plaza-exploration-flask.png':
      kind==='andromeda'?'/assets/maps/plaza-andromeda.png':
      kind==='mission-board'?'/assets/maps/plaza-mission-board.png':
      kind==='black-hole'?'/assets/maps/plaza-black-hole.png':
      kind==='goddess-statue'?'/assets/maps/star-goddess-statue.png':
      kind==='dark-star-statue'?'/assets/maps/dark-star-statue.webp':
      kind==='forgotten-constellation-statue'?'/assets/monsters/forgotten-constellation-statue.webp':
      kind==='star-record-statue'?'/assets/monsters/star-record-statue.png':
      kind==='evolution'?'/assets/maps/evolution-altar.png':
      kind==='growth'?'/assets/maps/growth-altar.png':
      kind==='black-star'?'/assets/maps/black-star-sanctuary.png':
      ['board','mailbox','report-board','warning-rock','interior-decor-machine'].includes(kind)?'/assets/interior/'+({board:'board',mailbox:'mailbox','report-board':'report','warning-rock':'warning','interior-decor-machine':'control'}[kind])+'.png':null;
    const image=picture(src);
    if(kind==='goddess-statue'&&!image)return;
    if(image&&kind==='goddess-statue'){
      const width=ORIGIN_STATUE_RENDER.width*scale,height=width*image.naturalHeight/image.naturalWidth;
      ctx.drawImage(image,x-width/2,y-height*ORIGIN_STATUE_RENDER.footY,width,height);return;
    }
    if(image&&kind==='market'){
      // 시장은 구역 자체가 상호작용 범위이므로 radius로 그리면 지도 밖까지 커집니다.
      const width=o.rx*1.7*scale,height=o.ry*1.75*scale;
      ctx.drawImage(image,x-width/2,y-height/2,width,height);return;
    }
    if(image){const height=Math.max(8,r*(kind==='planet'?3.5:kind==='market'?4:2.8)),width=Math.min(height*image.naturalWidth/image.naturalHeight,Math.max(12,r*4));ctx.drawImage(image,x-width/2,y+r*.65-height,width,height);return;}
    // 아직 그림이 도착하지 않은 순간에도 목적지를 찾을 수 있게 부드러운 빛만 남깁니다.
    ctx.save();const glow=ctx.createRadialGradient(x,y,0,x,y,Math.max(4,r*1.5));glow.addColorStop(0,kind==='black-hole'?'#584779':'#fff7d7');glow.addColorStop(1,'#ffffff00');ctx.fillStyle=glow;ctx.fillRect(x-r*1.5,y-r*1.5,r*3,r*3);ctx.restore();
  }
  function mapBackground(ctx,info,x,y,w,h,thumbnail=false){
    // 고정 맵 네 곳은 config에 theme을 두지 않으므로 실제 id로 배경을 선택합니다.
    const theme=info.theme||({
      [PLAZA_ID]:'plaza',[STREET_ID]:'rainbow-space',[GARDEN_ID]:'paradise-crossroads',[VALLEY_ID]:'valley'
    }[info.id]||'default');
    const bounds=info.viewBounds||{x:0,y:0,width:info.width,height:info.height};
    ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.translate(x,y);ctx.scale(w/bounds.width,h/bounds.height);ctx.translate(-bounds.x,-bounds.y);
    if(theme==='plaza')drawPlazaGround(ctx,info);
    else if(theme==='starlight-street'||theme==='rainbow-space')drawStreetGround(ctx,info,{fountain:!thumbnail});
    else if(theme==='star-origin')drawOriginArt(ctx,info);
    else if(theme==='sleeping-stars')drawSleepingStarsArt(ctx,info);
    else if(theme==='valley')drawValleyGround(ctx,info,0);
    else if(['sun-paradise','moon-paradise','star-paradise','paradise-crossroads'].includes(theme)){
      drawParadiseBackdrop(ctx,info);drawParadiseFloor(ctx,info);
    }else if(theme==='black-hole')drawBlackHoleGround(ctx,info);
    else if(info.planetId){drawInteriorFloor(ctx,info,planets().find(p=>p.id===info.planetId));}
    else{ctx.fillStyle='#d7d0eb';ctx.fillRect(0,0,info.width,info.height);}
    ctx.restore();
  }
  // 지도는 같은 비율로 축소합니다. 화면 모양이 달라도 좌표가 어긋나지 않습니다.
  function draw(canvas,mapId,detailed=false){
    const info=map(mapId),ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height,pad=detailed?28:info.planetId?4:12;
    const thumbnail=canvas.classList.contains('universe-thumbnail');
    if(thumbnail&&!visibleThumbnails.has(canvas)){
      ctx.fillStyle='#f2edfc';ctx.fillRect(0,0,w,h);canvas.dataset.artState='deferred';return;
    }
    const art=thumbnail?prepareMapPreviewArt(info,planets().find(p=>p.id===info.planetId)):prepareMapArt(info,planets());
    canvas.dataset.artState=art.status;
    if(!watchedArt.has(art)){watchedArt.add(art);art.promise.then(refreshArt);}
    if(art.status==='loading'){
      ctx.clearRect(0,0,w,h);ctx.fillStyle='#f2edfc';ctx.fillRect(0,0,w,h);
      ctx.fillStyle='#675881';ctx.font='12px sans-serif';ctx.textAlign='center';ctx.fillText('별빛 지도 준비 중',w/2,h/2);
      canvas.dataset.mapId=mapId;return;
    }
    const bounds=info.viewBounds||{x:0,y:0,width:info.width,height:info.height};
    const scale=Math.min((w-pad*2)/bounds.width,(h-pad*2)/bounds.height),left=(w-bounds.width*scale)/2,top=(h-bounds.height*scale)/2,ox=left-bounds.x*scale,oy=top-bounds.y*scale;
    const interiorPlanet=info.planetId?planets().find(p=>p.id===info.planetId):null;
    const cacheKey=mapId+':'+w+':'+h+':'+detailed+':'+thumbnail+':'+JSON.stringify(interiorPlanet?.interiorDecor||null);const cached=backgrounds.get(cacheKey);
    ctx.clearRect(0,0,w,h);
    if(cached){ctx.drawImage(cached,0,0);}else{
    ctx.fillStyle='#f2edfc';ctx.fillRect(0,0,w,h);
    mapBackground(ctx,info,left,top,bounds.width*scale,bounds.height*scale,thumbnail);
    // 실세계에는 사각 테두리가 없습니다. 지도에서도 인공적인 외곽선을 덧그리지 않습니다.
    const labels=[];
    // Object details stay in the selected large preview and live minimap.
    for(const o of thumbnail?[]:info.objects){
      if(o.kind==='street-sign')continue; // 길목 글씨는 실물이 아니므로 작은 지도에 푯말을 남기지 않습니다.
      const x=ox+o.x*scale,y=oy+o.y*scale;
      let painted=false;
      if(o.kind?.startsWith('cozy-')){ctx.save();ctx.translate(ox,oy);ctx.scale(scale,scale);painted=drawCozyProp(ctx,o);ctx.restore();}
      if(interiorPlanet){ctx.save();ctx.translate(ox,oy);ctx.scale(scale,scale);painted=drawInteriorProp(ctx,o,interiorPlanet);ctx.restore();}
      if(!painted)drawSilhouette(ctx,o,x,y,Math.max(detailed?5:2.5,o.radius*scale),info.theme,scale);
      // Interior props already paint their own Korean captions in drawInteriorProp.
      // Repainting the map object's name here makes the detail view show the same
      // caption twice on top of itself.
      const interiorCaption=painted&&interiorPlanet&&['mailbox','report-board','warning-rock','interior-decor-machine'].includes(o.kind);
      if(detailed&&o.name&&!interiorCaption)labels.push({text:o.name,x,y,r:Math.max(detailed?5:2.5,o.radius*scale)});
    }
    if(detailed){
      ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';
      const placed=[];
      for(const item of labels){
        const maxWidth=Math.min(132,bounds.width*scale-24),fontSize=Math.max(10,Math.min(14,Math.round(w/68)));
        ctx.font=`${fontSize}px Jua, "Malgun Gothic", sans-serif`;
        const words=item.text.split(/\s+/),lines=[];let line='';
        for(const word of words){const candidate=line?line+' '+word:word;if(line&&ctx.measureText(candidate).width>maxWidth){lines.push(line);line=word;}else line=candidate;}
        if(line)lines.push(line);
        while(lines.some(text=>ctx.measureText(text).width>maxWidth)&&lines.length<3){
          const index=lines.findIndex(text=>ctx.measureText(text).width>maxWidth);if(index<0)break;
          const text=lines[index];let cut=text.length;while(cut>1&&ctx.measureText(text.slice(0,cut)).width>maxWidth)cut--;
          lines.splice(index,1,text.slice(0,cut),text.slice(cut));
        }
        const lineHeight=fontSize+2,height=lines.length*lineHeight,width=Math.min(maxWidth,Math.max(...lines.map(text=>ctx.measureText(text).width)));
        const clampX=x=>Math.max(left+width/2+8,Math.min(left+bounds.width*scale-width/2-8,x));
        const clampY=y=>Math.max(top+height/2+7,Math.min(top+bounds.height*scale-height/2-7,y));
        const candidates=[
          [item.x,item.y+item.r+16+height/2],[item.x,item.y-item.r-15-height/2],
          [item.x+item.r+width/2+9,item.y],[item.x-item.r-width/2-9,item.y],
          ...[1,2,3].flatMap(n=>[[item.x,item.y+item.r+16+height/2+n*(height+6)],
            [item.x,item.y-item.r-15-height/2-n*(height+6)]])
        ].map(([x,y])=>({x:clampX(x),y:clampY(y)}));
        const overlap=(a,b)=>Math.max(0,(a.width+b.width)/2+6-Math.abs(a.x-b.x))*
          Math.max(0,(a.height+b.height)/2+3-Math.abs(a.y-b.y));
        const scored=candidates.map(candidate=>({...candidate,width,height,score:placed.reduce((sum,p)=>sum+overlap({...candidate,width,height},p),0)}));
        const position=scored.find(candidate=>candidate.score===0)||scored.reduce((best,candidate)=>candidate.score<best.score?candidate:best);
        placed.push(position);
        ctx.fillStyle='#54456e';ctx.strokeStyle='#f8f5ffde';ctx.lineWidth=3;ctx.lineJoin='round';
        lines.forEach((text,index)=>{const y=position.y+(index-(lines.length-1)/2)*lineHeight;
          ctx.strokeText(text,position.x,y,maxWidth);ctx.fillText(text,position.x,y,maxWidth);});
      }
      ctx.restore();
    }
    const layer=document.createElement('canvas');layer.width=w;layer.height=h;layer.getContext('2d').drawImage(canvas,0,0);backgrounds.set(cacheKey,layer);while(backgrounds.size>24)backgrounds.delete(backgrounds.keys().next().value);
    }
    if(links&&mapId==='sleeping-stars-3'&&!thumbnail&&performance.now()<links.expires){
      ctx.save();ctx.translate(ox,oy);ctx.scale(scale,scale);drawConstellationLine(ctx,links,scale);
      for(const star of links.stars)drawConstellationPoint(ctx,star,links.linked,Math.max(30,(detailed?10:7)/scale));
      ctx.restore();
    }
    const p=position||me();canvas.dataset.mapId=mapId;
    if(p&&p.mapId===mapId){
      const x=ox+Math.max(0,Math.min(info.width,p.x))*scale,y=oy+Math.max(0,Math.min(info.height,p.y))*scale;
      ctx.fillStyle='#8754cf';ctx.beginPath();ctx.arc(x,y,detailed?9:5,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=detailed?4:2;ctx.stroke();
      if(detailed){ctx.font='19px Jua, sans-serif';ctx.textAlign='center';ctx.fillStyle='#59318c';ctx.fillText('나',x,Math.max(23,y-17));}
      canvas.dataset.playerX=String(p.x);canvas.dataset.playerY=String(p.y);canvas.dataset.hasPlayer='true';
    }else{delete canvas.dataset.playerX;delete canvas.dataset.playerY;canvas.dataset.hasPlayer='false';}
    canvas.setAttribute('aria-label',info.name+(p?.mapId===mapId?' · 보라색 점은 내 현재 위치':' · 지도 미리보기'));
  }
  function render(){
    const p=me();if(!p)return;
    $('minimap-title').textContent=map(p.mapId).name;if(minimapOpen)draw($('minimap'),p.mapId);
    if(!dialog.open)return;
    const general=pageView==='general';
    $('universe-general-page').hidden=!general;$('universe-department-page').hidden=general;
    $('universe-general-view').setAttribute('aria-pressed',String(general));$('universe-department-view').setAttribute('aria-pressed',String(!general));
    const selectable=general?UNIVERSE_MAP_LAYOUT.map(item=>item.id):planets().map(planet=>interiorIdOf(planet.id));
    if(!selectable.includes(selected))selected=selectable.includes(p.mapId)?p.mapId:general?PLAZA_ID:selectable[0]||null;
    $('universe-detail').hidden=!selected;
    const next=JSON.stringify([pageView,p.mapId,getRoom()?.serena?.state,getRoom()?.darkStar?.state,getRoom()?.starRecord?.state,getRoom()?.forgottenConstellation?.state,planets().map(p=>[p.id,p.name,p.color,p.x,p.y,p.customDesign])]);
    if(next!==signature){signature=next;
      thumbnailObserver?.disconnect();
      $('universe-current').textContent='내가 있는 곳: '+map(p.mapId).name;
      $('universe-links').replaceChildren(...(general?UNIVERSE_MAP_LAYOUT:[]).map(({id,icon,row,column})=>{const button=node(id,icon);button.style.gridRow=String(row-Math.min(...UNIVERSE_MAP_LAYOUT.map(item=>item.row))+1);button.style.gridColumn=String(column);return button;}));
      $('universe-planets').replaceChildren(...(general?[]:planets()).map(p=>node(interiorIdOf(p.id),templateOf(p.templateId)?.icon||'●')));
      if(!general&&!planets().length)$('universe-planets').textContent='아직 만들어진 부서행성이 없어요.';
    }
    // Keep the same button between taps: replacing it interrupts native double activation.
    for(const button of dialog.querySelectorAll('.universe-node')){const active=button.dataset.mapId===selected;button.classList.toggle('is-selected',active);button.querySelector('.universe-node-select').setAttribute('aria-pressed',String(active));}
    if(selected){$('universe-preview-title').textContent=map(selected).name;draw($('universe-preview'),selected,true);}
  }
  // showModal 직후에도 첫 프레임을 그립니다. 열린 동안에만 큰 지도를 갱신합니다.
  return {
    update(){position=me()?{...me()}:null;const next=JSON.stringify([getRoom()?.serena?.state,getRoom()?.darkStar?.state,getRoom()?.starRecord?.state,getRoom()?.forgottenConstellation?.state,planets().map(p=>[p.id,p.name,p.color,p.x,p.y,p.customDesign])]);if(next!==artSignature){artSignature=next;backgrounds.clear();}render();},
    positions(data){if(data.monsters){const live=data.monsters.find(m=>m.alive&&m.constellationLinks)?.constellationLinks;links=live?{...live,expires:performance.now()+live.endsAt-live.serverNow}:null;}const own=data.positions.find(([id])=>id===getSelfId());if(own&&me()){position={mapId:me().mapId,x:own[1],y:own[2]};const now=performance.now();if(now-lastDraw>=100&&(minimapOpen||dialog.open)){lastDraw=now;render();}}},
    reset(){selectViewLevel(0);links=null;thumbnailObserver?.disconnect();if(dialog.open)dialog.close();if(confirm.open)confirm.close();travelRevision++;position=null;selected=null;signature='';artSignature='';lastTap=null;backgrounds.clear();$('minimap').getContext('2d').clearRect(0,0,300,180);}
  };
}
