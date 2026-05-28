System.register(["jimu-core","jimu-ui/advanced/setting-components","jimu-ui/advanced/data-source-selector"], function(__WEBPACK_DYNAMIC_EXPORT__, __system_context__) {
	var __WEBPACK_EXTERNAL_MODULE_jimu_core__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_setting_components__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_data_source_selector__ = {};
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_core__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_setting_components__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_data_source_selector__, "__esModule", { value: true });
	return {
		setters: [
			function(module) {
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_core__[key] = module[key];
				});
			},
			function(module) {
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_setting_components__[key] = module[key];
				});
			},
			function(module) {
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_data_source_selector__[key] = module[key];
				});
			}
		],
		execute: function() {
			__WEBPACK_DYNAMIC_EXPORT__(
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "jimu-core":
/*!****************************!*\
  !*** external "jimu-core" ***!
  \****************************/
/***/ ((module) => {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_core__;

/***/ }),

/***/ "jimu-ui/advanced/data-source-selector":
/*!********************************************************!*\
  !*** external "jimu-ui/advanced/data-source-selector" ***!
  \********************************************************/
/***/ ((module) => {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_data_source_selector__;

/***/ }),

/***/ "jimu-ui/advanced/setting-components":
/*!******************************************************!*\
  !*** external "jimu-ui/advanced/setting-components" ***!
  \******************************************************/
/***/ ((module) => {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_setting_components__;

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		__webpack_require__.p = "";
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other entry modules.
(() => {
/*!******************************************!*\
  !*** ./jimu-core/lib/set-public-path.ts ***!
  \******************************************/
/**
 * Webpack will replace __webpack_public_path__ with __webpack_require__.p to set the public path dynamically.
 * The reason why we can't set the publicPath in webpack config is: we change the publicPath when download.
 * */
__webpack_require__.p = window.jimuConfig.baseUrl;

})();

// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
/*!*******************************************************************************************************!*\
  !*** ./your-extensions/widgets/chartWidget-v1.17/src/message-actions/filter-data-records-setting.tsx ***!
  \*******************************************************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jimu-ui/advanced/setting-components */ "jimu-ui/advanced/setting-components");
/* harmony import */ var jimu_ui_advanced_data_source_selector__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! jimu-ui/advanced/data-source-selector */ "jimu-ui/advanced/data-source-selector");
/** @jsx jsx */



const DSTypes = (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.Immutable)([jimu_core__WEBPACK_IMPORTED_MODULE_0__.AllDataSourceTypes.FeatureLayer]);
const FilterDrillDownSetting = (props) => {
    var _a;
    const { widgetId, messageWidgetId, config, onSettingChange, actionId, useDataSources } = props;
    const cfg = (config === null || config === void 0 ? void 0 : config.asMutable)
        ? config.asMutable({ deep: true })
        : (_a = Object.assign({}, config)) !== null && _a !== void 0 ? _a : {};
    // ── helper ──────────────────────────────────────────────────────────────────
    const notifyChange = (patch) => {
        onSettingChange({
            actionId,
            config: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.Immutable)(Object.assign(Object.assign({}, cfg), patch)),
            useDataSources: cfg.actionUseDataSource ? [cfg.actionUseDataSource] : [],
        });
    };
    // ── Trigger (source) data source fields ────────────────────────────────────
    const triggerDSIds = jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.useMemo(() => {
        var _a;
        // The message comes from the messageWidgetId widget — get its output data source
        if (!messageWidgetId)
            return [];
        const appConfig = (_a = window.__widgetsInfo) === null || _a === void 0 ? void 0 : _a[messageWidgetId];
        void appConfig; // suppress unused warning
        return [];
    }, [messageWidgetId]);
    // ── Action (target) data source ────────────────────────────────────────────
    const handleTargetDSChange = (selectedDS) => {
        var _a;
        const ds = (_a = selectedDS === null || selectedDS === void 0 ? void 0 : selectedDS[0]) !== null && _a !== void 0 ? _a : null;
        notifyChange({ actionUseDataSource: ds });
    };
    // ── Trigger field ──────────────────────────────────────────────────────────
    const handleTriggerFieldChange = (fields) => {
        var _a, _b;
        notifyChange({ triggerFieldName: (_b = (_a = fields === null || fields === void 0 ? void 0 : fields[0]) === null || _a === void 0 ? void 0 : _a.jimuName) !== null && _b !== void 0 ? _b : '' });
    };
    // ── Action field ───────────────────────────────────────────────────────────
    const handleActionFieldChange = (fields) => {
        var _a, _b;
        notifyChange({ actionFieldName: (_b = (_a = fields === null || fields === void 0 ? void 0 : fields[0]) === null || _a === void 0 ? void 0 : _a.jimuName) !== null && _b !== void 0 ? _b : '' });
    };
    const actionDS = cfg.actionUseDataSource
        ? jimu_core__WEBPACK_IMPORTED_MODULE_0__.DataSourceManager.getInstance().getDataSource(cfg.actionUseDataSource.dataSourceId)
        : null;
    return ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: { padding: '8px 0' } },
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_1__.SettingSection, { title: 'Source de donn\u00E9es cible (Chart 2)' },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_1__.SettingRow, null,
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_data_source_selector__WEBPACK_IMPORTED_MODULE_2__.DataSourceSelector, { types: DSTypes, mustUseDataSource: true, widgetId: widgetId, onChange: handleTargetDSChange, useDataSources: cfg.actionUseDataSource ? (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.Immutable)([cfg.actionUseDataSource]) : (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.Immutable)([]) }))),
        cfg.actionUseDataSource && ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_1__.SettingSection, { title: 'Mapping des champs' },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_1__.SettingRow, { label: 'Champ d\u00E9clencheur (Chart 1)' },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_data_source_selector__WEBPACK_IMPORTED_MODULE_2__.FieldSelector, { useDataSources: (useDataSources === null || useDataSources === void 0 ? void 0 : useDataSources.length) ? useDataSources : (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.Immutable)([]), onChange: handleTriggerFieldChange, selectedFields: cfg.triggerFieldName
                        ? (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.Immutable)([cfg.triggerFieldName])
                        : (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.Immutable)([]), isMultiple: false, isSearchInputShown: true })),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_1__.SettingRow, { label: 'Champ filtre (Chart 2)' },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_data_source_selector__WEBPACK_IMPORTED_MODULE_2__.FieldSelector, { useDataSources: (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.Immutable)([cfg.actionUseDataSource]), onChange: handleActionFieldChange, selectedFields: cfg.actionFieldName
                        ? (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.Immutable)([cfg.actionFieldName])
                        : (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.Immutable)([]), isMultiple: false, isSearchInputShown: true })))),
        cfg.triggerFieldName && cfg.actionFieldName && ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_1__.SettingSection, null,
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_1__.SettingRow, null,
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { css: { fontSize: '11px', color: '#555', lineHeight: '1.4' } },
                    "Filtre appliqu\u00E9 :",
                    ' ',
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", { css: { background: '#f0f0f0', padding: '1px 4px', borderRadius: '3px' } },
                        cfg.actionFieldName,
                        " IN (valeurs s\u00E9lectionn\u00E9es de ",
                        cfg.triggerFieldName,
                        ")")))))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (FilterDrillDownSetting);

})();

