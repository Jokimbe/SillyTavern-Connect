var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it uses a non-standard name for the exports (exports).
(() => {
var exports = __webpack_exports__;


// npm install && npm run build
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
var MODULE_NAME = 'Connect';
var context = globalThis.SillyTavern.getContext();
var settings = getSettings();
var socket = new WebSocket(settings.url);
function setupWebSocket() {
  return _setupWebSocket.apply(this, arguments);
} // Define default settings
function _setupWebSocket() {
  _setupWebSocket = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          console.log(context);
          socket.onopen = function () {
            console.log('WebSocket connected.');
          };
          socket.onmessage = /*#__PURE__*/function () {
            var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(event) {
              var data, chat_id, group_id, log, _iterator, _step, group, getChat, mes, saveChat;
              return _regenerator().w(function (_context) {
                while (1) switch (_context.n) {
                  case 0:
                    context = globalThis.SillyTavern.getContext();
                    data = JSON.parse(event.data);
                    console.log(context);
                    if (data.type === 'ping') {
                      socket.send(JSON.stringify({
                        type: 'pong',
                        chat: context.chat
                      }));
                    }
                    if (!(data.type === 'chat')) {
                      _context.n = 7;
                      break;
                    }
                    chat_id = data.chat;
                    group_id = '';
                    log = [];
                    _iterator = _createForOfIteratorHelper(context.groups);
                    try {
                      for (_iterator.s(); !(_step = _iterator.n()).done;) {
                        group = _step.value;
                        if (group.chat_id === chat_id) {
                          group_id = group.id;
                        }
                      }
                    } catch (err) {
                      _iterator.e(err);
                    } finally {
                      _iterator.f();
                    }
                    _context.n = 1;
                    return fetch('/api/chats/group/get', {
                      method: 'POST',
                      cache: 'no-cache',
                      headers: {
                        'Content-Type': 'application/json'
                      },
                      body: JSON.stringify({
                        id: chat_id
                      })
                    });
                  case 1:
                    getChat = _context.v;
                    if (!getChat.ok) {
                      _context.n = 6;
                      break;
                    }
                    _context.n = 2;
                    return getChat.json();
                  case 2:
                    log = _context.v;
                    mes = {
                      name: data.user,
                      mes: data.mes,
                      send_date: new Date().toISOString(),
                      is_user: true,
                      is_system: false,
                      force_avatar: '/thumbnail?type=persona&file=user-default.png',
                      extra: {
                        isSmallSys: false
                      }
                    };
                    if (data.user === 'Kenneth') {
                      mes.force_avatar = '/thumbnail?type=persona&file=1764454600346-Kenneth.png';
                    }
                    log.push(mes);
                    _context.n = 3;
                    return fetch('/api/chats/group/save', {
                      method: 'POST',
                      cache: 'no-cache',
                      headers: {
                        'Content-Type': 'application/json'
                      },
                      body: JSON.stringify({
                        id: chat_id,
                        chat: _toConsumableArray(log)
                      })
                    });
                  case 3:
                    saveChat = _context.v;
                    if (!saveChat.ok) {
                      _context.n = 6;
                      break;
                    }
                    _context.n = 4;
                    return context.openGroupChat(group_id, chat_id);
                  case 4:
                    _context.n = 5;
                    return context.generate('normal', {
                      quietToLoud: true
                    });
                  case 5:
                    _context.n = 6;
                    return fetch('/api/chats/group/save', {
                      method: 'POST',
                      cache: 'no-cache',
                      headers: context.getRequestHeaders(),
                      body: JSON.stringify({
                        id: chat_id,
                        chat: _toConsumableArray(context.chat)
                      })
                    });
                  case 6:
                    socket.send(JSON.stringify({
                      type: 'reply',
                      chat: context.chat
                    }));
                  case 7:
                    return _context.a(2);
                }
              }, _callee);
            }));
            return function (_x) {
              return _ref.apply(this, arguments);
            };
          }();
          socket.onclose = function () {
            console.log('WebSocket connection closed.');
          };
          socket.onerror = function (error) {
            console.error("WebSocket error: ".concat(error));
          };
        case 1:
          return _context2.a(2);
      }
    }, _callee2);
  }));
  return _setupWebSocket.apply(this, arguments);
}
var defaultSettings = Object.freeze({
  url: 'ws://192.168.1.6:1880/api'
});
function handleUIChanges() {
  return _handleUIChanges.apply(this, arguments);
} // Define a function to get or initialize settings
function _handleUIChanges() {
  _handleUIChanges = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
    var settingsHtml;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          _context4.n = 1;
          return context.renderExtensionTemplateAsync("third-party/SillyTavern-".concat(MODULE_NAME), 'templates/settings');
        case 1:
          settingsHtml = _context4.v;
          $('#extensions_settings').append(settingsHtml);
          settings = getSettings();
          $('#connect_url').val(settings.url);
          $('#connect_url').on('change', /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
            return _regenerator().w(function (_context3) {
              while (1) switch (_context3.n) {
                case 0:
                  settings.url = $('#connect_url').val();
                  context.saveSettingsDebounced();
                case 1:
                  return _context3.a(2);
              }
            }, _callee3);
          })));
        case 2:
          return _context4.a(2);
      }
    }, _callee4);
  }));
  return _handleUIChanges.apply(this, arguments);
}
function getSettings() {
  context = globalThis.SillyTavern.getContext();
  // Initialize settings if they don't exist
  if (!context.extensionSettings[MODULE_NAME]) {
    context.extensionSettings[MODULE_NAME] = structuredClone(defaultSettings);
  }
  return context.extensionSettings[MODULE_NAME];
}
handleUIChanges();
setupWebSocket();
})();

const __webpack_exports___esModule = __webpack_exports__.__esModule;
export { __webpack_exports___esModule as __esModule, __webpack_exports__ as default };

//# sourceMappingURL=index.js.map