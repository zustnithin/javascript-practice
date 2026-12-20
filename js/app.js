import {renderMenu} from './menu.js';
document.querySelector('#themeBtn').addEventListener('click',()=>{
  const r=document.documentElement;r.dataset.theme=r.dataset.theme==='dark'?'light':'dark';
  localStorage.setItem('darbar-theme',r.dataset.theme);});
document.documentElement.dataset.theme=localStorage.getItem('darbar-theme')||'light';
const favs=new Set(JSON.parse(localStorage.getItem('darbar-favs')||'[]'));
let redraw=renderMenu(id=>console.log('add',id),id=>{
  favs.has(id)?favs.delete(id):favs.add(id);
  localStorage.setItem('darbar-favs',JSON.stringify([...favs]));redraw();},favs);
