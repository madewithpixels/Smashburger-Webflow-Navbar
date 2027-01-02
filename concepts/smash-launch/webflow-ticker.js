/* Repeat the whole editable line once so the end joins the start exactly. */
(function () {
  function repeatTicker() {
    const line = document.querySelector('.launch-strip > .launch-roll:only-child');
    if (line) line.after(line.cloneNode(true));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', repeatTicker, {once:true});
  else repeatTicker();
})();
