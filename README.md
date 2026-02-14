# React Frameworks Assignment

## Description
This repository contains four React framework applications created to explore different React ecosystems and their use cases.

## Author
Eric Cashman
AD311

## Projects Included

### 1. Next.js Application
- **Location:** `/my-nextjs-app`
- **Features:** Landing page with SSG
- **Purpose:** Learn Next.js hybrid rendering

### 2. Remix/React Router Application
- **Location:** `/my-remix-app`
- **Features:** Basic blog structure
- **Purpose:** Explore nested routing and data loading

### 3. Gatsby Application
- **Location:** `/my-gatsby-app`
- **Features:** Portfolio site (Note: encountered Node.js compatibility issue)
- **Purpose:** Static site generation

### 4. Expo Application
- **Location:** `/my-expo-app`
- **Features:** Mobile app with tab navigation
- **Purpose:** Cross-platform mobile development

## Setup Instructions

### Prerequisites
- Node.js v18 or higher
- npm or yarn
- Expo Go app (for mobile testing)

### Running Each Project

#### Next.js
```bash
cd my-nextjs-app
npm install
npm run dev
# Open http://localhost:3000
```

#### Remix/React Router
```bash
cd my-remix-app
npm install
npm run dev
# Open http://localhost:5173
```

#### Gatsby
```bash
cd my-gatsby-app
npm install
npm run develop
# Open http://localhost:5173
# Note: May encounter errors with Node.js v23+
```

#### Expo
```bash
cd my-expo-app
npm install
npx expo start
# Scan QR code with Expo Go app on your phone
```

## Technologies Used
- React
- Next.js
- React Router (formerly Remix)
- Gatsby
- Expo / React Native
- Tailwind CSS
- JavaScript/TypeScript

## Notes
- **Gatsby:** Encountered a known compatibility issue with Node.js v23+ (ERR_BUFFER_OUT_OF_BOUNDS). This is a documented limitation in the current Gatsby version.
- **Remix:** Now integrated into React Router. Project uses React Router v7.

## Assignment Objectives
- Understand different React framework architectures
- Compare rendering strategies (SSG, SSR, CSR)
- Explore mobile development with React
- Learn framework selection criteria

## Repository Structure
```
react-frameworks-assignment/
├── my-nextjs-app/          # Next.js project
├── my-remix-app/           # React Router project
├── my-gatsby-app/          # Gatsby project
├── my-expo-app/            # Expo project
└── README.md               # This file
```

## Acknowledgments
- Course materials and lectures
- Official framework documentation
- React community resources