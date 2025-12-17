// Minimal app logic for portfolio generator + practice browsing
const state = {projects:[], skills:[], experiences:[], template: 'classic'}

function $(id){return document.getElementById(id)}

function renderProjects(){
  const list = $('projectsList'); list.innerHTML=''
  state.projects.forEach((p,idx)=>{
    const el = document.createElement('div'); el.className='project-item'
    el.innerHTML = `<strong>${p.name}</strong><div class="meta">${p.description}</div><div style="margin-top:8px"><button data-idx="${idx}" class="remove">Remove</button></div>`
    list.appendChild(el)
  })
}

function renderSkills(){
  const el = $('skillsList'); if(!el) return; el.innerHTML=''
  state.skills.forEach((s,idx)=>{
    const b = document.createElement('span'); b.className='skill-badge'; b.textContent=s
    const x = document.createElement('button'); x.textContent='x'; x.style.marginLeft='8px'; x.dataset.idx=idx; x.className='remove-skill'; x.style.background='transparent'; x.style.border='0'; x.style.color='var(--muted)'
    const wrap = document.createElement('div'); wrap.style.display='inline-flex'; wrap.style.alignItems='center'; wrap.style.marginRight='6px'; wrap.appendChild(b); wrap.appendChild(x); el.appendChild(wrap)
  })
}

function renderExperiences(){
  const el = $('resumeList'); if(!el) return; el.innerHTML=''
  state.experiences.forEach((ex,idx)=>{
    const d = document.createElement('div'); d.className='resume-item'; d.innerHTML = `<strong>${ex.title} @ ${ex.company}</strong><div class="meta">${ex.start} - ${ex.end}</div><div>${ex.description}</div><div style="margin-top:8px"><button data-idx="${idx}" class="remove-exp">Remove</button></div>`
    el.appendChild(d)
  })
}

function renderPreview(){
  const name = $('fullName').value || 'Your Name'
  const title = $('title').value || 'Title'
  const bio = $('bio').value || ''
  const email = $('email')? $('email').value : ''
  const location = $('location')? $('location').value : ''
  const website = $('website')? $('website').value : ''
  const linkedin = $('linkedin')? $('linkedin').value : ''
  const projects = state.projects.map(p=>`<div style="margin-bottom:8px"><strong>${p.name}</strong><div class="meta">${p.description}</div></div>`).join('')
  const skills = state.skills.map(s=>`<span class="skill-badge">${s}</span>`).join(' ')
  const exps = state.experiences.map(e=>`<div style="margin-bottom:8px"><strong>${e.title} @ ${e.company}</strong><div class="meta">${e.start} - ${e.end}</div><div>${e.description}</div></div>`).join('')
  const templateClass = state.template === 'modern' ? 'template-modern' : 'template-classic'
  if($('currentTemplate')) $('currentTemplate').textContent = state.template
  $('previewContent').innerHTML = `<div class="${templateClass}"><div class="header"><div class="avatar">${name.split(' ').map(n=>n[0]).slice(0,2).join('').toUpperCase()}</div><div style="flex:1"><h3>${name} — <small class="meta">${title}</small></h3><div class="contact"><span>${email}</span><span>${location}</span><span>${website}</span><span>${linkedin}</span></div></div></div><div class="columns"><div><p class="meta">${bio}</p><h4>Projects</h4>${projects}<h4>Experience</h4>${exps}</div><aside><h4>Skills</h4><div class="skills-list">${skills}</div></aside></div></div>`
}

function addProject(){
  const name = prompt('Project name')
  if(!name) return
  const desc = prompt('Short description')||''
  state.projects.push({name,description:desc})
  renderProjects(); renderPreview()
}

function addSkill(){
  const input = $('skillInput'); const val = input.value.trim(); if(!val) return; state.skills.push(val); input.value=''; renderSkills(); renderPreview()
}

function addExperience(){
  const title = prompt('Role / Title'); if(!title) return
  const company = prompt('Company')||''
  const start = prompt('Start (e.g., 2021)')||''
  const end = prompt('End (e.g., Present)')||''
  const desc = prompt('Short description')||''
  state.experiences.push({title,company,start,end,description:desc}); renderExperiences(); renderPreview()
}

