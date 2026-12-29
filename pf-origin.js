// 상세 페이지에서 로고와 메뉴가 들어온 곳(백엔드 페이지 또는 메인)으로 돌아가게 한다.
(function () {
  var KEY = 'pf-origin';
  function get() { try { return sessionStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { sessionStorage.setItem(KEY, v); } catch (e) {} }
  var path = location.pathname;
  if (/^\/(backend(\.html)?|b\/.*)$/.test(path)) { set('backend'); return; }
  try {
    var ref = document.referrer ? new URL(document.referrer) : null;
    if (ref && ref.origin === location.origin) {
      if (/^\/(backend(\.html)?|b\/.*)$/.test(ref.pathname)) set('backend');
      else if (/^\/(index\.html)?$/.test(ref.pathname)) set('main');
    }
  } catch (e) {}
  if (get() !== 'backend') return;
  var map = { '': '/backend', '#top': '/backend', '#about': '/backend', '#experience': '/backend#career-title', '#projects': '/backend#projects-title', '#contact': '/backend' };
  function fix() {
    document.querySelectorAll('a[href]').forEach(function (a) {
      var h = a.getAttribute('href');
      var m = /^(?:\/|\.\/|\/?index\.html)(#[\w-]*)?$/.exec(h);
      if (!m) return;
      var hash = m[1] || '';
      a.setAttribute('href', map.hasOwnProperty(hash) ? map[hash] : '/backend');
      a.classList.remove('scrollto');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fix); else fix();
})();
