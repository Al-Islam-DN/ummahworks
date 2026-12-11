"use strict";
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store = {
  get(k, d){ try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};

const BENEFITS = ["Jumu'ah time","Prayer breaks","Eid off","Halal workplace"];

const seedJobs = [
  {id:"sample-1",sample:true,title:"Quran Teacher (Weekend)",company:"Sample Madrasah",location:"Queens, NY",category:"Education",type:"On-site",salary:"$30–$40 / hour",benefits:["Prayer breaks","Eid off","Halal workplace"],posted:"2026-12-10",description:"Sample listing. Teach weekend Quran classes to children ages 7–12, track memorization progress, and communicate with parents."},
  {id:"sample-2",sample:true,title:"Front-End Web Developer",company:"Sample Muslim Tech Studio",location:"Remote",category:"Technology",type:"Remote",salary:"$60k–$85k",benefits:["Jumu'ah time","Prayer breaks","Eid off"],posted:"2026-12-09",description:"Sample listing. Build accessible websites for Muslim businesses using HTML, CSS, and JavaScript."},
  {id:"sample-3",sample:true,title:"Graphic Designer",company:"Sample Halal Brand Co.",location:"Remote",category:"Design",type:"Remote",salary:"$45k–$60k",benefits:["Prayer breaks","Eid off"],posted:"2026-12-08",description:"Sample listing. Design social posts, flyers, and brand assets for halal businesses."},
  {id:"sample-4",sample:true,title:"School Office Administrator",company:"Sample Islamic School",location:"Brooklyn, NY",category:"Operations",type:"Hybrid",salary:"$42k–$52k",benefits:["Jumu'ah time","Prayer breaks","Eid off","Halal workplace"],posted:"2026-12-07",description:"Sample listing. Support admissions, family communication, scheduling, and records."},
  {id:"sample-5",sample:true,title:"Youth Program Coordinator",company:"Sample Community Center",location:"Chicago, IL",category:"Community",type:"On-site",salary:"$48k–$58k",benefits:["Jumu'ah time","Prayer breaks","Halal workplace"],posted:"2026-12-06",description:"Sample listing. Plan youth halaqas, sports, mentoring, and community events."},
  {id:"sample-6",sample:true,title:"Registered Nurse",company:"Sample Care Clinic",location:"Houston, TX",category:"Healthcare",type:"On-site",salary:"$75k–$95k",benefits:["Prayer breaks","Eid off"],posted:"2026-12-05",description:"Sample listing. Provide patient care in a respectful, family-centered clinic."},
  {id:"sample-7",sample:true,title:"Arabic Language Tutor",company:"Sample Online Academy",location:"Remote",category:"Education",type:"Remote",salary:"$25–$35 / hour",benefits:["Prayer breaks","Eid off","Halal workplace"],posted:"2026-12-04",description:"Sample listing. Teach Arabic reading and conversation to beginners online."},
  {id:"sample-8",sample:true,title:"Operations Manager",company:"Sample Halal Foods Group",location:"Dearborn, MI",category:"Business",type:"Hybrid",salary:"$70k–$90k",benefits:["Jumu'ah time","Eid off","Halal workplace"],posted:"2026-12-03",description:"Sample listing. Manage daily operations, vendors, and a growing halal food team."}
];

const offers = [
  ["Professional Business Website (Subdomain)","$100","Fast setup corporate or business website on a subdomain."],
  ["Professional Business Website (Real Domain)","$125","Full custom domain business website."],
  ["Developing Webskill Course","$50","Al-Islam D Webskill Academy digital development training."],
  ["Hifz Website & Portal","$50–$100+","Quran memorization tracking and student portal. Prices vary by scope."],
  ["Madrasah Website","$50–$100+","Islamic studies and madrasah community website. Prices vary by scope."],
  ["School & Academy Website","$50–$100+","Educational institution portal with student admissions. Prices vary by scope."],
  ["Nonprofit Organization Website","$100–$125","Charity, donation, and community outreach platform."],
  ["Custom LMS & Portal","Custom price","Advanced learning management systems and custom portals."],
  ["Google Play Store App Publishing","+$25 add-on","Publish your Android or web app directly onto the Google Play Store."],
  ["Website Update & Upgrade","$25–$100+","Feature additions, redesigns, and content updates depending on scope."]
];

const seedCompanies = [
  {id:"al-islam-md",real:true,name:"Al-Islam MD",category:"Web Development",location:"Remote / New York",website:"https://al-islam-md.netlify.app",about:"Muslim-led web development company led by Dawud Ehtasham, Owner & Lead Developer. Builders of Al-Quran Al Ghani, Hifz portals, madrasah and school websites, business websites, and Google Play apps.",benefits:BENEFITS},
  {id:"sample-co-1",sample:true,name:"Sample Islamic School",category:"Education",location:"Brooklyn, NY",website:"",about:"Sample profile. A school serving Muslim families with strong academics and character.",benefits:["Jumu'ah time","Prayer breaks","Eid off","Halal workplace"]},
  {id:"sample-co-2",sample:true,name:"Sample Halal Brand Co.",category:"Design & Marketing",location:"Remote",website:"",about:"Sample profile. Branding and design for halal businesses.",benefits:["Prayer breaks","Eid off"]},
  {id:"sample-co-3",sample:true,name:"Sample Community Center",category:"Community",location:"Chicago, IL",website:"",about:"Sample profile. Youth programs, family services, and community events.",benefits:["Jumu'ah time","Prayer breaks","Halal workplace"]}
];

const directory = [
  {name:"Al-Islam MD",category:"Web Development",location:"Remote / New York",real:true,desc:"Websites and portals for masjids, madrasahs, schools, nonprofits, and Muslim businesses.",link:"https://al-islam-md.netlify.app"},
  {name:"Al-Quran Al Ghani",category:"Developer / Freelancer",location:"Online",real:true,desc:"Free Quran website with recitation, Hifz tools, exact 15-line pages, and a Muslim AI popup.",link:"https://al-quran-al-ghani.vercel.app"},
  {name:"Sample Masjid",category:"Masjid",location:"Queens, NY",sample:true,desc:"Sample listing. Daily prayers, Jumu'ah, classes, and community programs."},
  {name:"Sample Madrasah",category:"Madrasah",location:"Brooklyn, NY",sample:true,desc:"Sample listing. Weekend Quran and Islamic studies for children."},
  {name:"Sample Islamic School",category:"School",location:"Chicago, IL",sample:true,desc:"Sample listing. Full-time Islamic education with strong academics."},
  {name:"Sample Halal Market",category:"Shop",location:"Dearborn, MI",sample:true,desc:"Sample listing. Halal groceries, meat, and family essentials."},
  {name:"Sample Muslim Designer",category:"Developer / Freelancer",location:"Remote",sample:true,desc:"Sample listing. Logos, flyers, and social media design."},
  {name:"Sample Relief Nonprofit",category:"Nonprofit",location:"Houston, TX",sample:true,desc:"Sample listing. Food support and family assistance programs."}
];

const events = [
  {title:"Developing Webskill Course",real:true,when:"Enroll anytime",where:"Online · Al-Islam D Webskill Academy",price:"$50",desc:"Learn digital development skills and start building real websites."},
  {title:"Sample: Muslim Professionals Networking Night",sample:true,when:"Sample date",where:"Sample city",price:"Free",desc:"Sample event. Meet Muslim professionals, founders, and mentors."},
  {title:"Sample: Hifz Teachers Workshop",sample:true,when:"Sample date",where:"Online",price:"Free",desc:"Sample event. Practical tools for tracking memorization and motivating students."},
  {title:"Sample: Halal Business Expo",sample:true,when:"Sample date",where:"Sample city",price:"Free",desc:"Sample event. Discover Muslim-owned shops, services, and startups."}
];

const stories = [
  {name:"Sample story: Amina, Quran Teacher",text:"Sample story. “I filtered for Eid off and prayer breaks, and found a weekend teaching role that fits my family and my faith.”"},
  {name:"Sample story: Yusuf, Web Developer",text:"Sample story. “Remote work with Jumu'ah time protected changed everything. I finally did not have to choose.”"},
  {name:"Sample story: Maryam, School Administrator",text:"Sample story. “The company profile showed benefits clearly before I applied. That honesty matters.”"}
];

let saved = new Set(store.get("uw_saved", []));
let userJobs = store.get("uw_userJobs", []);
let userCompanies = store.get("uw_userCompanies", []);

const allJobs = () => [...userJobs, ...seedJobs];
const allCompanies = () => [...userCompanies, ...seedCompanies];
const chips = arr => `<div class="chips">${(arr||[]).map(b=>`<span class="chip">${esc(b)}</span>`).join("")}</div>`;
const badge = item => item.pending ? `<span class="badge pending">Pending review</span>` : item.real ? `<span class="badge real">Real listing</span>` : item.sample ? `<span class="badge sample">Sample</span>` : "";

function updateStats(){
  $("#statJobs").textContent = allJobs().length;
  $("#statCompanies").textContent = allCompanies().length;
  $("#statDirectory").textContent = directory.length;
  $("#savedCount").textContent = saved.size;
}

function renderJobs(){
  const kw = $("#filterKeyword").value.trim().toLowerCase();
  const cat = $("#filterCategory").value;
  const type = $("#filterType").value;
  const sort = $("#filterSort").value;
  const benefits = $$('input[name="benefit"]:checked', $("#jobFilters")).map(i=>i.value);
  const savedOnly = $("#savedOnly").checked;
  let jobs = allJobs().filter(j => {
    const hay = `${j.title} ${j.company} ${j.location} ${j.category} ${j.description}`.toLowerCase();
    return (!kw || hay.includes(kw)) && (!cat || j.category===cat) && (!type || j.type===type)
      && benefits.every(b => (j.benefits||[]).includes(b)) && (!savedOnly || saved.has(j.id));
  });
  jobs.sort((a,b)=> sort==="title" ? a.title.localeCompare(b.title) : sort==="company" ? a.company.localeCompare(b.company) : String(b.posted).localeCompare(String(a.posted)));
  $("#jobResultCount").textContent = `${jobs.length} job${jobs.length===1?"":"s"} found`;
  $("#noJobs").hidden = jobs.length > 0;
  $("#jobList").innerHTML = jobs.map(j=>`
    <article class="card">
      ${badge(j)}
      <h3>${esc(j.title)}</h3>
      <p class="meta"><strong>${esc(j.company)}</strong> · ${esc(j.location)}</p>
      <p class="meta">${esc(j.category)} · ${esc(j.type)}${j.salary ? " · " + esc(j.salary) : ""}</p>
      ${chips(j.benefits)}
      <p>${esc(j.description).slice(0,150)}${j.description.length>150?"…":""}</p>
      <div class="actions">
        <button class="btn btn-gold btn-small" data-apply="${esc(j.id)}">View &amp; Apply</button>
        <button class="btn btn-emerald btn-small" data-save="${esc(j.id)}" aria-pressed="${saved.has(j.id)}">${saved.has(j.id)?"Saved":"Save"}</button>
      </div>
    </article>`).join("");
  updateStats();
}

function openJob(id){
  const j = allJobs().find(x=>x.id===id); if(!j) return;
  $("#modalBody").innerHTML = `
    ${badge(j)}
    <h3 id="modalTitle">${esc(j.title)}</h3>
    <p class="meta"><strong>${esc(j.company)}</strong> · ${esc(j.location)} · ${esc(j.category)} · ${esc(j.type)}${j.salary?" · "+esc(j.salary):""}</p>
    ${chips(j.benefits)}
    <p>${esc(j.description)}</p>
    ${j.sample ? "<p><strong>Note:</strong> This is a sample listing for testing. Applications save in this browser only.</p>" : ""}
    <form id="applyForm" class="panel-form" style="box-shadow:none">
      <h4 style="margin:0">Apply for this job</h4>
      <label>Your name <input name="name" required></label>
      <label>Email <input name="email" type="email" required></label>
      <label>Message <textarea name="message" rows="4" placeholder="Assalamu alaikum, I am interested because…"></textarea></label>
      <button class="btn btn-gold" type="submit">Save application</button>
      <p class="form-msg" id="applyMsg" aria-live="polite"></p>
    </form>`;
  $("#jobModal").hidden = false;
  $("#modalClose").focus();
  $("#applyForm").addEventListener("submit", e=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const apps = store.get("uw_applications", []);
    apps.push({jobId:j.id, jobTitle:j.title, name:fd.get("name"), email:fd.get("email"), message:fd.get("message"), at:new Date().toISOString()});
    store.set("uw_applications", apps);
    $("#applyMsg").textContent = "Application saved in this browser. Jazakumullah khayran!";
    e.target.reset();
  });
}
function closeModal(){ $("#jobModal").hidden = true; }

