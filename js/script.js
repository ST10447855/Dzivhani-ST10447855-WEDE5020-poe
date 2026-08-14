
const properties = [
  {
    id:"hatfield",
    name:"Hatfield Student Apartments",
    location:"Hatfield, Pretoria",
    area:"hatfield",
    price:3900,
    type:"private",
    distance:"1.1 km from campus",
    image:"images/properties/hatfield.svg",
    description:"Comfortable student accommodation close to shops, restaurants, public transport and educational institutions.",
    features:["Furnished","Wi-Fi","Study area","Laundry","Secure access"]
  },
  {
    id:"brooklyn",
    name:"Brooklyn Student Living",
    location:"Brooklyn, Pretoria",
    area:"brooklyn",
    price:4200,
    type:"private",
    distance:"2.0 km from campus",
    image:"images/properties/brooklyn.svg",
    description:"A modern student living option with convenient access to educational institutions, shopping centres and public transport.",
    features:["Furnished","Wi-Fi","Study area","Parking","Controlled access"]
  },
  {
    id:"lynnwood",
    name:"Lynnwood Student Apartments",
    location:"Lynnwood, Pretoria",
    area:"lynnwood",
    price:4500,
    type:"private",
    distance:"3.2 km from campus",
    image:"images/properties/lynnwood.svg",
    description:"A comfortable student accommodation option in Lynnwood with easy access to transport and nearby services.",
    features:["Private room","Wi-Fi","Laundry","Study space","Secure access"]
  },
  {
    id:"arcadia",
    name:"Arcadia Student Residence",
    location:"Arcadia, Pretoria",
    area:"arcadia",
    price:3700,
    type:"shared",
    distance:"4.0 km from campus",
    image:"images/properties/arcadia.svg",
    description:"An affordable shared-living option for students who want convenient access to public transport and essential services.",
    features:["Shared room","Wi-Fi","Study area","Kitchen","Laundry"]
  },
  {
    id:"sunnyside",
    name:"Sunnyside Student Apartments",
    location:"Sunnyside, Pretoria",
    area:"sunnyside",
    price:3800,
    type:"private",
    distance:"4.5 km from campus",
    image:"images/properties/sunnyside.svg",
    description:"Affordable student accommodation near public transport, shops, restaurants and other essential services.",
    features:["Private room","Wi-Fi","Kitchen","Laundry","Secure access"]
  }
];

function money(value){return "R"+value.toLocaleString("en-ZA");}

function propertyCard(p){
  return `<article class="property-card" data-area="${p.area}" data-type="${p.type}" data-price="${p.price}">
    <div class="property-image" style="background-image:url('${p.image}')">
      <span class="property-badge">Student accommodation</span>
    </div>
    <div class="property-body">
      <h3>${p.name}</h3>
      <div class="location">⌖ ${p.location} · ${p.distance}</div>
      <div class="price">From ${money(p.price)} <small>/ month</small></div>
      <p class="location">${p.description}</p>
      <div class="features">${p.features.slice(0,4).map(f=>`<span class="chip">${f}</span>`).join("")}</div>
      <div class="card-actions">
        <button class="btn btn-primary" type="button" onclick="openProperty('${p.id}')">View details</button>
        <a class="btn btn-secondary" href="enquiry.html?property=${encodeURIComponent(p.name)}">Enquire</a>
      </div>
    </div>
  </article>`;
}

function renderFeatured(){
  const target=document.querySelector("#featured-properties");
  if(target) target.innerHTML=properties.slice(0,3).map(propertyCard).join("");
}

function renderProperties(list=properties){
  const target=document.querySelector("#property-list");
  const empty=document.querySelector("#no-results");
  const count=document.querySelector("#results-count");
  if(!target) return;
  target.innerHTML=list.map(propertyCard).join("");
  if(count) count.textContent=`${list.length} accommodation option${list.length===1?"":"s"} found`;
  if(empty) empty.style.display=list.length?"none":"block";
}

