'use strict';

// Shim for react-native/src/private/webapis/errors/DOMException.js
// The original uses private class fields (#name, #code) which, combined with
// `export default class`, produces broken output under Babel's loose-mode
// class-properties transform (the class name escapes scope before the for..in
// loop that calls Object.defineProperty(DOMException, ...)). This replacement
// avoids private fields entirely.

var ERROR_NAME_TO_CODE = {
  IndexSizeError: 1,
  HierarchyRequestError: 3,
  WrongDocumentError: 4,
  InvalidCharacterError: 5,
  NoModificationAllowedError: 7,
  NotFoundError: 8,
  NotSupportedError: 9,
  InUseAttributeError: 10,
  InvalidStateError: 11,
  SyntaxError: 12,
  InvalidModificationError: 13,
  NamespaceError: 14,
  InvalidAccessError: 15,
  TypeMismatchError: 17,
  SecurityError: 18,
  NetworkError: 19,
  AbortError: 20,
  URLMismatchError: 21,
  QuotaExceededError: 22,
  TimeoutError: 23,
  InvalidNodeTypeError: 24,
  DataCloneError: 25,
};

var ERROR_CODES = {
  INDEX_SIZE_ERR: 1,
  DOMSTRING_SIZE_ERR: 2,
  HIERARCHY_REQUEST_ERR: 3,
  WRONG_DOCUMENT_ERR: 4,
  INVALID_CHARACTER_ERR: 5,
  NO_DATA_ALLOWED_ERR: 6,
  NO_MODIFICATION_ALLOWED_ERR: 7,
  NOT_FOUND_ERR: 8,
  NOT_SUPPORTED_ERR: 9,
  INUSE_ATTRIBUTE_ERR: 10,
  INVALID_STATE_ERR: 11,
  SYNTAX_ERR: 12,
  INVALID_MODIFICATION_ERR: 13,
  NAMESPACE_ERR: 14,
  INVALID_ACCESS_ERR: 15,
  VALIDATION_ERR: 16,
  TYPE_MISMATCH_ERR: 17,
  SECURITY_ERR: 18,
  NETWORK_ERR: 19,
  ABORT_ERR: 20,
  URL_MISMATCH_ERR: 21,
  QUOTA_EXCEEDED_ERR: 22,
  TIMEOUT_ERR: 23,
  INVALID_NODE_TYPE_ERR: 24,
  DATA_CLONE_ERR: 25,
};

function DOMException(message, name) {
  var err = new Error(message);
  Object.setPrototypeOf(err, DOMException.prototype);
  err._domName = typeof name === 'undefined' ? 'Error' : String(name);
  err._domCode = ERROR_NAME_TO_CODE[err._domName] || 0;
  return err;
}

DOMException.prototype = Object.create(Error.prototype);
DOMException.prototype.constructor = DOMException;

Object.defineProperty(DOMException.prototype, 'name', {
  get: function () { return this._domName != null ? this._domName : 'Error'; },
  enumerable: true,
  configurable: true,
});

Object.defineProperty(DOMException.prototype, 'code', {
  get: function () { return this._domCode != null ? this._domCode : 0; },
  enumerable: true,
  configurable: true,
});

for (var code in ERROR_CODES) {
  Object.defineProperty(DOMException, code, {enumerable: true, value: ERROR_CODES[code]});
  Object.defineProperty(DOMException.prototype, code, {enumerable: true, value: ERROR_CODES[code]});
}

try {
  var PlatformObjects = require('react-native/src/private/webapis/webidl/PlatformObjects');
  PlatformObjects.setPlatformObject(DOMException, {
    clone: function (ex) { return new DOMException(ex.message, ex.name); },
  });
} catch (_) {}

module.exports = DOMException;
module.exports.default = DOMException;
