// Learn more https://docs.expo.io/guides/customizing-metro
// const { getDefaultConfig }  = require('expo/metro-config');
// const exclusionList = require('metro-config/src/defaults/exclusionList');
// module.exports = {
//   resolver: {
//     blacklistRE: exclusionList([/#current-cloud-backend\/.*/])
//   }
// };

// module.exports = getDefaultConfig(__dirname);

// const { getDefaultConfig } = require('expo/metro-config');

// module.exports = (async () => {
//   const defaultConfig = await getDefaultConfig(__dirname);

//   return {
//     resolver: {
//       ...defaultConfig.resolver,
//       blacklistRE: (defaultConfig.resolver.blacklistRE || []).concat([
//         /#current-cloud-backend\/.*/,
//       ]),
//     },
//     // Add any other configuration options you need
//     // ...
//   };
// })();


const { getDefaultConfig } = require("expo/metro-config");
const defaultConfig = getDefaultConfig(__dirname);

// blacklist
const exclusionList = require("metro-config/src/defaults/exclusionList");
defaultConfig.resolver.blacklistRE = exclusionList([/#current-cloud-backend\/.*/]);

// transformer
defaultConfig.transformer.getTransformOptions = async () => ({
  transform: {
    experimentalImportSupport: false,
    inlineRequires: false,
  },
});

module.exports = defaultConfig;