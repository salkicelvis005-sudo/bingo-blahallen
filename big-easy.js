// Isolated Big Easy module. It is intentionally loaded only when the player opens Big Easy.
export function initBigEasy({ container, casinoApi, onBalance, escapeHtml }) {
  if (!container) throw new Error("Big Easy-panelen saknas.");
  if (container.dataset.initialized === "true") return;
  container.dataset.initialized = "true";
  container.innerHTML = `
    <section class="big-easy-isolated">
      <h3>🎷 THE BIG EASY</h3>
      <p>Fem hjul · 20 vinstlinjer · bonusrunda</p>
      <label>Insats i poäng <input id="bigEasyBet" type="number" min="20" step="20" value="100"></label>
      <div id="bigEasyGrid" class="big-easy-grid" aria-live="polite"></div>
      <div id="bigEasyStatus" class="big-easy-status">Tryck på SPIN för att börja.</div>
      <div id="bigEasyBonusPanel" hidden>
        <h4 id="bigEasyBonusTitle">Bonus</h4>
        <p id="bigEasyBonusText"></p>
        <div id="bigEasyBonusChoices"></div>
      </div>
      <button type="button" id="bigEasySpin">🎰 SPIN</button>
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
    const bet = Number($("bigEasyBet").value);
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
      const result = response.result || response;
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
