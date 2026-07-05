# Raiyan Ahammad Portfolio

An elegant, minimalist, and high-fidelity portfolio website showcasing projects in Aerospace Engineering, UAV Development, and Autonomous Robotic Systems.

## Features

- **CAD Structural Blueprint Viewer**: Interactive 3D wireframe, solid, and exploded view rendering of UAV airframes using client-side HTML5 canvas mathematical projection.
- **Aerodynamics Simulator**: Real-time virtual wind-tunnel simulator calculating lift/drag coefficients and boundary layer separation (foil flow vectors) at different angles of attack.
- **UAV Project Showcase**: Dynamic masonry layout showcasing designs and structural specs.
- **Technical Skills Engine**: Progress index for aerospace manufacturing, CAD modeling, and microcontroller programming.
- **Academic & Career Timeline**: Architectural project registry and flight dev teams index.

## Offline Compatibility & Independence

This website has been configured to be completely self-dependent and can run locally on your system without any active internet connection:
- Google AI Studio dependencies have been removed.
- All font dependencies (`Cormorant Garamond`, `Inter`, `JetBrains Mono`) are downloaded and served locally from `@font-face` rules.
- Projects images are stored locally in the assets directory.
- Standalone client-side execution with standard Vite HMR and watchers.

## Run Locally

### Prerequisites

- **Node.js** (v18.0.0 or higher recommended)

### Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:3000`.

3. **Build for production release**:
   ```bash
   npm run build
   ```
   The compiled assets will be built into the `dist/` directory, ready to be hosted on any static web host.
