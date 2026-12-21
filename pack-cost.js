(() => {
  const panel = document.getElementById('pack-cost');
  const output = document.getElementById('totals');
  const element = id => document.getElementById(id);
  function calculate() {
    const fields = ['packs', 'goods', 'freight', 'extras', 'units'].map(element);
    if (fields.some(field => !field.validity.valid)) {
      output.textContent = 'Use positive whole counts and nonnegative amounts with up to two decimal places.';
      return;
    }
    const [packs, goods, freight, extras, units] = fields.map(field => field.valueAsNumber);
    if (!packs || !units || !Number.isFinite(goods)) {
      output.textContent = 'Enter the pack count, goods total and items per pack.';
      return;
    }
    const total = [goods, freight || 0, extras || 0].reduce((sum, n) => sum + Math.round(n * 100), 0);
    if (!Number.isSafeInteger(total) || !Number.isSafeInteger(packs * units)) {
      output.textContent = 'Check the quantities and amounts.';
      return;
    }
    const currency = element('money').value;
    const money = n => new Intl.NumberFormat('en-US', {style:'currency',currency,currencyDisplay:'code',maximumFractionDigits:4}).format(n);
    output.textContent = money(total / 100 / packs) + ' per pack · ' + money(total / 100 / packs / units) + ' per item';
  }
  panel.addEventListener('input', calculate);
  panel.hidden = false;
  calculate();
})();
