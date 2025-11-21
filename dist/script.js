// script.js - versión estática para dist
async function load(){
  try{
    const res = await fetch('data.json');
    if(!res.ok) throw new Error('No se pudo cargar data.json');
    const data = await res.json();
    render(data);
  }catch(e){
    console.error(e);
    document.getElementById('table-body').innerHTML = '<tr><td colspan="3">Error cargando datos</td></tr>';
  }
}

function render(rows){
  // Cards
  const total = rows.length;
  const avg = total ? (rows.reduce((s,r)=>s+r.value,0)/total).toFixed(1) : '--';
  const last = total ? rows[rows.length-1].value : '--';
  document.getElementById('total').textContent = total;
  document.getElementById('avg').textContent = avg;
  document.getElementById('last').textContent = last;

  // Table
  const tbody = document.getElementById('table-body'); tbody.innerHTML = '';
  rows.forEach(r=>{
    const tr = document.createElement('tr');
    const td1 = document.createElement('td'); td1.textContent = r.date;
    const td2 = document.createElement('td'); td2.textContent = r.category;
    const td3 = document.createElement('td'); td3.textContent = r.value;
    tr.appendChild(td1); tr.appendChild(td2); tr.appendChild(td3);
    tbody.appendChild(tr);
  });

  // Chart
  const ctx = document.getElementById('chart').getContext('2d');
  const labels = rows.map(r=>r.date);
  const values = rows.map(r=>r.value);
  if(window._distChart) window._distChart.destroy();
  window._distChart = new Chart(ctx, {
    type: 'line',
    data: { labels, datasets: [{ label:'Valor', data: values, borderColor:'#2563eb', backgroundColor:'rgba(37,99,235,0.15)', fill:true, tension:0.25 }] },
    options: { responsive:true, plugins:{legend:{display:false}} }
  });
}

load();
