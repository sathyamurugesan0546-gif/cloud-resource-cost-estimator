async function loadDashboard(){
  try {
    const res = await fetch(API_BASE);
    const data = await res.json();

    document.getElementById('totalEstimates').innerText = data.length;

    const avg =
      data.length
        ? data.reduce((s,e)=> s + (e.totalCost || 0),0) / data.length
        : 0;

    document.getElementById('avgCost').innerText =
      fmtCurrency(avg.toFixed(2));

    const recentList = document.getElementById('recentList');
    recentList.innerHTML = '';

    data.slice(0,5).forEach(e => {
      const li = document.createElement('li');
      li.innerText =
        `${e.projectName} — ${fmtCurrency(e.totalCost)}
         (${new Date(e.createdAt).toLocaleString()})`;

      recentList.appendChild(li);
    });

    const last = data.slice(0,10).reverse();

    const labels =
      last.map(e => e.projectName + ' (#' + e.id + ')');

    const totals =
      last.map(e => e.totalCost);

    const ctx =
      document.getElementById('costChart').getContext('2d');

    new Chart(ctx,{
      type:'bar',
      data:{
        labels,
        datasets:[{
          label:'Monthly Cost',
          data:totals,
          backgroundColor:'rgba(43,150,246,0.8)'
        }]
      },
      options:{
        responsive:true,
        maintainAspectRatio:false
      }
    });

  } catch(err){
    console.error(err);
  }
}

if(document.readyState !== 'loading'){
  loadDashboard();
} else {
  document.addEventListener('DOMContentLoaded', loadDashboard);
}