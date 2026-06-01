/* ── DATA ── */
const days=[
  {num:"01",title:"Marrakech — The Pink City",desc:"Arrive in Marrakech and check into your riad in the heart of the ancient medina. As evening approaches, the legendary Djemaa el-Fna square comes alive with storytellers, acrobats, musicians and the irresistible aromas of street food.",
  activities:[["09:00","Arrival at Marrakech Menara Airport & private transfer to your riad"],["11:00","Visit Bahia Palace and the Saadian Tombs"],["14:00","Guided souk tour — spices, leather, lanterns & textiles"],["18:00","Sunset at Djemaa el-Fna with street performers & food stalls"],["20:00","Traditional Moroccan dinner with live Gnawa music"]]},
  {num:"03",title:"Ait Benhaddou Kasbah",desc:"A dramatic drive through the Tizi n'Tichka mountain pass (2,260m) brings you to the UNESCO-listed ksar of Ait Benhaddou — backdrop for Game of Thrones, Gladiator and dozens of Hollywood productions.",
  activities:[["07:00","Depart Marrakech over the High Atlas Mountains"],["10:30","Guided tour of Ait Benhaddou fortified village"],["13:00","Lunch in Ouarzazate — the 'Hollywood of Africa'"],["15:00","Visit the Atlas Film Studios"],["19:00","Check in to a desert-edge hotel in Tinghir"]]},
  {num:"04",title:"Sahara Desert, Merzouga",desc:"This is the highlight of any Morocco itinerary — the vast golden dunes of Erg Chebbi, a camel trek into the heart of the Sahara and a magical night under an ocean of stars.",
  activities:[["06:00","Arrive Merzouga at sunrise — first light over the dunes"],["09:00","Camel trek deep into the Sahara"],["12:00","Lunch in your luxury tented desert camp"],["16:00","Sandboarding on 150m dunes"],["20:00","Stargazing session & traditional Berber drums dinner"]]},
  {num:"06",title:"Fez — Medieval Medina",desc:"Step back 1,000 years in Fez el-Bali — the world's largest car-free urban area and a living museum of medieval Islamic architecture, craft traditions and scholarly heritage.",
  activities:[["09:00","Guided walk through Fez el-Bali, the ancient medina"],["10:30","Al-Qarawiyyin — the world's oldest continuously operating university (est. 859 AD)"],["12:00","Overlook the stunning Chouara tanneries"],["14:00","Madrasa Bou Inania & its intricate zellige tilework"],["16:00","Private artisan workshop — wood carving & mosaic tile"]]},
  {num:"08",title:"Chefchaouen Blue City",desc:"Tucked into the Rif Mountains, the photogenic village of Chefchaouen is painted in every shade of blue and indigo. Stroll its winding alleys at a peaceful, unhurried pace.",
  activities:[["09:00","Morning wander through the blue-washed alleyways"],["11:00","Ras el-Maa waterfall & the Spanish mosque hilltop"],["13:00","Lunch on the main plaza — fresh goat cheese & khobz"],["15:00","Artisan market & local craft shops"],["17:00","Sunset hike above the city for panoramic Rif views"]]},
  {num:"09",title:"Essaouira & Farewell",desc:"End your Moroccan journey on the windswept Atlantic coast in Essaouira — a bohemian port city beloved by Jimi Hendrix, surfers, artists and seafood lovers alike.",
  activities:[["09:00","Medina walk & 18th-century Portuguese ramparts"],["11:00","Fresh fish breakfast at the working port market"],["13:00","Free time for argan oil shopping & blue-boat photography"],["15:00","Sunset horse ride along the Atlantic beach"],["20:00","Farewell dinner — grilled fresh seafood with ocean views"]]},
];