function renderCompanies(){
  $("#companyList").innerHTML = allCompanies().map(c=>`
    <article class="card">
      ${badge(c)}
      <h3>${esc(c.name)}</h3>
      <p class="meta">${esc(c.category)} · ${esc(c.location||"")}</p>
      <p>${esc(c.about)}</p>
      ${chips(c.benefits)}
      <div class="actions">
        ${c.website ? `<a class="btn btn-gold btn-small" href="${esc(c.website)}" target="_blank" rel="noopener">Visit website</a>` : ""}
        ${c.id==="al-islam-md" ? `<a class="btn btn-emerald btn-small" href="https://business-1-phi.vercel.app" target="_blank" rel="noopener">Main site</a>` : ""}
      </div>
    </article>`).join("");
}

function renderDeals(){
  $("#dealList").innerHTML = offers.map(([t,p,d])=>`
    <article class="card"><span class="badge real">Al-Islam MD</span><h3>${esc(t)}</h3><p class="price">${esc(p)}</p><p>${esc(d)}</p>
    <div class="actions"><a class="btn btn-emerald btn-small" href="https://al-islam-md.netlify.app" target="_blank" rel="noopener">Order / learn more</a></div></article>`).join("");
}

function renderDirectory(){
  const q = $("#dirSearch").value.trim().toLowerCase();
  const cat = $("#dirCategory").value;
  const list = directory.filter(d=>{
    const hay = `${d.name} ${d.category} ${d.location} ${d.desc}`.toLowerCase();
    return (!q || hay.includes(q)) && (!cat || d.category===cat);
  });
  $("#noDirectory").hidden = list.length>0;
  $("#directoryList").innerHTML = list.map(d=>`
    <article class="card">${badge(d)}<h3>${esc(d.name)}</h3><p class="meta">${esc(d.category)} · ${esc(d.location)}</p><p>${esc(d.desc)}</p>
    ${d.link?`<div class="actions"><a class="btn btn-gold btn-small" href="${esc(d.link)}" target="_blank" rel="noopener">Visit</a></div>`:""}</article>`).join("");
}

