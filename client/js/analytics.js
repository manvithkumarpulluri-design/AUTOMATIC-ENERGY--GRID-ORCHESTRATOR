// Analytics dashboard functionality
document.addEventListener('DOMContentLoaded', function() {
    console.log('Analytics page loaded');

    // Initialize analytics
    initializeAnalytics();

    // Load analytics data
    loadAnalyticsData();

    // Set up time range controls
    setupTimeRangeControls();
});

function initializeAnalytics() {
    // Add event listeners to download buttons
    const downloadButtons = document.querySelectorAll('.btn-download');
    downloadButtons.forEach(button => {
        button.addEventListener('click', function() {
            const reportItem = this.closest('.report-item');
            const reportTitle = reportItem.querySelector('h4').textContent;

            console.log(`Downloading report: ${reportTitle}`);
            downloadReport(reportTitle);
        });
    });
}

function setupTimeRangeControls() {
    const timeButtons = document.querySelectorAll('.time-btn');

    timeButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            timeButtons.forEach(btn => btn.classList.remove('active'));

            // Add active class to clicked button
            this.classList.add('active');

            const timeRange = this.dataset.range;
            console.log(`Time range changed to: ${timeRange}`);

            // Update charts based on time range
            updateChartsForTimeRange(timeRange);
        });
    });
}

function updateChartsForTimeRange(timeRange) {
    // Simulate updating charts based on time range
    console.log(`Updating charts for time range: ${timeRange}`);

    // In a real application, this would fetch new data and update the charts
    // For now, we'll just animate the bars slightly
    const chartBars = document.querySelectorAll('.chart-bar');

    chartBars.forEach((bar, index) => {
        const baseHeight = 40 + (index * 5) % 50; // Base height between 40-90%
        const variation = (Math.random() - 0.5) * 20; // Random variation
        const newHeight = Math.max(20, Math.min(100, baseHeight + variation));

        bar.style.height = `${newHeight}%`;
    });
}

function loadAnalyticsData() {
    // Simulate loading analytics data
    console.log('Loading analytics data...');

    setTimeout(() => {
        console.log('Analytics data loaded');
        updateAnalyticsMetrics();
        initializeCharts();
    }, 1000);
}

function updateAnalyticsMetrics() {
    // Update analytics metrics
    const metrics = {
        avgConsumption: '2,450 kWh',
        peakDemand: '4.8 kW',
        efficiency: '87%',
        costSavings: '$1,240'
    };

    // Update metric cards
    const metricCards = document.querySelectorAll('.metric-card');
    metricCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const valueEl = card.querySelector('.metric-value');

        switch(title) {
            case 'average daily consumption':
                valueEl.textContent = metrics.avgConsumption;
                break;
            case 'peak demand':
                valueEl.textContent = metrics.peakDemand;
                break;
            case 'energy efficiency':
                valueEl.textContent = metrics.efficiency;
                break;
            case 'cost savings':
                valueEl.textContent = metrics.costSavings;
                break;
        }
    });
}

function initializeCharts() {
    // Initialize chart animations
    animateChartBars();

    // Set up chart refresh interval
    setInterval(() => {
        updateChartData();
    }, 60000); // Update every minute
}

function animateChartBars() {
    const chartBars = document.querySelectorAll('.chart-bar');

    chartBars.forEach((bar, index) => {
        // Stagger the animation
        setTimeout(() => {
            bar.style.transition = 'height 0.5s ease';
            bar.style.height = bar.style.height || '40%';
        }, index * 100);
    });
}

function updateChartData() {
    // Simulate real-time chart updates
    console.log('Updating chart data');

    const chartBars = document.querySelectorAll('.chart-bar');
    chartBars.forEach(bar => {
        const currentHeight = parseFloat(bar.style.height);
        const change = (Math.random() - 0.5) * 10; // Small random change
        const newHeight = Math.max(20, Math.min(100, currentHeight + change));

        bar.style.height = `${newHeight}%`;
    });
}

function downloadReport(reportTitle) {
    // Simulate report download
    console.log(`Downloading: ${reportTitle}`);

    // In a real application, this would trigger a file download
    // For now, just show a notification
    showNotification(`Downloading ${reportTitle}...`, 'info');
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