const destinations={
  marrakech:{title:"Marrakech",bg:"bg-marrakech",emoji:"🕌",highlights:["Jamaa el-Fna Square","Bahia Palace","Majorelle Garden","Koutoubia Mosque","Souk Semmarine"],best:"October – April",from:"$280",desc:"Morocco's most vibrant city — a sensory explosion of colour, sound and flavour. The 'Red City' blends a UNESCO-listed ancient medina with world-class riads and modern luxury."},
  fez:{title:"Fez",bg:"bg-fez",emoji:"🏛️",highlights:["Fez el-Bali Medina","Al-Qarawiyyin University","Chouara Tanneries","Madrasa Bou Inania","Nejjarine Museum"],best:"March – May, Sept – Nov",from:"$220",desc:"The spiritual and intellectual capital of Morocco. Home to the world's oldest university and the world's largest car-free urban space — a living relic of the medieval Islamic world."},
  chefchaouen:{title:"Chefchaouen",bg:"bg-chefchaouen",emoji:"🩵",highlights:["Blue Medina Alleys","Ras el-Maa Waterfall","Spanish Mosque","Rif Mountains Hike","Local Cheese Market"],best:"April – June, Sept – Oct",from:"$180",desc:"The 'Blue Pearl' of Morocco — a mountain village where every surface is painted in shades of blue and white. Exceptionally photogenic and uniquely peaceful."},
  sahara:{title:"Sahara Desert",bg:"bg-sahara",emoji:"🐪",highlights:["Erg Chebbi Dunes","Camel Trekking","Overnight Desert Camp","Sandboarding","Berber Villages"],best:"Oct – April (avoid summer heat)",from:"$390",desc:"Experience the endless golden dunes of the Moroccan Sahara at Merzouga. Watch the sunset transform the dunes into liquid gold before sleeping under an impossibly starlit sky."},
  essaouira:{title:"Essaouira",bg:"bg-essaouira",emoji:"⛵",highlights:["Atlantic Beach","18th-Century Ramparts","Fishing Port","Gnawa Music Festival","Argan Cooperatives"],best:"Year-round (spring best)",from:"$195",desc:"A UNESCO World Heritage coastal fortress city with a free spirit — windswept beaches, a thriving arts scene, and some of Morocco's best fresh seafood right off the boat."},
};

/* ── NAVIGATION ── */
window.addEventListener('scroll',()=>{
  document.getElementById('mainNav').classList.toggle('scrolled',window.scrollY>50);
  document.getElementById('backTop').classList.toggle('visible',window.scrollY>400);
});

function toggleMenu(){
  document.getElementById('mobileMenu').classList.toggle('open');
}
function closeMenu(){
  document.getElementById('mobileMenu').classList.remove('open');
}

/* ── LANGUAGE ── */
function setLang(btn,lang){
  document.querySelectorAll('.lang-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  if(lang!=='EN'){
    const msgs={FR:'Version française bientôt disponible.',DE:'Deutsche Version bald verfügbar.',ES:'Versión española próximamente.'};
    showToast(msgs[lang]||'Coming soon!');
  }
}

/* ── TABS ── */
function switchTab(el){
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
  el.classList.add('active');
}

/* ── TAGS ── */
function toggleTag(el){el.classList.toggle('active')}

/* ── SEARCH ── */
function handleSearch(){
  showToast('Searching available Morocco tours... (In production: connects to booking API)');
}

/* ── ITINERARY ── */
function renderActivities(acts){
  return acts.map(a=>`<div class="activity"><span class="activity-time">${a[0]}</span><div class="activity-dot"></div><span class="activity-text">${a[1]}</span></div>`).join('');
}

function selectDay(el,idx){
  document.querySelectorAll('.itin-day').forEach(d=>d.classList.remove('active'));
  el.classList.add('active');
  const d=days[idx];
  document.getElementById('dayNum').textContent=d.num;
  document.getElementById('dayTitle').textContent=d.title;
  document.getElementById('dayDesc').textContent=d.desc;
  document.getElementById('dayActivities').innerHTML=renderActivities(d.activities);
}

/* Init itinerary */
document.getElementById('dayActivities').innerHTML=renderActivities(days[0].activities);

