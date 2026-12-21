export function initOwnerControl(api, $, escapeHtml) {
  if (document.getElementById("ownerProSuite")) return;
  const root=document.createElement("div");
  root.id="ownerProSuite";
  root.innerHTML=`
  <style>
  #ownerProSuite{display:grid;gap:9px;margin:12px 0}
  #ownerProSuite .pro-card{padding:12px;border:1px solid #78aef055;border-radius:17px;background:linear-gradient(145deg,#173b68,#081a35);box-shadow:0 16px 34px #0006,inset 0 1px #ffffff20}
  #ownerProSuite .pro-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(105px,1fr));gap:7px}
  #ownerProSuite .pro-tile{background:#ffffff0b;border:1px solid #ffffff17;border-radius:10px;padding:9px}
  #ownerProSuite .pro-staff-card{background:#1b3a63;border:1px solid #ffffff18;border-radius:13px;padding:12px;margin:9px 0}
  #ownerProSuite .pro-staff-head{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:14px}
  #ownerProSuite .pro-staff-head small{display:inline-block;color:#b8cce8;margin-top:5px;overflow-wrap:anywhere}
  #ownerProSuite .pro-staff-status{color:#fff;border-radius:18px;padding:5px 9px;font-size:11px;white-space:nowrap}
  #ownerProSuite .pro-staff-actions{display:flex;gap:8px;flex-wrap:wrap}
  #ownerProSuite .pro-staff-actions button{flex:1;min-width:90px}
  #ownerProSuite .pro-row{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid #ffffff18;font-size:13px}
  #ownerProSuite input,#ownerProSuite select,#ownerProSuite textarea{width:100%;margin:5px 0 10px;padding:11px;border-radius:9px;border:1px solid #5276a4;background:#071a38;color:#fff}
  #ownerProSuite .pro-muted{color:#a9bfdf;font-size:12px}
  #ownerProSuite .pro-bars{height:105px;display:grid;grid-template-columns:repeat(7,1fr);gap:8px;align-items:end}
  #ownerProSuite .pro-barcol{height:100%;display:flex;flex-direction:column;justify-content:end;align-items:center;gap:5px}
  #ownerProSuite .pro-bar{width:100%;max-width:34px;border-radius:7px 7px 2px 2px;background:linear-gradient(180deg,#6de4bf,#277aff);box-shadow:0 5px 16px #267cff55}
  @media(max-width:480px){#ownerProSuite .pro-card{padding:12px}#ownerProSuite .pro-row{align-items:flex-start}}
  #ownerProSuite #proLiveGames{max-height:300px;overflow-y:auto;overscroll-behavior:contain;padding-right:4px}
  #ownerProSuite #proLiveGames .pro-tile{padding:8px;margin:6px 0!important}
  #ownerProSuite #proLiveGames .pro-row{padding:3px 0}
  #ownerProSuite #proLiveGames p{margin:6px 0;font-size:12px}
  #ownerProSuite #proWinHistory{max-height:300px;overflow-y:auto;overscroll-behavior:contain;padding-right:4px}
  #ownerProSuite #proWinHistory .pro-row{padding:7px 0}
  #ownerProSuite #proWinHistory small{font-size:11px}
  #ownerProSuite .pro-card h3{font-size:17px;margin:2px 0 10px}
  #ownerProSuite .pro-card h4{font-size:13px;margin:10px 0 6px}
  #ownerProSuite .pro-grid h2{font-size:24px;margin:5px 0}
  #ownerProSuite .pro-tabs button{min-width:0;white-space:normal;line-height:1.15}
  @media(max-width:480px){
    #ownerProSuite #proLiveGames{max-height:260px}
    #ownerProSuite #proWinHistory{max-height:260px}
    #ownerProSuite .pro-card{padding:10px}
    #ownerProSuite .pro-tabs button{font-size:10px!important;padding:9px 2px!important}
  }

  /* Compact mode for every owner tab: each panel scrolls inside itself */
  #ownerProSuite>.pro-card{
    max-height:390px!important;
    overflow-y:auto!important;
    overscroll-behavior:contain;
    scrollbar-width:thin;
    scrollbar-color:#4c83c9 #0a1d39;
  }
  #ownerProSuite #proLiveGames,
  #ownerProSuite #proWinHistory,
  #ownerProSuite #proStaffList,
  #ownerProSuite #proNotices,
  #ownerProSuite #proAudit{
    max-height:175px!important;
    overflow-y:auto!important;
    overscroll-behavior:contain;
    scrollbar-width:thin;
    scrollbar-color:#4c83c9 #0a1d39;
  }
  #ownerProSuite #proChart{height:82px!important}
  #ownerProSuite .pro-row{padding:6px 0!important;gap:7px!important}
  #ownerProSuite .pro-card p{margin:6px 0;font-size:12px;line-height:1.35}
  #ownerProSuite .pro-card h3{font-size:16px!important;margin:0 0 8px!important}
  #ownerProSuite .pro-card h4{font-size:12px!important;margin:8px 0 5px!important}
  #ownerProSuite .pro-tile{padding:8px!important}
  #ownerProSuite input,#ownerProSuite select,#ownerProSuite textarea{padding:8px!important;margin:3px 0 7px!important;font-size:13px}
  #ownerProSuite button{padding:9px 10px;font-size:12px}
  @media(max-width:480px){
    #ownerProSuite>.pro-card{max-height:320px!important;padding:9px!important}
    #ownerProSuite #proLiveGames,
    #ownerProSuite #proWinHistory,
    #ownerProSuite #proStaffList,
    #ownerProSuite #proNotices,
    #ownerProSuite #proAudit{max-height:135px!important}
    #ownerProSuite #proChart{height:65px!important}
  }

  /* Statistics card: clean chart layout without text/bar overlap */
  #ownerProSuite>section.pro-card:nth-of-type(2){
    max-height:none!important;
    overflow:visible!important;
    padding:12px!important;
  }
  #ownerProSuite #proChart{
    height:112px!important;
    min-height:112px;
    display:grid;
    grid-template-columns:repeat(7,minmax(0,1fr));
    align-items:end;
    gap:6px;
    padding:8px 2px 2px;
    margin:6px 0;
    overflow:hidden;
  }
  #ownerProSuite #proChart .pro-barcol{
    min-width:0;
    height:100%;
    justify-content:end;
    gap:4px;
  }
  #ownerProSuite #proChart .pro-bar{
    width:min(25px,75%);
    max-height:58px;
    min-height:3px;
  }
  #ownerProSuite #proChart small{
    font-size:10px;
    line-height:1.1;
    white-space:nowrap;
  }
  #ownerProSuite>section.pro-card:nth-of-type(2)>p{
    position:static!important;
    margin:5px 0 8px!important;
    line-height:1.3;
  }
  #ownerProSuite #proExport{
    display:block;
    width:100%;
    margin-top:7px;
  }
  @media(max-width:480px){
    #ownerProSuite>section.pro-card:nth-of-type(2){max-height:none!important}
    #ownerProSuite #proChart{height:105px!important;min-height:105px}
    #ownerProSuite #proChart .pro-bar{max-height:52px}
  }
  #ownerProSuite .pro-sales{margin:10px 0;padding:10px;border:1px solid #ffffff20;border-radius:12px;background:#071a35}
  #ownerProSuite .pro-sales-list{max-height:150px;overflow-y:auto;overscroll-behavior:contain}
  #ownerProSuite .pro-sales .pro-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  #ownerProSuite .pro-sales h2{font-size:21px!important}
  #ownerProSuite .pro-sales .pro-row{padding:6px 0!important}
  </style>
  <section class="pro-card" id="proLive"><h3>🎥 Livekontroll – bingohallen</h3><p class="pro-muted">Spelstatus, dragna nummer och försäljning · uppdateras automatiskt var 30:e sekund</p><button class="secondary" type="button" id="proOpenGameControls">Öppna spelkontroller</button><div id="proLiveGames">Hämtar liveinformation...</div></section>
  <section class="pro-card"><h3>📊 Statistik och rapporter</h3><div class="pro-grid">
   <div class="pro-tile"><small class="pro-muted">Sålda brickor</small><h2 id="proTickets">—</h2></div>
   <div class="pro-tile"><small class="pro-muted">Vinstanmälningar</small><h2 id="proWins">—</h2></div>
   <div class="pro-tile"><small class="pro-muted">Transaktioner</small><h2 id="proTransactions">—</h2></div>
   <div class="pro-tile"><small class="pro-muted">Casinorundor</small><h2 id="proCasino">—</h2></div>
  </div><div class="pro-sales"><h4>💰 Försäljning av bingobrickor</h4><div class="pro-grid"><div class="pro-tile"><small class="pro-muted">Sålt totalt</small><h2 id="proSalesTotal">0 p</h2></div><div class="pro-tile"><small class="pro-muted">Brickor sålda</small><h2 id="proSalesCount">0</h2></div></div><div class="pro-grid"><div class="pro-tile"><small class="pro-muted">Utbetalda vinster</small><h2 id="proSalesPayout">0 p</h2></div><div class="pro-tile"><small class="pro-muted">Netto efter vinster</small><h2 id="proSalesNet">0 p</h2></div></div><p class="pro-muted">Netto = brickförsäljning minus godkända vinstutbetalningar. Endast registrerade/godkända vinster räknas.</p><h4>Försäljning per spel</h4><div id="proSalesGames" class="pro-sales-list">Hämtar försäljning...</div><h4>Brickpriser och antal sålda</h4><div id="proSalesPrices" class="pro-sales-list">Hämtar priser...</div><p class="pro-muted">Beloppen är virtuella poäng. Försäljning är brutto, före eventuella vinster/utbetalningar.</p></div><h4>Aktivitet senaste 7 dagarna</h4><div class="pro-bars" id="proChart"></div><p class="pro-muted">Staplar visar brickköp + casinorundor per dag.</p><button class="secondary" id="proExport">⬇ Exportera rapport (CSV)</button></section>
  <section class="pro-card"><h3>👥 Personal och behörigheter</h3><p class="pro-muted">Skapa personal med egen PIN-kod. Behörigheter kontrolleras av servern vid varje skyddad åtgärd.</p>
   <div class="pro-grid"><input id="proStaffName" placeholder="Namn"><input id="proStaffEmail" type="email" placeholder="E-postadress"></div>
   <select id="proStaffRole"><option value="manager">Hallansvarig</option><option value="moderator" selected>Spelmoderator</option><option value="support">Spelarservice</option><option value="viewer">Endast läsning</option></select>
   <div class="pro-grid"><label><input type="checkbox" id="proPermGames" checked> Spelkontroll</label><label><input type="checkbox" id="proPermPlayers" checked> Spelare</label><label><input type="checkbox" id="proPermWins" checked> Vinster</label><label><input type="checkbox" id="proPermReports"> Rapporter</label><label><input type="checkbox" id="proPermSettings"> Inställningar</label></div>
   <button class="primary" id="proStaffSave">＋ Lägg till personal</button><div id="proStaffMsg"></div><div id="proStaffList">Laddar personal...</div>
  </section>
  <section class="pro-card"><h3>🏆 Vinsthistorik och kontroll</h3><div class="pro-grid"><div class="pro-tile">Väntar <h2 id="proPending">—</h2></div><div class="pro-tile">Godkända <h2 id="proApproved">—</h2></div><div class="pro-tile">Avvisade <h2 id="proRejected">—</h2></div></div><div id="proWinHistory"></div></section>
  <section class="pro-card"><h3>🛡️ Notifikationer och säkerhetscenter</h3><input id="proNoticeTitle" maxlength="120" placeholder="Rubrik"><select id="proNoticeSeverity"><option value="info">Information</option><option value="success">Klart</option><option value="warning">Varning</option><option value="critical">Kritisk</option></select><textarea id="proNoticeText" maxlength="1000" rows="2" placeholder="Intern notifikation"></textarea><button class="secondary" id="proNoticeSave">Skapa notifikation</button><div id="proNoticeMsg"></div><h4>Notifikationer</h4><div id="proNotices"></div><h4>Senaste säkerhetshändelser</h4><div id="proAudit"></div><p class="pro-muted">Loggen registrerar ändringar via de nya ägarfunktionerna.</p></section>
  <button class="secondary" id="proRefresh">↻ Uppdatera professionellt kontrollcenter</button>`;
  const tabNames=["🎥 Live","📊 Statistik","👥 Personal","🏆 Vinster","🛡️ Säkerhet"];
  const cards=[...root.querySelectorAll(".pro-card")];
  const nav=document.createElement("div");
  nav.className="pro-tabs";
  nav.style.cssText="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;position:sticky;top:0;z-index:5;padding:6px;border:1px solid #ffffff20;border-radius:13px;background:#091b36";
  tabNames.forEach((name,i)=>{
    const b=document.createElement("button");
    b.type="button";b.textContent=name;b.style.cssText="padding:10px 4px;font-size:12px;border-radius:9px;background:"+(i===0?"#1768e8":"#1b3762")+";color:white";
    b.addEventListener("click",()=>{
      cards.forEach((card,j)=>card.style.display=j===i?"block":"none");
      [...nav.children].forEach((x,j)=>x.style.background=j===i?"#1768e8":"#1b3762");
    });
    nav.appendChild(b);
  });
  root.insertBefore(nav,root.firstChild);
  cards.forEach((card,i)=>{card.style.display=i===0?"block":"none";});
  const dashboard=document.querySelector(".owner-dashboard");
  if(dashboard) dashboard.appendChild(root);
  const el=id=>document.getElementById(id);
  const msg=(id,t,ok=true)=>{el(id).textContent=t;el(id).style.color=ok?"#8ef0b9":"#ffaaaa";};
  function renderStaff(rows){
    el("proStaffList").innerHTML=rows.length?rows.map(s=>'<div class="pro-staff-card"><div class="pro-staff-head"><div><b>'+escapeHtml(s.display_name)+'</b><br><small>'+escapeHtml(s.email)+'</small></div><span class="pro-staff-status" style="background:'+(s.active?'#176b48':'#704044')+'">'+(s.active?'Aktiv':'Inaktiv')+'</span></div><p class="pro-muted">'+escapeHtml(({manager:"Hallansvarig",moderator:"Spelmoderator",support:"Spelarservice",viewer:"Endast läsning"})[s.role]||s.role)+'</p><div class="pro-staff-actions"><button class="secondary" data-reveal-staff="'+s.id+'">Visa PIN</button><button class="secondary" data-reset-staff="'+s.id+'">Ny PIN</button><button class="'+(s.active?"danger":"secondary")+'" data-staff="'+s.id+'" data-active="'+(!s.active)+'">'+(s.active?"Inaktivera":"Aktivera")+'</button></div></div>').join(""):"<p class='pro-muted'>Ingen personal registrerad.</p>";
  }
  function renderNotices(rows){el("proNotices").innerHTML=rows.length?rows.map(n=>'<div class="pro-row"><span><b>'+escapeHtml(n.title)+'</b><br><small>'+escapeHtml(n.message)+' · '+new Date(n.created_at).toLocaleString("sv-SE")+'</small></span><button class="secondary" data-read="'+n.id+'" '+(n.read_at?"disabled":"")+'>'+(n.read_at?"Läst":"Markera läst")+'</button></div>').join(""):"<p class='pro-muted'>Inga notifikationer.</p>";}
  async function refresh(){
    try{
      const d=await api("owner_control_overview");
      el("proLiveGames").innerHTML=(d.games||[]).length?d.games.map(g=>{const state=g.status==="running"?(g.bingo_paused?"Pausat":"Pågår"):g.status==="setup"?"Förbereds":g.status==="finished"?"Avslutat":g.status;return '<div class="pro-tile" style="margin:8px 0"><div class="pro-row"><b>'+escapeHtml(g.name)+'</b><strong style="color:'+(g.status==="running"&&!g.bingo_paused?"#70e5a5":"#ffd77b")+'">'+escapeHtml(state)+'</strong></div><p class="pro-muted">Dragna nummer '+Number(g.draw_count||0)+'/75 · Senaste '+(g.last_number??"—")+' · Försäljning '+(g.sales_open?"öppen":"stängd")+'</p><div style="height:6px;background:#06152c;border-radius:8px"><div style="height:6px;width:'+Math.min(100,Number(g.draw_count||0)/75*100)+'%;background:linear-gradient(90deg,#267cff,#67e5c1);border-radius:8px"></div></div></div>';}).join(""):"<p class='pro-muted'>Inga bingospel ännu.</p>";
      el("proTickets").textContent=d.tickets_count||0;el("proWins").textContent=(d.claims||[]).length;el("proTransactions").textContent=(d.transactions||[]).length;el("proCasino").textContent=(d.casino||[]).length;
      const sales=d.sales_summary||{};el("proSalesTotal").textContent=Number(sales.total_sales_points||0).toLocaleString("sv-SE")+" p";el("proSalesCount").textContent=Number(sales.total_cards_sold||0).toLocaleString("sv-SE");el("proSalesPayout").textContent=Number(sales.paid_out_points||0).toLocaleString("sv-SE")+" p";el("proSalesNet").textContent=Number(sales.net_points||0).toLocaleString("sv-SE")+" p";
      el("proSalesGames").innerHTML=(sales.by_game||[]).length?sales.by_game.map(g=>'<div class="pro-row"><span><b>'+escapeHtml(g.game_name)+'</b><br><small>'+Number(g.cards_sold)+' brickor</small></span><strong>'+Number(g.gross_points).toLocaleString("sv-SE")+' p</strong></div>').join(""):"<p class='pro-muted'>Ingen brickförsäljning registrerad.</p>";
      el("proSalesPrices").innerHTML=(sales.by_price||[]).length?sales.by_price.map(t=>'<div class="pro-row"><span><b>'+escapeHtml(t.name)+'</b><br><small>'+Number(t.count)+' sålda · '+Number(t.price)+' p/st</small></span><strong>'+Number(t.total).toLocaleString("sv-SE")+' p</strong></div>').join(""):"<p class='pro-muted'>Inga registrerade brickpriser.</p>";
      const days=d.days||[],max=Math.max(1,...days.map(x=>Number(x.tickets||0)+Number(x.casino_rounds||0)));
      el("proChart").innerHTML=days.map(x=>{const n=Number(x.tickets||0)+Number(x.casino_rounds||0),height=Math.max(5,n/max*105);return '<div class="pro-barcol"><small class="pro-muted">'+n+'</small><div class="pro-bar" style="height:'+height+'px" title="Brickor '+x.tickets+' · Casino '+x.casino_rounds+'"></div><small class="pro-muted">'+escapeHtml(x.label)+'</small></div>';}).join("");
      const claims=d.claims||[];el("proPending").textContent=claims.filter(x=>x.status==="pending").length;el("proApproved").textContent=claims.filter(x=>x.status==="approved").length;el("proRejected").textContent=claims.filter(x=>x.status==="rejected").length;
      el("proWinHistory").innerHTML=claims.length?claims.slice(0,35).map(c=>'<div class="pro-row"><span><b>'+escapeHtml(c.players?.display_name||"Spelare")+'</b><br><small>'+escapeHtml(c.games?.name||"Bingo")+" · "+Number(c.row_number)+" rad · "+new Date(c.created_at).toLocaleString("sv-SE")+'</small></span><strong>'+escapeHtml(c.status)+' · '+Number(c.payout_amount||0)+' p</strong></div>').join(""):"<p class='pro-muted'>Ingen vinsthistorik.</p>";
      renderStaff(d.staff||[]);renderNotices(d.notifications||[]);
      const audit=await api("list_owner_audit");el("proAudit").innerHTML=(audit.events||[]).length?audit.events.slice(0,25).map(x=>'<div class="pro-row"><span><b>'+escapeHtml(x.action)+'</b><br><small>'+escapeHtml(x.target_type||"system")+' · '+new Date(x.created_at).toLocaleString("sv-SE")+'</small></span><small>'+escapeHtml(x.actor)+'</small></div>').join(""):"<p class='pro-muted'>Inga händelser ännu.</p>";
    }catch(e){el("proLiveGames").textContent="Kunde inte hämta data: "+e.message;}
  }
  el("proRefresh").onclick=refresh;
  el("proOpenGameControls").onclick=()=>document.getElementById("ownerGamesSection")?.scrollIntoView({behavior:"smooth",block:"start"});
  setInterval(()=>{if(root.isConnected&&root.closest("#ownerPanel")?.classList.contains("active"))refresh();},30000);
  el("proStaffSave").onclick=async()=>{try{const permissions={games:el("proPermGames").checked,players:el("proPermPlayers").checked,wins:el("proPermWins").checked,reports:el("proPermReports").checked,settings:el("proPermSettings").checked};const pin=String(crypto.getRandomValues(new Uint32Array(1))[0]%10000).padStart(4,"0");await api("save_owner_staff",{display_name:el("proStaffName").value,email:el("proStaffEmail").value,role:el("proStaffRole").value,permissions,pin});el("proStaffName").value="";el("proStaffEmail").value="";el("proStaffMsg").innerHTML="Personal sparad. <b>Automatiskt skapad PIN: "+pin+"</b><br>Lämna PIN-koden direkt till den anställda. Den visas inte igen.";el("proStaffMsg").style.color="#8ef0b9";await refresh();}catch(e){msg("proStaffMsg",e.message,false);}};
  el("proNoticeSave").onclick=async()=>{try{await api("create_owner_notification",{title:el("proNoticeTitle").value,message:el("proNoticeText").value,severity:el("proNoticeSeverity").value});el("proNoticeTitle").value="";el("proNoticeText").value="";msg("proNoticeMsg","Notifikationen sparades.");await refresh();}catch(e){msg("proNoticeMsg",e.message,false);}};
  root.addEventListener("click",async e=>{const reveal=e.target.closest("[data-reveal-staff]");if(reveal){try{const d=await api("reveal_owner_staff_pin",{staff_id:reveal.dataset.revealStaff});alert("Personalens PIN-kod: "+d.pin);}catch(x){alert(x.message);}return;}const reset=e.target.closest("[data-reset-staff]");if(reset){const pin=String(crypto.getRandomValues(new Uint32Array(1))[0]%10000).padStart(4,"0");try{await api("reset_owner_staff_pin",{staff_id:reset.dataset.resetStaff,pin});alert("Ny personlig PIN: "+pin+"\\nLämna koden direkt till den anställda.");}catch(x){alert(x.message);}return;}const s=e.target.closest("[data-staff]");if(s){try{await api("set_owner_staff_status",{staff_id:s.dataset.staff,active:s.dataset.active==="true"});await refresh();}catch(x){alert(x.message);}return;}const n=e.target.closest("[data-read]");if(n){try{await api("mark_owner_notification_read",{notification_id:n.dataset.read});await refresh();}catch(x){alert(x.message);}}});
  el("proExport").onclick=async()=>{
    try{
      const d=await api("owner_control_overview");
      const s=d.sales_summary||{};
      const rows=[
        ["BINGO BLÅHALLEN – EKONOMIRAPPORT"],
        ["Översikt","Värde","Förklaring"],
        ["Brickförsäljning",s.total_sales_points||0,"Brutto från sålda brickor, virtuella poäng"],
        ["Antal sålda brickor",s.total_cards_sold||0,"Antal registrerade brickor"],
        ["Utbetalda vinster",s.paid_out_points||0,"Godkända vinstanmälningar, virtuella poäng"],
        ["Netto efter vinster",s.net_points||0,"Försäljning minus godkända vinstutbetalningar"],
        ["Godkända vinster",s.approved_claims||0,"Antal godkända vinstanmälningar"],
        [],["FÖRSÄLJNING PER SPEL"],["Spel","Brickor sålda","Brutto poäng"],
        ...(s.by_game||[]).map(g=>[g.game_name,g.cards_sold,g.gross_points]),
        [],["BRICKPRISER"],["Bricktyp","Pris/st (poäng)","Antal sålda","Summa poäng"],
        ...(s.by_price||[]).map(t=>[t.name,t.price,t.count,t.total]),
        [],["VINSTUTBETALNING PER SPEL"],["Spel","Godkända vinster","Utbetalt poäng"],
        ...(s.payouts_by_game||[]).map(p=>[p.game_name,p.approved_claims,p.payout_points]),
        [],["DAGLIG AKTIVITET"],["Datum","Sålda bingobrickor","Casinorundor"],
        ...(d.days||[]).map(x=>[x.date,x.tickets,x.casino_rounds]),
        [],["Obs","Alla belopp är virtuella poäng, inte riktiga pengar. Netto baseras på registrerade godkända vinstanmälningar."]
      ];
      const csv=rows.map(r=>r.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(";")).join("\r\n");
      const bytes=new Uint8Array(2+csv.length*2);
      const view=new DataView(bytes.buffer);
      view.setUint16(0,0xFEFF,true);
      for(let i=0;i<csv.length;i++) view.setUint16(2+i*2,csv.charCodeAt(i),true);
      const blobUrl=URL.createObjectURL(new Blob([bytes],{type:"text/csv;charset=utf-16le"}));
      const a=document.createElement("a");
      a.href=blobUrl;
      a.download="bingo-blahallen-ekonomirapport.csv";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(()=>URL.revokeObjectURL(blobUrl),1000);
    }catch(e){alert(e.message);}
  };
  refresh();
}
