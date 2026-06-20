// history.js

async function loadHistory() {
  const tbody = document.querySelector('#estimatesTable tbody');
  tbody.innerHTML = '<tr><td colspan="5">Loading...</td></tr>';

  try {
    const res = await fetch(API_BASE);
    const data = await res.json();

    if (!Array.isArray(data) || data.length === 0) {
      tbody.innerHTML =
        '<tr><td colspan="5">No estimates saved yet</td></tr>';
      return;
    }

    tbody.innerHTML = '';

    data.forEach(e => {
      const tr = document.createElement('tr');

      tr.innerHTML = `
        <td>${e.id}</td>
        <td>${escapeHtml(e.projectName)}</td>
        <td>${new Date(e.createdAt).toLocaleString()}</td>
        <td>${fmtCurrency(e.totalCost)}</td>
        <td>
          <button class="view-btn" onclick="viewEstimate(${e.id})">
            View
          </button>

          <button class="delete-btn" onclick="deleteEstimate(${e.id})">
            Delete
          </button>
        </td>
      `;

      tbody.appendChild(tr);
    });

  } catch (err) {
    console.error(err);
    tbody.innerHTML =
      '<tr><td colspan="5">Error loading estimates</td></tr>';
  }
}

function escapeHtml(str) {
  return (str || '').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[c]);
}

async function viewEstimate(id) {
  try {
    const res = await fetch(`${API_BASE}/${id}`);

    if (res.status !== 200) {
      alert('Estimate not found');
      return;
    }

    const e = await res.json();

    document.getElementById('modalBody').innerHTML = `
      <p><strong>Project:</strong> ${escapeHtml(e.projectName)}</p>

      <p>
        <strong>EC2:</strong>
        ${escapeHtml(e.ec2Type || '-')}
        (${e.ec2Hours || 0} hrs)
        - ${fmtCurrency(e.ec2Cost)}
      </p>

      <p>
        <strong>S3:</strong>
        ${e.s3Storage || 0} GB
        - ${fmtCurrency(e.s3Cost)}
      </p>

      <p>
        <strong>RDS:</strong>
        ${escapeHtml(e.rdsType || '-')}
        (${e.rdsHours || 0} hrs)
        - ${fmtCurrency(e.rdsCost)}
      </p>

      <hr>

      <p>
        <strong>Total Cost:</strong>
        ${fmtCurrency(e.totalCost)}
      </p>
    `;

    document.getElementById('modal').style.display = 'flex';

  } catch (err) {
    console.error(err);
    alert('Error loading estimate');
  }
}

async function deleteEstimate(id) {
  if (!confirm(`Delete estimate #${id}?`)) {
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/${id}`, {
      method: 'DELETE'
    });

    if (res.ok) {
      alert('Estimate deleted successfully');
      loadHistory();
    } else {
      const txt = await res.text();
      alert('Delete failed: ' + txt);
    }

  } catch (err) {
    console.error(err);
    alert('Delete failed');
  }
}

async function searchEstimates() {

  const project = document.getElementById('searchProject').value.trim();
  const date = document.getElementById('searchDate').value;

  const url = new URL(
    '/api/estimates/search',
    window.location.origin
  );

  if (project) {
    url.searchParams.append('projectName', project);
  }

  if (date) {
    url.searchParams.append('date', date);
  }

  const tbody = document.querySelector('#estimatesTable tbody');

  tbody.innerHTML =
    '<tr><td colspan="5">Searching...</td></tr>';

  try {

    const res = await fetch(url);
    const data = await res.json();

    tbody.innerHTML = '';

    if (!data.length) {
      tbody.innerHTML =
        '<tr><td colspan="5">No results found</td></tr>';
      return;
    }

    data.forEach(e => {

      const tr = document.createElement('tr');

      tr.innerHTML = `
        <td>${e.id}</td>
        <td>${escapeHtml(e.projectName)}</td>
        <td>${new Date(e.createdAt).toLocaleString()}</td>
        <td>${fmtCurrency(e.totalCost)}</td>
        <td>
          <button class="view-btn" onclick="viewEstimate(${e.id})">
            View
          </button>

          <button class="delete-btn" onclick="deleteEstimate(${e.id})">
            Delete
          </button>
        </td>
      `;

      tbody.appendChild(tr);
    });

  } catch (err) {
    console.error(err);

    tbody.innerHTML =
      '<tr><td colspan="5">Search failed</td></tr>';
  }
}

document.addEventListener('DOMContentLoaded', () => {

  loadHistory();

  document
    .getElementById('searchBtn')
    .addEventListener('click', searchEstimates);

  document
    .getElementById('refreshBtn')
    .addEventListener('click', loadHistory);

  const modal = document.getElementById('modal');

  document.getElementById('modalClose').onclick = () => {
    modal.style.display = 'none';
  };

  window.onclick = function (event) {
    if (event.target === modal) {
      modal.style.display = 'none';
    }
  };

});