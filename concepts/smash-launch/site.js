// Let links into the long editing reference open the requested section.
function revealGuide() {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.matches('.references details')) target.open = true;
}
addEventListener('hashchange',revealGuide);
revealGuide();
const art = document.querySelector('.art');
art.addEventListener('pointermove',event=>{
  const rect = art.getBoundingClientRect();
  art.style.setProperty('--turn', ((event.clientX-rect.left)/rect.width-.5)*7+'deg');
});
art.addEventListener('pointerleave',()=> art.style.setProperty('--turn','0deg'));


// Let visitors try the same opening style on this page without exporting the campaign colours or links.
const bar = document.querySelector('#bar');
function matchLayout() {
  const layout = document.querySelector('.wb-layout[aria-checked="true"]').dataset.value;
  if (bar.firstElementChild.dataset.sbMenu === layout) return;
  const config = {...headerOptions, layout};
  const brand = bar.querySelector('.brand');
  const shortcuts = bar.querySelector('.quick');
  document.querySelector('#menu-styles').textContent = css(config);
  bar.innerHTML = html(tree(config),config);
  bar.querySelector('.sb-nav-brand').replaceWith(brand,shortcuts);
}
document.querySelectorAll('.wb-layout,#wb-reset').forEach(button => button.addEventListener('click',matchLayout));
