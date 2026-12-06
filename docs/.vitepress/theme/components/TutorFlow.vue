<script setup>
import { ref, computed, onMounted } from 'vue'

const props = defineProps({ mode: { type: String, default: 'A' } })
const tutors = [
  { id:'maya', name:'Maya Chen', initials:'MC', subject:'Calculus', specialty:'Limits, derivatives and integrals', level:'Peer tutor · Demo profile', slots:['Monday 4:00 PM','Tuesday 3:00 PM'], color:'#e8e8ff' },
  { id:'jordan', name:'Jordan Lee', initials:'JL', subject:'Calculus', specialty:'Word problems and exam review', level:'Peer tutor · Demo profile', slots:['Wednesday 5:00 PM','Friday 1:00 PM'], color:'#e2f4ed' },
  { id:'avery', name:'Avery Smith', initials:'AS', subject:'Physics', specialty:'Mechanics and lab preparation', level:'Peer tutor · Demo profile', slots:['Monday 6:00 PM','Thursday 2:00 PM'], color:'#e8f3ff' },
  { id:'sam', name:'Sam Rivera', initials:'SR', subject:'Data Science', specialty:'Python, pandas and visualization', level:'Peer tutor · Demo profile', slots:['Tuesday 6:00 PM','Thursday 5:00 PM'], color:'#fbe9e5' }
]
const subject = ref('Calculus')
const goal = ref('Exam review')
const selectedTutorId = ref('')
const selectedSlot = ref('')
const requests = ref([])
const error = ref('')
const success = ref(false)
const persisted = ref(false)
const storageKey = 'campus-tutor-connect-demo-v1'
const selectedTutor = computed(()=>tutors.find(t=>t.id===selectedTutorId.value))
const visibleTutors = computed(()=>{
  const arr = tutors.filter(t=>t.subject===subject.value)
  return props.mode === 'B' && goal.value==='Exam review' ? [...arr].reverse() : arr
})
function selectTutor(t) { selectedTutorId.value=t.id; selectedSlot.value=''; error.value=''; success.value=false; persisted.value=false }
function submitRequest(){
  error.value=''
  success.value=false
  persisted.value=false
  if(!selectedTutor.value || !selectedSlot.value){error.value='Select a sample tutor and a time before creating a request.'; return}
  const entry={ id:'DEMO-'+Date.now().toString(36).toUpperCase()+'-'+Math.random().toString(36).slice(2,6).toUpperCase(), tutor:selectedTutor.value.name, subject:subject.value, slot:selectedSlot.value, status:'Requested / Pending', mode:props.mode, created:new Date().toISOString()}
  requests.value=[entry,...requests.value].slice(0,20)
  try {localStorage.setItem(storageKey,JSON.stringify(requests.value)); persisted.value=true} catch(e) { error.value='This browser prevented saving. The request is visible now but will not remain after reload.' }
  success.value=true
}
function clearRequests(){requests.value=[];success.value=false;persisted.value=false;error.value='';try{localStorage.removeItem(storageKey)}catch(e){error.value='This browser prevented clearing saved demo requests. They may reappear after reloading.'}}
onMounted(()=>{try{const data=JSON.parse(localStorage.getItem(storageKey)||'[]');if(Array.isArray(data))requests.value=data.filter(x=>x&&typeof x.id==='string'&&typeof x.tutor==='string'&&typeof x.status==='string').slice(0,20)}catch(e){requests.value=[]}})
</script>