function renderEvents(){
  $("#eventList").innerHTML = events.map(e=>`
    <article class="card">${badge(e)}<h3>${esc(e.title)}</h3><p class="meta">${esc(e.when)} · ${esc(e.where)}</p><p class="price">${esc(e.price)}</p><p>${esc(e.desc)}</p>
    ${e.real?`<div class="actions"><a class="btn btn-gold btn-small" href="https://al-islam-md.netlify.app" target="_blank" rel="noopener">Enroll</a></div>`:""}</article>`).join("");
}

function renderStories(){
  $("#storyList").innerHTML = stories.map(s=>`<article class="card"><span class="badge sample">Sample</span><h3>${esc(s.name)}</h3><p>${esc(s.text)}</p></article>`).join("");
}

function renderResume(data={}){
  const prefs = data.pref || [];
  $("#resumePreview").innerHTML = `
    <h3>${esc(data.name || "Your Name")}</h3>
    <p class="resume-title">${esc(data.title || "Your job title")}</p>
    <p>${esc([data.email, data.location].filter(Boolean).join(" · ") || "email@example.com · City, State")}</p>
    <h4>Skills</h4><p>${esc(data.skills || "Add your skills…")}</p>
    <h4>Experience</h4><p>${esc(data.experience || "Add your experience…")}</p>
    <h4>Education</h4><p>${esc(data.education || "Add your education…")}</p>
    <h4>Prayer-friendly preferences</h4><p>${prefs.length ? esc(prefs.join(", ")) : "None selected yet."}</p>
    <p style="margin-top:1.2rem;color:#5a6b62;font-size:.85rem">Resume built with UmmahWorks by Al-Islam MD.</p>`;
}
function resumeDataFromForm(){
  const fd = new FormData($("#resumeForm"));
  return {name:fd.get("name"),title:fd.get("title"),email:fd.get("email"),location:fd.get("location"),
    skills:fd.get("skills"),experience:fd.get("experience"),education:fd.get("education"),pref:fd.getAll("pref")};
}
function loadResume(){
  const d = store.get("uw_resume", null);
  if(d){
    const f = $("#resumeForm");
    ["name","title","email","location","skills","experience","education"].forEach(k=>{ if(f.elements[k]) f.elements[k].value = d[k]||""; });
    $$('input[name="pref"]', f).forEach(i=> i.checked = (d.pref||[]).includes(i.value));
    renderResume(d);
  } else renderResume({});
}

