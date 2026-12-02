const toast = document.querySelector('#toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 2800);
}

document.querySelector('#export-button').addEventListener('click', () => {
  const rows = [
    ['Merchant', 'Date', 'Channel', 'Status', 'Amount'],
    ['Blue Bottle Coffee', 'Oct 21, 2024 10:42 AM', 'In-store', 'Approved', '$18.50'],
    ['Market Street Grocery', 'Oct 21, 2024 9:18 AM', 'Online', 'Approved', '$126.84'],
    ['City Transit', 'Oct 21, 2024 8:06 AM', 'In-app', 'Pending', '$5.75'],
    ['Nova Electronics', 'Oct 20, 2024 6:31 PM', 'Online', 'Approved', '$249.00'],
  ];
  const csv = rows.map(row => row.map(value => `"${value.replaceAll('"', '""')}"`).join(',')).join('\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'mastercard-pulse-demo-transactions.csv';
  link.click();
  URL.revokeObjectURL(url);
  showToast('Sample report exported as CSV.');
});

document.querySelector('#date-range').addEventListener('click', () => showToast('Showing the last 30 days of sample data.'));
document.querySelector('#chart-period').addEventListener('click', () => showToast('Daily view is selected.'));
document.querySelector('.workspace-switcher').addEventListener('click', () => showToast('You’re viewing the Northstar Retail demo workspace.'));
document.querySelectorAll('.nav-item').forEach(item => item.addEventListener('click', event => {
  document.querySelectorAll('.nav-item').forEach(link => link.classList.remove('active'));
  event.currentTarget.classList.add('active');
}));
document.querySelectorAll('.more-button').forEach(button => button.addEventListener('click', () => showToast('More options are not available in this demo.')));