function downloadHTML(){
  // Inline minimal styles so downloaded HTML looks polished
  const inlineStylesClassic = `
    body{font-family:Inter,Segoe UI,Arial,sans-serif;color:#071226;padding:24px}
    .template-classic{background:#fff;color:#071226;padding:20px;border-radius:8px}
    .template-classic .avatar{width:84px;height:84px;border-radius:8px;background:linear-gradient(135deg,#e6eef6,#d6e6ff);display:flex;align-items:center;justify-content:center;color:#071226;font-weight:700}
    .skills-list{display:flex;flex-wrap:wrap;gap:6px}
    .skill-badge{background:#f1f4f8;padding:6px 8px;border-radius:999px;font-size:13px;color:#071226}
    .meta{color:#445166}
    .columns{display:grid;grid-template-columns:1fr 320px;gap:18px}
  `
  const inlineStylesModern = `
    body{font-family:Inter,Segoe UI,Arial,sans-serif;color:#e6eef6;padding:24px;background:#071126}
    .template-modern{background:linear-gradient(180deg,#071126 0%,#071021 100%);color:#e6eef6;padding:20px;border-radius:8px}
    .template-modern .avatar{width:84px;height:84px;border-radius:12px;background:linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02));display:flex;align-items:center;justify-content:center;color:var(--accent);font-weight:700}
    .skills-list{display:flex;flex-wrap:wrap;gap:6px}
    .skill-badge{background:rgba(255,255,255,0.03);padding:6px 8px;border-radius:999px;font-size:13px;color:#e6eef6}
    .meta{color:rgba(230,238,246,0.7)}
    .columns{display:grid;grid-template-columns:1fr 320px;gap:18px}
  `
  const inlineStyles = state.template === 'modern' ? inlineStylesModern : inlineStylesClassic
  const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${$('fullName').value||'Portfolio'}</title><style>${inlineStyles}</style></head><body>${$('previewContent').innerHTML}</body></html>`
  const blob = new Blob([html],{type:'text/html'})
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a'); a.href=url; a.download='portfolio.html'; a.click(); URL.revokeObjectURL(url)
}

// Print (Save to PDF)
document.addEventListener('click', e => {
  if(e.target && e.target.id === 'printBtn'){
    // Brief instruction: print dialog can choose Save as PDF
    window.print()
  }
})

function saveLocal(){
  const payload = {name:$('fullName').value,title:$('title').value,bio:$('bio').value,projects:state.projects,skills:state.skills,experiences:state.experiences,template:state.template}
  localStorage.setItem('careerkit.profile',JSON.stringify(payload))
  alert('Saved locally')
}

function loadLocal(){
  try{
    const raw = localStorage.getItem('careerkit.profile'); if(!raw) return
    const p = JSON.parse(raw)
    $('fullName').value = p.name||''; $('title').value=p.title||''; $('bio').value=p.bio||''; state.projects = p.projects||[]; state.skills=p.skills||[]; state.experiences=p.experiences||[]; state.template=p.template||'classic'
    renderProjects(); renderSkills(); renderExperiences(); renderPreview()
  }catch(e){console.error(e)}
}

const API_BASE = (location.hostname === 'localhost' || location.hostname === '127.0.0.1') ? 'http://localhost:3000' : ''

async function ensureRemoteProfile(){
  // If we already have remote id, return it
  const existing = localStorage.getItem('careerkit.remoteProfileId')
  if(existing) return existing
  if(!API_BASE) throw new Error('No API base configured')
  const payload = {name:$('fullName').value,title:$('title').value,bio:$('bio').value,projects:state.projects,skills:state.skills,experiences:state.experiences,template:state.template}
  const headers = {'content-type':'application/json'}
  const res = await fetch(`${API_BASE}/api/profiles`, {method:'POST',headers, body: JSON.stringify({profile: payload})})
  if(!res.ok) throw new Error('Failed to create remote profile')
  const data = await res.json()
  localStorage.setItem('careerkit.remoteProfileId', data.id)
  return data.id
}

async function generateShareLink(){
  const payload = {name:$('fullName').value,title:$('title').value,bio:$('bio').value,projects:state.projects,skills:state.skills,experiences:state.experiences,template:state.template}
  // Try backend first
  if(API_BASE){
    try{
      const headers = {'content-type':'application/json'}
      const res = await fetch(`${API_BASE}/api/profiles`, {method:'POST',headers, body: JSON.stringify({profile: payload})})
      if(res.ok){ const data = await res.json(); const url = `${API_BASE}/p/${data.id}`; prompt('Share this URL', url); return }
    }catch(e){ console.warn('Backend share failed, falling back to hash', e) }
  }
  // Fallback: client-side encoded URL
  const raw = btoa(unescape(encodeURIComponent(JSON.stringify(payload))))
  const url = `${location.origin}${location.pathname}#profile=${raw}`
  prompt('Share this URL', url)
}

