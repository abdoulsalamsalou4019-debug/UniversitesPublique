const params=new URLSearchParams(location.search);
const universiteId=params.get("u");
const filiereId=params.get("f");
const adminData=JSON.parse(localStorage.getItem("upbj_data")||"null")||{universites:[],facultes:[],filieres:[]};

function universites(){return UNIVERSITES;}
function getUniversite(id){return UNIVERSITES.find(u=>u.id===id);}
function toutesFilieres(){return UNIVERSITES.flatMap(u=>u.filieres.map(f=>({...f,universite:u.sigle,universiteId:u.id})));}
function getFiliere(id){return toutesFilieres().find(f=>f.id===id);}

function initHome(){
  const grid=document.getElementById("universites-grid");
  if(grid){
    grid.innerHTML=universites().map(u=>`
      <a class="card" href="universite.html?u=${u.id}">
        <img src="${u.image}" alt="Campus ${u.nom}">
        <div class="card-body">
          <span class="tag">${u.sigle}</span>
          <h3>${u.nom}</h3>
          <p>${u.ville}</p>
          <span class="link">Découvrir l’université →</span>
        </div>
      </a>`).join("");
  }
  const search=document.getElementById("search");
  const results=document.getElementById("results");
  if(search){
    const render=(q="")=>{
      const items=toutesFilieres().filter(f=>(f.nom+f.domaine+f.universite).toLowerCase().includes(q.toLowerCase()));
      results.innerHTML=items.map(f=>`<a class="result" href="filiere.html?f=${f.id}"><strong>${f.nom}</strong><span>${f.universite} • ${f.domaine} • ${f.niveau}</span></a>`).join("")||"<p>Aucune filière trouvée.</p>";
    };
    search.addEventListener("input",e=>render(e.target.value));
    render();
  }
}

function initUniversites(){
  const grid=document.getElementById("all-universites");
  if(grid){
    grid.innerHTML=universites().map(u=>`
      <a class="card" href="universite.html?u=${u.id}">
        <img src="${u.image}" alt="${u.nom}">
        <div class="card-body"><h3>${u.nom}</h3><p>${u.ville}</p><span class="link">Voir la fiche →</span></div>
      </a>`).join("");
  }
}

function initUniversite(){
  const u=getUniversite(universiteId);
  if(!u) return;
  document.title=`${u.nom} | UniversitesPubliquesBJ`;
  document.getElementById("u-hero").style.backgroundImage=`linear-gradient(rgba(7,25,45,.75),rgba(7,25,45,.85)),url('${u.image}')`;
  document.getElementById("u-name").textContent=u.nom;
  document.getElementById("u-desc").textContent=u.description;
  document.getElementById("u-site").href=u.site;
  document.getElementById("u-facultes").innerHTML=u.facultes.map(f=>`<div class="item"><h4>${f.nom}</h4><p>${f.domaine}</p></div>`).join("");
  document.getElementById("u-filieres").innerHTML=u.filieres.map(f=>`<a class="result" href="filiere.html?f=${f.id}"><strong>${f.nom}</strong><span>${f.niveau} • ${f.duree}</span></a>`).join("");
}

function initFilieres(){
  const list=document.getElementById("filieres-list");
  if(!list) return;
  const render=()=>{
    const q=document.getElementById("filter-search").value.toLowerCase();
    const u=document.getElementById("filter-universite").value;
    const d=document.getElementById("filter-domaine").value;
    const items=toutesFilieres().filter(f=>(!u||f.universiteId===u)&&(!d||f.domaine===d)&&(f.nom+f.description).toLowerCase().includes(q));
    list.innerHTML=items.map(f=>`<a class="result" href="filiere.html?f=${f.id}"><strong>${f.nom}</strong><span>${f.universite} • ${f.faculte} • ${f.niveau}</span></a>`).join("")||"<p>Aucune filière trouvée.</p>";
  };
  ["filter-search","filter-universite","filter-domaine"].forEach(id=>document.getElementById(id).addEventListener("input",render));
  document.getElementById("filter-universite").innerHTML='<option value="">Toutes les universités</option>'+universites().map(u=>`<option value="${u.id}">${u.sigle}</option>`).join("");
  document.getElementById("filter-domaine").innerHTML='<option value="">Tous les domaines</option>'+[...new Set(toutesFilieres().map(f=>f.domaine))].map(d=>`<option value="${d}">${d}</option>`).join("");
  render();
}

function initFiliere(){
  const f=getFiliere(filiereId);
  if(!f) return;
  document.title=`${f.nom} | UniversitesPubliquesBJ`;
  document.getElementById("f-name").textContent=f.nom;
  document.getElementById("f-universite").textContent=f.universite;
  document.getElementById("f-faculte").textContent=f.faculte;
  document.getElementById("f-niveau").textContent=f.niveau;
  document.getElementById("f-duree").textContent=f.duree;
  document.getElementById("f-desc").textContent=f.description;
}

function initAdmin(){
  const form=document.getElementById("admin-form");
  if(!form) return;
  const render=()=>{
    document.getElementById("admin-list").innerHTML=[...adminData.universites,...adminData.facultes,...adminData.filieres].map(x=>`<li>${x.type||x.nom} — ${x.nom}</li>`).join("")||"<li>Aucun élément ajouté.</li>";
  };
  form.addEventListener("submit",e=>{
    e.preventDefault();
    const type=document.getElementById("type").value;
    const nom=document.getElementById("nom").value;
    const imageInput=document.getElementById("image");
    const image=imageInput.files[0]?URL.createObjectURL(imageInput.files[0]):document.getElementById("image-url").value;
    const item={type,nom,image,description:document.getElementById("description").value};
    if(type==="Université") adminData.universites.push(item);
    else if(type==="Faculté / Institut") adminData.facultes.push(item);
    else adminData.filieres.push(item);
    localStorage.setItem("upbj_data",JSON.stringify(adminData));
    form.reset(); render();
    alert("Élément ajouté à la démonstration locale.");
  });
  render();
}

document.addEventListener("DOMContentLoaded",()=>{
  initHome();initUniversites();initUniversite();initFilieres();initFiliere();initAdmin();
});
