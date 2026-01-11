/**
 * Infinity X AI - Mobile App Configuration
 * 
 * React Native / Expo configuration for:
 * - iOS App Store deployment
 * - Android Play Store deployment
 * - Universal sync with web dashboard
 * 
 * This file serves as the blueprint for mobile development
 */

import { SYSTEM_CONFIG } from "../shared/systemConfig";

export default {
  expo: {
    name: "Infinity X AI",
    slug: "infinity-x-ai",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "dark",
    splash: {
      image: "./assets/splash.png",
      resizeMode: "contain",
      backgroundColor: "#050505",
    },
    assetBundlePatterns: ["**/*"],
    
    // iOS Configuration
    ios: {
      supportsTablet: true,
      bundleIdentifier: SYSTEM_CONFIG.mobile.stores.ios.bundleId,
      buildNumber: "1",
      infoPlist: {
        NSCameraUsageDescription: "Used for scanning items and documents",
        NSPhotoLibraryUsageDescription: "Used for uploading images to marketplace listings",
        NSMicrophoneUsageDescription: "Used for voice commands and AI voice chat",
        NSFaceIDUsageDescription: "Used for secure authentication",
        NSLocationWhenInUseUsageDescription: "Used for local marketplace listings and real estate search",
      },
      config: {
        usesNonExemptEncryption: false,
      },
      entitlements: {
        "aps-environment": "production",
        "com.apple.developer.applesignin": ["Default"],
      },
    },
    
    // Android Configuration
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        backgroundColor: "#050505",
      },
      package: SYSTEM_CONFIG.mobile.stores.android.packageName,
      versionCode: 1,
      permissions: [
        "CAMERA",
        "READ_EXTERNAL_STORAGE",
        "WRITE_EXTERNAL_STORAGE",
        "RECORD_AUDIO",
        "ACCESS_FINE_LOCATION",
        "ACCESS_COARSE_LOCATION",
        "RECEIVE_BOOT_COMPLETED",
        "VIBRATE",
        "USE_BIOMETRIC",
        "USE_FINGERPRINT",
      ],
      googleServicesFile: "./google-services.json",
    },
    
    // Web Configuration (PWA)
    web: {
      favicon: "./assets/favicon.png",
      bundler: "metro",
    },
    
    // Plugins
    plugins: [
      "expo-router",
      "expo-secure-store",
      "expo-local-authentication",
      "expo-camera",
      "expo-image-picker",
      "expo-notifications",
      "expo-location",
      [
        "expo-build-properties",
        {
          ios: {
            deploymentTarget: "15.0",
          },
          android: {
            compileSdkVersion: 34,
            targetSdkVersion: 34,
            buildToolsVersion: "34.0.0",
          },
        },
      ],
    ],
    
    // Extra Configuration
    extra: {
      eas: {
        projectId: "infinity-x-ai",
      },
      apiUrl: SYSTEM_CONFIG.orchestrator.primary,
      domains: SYSTEM_CONFIG.domains,
    },
    
    // Updates Configuration (OTA)
    updates: {
      fallbackToCacheTimeout: 0,
      url: "https://u.expo.dev/infinity-x-ai",
    },
    
    // Runtime Version
    runtimeVersion: {
      policy: "sdkVersion",
    },
    
    // Owner
    owner: "infinityxonesystems",
  },
};

/**
 * Mobile Feature Modules
 * 
 * These modules will be implemented in the mobile app:
 */
export const MOBILE_FEATURES = {
  // Core Features
  authentication: {
    biometric: true,
    sso: true,
    oauth: ["google", "apple", "manus"],
  },
  
  // Dashboard
  dashboard: {
    systemStatus: true,
    quickActions: true,
    notifications: true,
    voiceCommands: true,
  },
  
  // Lead Management
  leads: {
    capture: true,
    qualification: true,
    outreach: true,
    scheduling: true,
  },
  
  // AI Garage Sale
  garageSale: {
    cameraCapture: true,
    aiPricing: true,
    multiPlatformPost: true,
    inventoryManagement: true,
  },
  
  // Real Estate Intelligence
  realEstate: {
    propertySearch: true,
    marketAnalysis: true,
    investmentScoring: true,
    arPropertyView: false, // Future feature
  },
  
  // Loan Intelligence
  loans: {
    qualification: true,
    rateComparison: true,
    documentUpload: true,
    applicationTracking: true,
  },
  
  // AI Assistant
  aiAssistant: {
    voiceChat: true,
    textChat: true,
    taskAutomation: true,
    proactiveAlerts: true,
  },
  
  // Offline Mode
  offline: {
    dataSync: true,
    queuedActions: true,
    localStorage: true,
  },
};

/**
 * Navigation Structure for Mobile App
 */
export const MOBILE_NAVIGATION = {
  tabs: [
    { name: "Home", icon: "home", route: "/" },
    { name: "Leads", icon: "users", route: "/leads" },
    { name: "AI", icon: "brain", route: "/ai" },
    { name: "Garage Sale", icon: "tag", route: "/garage-sale" },
    { name: "Settings", icon: "settings", route: "/settings" },
  ],
  stacks: {
    home: [
      { name: "Dashboard", route: "/dashboard" },
      { name: "System Status", route: "/status" },
      { name: "Notifications", route: "/notifications" },
    ],
    leads: [
      { name: "Lead List", route: "/leads" },
      { name: "Lead Detail", route: "/leads/[id]" },
      { name: "New Lead", route: "/leads/new" },
    ],
    ai: [
      { name: "AI Chat", route: "/ai/chat" },
      { name: "Voice Commands", route: "/ai/voice" },
      { name: "Workflows", route: "/ai/workflows" },
    ],
    garageSale: [
      { name: "Inventory", route: "/garage-sale" },
      { name: "New Item", route: "/garage-sale/new" },
      { name: "Listings", route: "/garage-sale/listings" },
    ],
    settings: [
      { name: "Profile", route: "/settings/profile" },
      { name: "Integrations", route: "/settings/integrations" },
      { name: "Preferences", route: "/settings/preferences" },
    ],
  },
};
