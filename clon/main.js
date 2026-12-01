
document.addEventListener("DOMContentLoaded", () => {
  const amountInput = document.getElementById("amount");
  const currencySelect = document.getElementById("currencySelect");
  const currencySearch = document.getElementById("currencySearch");
  const resultDisplay = document.getElementById("resultDisplay");
  const rateInfo = document.getElementById("rateInfo");

  const RATE = 60.5; // Tasa Bs/USD simulada

  function updateConversion() {
    if (!amountInput || !resultDisplay) return;
    const val = parseFloat(amountInput.value) || 0;
    const dir = currencySelect ? currencySelect.value : "USD_VES";
    
    if (dir === "USD_VES") {
      const res = (val * RATE).toFixed(2);
      resultDisplay.textContent = `${res} Bs`;
      if (rateInfo) rateInfo.textContent = `1 USD = ${RATE} VES`;
    } else {
      const res = (val / RATE).toFixed(2);
      resultDisplay.textContent = `${res} $`;
      if (rateInfo) rateInfo.textContent = `1 VES = ${(1/RATE).toFixed(4)} USD`;
    }
  }

  if (amountInput) amountInput.addEventListener("input", updateConversion);
  if (currencySelect) currencySelect.addEventListener("change", updateConversion);

  if (currencySearch && currencySelect) {
    currencySearch.addEventListener("input", (e) => {
      const filter = e.target.value.toLowerCase();
      Array.from(currencySelect.options).forEach(opt => {
        const text = opt.text.toLowerCase();
        opt.style.display = text.includes(filter) ? "" : "none";
      });
    });
  }

  updateConversion();
});
