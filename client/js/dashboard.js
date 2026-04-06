// Dashboard JavaScript
console.log('Dashboard script loaded successfully');

document.addEventListener('DOMContentLoaded', function() {
    console.log('Dashboard DOM loaded successfully');
    // Initialize dashboard
    initDashboard();
    initCharts();
    initTable();
    initControls();
    console.log('Dashboard initialization complete');
});

// Initialize dashboard
function initDashboard() {
    console.log('Initializing dashboard');
    // Menu toggle for mobile
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.querySelector('.sidebar');

    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', function() {
            sidebar.classList.toggle('show');
        });
    } else {
        console.warn('Menu toggle or sidebar not found');
    }

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(event) {
        if (sidebar && !sidebar.contains(event.target) && menuToggle && !menuToggle.contains(event.target)) {
            sidebar.classList.remove('show');
        }
    });

    // Simulate real-time updates
    setInterval(updateMetrics, 5000);
}

// Initialize charts
function initCharts() {
    console.log('Charts initialized with HTML/CSS');
    // Charts are now static HTML/CSS - no JavaScript needed
}

// Draw daily energy usage chart
function drawDailyUsageChart() {
    console.log('Chart drawing skipped - using HTML/CSS charts');
}

// Draw weekly savings chart
function drawWeeklySavingsChart() {
    console.log('Chart drawing skipped - using HTML/CSS charts');
}

// Generic bar chart function - REMOVED: Using HTML/CSS charts instead
// Generic line chart function - REMOVED: Using HTML/CSS charts instead

// Initialize table with mock data
function initTable() {
    const tbody = document.querySelector('#room-table tbody');
    if (!tbody) {
        console.error('Room table tbody not found');
        return;
    }

    const mockData = [
        { name: 'Conference Room A', occupancy: 'Occupied', hvac: 'Active', lastActive: '2 min ago' },
        { name: 'Office 101', occupancy: 'Vacant', hvac: 'Idle', lastActive: '15 min ago' },
        { name: 'Meeting Room B', occupancy: 'Occupied', hvac: 'Active', lastActive: '1 min ago' },
        { name: 'Office 102', occupancy: 'Vacant', hvac: 'Off', lastActive: '2 hours ago' },
        { name: 'Lab 1', occupancy: 'Occupied', hvac: 'Active', lastActive: '5 min ago' },
        { name: 'Storage Room', occupancy: 'Vacant', hvac: 'Off', lastActive: '1 day ago' },
        { name: 'Break Room', occupancy: 'Occupied', hvac: 'Active', lastActive: '3 min ago' },
        { name: 'Office 103', occupancy: 'Vacant', hvac: 'Idle', lastActive: '30 min ago' }
    ];

    mockData.forEach(room => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${room.name}</td>
            <td><span class="status-${room.occupancy.toLowerCase()}">${room.occupancy}</span></td>
            <td><span class="status-${room.hvac.toLowerCase()}">${room.hvac}</span></td>
            <td>${room.lastActive}</td>
            <td><button class="btn-action">Override</button></td>
        `;
        tbody.appendChild(row);
    });

    // Add event listeners to action buttons
    document.querySelectorAll('.btn-action').forEach(btn => {
        btn.addEventListener('click', function() {
            alert('Override action triggered for ' + this.parentElement.parentElement.cells[0].textContent);
        });
    });
}

// Initialize controls
function initControls() {
    const emergencyBtn = document.getElementById('emergency-btn');
    emergencyBtn.addEventListener('click', function() {
        if (confirm('Are you sure you want to activate ALL ON emergency mode?')) {
            alert('Emergency mode activated! All systems are now ON.');
            this.textContent = 'EMERGENCY ACTIVE';
            this.style.background = 'linear-gradient(135deg, #ffaa00, #ff8800)';
            setTimeout(() => {
                this.textContent = 'ALL ON';
                this.style.background = 'linear-gradient(135deg, #ff4444, #cc0000)';
            }, 5000);
        }
    });

    // Toggle switches
    document.querySelectorAll('.switch input').forEach(toggle => {
        toggle.addEventListener('change', function() {
            const label = this.parentElement.parentElement.querySelector('label').textContent;
            console.log(`${label}: ${this.checked ? 'ON' : 'OFF'}`);
        });
    });
}

// Update metrics periodically
function updateMetrics() {
    // Simulate updating energy saved
    const energyCard = document.querySelector('.card .metric');
    if (energyCard) {
        const current = parseInt(energyCard.textContent.replace(',', ''));
        const newValue = current + Math.floor(Math.random() * 10) - 5;
        energyCard.textContent = newValue.toLocaleString() + ' kWh';
    }

    // Update active rooms
    const activeRoomsCard = document.querySelectorAll('.card .metric')[1];
    if (activeRoomsCard) {
        const current = parseInt(activeRoomsCard.textContent);
        const newValue = Math.max(0, Math.min(12, current + Math.floor(Math.random() * 3) - 1));
        activeRoomsCard.textContent = newValue;
    }

    // Update idle rooms
    const idleRoomsCard = document.querySelectorAll('.card .metric')[2];
    if (idleRoomsCard) {
        idleRoomsCard.textContent = 12 - parseInt(document.querySelectorAll('.card .metric')[1].textContent);
    }
}

// Utility function to get status class
function getStatusClass(status) {
    switch (status.toLowerCase()) {
        case 'active':
        case 'occupied':
            return 'status-active';
        case 'idle':
        case 'vacant':
            return 'status-idle';
        case 'off':
            return 'status-off';
        default:
            return '';
    }
}