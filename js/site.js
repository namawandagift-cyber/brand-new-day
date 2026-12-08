// META SCHOOL interactions — Bootstrap 5 bundle is loaded on each page.
document.addEventListener('DOMContentLoaded', () => {
  const current = location.pathname.split('/').pop() || 'school.html';
  document.querySelectorAll('.navbar .nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === current) link.classList.add('active');
  });
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
  document.querySelectorAll('form[data-demo-form]').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const message = form.dataset.success || 'Thank you. Your information has been captured in this demonstration.';
      const notice = form.querySelector('[data-form-notice]');
      if (notice) { notice.textContent = message; notice.classList.remove('d-none'); }
      else window.alert(message);
      form.reset();
    });
  });
  const feesForm = document.getElementById('feesForm');
  if (feesForm) feesForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!feesForm.reportValidity()) return;
    const name = document.getElementById('studentName').value.trim();
    const level = document.getElementById('studentClass').value;
    const paid = Number(document.getElementById('amountPaid').value);
    const required = level === 'O-Level' ? 500000 : 1000000;
    const balance = required - paid;
    const status = balance > 0 ? 'Balance Due' : balance === 0 ? 'Fully Paid' : 'Overpaid';
    const fmt = n => 'UGX ' + Math.abs(n).toLocaleString('en-UG');
    const row = document.createElement('tr');
    [name, level, fmt(required), fmt(paid), fmt(balance), status].forEach(value => {
      const cell = document.createElement('td'); cell.textContent = value; row.appendChild(cell);
    });
    const statusCell = row.lastElementChild;
    statusCell.className = balance > 0 ? 'text-danger fw-bold' : balance === 0 ? 'text-success fw-bold' : 'text-primary fw-bold';
    const table = document.getElementById('feesTable');
    const empty = table.querySelector('[data-empty-row]'); if (empty) empty.remove();
    table.appendChild(row); feesForm.reset();
  });
});