// Client-side authentication removed: no sign-in UI or auth libraries are included.

function importFromHash(){
  if(!location.hash) return
  const m = location.hash.match(/profile=([^&]+)/)
  if(!m) return
  try{
    const json = decodeURIComponent(escape(atob(m[1]))); const p = JSON.parse(json)
    $('fullName').value = p.name||''; $('title').value=p.title||''; $('bio').value=p.bio||''; state.projects = p.projects||[]; state.skills=p.skills||[]; state.experiences=p.experiences||[]; state.template=p.template||'classic'; renderProjects(); renderSkills(); renderExperiences(); renderPreview()
  }catch(e){console.error('Failed to import',e)}
}

// If a server-provided profileId is in query params, fetch it from the backend
function importFromQuery(){
  const params = new URLSearchParams(location.search)
  const pid = params.get('profileId')
  if(!pid || !API_BASE) return
  fetch(`${API_BASE}/api/profiles/${pid}`).then(r=>r.json()).then(obj=>{
    if(obj && obj.profile){ const p = obj.profile; $('fullName').value = p.name||''; $('title').value=p.title||''; $('bio').value=p.bio||''; state.projects = p.projects||[]; state.skills=p.skills||[]; state.experiences=p.experiences||[]; state.template=p.template||'classic'; renderProjects(); renderSkills(); renderExperiences(); renderPreview() }
  }).catch(e=>console.error('Failed to import remote profile', e))
}

document.addEventListener('click',e=>{
  if(e.target.id==='addProjectBtn') addProject()
  if(e.target.id==='exportHtmlBtn') downloadHTML()
  if(e.target.id==='saveLocalBtn') saveLocal()
  if(e.target.classList.contains('remove')){
    const idx = Number(e.target.dataset.idx); state.projects.splice(idx,1); renderProjects(); renderPreview()
  }
  if(e.target.id==='addSkillBtn') addSkill()
  if(e.target.classList.contains('remove-skill')){ const idx=Number(e.target.dataset.idx); state.skills.splice(idx,1); renderSkills(); renderPreview() }
  if(e.target.id==='addExperienceBtn') addExperience()
  if(e.target.classList.contains('remove-exp')){ const idx=Number(e.target.dataset.idx); state.experiences.splice(idx,1); renderExperiences(); renderPreview() }
  if(e.target.classList && e.target.classList.contains('template-card')){
    document.querySelectorAll('.template-card').forEach(c=>c.classList.remove('active'))
    e.target.classList.add('active'); state.template = e.target.dataset.template; renderPreview()
  }
  if(e.target.id==='shareBtn') generateShareLink()
  if(e.target.classList && e.target.classList.contains('bookmark')){
    const id = Number(e.target.dataset.id)
    if(bookmarks.has(id)){ bookmarks.delete(id) } else { bookmarks.add(id) }
    localStorage.setItem('careerkit.bookmarks', JSON.stringify([...bookmarks]))
    renderQuestions()
  }
  if(e.target.classList && e.target.classList.contains('show-hint')){
    const id = e.target.dataset.id; const hint = document.querySelector(`.hint[data-id="${id}"]`); hint.style.display = hint.style.display === 'none' ? 'block' : 'none'
  }
  if(e.target.classList && e.target.classList.contains('mark-practiced')){
    const id = Number(e.target.dataset.id);
    const already = !!progress[id]
    progress[id] = true
    localStorage.setItem('careerkit.progress', JSON.stringify(progress))
    renderQuestions()
    if(!already) recordDailyPractice(id)
  }
  if(e.target.id==='startTimedBtn') startTimedSession()
  if(e.target.classList && e.target.classList.contains('open-editor')) openEditorForQuestion(e.target.dataset.id)
  if(e.target && e.target.id==='downloadQuestionsBtn'){
    const blob = new Blob([JSON.stringify(questions, null, 2)], {type:'application/json'});
    const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'questions.json'; a.click(); URL.revokeObjectURL(url)
  }
  if(e.target && e.target.id==='exportProgressBtn') exportProgress()
  if(e.target && e.target.id==='syncProgressBtn') syncProgress()
})

