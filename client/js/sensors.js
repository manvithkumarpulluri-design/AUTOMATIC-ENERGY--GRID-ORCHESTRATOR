// Sensor monitoring functionality
document.addEventListener('DOMContentLoaded', function() {
    console.log('Sensors page loaded');

    // Initialize sensor monitoring
    initializeSensorMonitoring();

    // Load sensor data
    loadSensorData();

    // Start real-time updates
    startSensorUpdates();
});

function initializeSensorMonitoring() {
    // Add event listeners to alert action buttons
    const alertButtons = document.querySelectorAll('.alert-action');
    alertButtons.forEach(button => {
        button.addEventListener('click', function() {
            const alertItem = this.closest('.alert-item');
            const alertTitle = alertItem.querySelector('h4').textContent;

            console.log(`Acknowledging alert: ${alertTitle}`);
            acknowledgeAlert(alertItem);
        });
    });
}

function acknowledgeAlert(alertItem) {
    // Animate the alert removal
    alertItem.style.opacity = '0';
    alertItem.style.transform = 'translateX(-20px)';

    setTimeout(() => {
        alertItem.remove();
        updateAlertCount();
    }, 300);
}

function updateAlertCount() {
    const alertCount = document.querySelectorAll('.alert-item').length;
    const alertStat = document.querySelector('.stat-card h3');

    // Find the alerts stat card
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        if (card.querySelector('h3').textContent === 'Alerts') {
            card.querySelector('.stat-number').textContent = alertCount;
        }
    });
}

function loadSensorData() {
    // Simulate loading sensor data from API
    console.log('Loading sensor data...');

    // Mock data update - in real app, this would come from API
    setTimeout(() => {
        console.log('Sensor data loaded');
        updateSensorStats();
        updateSensorReadings();
    }, 1000);
}

function updateSensorStats() {
    // Update sensor statistics
    const stats = {
        total: 48,
        active: 45,
        offline: 3,
        alerts: 2
    };

    // Update stat cards
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const valueEl = card.querySelector('.stat-number');

        switch(title) {
            case 'total sensors':
                valueEl.textContent = stats.total;
                break;
            case 'active':
                valueEl.textContent = stats.active;
                break;
            case 'offline':
                valueEl.textContent = stats.offline;
                break;
            case 'alerts':
                valueEl.textContent = stats.alerts;
                break;
        }
    });
}

function updateSensorReadings() {
    // Simulate updating sensor readings
    const sensorCards = document.querySelectorAll('.sensor-card');

    sensorCards.forEach(card => {
        const readingValue = card.querySelector('.reading-value');
        const lastUpdated = card.querySelector('.sensor-details span');

        // Simulate slight variations in readings
        if (readingValue.textContent.includes('°C')) {
            const currentTemp = parseFloat(readingValue.textContent);
            const newTemp = (currentTemp + (Math.random() - 0.5) * 2).toFixed(1);
            readingValue.textContent = `${newTemp}°C`;
        } else if (readingValue.textContent.includes('%')) {
            const currentHumidity = parseFloat(readingValue.textContent);
            const newHumidity = Math.max(30, Math.min(90, currentHumidity + (Math.random() - 0.5) * 10)).toFixed(0);
            readingValue.textContent = `${newHumidity}%`;
        }

        // Update last updated time
        lastUpdated.textContent = 'Last updated: Just now';
    });
}

function startSensorUpdates() {
    // Update sensor readings every 30 seconds
    setInterval(() => {
        updateSensorReadings();
        console.log('Sensor readings updated');
    }, 30000);
}