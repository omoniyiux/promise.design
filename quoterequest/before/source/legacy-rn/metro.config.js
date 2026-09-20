const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

config.transformer = {
  ...config.transformer,
  babelTransformerPath: require.resolve('react-native-svg-transformer'),
  unstable_transformProfile: 'hermes-stable',
};

config.resolver = {
  ...config.resolver,
  assetExts: config.resolver.assetExts.filter((ext) => ext !== 'svg'),
  sourceExts: [...config.resolver.sourceExts, 'svg'],
  resolveRequest: (context, moduleName, platform) => {
    // Shim react-native's DOMException. The original uses private class
    // fields + post-class Object.defineProperty(DOMException,...) which
    // breaks under Babel's class-properties transform (the class name
    // escapes scope in the generated output). Our shim uses a plain
    // constructor function to sidestep the whole issue.
    if (
      moduleName.endsWith('/errors/DOMException') ||
      moduleName.endsWith('/errors/DOMException.js')
    ) {
      return {
        filePath: path.resolve(__dirname, 'shims/DOMException.js'),
        type: 'sourceFile',
      };
    }
    // Same issue as DOMException above, in react-native's Event.js (the
    // `static +NONE: 0;` Flow field syntax breaks the same way and throws
    // "Cannot assign to read-only property 'NONE'" at runtime). WebSocket.js,
    // XMLHttpRequest.js, FileReader.js etc. import it via a longer relative
    // path (already specific enough to match safely); sibling files in the
    // same folder (CustomEvent.js, EventTarget.js) import it as a bare
    // './Event', so that case is scoped to the origin directory to avoid
    // over-matching an unrelated './Event' elsewhere in node_modules.
    const isSameDirImport =
      moduleName === './Event' &&
      typeof context.originModulePath === 'string' &&
      context.originModulePath.includes(path.join('webapis', 'dom', 'events'));
    if (
      moduleName.endsWith('/dom/events/Event') ||
      moduleName.endsWith('/dom/events/Event.js') ||
      isSameDirImport
    ) {
      return {
        filePath: path.resolve(__dirname, 'shims/Event.js'),
        type: 'sourceFile',
      };
    }
    return context.resolveRequest(context, moduleName, platform);
  },
};

module.exports = config;
