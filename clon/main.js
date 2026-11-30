const SAMPLE_RATE_VES_PER_USD = 45.0;

const amountInput = document.getElementById("amount");
const fromSelect = document.getElementById("from-currency");
const toSelect = document.getElementById("to-currency");
const swapButton = document.getElementById("swap-currencies");
const resultText = document.getElementById("conversion-result");

function updateConversion() {
  const rawValue = parseFloat(amountInput.value);
  if (Number.isNaN(rawValue) || rawValue <= 0) {
    resultText.textContent = "Resultado: —";
    return;
  }

  const from = fromSelect.value;
  const to = toSelect.value;

  if (from === to) {
    resultText.textContent = `Resultado: ${rawValue.toFixed(2)} ${to}`;
    return;
  }

  const converted =
    from === "USD" && to === "VES"
      ? rawValue * SAMPLE_RATE_VES_PER_USD
      : rawValue / SAMPLE_RATE_VES_PER_USD;

  resultText.textContent = `Resultado: ${converted.toFixed(2)} ${to}`;
}

swapButton.addEventListener("click", () => {
  const previousFrom = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = previousFrom;
  updateConversion();
});

amountInput.addEventListener("input", updateConversion);
fromSelect.addEventListener("change", updateConversion);
toSelect.addEventListener("change", updateConversion);

const SAMPLE_HISTORY = [
  { date: "2026-11-27", rate: 44.5 },
  { date: "2026-11-28", rate: 44.8 },
  { date: "2026-11-29", rate: SAMPLE_RATE_VES_PER_USD }
];

const historyContainer = document.getElementById("history-container");

function renderSampleHistory() {
  if (!historyContainer) return;

  const list = document.createElement("ul");
  SAMPLE_HISTORY.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.date}: ${item.rate.toFixed(2)} VES / USD`;
    list.appendChild(li);
  });

  historyContainer.innerHTML = "";
  historyContainer.appendChild(list);
}

renderSampleHistory();
