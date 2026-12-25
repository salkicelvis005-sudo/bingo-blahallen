// Isolated Big Easy module. It is intentionally loaded only when the player opens Big Easy.
export function initBigEasy({ container, casinoApi, onBalance, escapeHtml, getBet }) {
  if (!container) throw new Error("Big Easy-panelen saknas.");
  if (container.dataset.initialized === "true") return;
  container.dataset.initialized = "true";
  container.innerHTML = `
    <style>
      .big-easy-isolated{margin-top:12px;padding:14px;border:1px solid #456b9d;border-radius:14px;background:linear-gradient(145deg,#102b54,#071a38)}
      .big-easy-isolated h3{margin:4px 0 8px;color:#ffe7a4}
      .big-easy-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px;margin:14px 0}
      .big-easy-cell{display:grid;place-items:center;min-height:54px;border-radius:9px;background:linear-gradient(145deg,#fff1c8,#c99a53);font-size:clamp(22px,6vw,32px);color:#18233a}
      .big-easy-isolated #bigEasyBonusPanel{padding:12px;margin-top:12px;border:1px solid #d5b45d;border-radius:12px;background:#102b54}
      .big-easy-isolated #bigEasyBonusChoices{display:flex;flex-wrap:wrap;gap:8px}
      .big-easy-isolated #bigEasyError{color:#ffb4b4}
    </style>
    <section class="big-easy-isolated">
      <h3>🎷 THE BIG EASY</h3>
      <p>Fem hjul · 20 vinstlinjer · bonusrunda</p>
      <div id="bigEasyGrid" class="big-easy-grid" aria-live="polite"></div>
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
  let roundId = null;
  let busy = false;

  const showError = error => { $("bigEasyError").textContent = error?.message || String(error); };
  const setBusy = value => { busy = value; $("bigEasySpin").disabled = value; };

  function renderGrid(grid) {
    $("bigEasyGrid").innerHTML = (grid || []).flat().map(symbol =>
      '<span class="big-easy-cell">' + escapeHtml(String(symbol)) + '</span>'
    ).join("");
  }

  function renderBonus(data) {
    const panel = $("bigEasyBonusPanel");
    const choices = $("bigEasyBonusChoices");
    choices.innerHTML = "";
    const step = data.bonus_step || "none";
    if (step === "club" || step === "instrument") {
      panel.hidden = false;
      $("bigEasyBonusTitle").textContent = step === "club" ? "Välj jazzklubb" : "Välj instrument";
      $("bigEasyBonusText").textContent = step === "club" ? "Välj antal gratissnurr." : "Välj bonusmultiplikator.";
      const values = step === "club" ? data.bonus_choices?.club_spins : (data.instrument_multipliers || data.bonus_choices?.instrument_multipliers);
      (values || []).forEach(value => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = step === "club" ? value + " gratissnurr" : value + "×";
        button.addEventListener("click", async () => {
          button.disabled = true;
          try {
            const result = await casinoApi(step === "club" ? "big_easy_choose_club" : "big_easy_choose_instrument",
              step === "club" ? { round_id: roundId, spins: value } : { round_id: roundId, multiplier: value });
            renderBonus(result.result);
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
      renderGrid(result.grid);
      $("bigEasyStatus").textContent = "Vinst: " + Number(result.payout || 0) +
        " poäng · Gratissnurr kvar: " + Number(result.free_spins_remaining || 0);
      if (result.balance !== undefined) onBalance?.(Number(result.balance));
      renderBonus(result);
    } catch (error) { showError(error); }
    finally { setBusy(false); }
  }

  $("bigEasySpin").addEventListener("click", () => spin(false));
}
