(function () {
  'use strict';
  var form = document.getElementById('lead-form');
  if (!form) return;
  var statusEl = document.getElementById('form-status');
  var PLANS = ['pilot', 'starter', 'growth', 'enterprise', 'unsure'];

  // ?plan= preselect
  var plan = new URLSearchParams(location.search).get('plan');
  if (plan && PLANS.indexOf(plan) > -1) form.elements.plan.value = plan;

  var rules = {
    name: function (v) { return v.trim().length >= 2 || 'Please enter your name.'; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Please enter a valid work email.'; },
    company: function (v) { return v.trim().length >= 2 || 'Please enter your company.'; },
    companyType: function (v) { return !!v || 'Please choose a company type.'; },
    volume: function (v) { return !!v || 'Please choose an approximate volume.'; },
    consent: function (v, el) { return el.checked || 'Please confirm so we can reply.'; },
  };
  function check(name) {
    var el = form.elements[name];
    var res = rules[name](el.value, el);
    var err = document.getElementById('e-' + name);
    if (res === true) { el.removeAttribute('aria-invalid'); if (err) err.textContent = ''; el.removeAttribute('aria-describedby'); return true; }
    el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', 'e-' + name);
    if (err) err.textContent = res;
    return false;
  }
  Object.keys(rules).forEach(function (n) {
    form.elements[n].addEventListener('blur', function () { if (form.elements[n].hasAttribute('aria-invalid')) check(n); });
    form.elements[n].addEventListener('change', function () { if (form.elements[n].hasAttribute('aria-invalid')) check(n); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = Object.keys(rules).filter(function (n) { return !check(n); });
    if (bad.length) { form.elements[bad[0]].focus(); statusEl.className = 'form-status error'; statusEl.textContent = 'Please fix the highlighted fields.'; return; }
    var data = {};
    ['name', 'email', 'company', 'role', 'companyType', 'volume', 'plan', 'message', 'website'].forEach(function (n) { data[n] = (form.elements[n].value || '').trim(); });
    data.consent = true;
    data.page = location.pathname + location.search;
    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true; btn.textContent = 'Sending…';
    statusEl.className = 'form-status'; statusEl.textContent = '';
    fetch(form.getAttribute('data-endpoint') || '/api/contact', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data),
    }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || !j.ok) throw new Error(j.error || 'Request failed'); return j; }); })
      .then(function () {
        form.innerHTML = '<div class="form-success" tabindex="-1"><div class="tick" aria-hidden="true">✓</div><h2 style="font-size:1.5rem">Thanks, we have your request.</h2><p class="muted">We will reply personally to' + data.email.replace(/[<>&"]/g, '') + '.</p><p><a class="arrow-link" href="/demo/">Explore the live demo meanwhile</a></p></div>';
        form.querySelector('.form-success').focus();
      })
      .catch(function (err) {
        btn.disabled = false; btn.textContent = 'Send request';
        statusEl.className = 'form-status error';
        statusEl.textContent = 'Sorry, your request could not be sent (' + err.message + '). Please try again in a moment.';
      });
  });
})();
