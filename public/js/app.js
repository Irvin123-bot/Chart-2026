// Frontend application JavaScript for the Citizens Charter

// Load services from API and populate tables
document.addEventListener('DOMContentLoaded', function() {
  loadServices();
  addButtonResponsiveness();
});

function addButtonResponsiveness() {
  // Add hover and click effects to service rows
  document.addEventListener('click', function(e) {
    if (e.target.closest('.service-row')) {
      const row = e.target.closest('.service-row');
      row.style.transform = 'scale(0.98)';
      setTimeout(() => {
        row.style.transform = '';
      }, 150);
    }
  });

  // Add loading states for buttons
  const style = document.createElement('style');
  style.textContent = `
    .service-row {
      transition: all 0.2s ease;
      cursor: pointer;
    }
    .service-row:hover {
      background-color: rgba(0, 123, 255, 0.1);
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    }
    .service-row:active {
      transform: scale(0.98);
    }
    .mandate-btn {
      transition: all 0.2s ease;
    }
    .mandate-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.15);
    }
    .mandate-btn:active {
      transform: scale(0.95);
    }
  `;
  document.head.appendChild(style);
}

function loadServices() {
  fetch('/api/services')
    .then(response => response.json())
    .then(services => {
      const pensionServices = ['lumpsum', 'direct', 'posthumous', 'refund', 'separation', 'commutation', 'personnel-data', 'morale-welfare'];
      const otherServices = ['certification', 'resumption', 'resumption-late', 'transfer-uncontested', 'transfer-contested', 'transfer-late', 'ownright', 'restoration', 'underpayment', 'living-status', 'complaints', 'unified-id', 'rlu-receiving'];
      
      const pensionTable = document.getElementById('pensionServicesTable');
      const frontlineTable = document.getElementById('frontlineServicesTable');
      
      pensionServices.forEach(serviceId => {
        const service = services[serviceId];
        if (service) {
          const row = createServiceRow(serviceId, service);
          pensionTable.appendChild(row);
        }
      });
      
      otherServices.forEach(serviceId => {
        const service = services[serviceId];
        if (service) {
          const row = createServiceRow(serviceId, service);
          frontlineTable.appendChild(row);
        }
      });
    })
    .catch(error => console.error('Error loading services:', error));
}

function createServiceRow(id, service) {
  const row = document.createElement('tr');
  row.className = 'service-row';
  row.onclick = () => openModal(id);

  const processingTime = service.subtitle.match(/(\d+[–\-]?\d*\s*(?:Minutes?|Hours?|Days?))/)?.[0] || 'Varies';

  row.innerHTML = `
    <td>${service.title}</td>
    <td>${service.subtitle.split('·')[0].trim()}</td>
    <td><span class="time-badge">${processingTime}</span></td>
  `;

  return row;
}

function openModal(id) {
  fetch(`/api/service/${id}`)
    .then(response => response.json())
    .then(service => {
      if (!service || service.error) {
        alert('Service not found');
        return;
      }
      
      document.getElementById('modalBadge').textContent = service.badge || 'SERVICE';
      document.getElementById('modalTitle').textContent = service.title;
      document.getElementById('modalSubtitle').textContent = service.subtitle;
      
      document.getElementById('modalMeta').innerHTML = `
        <div class="meta-item"><div class="meta-label">Office / Division</div><div class="meta-value">${service.office}</div></div>
        <div class="meta-item"><div class="meta-label">Classification</div><div class="meta-value">${service.classification}</div></div>
        <div class="meta-item"><div class="meta-label">Who May Avail</div><div class="meta-value">${service.whoMayAvail}</div></div>
      `;

      const reqRows = service.requirements.map(r => {
        if (r.separator) return `<tr class="req-separator"><td colspan="3">${r.item}</td></tr>`;
        return `<tr><td>${r.item}</td><td style="white-space:nowrap;color:var(--muted)">${r.copies}</td><td>${r.where}</td></tr>`;
      }).join('');

      document.getElementById('modalLeft').innerHTML = `
        <div class="col-title">📋 Checklist of Requirements</div>
        <table class="req-table">
          <thead><tr><th>Requirement</th><th>Copies</th><th>Where to Secure</th></tr></thead>
          <tbody>${reqRows}</tbody>
        </table>
        ${service.note ? `<div style="margin-top:16px;padding:12px 16px;background:#fff8e1;border-left:4px solid var(--gold);border-radius:5px;font-size:0.9rem;color:var(--muted);">📝 <strong>Note:</strong> ${service.note}</div>` : ''}
      `;

      const stepsHtml = service.steps.map((st, i) => `
        <div class="process-step">
          <div class="step-connector">
            <div class="step-circle">${i + 1}</div>
            <div class="step-line"></div>
          </div>
          <div class="step-content">
            <div class="step-who">${st.who}</div>
            <div class="step-desc">${st.desc}</div>
            <div class="step-meta">⏱ ${st.time}</div>
          </div>
        </div>
      `).join('');

      document.getElementById('modalRight').innerHTML = `
        <div class="col-title">⚙️ Process Flow</div>
        <div class="process-steps">${stepsHtml}</div>
      `;

      document.getElementById('modalOverlay').classList.add('active');
      document.body.style.overflow = 'hidden';
      document.getElementById('modalLeft').scrollTop = 0;
      document.getElementById('modalRight').scrollTop = 0;
    })
    .catch(error => {
      console.error('Error loading service:', error);
      alert('Failed to load service details');
    });
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

document.getElementById('modalOverlay')?.addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

function openMandateModal(key) {
  fetch(`/api/mandate/${key}`)
    .then(response => response.json())
    .then(data => {
      if (!data || data.error) {
        alert('Mandate content not found');
        return;
      }

      document.getElementById('mandateModalTitle').textContent = data.title;
      document.getElementById('mandateModalBody').innerHTML = data.html;
      document.getElementById('mandateOverlay').classList.add('active');
    })
    .catch(error => {
      console.error('Error loading mandate content:', error);
      alert('Failed to load mandate content');
    });
}

function closeMandateModal(event) {
  if (!event || event.target === document.getElementById('mandateOverlay')) {
    document.getElementById('mandateOverlay').classList.remove('active');
  }
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMandateModal();
});
