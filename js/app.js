// Darbar entry point — modules are wired in over the 7-day build.
document.querySelector('#themeBtn').addEventListener('click',()=>{
  const r=document.documentElement;
  r.dataset.theme=r.dataset.theme==='dark'?'light':'dark';
  localStorage.setItem('darbar-theme',r.dataset.theme);
});
document.documentElement.dataset.theme=localStorage.getItem('darbar-theme')||'light';
console.log('👑 Darbar — Royal Kitchen');
