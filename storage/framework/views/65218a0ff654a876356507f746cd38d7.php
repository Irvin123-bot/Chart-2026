<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=yes"/>
  <title>Citizen's Charter – PGMC, AFP</title>

  <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;600;700&family=Source+Sans+3:wght@400;500;600;700&display=swap" rel="stylesheet"/>
  <link rel="stylesheet" href="<?php echo e(asset('css/style.css')); ?>">

  <link rel="icon" type="image/png" sizes="32x32" href="<?php echo e(asset('images/logo2.png')); ?>">
  <link rel="shortcut icon" href="<?php echo e(asset('images/logo2.png')); ?>">
</head>
<body>

<!-- HEADER -->
<header>
  <div class="header-stripe"></div>
  <div class="header-inner">
    <img src="<?php echo e(asset('images/logo1.png')); ?>" alt="PGMC Logo"/>
    <div class="header-title">
      <h1>CITIZEN'S CHARTER</h1>
      <div class="gold-line"><hr/><h2>Frontline Services (External Services)</h2><hr/></div>
      <div class="subtitle">PENSION AND GRATUITY MANAGEMENT CENTER, AFP</div>
      <div class="location">Camp General Emilio Aguinaldo, Quezon City</div>
    </div>
    <img src="<?php echo e(asset('images/logo2.png')); ?>" alt="AFP Logo"/>
  </div>
  <div class="header-bottom-stripe"></div>
</header>

<!-- MANDATE BUTTONS -->
<div class="mandate-section">
  <div class="mandate-inner">
    <div class="mandate-tabs">
      <div class="mandate-tab" onclick="openMandateModal('mandate')"> MANDATE</div>
      <div class="mandate-tab" onclick="openMandateModal('vision')"> VISION</div>
      <div class="mandate-tab" onclick="openMandateModal('mission')"> MISSION</div>
      <div class="mandate-tab" onclick="openMandateModal('pledge')"> SERVICE PLEDGE</div>
    </div>
  </div>
</div>

<!-- MANDATE MODAL -->
<div class="mandate-overlay" id="mandateOverlay" onclick="closeMandateModal(event)">
  <div class="mandate-modal">
    <div class="mandate-modal-header">
      <h2 id="mandateModalTitle">Mandate</h2>
      <button class="modal-close" onclick="closeMandateModal()" aria-label="Close">✕</button>
    </div>
    <div class="mandate-modal-body" id="mandateModalBody"></div>
  </div>
</div>

