const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);
config.transformer.assetPlugins = [
  ...(config.transformer.assetPlugins || []),
  require.resolve("./plugins/originalAssetType"),
];
module.exports = config;
