
// Basic utilities
const $ = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => [...root.querySelectorAll(sel)];
const toast = (msg) => {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  setTimeout(()=> el.hidden = true, 2400);
};

// Demo job data
const JOBS = [
  {id:1, title:'Frontend Developer', company:'Acme Labs', loc:'Coimbatore, TN', type:'Full-time', exp:'0–2 years', tags:['#frontend','#react','#remote'], posted:'2025-08-22', salary:'₹5–7 LPA',
   highlights:['Work with React and modern tooling','Build accessible, responsive UIs','Collaborate with designers and backend team'],
   body:`
   <h2 class="h">About the role</h2>
   <p>We are looking for a frontend developer to craft delightful user experiences.</p>
   <h3>Responsibilities</h3>
   <ul class="bullet"><li>Develop features with React</li><li>Ensure accessibility and performance</li><li>Write clean, maintainable code</li></ul>
   <h3>Requirements</h3>
   <ul class="bullet"><li>Strong HTML, CSS, JS</li><li>Familiarity with Git</li><li>Basics of REST APIs</li></ul>`},
  {id:2, title:'Backend Engineer', company:'Nimbus Works', loc:'Remote', type:'Contract', exp:'2–5 years', tags:['#backend','#node','#remote'], posted:'2025-08-18', salary:'₹8–12 LPA',
   highlights:['Design scalable APIs','Work with databases','Own microservices'],
   body:`
   <h2 class="h">About the role</h2>
   <p>Build reliable backend services at scale.</p>
   <h3>Requirements</h3><ul class="bullet"><li>Node.js, Express</li><li>SQL/NoSQL</li><li>Cloud fundamentals</li></ul>`},
  {id:3, title:'Full‑Stack Intern', company:'PixelForge', loc:'Chennai, TN', type:'Internship', exp:'Fresher', tags:['#internship','#fullstack'], posted:'2025-08-25', salary:'₹15K/month',
   highlights:['Mentored by senior engineers','Real product exposure','Stipend & PPO opportunity'],
   body:`<p>Jumpstart your career as a full‑stack intern working across the stack.</p>`},
  {id:4, title:'UI/UX Designer', company:'BrightPath', loc:'Bengaluru, KA', type:'Full-time', exp:'0–2 years', tags:['#design','#frontend'], posted:'2025-08-20', salary:'₹6–9 LPA',
   highlights:['Design system contribution','User research & testing','High‑fidelity prototyping'],
   body:`<p>Bridge user needs and product goals with thoughtful design.</p>`},
  {id:5, title:'DevOps Engineer', company:'CloudSync', loc:'Pune, MH', type:'Full-time', exp:'2–5 years', tags:['#devops'], posted:'2025-08-12', salary:'₹10–15 LPA',
   highlights:['CI/CD ownership','Infra as Code','Observability'],
   body:`<p>Own the software delivery pipeline and platform reliability.</p>`},
  {id:6, title:'Django Developer', company:'DataNest', loc:'Coimbatore, TN', type:'Part-time', exp:'2–5 years', tags:['#backend','#python'], posted:'2025-08-15', salary:'₹4–8 LPA',
   highlights:['Build REST APIs','Auth & RBAC','Admin customization'],
   body:`<p>Help us scale our internal tools with Django.</p>`},
];

// Render helpers
const jobCard = (j) => `
  <article class="card job-card">
    <div class="job-meta">
      <span class="badge">${j.company}</span>
      <span class="badge">${j.loc}</span>
      <span class="badge">${j.type}</span>
    </div>
    <h3><a href="job.html?id=${j.id}">${j.title}</a></h3>
    <p class="muted">${j.salary} • Posted ${new Date(j.posted).toLocaleDateString()}</p>
    <div class="job-meta">${j.tags.map(t=>`<span class="badge">${t}</span>`).join('')}</div>
  </article>
`;

// Router-ish utils
const params = new URLSearchParams(location.search);
const page = document.documentElement.getAttribute('data-page');

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Home page: count-up and featured jobs
if (page === 'home'){
  // Count-up stats
  $$('.stat-num').forEach(el => {
    const target = Number(el.dataset.count||0);
    let n = 0;
    const step = Math.max(1, Math.floor(target/40));
    const tick = () => {
      n += step;
      if (n >= target){ el.textContent = target; }
      else { el.textContent = n; requestAnimationFrame(tick); }
    };
    requestAnimationFrame(tick);
  });

  // Featured jobs (first 3)
  const featured = $('#featuredJobs');
  if (featured){
    featured.innerHTML = JOBS.slice(0,3).map(jobCard).join('');
  }
}

