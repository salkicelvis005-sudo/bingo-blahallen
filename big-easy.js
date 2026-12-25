// Isolated Big Easy module. It is intentionally loaded only when the player opens Big Easy.
export function initBigEasy({ container, casinoApi, onBalance, escapeHtml, getBet }) {
  if (!container) throw new Error("Big Easy-panelen saknas.");
  if (container.dataset.initialized === "true") return;
  container.dataset.initialized = "true";
  container.innerHTML = `
    <style>
      .big-easy-isolated{margin-top:12px;padding:14px;border:3px solid #b98531;border-radius:12px;background:radial-gradient(ellipse at 50% 0%,#27416b 0%,#09142b 65%,#050b18 100%);box-shadow:inset 0 0 0 2px #402b18,0 12px 30px #0009}
      .big-easy-isolated h3{margin:4px 0 8px;color:#ffe29a;text-align:center;letter-spacing:1px;text-shadow:0 2px 8px #f0ad37}
      .big-easy-isolated>p{color:#e8d6ad;text-align:center}\n      .big-easy-help{margin:10px 0;padding:10px;border:1px solid #5479a8;border-radius:9px;background:#071a35;color:#d8e7ff;font-size:12px;line-height:1.5}\n      .big-easy-help strong{color:#ffe29a}
      .big-easy-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;margin:14px 0;padding:7px;border:3px solid #bd8731;border-radius:5px;background:linear-gradient(135deg,#101d39,#050b19);box-shadow:0 0 0 2px #392719,inset 0 0 18px #000}
      .big-easy-grid-wrap{position:relative}
      .big-easy-paylines{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:6}
      .big-easy-payline{fill:none;stroke:#8affd0;stroke-width:5;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 4px #00ffae) drop-shadow(0 0 9px #00ffae);opacity:.95}
      .big-easy-payline-dot{fill:#fff6bd;stroke:#00e99b;stroke-width:3;filter:drop-shadow(0 0 5px #00ffae)}
      .big-easy-cell{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-width:0;min-height:clamp(72px,19vw,112px);padding:4px 1px;border:1px solid #d5a64e;border-radius:3px;background:linear-gradient(145deg,#183d65,#071a35 70%);color:#fff1c6;box-shadow:inset 0 0 14px #0009;overflow:hidden}
      .big-easy-cell .be-symbol{font-size:clamp(24px,7vw,42px);line-height:1.05;filter:drop-shadow(0 2px 2px #000)}
      .big-easy-cell .be-label{font-size:clamp(8px,2.1vw,11px);font-weight:800;letter-spacing:.3px;text-align:center;color:#f8d88c;line-height:1.1}
      .big-easy-cell.be-wild{background:radial-gradient(circle,#173e68,#07101f);border:2px solid #ff55d8;box-shadow:inset 0 0 18px #6b2a99,0 0 8px #ff42d5}
      .big-easy-cell.be-wild .be-symbol{display:flex;flex-direction:column;align-items:center;justify-content:center;width:100%;min-width:0;font-size:clamp(9px,2.4vw,14px);font-weight:1000;letter-spacing:0;color:#ff8cf1;text-shadow:0 0 5px #ff24d0,0 0 12px #00eaff;line-height:1;white-space:normal;overflow-wrap:anywhere}
      .big-easy-cell.be-scatter{border-color:#e4bd67;box-shadow:inset 0 0 14px #d18a28}
      .big-easy-cell.be-reveal{animation:beReveal .42s ease both;animation-delay:calc(var(--be-index,0)*45ms)}
      .big-easy-cell.be-win{outline:3px solid #65ffbd;outline-offset:-3px;box-shadow:0 0 14px #4dffb0,inset 0 0 18px #2aff9b55}
      @keyframes beReveal{0%{opacity:.35;transform:translateY(-9px) scale(.94);filter:brightness(1.7)}100%{opacity:1;transform:translateY(0) scale(1);filter:brightness(1)}}
      @media(prefers-reduced-motion:reduce){.big-easy-cell.be-reveal{animation:none}}
      .big-easy-logo-small{font-size:.58em;color:#3cff9b;letter-spacing:1px;text-shadow:0 0 5px #00ff9d}
      .big-easy-logo-big{font-family:Georgia,serif;font-size:1.55em;color:#ff8be9;text-shadow:0 0 4px #ff28d7,0 0 9px #ff28d7,0 0 15px #00d9ff}
      .big-easy-logo-easy{font-size:.7em;color:#9dff64;font-style:italic;text-shadow:0 0 7px #65ff3d}
      .big-easy-isolated #bigEasyBonusPanel{padding:12px;margin-top:12px;border:1px solid #d5b45d;border-radius:12px;background:#102b54}
      .big-easy-isolated #bigEasyBonusChoices{display:flex;flex-wrap:wrap;gap:8px}
      .big-easy-isolated #bigEasyError{color:#ffb4b4}
    </style>
    <section class="big-easy-isolated">
      <h3>🎷 THE BIG EASY</h3>
      <p>5 hjul · 3 rader · 20 fasta vinstlinjer</p>
      <div class="big-easy-help"><strong>Spelregler – The Big Easy</strong><br>
      <strong>🌟 The Big Easy (WILD/BONUS):</strong> Ersätter alla vanliga symboler, men inte månen. 3, 4 eller 5 logotyper på intilliggande hjul utlöser gratissnurr. Välj först jazzklubb för antal snurr och sedan instrument för multiplikator.<br>
      <strong>🌙 Måne (SCATTER):</strong> 3, 4 eller 5 månar var som helst på hjulen ger 4×, 11× eller 20× den totala insatsen. Månen utlöser inte gratissnurr.<br>
      <strong>Vinstlinjer:</strong> Symbolerna måste ligga på en av de 20 linjerna och på hjul i följd från vänster. Endast högsta vinst per linje betalas. Olika vinstlinjer summeras.</div>
      <div id="bigEasyGridWrap" class="big-easy-grid-wrap">
        <div id="bigEasyGrid" class="big-easy-grid" aria-live="polite"></div>
        <svg id="bigEasyPaylines" class="big-easy-paylines" aria-hidden="true"></svg>
      </div>
      <div style="display:flex;justify-content:center;align-items:center;gap:8px;flex-wrap:wrap;margin:8px 0">
        <button type="button" class="secondary" id="bigEasySound" aria-pressed="false">🔇 Ljud av</button>
        <div id="bigEasyBalance" class="secondary" style="padding:12px 16px;border-radius:10px;font-weight:800;background:linear-gradient(135deg,#174b46,#0b302f);border:1px solid #53d6ad;color:#d8fff1">💰 Saldo: — poäng</div>
      </div>
      <div id="bigEasyStatus" class="casino-result">Välj insats ovan och tryck på SPIN för att börja.</div>
      <div id="bigEasyBonusPanel" hidden>
        <h4 id="bigEasyBonusTitle">Bonus</h4>
        <p id="bigEasyBonusText"></p>
        <div id="bigEasyBonusChoices"></div>
      </div>
      <button type="button" class="primary" id="bigEasySpin" style="width:100%;margin-top:12px">🎰 SPIN</button>
      <p id="bigEasyError" role="status"></p>
    </section>`;
  const $ = id => container.querySelector("#" + id);
  const initialBalance = document.querySelector("#playerBalance")?.textContent || "—";
  $("bigEasyBalance").textContent = "💰 Saldo: " + initialBalance;
  let roundId = null;
  let busy = false;
  let soundEnabled = false;
  let audioContext = null;

  function playResultSound(won) {
    if (!soundEnabled) return;
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      audioContext ||= new Audio();
      if (audioContext.state === "suspended") audioContext.resume();
      const notes = won ? [523.25, 659.25, 783.99] : [392, 329.63];
      notes.forEach((frequency, index) => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        oscillator.type = "sine";
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.0001, audioContext.currentTime + index * 0.13);
        gain.gain.exponentialRampToValueAtTime(0.08, audioContext.currentTime + index * 0.13 + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + index * 0.13 + 0.22);
        oscillator.connect(gain); gain.connect(audioContext.destination);
        oscillator.start(audioContext.currentTime + index * 0.13);
        oscillator.stop(audioContext.currentTime + index * 0.13 + 0.24);
      });
    } catch (error) { /* Sound is optional; gameplay must still work. */ }
  }

  const showError = error => { $("bigEasyError").textContent = error?.message || String(error); };
  const setBusy = value => { busy = value; $("bigEasySpin").disabled = value; };

  let lastLineWins = [];

  function drawPaylines() {
    const svg = $("bigEasyPaylines");
    const wrap = $("bigEasyGridWrap");
    const gridEl = $("bigEasyGrid");
    if (!svg || !wrap || !gridEl) return;
    const wrapRect = wrap.getBoundingClientRect();
    const gridRect = gridEl.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
    svg.innerHTML = "";
    (lastLineWins || []).forEach(win => {
      const positions = (win.positions || []).slice().sort((a,b) => Number(a.col)-Number(b.col));
      if (positions.length < 3) return;
      const points = positions.map(pos => {
        const cell = gridEl.children[Number(pos.row) * 5 + Number(pos.col)];
        if (!cell) return null;
        const rect = cell.getBoundingClientRect();
        return (rect.left - wrapRect.left + rect.width / 2) + "," +
          (rect.top - wrapRect.top + rect.height / 2);
      }).filter(Boolean);
      if (points.length < 3) return;
      const ns = "http://www.w3.org/2000/svg";
      const line = document.createElementNS(ns, "polyline");
      line.setAttribute("points", points.join(" "));
      line.setAttribute("class", "big-easy-payline");
      svg.appendChild(line);
      points.forEach(point => {
        const [cx,cy] = point.split(",");
        const dot = document.createElementNS(ns, "circle");
        dot.setAttribute("cx", cx); dot.setAttribute("cy", cy);
        dot.setAttribute("r", "5"); dot.setAttribute("class", "big-easy-payline-dot");
        svg.appendChild(dot);
      });
    });
  }

  function renderGrid(grid, lineWins = []) {
    lastLineWins = Array.isArray(lineWins) ? lineWins : [];
    const winningCells = new Set();
    (lineWins || []).forEach(win => (win.positions || []).forEach(pos => {
      if (Number.isInteger(Number(pos.row)) && Number.isInteger(Number(pos.col))) {
        winningCells.add(Number(pos.row) * 5 + Number(pos.col));
      }
    }));
    const symbols = {
      "🎺": ["🎺", "TRUMP"],
      "🥃": ["🥃", "BOURBON"],
      "🎷": ["🎷", "SAX"],
      "🎹": ["🎹", "PIANO"],
      "🌃": ["🌃", "GATAN"],
      "🌙": ["🌙", "SCATTER"],
      "🎼": ["🎼", "JAZZMUSIK"],
      " ": ["", ""],
      "BIG": ["the BIG easy", "WILD · BONUS"]
    };
    $("bigEasyGrid").innerHTML = (grid || []).flat().map((symbol, index) => {
      const item = symbols[String(symbol)] || [String(symbol), ""];
      const wild = String(symbol) === "BIG";
      const scatter = String(symbol) === "🌙";
      const symbolMarkup = wild
        ? '<span class="be-symbol"><span class="big-easy-logo-small">the</span><span class="big-easy-logo-big">BIG</span><span class="big-easy-logo-easy">easy</span></span>'
        : '<span class="be-symbol">'+escapeHtml(item[0])+'</span>';
      return '<span class="big-easy-cell be-reveal '+(wild?'be-wild ': '')+(scatter?'be-scatter ':'')+(winningCells.has(index)?'be-win':'')+'" style="--be-index:'+index+'">'+symbolMarkup+'<span class="be-label">'+escapeHtml(item[1])+'</span></span>';
    }).join("");
    requestAnimationFrame(drawPaylines);
  }

  window.addEventListener("resize", drawPaylines);

  function renderBonus(data, announcement = "") {
    const panel = $("bigEasyBonusPanel");
    const choices = $("bigEasyBonusChoices");
    choices.innerHTML = "";
    const step = data.bonus_step || "none";
    if (step === "club" || step === "instrument") {
      panel.hidden = false;
      $("bigEasyBonusTitle").textContent = step === "club" ? "Välj jazzklubb" : "Välj instrument";
      $("bigEasyBonusText").textContent = announcement || (step === "club" ? "Välj ett hemligt val. Antalet gratissnurr avslöjas efteråt!" : "Välj bonusmultiplikator.");
      const values = step === "club" ? data.bonus_choices?.club_spins : (data.instrument_multipliers || data.bonus_choices?.instrument_multipliers);
      (values || []).forEach((value, index) => {
        const button = document.createElement("button");
        button.type = "button";
        const clubNames = ["🎷 Jazzklubb 1", "🎺 Jazzklubb 2", "🎹 Jazzklubb 3"];
        button.textContent = step === "club" ? (clubNames[index] || ("🎵 Hemligt val " + (index + 1))) : value + "×";
        button.addEventListener("click", async () => {
          button.disabled = true;
          try {
            const result = await casinoApi(step === "club" ? "big_easy_choose_club" : "big_easy_choose_instrument",
              step === "club" ? { round_id: roundId, spins: value } : { round_id: roundId, multiplier: value });
            if (step === "club") {
              renderBonus(result.result, "Du valde " + button.textContent + " och fick " + value + " gratissnurr! Välj nu ditt bonusinstrument.");
            } else {
              renderBonus(result.result);
            }
          } catch (error) { showError(error); button.disabled = false; }
        });
        choices.appendChild(button);
      });
    } else if (step === "free_spins") {
      panel.hidden = false;
      $("bigEasyBonusTitle").textContent = "Gratissnurr";
      $("bigEasyBonusText").textContent = "Gratissnurr kvar: " + Number(data.free_spins_remaining || 0);
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "Spela gratissnurr";
      button.addEventListener("click", () => spin(true));
      choices.appendChild(button);
    } else {
      panel.hidden = true;
    }
  }

  async function spin(freeSpin = false) {
    if (busy) return;
    const bet = Number(getBet?.());
    if (!freeSpin && (!Number.isInteger(bet) || bet < 20 || bet % 20 !== 0)) {
      showError(new Error("Insatsen måste vara minst 20 poäng och delbar med 20."));
      return;
    }
    setBusy(true);
    $("bigEasyError").textContent = "";
    try {
      const response = freeSpin
        ? await casinoApi("big_easy_free_spin", { round_id: roundId })
        : await casinoApi("big_easy_spin", { bet });
      // big_easy_spin is returned by casino-api inside { success, round }.
      // The SQL RPC nests the visible game data one level deeper in round.result.
      const payload = response.round || response.result || response;
      const result = payload.result && typeof payload.result === "object"
        ? { ...payload, ...payload.result }
        : payload;
      roundId = result.round_id || result.id || roundId;
      const lineWins = Array.isArray(result.line_wins) ? result.line_wins : [];
      const totalWin = Number(result.payout || 0);
      if (result.balance !== undefined) $("bigEasyBalance").textContent = "💰 Saldo: " + Number(result.balance).toLocaleString("sv-SE") + " poäng";
      renderGrid(result.grid, lineWins);
      playResultSound(totalWin > 0);
      $("bigEasyStatus").innerHTML = "Vinst: " + totalWin +
        " poäng · Gratissnurr kvar: " + Number(result.free_spins_remaining || 0) +
        (lineWins.length
          ? '<div class="big-easy-win-details"><strong>' + lineWins.length +
            ' vinstlinje(r)</strong><br>' + lineWins.map((win, index) =>
              'Linje ' + (Number(win.line_number || index + 1)) + ': ' +
              escapeHtml(String(win.symbol || '')) + ' × ' +
              Number(win.count || 0) + ' symboler · ' +
              Math.round((bet / 20) * Number(win.multiplier || 0)) + ' poäng'
            ).join('<br>') + '</div>'
          : '<div class="big-easy-win-details">Ingen vinstlinje den här gången. Två eller färre matchande symboler ger ingen linjevinst.</div>');
      if (result.balance !== undefined) onBalance?.(Number(result.balance));
      renderBonus(result);
    } catch (error) { showError(error); }
    finally { setBusy(false); }
  }

  $("bigEasySound").addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    $("bigEasySound").textContent = soundEnabled ? "🔊 Ljud på" : "🔇 Ljud av";
    $("bigEasySound").setAttribute("aria-pressed", String(soundEnabled));
    if (soundEnabled) playResultSound(false);
  });
  $("bigEasySpin").addEventListener("click", () => spin(false));
}
