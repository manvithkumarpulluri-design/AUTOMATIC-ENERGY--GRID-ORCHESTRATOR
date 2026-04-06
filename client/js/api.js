// API.js - API communication layer
class API {
    constructor(baseURL = '/api') {
        this.baseURL = baseURL;
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        };

        // Add auth token if available
        const token = localStorage.getItem('authToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        try {
            const response = await fetch(url, config);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('API request failed:', error);
            throw error;
        }
    }

    // Authentication
    async login(credentials) {
        return this.request('/auth/login', {
            method: 'POST',
            body: JSON.stringify(credentials)
        });
    }

    async logout() {
        return this.request('/auth/logout', {
            method: 'POST'
        });
    }

    // Rooms
    async getRooms() {
        return this.request('/rooms');
    }

    async getRoom(id) {
        return this.request(`/rooms/${id}`);
    }

    async updateRoom(id, data) {
        return this.request(`/rooms/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }

    // Sensors
    async getSensors() {
        return this.request('/sensors');
    }

    async getSensor(id) {
        return this.request(`/sensors/${id}`);
    }

    async updateSensor(id, data) {
        return this.request(`/sensors/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }

    // Energy data
    async getEnergyLogs(params = {}) {
        const queryString = new URLSearchParams(params).toString();
        return this.request(`/energy/logs?${queryString}`);
    }

    async getEnergyStats() {
        return this.request('/energy/stats');
    }

    // Dashboard data
    async getDashboardData() {
        return this.request('/dashboard');
    }

    // Mock data for demo (since no real backend)
    getMockDashboardData() {
        return {
            totalEnergySaved: 1234,
            activeRooms: 8,
            idleRooms: 4,
            rooms: [
                { id: 1, name: 'Conference Room A', occupancy: 'Occupied', hvac: 'Active', lastActive: '2 min ago' },
                { id: 2, name: 'Office 101', occupancy: 'Vacant', hvac: 'Idle', lastActive: '15 min ago' },
                { id: 3, name: 'Meeting Room B', occupancy: 'Occupied', hvac: 'Active', lastActive: '1 min ago' },
                { id: 4, name: 'Office 102', occupancy: 'Vacant', hvac: 'Off', lastActive: '2 hours ago' },
                { id: 5, name: 'Lab 1', occupancy: 'Occupied', hvac: 'Active', lastActive: '5 min ago' },
                { id: 6, name: 'Storage Room', occupancy: 'Vacant', hvac: 'Off', lastActive: '1 day ago' },
                { id: 7, name: 'Break Room', occupancy: 'Occupied', hvac: 'Active', lastActive: '3 min ago' },
                { id: 8, name: 'Office 103', occupancy: 'Vacant', hvac: 'Idle', lastActive: '30 min ago' }
            ],
            dailyUsage: [45, 52, 38, 61, 55, 48, 42],
            weeklySavings: [120, 135, 98, 145, 132, 118, 125]
        };
    }

    getMockEnergyLogs() {
        return [
            { id: 1, roomId: 1, energyUsed: 25.5, timestamp: new Date().toISOString() },
            { id: 2, roomId: 2, energyUsed: 0, timestamp: new Date(Date.now() - 900000).toISOString() },
            { id: 3, roomId: 3, energyUsed: 18.2, timestamp: new Date(Date.now() - 60000).toISOString() }
        ];
    }
}

// Initialize API instance
window.api = new API();