/* Events */
$("#navToggle").addEventListener("click", ()=>{
  const nav = $("#mainNav"); const open = nav.classList.toggle("open");
  $("#navToggle").setAttribute("aria-expanded", String(open));
});
$$("#mainNav a").forEach(a=>a.addEventListener("click", ()=> $("#mainNav").classList.remove("open")));

$("#heroSearch").addEventListener("submit", e=>{
  e.preventDefault();
  $("#filterKeyword").value = [$("#heroKeyword").value, $("#heroLocation").value].filter(Boolean).join(" ").trim();
  // Location/category words may not all match one field; keep keyword primary if both given.
  if($("#heroKeyword").value.trim()) $("#filterKeyword").value = $("#heroKeyword").value.trim();
  renderJobs();
  document.getElementById("jobs").scrollIntoView({behavior:"smooth"});
});
["filterKeyword","filterCategory","filterType","filterSort","savedOnly"].forEach(id=>{
  $("#"+id).addEventListener("input", renderJobs);
  $("#"+id).addEventListener("change", renderJobs);
});
$$('input[name="benefit"]', $("#jobFilters")).forEach(i=>i.addEventListener("change", renderJobs));
$("#clearFilters").addEventListener("click", ()=>{
  $("#filterKeyword").value=""; $("#filterCategory").value=""; $("#filterType").value="";
  $("#filterSort").value="newest"; $("#savedOnly").checked=false;
  $$('input[name="benefit"]', $("#jobFilters")).forEach(i=>i.checked=false);
  renderJobs();
});
$("#jobList").addEventListener("click", e=>{
  const saveBtn = e.target.closest("[data-save]");
  const applyBtn = e.target.closest("[data-apply]");
  if(saveBtn){
    const id = saveBtn.dataset.save;
    saved.has(id) ? saved.delete(id) : saved.add(id);
    store.set("uw_saved", [...saved]); renderJobs();
  }
  if(applyBtn) openJob(applyBtn.dataset.apply);
});
$("#modalClose").addEventListener("click", closeModal);
$("#jobModal").addEventListener("click", e=>{ if(e.target.id==="jobModal") closeModal(); });
document.addEventListener("keydown", e=>{ if(e.key==="Escape") closeModal(); });

