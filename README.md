# Mars Systems Mobile App

A public-facing React Native mobile application designed to showcase Mars technology, missions, and innovations by an aerospace company specializing in unique Mars systems.

## Features

### For All Users
- **Mission Tracking**: Real-time tracking of current and upcoming Mars missions
- **System Diagnostics**: View performance metrics and system health of Mars rovers/landers
- **Data Visualization**: Interactive charts and graphs of mission data
- **3D Mars Visualization**: Immersive 3D rendering of Mars terrain and equipment
- **Project Management**: Timeline and progress updates on ongoing projects

### User Roles
1. **General Public**: Browse missions, learn about Mars, view galleries
2. **Business Executives**: Dashboard with KPIs, project timelines, mission success metrics
3. **Technical Engineers**: Deep-dive system diagnostics, telemetry data, technical specifications

## Tech Stack
- **Frontend**: React Native (iOS & Android)
- **State Management**: Redux
- **API**: Node.js/Express backend
- **Database**: MongoDB
- **3D Visualization**: Three.js / Babylon.js
- **Real-time Data**: WebSocket
- **Maps**: NASA API integration

## Getting Started

### Prerequisites
- Node.js (v16+)
- npm or yarn
- React Native CLI
- Xcode (macOS) or Android Studio

### Installation

```bash
git clone https://github.com/Nbhatnagar234/mars-system-app.git
cd mars-system-app
cd mobile && npm install
cd ../backend && npm install
```

### Running the App

```bash
cd mobile
npm start
npm run ios    # for iOS
npm run android # for Android

cd ../backend
npm start
```

## Project Structure

```
mars-system-app/
├── mobile/                 # React Native app
│   ├── src/
│   │   ├── screens/        # Screen components
│   │   ├── redux/          # State management
│   │   ├── components/     # Reusable components
│   │   └── services/       # API services
│   └── package.json
├── backend/                # Node.js API server
│   ├── routes/
│   ├── controllers/
│   ├── server.js
│   └── package.json
└── docs/                   # Documentation
```

## Features Overview

### 1. Mission Tracking
- Real-time mission status updates
- Mission timeline and milestones
- Historical mission data archive

### 2. System Diagnostics
- Live telemetry streaming
- System health indicators
- Performance analytics
- Anomaly alerts

### 3. Data Visualization
- Interactive charts
- Real-time data graphs
- Mission metrics dashboard
- Historical trend analysis

### 4. 3D Mars Visualization
- Interactive 3D Mars globe
- Rover/lander location tracking
- Equipment models
- Terrain visualization

### 5. Project Management
- Project timelines
- Milestone tracking
- Team collaboration tools
- Resource allocation views

## API Integration
- NASA Mars Rover Photos API
- NASA Mission data
- Custom company data endpoints
- Real-time WebSocket connections

## License
MIT License

## Contact
For more information, visit our website or contact us at info@marssystems.com