module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // Step 1: Split `export default class Foo { ... }` into
      //   `class Foo { ... }; export default Foo;`
      // This ensures `Foo` is always a proper class declaration before the
      // class-properties transform runs, so post-class references like
      //   for (x in codes) { Object.defineProperty(Foo, x, ...) }
      //   setPlatformObject(Foo)
      // always find `Foo` in scope regardless of the transform mode.
      [require('./babel-plugin-fix-class-export')],

      // Step 2: Transform private class fields (#field) to property assignments.
      // Expo Go always requests `hermes-stable` in bundle URLs, which maps to
      // the `hermes-v1` preset that skips class-property transforms. But Expo
      // Go's bundled Hermes (0.76.3) does NOT support private class fields,
      // so we add the transforms explicitly here.
      //
      // `loose: true` emits `this._x = value` instead of WeakMap lookups.
      // WeakMap-based (strict) output is correct JS but triggers a runtime
      // ReferenceError in Hermes 0.76.3 for class names after the class body.
      // Loose mode avoids WeakMaps entirely; the fix-class-export plugin above
      // ensures the class name is always in scope.
      ['@babel/plugin-transform-class-properties', { loose: true }],
      ['@babel/plugin-transform-private-methods', { loose: true }],
      ['@babel/plugin-transform-private-property-in-object', { loose: true }],

      [
        'module-resolver',
        {
          root: ['./'],
          alias: {
            '@': './src',
          },
          extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        },
      ],
    ],
  };
};
