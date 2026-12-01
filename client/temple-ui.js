import {pinDialogHeader} from './dialog-layout.js';
import {itemOf} from '/shared/config.js';
import {exemptionName} from '/shared/item-exemptions.js';
import {createResetConfirmation} from './reset-confirm.js';

function formatRemaining(until, remainingUses, now=Date.now(), startsAt=null){
  const parts=[];
  if(startsAt&&startsAt>now){const hours=Math.floor((startsAt-now)/3600000),minutes=Math.ceil(((startsAt-now)%3600000)/60000);return `포식 시작까지 ${hours}시간 ${minutes}분`;}
  if(Number.isInteger(remainingUses))parts.push(`남은 ${remainingUses}회`);
  if(until!==null&&Number.isFinite(until)){
    let seconds=Math.max(0,Math.ceil((until-now)/1000));
    const days=Math.floor(seconds/86400);seconds%=86400;
    const hours=Math.floor(seconds/3600);seconds%=3600;
    const minutes=Math.floor(seconds/60);seconds%=60;
    parts.push(`${days}일 ${hours}시간 ${minutes}분 ${seconds}초 남음`);
  }
  return parts.join(' · ')||'선생님 처리 대기';
}

export function createTempleUI({request,stop,toast,getRoom,getSelfId}){
  const dialog=document.createElement('dialog');dialog.id='temple-dialog';dialog.setAttribute('aria-labelledby','temple-title');
  // 고정된 화면 뼈대만 HTML로 만듭니다. 학생 이름·교사 내용은 모두 textContent로 넣습니다.
  dialog.innerHTML='<header><h2 id="temple-title"></h2><button id="temple-close" type="button" class="secondary">닫기</button></header><p id="temple-description"></p><div id="temple-content" tabindex="0"></div><div id="temple-notice-rows" hidden></div><button id="temple-add-line" type="button" class="secondary" hidden>줄 추가</button><p id="temple-error" role="alert"></p><button id="temple-save" class="primary" type="button" hidden>저장하기</button><button id="temple-refresh" class="secondary" type="button" hidden>새로 보기</button>';
  pinDialogHeader(dialog);document.body.append(dialog);const $=id=>dialog.querySelector('#temple-'+id);let selected=null,result=null,revision=0,effectTab='item';const selectedXp=new Map();
  let noticeDraft=null,noticeBusy=false;
  const noticeNav=document.createElement('section');noticeNav.id='temple-notice-navigation';noticeNav.hidden=true;
  noticeNav.innerHTML='<div class="notice-view-tabs" aria-label="알림장 선택"><button id="temple-notice-today" class="secondary" type="button" aria-pressed="true">오늘의 알림장</button><button id="temple-notice-past" class="secondary" type="button" aria-pressed="false">지난 알림장</button></div><label id="temple-notice-date-label" hidden>날짜 고르기<select id="temple-notice-date" aria-label="지난 알림장 날짜"></select></label>';
  $('description').before(noticeNav);
  function noticeControls(){
    for(const id of ['notice-today','notice-past','notice-date','add-line'])$(id).disabled=noticeBusy;
    for(const control of $('notice-rows').querySelectorAll('input,button'))control.disabled=noticeBusy;
  }
  function keepNoticeDraft(){if(result?.kind==='notice'&&result.canEdit)noticeDraft={date:result.date,rows:[...$('notice-rows').children].map(row=>({text:row.querySelector('.notice-line').value,checked:row.querySelector('.notice-task input').checked}))};}
  function noticeNavigation(){
    noticeNav.hidden=result.kind!=='notice';if(noticeNav.hidden)return;
    $('notice-today').setAttribute('aria-pressed',String(!result.isPast));$('notice-past').setAttribute('aria-pressed',String(!!result.isPast));
    const dates=result.noticeDates||[];$("notice-date-label").hidden=!result.isPast||!dates.length;
    $('notice-date').replaceChildren(...dates.map(date=>Object.assign(document.createElement('option'),{value:date,textContent:date})));
    $('notice-date').value=result.isPast?result.date||'':'';noticeControls();
  }
  $('notice-today').onclick=()=>{if(!noticeBusy&&result?.isPast)load();};
  $('notice-past').onclick=()=>{if(noticeBusy||!result||result.isPast)return;keepNoticeDraft();const date=result.noticeDates?.[0];if(date)load(date);else{result={...result,date:null,text:'',taskLines:[],isPast:true,canEdit:false};render();}};
  $('notice-date').onchange=()=>load($('notice-date').value);
  const effectTabs=document.createElement('div');effectTabs.id='temple-effect-tabs';effectTabs.hidden=true;
  for(const [kind,label] of [['item','사용 중인 아이템'],['ability','사용 중인 별 능력']]){
    const button=document.createElement('button');button.type='button';button.className='secondary';button.dataset.effectTab=kind;button.textContent=label;
    button.onclick=()=>{effectTab=kind;renderEffects();};effectTabs.append(button);
  }
  $('description').after(effectTabs);
  const devour=document.createElement('dialog');devour.className='temple-devour-dialog';
  const devourTitle=document.createElement('h3'),devourLabel=document.createElement('label'),devourSelect=document.createElement('select'),devourMessage=document.createElement('p');
  const devourConfirm=document.createElement('button'),devourClose=document.createElement('button');
  devourTitle.textContent='아이템 먹기';devourLabel.textContent='먹을 아이템 선택';devourConfirm.textContent='먹이기';devourClose.textContent='취소';
  devourConfirm.className='primary';devourClose.className='secondary';devourLabel.append(devourSelect);
  devour.append(devourTitle,devourLabel,devourMessage,devourConfirm,devourClose);document.body.append(devour);
  devourClose.onclick=()=>devour.close();
  let devourTarget=null,devourRows=[];
  devourConfirm.onclick=async()=>{const choice=devourRows[Number(devourSelect.value)];if(!choice||!devourTarget)return;
    devourConfirm.disabled=true;try{const response=await request('item:devour',{objectId:selected.id,eaterId:devourTarget.targetId,markerId:devourTarget.markerId,
      victimId:choice.victimId,kind:choice.kind,recordId:choice.recordId});devour.close();toast(response.message);await load();}
    catch(error){devourMessage.textContent=error.message;}finally{devourConfirm.disabled=false;}};
  async function openDevour(row){try{const data=await request('item:devour:options',{objectId:selected.id,eaterId:row.targetId,markerId:row.markerId});
      devourTarget=row;devourRows=data.rows;devourSelect.replaceChildren();data.rows.forEach((entry,index)=>devourSelect.append(new Option(
        `${entry.nickname} · ${entry.itemName} · 별 파편 ${entry.refund}개 반환`,String(index))));
      devourTitle.textContent=`${data.eaterName} 친구의 아이템 먹기`;devourMessage.textContent=data.rows.length?'먹을 아이템 1개를 선택해주세요.':'지금 먹을 수 있는 LV2 이하 사용 중 아이템이 없어요.';
      devourConfirm.disabled=!data.rows.length;devour.showModal();}catch(error){$('error').textContent=error.message;}}
  const reset=document.createElement('button');reset.id='temple-weekly-reset';reset.type='button';reset.className='secondary';reset.textContent='초기화';reset.hidden=true;
  const actions=document.createElement('div');actions.style.cssText='display:flex;gap:8px;align-items:center;flex-shrink:0';$('close').before(actions);actions.append(reset,$('close'));
  const resetConfirm=createResetConfirmation({root:dialog,title:'이번 주 받은 별 초기화',message:'이번 주 받은 별 집계만 초기화할까요? 학생 잔액과 부서 재화는 그대로 유지돼요.',
    submit:async()=>{const rev=revision,data=await request('temple:weekly:reset',{objectId:selected.id});return {rev,data};},
    onSuccess:({rev,data})=>{if(rev!==revision||!dialog.open)return;result=data;render();toast('이번 주 받은 별 집계를 초기화했어요.');}});
  reset.onclick=()=>{if(result?.kind==='weekly'&&result.canReset)resetConfirm.open();};
  let cancellingAbility=null;
  const abilityCancelConfirm=createResetConfirmation({root:dialog,title:'별 능력 해제 확인',message:'이 별 능력을 해제할까요?',acceptLabel:'해제',
    submit:async()=>{const rev=revision,data=await request('ability:cancel',{objectId:selected.id,targetId:cancellingAbility.targetId,abilityCancelKey:cancellingAbility.abilityCancelKey});return {rev,data};},
    onSuccess:({rev,data})=>{if(rev!==revision||!dialog.open)return;result=data;render();toast('별 능력을 해제했어요.');}});
  $('close').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{if(devour.open)devour.close();selected=null;result=null;revision++;selectedXp.clear();resetConfirm.close();abilityCancelConfirm.close();});
  function usableEffectRows(now=Date.now()){
    return (result?.rows||[]).filter(e=>(e.category||'item')===effectTab&&
      (e.until===null||e.until>now)&&(!Number.isInteger(e.remainingUses)||e.remainingUses>0));
  }
  function renderEffects(){
    for(const button of effectTabs.children)button.setAttribute('aria-pressed',String(button.dataset.effectTab===effectTab));
    const rows=usableEffectRows();
    const wrap=document.createElement('div');wrap.className='effects-grid-wrap';
    const header=document.createElement('div');header.className='effects-grid effects-grid-header';
    for(const text of [effectTab==='item'?'아이템명':'능력명','사용자','사용 대상','횟수/기간']){const cell=document.createElement('span');cell.textContent=text;header.append(cell);}wrap.append(header);
    const ul=document.createElement('ul');ul.className='effects-grid-list';
    for(const r of rows){
      const li=document.createElement('li');li.className='active-item-row';
      const item=itemOf(r.itemId),body=document.createElement('span');body.className='active-item-body';
      const title=document.createElement('strong');title.textContent=item?.name||r.label;
      const detail=document.createElement('small');detail.textContent=(r.note?r.note+' · ':'')+(item?.description||r.description||r.label)+
        (item?.special?' · '+item.special:'');
      body.append(title);const user=document.createElement('span');user.textContent=r.fromNickname??'비공개';
      const target=document.createElement('span');target.textContent=(r.nickname||'비공개')+(r.itemId==='alien-card'&&exemptionName(r.exemption)?'('+exemptionName(r.exemption)+')':'');
      const remaining=document.createElement('span');remaining.className='effects-remaining';remaining.dataset.until=r.until??'';remaining.dataset.remainingUses=Number.isInteger(r.remainingUses)?String(r.remainingUses):'';remaining.dataset.startsAt=r.startsAt??'';remaining.textContent=formatRemaining(r.until,r.remainingUses,Date.now(),r.startsAt);
      li.append(body,user,target,remaining);li.dataset.effectRow='true';
      const description=document.createElement('small');description.className='effects-detail';description.textContent=detail.textContent;li.append(description);
      if(result.canComplete&&r.itemId==='alien-creature-card'&&r.startsAt&&r.markerId){
        const eat=document.createElement('button');eat.type='button';eat.className='small secondary';eat.textContent='아이템 먹기';eat.dataset.devourAt=String(r.startsAt);eat.disabled=r.startsAt>Date.now();eat.onclick=()=>openDevour(r);li.append(eat);
      }else if(result.canComplete&&(r.markerId||r.abilityMarkerId)&&(r.until===null||r.remainingUses>0)){
        let xpSelect=null;
        if(r.abilityMarkerId&&r.constellationId==='libra'&&(r.abilityLevel||2)===2){
          const label=document.createElement('label');label.textContent='확인한 주차의 경험치 ';label.className='small';
          xpSelect=document.createElement('select');xpSelect.setAttribute('aria-label',r.nickname+' 천칭자리 경험치');
          for(const [base,weeks] of [[0,'1주'],[1,'2~3주'],[2,'4~5주']]){const amount=base*(r.abilityMultiplier||1);xpSelect.append(new Option(weeks+' · '+amount+' XP'+(r.abilityMultiplier===2?' (α 2배)':''),String(amount)));}
          xpSelect.value=selectedXp.get(r.abilityMarkerId)||'0';xpSelect.onchange=()=>selectedXp.set(r.abilityMarkerId,xpSelect.value);
          label.append(xpSelect);li.append(label);
        }
        const done=document.createElement('button');done.type='button';done.className='small secondary';done.textContent=r.remainingUses>0?'1회 사용 처리':'처리 완료';
        done.onclick=async()=>{done.disabled=true;try{await request(r.abilityMarkerId?'ability:complete':'item:complete',{objectId:selected.id,targetId:r.targetId,...(r.abilityMarkerId?{abilityMarkerId:r.abilityMarkerId,...(xpSelect?{xpAmount:Number(xpSelect.value)}:{})}:{markerId:r.markerId})});toast(r.nickname+' 친구의 '+(itemOf(r.itemId)?.name||r.label)+' 처리를 완료했어요.');await load();}
          catch(error){done.disabled=false;$('error').textContent=error.message;}};li.append(done);
      }
      if(result.canComplete&&r.category==='ability'&&r.abilityCancelKey){
        const cancel=document.createElement('button');cancel.type='button';cancel.className='small secondary';cancel.textContent='해제';
        cancel.onclick=()=>{cancellingAbility=r;abilityCancelConfirm.open(`${r.nickname} 친구의 ${r.label} 효과를 해제할까요? 이미 받은 보상과 능력 사용 횟수는 되돌리지 않습니다.`);};
        li.append(cancel);
      }
      ul.append(li);
    }
    if(rows.length){wrap.append(ul);$('content').replaceChildren(wrap);}else $('content').replaceChildren(Object.assign(document.createElement('p'),{textContent:effectTab==='item'?'지금 사용 중인 아이템이 없어요.':'지금 사용 중인 별 능력이 없어요.'}));
  }
  function tickEffects(){
    if(!dialog.open||result?.kind!=='effects')return;
    const now=Date.now();let expired=false;
    for(const row of [...$('content').querySelectorAll('[data-effect-row]')]){
      const until=row.querySelector('.effects-remaining').dataset.until;
      if((until&&Number(until)<=now)||row.querySelector('.effects-remaining').dataset.remainingUses==='0'){row.remove();expired=true;continue;}
      const cell=row.querySelector('.effects-remaining'),startsAt=cell.dataset.startsAt?Number(cell.dataset.startsAt):null;
      cell.textContent=formatRemaining(until?Number(until):null,cell.dataset.remainingUses?Number(cell.dataset.remainingUses):undefined,now,startsAt);
      const eat=row.querySelector('[data-devour-at]');if(eat)eat.disabled=Number(eat.dataset.devourAt)>now;
    }
    if(expired&&!$('content').querySelector('[data-effect-row]'))$('content').replaceChildren(Object.assign(document.createElement('p'),{textContent:effectTab==='item'?'지금 사용 중인 아이템이 없어요.':'지금 사용 중인 별 능력이 없어요.'}));
  }
  function renumberNoticeRows(){[...$('notice-rows').children].forEach((row,index)=>{row.querySelector('.notice-line').setAttribute('aria-label',`${index+1}번째 알림 내용`);row.querySelector('.notice-task input').setAttribute('aria-label',`${index+1}번째 줄 과제`);row.querySelector('.notice-remove-line').setAttribute('aria-label',`${index+1}번째 줄 삭제`);});}
  function addNoticeRow(value='',checked=false,focus=false){const rows=$('notice-rows'),index=rows.children.length,row=document.createElement('div');row.className='notice-editor-row';
    const input=document.createElement('input');input.type='text';input.className='notice-line';input.maxLength=2000;input.value=value;input.setAttribute('aria-label',`${index+1}번째 알림 내용`);input.placeholder='알림 내용을 입력하세요';
    const label=document.createElement('label');label.className='notice-task';const check=document.createElement('input');check.type='checkbox';check.checked=checked;check.setAttribute('aria-label',`${index+1}번째 줄 과제`);label.append(check,document.createTextNode('과제'));
    const remove=document.createElement('button');remove.type='button';remove.className='small secondary notice-remove-line';remove.textContent='삭제';remove.setAttribute('aria-label',`${index+1}번째 줄 삭제`);remove.onclick=()=>{row.remove();if(!rows.children.length)addNoticeRow();renumberNoticeRows();};
    row.append(input,label,remove);rows.append(row);if(focus)input.focus();}
  function renderNoticeRows(){
    if(result?.kind!=='notice'||!result.canEdit)return;
    if(noticeDraft?.date===result.date){$('notice-rows').replaceChildren();for(const row of noticeDraft.rows)addNoticeRow(row.text,row.checked);return;}
    const rows=$('notice-rows'),marked=new Set((result.taskLines||[]).map(row=>row.lineIndex));rows.replaceChildren();
    String(result.text||'').split('\n').forEach((line,index)=>addNoticeRow(line,marked.has(index)));
  }
  $('add-line').onclick=()=>addNoticeRow('',false,true);
  function renderNotice(){
    const rows=(result.text||'').split('\n').map((text,index)=>({text:text.trim(),index})).filter(row=>row.text);
    if(!rows.length){$('content').textContent=result.isPast&&!result.date?'저장된 지난 알림장이 없어요.':result.isPast?'이 날짜에 저장된 내용이 없어요.':'선생님이 아직 오늘 내용을 등록하지 않았어요.';return;}
    const marked=new Map((result.taskLines||[]).map(row=>[row.lineIndex,row.assignmentId]));
    const own=getRoom()?.players.find(p=>p.id===getSelfId()),tasks=own?.tasks||[],list=document.createElement('ul');list.className='notice-lines';
    for(const row of rows){
      const li=document.createElement('li'),span=document.createElement('span');span.textContent=row.text;li.append(span);
      if(marked.has(row.index)){
        if(result.canEdit||result.isPast){const badge=document.createElement('small');badge.textContent='과제';li.append(badge);}
        else{
          const button=document.createElement('button');button.type='button';button.className='small secondary';
          const copied=tasks.some(task=>task.assignmentId===marked.get(row.index));
          button.textContent=copied?'가져왔어요':'과제로 가져오기';button.disabled=copied;
          button.onclick=async()=>{button.disabled=true;try{await request('task:add',{lineIndex:row.index,assignmentId:marked.get(row.index)});button.textContent='가져왔어요';toast('나의 과제에 추가했어요.');}
            catch(error){button.disabled=false;toast(error.message);}};
          li.append(button);
        }
      }
      list.append(li);
    }
    $('content').replaceChildren(list);
  }
  function renderTimetable(){
    const days=['월','화','수','목','금'];
    const cells=Array.isArray(result.cells)?result.cells:Array.from({length:6},()=>Array(5).fill(''));
    const table=document.createElement('table');table.className='timetable-table';
    const caption=document.createElement('caption');caption.textContent='오늘의 우주 시간표';table.append(caption);
    const head=document.createElement('thead');const hr=document.createElement('tr');const corner=document.createElement('th');corner.scope='col';corner.textContent='교시';hr.append(corner);
    for(const day of days){const th=document.createElement('th');th.scope='col';th.textContent=day;hr.append(th);}head.append(hr);table.append(head);
    const body=document.createElement('tbody');
    for(let row=0;row<6;row++){const tr=document.createElement('tr');const th=document.createElement('th');th.scope='row';th.textContent=`${row+1}교시`;tr.append(th);
      for(let col=0;col<5;col++){const td=document.createElement('td');const label=`${days[col]}요일 ${row+1}교시 과목`;if(result.canEdit){const input=document.createElement('input');input.type='text';input.maxLength=20;input.value=String(cells[row]?.[col]??'');input.setAttribute('aria-label',label);input.placeholder='과목';td.append(input);}else{const subject=String(cells[row]?.[col]||'');td.textContent=subject;td.title=subject;td.setAttribute('aria-label',subject?`${label}: ${subject}`:label);}tr.append(td);}body.append(tr);}
    table.append(body);$('content').replaceChildren(table);
  }
  function render(){
    noticeNavigation();
    reset.hidden=result.kind!=='weekly'||!result.canReset;
    $('error').textContent='';const daily=['notice','timetable'].includes(result.kind);
    effectTabs.hidden=result.kind!=='effects';
    $('save').hidden=!result.canEdit;$('content').hidden=result.kind==='notice'&&result.canEdit;$('notice-rows').hidden=result.kind!=='notice'||!result.canEdit;$('add-line').hidden=result.kind!=='notice'||!result.canEdit;$('refresh').hidden=daily;
    if(result.kind==='timetable'){$('description').textContent='';renderTimetable();}
    else if(daily){$('description').textContent=result.isPast?(result.date?result.date+' · 지난 알림장 · 읽기 전용':'지난 알림장은 저장된 최근 30회분에서 골라 볼 수 있어요.'):result.date+' · 오늘';if(result.canEdit)renderNoticeRows();else renderNotice();}
    else if(result.kind==='weekly'){
      $('description').textContent=result.week+' 월요일부터 이번 주에 받은 별 파편 · 잔액과 달라요';const ul=document.createElement('ul');
      for(const r of result.rows){const li=document.createElement('li');li.textContent=r.nickname+' · ★ '+r.total+'개';ul.append(li);}
      $('content').replaceChildren(result.rows.length?ul:Object.assign(document.createElement('p'),{textContent:'아직 등록된 친구가 없어요.'}));
    }else{$('description').textContent='';renderEffects();}
  }
  async function load(date){
    if(!selected)return;const rev=++revision;noticeBusy=true;noticeControls();$('save').disabled=true;$('error').textContent='';
    try{const data=await request('temple:read',{objectId:selected.id,...(typeof date==='string'?{date}:{})});if(rev!==revision||!dialog.open)return;result=data;render();}
    catch(e){if(rev===revision&&dialog.open){if(result)render();$('error').textContent=e.message;}}
    finally{if(rev===revision){noticeBusy=false;noticeControls();$('save').disabled=false;}}
  }
  $('refresh').onclick=()=>load();
  $('save').onclick=async()=>{if(!selected||noticeBusy||!result?.canEdit)return;const rev=revision;noticeBusy=true;noticeControls();$('save').disabled=true;try{let data;if(result?.kind==='timetable'){const cells=[...$('content').querySelectorAll('tbody tr')].map(tr=>[...tr.querySelectorAll('input')].map(input=>input.value));data=await request('temple:timetable:save',{objectId:selected.id,cells});}else{const rows=[...$('notice-rows').children].map(row=>({text:row.querySelector('.notice-line').value.trim(),task:row.querySelector('.notice-task input').checked})).filter(row=>row.text);const text=rows.map(row=>row.text).join('\n');if(text.length>2000)throw new Error('알림장은 2000자 이내로 적어주세요.');const taskLineIndexes=rows.flatMap((row,index)=>row.task?[index]:[]);data=await request('temple:save',{objectId:selected.id,date:result.date,text,taskLineIndexes});}if(rev===revision&&dialog.open){noticeDraft=null;result=data;render();toast(result.kind==='timetable'?'시간표를 저장했어요.':'오늘의 내용을 저장했어요.');}}catch(e){if(rev===revision)$('error').textContent=e.message;}finally{if(rev===revision){noticeBusy=false;noticeControls();$('save').disabled=false;}}};
  setInterval(tickEffects,1000);
  return {open(pillar){stop();selected=pillar;result=null;noticeDraft=null;noticeBusy=false;noticeNav.hidden=pillar.service!=='notice';$('notice-date-label').hidden=true;$('notice-today').setAttribute('aria-pressed','true');$('notice-past').setAttribute('aria-pressed','false');effectTab='item';reset.hidden=true;effectTabs.hidden=true;$('title').textContent=pillar.name;$('description').textContent='불러오는 중…';$('content').replaceChildren();$('error').textContent='';for(const id of ['notice-rows','add-line','save','refresh'])$(id).hidden=true;if(!dialog.open)dialog.showModal();load();}};
}
