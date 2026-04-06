# Automated Energy Grid Orchestrator

A modern, responsive web dashboard for intelligent energy management in buildings. This application provides real-time monitoring and control of energy consumption across multiple rooms and sensors.

## Features

- **Real-time Dashboard**: Monitor energy usage, room occupancy, and system status
- **Room Management**: Track and control HVAC systems per room
- **Sensor Integration**: View sensor data and alerts
- **Analytics**: Daily and weekly energy usage charts
- **Manual Overrides**: Emergency controls and system toggles
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Glassmorphism design with neon accents

## Project Structure

```
energy-grid-orchestrator/
├── client/                      # Frontend (HTML, CSS, JS)
│   ├── index.html              # Landing page
│   ├── dashboard.html          # Main dashboard
│   ├── login.html              # Authentication page
│   ├── css/
│   │   └── styles.css          # Main stylesheet
│   ├── js/
│   │   ├── app.js              # General app logic
│   │   ├── dashboard.js        # Dashboard functionality
│   │   └── api.js              # API communication
│   └── assets/
│       └── images/             # Static assets
├── server/                     # Backend (Node.js + Express)
│   ├── server.js               # Main server file
│   ├── config/
│   │   └── db.js               # Database configuration
│   ├── models/                 # Data models
│   ├── routes/                 # API routes
│   ├── controllers/            # Business logic
│   ├── middleware/             # Custom middleware
│   └── utils/                  # Utility functions
├── package.json                # Project dependencies
└── README.md                   # This file
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd energy-grid-orchestrator
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:3000`

### Running the Client Only

For frontend development without the backend:

```bash
npm run client
```

Then open `http://localhost:8000` in your browser.

## Technology Stack

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Flexbox, Grid, Animations, Glassmorphism
- **Vanilla JavaScript**: ES6+ features, Canvas API for charts

### Backend (Planned)
- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **MongoDB**: Database
- **JWT**: Authentication

## Design System

### Colors
- **Primary**: #00ff88 (Neon Green)
- **Secondary**: #0088ff (Neon Blue)
- **Background**: #0a0a0a (Dark)
- **Surface**: rgba(255, 255, 255, 0.05) (Glass)

### Typography
- **Font Family**: Segoe UI, system fonts
- **Sizes**: Responsive scaling

### Components
- Cards with glassmorphism effect
- Custom toggle switches
- Canvas-based charts
- Responsive navigation

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Demo

The application includes mock data for demonstration purposes. Use any username/password combination to log in from the login page.