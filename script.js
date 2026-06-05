
const search = document.getElementById('search');
const levelFilter = document.getElementById('levelFilter');
const orderFilter = document.getElementById('orderFilter');
const cards = [...document.querySelectorAll('.card')];
function applyFilters(){
  const q=(search.value||'').toLowerCase().trim();
  const lvl=levelFilter.value;
  const ord=orderFilter.value;
  cards.forEach(card=>{
    const okQ=!q || card.innerText.toLowerCase().includes(q);
    const okLvl=lvl==='all' || card.dataset.level===lvl;
    const okOrd=ord==='all' || card.dataset.order===ord;
    card.style.display=(okQ&&okLvl&&okOrd)?'':'none';
  });
}
[search,levelFilter,orderFilter].forEach(el=>el.addEventListener('input',applyFilters));
document.getElementById('compactBtn').addEventListener('click',()=>{
  document.body.classList.toggle('compact');
});
