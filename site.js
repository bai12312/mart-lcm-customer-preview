(() => {
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();

document.querySelectorAll('[data-category-select]').forEach((select)=>{const button=document.querySelector('[data-category-open]');if(button)button.addEventListener('click',()=>{if(select.value)window.location.href=select.value;});});

