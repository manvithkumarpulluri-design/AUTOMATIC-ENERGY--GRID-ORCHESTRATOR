// Settings page functionality
document.addEventListener('DOMContentLoaded', function() {
    console.log('Settings page loaded');

    // Initialize settings
    initializeSettings();

    // Load current settings
    loadSettings();
});

function initializeSettings() {
    // Set up tab navigation
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.dataset.tab;

            // Remove active class from all tabs
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));

            // Add active class to clicked tab
            this.classList.add('active');
            document.getElementById(tabName).classList.add('active');

            console.log(`Switched to ${tabName} tab`);
        });
    });

    // Set up save/reset buttons
    const saveButton = document.querySelector('.btn-save');
    const resetButton = document.querySelector('.btn-reset');

    if (saveButton) {
        saveButton.addEventListener('click', saveSettings);
    }

    if (resetButton) {
        resetButton.addEventListener('click', resetSettings);
    }

    // Set up sensor configuration buttons
    const configureButtons = document.querySelectorAll('.btn-configure');
    configureButtons.forEach(button => {
        button.addEventListener('click', function() {
            const sensorCard = this.closest('.sensor-type-card');
            const sensorType = sensorCard.querySelector('h4').textContent;

            console.log(`Configuring ${sensorType} sensor`);
            openSensorConfiguration(sensorType);
        });
    });
}

function loadSettings() {
    // Simulate loading settings from API
    console.log('Loading settings...');

    setTimeout(() => {
        console.log('Settings loaded');
        // In a real application, this would populate form fields with current values
    }, 500);
}

function saveSettings() {
    // Collect all form data
    const settings = {
        general: {
            systemName: document.getElementById('system-name').value,
            timezone: document.getElementById('timezone').value,
            language: document.getElementById('language').value,
            darkTheme: document.querySelector('#general input[type="checkbox"]:nth-of-type(1)').checked,
            animations: document.querySelector('#general input[type="checkbox"]:nth-of-type(2)').checked,
            compactView: document.querySelector('#general input[type="checkbox"]:nth-of-type(3)').checked
        },
        sensors: {
            updateInterval: document.getElementById('sensor-interval').value,
            alertThreshold: document.getElementById('alert-threshold').value
        },
        energy: {
            peakHours: document.getElementById('peak-hours').value,
            energyBudget: document.getElementById('energy-budget').value,
            autoOptimize: document.querySelector('#energy input[type="checkbox"]:nth-of-type(1)').checked,
            smartLighting: document.querySelector('#energy input[type="checkbox"]:nth-of-type(2)').checked,
            loadBalancing: document.querySelector('#energy input[type="checkbox"]:nth-of-type(3)').checked
        },
        notifications: {
            email: document.getElementById('email-address').value,
            systemAlerts: document.querySelector('#notifications input[type="checkbox"]:nth-of-type(1)').checked,
            sensorFailures: document.querySelector('#notifications input[type="checkbox"]:nth-of-type(2)').checked,
            dailyReports: document.querySelector('#notifications input[type="checkbox"]:nth-of-type(3)').checked,
            criticalAlerts: document.querySelector('#notifications input[type="checkbox"]:nth-of-type(4)').checked,
            maintenanceReminders: document.querySelector('#notifications input[type="checkbox"]:nth-of-type(5)').checked
        },
        security: {
            sessionTimeout: document.getElementById('session-timeout').value,
            twoFactor: document.querySelector('#security input[type="checkbox"]:nth-of-type(1)').checked,
            passwordComplexity: document.querySelector('#security input[type="checkbox"]:nth-of-type(2)').checked,
            maxLoginAttempts: document.getElementById('max-login-attempts').value,
            ipWhitelisting: document.querySelector('#security input[type="checkbox"]:nth-of-type(3)').checked
        }
    };

    console.log('Saving settings:', settings);

    // Simulate API call
    showNotification('Settings saved successfully!', 'success');

    // In a real application, this would send the settings to the backend
}

function resetSettings() {
    if (confirm('Are you sure you want to reset all settings to defaults? This action cannot be undone.')) {
        console.log('Resetting settings to defaults');

        // Reset form fields to default values
        document.getElementById('system-name').value = 'Energy Grid Orchestrator';
        document.getElementById('timezone').value = 'EST';
        document.getElementById('language').value = 'en';
        document.getElementById('sensor-interval').value = '30';
        document.getElementById('alert-threshold').value = '10';
        document.getElementById('peak-hours').value = '08:00-18:00';
        document.getElementById('energy-budget').value = '5000';
        document.getElementById('email-address').value = 'admin@energygrid.com';
        document.getElementById('session-timeout').value = '60';
        document.getElementById('max-login-attempts').value = '5';

        // Reset checkboxes
        const checkboxes = document.querySelectorAll('input[type="checkbox"]');
        checkboxes.forEach(checkbox => {
            // Set specific defaults based on the checkbox
            const label = checkbox.closest('.checkbox-label') || checkbox.closest('.setting-item');
            if (label && label.textContent.includes('Dark Theme')) checkbox.checked = true;
            else if (label && label.textContent.includes('Show Animations')) checkbox.checked = true;
            else if (label && label.textContent.includes('Auto-optimize HVAC')) checkbox.checked = true;
            else if (label && label.textContent.includes('Smart lighting')) checkbox.checked = true;
            else if (label && label.textContent.includes('System alerts')) checkbox.checked = true;
            else if (label && label.textContent.includes('Sensor failures')) checkbox.checked = true;
            else if (label && label.textContent.includes('Two-factor')) checkbox.checked = true;
            else if (label && label.textContent.includes('Password complexity')) checkbox.checked = true;
            else if (label && label.textContent.includes('Critical alerts')) checkbox.checked = true;
            else if (label && label.textContent.includes('IP whitelisting')) checkbox.checked = true;
            else checkbox.checked = false;
        });

        showNotification('Settings reset to defaults!', 'info');
    }
}

function openSensorConfiguration(sensorType) {
    // Simulate opening sensor configuration modal
    console.log(`Opening configuration for ${sensorType}`);

    // In a real application, this would open a modal or navigate to a configuration page
    showNotification(`${sensorType} configuration opened`, 'info');
}

function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Add to page
    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateY(0)';
    }, 100);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}