document.addEventListener('input', ()=> renderPreview())

// Timed session
function startTimedSession(){
  if(session.running){ stopTimedSession(); return }
  // collect filtered questions
  const topic = $('topicFilter').value
  const diff = $('difficultyFilter').value
  const s = $('search').value.toLowerCase()
  session.questions = questions.filter(q=>{ if(topic && q.topic!==topic) return false; if(diff && q.difficulty!==diff) return false; if(s && !(q.title.toLowerCase().includes(s) || q.prompt.toLowerCase().includes(s))) return false; return true })
  if(!session.questions.length){ alert('No questions match filters') ; return }
  session.running=true; session.index=0; session.sessionSeconds=0; session.startTime=Date.now(); document.getElementById('startTimedBtn').textContent='Stop Session'
  session.interval = setInterval(()=>{ session.sessionSeconds++; const m = Math.floor(session.sessionSeconds/60); const s2 = session.sessionSeconds%60; $('sessionTimer').textContent = `${String(m).padStart(2,'0')}:${String(s2).padStart(2,'0')}` },1000)
}

function stopTimedSession(){
  session.running=false; clearInterval(session.interval); session.interval=null; document.getElementById('startTimedBtn').textContent='Start Timed Session'
}

// Minimal editor load (Monaco) placeholder
function openEditorForQuestion(id){
  const q = questions.find(x=>x.id==id); if(!q){ alert('Question not found'); return }
  let panel = document.getElementById('editorPanel'); if(!panel){ panel = document.createElement('div'); panel.id='editorPanel'; panel.style.position='fixed'; panel.style.right='20px'; panel.style.bottom='20px'; panel.style.width='520px'; panel.style.height='420px'; panel.style.background='#0b1220'; panel.style.border='1px solid rgba(255,255,255,0.03)'; panel.style.borderRadius='8px'; panel.style.padding='8px'; panel.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center"><strong>${q.title}</strong><button id="closeEditor">Close</button></div><div id="editorContainer" style="height:340px;margin-top:8px;background:#fff;color:#000"></div>`; document.body.appendChild(panel); document.getElementById('closeEditor').addEventListener('click',()=>panel.remove())
    // load monaco from CDN
    const s = document.createElement('script'); s.src='https://unpkg.com/monaco-editor@0.39.0/min/vs/loader.js'; s.onload = ()=>{
      // require and create simple editor
      window.require.config({ paths: { 'vs': 'https://unpkg.com/monaco-editor@0.39.0/min/vs' } });
      window.require(['vs/editor/editor.main'], function() {
        const editor = monaco.editor.create(document.getElementById('editorContainer'), { value: '// write code here', language: 'javascript', theme:'vs-dark' });
      });
    }
    document.body.appendChild(s)
  }
}

// Questions loading and filters
let questions = []
let bookmarks = new Set(JSON.parse(localStorage.getItem('careerkit.bookmarks')||'[]'))
let progress = JSON.parse(localStorage.getItem('careerkit.progress')||'{}')
let session = {running:false,questions:[],index:0,startTime:0,interval:null,sessionSeconds:0}
// dailyProgress structure: { 'YYYY-MM-DD': { ids: [qid,...] } }
let dailyProgress = JSON.parse(localStorage.getItem('careerkit.dailyProgress')||'{}')

