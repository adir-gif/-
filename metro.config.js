// Default Expo Metro config. Expo enables tsconfig `paths` aliases (e.g. "@/*")
// automatically, so no extra resolver wiring is needed here.
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

module.exports = config;