<!-- MAIN GRID -->
<main>

  <!-- LEFT: PENSION SERVICES -->
  <div class="panel">
    <div class="panel-header"><h2>💰 PENSION SERVICES</h2></div>
    <div class="table-scroll">
      <table class="service-table">
        <thead>
          <tr><th>SERVICE</th><th>REQUIREMENTS</th><th>PROCESSING TIME</th></tr>
        </thead>
        <tbody>
          <tr onclick="openModal('lumpsum')"><td>36 Months Lump Sum Claims</td><td>Processing of retirement lump sum benefits</td><td><span class="time-badge">3–5 Months</span></td></tr>
          <tr onclick="openModal('direct')"><td>Direct Pension</td><td>Monthly pension payment processing</td><td><span class="time-badge">Same Day</span></td></tr>
          <tr onclick="openModal('posthumous')"><td>Posthumous Pension</td><td>Pension account, deceased pensioner's documents</td><td><span class="time-badge">5–10 Days</span></td></tr>
          <tr onclick="openModal('refund')"><td>Refund of Pension</td><td>Processing of benefits for deceased personnel</td><td><span class="time-badge">3 Months 3 Days</span></td></tr>
          <tr onclick="openModal('separation')"><td>Separation Gratuity</td><td>Processing of benefits for separated personnel</td><td><span class="time-badge">2 Months</span></td></tr>
          <tr onclick="openModal('commutation')"><td>Commutation of Leave Balance for TAS Personnel</td><td>Endorsement Letter, Ombudsman Clearance, Leave Records, LBP Account, etc.</td><td><span class="time-badge">4 Hrs 49 Mins</span></td></tr>
          <tr onclick="openModal('personnel-data')"><td>Updating and Maintenance of Personnel Data</td><td>Personnel Update Form, Valid IDs, PSA Records, Service Record</td><td><span class="time-badge">1–3 Days</span></td></tr>
          <tr onclick="openModal('morale-welfare')"><td>Morale and Welfare Services</td><td>Welfare assistance, morale programs, financial aid, death benefits, educational assistance</td><td><span class="time-badge">5–15 Days</span></td></tr>
        </tbody>
      </table>
    </div>
    <div class="steps-box">
      <h3>📋 CLIENT STEPS</h3>
      <ul class="steps-list">
        <li><span class="step-num">1</span>Submit complete documentary requirements.</li>
        <li><span class="step-num">2</span>Documents are validated by PGMC personnel.</li>
        <li><span class="step-num">3</span>Encoding in Pension Management Information System (PenMIS).</li>
        <li><span class="step-num">4</span>Approval by authorized PGMC officials.</li>
        <li><span class="step-num">5</span>Inclusion in pension payroll.</li>
      </ul>
    </div>
    <div class="contact-box">
      <h4>📞 FOR INQUIRIES, FEEDBACK, OR COMPLAINTS</h4>
      <p>Pension and Gratuity Management Center, AFP<br>Camp General Emilio Aguinaldo, Quezon City</p>
      <div class="phone">📞 0966-311-5003</div>
    </div>
  </div>

  <!-- RIGHT: OTHER FRONTLINE SERVICES -->
  <div class="panel">
    <div class="panel-header"><h2>⭐ OTHER FRONTLINE SERVICES</h2></div>
    <div class="table-scroll no-scrollbar">
      <table class="service-table">
        <thead>
          <tr><th>SERVICE / TRANSACTION</th><th>REQUIREMENTS</th><th>TIME</th></tr>
        </thead>
        <tbody>
          <tr onclick="openModal('certification')"><td>Issuance of Certification as Pensioner</td><td>AFP ID / Unified ID, Request Letter</td><td><span class="time-badge">17 Mins</span></td></tr>
          <tr onclick="openModal('resumption')"><td>Resumption of Pension</td><td>Pension Account, Unified ID, 2x2 Photo</td><td><span class="time-badge">2 Hrs 55 Mins</span></td></tr>
          <tr onclick="openModal('resumption-late')"><td>Resumption of Pension (Late Filing >3 yrs)</td><td>Affidavit of Delay, PHS</td><td><span class="time-badge">2 Months 10 Days</span></td></tr>
          <tr onclick="openModal('transfer-uncontested')"><td>Transfer of Pension (Uncontested)</td><td>Death Certificate, Marriage Certificate</td><td><span class="time-badge">3 Months 3 Days</span></td></tr>
          <tr onclick="openModal('transfer-contested')"><td>Transfer of Pension (Contested)</td><td>Same Requirements + Legal Opinion</td><td><span class="time-badge">3 Months</span></td></tr>
          <tr onclick="openModal('transfer-late')"><td>Transfer of Pension (Late Filing >3 yrs)</td><td>Affidavit of Late Filing + PHS</td><td><span class="time-badge">2 Months 13 Days</span></td></tr>
          <tr onclick="openModal('ownright')"><td>Own Right / Incorporation</td><td>Pension Update Form, PSA Records</td><td><span class="time-badge">3 Hrs 15 Mins</span></td></tr>
          <tr onclick="openModal('restoration')"><td>Restoration of Pension</td><td>Pension Update Form, Valid IDs</td><td><span class="time-badge">Up to 3 Months</span></td></tr>
          <tr onclick="openModal('underpayment')"><td>Underpayment / Overpayment Claims</td><td>AFP ID, Retirement Order</td><td><span class="time-badge">1 Hr 15 Mins</span></td></tr>
          <tr onclick="openModal('living-status')"><td>Updating of Pensioner's Living Status</td><td>AFP ID / Unified ID, Proof of Life</td><td><span class="time-badge">10–15 Mins</span></td></tr>
          <tr onclick="openModal('complaints')"><td>Handling Complaints / Inquiries</td><td>Letter of Concern, Related AFP pension documents</td><td><span class="time-badge">15 Mins – 3 Days</span></td></tr>
          <tr onclick="openModal('unified-id')"><td>Validation for Application of Unified ID</td><td>Accomplished Application Form, Retirement Order / PSA docs</td><td><span class="time-badge">11–13 Mins</span></td></tr>
          <tr onclick="openModal('rlu-receiving')"><td>Receiving and Screening of Documents for Various Claims</td><td>All claim documents as required per service type</td><td><span class="time-badge">2 Hrs 43 Mins</span></td></tr>
        </tbody>
      </table>
    </div>
  </div>

</main>

<footer>
  <span>CITIZEN'S CHARTER 2026 – 7th Edition</span> &nbsp;|&nbsp; Pension and Gratuity Management Center, AFP &nbsp;|&nbsp; Camp General Emilio Aguinaldo, Quezon City
</footer>

<!-- FULLSCREEN MODAL -->
<div class="modal-overlay" id="modalOverlay">
  <div class="modal" id="modalBox">
    <div class="modal-header">
      <div class="modal-header-left">
        <div class="modal-header-badge" id="modalBadge">SERVICE</div>
        <div>
          <h2 id="modalTitle">Service Title</h2>
          <div class="modal-subtitle" id="modalSubtitle"></div>
        </div>
      </div>
      <button class="modal-close" onclick="closeModal()" aria-label="Close">✕</button>
    </div>
    <div class="modal-body">
      <div class="modal-meta-bar" id="modalMeta"></div>
      <div class="modal-cols">
        <div class="modal-col" id="modalLeft"></div>
        <div class="modal-col" id="modalRight"></div>
      </div>
    </div>
  </div>
</div>

<script src="<?php echo e(asset('js/app.js')); ?>"></script>
</body>
</html>
<?php /**PATH C:\Users\lycaa\OneDrive\Desktop\Chart-2026\resources\views/charter/index.blade.php ENDPATH**/ ?>