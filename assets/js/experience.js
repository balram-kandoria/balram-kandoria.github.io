/* Experience timeline: topic filters and expand/collapse all. */
(function () {
  var root = document.querySelector('.tl-wrap');
  if (!root) { return; }

  var chips = root.querySelectorAll('.tl-filter');
  var items = root.querySelectorAll('.tl__item');
  var status = root.querySelector('.tl-status');

  function applyFilter(tag) {
    var shown = 0;
    items.forEach(function (li) {
      var tags = (li.getAttribute('data-tags') || '').split(/\s+/);
      var match = tag === 'all' || tags.indexOf(tag) !== -1;
      li.classList.toggle('is-dimmed', !match);
      if (match && !li.classList.contains('tl__item--sub')) { shown += 1; }
      if (match && tag !== 'all' && li.querySelector('.tl--sub')) {
        li.querySelector(':scope > .tl__card').open = true;
      }
    });
    chips.forEach(function (c) {
      var on = c.getAttribute('data-filter') === tag;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (status) {
      status.textContent = tag === 'all' ? '' : 'Highlighting ' + shown + ' of ' + root.querySelectorAll('.tl:not(.tl--sub) > .tl__item').length + ' entries';
    }
  }

  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      var tag = c.getAttribute('data-filter');
      var current = root.querySelector('.tl-filter.is-active');
      applyFilter(current && current === c && tag !== 'all' ? 'all' : tag);
    });
  });

  root.querySelectorAll('[data-expand]').forEach(function (b) {
    b.addEventListener('click', function () {
      var open = b.getAttribute('data-expand') === 'open';
      root.querySelectorAll('details.tl__card').forEach(function (d) { d.open = open; });
    });
  });

  /* Open the entry named in the URL hash, e.g. /experience/#boeing-linc */
  function openFromHash() {
    var id = decodeURIComponent(location.hash.slice(1));
    var el = id && document.getElementById(id);
    if (!el || !el.classList.contains('tl__item')) { return; }
    var node = el;
    while (node && node !== root) {
      if (node.tagName === 'DETAILS') { node.open = true; }
      if (node.classList && node.classList.contains('tl__item')) {
        var card = node.querySelector(':scope > .tl__card');
        if (card) { card.open = true; }
      }
      node = node.parentElement;
    }
    el.classList.add('is-target');
    el.scrollIntoView({ block: 'start' });
  }
  window.addEventListener('hashchange', openFromHash);
  openFromHash();
})();