/* ── BOOKING MODAL ── */
function openBookingModal(name,price){
  document.getElementById('modalTitle').textContent='Book: '+name;
  document.getElementById('modalPrice').textContent='$'+price;
  document.getElementById('bookingModal').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeBookingModal(){
  document.getElementById('bookingModal').classList.remove('open');
  document.body.style.overflow='';
}
function confirmBooking(){
  closeBookingModal();
  showToast('✓ Booking request sent! We\'ll confirm within 24 hours. Check your email.');
}

/* ── DESTINATION MODAL ── */
function openDestModal(key){
  const d=destinations[key];
  if(!d)return;
  document.getElementById('destModalTitle').textContent=d.emoji+' '+d.title;
  document.getElementById('destModalHeader').className='modal-header '+d.bg;
  document.getElementById('destModalBody').innerHTML=`
    <p style="font-size:0.9rem;color:var(--muted);line-height:1.7;margin-bottom:1.5rem">${d.desc}</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1.5rem">
      <div style="background:var(--cream);border:1px solid rgba(201,168,76,0.15);border-radius:2px;padding:1rem">
        <div style="font-size:0.65rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--muted);margin-bottom:4px">Best Time to Visit</div>
        <div style="font-size:0.88rem;font-weight:500;color:var(--dark)">${d.best}</div>
      </div>
      <div style="background:var(--cream);border:1px solid rgba(201,168,76,0.15);border-radius:2px;padding:1rem">
        <div style="font-size:0.65rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--muted);margin-bottom:4px">Starting From</div>
        <div style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;color:var(--gold)">${d.from} <span style="font-size:0.7rem;font-family:'DM Sans',sans-serif;color:var(--muted)">per person</span></div>
      </div>
    </div>
    <div style="margin-bottom:1.5rem">
      <div style="font-size:0.68rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--muted);margin-bottom:0.8rem">Top Highlights</div>
      <div style="display:flex;flex-wrap:wrap;gap:6px">
        ${d.highlights.map(h=>`<span style="background:rgba(201,168,76,0.1);border:1px solid rgba(201,168,76,0.2);border-radius:2px;padding:4px 10px;font-size:0.76rem;color:var(--text)">${h}</span>`).join('')}
      </div>
    </div>
    <button class="btn-primary" style="width:100%;justify-content:center" onclick="openBookingModal('${d.title} Tour','${d.from.replace('$','')}')">
      <i class="ti ti-calendar" aria-hidden="true"></i> Book ${d.title} Experience
    </button>`;
  document.getElementById('destModal').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeDestModal(){
  document.getElementById('destModal').classList.remove('open');
  document.body.style.overflow='';
}

/* ── CLOSE MODAL ON OVERLAY CLICK ── */
function closeModal(e){
  if(e.target===e.currentTarget){
    closeBookingModal();
    closeDestModal();
  }
}

/* ── NEWSLETTER ── */
function handleSubscribe(){
  const email=document.getElementById('nlEmail').value;
  if(!email||!email.includes('@')){showToast('Please enter a valid email address.');return;}
  document.getElementById('nlEmail').value='';
  showToast('✓ Welcome aboard! Check your inbox for a welcome gift.');
}

/* ── TOAST ── */
function showToast(msg){
  const t=document.createElement('div');
  t.textContent=msg;
  Object.assign(t.style,{position:'fixed',bottom:'2rem',left:'50%',transform:'translateX(-50%) translateY(20px)',background:document.body.style.background||'var(--dark,#1A1208)',color:'#fff',padding:'0.85rem 1.8rem',borderRadius:'2px',fontSize:'0.84rem',zIndex:'3000',opacity:'0',transition:'all 0.35s',maxWidth:'90vw',textAlign:'center',boxShadow:'0 4px 20px rgba(0,0,0,0.3)',background:'#1A1208',borderLeft:'3px solid #C9A84C'});
  document.body.appendChild(t);
  setTimeout(()=>{t.style.opacity='1';t.style.transform='translateX(-50%) translateY(0)'},10);
  setTimeout(()=>{t.style.opacity='0';setTimeout(()=>t.remove(),350)},3500);
}