<template>
<section class="tc">
  <div class="tc-hero">
    <span class="tc-pill">CAMPUS TUTOR CONNECT · VERSION {{ mode }}</span>
    <h2>{{ mode==='A' ? 'Find the right tutor, your way.' : 'Get matched with a starting shortlist.' }}</h2>
    <p>{{ mode==='A' ? 'Explore sample tutor profiles by subject, pick a time, and make a demo request.' : 'Tell us your subject and goal. A simple sample rule suggests tutors to explore; it is not AI matching.' }}</p>
    <div class="tc-notice" role="note">Demo only · Fictional tutor profiles and time slots · No real booking or tutor confirmation</div>
  </div>
  <p v-if="error" class="tc-error" role="alert">{{error}}</p>
  <div class="tc-layout">
    <div class="tc-main">
      <div class="tc-panel">
        <h3 class="tc-step">STEP 1 <span>Choose what you need</span></h3>
        <div class="tc-fields">
          <label>Subject<select v-model="subject" @change="selectedTutorId='';selectedSlot='';success=false"><option>Calculus</option><option>Physics</option><option>Data Science</option></select></label>
          <label v-if="mode==='B'">Main goal<select v-model="goal" @change="selectedTutorId='';selectedSlot='';success=false"><option>Exam review</option><option>Understand concepts</option><option>Homework practice</option></select></label>
        </div>
        <p v-if="mode==='B'" class="tc-subtle">Illustrative recommendation: demo profiles are ordered by a simple goal rule. Qualifications and availability are not verified.</p>
      </div>
      <div class="tc-panel">
        <h3 class="tc-step">STEP 2 <span>{{ mode==='A' ? 'Compare sample tutors' : 'Explore your sample shortlist' }}</span></h3>
        <div class="tc-cards">
          <button v-for="t in visibleTutors" :key="t.id" type="button" class="tc-card" :class="{'tc-selected': selectedTutorId===t.id}" :aria-pressed="selectedTutorId===t.id" @click="selectTutor(t)">
            <span class="tc-avatar" :style="{background:t.color}">{{t.initials}}</span>
            <span class="tc-card-text"><strong>{{t.name}}</strong><small>{{t.level}}</small><span>{{t.specialty}}</span><em>{{t.slots.length}} example times · Select tutor</em></span>
          </button>
        </div>
      </div>
      <div class="tc-panel">
        <h3 class="tc-step">STEP 3 <span>Request a sample session</span></h3>
        <p v-if="!selectedTutor" class="tc-subtle">Choose a tutor above to view example times.</p>
        <div v-else>
          <p><strong>{{selectedTutor.name}}</strong> · {{selectedTutor.subject}}</p>
          <label class="tc-slot">Example time<select v-model="selectedSlot"><option value="">Choose an available demo time</option><option v-for="slot in selectedTutor.slots" :key="slot">{{slot}}</option></select></label>
          <p class="tc-subtle">This request will remain pending. Nothing is sent to a real tutor.</p>
        </div>
        <button type="button" class="tc-primary" @click="submitRequest">Create demo request</button>
        <div v-if="success && requests.length" class="tc-receipt" role="status" aria-live="polite">
          <strong>{{ persisted ? 'Request saved' : 'Request created for this page' }} — Requested / Pending</strong>
          <p>Reference: <code>{{requests[0].id}}</code></p>
          <p>{{requests[0].tutor}} · {{requests[0].subject}} · {{requests[0].slot}}</p>
          <small>{{ persisted ? 'Demo record saved in this browser. Refresh and find the same reference below.' : 'This request could not be saved and will not be available after refreshing.' }}</small>
        </div>
      </div>
    </div>
    <aside class="tc-side tc-panel" aria-label="Your demo requests">
      <h3 class="tc-step">YOUR DEMO REQUESTS <span>Saved in this browser</span></h3>
      <p v-if="!requests.length" class="tc-subtle">No saved requests yet. Complete a sample request to see it here, even after refreshing.</p>
      <ul v-else class="tc-history"><li v-for="r in requests" :key="r.id"><strong>{{r.tutor}}</strong><small>{{r.subject}} · {{r.slot}}</small><span>{{r.status}}</span><code>{{r.id}}</code></li></ul>
      <button class="tc-clear" type="button" @click="clearRequests">Clear demo requests</button>
      <div class="tc-side-note"><strong>Privacy by design</strong><p>No student names, emails, passwords, real bookings or payment details are requested. Demo choices are stored locally on this device; clearing browser storage also removes them.</p></div>
    </aside>
  </div>
</section>
</template>

