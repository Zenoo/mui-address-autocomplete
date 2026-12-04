"use strict";

require("core-js/modules/es.object.assign.js");
require("core-js/modules/es.regexp.exec.js");
require("core-js/modules/es.regexp.test.js");
require("core-js/modules/es.regexp.to-string.js");
require("core-js/modules/es.weak-map.js");
require("core-js/modules/esnext.iterator.for-each.js");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
require("core-js/modules/es.symbol.description.js");
require("core-js/modules/es.array.flat-map.js");
require("core-js/modules/es.array.unscopables.flat-map.js");
require("core-js/modules/es.promise.js");
require("core-js/modules/es.string.trim.js");
require("core-js/modules/esnext.iterator.constructor.js");
require("core-js/modules/esnext.iterator.filter.js");
require("core-js/modules/esnext.iterator.flat-map.js");
require("core-js/modules/esnext.iterator.map.js");
require("core-js/modules/web.dom-collections.iterator.js");
var _LocationOn = _interopRequireDefault(require("@mui/icons-material/LocationOn"));
var _material = require("@mui/material");
var _parse = _interopRequireDefault(require("autosuggest-highlight/parse"));
var _lodash = _interopRequireDefault(require("lodash.throttle"));
var _react = _interopRequireWildcard(require("react"));
var _places = require("./places.js");
const _excluded = ["children"],
  _excluded2 = ["key"],
  _excluded3 = ["apiKey", "fields", "label", "onChange", "onInputChange", "value", "requestOptions", "renderInput", "slots"];
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != typeof t || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var n = Object.getOwnPropertySymbols(e); for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
const defaultFields = [];
const defaultRequestOptions = {};
const SuggestionPaper = /*#__PURE__*/_react.default.forwardRef((_ref, ref) => {
  let children = _ref.children,
    props = _objectWithoutProperties(_ref, _excluded);
  return /*#__PURE__*/_react.default.createElement(_material.Paper, _extends({}, props, {
    ref: ref
  }), children, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    sx: {
      px: 1.5,
      py: 0.75,
      textAlign: 'right'
    }
  }, "Google Maps"));
});
SuggestionPaper.displayName = 'SuggestionPaper';
const getOptionLabel = option => option.description;
const getOptionKey = option => {
  var _option$place_id;
  return (_option$place_id = option.place_id) !== null && _option$place_id !== void 0 ? _option$place_id : option.description;
};
const isOptionEqualToValue = (option, value) => option === value || option.place_id !== undefined && option.place_id === value.place_id;
const filterOptions = options => options;
const renderOption = (_ref2, option) => {
  let key = _ref2.key,
    props = _objectWithoutProperties(_ref2, _excluded2);
  const _option$structured_fo = option.structured_formatting,
    mainText = _option$structured_fo.main_text,
    secondaryText = _option$structured_fo.secondary_text,
    matches = _option$structured_fo.main_text_matched_substrings;
  const parts = (0, _parse.default)(mainText, matches.map(_ref3 => {
    let offset = _ref3.offset,
      length = _ref3.length;
    return [offset, offset + length];
  }));
  let textOffset = 0;
  return /*#__PURE__*/_react.default.createElement(_material.Box, _extends({
    component: "li",
    key: key
  }, props), /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      display: 'flex',
      alignItems: 'center',
      gap: 2,
      minWidth: 0
    }
  }, /*#__PURE__*/_react.default.createElement(_LocationOn.default, null), /*#__PURE__*/_react.default.createElement(_material.Box, null, parts.map(_ref4 => {
    let text = _ref4.text,
      highlight = _ref4.highlight;
    const offset = textOffset;
    textOffset += text.length;
    return /*#__PURE__*/_react.default.createElement("span", {
      key: offset,
      style: {
        fontWeight: highlight ? 700 : 400
      }
    }, text);
  }), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body2"
  }, secondaryText))));
};
const AddressAutocomplete = _ref5 => {
  let apiKey = _ref5.apiKey,
    _ref5$fields = _ref5.fields,
    fields = _ref5$fields === void 0 ? defaultFields : _ref5$fields,
    label = _ref5.label,
    onChange = _ref5.onChange,
    onInputChange = _ref5.onInputChange,
    value = _ref5.value,
    _ref5$requestOptions = _ref5.requestOptions,
    requestOptions = _ref5$requestOptions === void 0 ? defaultRequestOptions : _ref5$requestOptions,
    renderInput = _ref5.renderInput,
    slots = _ref5.slots,
    rest = _objectWithoutProperties(_ref5, _excluded3);
  const _useState = (0, _react.useState)([]),
    _useState2 = _slicedToArray(_useState, 2),
    addressOptions = _useState2[0],
    setAddressOptions = _useState2[1];
  const _useState3 = (0, _react.useState)(value),
    _useState4 = _slicedToArray(_useState3, 2),
    addressValue = _useState4[0],
    setAddressValue = _useState4[1];
  const _useState5 = (0, _react.useState)(''),
    _useState6 = _slicedToArray(_useState5, 2),
    input = _useState6[0],
    setInput = _useState6[1];
  const _useState7 = (0, _react.useState)(null),
    _useState8 = _slicedToArray(_useState7, 2),
    places = _useState8[0],
    setPlaces = _useState8[1];
  const session = (0, _react.useRef)(null);
  const selectionVersion = (0, _react.useRef)(0);
  (0, _react.useEffect)(() => {
    setAddressValue(value);
    return () => {
      selectionVersion.current += 1;
    };
  }, [value]);
  (0, _react.useEffect)(() => {
    let active = true;
    setPlaces(null);
    (0, _places.loadPlaces)(apiKey).then(library => {
      if (active) setPlaces(library);
    }, error => {
      if (active) console.error(error);
    });
    return () => {
      active = false;
    };
  }, [apiKey]);
  const fetchSuggestions = (0, _react.useMemo)(() => (0, _lodash.default)((autocomplete, request, receive, reportError) => {
    autocomplete.fetchAutocompleteSuggestions(request).then(_ref6 => {
      let suggestions = _ref6.suggestions;
      receive(suggestions.flatMap(_ref7 => {
        let placePrediction = _ref7.placePrediction;
        return placePrediction ? [(0, _places.toPlaceOption)(placePrediction)] : [];
      }));
    }).catch(reportError);
  }, 200), []);
  (0, _react.useEffect)(() => () => fetchSuggestions.cancel(), [fetchSuggestions]);
  (0, _react.useEffect)(() => {
    var _session$current, _requestOptions$sessi;
    if (!places || !input.trim()) {
      fetchSuggestions.cancel();
      setAddressOptions([]);
      return undefined;
    }
    let active = true;
    (_session$current = session.current) !== null && _session$current !== void 0 ? _session$current : session.current = (_requestOptions$sessi = requestOptions.sessionToken) !== null && _requestOptions$sessi !== void 0 ? _requestOptions$sessi : new places.AutocompleteSessionToken();
    const request = (0, _places.getAutocompleteRequest)(requestOptions, input, session.current);
    fetchSuggestions(places.AutocompleteSuggestion, request, options => {
      if (active) setAddressOptions(options);
    }, error => {
      if (active) {
        setAddressOptions([]);
        console.error(error);
      }
    });
    return () => {
      active = false;
    };
  }, [fetchSuggestions, input, places, requestOptions]);
  const selectAddress = async (event, option, reason) => {
    const version = ++selectionVersion.current;
    session.current = null;
    setInput('');
    if (!option) {
      setAddressValue(null);
      onChange(event, null, reason);
      return;
    }
    if (!places || !option.place_id) return;
    try {
      var _option$prediction$to, _option$prediction;
      // toPlace() carries the prediction's session token into its first details request.
      const place = (_option$prediction$to = (_option$prediction = option.prediction) === null || _option$prediction === void 0 ? void 0 : _option$prediction.toPlace()) !== null && _option$prediction$to !== void 0 ? _option$prediction$to : new places.Place({
        id: option.place_id
      });
      await place.fetchFields({
        fields: (0, _places.getDetailFields)(fields)
      });
      if (version === selectionVersion.current) {
        const address = (0, _places.toAddressValue)(option, place);
        setAddressValue(address);
        onChange(event, address, reason);
      }
    } catch (error) {
      if (version === selectionVersion.current) console.error(error);
    }
  };
  const searchAddress = (event, text, reason) => {
    if (reason === 'input') {
      selectionVersion.current += 1;
      setInput(text);
    } else {
      setInput('');
    }
    if (!text.trim() || reason === 'blur') session.current = null;
    onInputChange === null || onInputChange === void 0 || onInputChange(event, text, reason);
  };
  const options = addressValue ? [addressValue, ...addressOptions.filter(option => !isOptionEqualToValue(option, addressValue))] : addressOptions;
  return /*#__PURE__*/_react.default.createElement(_material.Autocomplete, _extends({
    autoComplete: true,
    filterOptions: filterOptions,
    filterSelectedOptions: true,
    fullWidth: true,
    getOptionKey: getOptionKey,
    getOptionLabel: getOptionLabel,
    includeInputInList: true,
    isOptionEqualToValue: isOptionEqualToValue,
    onChange: selectAddress,
    onInputChange: searchAddress,
    options: options,
    renderInput: renderInput !== null && renderInput !== void 0 ? renderInput : params => /*#__PURE__*/_react.default.createElement(_material.TextField, _extends({}, params, {
      fullWidth: true,
      label: label
    })),
    renderOption: renderOption,
    slots: _objectSpread({
      paper: SuggestionPaper
    }, slots),
    value: addressValue
  }, rest));
};
var _default = exports.default = AddressAutocomplete;