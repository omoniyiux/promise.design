/**
 * Babel plugin: split `export default class Foo` into
 *   `class Foo { ... }; export default Foo;`
 *
 * Why: When `@babel/plugin-transform-class-properties` runs with `loose: true`,
 * `export default class Foo { #x }` emits `exports.default = (Foo = class Foo
 * {...})` where `Foo` is an undeclared assignment — a ReferenceError in strict
 * mode. Splitting the export BEFORE the class-properties transform makes `Foo`
 * a proper class declaration, so post-class references like
 * `setPlatformObject(Foo)` always resolve.
 *
 * Only `export default class` is affected; `export class Foo` already produces
 * a class declaration and is left alone.
 */
module.exports = function ({ types: t }) {
  return {
    name: 'fix-class-export',
    visitor: {
      ExportDefaultDeclaration(path) {
        const decl = path.node.declaration;
        if (!t.isClassDeclaration(decl) || !decl.id) {
          return;
        }
        const id = decl.id;
        // Replace `export default class Foo { ... }` with:
        //   class Foo { ... }
        //   export default Foo;
        path.replaceWithMultiple([
          t.classDeclaration(id, decl.superClass, decl.body, decl.decorators || []),
          t.exportDefaultDeclaration(t.identifier(id.name)),
        ]);
      },
    },
  };
};
