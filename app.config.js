import 'dotenv/config';

export default {
  expo: {
    entryPoint: "./index.ts",
    name: "Greenfield",
    slug: "Greenfield",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "light",
    newArchEnabled: true,

    splash: {
      image: "./assets/splash-icon.png",
      resizeMode: "contain",
      backgroundColor: "#ffffff"
    },

    android: {
      package: "com.zunnoon.greenfield",
      versionCode: 1,
      permissions: ["INTERNET"],
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        backgroundColor: "#ffffff"
      }
    },

    extra: {
      API_BASE_URL: process.env.API_BASE_URL || "https://greenfieldsupermarket.com/mobile-api/backend",
      NODE_ENV: "production",
      eas: {
        projectId: "8042594d-c901-4079-a2d0-7eb6cc54ec79"
      }
    },

    owner: "zunnoon"
  }
};
