const express = require('express')
const fs = require('fs')
const path = require('path')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json({limit:'1mb'}))

const DATA_FILE = path.join(__dirname, 'server_data.json')
let state = {profiles:{}, progress:{}}

try{
  if(fs.existsSync(DATA_FILE)){
    state = JSON.parse(fs.readFileSync(DATA_FILE,'utf8') || '{}')
    state.profiles = state.profiles || {}
    state.progress = state.progress || {}
  }
}catch(e){ console.error('Failed load data file', e) }

// No server-side auth by default: this backend stores profiles and progress anonymously.

function persist(){
  try{ fs.writeFileSync(DATA_FILE, JSON.stringify(state,null,2)) }catch(e){ console.error('Persist failed', e) }
}

function makeId(){
  return Date.now().toString(36) + Math.random().toString(36).slice(2,8)
}

// Token verification removed. To add authentication, implement token verification here and
// add owner checks in the endpoints below.

app.get('/health', (req,res) => res.json({ok:true}))

// Create profile
app.post('/api/profiles', async (req,res) => {
  const profile = req.body.profile
  if(!profile) return res.status(400).json({error:'missing profile'})
  const id = makeId()
  state.profiles[id] = {id, profile, created: new Date().toISOString(), ownerUid: null}
  persist()
  res.json({id, url:`/p/${id}`})
})

// Get profile
app.get('/api/profiles/:id', (req,res) => {
  const id = req.params.id
  const obj = state.profiles[id]
  if(!obj) return res.status(404).json({error:'not found'})
  res.json(obj)
})

// Get profile(s) for current auth user (if any)
// /api/myprofile removed: server does not track authenticated owners by default.

// Save progress for profileId
app.post('/api/progress', async (req,res) => {
  const {profileId, dailyProgress} = req.body
  if(!profileId) return res.status(400).json({error:'missing profileId'})
  try{
    state.progress[profileId] = state.progress[profileId] || {history:{}}
    for(const d in (dailyProgress||{})){
      state.progress[profileId].history[d] = dailyProgress[d]
    }
    state.progress[profileId].updated = new Date().toISOString()
    persist()
    res.json({ok:true})
  }catch(e){ console.error(e); res.status(500).json({error:'server error'}) }
})

// Get progress
app.get('/api/progress/:profileId', (req,res)=>{
  const id = req.params.profileId
  const p = state.progress[id]
  if(!p) return res.status(404).json({error:'not found'})
  res.json(p)
})

// Public short link redirect: return frontend URL to open profile (uses query param profileId)
app.get('/p/:id', (req,res)=>{
  const id = req.params.id
  if(!state.profiles[id]) return res.status(404).send('Not found')
  // Simple redirect to front-end with profileId in query
  const frontend = req.headers.referer ? req.headers.referer.split('?')[0] : '/' 
  return res.redirect(`${frontend}?profileId=${id}`)
})

const PORT = process.env.PORT || 3000
app.listen(PORT, ()=> console.log(`CareerKit server listening on ${PORT}`))
