/**
 * Scroll-spy for `.ds-nav-rail` anchor links (pairs with section ids).
 */
(function () {
  function initNavRail() {
    var rail = document.querySelector('.ds-nav-rail');
    if (!rail) return;
    var links = [].slice.call(rail.querySelectorAll('a[href^="#"]'));
    if (!links.length) return;
    var ids = links.map(function (a) {
      return a.getAttribute('href').replace(/^#/, '');
    });
    var sections = ids
      .map(function (id) {
        return document.getElementById(id);
      })
      .filter(Boolean);
    if (!sections.length) return;
    var offset = 88;

    function currentId() {
      var y = window.scrollY + offset;
      var id = sections[0].id;
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].offsetTop <= y) id = sections[i].id;
      }
      return id;
    }

    function paint() {
      var id = currentId();
      links.forEach(function (a) {
        a.classList.toggle('is-active', a.getAttribute('href') === '#' + id);
      });
    }

    window.addEventListener('scroll', paint, { passive: true });
    window.addEventListener('resize', paint);
    window.addEventListener('hashchange', paint);
    paint();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavRail);
  } else {
    initNavRail();
  }
})();