/******/ 	return __webpack_exports__;
/******/ })()

			);
		}
	};
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9jaGFydFdpZGdldC12MS4xNy9kaXN0L21lc3NhZ2UtYWN0aW9ucy9maWx0ZXItZGF0YS1yZWNvcmRzLXNldHRpbmcuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBOzs7Ozs7Ozs7OztBQ0FBOzs7Ozs7Ozs7OztBQ0FBOzs7Ozs7VUNBQTtVQUNBOztVQUVBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBOztVQUVBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBOzs7OztXQ3RCQTtXQUNBO1dBQ0E7V0FDQTtXQUNBLHlDQUF5Qyx3Q0FBd0M7V0FDakY7V0FDQTtXQUNBOzs7OztXQ1BBOzs7OztXQ0FBO1dBQ0E7V0FDQTtXQUNBLHVEQUF1RCxpQkFBaUI7V0FDeEU7V0FDQSxnREFBZ0QsYUFBYTtXQUM3RDs7Ozs7V0NOQTs7Ozs7Ozs7OztBQ0FBOzs7S0FHSztBQUNMLHFCQUF1QixHQUFHLE1BQU0sQ0FBQyxVQUFVLENBQUMsT0FBTzs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNKbkQsZUFBZTtBQVVHO0FBQzhEO0FBQ1M7QUFHekYsTUFBTSxPQUFPLEdBQUcsb0RBQVMsQ0FBQyxDQUFDLHlEQUFrQixDQUFDLFlBQVksQ0FBQyxDQUFDO0FBRTVELE1BQU0sc0JBQXNCLEdBQUcsQ0FBQyxLQUFrRCxFQUFzQixFQUFFOztJQUN4RyxNQUFNLEVBQUUsUUFBUSxFQUFFLGVBQWUsRUFBRSxNQUFNLEVBQUUsZUFBZSxFQUFFLFFBQVEsRUFBRSxjQUFjLEVBQUUsR0FBRyxLQUFLO0lBRTlGLE1BQU0sR0FBRyxHQUEwQixPQUFNLGFBQU4sTUFBTSx1QkFBTixNQUFNLENBQUUsU0FBUztRQUNsRCxDQUFDLENBQUUsTUFBYyxDQUFDLFNBQVMsQ0FBQyxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsQ0FBQztRQUMzQyxDQUFDLENBQUMsd0JBQU0sTUFBYyxvQ0FBTSxFQUFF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dC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LWNvcmVcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImppbXUtdWkvYWR2YW5jZWQvZGF0YS1zb3VyY2Utc2VsZWN0b3JcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImppbXUtdWkvYWR2YW5jZWQvc2V0dGluZy1jb21wb25lbnRzXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL2Jvb3RzdHJhcCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9kZWZpbmUgcHJvcGVydHkgZ2V0dGVycyIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9oYXNPd25Qcm9wZXJ0eSBzaG9ydGhhbmQiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvbWFrZSBuYW1lc3BhY2Ugb2JqZWN0Iiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL3B1YmxpY1BhdGgiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL2ppbXUtY29yZS9saWIvc2V0LXB1YmxpYy1wYXRoLnRzIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9jaGFydFdpZGdldC12MS4xNy9zcmMvbWVzc2FnZS1hY3Rpb25zL2ZpbHRlci1kYXRhLXJlY29yZHMtc2V0dGluZy50c3giXSwic291cmNlc0NvbnRlbnQiOlsibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2ppbXVfY29yZV9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9qaW11X3VpX2FkdmFuY2VkX2RhdGFfc291cmNlX3NlbGVjdG9yX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2ppbXVfdWlfYWR2YW5jZWRfc2V0dGluZ19jb21wb25lbnRzX187IiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHQvLyBubyBtb2R1bGUuaWQgbmVlZGVkXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsIi8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb25zIGZvciBoYXJtb255IGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uZCA9IChleHBvcnRzLCBkZWZpbml0aW9uKSA9PiB7XG5cdGZvcih2YXIga2V5IGluIGRlZmluaXRpb24pIHtcblx0XHRpZihfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZGVmaW5pdGlvbiwga2V5KSAmJiAhX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIGtleSkpIHtcblx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBrZXksIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBkZWZpbml0aW9uW2tleV0gfSk7XG5cdFx0fVxuXHR9XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ubyA9IChvYmosIHByb3ApID0+IChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqLCBwcm9wKSkiLCIvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSAoZXhwb3J0cykgPT4ge1xuXHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcblx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcblx0fVxuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xufTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLnAgPSBcIlwiOyIsIi8qKlxyXG4gKiBXZWJwYWNrIHdpbGwgcmVwbGFjZSBfX3dlYnBhY2tfcHVibGljX3BhdGhfXyB3aXRoIF9fd2VicGFja19yZXF1aXJlX18ucCB0byBzZXQgdGhlIHB1YmxpYyBwYXRoIGR5bmFtaWNhbGx5LlxyXG4gKiBUaGUgcmVhc29uIHdoeSB3ZSBjYW4ndCBzZXQgdGhlIHB1YmxpY1BhdGggaW4gd2VicGFjayBjb25maWcgaXM6IHdlIGNoYW5nZSB0aGUgcHVibGljUGF0aCB3aGVuIGRvd25sb2FkLlxyXG4gKiAqL1xyXG5fX3dlYnBhY2tfcHVibGljX3BhdGhfXyA9IHdpbmRvdy5qaW11Q29uZmlnLmJhc2VVcmxcclxuIiwiLyoqIEBqc3gganN4ICovXG5pbXBvcnQge1xuICBSZWFjdCxcbiAganN4LFxuICB0eXBlIEFjdGlvblNldHRpbmdQcm9wcyxcbiAgSW1tdXRhYmxlLFxuICBEYXRhU291cmNlTWFuYWdlcixcbiAgdHlwZSBVc2VEYXRhU291cmNlLFxuICB0eXBlIElNRmllbGRTY2hlbWEsXG4gIEFsbERhdGFTb3VyY2VUeXBlcyxcbn0gZnJvbSAnamltdS1jb3JlJ1xuaW1wb3J0IHsgU2V0dGluZ1JvdywgU2V0dGluZ1NlY3Rpb24gfSBmcm9tICdqaW11LXVpL2FkdmFuY2VkL3NldHRpbmctY29tcG9uZW50cydcbmltcG9ydCB7IERhdGFTb3VyY2VTZWxlY3RvciwgRmllbGRTZWxlY3RvciB9IGZyb20gJ2ppbXUtdWkvYWR2YW5jZWQvZGF0YS1zb3VyY2Utc2VsZWN0b3InXG5pbXBvcnQgdHlwZSB7IElNRmlsdGVyRHJpbGxEb3duQ29uZmlnLCBGaWx0ZXJEcmlsbERvd25Db25maWcgfSBmcm9tICcuL2ZpbHRlci1kYXRhLXJlY29yZHMnXG5cbmNvbnN0IERTVHlwZXMgPSBJbW11dGFibGUoW0FsbERhdGFTb3VyY2VUeXBlcy5GZWF0dXJlTGF5ZXJdKVxuXG5jb25zdCBGaWx0ZXJEcmlsbERvd25TZXR0aW5nID0gKHByb3BzOiBBY3Rpb25TZXR0aW5nUHJvcHM8SU1GaWx0ZXJEcmlsbERvd25Db25maWc+KTogUmVhY3QuUmVhY3RFbGVtZW50ID0+IHtcbiAgY29uc3QgeyB3aWRnZXRJZCwgbWVzc2FnZVdpZGdldElkLCBjb25maWcsIG9uU2V0dGluZ0NoYW5nZSwgYWN0aW9uSWQsIHVzZURhdGFTb3VyY2VzIH0gPSBwcm9wc1xuXG4gIGNvbnN0IGNmZzogRmlsdGVyRHJpbGxEb3duQ29uZmlnID0gY29uZmlnPy5hc011dGFibGVcbiAgICA/IChjb25maWcgYXMgYW55KS5hc011dGFibGUoeyBkZWVwOiB0cnVlIH0pXG4gICAgOiB7IC4uLihjb25maWcgYXMgYW55KSB9ID8/IHt9XG5cbiAgLy8g4pSA4pSAIGhlbHBlciDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbiAgY29uc3Qgbm90aWZ5Q2hhbmdlID0gKHBhdGNoOiBQYXJ0aWFsPEZpbHRlckRyaWxsRG93bkNvbmZpZz4pID0+IHtcbiAgICBvblNldHRpbmdDaGFuZ2Uoe1xuICAgICAgYWN0aW9uSWQsXG4gICAgICBjb25maWc6IEltbXV0YWJsZSh7IC4uLmNmZywgLi4ucGF0Y2ggfSksXG4gICAgICB1c2VEYXRhU291cmNlczogY2ZnLmFjdGlvblVzZURhdGFTb3VyY2UgPyBbY2ZnLmFjdGlvblVzZURhdGFTb3VyY2VdIDogW10sXG4gICAgfSlcbiAgfVxuXG4gIC8vIOKUgOKUgCBUcmlnZ2VyIChzb3VyY2UpIGRhdGEgc291cmNlIGZpZWxkcyDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbiAgY29uc3QgdHJpZ2dlckRTSWRzID0gUmVhY3QudXNlTWVtbygoKSA9PiB7XG4gICAgLy8gVGhlIG1lc3NhZ2UgY29tZXMgZnJvbSB0aGUgbWVzc2FnZVdpZGdldElkIHdpZGdldCDigJQgZ2V0IGl0cyBvdXRwdXQgZGF0YSBzb3VyY2VcbiAgICBpZiAoIW1lc3NhZ2VXaWRnZXRJZCkgcmV0dXJuIFtdXG4gICAgY29uc3QgYXBwQ29uZmlnID0gKHdpbmRvdyBhcyBhbnkpLl9fd2lkZ2V0c0luZm8/LlttZXNzYWdlV2lkZ2V0SWRdXG4gICAgdm9pZCBhcHBDb25maWcgLy8gc3VwcHJlc3MgdW51c2VkIHdhcm5pbmdcbiAgICByZXR1cm4gW11cbiAgfSwgW21lc3NhZ2VXaWRnZXRJZF0pXG5cbiAgLy8g4pSA4pSAIEFjdGlvbiAodGFyZ2V0KSBkYXRhIHNvdXJjZSDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbiAgY29uc3QgaGFuZGxlVGFyZ2V0RFNDaGFuZ2UgPSAoc2VsZWN0ZWREUzogVXNlRGF0YVNvdXJjZVtdKSA9PiB7XG4gICAgY29uc3QgZHMgPSBzZWxlY3RlZERTPy5bMF0gPz8gbnVsbFxuICAgIG5vdGlmeUNoYW5nZSh7IGFjdGlvblVzZURhdGFTb3VyY2U6IGRzIH0pXG4gIH1cblxuICAvLyDilIDilIAgVHJpZ2dlciBmaWVsZCDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbiAgY29uc3QgaGFuZGxlVHJpZ2dlckZpZWxkQ2hhbmdlID0gKGZpZWxkczogSU1GaWVsZFNjaGVtYVtdKSA9PiB7XG4gICAgbm90aWZ5Q2hhbmdlKHsgdHJpZ2dlckZpZWxkTmFtZTogZmllbGRzPy5bMF0/LmppbXVOYW1lID8/ICcnIH0pXG4gIH1cblxuICAvLyDilIDilIAgQWN0aW9uIGZpZWxkIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuICBjb25zdCBoYW5kbGVBY3Rpb25GaWVsZENoYW5nZSA9IChmaWVsZHM6IElNRmllbGRTY2hlbWFbXSkgPT4ge1xuICAgIG5vdGlmeUNoYW5nZSh7IGFjdGlvbkZpZWxkTmFtZTogZmllbGRzPy5bMF0/LmppbXVOYW1lID8/ICcnIH0pXG4gIH1cblxuICBjb25zdCBhY3Rpb25EUyA9IGNmZy5hY3Rpb25Vc2VEYXRhU291cmNlXG4gICAgPyBEYXRhU291cmNlTWFuYWdlci5nZXRJbnN0YW5jZSgpLmdldERhdGFTb3VyY2UoY2ZnLmFjdGlvblVzZURhdGFTb3VyY2UuZGF0YVNvdXJjZUlkKVxuICAgIDogbnVsbFxuXG4gIHJldHVybiAoXG4gICAgPGRpdiBjc3M9e3sgcGFkZGluZzogJzhweCAwJyB9fT5cbiAgICAgIHsvKiBUYXJnZXQgZGF0YSBzb3VyY2UgKi99XG4gICAgICA8U2V0dGluZ1NlY3Rpb24gdGl0bGU9J1NvdXJjZSBkZSBkb25uw6llcyBjaWJsZSAoQ2hhcnQgMiknPlxuICAgICAgICA8U2V0dGluZ1Jvdz5cbiAgICAgICAgICA8RGF0YVNvdXJjZVNlbGVjdG9yXG4gICAgICAgICAgICB0eXBlcz17RFNUeXBlc31cbiAgICAgICAgICAgIG11c3RVc2VEYXRhU291cmNlXG4gICAgICAgICAgICB3aWRnZXRJZD17d2lkZ2V0SWR9XG4gICAgICAgICAgICBvbkNoYW5nZT17aGFuZGxlVGFyZ2V0RFNDaGFuZ2V9XG4gICAgICAgICAgICB1c2VEYXRhU291cmNlcz17Y2ZnLmFjdGlvblVzZURhdGFTb3VyY2UgPyBJbW11dGFibGUoW2NmZy5hY3Rpb25Vc2VEYXRhU291cmNlXSkgOiBJbW11dGFibGUoW10pfVxuICAgICAgICAgIC8+XG4gICAgICAgIDwvU2V0dGluZ1Jvdz5cbiAgICAgIDwvU2V0dGluZ1NlY3Rpb24+XG5cbiAgICAgIHsvKiBGaWVsZCBtYXBwaW5nICovfVxuICAgICAge2NmZy5hY3Rpb25Vc2VEYXRhU291cmNlICYmIChcbiAgICAgICAgPFNldHRpbmdTZWN0aW9uIHRpdGxlPSdNYXBwaW5nIGRlcyBjaGFtcHMnPlxuICAgICAgICAgIHsvKiBUcmlnZ2VyIGZpZWxkIOKAlCBjb21lcyBmcm9tIHRoZSBzb3VyY2UgY2hhcnQncyBhZ2dyZWdhdGVkIHJlY29yZHMgKi99XG4gICAgICAgICAgPFNldHRpbmdSb3cgbGFiZWw9J0NoYW1wIGTDqWNsZW5jaGV1ciAoQ2hhcnQgMSknPlxuICAgICAgICAgICAgPEZpZWxkU2VsZWN0b3JcbiAgICAgICAgICAgICAgdXNlRGF0YVNvdXJjZXM9e3VzZURhdGFTb3VyY2VzPy5sZW5ndGggPyB1c2VEYXRhU291cmNlcyA6IEltbXV0YWJsZShbXSl9XG4gICAgICAgICAgICAgIG9uQ2hhbmdlPXtoYW5kbGVUcmlnZ2VyRmllbGRDaGFuZ2V9XG4gICAgICAgICAgICAgIHNlbGVjdGVkRmllbGRzPXtcbiAgICAgICAgICAgICAgICBjZmcudHJpZ2dlckZpZWxkTmFtZVxuICAgICAgICAgICAgICAgICAgPyBJbW11dGFibGUoW2NmZy50cmlnZ2VyRmllbGROYW1lXSlcbiAgICAgICAgICAgICAgICAgIDogSW1tdXRhYmxlKFtdKVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIGlzTXVsdGlwbGU9e2ZhbHNlfVxuICAgICAgICAgICAgICBpc1NlYXJjaElucHV0U2hvd25cbiAgICAgICAgICAgIC8+XG4gICAgICAgICAgPC9TZXR0aW5nUm93PlxuXG4gICAgICAgICAgey8qIEFjdGlvbiBmaWVsZCDigJQgZmllbGQgaW4gQ2hhcnQgMidzIGRhdGEgc291cmNlIHRvIGZpbHRlciBieSAqL31cbiAgICAgICAgICA8U2V0dGluZ1JvdyBsYWJlbD0nQ2hhbXAgZmlsdHJlIChDaGFydCAyKSc+XG4gICAgICAgICAgICA8RmllbGRTZWxlY3RvclxuICAgICAgICAgICAgICB1c2VEYXRhU291cmNlcz17SW1tdXRhYmxlKFtjZmcuYWN0aW9uVXNlRGF0YVNvdXJjZV0pfVxuICAgICAgICAgICAgICBvbkNoYW5nZT17aGFuZGxlQWN0aW9uRmllbGRDaGFuZ2V9XG4gICAgICAgICAgICAgIHNlbGVjdGVkRmllbGRzPXtcbiAgICAgICAgICAgICAgICBjZmcuYWN0aW9uRmllbGROYW1lXG4gICAgICAgICAgICAgICAgICA/IEltbXV0YWJsZShbY2ZnLmFjdGlvbkZpZWxkTmFtZV0pXG4gICAgICAgICAgICAgICAgICA6IEltbXV0YWJsZShbXSlcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBpc011bHRpcGxlPXtmYWxzZX1cbiAgICAgICAgICAgICAgaXNTZWFyY2hJbnB1dFNob3duXG4gICAgICAgICAgICAvPlxuICAgICAgICAgIDwvU2V0dGluZ1Jvdz5cbiAgICAgICAgPC9TZXR0aW5nU2VjdGlvbj5cbiAgICAgICl9XG5cbiAgICAgIHsvKiBTdW1tYXJ5ICovfVxuICAgICAge2NmZy50cmlnZ2VyRmllbGROYW1lICYmIGNmZy5hY3Rpb25GaWVsZE5hbWUgJiYgKFxuICAgICAgICA8U2V0dGluZ1NlY3Rpb24+XG4gICAgICAgICAgPFNldHRpbmdSb3c+XG4gICAgICAgICAgICA8ZGl2IGNzcz17eyBmb250U2l6ZTogJzExcHgnLCBjb2xvcjogJyM1NTUnLCBsaW5lSGVpZ2h0OiAnMS40JyB9fT5cbiAgICAgICAgICAgICAgRmlsdHJlIGFwcGxpcXXDqSA6eycgJ31cbiAgICAgICAgICAgICAgPGNvZGUgY3NzPXt7IGJhY2tncm91bmQ6ICcjZjBmMGYwJywgcGFkZGluZzogJzFweCA0cHgnLCBib3JkZXJSYWRpdXM6ICczcHgnIH19PlxuICAgICAgICAgICAgICAgIHtjZmcuYWN0aW9uRmllbGROYW1lfSBJTiAodmFsZXVycyBzw6lsZWN0aW9ubsOpZXMgZGUge2NmZy50cmlnZ2VyRmllbGROYW1lfSlcbiAgICAgICAgICAgICAgPC9jb2RlPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9TZXR0aW5nUm93PlxuICAgICAgICA8L1NldHRpbmdTZWN0aW9uPlxuICAgICAgKX1cbiAgICA8L2Rpdj5cbiAgKVxufVxuXG5leHBvcnQgZGVmYXVsdCBGaWx0ZXJEcmlsbERvd25TZXR0aW5nXG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=