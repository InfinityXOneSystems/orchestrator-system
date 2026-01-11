# Infinity X AI - Mobile Application

## Overview

This directory contains the configuration and blueprints for the Infinity X AI mobile application, designed for both iOS (App Store) and Android (Play Store) deployment.

## Technology Stack

- **Framework**: React Native with Expo
- **Navigation**: Expo Router (file-based routing)
- **State Management**: Zustand + React Query
- **UI Components**: NativeWind (Tailwind for React Native)
- **Authentication**: Expo SecureStore + Biometrics
- **Push Notifications**: Expo Notifications
- **Offline Support**: WatermelonDB

## Features

### Core Features
- ✅ Biometric Authentication (Face ID, Touch ID, Fingerprint)
- ✅ Single Sign-On (Google, Apple, Manus OAuth)
- ✅ Push Notifications
- ✅ Offline Mode with Data Sync
- ✅ Voice Commands

### Business Features
- ✅ Lead Management (Capture, Qualify, Outreach)
- ✅ AI Garage Sale (Camera → AI Pricing → Multi-Platform Post)
- ✅ Real Estate Intelligence (Property Search, Market Analysis)
- ✅ Loan Intelligence (Qualification, Rate Comparison)
- ✅ AI Assistant (Voice & Text Chat)

## Development Setup

### Prerequisites

\`\`\`bash
# Install Node.js 18+
# Install Expo CLI
npm install -g expo-cli eas-cli

# Install dependencies
cd mobile
npm install
\`\`\`

### Running the App

\`\`\`bash
# Start development server
npx expo start

# Run on iOS Simulator
npx expo run:ios

# Run on Android Emulator
npx expo run:android
\`\`\`

### Building for Production

\`\`\`bash
# Configure EAS Build
eas build:configure

# Build for iOS
eas build --platform ios --profile production

# Build for Android
eas build --platform android --profile production

# Submit to App Store
eas submit --platform ios

# Submit to Play Store
eas submit --platform android
\`\`\`

## Project Structure

\`\`\`
mobile/
├── app/                    # Expo Router pages
│   ├── (tabs)/            # Tab navigation
│   │   ├── index.tsx      # Home/Dashboard
│   │   ├── leads.tsx      # Lead Management
│   │   ├── ai.tsx         # AI Assistant
│   │   ├── garage-sale.tsx # Garage Sale
│   │   └── settings.tsx   # Settings
│   ├── leads/
│   │   ├── [id].tsx       # Lead Detail
│   │   └── new.tsx        # New Lead
│   ├── ai/
│   │   ├── chat.tsx       # AI Chat
│   │   └── voice.tsx      # Voice Commands
│   └── _layout.tsx        # Root Layout
├── components/            # Reusable components
│   ├── ui/               # UI primitives
│   ├── forms/            # Form components
│   └── cards/            # Card components
├── hooks/                # Custom hooks
├── lib/                  # Utilities
├── services/             # API services
├── stores/               # Zustand stores
├── assets/               # Images, fonts
├── app.config.ts         # Expo configuration
└── package.json
\`\`\`

## API Integration

The mobile app connects to the same backend as the web dashboard:

\`\`\`typescript
import { trpc } from '@/lib/trpc';

// Example: Fetch leads
const { data: leads } = trpc.leads.list.useQuery();

// Example: Create lead
const createLead = trpc.leads.create.useMutation();
\`\`\`

## Sync Architecture

### Real-Time Sync
- WebSocket connection for live updates
- Optimistic UI updates
- Conflict resolution with server-wins strategy

### Offline Mode
- Local SQLite database (WatermelonDB)
- Queue actions when offline
- Sync on reconnection

## Security

- All sensitive data stored in Expo SecureStore
- Biometric authentication required for sensitive actions
- Certificate pinning enabled
- API calls use JWT authentication

## App Store Requirements

### iOS (App Store)
- Minimum iOS version: 15.0
- Required capabilities: Push Notifications, Sign in with Apple
- Privacy labels configured
- App Transport Security enabled

### Android (Play Store)
- Minimum SDK: 24 (Android 7.0)
- Target SDK: 34 (Android 14)
- Permissions declared in manifest
- Play App Signing enabled

## Release Checklist

- [ ] Update version in app.config.ts
- [ ] Update changelog
- [ ] Run full test suite
- [ ] Build production binaries
- [ ] Test on physical devices
- [ ] Submit for review
- [ ] Monitor crash reports

## Support

For issues or questions, contact the Infinity X One Systems development team.
