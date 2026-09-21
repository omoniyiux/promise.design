'use strict';

// Shim for react-native/src/private/webapis/dom/events/Event.js
// The original declares Flow-only field annotations with no initializer
// (`static +NONE: 0;`, `+NONE: 0;`) which this project's Babel
// class-properties transform incorrectly materializes into real runtime
// assignments (`Event.NONE = void 0`) that collide with the file's own
// later `Object.defineProperty(Event, 'NONE', ...)` calls, throwing
// "Cannot assign to read-only property 'NONE'". Same root cause as the
// existing DOMException shim in this directory — this rewrite avoids
// class fields entirely.
//
// Reuses the real EventInternals module (same Symbol keys) so that
// EventTarget.js — which imports those same symbols to manipulate Event
// instances during dispatch — keeps working against this shim untouched.

var EventInternals = require('react-native/src/private/webapis/dom/events/internals/EventInternals');
var PlatformObjects = require('react-native/src/private/webapis/webidl/PlatformObjects');

var COMPOSED_PATH_KEY = EventInternals.COMPOSED_PATH_KEY;
var CURRENT_TARGET_KEY = EventInternals.CURRENT_TARGET_KEY;
var EVENT_PHASE_KEY = EventInternals.EVENT_PHASE_KEY;
var IN_PASSIVE_LISTENER_FLAG_KEY = EventInternals.IN_PASSIVE_LISTENER_FLAG_KEY;
var IS_TRUSTED_KEY = EventInternals.IS_TRUSTED_KEY;
var STOP_IMMEDIATE_PROPAGATION_FLAG_KEY = EventInternals.STOP_IMMEDIATE_PROPAGATION_FLAG_KEY;
var STOP_PROPAGATION_FLAG_KEY = EventInternals.STOP_PROPAGATION_FLAG_KEY;
var TARGET_KEY = EventInternals.TARGET_KEY;

function Event(type, options) {
  if (arguments.length < 1) {
    throw new TypeError("Failed to construct 'Event': 1 argument required, but only 0 present.");
  }

  var typeOfOptions = typeof options;
  if (options != null && typeOfOptions !== 'object' && typeOfOptions !== 'function') {
    throw new TypeError("Failed to construct 'Event': The provided value is not of type 'EventInit'.");
  }

  this._type = String(type);
  this._bubbles = Boolean(options && options.bubbles);
  this._cancelable = Boolean(options && options.cancelable);
  this._composed = Boolean(options && options.composed);
  this._defaultPrevented = false;
  this._timeStamp = performance.now();

  this[COMPOSED_PATH_KEY] = [];
  this[CURRENT_TARGET_KEY] = null;
  this[EVENT_PHASE_KEY] = Event.NONE;
  this[IN_PASSIVE_LISTENER_FLAG_KEY] = false;
  this[IS_TRUSTED_KEY] = false;
  this[STOP_IMMEDIATE_PROPAGATION_FLAG_KEY] = false;
  this[STOP_PROPAGATION_FLAG_KEY] = false;
  this[TARGET_KEY] = null;
}

Object.defineProperty(Event.prototype, 'bubbles', {
  get: function () { return this._bubbles; },
  enumerable: true,
  configurable: true,
});

Object.defineProperty(Event.prototype, 'cancelable', {
  get: function () { return this._cancelable; },
  enumerable: true,
  configurable: true,
});

Object.defineProperty(Event.prototype, 'composed', {
  get: function () { return this._composed; },
  enumerable: true,
  configurable: true,
});

Object.defineProperty(Event.prototype, 'currentTarget', {
  get: function () { return EventInternals.getCurrentTarget(this); },
  enumerable: true,
  configurable: true,
});

Object.defineProperty(Event.prototype, 'defaultPrevented', {
  get: function () { return this._defaultPrevented; },
  enumerable: true,
  configurable: true,
});

Object.defineProperty(Event.prototype, 'eventPhase', {
  get: function () { return EventInternals.getEventPhase(this); },
  enumerable: true,
  configurable: true,
});

Object.defineProperty(Event.prototype, 'isTrusted', {
  get: function () { return EventInternals.getIsTrusted(this); },
  enumerable: true,
  configurable: true,
});

Object.defineProperty(Event.prototype, 'target', {
  get: function () { return EventInternals.getTarget(this); },
  enumerable: true,
  configurable: true,
});

Object.defineProperty(Event.prototype, 'timeStamp', {
  get: function () { return this._timeStamp; },
  enumerable: true,
  configurable: true,
});

Object.defineProperty(Event.prototype, 'type', {
  get: function () { return this._type; },
  enumerable: true,
  configurable: true,
});

Event.prototype.composedPath = function () {
  return EventInternals.getComposedPath(this).slice();
};

Event.prototype.preventDefault = function () {
  if (!this._cancelable) return;
  if (EventInternals.getInPassiveListenerFlag(this)) {
    console.error(new Error('Unable to preventDefault inside passive event listener invocation.'));
    return;
  }
  this._defaultPrevented = true;
};

Event.prototype.stopImmediatePropagation = function () {
  EventInternals.setStopPropagationFlag(this, true);
  EventInternals.setStopImmediatePropagationFlag(this, true);
};

Event.prototype.stopPropagation = function () {
  EventInternals.setStopPropagationFlag(this, true);
};

Object.defineProperty(Event, 'NONE', { enumerable: true, value: 0 });
Object.defineProperty(Event.prototype, 'NONE', { enumerable: true, value: 0 });
Object.defineProperty(Event, 'CAPTURING_PHASE', { enumerable: true, value: 1 });
Object.defineProperty(Event.prototype, 'CAPTURING_PHASE', { enumerable: true, value: 1 });
Object.defineProperty(Event, 'AT_TARGET', { enumerable: true, value: 2 });
Object.defineProperty(Event.prototype, 'AT_TARGET', { enumerable: true, value: 2 });
Object.defineProperty(Event, 'BUBBLING_PHASE', { enumerable: true, value: 3 });
Object.defineProperty(Event.prototype, 'BUBBLING_PHASE', { enumerable: true, value: 3 });

try {
  PlatformObjects.setPlatformObject(Event);
} catch (_) {}

module.exports = Event;
module.exports.default = Event;