<style scoped>
.tc{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:var(--vp-c-text-1);margin:24px 0}.tc-hero{border-radius:24px;padding:36px;background:linear-gradient(130deg,#eaf2ff,#f5f2ff 58%,#e9faf6);color:#1f3154}.tc-hero h2{font-size:clamp(26px,4vw,39px);letter-spacing:-.04em;line-height:1.14;margin:16px 0 10px}.tc-hero p{color:#435373;max-width:580px}.tc-pill{letter-spacing:.13em;font-size:11px;font-weight:800;color:#375cc8}.tc-notice{margin-top:20px;border:1px solid #b9cee8;border-radius:10px;background:#ffffffaf;padding:10px 14px;font-size:12px;font-weight:650}.tc-layout{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(240px,1fr);gap:20px;margin-top:22px}.tc-main{display:grid;gap:20px}.tc-panel{padding:24px;border:1px solid var(--vp-c-divider);border-radius:18px;background:var(--vp-c-bg-soft);min-width:0}.tc-step{font-size:11px;letter-spacing:.12em;font-weight:850;color:var(--vp-c-brand-1);margin:0 0 20px}.tc-step span{display:block;color:var(--vp-c-text-1);font-size:19px;letter-spacing:-.02em;margin-top:7px}.tc-fields{display:flex;flex-wrap:wrap;gap:14px}.tc label{font-weight:650;font-size:13px;display:flex;flex-direction:column;gap:7px;flex:1;min-width:170px}.tc select{width:100%;font:inherit;padding:12px 14px;border:1px solid var(--vp-c-divider);border-radius:10px;background:var(--vp-c-bg);color:var(--vp-c-text-1)}.tc-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.tc-card{display:flex;align-items:flex-start;gap:12px;text-align:left;background:var(--vp-c-bg);border:1px solid var(--vp-c-divider);border-radius:14px;padding:15px;cursor:pointer;color:var(--vp-c-text-1);min-width:0}.tc-card:hover,.tc-card:focus-visible{border-color:var(--vp-c-brand-1);box-shadow:0 2px 14px #667ab91c}.tc-selected{border:2px solid var(--vp-c-brand-1);padding:14px}.tc-avatar{flex:0 0 45px;height:45px;display:grid;place-items:center;border-radius:13px;color:#283b6a;font-weight:850}.tc-card-text{display:flex;flex-direction:column;gap:5px;overflow-wrap:anywhere}.tc-card-text strong{font-size:15px}.tc-card-text small,.tc-subtle{font-size:13px;color:var(--vp-c-text-2)}.tc-card-text span{font-size:13px;line-height:1.4}.tc-card-text em{font-size:12px;font-style:normal;font-weight:700;color:var(--vp-c-brand-1)}.tc-slot{margin:18px 0}.tc-primary{padding:13px 21px;background:var(--vp-c-brand-1);color:#fff;border:none;border-radius:10px;font-weight:750;cursor:pointer}.tc-primary:hover{filter:brightness(1.08)}.tc-error{color:#c03232;font-weight:650;font-size:13px}.tc-receipt{margin-top:18px;padding:17px;border-left:4px solid #28967a;background:var(--vp-c-bg);border-radius:8px;overflow-wrap:anywhere}.tc-receipt p{margin:6px 0;font-size:13px}.tc-receipt small{font-size:12px}.tc-history{padding:0;list-style:none}.tc-history li{border-bottom:1px solid var(--vp-c-divider);padding:12px 0;display:flex;flex-direction:column;gap:5px;overflow-wrap:anywhere}.tc-history small{font-size:12px;color:var(--vp-c-text-2)}.tc-history span{font-size:12px;color:#29856d;font-weight:700}.tc-history code{font-size:11px}.tc-clear{margin-top:14px;border:1px solid var(--vp-c-divider);background:var(--vp-c-bg);padding:9px 12px;border-radius:8px;cursor:pointer;color:var(--vp-c-text-1);font-weight:650}.tc-side-note{margin-top:25px;padding-top:20px;border-top:1px solid var(--vp-c-divider);font-size:13px;color:var(--vp-c-text-2)}.tc-side-note p{margin-top:6px}.tc button:focus-visible,.tc select:focus-visible{outline:3px solid #4d84e9;outline-offset:2px}@media(max-width:760px){.tc-layout{grid-template-columns:1fr}.tc-cards{grid-template-columns:1fr}.tc-hero{padding:24px}.tc-panel{padding:18px}}

.tc-hero h2{border:0;padding:0}
.dark .tc-hero{background:linear-gradient(130deg,#26364a,#303349 58%,#263e40);color:#e5edf8;border:1px solid #46546a}
.dark .tc-hero h2{color:#e5edf8;border-top-color:#46546a}
.dark .tc-hero p{color:#c2cddd}
.dark .tc-pill{color:#a9c4fa}
.dark .tc-notice{background:#303d50;border-color:#506078;color:#dbe5f4}
.dark .tc-panel{background:#222832;border-color:#394352}
.dark .tc-card,.dark .tc select,.dark .tc-clear,.dark .tc-receipt{background:#29313e;border-color:#465366}
.dark .tc-avatar{background:#384960!important;color:#dce8fc}
.dark .tc-primary{background:#526da6;color:#fff}
.dark .tc-history span{color:#92d6bd}
.dark .tc-error{color:#ffaaaa}
.dark .tc-selected{border-color:#a4baf0}

.tc-hero{background-image:radial-gradient(ellipse at 86% 18%,rgba(96,123,191,.16),transparent 36%),radial-gradient(ellipse at 15% 100%,rgba(85,172,150,.13),transparent 42%),linear-gradient(130deg,#eaf2ff,#f5f2ff 58%,#e9faf6)}
.dark .tc-hero{background-image:radial-gradient(ellipse at 86% 18%,rgba(138,162,218,.17),transparent 36%),radial-gradient(ellipse at 15% 100%,rgba(105,185,160,.12),transparent 42%),linear-gradient(130deg,#26364a,#303349 58%,#263e40)}
</style>