["dirSearch","dirCategory"].forEach(id=>{
  $("#"+id).addEventListener("input", renderDirectory);
  $("#"+id).addEventListener("change", renderDirectory);
});

$("#resumeForm").addEventListener("submit", e=>{
  e.preventDefault();
  const d = resumeDataFromForm();
  store.set("uw_resume", d); renderResume(d);
  $("#resumeMsg").textContent = "Draft saved in this browser.";
});
$("#resumeForm").addEventListener("input", ()=> renderResume(resumeDataFromForm()));
$("#printResume").addEventListener("click", ()=>{
  const d = resumeDataFromForm(); store.set("uw_resume", d); renderResume(d); window.print();
});

$("#postJobForm").addEventListener("submit", e=>{
  e.preventDefault();
  const fd = new FormData(e.target);
  const job = {id:"local-"+Date.now(),pending:true,title:fd.get("title"),company:fd.get("company"),
    location:fd.get("location"),category:fd.get("category"),type:fd.get("type"),salary:fd.get("salary"),
    benefits:fd.getAll("benefit"),description:fd.get("description"),posted:new Date().toISOString().slice(0,10)};
  userJobs.unshift(job); store.set("uw_userJobs", userJobs);
  renderJobs(); e.target.reset();
  $("#postJobMsg").textContent = "Job saved locally as Pending review and shown in the jobs board.";
  document.getElementById("jobs").scrollIntoView({behavior:"smooth"});
});
$("#addCompanyForm").addEventListener("submit", e=>{
  e.preventDefault();
  const fd = new FormData(e.target);
  const co = {id:"local-co-"+Date.now(),pending:true,name:fd.get("name"),category:fd.get("category"),
    location:fd.get("location"),website:fd.get("website"),about:fd.get("about"),benefits:[]};
  userCompanies.unshift(co); store.set("uw_userCompanies", userCompanies);
  renderCompanies(); updateStats(); e.target.reset();
  $("#addCompanyMsg").textContent = "Company saved locally as Pending review and shown in Companies.";
  document.getElementById("companies").scrollIntoView({behavior:"smooth"});
});
$("#alertForm").addEventListener("submit", e=>{
  e.preventDefault();
  const fd = new FormData(e.target);
  const alerts = store.get("uw_alerts", []);
  alerts.push({email:fd.get("email"),keywords:fd.get("keywords"),at:new Date().toISOString()});
  store.set("uw_alerts", alerts); e.target.reset();
  $("#alertMsg").textContent = "Job alert saved in this browser. Email alerts come with real accounts.";
});

renderJobs(); renderCompanies(); renderDeals(); renderDirectory(); renderEvents(); renderStories(); loadResume(); updateStats();