function getToday(){
  return new Date().toISOString().slice(0,10)
}

function recordDailyPractice(qid){
  const today = getToday()
  dailyProgress[today] = dailyProgress[today] || {ids: []}
  if(!dailyProgress[today].ids.includes(qid)){
    dailyProgress[today].ids.push(qid)
    localStorage.setItem('careerkit.dailyProgress', JSON.stringify(dailyProgress))
  }
  renderDailyProgress()
}

function renderDailyProgress(){
  const today = getToday()
  if($('todayDate')) $('todayDate').textContent = today
  const todayCount = (dailyProgress[today] && dailyProgress[today].ids.length) || 0
  if($('todayCount')) $('todayCount').textContent = todayCount
  // seven-day summary
  const days = Object.keys(dailyProgress).sort().slice(-7)
  let sum = 0
  const recent = []
  days.forEach(d=>{ const n = (dailyProgress[d] && dailyProgress[d].ids.length) || 0; sum += n; recent.push(`${d}: ${n}`) })
  if($('sevenDayCount')) $('sevenDayCount').textContent = sum
  if($('progressHistory')) $('progressHistory').textContent = recent.length ? recent.join(' • ') : 'Recent: —'
}

function exportProgress(){
  const blob = new Blob([JSON.stringify(dailyProgress, null, 2)], {type:'application/json'})
  const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'progress.json'; a.click(); URL.revokeObjectURL(url)
}

function syncProgress(){
  if(!API_BASE){ alert('No backend configured (running static).'); return }
  // Ensure remote profile exists
  ensureRemoteProfile().then(id=>{
    const headers = {'content-type':'application/json'}
    fetch(`${API_BASE}/api/progress`, {method:'POST',headers,body:JSON.stringify({profileId:id,dailyProgress})}).then(r=>{
      if(r.ok){ alert('Progress synced to server') } else { alert('Sync failed') }
    }).catch(e=>{ console.error(e); alert('Sync error') })
  }).catch(e=>{ console.error(e); alert('Failed to create remote profile') })
}
async function loadQuestions(){
  // Try loading a large dataset first; if not found, fall back to bundled file; if that fails, generate in-memory dataset.
  try{
    let res = await fetch('data/questions_large.json')
    if(res && res.ok){ questions = await res.json(); populateFilters(); renderQuestions(); return }
    res = await fetch('data/questions.json')
    if(res && res.ok){ questions = await res.json(); populateFilters(); renderQuestions(); return }
    // fallback: generate synthetic dataset with 520 entries
    questions = generateLargeQuestions(520); populateFilters(); renderQuestions();
  }catch(e){ console.error('Failed to load questions, generating locally', e); questions = generateLargeQuestions(520); populateFilters(); renderQuestions(); }
}

