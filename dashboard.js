// Sidebar navigation interactivity
const sidebarLinks = document.querySelectorAll('.sidebar-nav li');
sidebarLinks.forEach(link => {
    link.addEventListener('click', function() {
        sidebarLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// Example: Set user name dynamically (simulate after validation)
function setUserName(name) {
    const userNameSpan = document.getElementById('user-name');
    if (userNameSpan) {
        userNameSpan.textContent = name;
    }
}

// Simulate setting user name after validation
// setUserName('Susan Brown'); // Uncomment and set dynamically after validation 

// Request type selection for modal
if (document.querySelector('.modal-request-types')) {
  document.querySelectorAll('.modal-request-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const isSelected = this.classList.contains('selected');
      document.querySelectorAll('.modal-request-btn').forEach(b => b.classList.remove('selected'));
      if (!isSelected) {
        this.classList.add('selected');
      }
    });
  });
} 

function exportTransactions(type) {
  // Extract transaction data from the DOM
  const rows = Array.from(document.querySelectorAll('.transaction-card'));
  const data = rows.map(row => {
    const title = row.querySelector('.transaction-title')?.innerText || '';
    const meta = row.querySelector('.transaction-meta')?.innerText || '';
    const amount = row.querySelector('.transaction-amount')?.innerText || '';
    const status = row.querySelector('.transaction-status')?.innerText || '';
    return { title, meta, amount, status };
  });

  if (type === 'csv') {
    // Convert to CSV
    const csvRows = [
      ['Title', 'Meta', 'Amount', 'Status'],
      ...data.map(d => [d.title, d.meta, d.amount, d.status])
    ];
    const csvContent = csvRows.map(e => e.map(v => '"' + v.replace(/"/g, '""') + '"').join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transactions.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } else if (type === 'pdf') {
    // Simple PDF export using window.print (for real PDF, use jsPDF or similar)
    const printWindow = window.open('', '', 'width=800,height=600');
    printWindow.document.write('<html><head><title>Transaction History</title></head><body>');
    printWindow.document.write('<h2>Transaction History</h2>');
    printWindow.document.write('<table border="1" cellpadding="8" cellspacing="0"><tr><th>Title</th><th>Meta</th><th>Amount</th><th>Status</th></tr>');
    data.forEach(d => {
      printWindow.document.write(`<tr><td>${d.title}</td><td>${d.meta}</td><td>${d.amount}</td><td>${d.status}</td></tr>`);
    });
    printWindow.document.write('</table></body></html>');
    printWindow.document.close();
    printWindow.print();
  }
} 

// Filter request history by status
const filterDropdown = document.getElementById('requestFilter');
if (filterDropdown) {
  filterDropdown.addEventListener('change', function() {
    const value = this.value;
    document.querySelectorAll('.activity-item').forEach(item => {
      if (value === 'all') {
        item.style.display = '';
      } else if (item.classList.contains(value)) {
        item.style.display = '';
      } else {
        item.style.display = 'none';
      }
    });
  });
} 