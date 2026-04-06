// Room management functionality
document.addEventListener('DOMContentLoaded', function() {
    console.log('Rooms page loaded');

    // Initialize room controls
    initializeRoomControls();

    // Load room data
    loadRoomData();
});

function initializeRoomControls() {
    // Add event listeners to all switches
    const switches = document.querySelectorAll('.switch input');
    switches.forEach(switchEl => {
        switchEl.addEventListener('change', function() {
            const roomCard = this.closest('.room-card');
            const roomName = roomCard.querySelector('h3').textContent;
            const controlType = this.nextElementSibling.textContent.toLowerCase();
            const isOn = this.checked;

            console.log(`${roomName} ${controlType} turned ${isOn ? 'on' : 'off'}`);

            // Update room status if needed
            updateRoomStatus(roomCard, isOn);
        });
    });

    // Add event listeners to configure buttons
    const configButtons = document.querySelectorAll('.btn-action');
    configButtons.forEach(button => {
        button.addEventListener('click', function() {
            const roomCard = this.closest('.room-card');
            const roomName = roomCard.querySelector('h3').textContent;

            console.log(`Configuring ${roomName}`);
            // TODO: Open configuration modal or navigate to config page
        });
    });
}

function updateRoomStatus(roomCard, isOn) {
    // Simple logic: if any control is on, room might be considered "active"
    // This is a placeholder - real logic would depend on occupancy sensors
    const statusEl = roomCard.querySelector('.room-status');
    if (isOn) {
        statusEl.className = 'room-status status-occupied';
        statusEl.textContent = 'Active';
    } else {
        statusEl.className = 'room-status status-vacant';
        statusEl.textContent = 'Inactive';
    }
}

function loadRoomData() {
    // Simulate loading room data from API
    // In a real application, this would fetch from the backend
    console.log('Loading room data...');

    // Mock data update - in real app, this would come from API
    setTimeout(() => {
        console.log('Room data loaded');
        // Update stats if needed
        updateRoomStats();
    }, 1000);
}

function updateRoomStats() {
    // Update room statistics
    const stats = {
        total: 12,
        occupied: 6,
        vacant: 6,
        efficiency: 85
    };

    // Update stat cards
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const valueEl = card.querySelector('.stat-number');

        switch(title) {
            case 'total rooms':
                valueEl.textContent = stats.total;
                break;
            case 'occupied':
                valueEl.textContent = stats.occupied;
                break;
            case 'vacant':
                valueEl.textContent = stats.vacant;
                break;
            case 'energy efficient':
                valueEl.textContent = `${stats.efficiency}%`;
                break;
        }
    });
}