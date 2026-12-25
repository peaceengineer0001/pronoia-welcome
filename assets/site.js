{
const $=i=>document.getElementById(i);
const D=[
 ['Maturity',6,'How ready is it, really?','We place it on the 1 to 9 readiness scale and show the test, site or dataset that supports the number.'],
 ['Comparison',5,'Is there a better option?','We set its performance against the best credible alternatives, including the unglamorous ones already on the market.'],
 ['Economics',4,'What will it cost over its whole life?','Purchase, installation, energy, maintenance, replacement and payback, with the assumptions laid out so you can change them.'],
 ['Regeneration',8,'What does it do to land, water and air?','We look at what it restores as well as what it avoids, across all twelve realms.'],
 ['Human impact',8,'What does it mean for the people around it?','Health, livelihoods, safety and who has a say in how it is used.'],
 ['Value flow',7,'Who benefits, and does the value stay?','We trace where the money and benefits go, and whether they recirculate in the community that hosts the technology.']];
const S=[
 ['Energy','earth_night','ENG8 EnergiCell','Air in; clean heat and electricity out, through low-energy nuclear reactions with no combustion.',8,'ENG8 reports level 7 to 8. Our own rating waits for independent measurement, expected February 2027.','Has every input and output been metered, by someone with no stake in the result?','Run-of-river hydro, a containerised microgrid, the 9 kW Energy Regenerator and Inductive Pulse Charging.',1],
 ['Water','ocean_sunrise','Atmospheric water generation','Condensing and sorbent units that draw clean water from humid air.',7,'Level 9 for commercial units, 6 to 7 for sorbent systems.','What does a litre cost in the climate where it will actually run?','Zero-discharge desalination, greywater recycling and remediation wetlands.'],
 ['Food','tomatoes','ReGen Hub food system','Greenhouse, aquaponics, microgreens, poultry and food drying, run as one system.',6,'Level 9 for the components, 6 as an integrated hub.','Does the yield still pay once energy and labour are counted in full?','Basalt rock-dust soil restoration and controlled-environment biodomes.'],
 ['Health','glasshouses','E-Totem community pillar','An emergency-services node that also provides clean water and power.',4,'Level 4. The first installation comes next.','Which claims rest on clinical evidence, and which are still research?','The Health Regenerator Lab and regenerative-medicine research partnerships.'],
 ['Shelter','shelter','Movable geodesic dome homes','Two-bedroom dome lodging on a movable platform.',6,'Level 9 for the domes, 5 to 6 for the movable platform.','Does it meet code, and who will insure and finance it?','Basalt fibre rebar and a nanomaterial concrete additive awaiting ASTM tests.'],
 ['Waste','salt_flakes','Plastics and tyres to hydrogen and power','Partner conversion technology designed to run at megawatt scale.',7,'Level 7, reported by the owner. A reference-site visit comes next.','Is the feedstock secured, and what happens to what is left over?','Composting, biochar and remediation of contaminated land.',1],
 ['Education','greenhouse','Pronoia Courses and Situk.Institute','Live courses in regenerative engineering, with a Tlingit language companion.',7,'Level 6 to 7. The platform is live.','Do graduates get hired into the work they trained for?','Hub residencies and open-source build guides.'],
 ['Communication','mesh','Four-tier community mesh','A network linking homes and regional relays without relying on one carrier.',5,'Level 9 for the hardware, 5 as an integrated network. A Yakutat pilot comes next.','Does it keep working when the grid or the main carrier fails?','RF wave-network partner technology and E-Totem relay nodes.'],
 ['Transportation','ocean_sunrise','EnergiCell marine power','Electric power modules and basalt-hulled explorer vessels from GOH.yachts.',0,'Design and partner stage. The engineering report is complete.','Can it win class approval on the timeline in the plan?','An autonomous road-to-rail chassis and repowering of diesel fishing and ferry fleets.'],
 ['Manufacturing','container','Royal Forge basalt fibre','Local quarry basalt turned into fibre, roving and rust-free rebar.',5,'Level 9 across the industry, 4 to 5 for our local supply chain.','Does unit cost hold up between the pilot line and full production?','The ReGen Hub Maker Space and containerised module fabrication.'],
 ['Economics','coin','Peace Efficiency and Community Vitality indexes','A way to score a site on human flourishing as well as dollars.',0,'Defined. Field calibration comes next, so it has no level yet.','Can the impact be audited as rigorously as the return?','A sovereign wallet and community development finance for Southeast Alaska.'],
 ['Governance','mandala','Peace Protocols and Agentic Business OS','A published governance framework and software that helps communities run their own enterprises.',6,'Framework published. Software at level 4 to 6.','Who is accountable when an automated decision goes wrong?','The Peace Protocol Treaty, OpenSource.Town and a DAO constitution.']];
const N=[1,2,3,4,5,6,7,8,9],strip=(id,v)=>$(id).innerHTML=N.map(n=>`<i class="${n<v?'on':n===v?'now':''}">${n}</i>`).join('');
const dimRows=D.map((d,i)=>`<button type="button" data-i="${i}" aria-pressed="false">${d[0]}<span><i style="width:${d[1]*10}%"></i></span><em>${d[1]}</em></button>`).join('');
const press=(box,i)=>[...box.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
const dim=i=>{press($('dims'),i);$('dt').textContent=D[i][0];$('dq').textContent=D[i][2];$('dg').textContent=D[i][3]};
const sec=i=>{press($('list'),i);$('sn').textContent=S[i][0];$('sp').style.backgroundImage=`url(assets/img/${S[i][1]}.jpg)`;const [n,,t,d,l,by,q,also,claim]=S[i];$('st').textContent=t;$('sd').textContent=d;$('sr').hidden=!l;$('sr').innerHTML=N.map(k=>`<i class="${k>l?'':claim?'claim':'on'}"></i>`).join('');$('sl').textContent='Technology readiness: '+by;$('sq').textContent=q;$('sx').textContent=also;$('sb').textContent=`Request the ${n} report`;$('sb').href='https://app.pronoia.capital/enquire?report='+n.toLowerCase()};
const wire=(box,f)=>{box.addEventListener('click',e=>{const b=e.target.closest('button');if(b)f(+b.dataset.i)});f(0)};
if($('dims')){strip('trl',6);strip('brl',4);$('dims').innerHTML=dimRows;wire($('dims'),dim)}
if($('list')){
 $('list').innerHTML=S.map((s,i)=>`<button type="button" data-i="${i}" aria-pressed="false">${s[0]}</button>`).join('');
 wire($('list'),sec);
 // realms.html#water opens that realm
 const go=()=>{const i=S.findIndex(s=>'#'+s[0].toLowerCase()===location.hash);if(i>=0){sec(i);$('sectors').scrollIntoView()}};
 addEventListener('hashchange',go);go();
}
// Inside the pronoia.capital frame, outside links open in the whole window
document.querySelectorAll('a[href^="http"]').forEach(a=>a.target='_top');
// phone menu
const hd=document.querySelector('header'),mb=document.querySelector('.menu');
mb.addEventListener('click',()=>mb.setAttribute('aria-expanded',hd.classList.toggle('open')));
// hero animation: pause button, and still for people who prefer less motion
const hv=document.querySelector('.hero video'),pb=document.querySelector('.pause');
if(hv){
 const show=()=>{pb.setAttribute('aria-label',hv.paused?'Play animation':'Pause animation');pb.innerHTML=hv.paused?'<svg viewBox="0 0 16 16"><path d="M3 1l11 7-11 7z"/></svg>':'<svg viewBox="0 0 16 16"><path d="M2 1h4v14H2zM10 1h4v14h-4z"/></svg>'};
 pb.addEventListener('click',()=>hv.paused?hv.play():hv.pause());
 for(const e of ['play','pause'])hv.addEventListener(e,show);
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){hv.removeAttribute('autoplay');hv.pause()}
 show();
}
}
