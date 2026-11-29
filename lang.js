// Arabic / English switch shared by every page. Arabic by default; browsers
// whose language is not Arabic open in English. The choice is remembered.
(function () {
  function setLang(l) {
    var isAr = l === 'ar';
    document.documentElement.lang = l;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-lang]').forEach(function (el) {
      el.hidden = el.getAttribute('data-lang') !== l;
    });
    var t = document.body.getAttribute('data-title-' + l);
    if (t) document.title = t;
    document.getElementById('btn-ar').classList.toggle('active', isAr);
    document.getElementById('btn-en').classList.toggle('active', !isAr);
    try { localStorage.setItem('sama_lang', l); } catch (e) {}
  }
  document.getElementById('btn-ar').addEventListener('click', function () { setLang('ar'); });
  document.getElementById('btn-en').addEventListener('click', function () { setLang('en'); });
  var saved = null;
  try { saved = localStorage.getItem('sama_lang'); } catch (e) {}
  var browser = (navigator.language || '').toLowerCase();
  setLang(saved || (browser.indexOf('ar') === 0 ? 'ar' : 'en'));
})();
