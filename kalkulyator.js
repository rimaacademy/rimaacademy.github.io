// Reklam kalkulyatoru (reklam-kalkulyatoru səhifəsi)
(function () {
  var calc = document.querySelector('#calc');
  if (calc) {
    var fmt = function (n) { return Math.round(n).toLocaleString('az-AZ').replace(/,/g, ' '); };
    var update = function () {
      var v = {};
      calc.querySelectorAll('input[type=range]').forEach(function (i) {
        v[i.name] = Number(i.value);
        var o = calc.querySelector('output[for="' + i.id + '"]');
        if (o) o.textContent = (i.dataset.prefix || '') + fmt(v[i.name]) + (i.dataset.suffix || '');
      });
      var leads = v.budget / v.cpl;
      var sales = leads * v.conv / 100;
      var revenue = sales * v.check;
      var roas = revenue / v.budget;
      document.querySelector('#k-leads').textContent = fmt(leads);
      document.querySelector('#k-sales').textContent = fmt(sales);
      document.querySelector('#k-revenue').textContent = fmt(revenue) + ' AZN';
      document.querySelector('#k-roas').textContent = roas.toFixed(1) + 'x';
      document.querySelector('#k-cac').textContent = sales >= 1 ? fmt(v.budget / sales) + ' AZN' : '–';
      var max = Math.max(v.budget, revenue);
      var bars = document.querySelectorAll('.calc-bars i');
      var vals = [v.budget, v.budget * .8, (v.budget + revenue) / 2.2, revenue * .85, revenue];
      bars.forEach(function (b, i) { b.style.height = Math.max(6, (vals[i] / max) * 100) + '%'; });
    };
    calc.addEventListener('input', update);
    update();
  }
})();
