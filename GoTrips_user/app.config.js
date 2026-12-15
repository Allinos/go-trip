// Extends app.json.
//  - Adds the Firebase config for FCM push only when the file exists, so local/dev builds work without it.
//  - Android blocks plain-HTTP requests (API calls and images) in installed builds. When the API URL is
//    http:// (a LAN test server) the build allows cleartext traffic. Production must use https.
const fs = require('fs');

module.exports = ({ config }) => {
  const apiUrl = process.env.EXPO_PUBLIC_API_URL || config.extra?.apiUrl || '';
  return {
    ...config,
    android: { ...config.android, ...(fs.existsSync('./google-services.json') ? { googleServicesFile: './google-services.json' } : {}) },
    plugins: [...(config.plugins || []), ['expo-build-properties', { android: { usesCleartextTraffic: apiUrl.startsWith('http://') } }]],
    extra: { ...config.extra, apiUrl },
  };
};
