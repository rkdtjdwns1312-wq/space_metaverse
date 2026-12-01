import {EASY_DIALOG_GUIDES} from './easy-guide-data.js';

let mode='normal',accountKey=null;
export const isEasyExplanation=()=>mode==='easy';
const normalize=value=>value==='normal'?'normal':'easy';
const key=(code,name)=>'woozooclass:explanation:'+JSON.stringify([code.trim().toUpperCase(),name.trim()]);
function read(k){try{return normalize(localStorage.getItem(k));}catch{return 'easy';}}
function write(k,value){try{localStorage.setItem(k,value);}catch{/* Guidance still works with storage disabled. */}}
function apply(value){mode=normalize(value);document.body.dataset.explanationMode=mode;document.dispatchEvent(new Event('explanation-mode-change'));}
export function explanationChoice(name,selected,onChange){
 const field=document.createElement('fieldset');field.className='explanation-choice';
 const legend=document.createElement('legend');legend.textContent='설명 고르기';field.append(legend);
 const row=document.createElement('div');
 for(const [value,title] of [['easy','쉬운 설명'],['normal','보통 설명']]){
  const label=document.createElement('label'),radio=document.createElement('input');radio.type='radio';radio.name=name;radio.value=value;radio.checked=value===selected;
  radio.onchange=()=>{if(radio.checked)onChange(value);};label.append(radio,document.createTextNode(title));row.append(label);
 }
 field.append(row);return field;
}
export function createExplanationMode(){
 const form=document.getElementById('student-form'),code=document.getElementById('join-code'),name=document.getElementById('nickname');
 let chosen='easy',identity='';
 const choice=explanationChoice('entry-explanation',chosen,value=>{chosen=value;});
 choice.id='entry-explanation-choice';form.querySelector('.submit').before(choice);
 const hint=document.createElement('small');hint.className='explanation-choice-hint';hint.textContent='쉬운 설명은 짧게, 하나씩 알려줘요. 게임은 똑같아요.';choice.after(hint);
 function restoreChoice(){const next=key(code.value,name.value);if(identity===next)return;identity=next;chosen=read(next);for(const input of choice.querySelectorAll('input'))input.checked=input.value===chosen;}
 for(const input of [code,name])input.addEventListener('input',restoreChoice);
 const watched=new WeakSet();
 const contents=new MutationObserver(records=>{for(const host of new Set(records.map(r=>r.target)))if(host.open)guide(host);});
 // Watch only mapped dialog roots that replace their contents, never the game canvas.
 function guide(host){
  const guideKey=host.classList.contains('cozy-dialog')?'cozy-'+host.dataset.activity:host.id||[...host.classList].find(name=>EASY_DIALOG_GUIDES[name]);
  const data=EASY_DIALOG_GUIDES[guideKey];if(!data)return;
  if(!watched.has(host)){watched.add(host);contents.observe(host,{childList:true});}
  let box=host.querySelector('.easy-dialog-guide');
  if(!isEasyExplanation()){if(box)box.hidden=true;return;}
  if(box&&box.dataset.guideKey!==guideKey){box.remove();box=null;}
  if(!box){
   const heading=host.querySelector('h2');if(!heading)return;
   box=document.createElement('details');box.className='easy-dialog-guide';box.dataset.guideKey=guideKey;box.open=innerHeight>500&&!host.classList.contains('cozy-dialog');
   const summary=document.createElement('summary');summary.textContent=data.title||'이렇게 해 보세요';
   const list=document.createElement('ol');for(const text of data.steps){const li=document.createElement('li');li.textContent=text;list.append(li);}box.append(summary,list);
   // Keep help out of fixed title/button rows so it cannot crowd the close button.
   let anchor=heading.closest('header')||heading.parentElement.closest('.student-help-heading')||heading;
   anchor.after(box);
  }
  box.hidden=false;
 }
 const observer=new MutationObserver(records=>{for(const {target} of records)if(target.tagName==='DIALOG'&&target.open)guide(target);});
 observer.observe(document.body,{subtree:true,attributes:true,attributeFilter:['open','data-activity']});
 document.addEventListener('explanation-mode-change',()=>{for(const host of document.querySelectorAll('dialog'))guide(host);});
 return {
  enter(result,fromForm=false){const p=result.room.players.find(p=>p.id===result.selfId);accountKey=p?.role==='student'?key(result.room.code,p.nickname):null;
   if(accountKey){if(fromForm)write(accountKey,chosen);apply(fromForm?chosen:read(accountKey));}else apply('normal');
  },
  reset(){accountKey=null;apply('normal');identity='';restoreChoice();}
 };
}
export function setExplanationMode(value){if(accountKey){write(accountKey,normalize(value));apply(value);}}
