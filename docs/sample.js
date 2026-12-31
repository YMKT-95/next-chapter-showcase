'use strict';
// All sample data is fictional. No API calls, analytics or persistent storage.
const examples = [
  {id:'harbour',company:'Example Harbour Labs',title:'Junior Frontend Developer',location:'Auckland · Hybrid',category:'Developer',stack:['React','TypeScript'],priority:'explore',label:'Worth exploring',evidence:'Relevant stack; employer work-eligibility conditions still need confirmation.',fit:'A React/TypeScript team project can provide a relevant code walkthrough.',gap:'Confirm commercial-experience expectations and the actual eligibility wording.',next:'Read the original role, verify the conditions, then tailor the project evidence.'},
  {id:'kauri',company:'Example Kauri Systems',title:'Application Support Analyst',location:'Auckland · Hybrid',category:'Support',stack:['SQL','Linux'],priority:'explore',label:'Worth exploring',evidence:'Communication and debugging can transfer; product and support tools need checking.',fit:'Teaching and software project experience can support clear user guidance and systematic investigation.',gap:'Confirm ticketing, desktop-management and product knowledge requirements.',next:'Prepare a concrete debugging example and ask which tools are essential on day one.'},
  {id:'fern',company:'Example Fern Software',title:'Graduate QA Analyst',location:'Wellington · On-site',category:'Graduate / QA',stack:['TypeScript','Playwright'],priority:'verify',label:'Verify first',evidence:'Graduate window and eligibility are unresolved. Do not infer acceptance.',fit:'Typed web development gives useful context for discussing test cases and edge conditions.',gap:'The graduation window, location and required test automation experience need verification.',next:'Confirm the graduate criteria before investing time in an application.'},
];
const saved = new Set();
const expanded = new Set();
let view='opportunities';
let filter='all';
const $=selector=>document.querySelector(selector);
function element(tag, className, text) {
  const node=document.createElement(tag);
  if(className)node.className=className;
  if(text!==undefined)node.textContent=text;
  return node;
}
function card(job) {
  const article=element('article','role-card');
  const top=element('div','role-card-top');
  const heading=element('div');
  heading.append(element('p','company',job.company),element('h4','',job.title),element('p','role-meta',job.location+' · '+job.category));
  top.append(heading,element('span','badge '+(job.priority==='verify'?'amber':'green'),job.label));
  article.append(top,element('p','evidence',job.evidence));
  const tags=element('div','role-tags');
  job.stack.forEach(s=>tags.append(element('span','',s)));
  article.append(tags);
  const actions=element('div','role-actions');
  const details=element('button','',expanded.has(job.id)?'Hide analysis':'View analysis');
  details.type='button';
  details.setAttribute('aria-expanded',String(expanded.has(job.id)));
  details.setAttribute('aria-controls','analysis-'+job.id);
  details.setAttribute('aria-label',(expanded.has(job.id)?'Hide':'View')+' analysis for '+job.title);
  details.addEventListener('click',()=>{expanded.has(job.id)?expanded.delete(job.id):expanded.add(job.id);render(job.id,'details');});
  const save=element('button','save'+(saved.has(job.id)?' saved':''),saved.has(job.id)?'Saved':'Save role');
  save.type='button';
  save.setAttribute('aria-pressed',String(saved.has(job.id)));
  save.setAttribute('aria-label',(saved.has(job.id)?'Remove ':'Save ')+job.title+(saved.has(job.id)?' from shortlist':' to shortlist'));
  save.addEventListener('click',()=>{
    const wasSaved=saved.has(job.id);
    wasSaved?saved.delete(job.id):saved.add(job.id);
    render(job.id,'save');
    $('#announcement').textContent=job.title+(wasSaved?' removed from':' added to')+' the sample shortlist.';
  });
  details.dataset.focus=job.id+'-details';save.dataset.focus=job.id+'-save';
  actions.append(details,save);article.append(actions);
  const detail=element('div','role-detail');detail.id='analysis-'+job.id;detail.hidden=!expanded.has(job.id);
  for(const [title,text] of [['Connection to experience',job.fit],['Check before applying',job.gap],['A concrete next step',job.next]])detail.append(element('h5','',title),element('p','',text));
  article.append(detail);
  return article;
}
function render(focusId,focusAction) {
  const sourceView=view==='sources';
  $('#source-panel').hidden=!sourceView;
  $('#role-panel').hidden=sourceView;
  $('#saved-count').textContent=String(saved.size);
  $('#board-heading').textContent=view==='shortlist'?'Keep a useful next step close.':sourceView?'Every update should leave evidence.':'Make the next step an informed one.';
  $('#board-subtitle').textContent=view==='shortlist'?'Your sample shortlist; resets on reload.':sourceView?'Illustrative outcomes, with failures kept visible.':'Relevant roles, useful evidence and clear next actions.';
  document.querySelectorAll('[data-view]').forEach(button=>{const active=button.dataset.view===view;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});
  document.querySelectorAll('[data-filter]').forEach(button=>{const active=button.dataset.filter===filter;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});
  const query=$('#search').value.trim().toLowerCase();
  const category=$('#category').value;
  const jobs=examples.filter(job=>(view!=='shortlist'||saved.has(job.id))&&(filter==='all'||job.priority===filter)&&(category==='all'||job.category===category)&&[job.title,job.company,...job.stack].join(' ').toLowerCase().includes(query));
  $('#result-count').textContent=jobs.length+' sample '+(jobs.length===1?'role':'roles');
  $('#roles').replaceChildren(...jobs.map(card));
  if(!jobs.length)$('#roles').append(element('p','empty-state',view==='shortlist'?'Save a fictional role from Opportunities to try the shortlist.':'No fictional roles match. Try a broader search or filter.'));
  if(focusId){const target=document.querySelector('[data-focus="'+focusId+'-'+focusAction+'"]');if(target)target.focus({preventScroll:true});else document.querySelector('[data-view="shortlist"]').focus({preventScroll:true});}
}
document.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>{view=button.dataset.view;render();}));
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{filter=button.dataset.filter;render();}));
$('#search').addEventListener('input',()=>render());
$('#category').addEventListener('change',()=>render());
render();
