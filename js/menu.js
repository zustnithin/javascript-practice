import {MENU} from './menu-data.js';
export function filterMenu({q='',cat='all',veg=false,sort='pop'}={}){
  let list=MENU.filter(d=>(cat==='all'||d.cat===cat)&&(!veg||d.veg)&&
    (d.name+' '+d.desc).toLowerCase().includes(q.toLowerCase()));
  if(sort==='low')list.sort((a,b)=>a.price-b.price);
  if(sort==='high')list.sort((a,b)=>b.price-a.price);
  if(sort==='rating'||sort==='pop')list.sort((a,b)=>b.rating-a.rating);
  return list;
}
export function renderMenu(onAdd,onFav,favs=new Set()){
  const grid=document.querySelector('#dishGrid');
  const draw=()=>{
    const list=filterMenu({q:search.value,cat:category.value,veg:vegOnly.checked,sort:sort.value});
    resultCount.textContent=list.length+' dishes at the Darbar';
    grid.innerHTML=list.map(d=>`<article class="card"><div class="emoji">${d.emoji}</div>
      <h3>${d.veg?'🟢':'🔴'} ${d.name}</h3><p>${d.desc}</p>
      <p>★ ${d.rating} • ${d.cat}</p><p class="price">₹${d.price}</p>
      <button data-add="${d.id}" class="cta">Add to thali</button>
      <button data-fav="${d.id}" aria-label="Favourite">${favs.has(d.id)?'♥':'♡'}</button></article>`).join('')
      ||'<p>No dish matches. Clear search.</p>';
    grid.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>onAdd(b.dataset.add));
    grid.querySelectorAll('[data-fav]').forEach(b=>b.onclick=()=>onFav(b.dataset.fav));
  };
  ['search','category','vegOnly','sort'].forEach(id=>document.getElementById(id).addEventListener('input',draw));
  draw(); return draw;
}