// Jobs listing page
if (page === 'jobs'){
  const jobList = $('#jobList');
  const pagination = $('#pagination');
  const qEl = $('#q');
  const locEl = $('#loc');
  const typeEl = $('#type');
  const expEl = $('#exp');

  // Prefill from query
  qEl.value = params.get('q') || '';
  locEl.value = params.get('loc') || '';

  const PAGE_SIZE = 4;
  let current = 1;

  const applyFilters = () => {
    const q = qEl.value.trim().toLowerCase();
    const loc = locEl.value.trim().toLowerCase();
    const type = typeEl.value;
    const exp = expEl.value;

    let filtered = JOBS.filter(j =>
      (!q || (j.title.toLowerCase().includes(q) || j.tags.join(' ').toLowerCase().includes(q))) &&
      (!loc || j.loc.toLowerCase().includes(loc)) &&
      (!type || j.type === type) &&
      (!exp || j.exp === exp)
    );
    return filtered;
  };

  const render = () => {
    const list = applyFilters();
    const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    current = Math.min(current, pages);
    const start = (current - 1) * PAGE_SIZE;
    const paged = list.slice(start, start+PAGE_SIZE);
    jobList.innerHTML = paged.map(jobCard).join('') || '<p class="muted">No jobs match your filters.</p>';
    // pagination
    pagination.innerHTML = '';
    for (let i=1;i<=pages;i++){
      const a = document.createElement('a');
      a.textContent = i;
      a.href = '#';
      a.className = 'page' + (i===current?' active':'');
      a.addEventListener('click', (e)=>{e.preventDefault(); current = i; render(); window.scrollTo({top:0,behavior:'smooth'});});
      pagination.appendChild(a);
    }
  };

  // Quick filters
  $$('.check input').forEach(cb => {
    cb.addEventListener('change', () => {
      if (cb.checked){
        qEl.value = (qEl.value + ' ' + cb.dataset.q).trim();
      }else{
        qEl.value = qEl.value.replace(cb.dataset.q,'').trim();
      }
      render();
    });
  });

  $('#filters').addEventListener('submit', (e)=>{ e.preventDefault(); current = 1; render(); });
  $('#clearFilters').addEventListener('click', (e)=>{ e.preventDefault();
    qEl.value=''; locEl.value=''; typeEl.value=''; expEl.value=''; current=1; render();
  });

  render();
}

// Job details page
if (page === 'job'){
  const id = Number(new URLSearchParams(location.search).get('id')) || 1;
  const job = JOBS.find(j=> j.id === id) || JOBS[0];
  $('#jobCrumb').textContent = job.title;
  $('#jobTitle').textContent = job.title;
  $('#jobMeta').textContent = `${job.company} • ${job.loc} • ${job.type} • ${job.salary}`;
  $('#jobBody').innerHTML = job.body;
  const hl = $('#highlights');
  hl.innerHTML = job.highlights.map(x=> `<li>${x}</li>`).join('');

  const logo = $('#companyLogo');
  logo.textContent = (job.company.match(/[A-Z]/g)||job.company.slice(0,2)).slice(0,2).join('');

  const applyBtn = $('#applyBtn');
  applyBtn.href = `apply.html?id=${job.id}`;

  $('#shareCopy').addEventListener('click', (e)=>{
    e.preventDefault();
    navigator.clipboard.writeText(location.href).then(()=> toast('Link copied to clipboard'));
  });
}

// Application page
if (page === 'apply'){
  const id = Number(new URLSearchParams(location.search).get('id')) || 1;
  $('#jobId').value = id;

  const form = $('#applyForm');

  const setErr = (name, msg='') => {
    const el = $(`.error[data-for="${name}"]`);
    if (el) el.textContent = msg;
  };

  const check = () => {
    let ok = true;
    ['name','email','phone','location','experience','cover','consent'].forEach(name => {
      const el = name === 'consent' ? $('#consent') : $('#' + name);
      if (!el.checkValidity()){
        ok = false;
        setErr(name, el.validationMessage || 'Required field');
      } else {
        setErr(name, '');
      }
    });
    return ok;
  };

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    if (!check()) { toast('Please correct the errors'); return; }
    // Simulate success
    toast('Application submitted!');
    form.reset();
    $('#experience').value='';
  });
}
