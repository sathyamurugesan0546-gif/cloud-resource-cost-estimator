const API_BASE = '/api/estimates';

// Dark mode toggle
(function(){

  function applyTheme(theme){

    const toggleBtn = document.getElementById('toggleDark');

    if(theme === 'dark'){
      document.documentElement.setAttribute('data-theme','dark');
      localStorage.setItem('theme','dark');

      if(toggleBtn){
        toggleBtn.innerText = 'Light';
      }

    }else{

      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme','light');

      if(toggleBtn){
        toggleBtn.innerText = 'Dark';
      }

    }
  }

  function init(){

    const toggleBtn = document.getElementById('toggleDark');

    const theme =
      localStorage.getItem('theme') || 'light';

    applyTheme(theme);

    if(toggleBtn){

      toggleBtn.addEventListener('click', () => {

        const currentTheme =
          localStorage.getItem('theme') || 'light';

        const newTheme =
          currentTheme === 'dark'
            ? 'light'
            : 'dark';

        applyTheme(newTheme);

      });

    }
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  }else{
    init();
  }

})();

// Currency helper
function fmtCurrency(v){
  return '$' + Number(v || 0).toFixed(2);
}