function generateLargeQuestions(count){
  const topics = ['algorithms','system-design','frontend','backend','behavioral','databases','devops','ml','security','concurrency']
  const difficulties = ['easy','medium','hard']
  const templates = {
    'algorithms': [
      ['Array: Sliding window sum','Given an array and window size k, compute moving sums and discuss sliding-window optimization.'],
      ['Linked List: Reverse and detect cycle','Implement reversal of a singly linked list and discuss cycle detection.'],
      ['Graph: Shortest path','Discuss Dijkstra and alternatives; implement for non-negative weights.'],
      ['Dynamic Programming: Subset/Knapsack','Formulate a DP solution for subset optimization problems.']
    ],
    'system-design': [
      ['Design: URL shortener','Design a scalable URL shortener and discuss unique id generation and analytics.'],
      ['Design: Chat system','Design a realtime chat system with delivery guarantees and scaling.']
    ],
    'frontend': [
      ['CSS: Responsive card grid','Create a responsive card grid and discuss performance and accessibility.'],
      ['JS: Debounce vs Throttle','Explain difference and use-cases; implement examples.']
    ],
    'backend': [
      ['API: Rate limiting','Design and implement rate-limiting strategy for HTTP APIs.'],
      ['Caching: Invalidation','Discuss cache invalidation and strategies to avoid stale reads.']
    ],
    'behavioral': [
      ['Behavioral: Postmortem','Describe a time you led a postmortem and its outcomes.'],
      ['Behavioral: Team conflict','Explain resolving conflict and lessons learned.']
    ],
    'databases': [
      ['Indexing','Explain B-tree and hash index tradeoffs.'],
      ['Transactions','Discuss ACID and isolation levels with examples.']
    ],
    'devops': [
      ['CI/CD pipeline','Design a CI/CD pipeline for microservices with rollout and rollback.'],
      ['Observability','Outline monitoring, metrics and alerting strategy.']
    ],
    'ml': [
      ['Model evaluation','Explain precision/recall tradeoffs on imbalanced datasets.'],
      ['Feature engineering','Discuss approaches for tabular features.']
    ],
    'security': [
      ['Web security','Explain XSS and CSRF and mitigations.']
    ],
    'concurrency': [
      ['Concurrency: Locks vs lock-free','Discuss locking primitives, deadlock and lock-free approaches.']
    ]
  }

  const out = []
  let id = 1
  for(let i=0;i<count;i++){
    const topic = topics[i % topics.length]
    const tpls = templates[topic]
    const tpl = tpls[i % tpls.length]
    const difficulty = difficulties[i % difficulties.length]
    out.push({
      id: id,
      title: `${id}. ${tpl[0]}`,
      topic: topic,
      difficulty: difficulty,
      prompt: tpl[1],
      sample_answer: 'Describe a correct approach, analyze complexity, and discuss trade-offs.',
      hint: 'Consider edge cases and complexity.',
      tags: [topic]
    })
    id++
  }
  return out
}

function populateFilters(){
  const topics = Array.from(new Set(questions.map(q=>q.topic)))
  const sel = $('topicFilter'); topics.forEach(t=>{const o=document.createElement('option'); o.value=t; o.textContent=t; sel.appendChild(o)})
}

function renderQuestions(){
  const topic = $('topicFilter').value
  const diff = $('difficultyFilter').value
  const s = $('search').value.toLowerCase()
  const el = $('questions'); el.innerHTML=''
  questions.filter(q=>{
    if(topic && q.topic!==topic) return false
    if(diff && q.difficulty!==diff) return false
    if(s && !(q.title.toLowerCase().includes(s) || q.prompt.toLowerCase().includes(s))) return false
    return true
  }).forEach(q=>{
    const node = document.createElement('div'); node.className='question'
    const isBook = bookmarks.has(q.id)
    const practiced = progress[q.id]
    node.innerHTML = `<div style="display:flex;align-items:center"><strong style="flex:1">${q.title}</strong><div><button class="bookmark" data-id="${q.id}">${isBook? '★':'☆'}</button></div></div><div class="meta">${q.topic} • ${q.difficulty}${practiced? ' • practiced':''}</div><p>${q.prompt}</p><div style="display:flex;gap:8px"><button data-id="${q.id}" class="show-hint">Show hint</button><button data-id="${q.id}" class="mark-practiced">Mark practiced</button><button data-id="${q.id}" class="open-editor">Open editor</button></div><div class="hint" data-id="${q.id}" style="display:none;margin-top:8px"><details><summary>Sample answer</summary><p class="meta">${q.sample_answer}</p></details></div>`
    el.appendChild(node)
  })
  if($('progressCount')) $('progressCount').textContent = Object.keys(progress).length
  if($('questionsCount')) $('questionsCount').textContent = questions.length
}

document.getElementById('topicFilter').addEventListener('change', renderQuestions)
document.getElementById('difficultyFilter').addEventListener('change', renderQuestions)
document.getElementById('search').addEventListener('input', renderQuestions)
loadQuestions(); importFromHash(); importFromQuery(); loadLocal(); renderPreview(); renderDailyProgress();
