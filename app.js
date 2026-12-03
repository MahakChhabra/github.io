/* ===== App ===== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let track="all",cat="All",res="sde",dl=null;
const toast=m=>{const t=$("#toast");t.textContent=m;t.classList.add("on");setTimeout(()=>t.classList.remove("on"),2600)};
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
const safe=u=>/^https:\/\//.test(u)?u:"#";
/* theme */
$("#theme").onclick=()=>{const r=document.documentElement,dark=r.dataset.theme?r.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;r.dataset.theme=dark?"light":"dark"};
/* track */
function setTrack(t){track=t;document.body.dataset.track=t;$$(".toggle button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.track===t));$("#line").textContent=LINES[t];
 if(t!=="all"){res=t;renderRes()} renderProj()}
$$(".toggle button").forEach(b=>b.onclick=()=>setTrack(b.dataset.track));
/* skills */
SKILLS.forEach(([g,items])=>{const d=el("div","skill");d.append(el("h3","",g));items.forEach(([n,t])=>{const c=el("span","chip",n);c.dataset.t=t==="b"?"both":t;d.append(c)});$("#skillbox").append(d)});
/* projects */
const CATS=["All",...new Set(PROJECTS.flatMap(p=>p.cats))];
CATS.forEach(c=>{const b=el("button","",c);b.setAttribute("aria-pressed",c===cat);b.onclick=()=>{cat=c;$$("#filters button").forEach(x=>x.setAttribute("aria-pressed",x.textContent===c));renderProj()};$("#filters").append(b)});
function renderProj(){const g=$("#projgrid");g.textContent="";
 PROJECTS.filter(p=>(track==="all"||p.tracks.includes(track))&&(cat==="All"||p.cats.includes(cat))).sort((a,b)=>b.feat-a.feat).forEach(p=>{
  const c=el("article","card proj");if(p.feat)c.append(el("span","feat","Featured"));
  c.append(el("h3","",p.title),el("p","",p.sub+". "+p.desc));
  if(p.metrics){const m=el("div","metrics");p.metrics.forEach(([v,l])=>{const x=el("div");x.append(el("b","",v),document.createTextNode(l));m.append(x)});c.append(m)}
  const t=el("div");p.tech.forEach(x=>t.append(el("span","tag",x)));c.append(t);
  const d=el("details");d.append(el("summary","","Details"));const u=el("ul");p.pts.forEach(x=>u.append(el("li","",x)));d.append(u);c.append(d);
  const r=el("div","row");const gh=el("a","btn","GitHub");gh.href=safe(p.gh);gh.target="_blank";gh.rel="noopener";r.append(gh);
  if(p.demo){const dm=el("a","btn p","Demo");dm.href=safe(p.demo);dm.target="_blank";dm.rel="noopener";r.append(dm)}
  c.append(r);g.append(c)});
 if(!g.children.length)g.append(el("p","sub","No projects match this filter."))}
/* profiles */
const KNOWN={"leetcode.com":"LeetCode","codeforces.com":"Codeforces","codechef.com":"CodeChef","geeksforgeeks.org":"GeeksforGeeks","github.com":"GitHub","kaggle.com":"Kaggle","hackerrank.com":"HackerRank","linkedin.com":"LinkedIn","atcoder.jp":"AtCoder","huggingface.co":"Hugging Face","codingninjas.com":"Coding Ninjas","hackerearth.com":"HackerEarth"};
function mine(){try{return JSON.parse(localStorage.getItem("extraProfiles")||"[]")}catch(e){return[]}}
function putMine(a){try{localStorage.setItem("extraProfiles",JSON.stringify(a))}catch(e){toast("Couldn’t save in this browser.")}}
function renderProf(){const g=$("#profgrid");g.textContent="";const ex=mine();
 [...PROFILES,...ex.map((x,i)=>({...x,i,extra:1}))].forEach(p=>{
  const c=el("div","card prof");c.append(el("div","badge",p.name.slice(0,2)));
  const t=el("div","t");t.append(el("b","",p.name),el("small","",p.note||p.user||p.url));c.append(t);
  const a=el("a","btn","Visit");a.href=safe(p.url);a.target="_blank";a.rel="noopener";c.append(a);
  if(p.extra){const x=el("button","x","×");x.title="Remove";x.setAttribute("aria-label","Remove "+p.name);x.onclick=()=>{const m=mine();m.splice(p.i,1);putMine(m);renderProf()};c.append(x)}
  g.append(c)})}
$("#addform").onsubmit=e=>{e.preventDefault();let u;try{u=new URL($("#addurl").value.trim())}catch(x){return toast("Enter a full link starting with https://")}
 if(u.protocol!=="https:")return toast("Links must start with https://");
 const h=u.hostname.replace(/^www\./,"");const guess=KNOWN[Object.keys(KNOWN).find(k=>h===k||h.endsWith("."+k))]||h;
 const m=mine();m.push({name:$("#addlabel").value.trim()||guess,url:u.href,note:h});putMine(m);e.target.reset();renderProf()};
/* experience + certificate modal */
EXP.forEach(x=>{const li=el("li");li.append(el("h3","",x.t),el("div","d",x.d),el("p","",x.p));
 if(x.c){const b=el("button","cert");const i=el("img");i.src=x.th;i.alt="";b.append(i,document.createTextNode("View certificate"));b.onclick=()=>openCert(x);li.append(b)}
 $("#tl").append(li)});
let cur=null;function openCert(x){cur=x;$("#dlgimg").src=x.c;$("#dlgsave").href=x.pdf;$("#dlgsave").download=x.pdf.split("/").pop();$("#dlgimg").alt=x.t+" certificate";$("#dlg").showModal()}
$("#dlgclose").onclick=()=>$("#dlg").close();
$("#dlg").addEventListener("click",e=>{if(e.target.id==="dlg")e.target.close()});
/* resume */
let tok=0;
async function renderRes(){
 $$(".tabs [data-res]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.res===res));
 const f=RESUMES[res],d=$("#dlres"),box=$("#paper"),me=++tok;
 d.href=f.pdf;d.download=f.pdf.split("/").pop();
 box.textContent="";const msg=el("p","","Loading resume…");msg.style.cssText="padding:20px;margin:0";box.append(msg);
 try{
  if(!window.pdfjsLib)throw new Error("pdf.js missing");
  pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
  const pdf=await pdfjsLib.getDocument(f.pdf).promise,frag=document.createDocumentFragment();
  for(let n=1;n<=pdf.numPages;n++){
   const pg=await pdf.getPage(n),vp=pg.getViewport({scale:2}),c=document.createElement("canvas");
   c.width=vp.width;c.height=vp.height;c.style.cssText="display:block;width:100%;height:auto";c.setAttribute("role","img");c.setAttribute("aria-label","Resume page "+n);
   await pg.render({canvasContext:c.getContext("2d"),viewport:vp}).promise;frag.append(c)}
  if(me!==tok)return;box.textContent="";box.append(frag);
 }catch(err){
  if(me!==tok)return;box.textContent="";
  const p=el("p","","The preview couldn’t load. ");p.style.cssText="padding:20px;margin:0";
  const l=el("a","","Open the resume PDF");l.href=f.pdf;l.target="_blank";l.rel="noopener";p.append(l);box.append(p)}
}
$$(".tabs [data-res]").forEach(b=>b.onclick=()=>{res=b.dataset.res;renderRes()});
setTrack("all");renderProf();renderRes();