function filterProperties(){
  const area=document.querySelector("#location-filter")?.value || "";
  const type=document.querySelector("#type-filter")?.value || "";
  const budget=Number(document.querySelector("#budget-filter")?.value || 0);
  const search=(document.querySelector("#keyword-filter")?.value || "").toLowerCase().trim();
  const list=properties.filter(p=>
    (!area || p.area===area) &&
    (!type || p.type===type) &&
    (!budget || p.price<=budget) &&
    (!search || `${p.name} ${p.location} ${p.description}`.toLowerCase().includes(search))
  );
  renderProperties(list);
}

function bindSearch(){
  const form=document.querySelector("#property-search");
  if(!form) return;
  form.addEventListener("submit",e=>{
    e.preventDefault();
    const area=document.querySelector("#home-location")?.value || "";
    const budget=document.querySelector("#home-budget")?.value || "";
    sessionStorage.setItem("campusArea",area);
    sessionStorage.setItem("campusBudget",budget);
    window.location.href="accommodation.html#results";
  });
}

function initAccommodation(){
  if(!document.querySelector("#property-list")) return;
  const area=sessionStorage.getItem("campusArea")||"";
  const budget=sessionStorage.getItem("campusBudget")||"";
  const areaEl=document.querySelector("#location-filter");
  const budgetEl=document.querySelector("#budget-filter");
  if(areaEl) areaEl.value=area;
  if(budgetEl) budgetEl.value=budget;
  renderProperties();
  document.querySelectorAll("#location-filter,#type-filter,#budget-filter").forEach(el=>el.addEventListener("change",filterProperties));
  document.querySelector("#keyword-filter")?.addEventListener("input",filterProperties);
  document.querySelector("#clear-filters")?.addEventListener("click",()=>{
    ["location-filter","type-filter","budget-filter","keyword-filter"].forEach(id=>{const e=document.getElementById(id);if(e)e.value="";});
    renderProperties();
  });
}

function openProperty(id){
  const p=properties.find(x=>x.id===id);
  if(!p) return;
  const modal=document.querySelector("#property-modal");
  if(!modal) return;
  modal.querySelector(".modal-image").style.backgroundImage=`url('${p.image}')`;
  modal.querySelector(".modal-body").innerHTML=`
    <button class="modal-close" type="button" onclick="closeProperty()" aria-label="Close">×</button>
    <p class="eyebrow">${p.location}</p>
    <h2>${p.name}</h2>
    <p class="price">From ${money(p.price)} / month</p>
    <p>${p.description}</p>
    <p><strong>Room:</strong> ${p.type==="shared"?"Shared room":"Private room"} · <strong>Distance:</strong> ${p.distance}</p>
    <div class="features">${p.features.map(f=>`<span class="chip">${f}</span>`).join("")}</div>
    <a class="btn btn-primary" href="enquiry.html?property=${encodeURIComponent(p.name)}">Enquire about this property</a>`;
  modal.classList.add("show");
  document.body.style.overflow="hidden";
}
function closeProperty(){
  const modal=document.querySelector("#property-modal");
  if(modal) modal.classList.remove("show");
  document.body.style.overflow="";
}
window.addEventListener("keydown",e=>{if(e.key==="Escape")closeProperty()});

function initMenu(){
  const btn=document.querySelector(".menu-btn"), nav=document.querySelector(".nav");
  if(btn && nav) btn.addEventListener("click",()=>nav.classList.toggle("open"));
}

function initFAQ(){
  document.querySelectorAll(".faq-question").forEach(btn=>{
    btn.addEventListener("click",()=>{
      const item=btn.closest(".faq-item");
      document.querySelectorAll(".faq-item").forEach(x=>{if(x!==item)x.classList.remove("open")});
      item.classList.toggle("open");
    });
  });
}

function initForms(){
  document.querySelectorAll("form[data-demo-form]").forEach(form=>{
    form.addEventListener("submit",e=>{
      e.preventDefault();
      const success=form.parentElement.querySelector(".form-success");
      if(success) success.style.display="block";
      form.reset();
    });
  });
  const params=new URLSearchParams(location.search);
  const property=params.get("property");
  const propField=document.querySelector("#property-interest");
  if(property && propField) propField.value=property;
}

document.addEventListener("DOMContentLoaded",()=>{
  renderFeatured();
  bindSearch();
  initAccommodation();
  initMenu();
  initFAQ();
  initForms();
});
