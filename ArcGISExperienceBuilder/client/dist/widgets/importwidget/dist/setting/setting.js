System.register(["jimu-core/react","jimu-ui","jimu-ui/advanced/setting-components"], function(__WEBPACK_DYNAMIC_EXPORT__, __system_context__) {
	var __WEBPACK_EXTERNAL_MODULE_react__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_ui__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_setting_components__ = {};
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_react__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_ui__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_setting_components__, "__esModule", { value: true });
	return {
		setters: [
			function(module) {
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_react__[key] = module[key];
				});
			},
			function(module) {
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_ui__[key] = module[key];
				});
			},
			function(module) {
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_setting_components__[key] = module[key];
				});
			}
		],
		execute: function() {
			__WEBPACK_DYNAMIC_EXPORT__(
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "react":
/*!**********************************!*\
  !*** external "jimu-core/react" ***!
  \**********************************/
/***/ ((module) => {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_react__;

/***/ }),

/***/ "jimu-ui":
/*!**************************!*\
  !*** external "jimu-ui" ***!
  \**************************/
/***/ ((module) => {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_ui__;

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
/*!**********************************************************************!*\
  !*** ./your-extensions/widgets/importwidget/src/setting/setting.tsx ***!
  \**********************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __set_webpack_public_path__: () => (/* binding */ __set_webpack_public_path__),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var jimu_ui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jimu-ui */ "jimu-ui");
/* harmony import */ var jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! jimu-ui/advanced/setting-components */ "jimu-ui/advanced/setting-components");



const Setting = (props) => {
    var _a, _b;
    const onBatchSizeChange = (value) => {
        props.onSettingChange({
            id: props.id,
            config: props.config.set('batchSize', value)
        });
    };
    const onMaxFileSizeChange = (value) => {
        props.onSettingChange({
            id: props.id,
            config: props.config.set('maxFileSize', value)
        });
    };
    const onMapWidgetSelected = (useMapWidgetIds) => {
        props.onSettingChange({
            id: props.id,
            config: props.config.set('useMapWidgetIds', useMapWidgetIds)
        });
    };
    return (react__WEBPACK_IMPORTED_MODULE_0__["default"].createElement("div", { className: "widget-setting p-3" },
        react__WEBPACK_IMPORTED_MODULE_0__["default"].createElement("div", { className: "mb-4" },
            react__WEBPACK_IMPORTED_MODULE_0__["default"].createElement("h5", null, "Configuration Import"),
            react__WEBPACK_IMPORTED_MODULE_0__["default"].createElement("p", { className: "text-muted" }, "Les URLs des services sont pr\u00E9configur\u00E9es pour l'environnement AMEE Recette.")),
        react__WEBPACK_IMPORTED_MODULE_0__["default"].createElement("hr", { className: "my-3" }),
        react__WEBPACK_IMPORTED_MODULE_0__["default"].createElement("div", { className: "mb-4" },
            react__WEBPACK_IMPORTED_MODULE_0__["default"].createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Label, { className: "font-weight-bold" }, "S\u00E9lectionner une carte"),
            react__WEBPACK_IMPORTED_MODULE_0__["default"].createElement(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.MapWidgetSelector, { onSelect: onMapWidgetSelected, useMapWidgetIds: props.config.useMapWidgetIds }),
            react__WEBPACK_IMPORTED_MODULE_0__["default"].createElement("small", { className: "text-muted" }, "Choisissez la carte li\u00E9e \u00E0 ce widget.")),
        react__WEBPACK_IMPORTED_MODULE_0__["default"].createElement("hr", { className: "my-3" }),
        react__WEBPACK_IMPORTED_MODULE_0__["default"].createElement("div", { className: "mb-3" },
            react__WEBPACK_IMPORTED_MODULE_0__["default"].createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Label, { className: "font-weight-bold" }, "Taille du batch"),
            react__WEBPACK_IMPORTED_MODULE_0__["default"].createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.NumericInput, { value: (_a = props.config.batchSize) !== null && _a !== void 0 ? _a : 100, onChange: onBatchSizeChange, min: 10, max: 1000, step: 10, className: "w-100" }),
            react__WEBPACK_IMPORTED_MODULE_0__["default"].createElement("small", { className: "text-muted" }, "Nombre de features \u00E0 importer par batch (d\u00E9faut: 100)")),
        react__WEBPACK_IMPORTED_MODULE_0__["default"].createElement("div", { className: "mb-3" },
            react__WEBPACK_IMPORTED_MODULE_0__["default"].createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Label, { className: "font-weight-bold" }, "Taille maximale du fichier (MB)"),
            react__WEBPACK_IMPORTED_MODULE_0__["default"].createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.NumericInput, { value: (_b = props.config.maxFileSize) !== null && _b !== void 0 ? _b : 10, onChange: onMaxFileSizeChange, min: 1, max: 100, step: 1, className: "w-100" }),
            react__WEBPACK_IMPORTED_MODULE_0__["default"].createElement("small", { className: "text-muted" }, "Taille maximale accept\u00E9e pour les fichiers Excel")),
        react__WEBPACK_IMPORTED_MODULE_0__["default"].createElement("hr", { className: "my-3" }),
        react__WEBPACK_IMPORTED_MODULE_0__["default"].createElement("div", { className: "mb-3" },
            react__WEBPACK_IMPORTED_MODULE_0__["default"].createElement("h6", null, "Services Configur\u00E9s :"),
            react__WEBPACK_IMPORTED_MODULE_0__["default"].createElement("ul", { className: "text-muted", style: { fontSize: '12px' } },
                react__WEBPACK_IMPORTED_MODULE_0__["default"].createElement("li", null, "Donn\u00E9e : FeatureServer/3"),
                react__WEBPACK_IMPORTED_MODULE_0__["default"].createElement("li", null, "Secteur : FeatureServer/5"),
                react__WEBPACK_IMPORTED_MODULE_0__["default"].createElement("li", null, "Sous-Secteur : FeatureServer/7"),
                react__WEBPACK_IMPORTED_MODULE_0__["default"].createElement("li", null, "Vecteur \u00C9nerg\u00E9tique : FeatureServer/10"),
                react__WEBPACK_IMPORTED_MODULE_0__["default"].createElement("li", null, "Valeurs Indicateur : FeatureServer/9")))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Setting);
function __set_webpack_public_path__(url) { __webpack_require__.p = url; }

})();

/******/ 	return __webpack_exports__;
/******/ })()

			);
		}
	};
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9pbXBvcnR3aWRnZXQvZGlzdC9zZXR0aW5nL3NldHRpbmcuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBOzs7Ozs7Ozs7OztBQ0FBOzs7Ozs7Ozs7OztBQ0FBOzs7Ozs7VUNBQTtVQUNBOztVQUVBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBOztVQUVBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBOzs7OztXQ3RCQTtXQUNBO1dBQ0E7V0FDQTtXQUNBLHlDQUF5Qyx3Q0FBd0M7V0FDakY7V0FDQTtXQUNBOzs7OztXQ1BBOzs7OztXQ0FBO1dBQ0E7V0FDQTtXQUNBLHVEQUF1RCxpQkFBaUI7V0FDeEU7V0FDQSxnREFBZ0QsYUFBYTtXQUM3RDs7Ozs7V0NOQTs7Ozs7Ozs7OztBQ0FBOzs7S0FHSztBQUNMLHFCQUF1QixHQUFHLE1BQU0sQ0FBQyxVQUFVLENBQUMsT0FBTzs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDSjFCO0FBRW9CO0FBQzBCO0FBR3ZFLE1BQU0sT0FBTyxHQUFHLENBQUMsS0FBc0MsRUFBRSxFQUFFOztJQUV6RCxNQUFNLGlCQUFpQixHQUFHLENBQUMsS0FBYSxFQUFFLEVBQUU7UUFDMUMsS0FBSyxDQUFDLGVBQWUsQ0FBQztZQUNwQixFQUFFLEVBQUUsS0FBSyxDQUFDLEVBQUU7WUFDWixNQUFNLEVBQUUsS0FBSyxDQUFDLE1BQU0sQ0FBQyxHQUFHLENBQUMsV0FBVyxFQUFFLEtBQUssQ0FBQztTQUM3QyxDQUFDO0lBQ0osQ0FBQztJQUVELE1BQU0sbUJBQW1CLEdBQUcsQ0FBQyxLQUFhLEVBQUUsRUFBRTtRQUM1QyxLQUFLLENBQUMsZUFBZSxDQUFDO1lBQ3BCLEVBQUUsRUFBRSxLQUFLLENBQUMsRUFBRTtZQUNaLE1BQU0sRUFBRSxLQUFLLENBQUMsTUFBTSxDQUFDLEdBQUcsQ0FBQyxhQUFhLEVBQUUsS0FBSyxDQUFDO1NBQy9DLENBQUM7SUFDSixDQUFDO0lBRUQsTUFBTSxtQkFBbUIsR0FBRyxDQUFDLGVBQXlCLEVBQUUsRUFBRTtRQUN4RCxLQUFLLENBQUMsZUFBZSxDQUFDO1lBQ3BCLEVBQUUsRUFBRSxLQUFLLENBQUMsRUFBRTtZQUNaLE1BQU0sRUFBRSxLQUFLLENBQUMsTUFBTSxDQUFDLEdBQUcsQ0FBQyxpQkFBaUIsRUFBRSxlQUFlLENBQUM7U0FDN0QsQ0FBQztJQUNKLENBQUM7SUFFRCxPQUFPLENBQ0wscUVBQUssU0FBUyxFQUFDLG9CQUFvQjtRQUVqQyxxRUFBSyxTQUFTLEVBQUMsTUFBTTtZQUNuQiwrRkFBNkI7WUFDN0IsbUVBQUcsU0FBUyxFQUFDLFlBQVksNkZBRXJCLENBQ0E7UUFFTixvRUFBSSxTQUFTLEVBQUMsTUFBTSxHQUFHO1FBR3ZCLHFFQUFLLFNBQVMsRUFBQyxNQUFNO1lBQ25CLDREQUFDLDBDQUFLLElBQUMsU0FBUyxFQUFDLGtCQUFrQixrQ0FBK0I7WUFDbEUsNERBQUMsa0ZBQWlCLElBQ2hCLFFBQVEsRUFBRSxtQkFBbUIsRUFDN0IsZUFBZSxFQUFFLEtBQUssQ0FBQyxNQUFNLENBQUMsZUFBZSxHQUM3QztZQUNGLHVFQUFPLFNBQVMsRUFBQyxZQUFZLHNEQUVyQixDQUNKO1FBRU4sb0VBQUksU0FBUyxFQUFDLE1BQU0sR0FBRztRQUV2QixxRUFBSyxTQUFTLEVBQUMsTUFBTTtZQUNuQiw0REFBQywwQ0FBSyxJQUFDLFNBQVMsRUFBQyxrQkFBa0Isc0JBQXdCO1lBQzNELDREQUFDLGlEQUFZLElBQ1gsS0FBSyxFQUFFLFdBQUssQ0FBQyxNQUFNLENBQUMsU0FBUyxtQ0FBSSxHQUFHLEVBQ3BDLFFBQVEsRUFBRSxpQkFBaUIsRUFDM0IsR0FBRyxFQUFFLEVBQUUsRUFDUCxHQUFHLEVBQUUsSUFBSSxFQUNULElBQUksRUFBRSxFQUFFLEVBQ1IsU0FBUyxFQUFDLE9BQU8sR0FDakI7WUFDRix1RUFBTyxTQUFTLEVBQUMsWUFBWSxzRUFFckIsQ0FDSjtRQUVOLHFFQUFLLFNBQVMsRUFBQyxNQUFNO1lBQ25CLDREQUFDLDBDQUFLLElBQUMsU0FBUyxFQUFDLGtCQUFrQixzQ0FBd0M7WUFDM0UsNERBQUMsaURBQVksSUFDWCxLQUFLLEVBQUUsV0FBSyxDQUFDLE1BQU0sQ0FBQyxXQUFXLG1DQUFJLEVBQUUsRUFDckMsUUFBUSxFQUFFLG1CQUFtQixFQUM3QixHQUFHLEVBQUUsQ0FBQyxFQUNOLEdBQUcsRUFBRSxHQUFHLEVBQ1IsSUFBSSxFQUFFLENBQUMsRUFDUCxTQUFTLEVBQUMsT0FBTyxHQUNqQjtZQUNGLHVFQUFPLFNBQVMsRUFBQyxZQUFZLDREQUVyQixDQUNKO1FBRU4sb0VBQUksU0FBUyxFQUFDLE1BQU0sR0FBRztRQUV2QixxRUFBSyxTQUFTLEVBQUMsTUFBTTtZQUNuQixxR0FBOEI7WUFDOUIsb0VBQUksU0FBUyxFQUFDLFlBQVksRUFBQyxLQUFLLEVBQUUsRUFBRSxRQUFRLEVBQUUsTUFBTSxFQUFFO2dCQUNwRCx3R0FBaUM7Z0JBQ2pDLG9HQUFrQztnQkFDbEMseUdBQXVDO2dCQUN2QywySEFBK0M7Z0JBQy9DLCtHQUE2QyxDQUMxQyxDQUNELENBRUYsQ0FDUDtBQUNILENBQUM7QUFFRCxpRUFBZSxPQUFPO0FBRWQsU0FBUywyQkFBMkIsQ0FBQyxHQUFHLElBQUkscUJBQXVCLEdBQUcsR0FBRyxFQUFDLENBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImppbXUtY29yZS9yZWFjdFwiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiamltdS11aVwiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiamltdS11aS9hZHZhbmNlZC9zZXR0aW5nLWNvbXBvbmVudHNcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svYm9vdHN0cmFwIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL2RlZmluZSBwcm9wZXJ0eSBnZXR0ZXJzIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL2hhc093blByb3BlcnR5IHNob3J0aGFuZCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9tYWtlIG5hbWVzcGFjZSBvYmplY3QiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvcHVibGljUGF0aCIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4vamltdS1jb3JlL2xpYi9zZXQtcHVibGljLXBhdGgudHMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL3lvdXItZXh0ZW5zaW9ucy93aWRnZXRzL2ltcG9ydHdpZGdldC9zcmMvc2V0dGluZy9zZXR0aW5nLnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfcmVhY3RfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfamltdV91aV9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9qaW11X3VpX2FkdmFuY2VkX3NldHRpbmdfY29tcG9uZW50c19fOyIsIi8vIFRoZSBtb2R1bGUgY2FjaGVcbnZhciBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX18gPSB7fTtcblxuLy8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbmZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG5cdHZhciBjYWNoZWRNb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdO1xuXHRpZiAoY2FjaGVkTW9kdWxlICE9PSB1bmRlZmluZWQpIHtcblx0XHRyZXR1cm4gY2FjaGVkTW9kdWxlLmV4cG9ydHM7XG5cdH1cblx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcblx0dmFyIG1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF0gPSB7XG5cdFx0Ly8gbm8gbW9kdWxlLmlkIG5lZWRlZFxuXHRcdC8vIG5vIG1vZHVsZS5sb2FkZWQgbmVlZGVkXG5cdFx0ZXhwb3J0czoge31cblx0fTtcblxuXHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cblx0X193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0obW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cblx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcblx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xufVxuXG4iLCIvLyBkZWZpbmUgZ2V0dGVyIGZ1bmN0aW9ucyBmb3IgaGFybW9ueSBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSAoZXhwb3J0cywgZGVmaW5pdGlvbikgPT4ge1xuXHRmb3IodmFyIGtleSBpbiBkZWZpbml0aW9uKSB7XG5cdFx0aWYoX193ZWJwYWNrX3JlcXVpcmVfXy5vKGRlZmluaXRpb24sIGtleSkgJiYgIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBrZXkpKSB7XG5cdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywga2V5LCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZGVmaW5pdGlvbltrZXldIH0pO1xuXHRcdH1cblx0fVxufTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLm8gPSAob2JqLCBwcm9wKSA9PiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iaiwgcHJvcCkpIiwiLy8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5yID0gKGV4cG9ydHMpID0+IHtcblx0aWYodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG5cdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFN5bWJvbC50b1N0cmluZ1RhZywgeyB2YWx1ZTogJ01vZHVsZScgfSk7XG5cdH1cblx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsICdfX2VzTW9kdWxlJywgeyB2YWx1ZTogdHJ1ZSB9KTtcbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5wID0gXCJcIjsiLCIvKipcclxuICogV2VicGFjayB3aWxsIHJlcGxhY2UgX193ZWJwYWNrX3B1YmxpY19wYXRoX18gd2l0aCBfX3dlYnBhY2tfcmVxdWlyZV9fLnAgdG8gc2V0IHRoZSBwdWJsaWMgcGF0aCBkeW5hbWljYWxseS5cclxuICogVGhlIHJlYXNvbiB3aHkgd2UgY2FuJ3Qgc2V0IHRoZSBwdWJsaWNQYXRoIGluIHdlYnBhY2sgY29uZmlnIGlzOiB3ZSBjaGFuZ2UgdGhlIHB1YmxpY1BhdGggd2hlbiBkb3dubG9hZC5cclxuICogKi9cclxuX193ZWJwYWNrX3B1YmxpY19wYXRoX18gPSB3aW5kb3cuamltdUNvbmZpZy5iYXNlVXJsXHJcbiIsImltcG9ydCBSZWFjdCBmcm9tICdyZWFjdCdcbmltcG9ydCB7IEFsbFdpZGdldFNldHRpbmdQcm9wcyB9IGZyb20gJ2ppbXUtZm9yLWJ1aWxkZXInXG5pbXBvcnQgeyBMYWJlbCwgTnVtZXJpY0lucHV0IH0gZnJvbSAnamltdS11aSdcbmltcG9ydCB7IE1hcFdpZGdldFNlbGVjdG9yIH0gZnJvbSAnamltdS11aS9hZHZhbmNlZC9zZXR0aW5nLWNvbXBvbmVudHMnXG5pbXBvcnQgeyBJTUNvbmZpZyB9IGZyb20gJy4uL2NvbmZpZydcblxuY29uc3QgU2V0dGluZyA9IChwcm9wczogQWxsV2lkZ2V0U2V0dGluZ1Byb3BzPElNQ29uZmlnPikgPT4ge1xuXG4gIGNvbnN0IG9uQmF0Y2hTaXplQ2hhbmdlID0gKHZhbHVlOiBudW1iZXIpID0+IHtcbiAgICBwcm9wcy5vblNldHRpbmdDaGFuZ2Uoe1xuICAgICAgaWQ6IHByb3BzLmlkLFxuICAgICAgY29uZmlnOiBwcm9wcy5jb25maWcuc2V0KCdiYXRjaFNpemUnLCB2YWx1ZSlcbiAgICB9KVxuICB9XG5cbiAgY29uc3Qgb25NYXhGaWxlU2l6ZUNoYW5nZSA9ICh2YWx1ZTogbnVtYmVyKSA9PiB7XG4gICAgcHJvcHMub25TZXR0aW5nQ2hhbmdlKHtcbiAgICAgIGlkOiBwcm9wcy5pZCxcbiAgICAgIGNvbmZpZzogcHJvcHMuY29uZmlnLnNldCgnbWF4RmlsZVNpemUnLCB2YWx1ZSlcbiAgICB9KVxuICB9XG5cbiAgY29uc3Qgb25NYXBXaWRnZXRTZWxlY3RlZCA9ICh1c2VNYXBXaWRnZXRJZHM6IHN0cmluZ1tdKSA9PiB7XG4gICAgcHJvcHMub25TZXR0aW5nQ2hhbmdlKHtcbiAgICAgIGlkOiBwcm9wcy5pZCxcbiAgICAgIGNvbmZpZzogcHJvcHMuY29uZmlnLnNldCgndXNlTWFwV2lkZ2V0SWRzJywgdXNlTWFwV2lkZ2V0SWRzKVxuICAgIH0pXG4gIH1cblxuICByZXR1cm4gKFxuICAgIDxkaXYgY2xhc3NOYW1lPVwid2lkZ2V0LXNldHRpbmcgcC0zXCI+XG5cbiAgICAgIDxkaXYgY2xhc3NOYW1lPVwibWItNFwiPlxuICAgICAgICA8aDU+Q29uZmlndXJhdGlvbiBJbXBvcnQ8L2g1PlxuICAgICAgICA8cCBjbGFzc05hbWU9XCJ0ZXh0LW11dGVkXCI+XG4gICAgICAgICAgTGVzIFVSTHMgZGVzIHNlcnZpY2VzIHNvbnQgcHLDqWNvbmZpZ3Vyw6llcyBwb3VyIGwnZW52aXJvbm5lbWVudCBBTUVFIFJlY2V0dGUuXG4gICAgICAgIDwvcD5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8aHIgY2xhc3NOYW1lPVwibXktM1wiIC8+XG5cbiAgICAgIHsvKiBTw6lsZWN0aW9uIGRlIGxhIGNhcnRlICovfVxuICAgICAgPGRpdiBjbGFzc05hbWU9XCJtYi00XCI+XG4gICAgICAgIDxMYWJlbCBjbGFzc05hbWU9XCJmb250LXdlaWdodC1ib2xkXCI+U8OpbGVjdGlvbm5lciB1bmUgY2FydGU8L0xhYmVsPlxuICAgICAgICA8TWFwV2lkZ2V0U2VsZWN0b3JcbiAgICAgICAgICBvblNlbGVjdD17b25NYXBXaWRnZXRTZWxlY3RlZH1cbiAgICAgICAgICB1c2VNYXBXaWRnZXRJZHM9e3Byb3BzLmNvbmZpZy51c2VNYXBXaWRnZXRJZHN9XG4gICAgICAgIC8+XG4gICAgICAgIDxzbWFsbCBjbGFzc05hbWU9XCJ0ZXh0LW11dGVkXCI+XG4gICAgICAgICAgQ2hvaXNpc3NleiBsYSBjYXJ0ZSBsacOpZSDDoCBjZSB3aWRnZXQuXG4gICAgICAgIDwvc21hbGw+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGhyIGNsYXNzTmFtZT1cIm15LTNcIiAvPlxuXG4gICAgICA8ZGl2IGNsYXNzTmFtZT1cIm1iLTNcIj5cbiAgICAgICAgPExhYmVsIGNsYXNzTmFtZT1cImZvbnQtd2VpZ2h0LWJvbGRcIj5UYWlsbGUgZHUgYmF0Y2g8L0xhYmVsPlxuICAgICAgICA8TnVtZXJpY0lucHV0XG4gICAgICAgICAgdmFsdWU9e3Byb3BzLmNvbmZpZy5iYXRjaFNpemUgPz8gMTAwfVxuICAgICAgICAgIG9uQ2hhbmdlPXtvbkJhdGNoU2l6ZUNoYW5nZX1cbiAgICAgICAgICBtaW49ezEwfVxuICAgICAgICAgIG1heD17MTAwMH1cbiAgICAgICAgICBzdGVwPXsxMH1cbiAgICAgICAgICBjbGFzc05hbWU9XCJ3LTEwMFwiXG4gICAgICAgIC8+XG4gICAgICAgIDxzbWFsbCBjbGFzc05hbWU9XCJ0ZXh0LW11dGVkXCI+XG4gICAgICAgICAgTm9tYnJlIGRlIGZlYXR1cmVzIMOgIGltcG9ydGVyIHBhciBiYXRjaCAoZMOpZmF1dDogMTAwKVxuICAgICAgICA8L3NtYWxsPlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgY2xhc3NOYW1lPVwibWItM1wiPlxuICAgICAgICA8TGFiZWwgY2xhc3NOYW1lPVwiZm9udC13ZWlnaHQtYm9sZFwiPlRhaWxsZSBtYXhpbWFsZSBkdSBmaWNoaWVyIChNQik8L0xhYmVsPlxuICAgICAgICA8TnVtZXJpY0lucHV0XG4gICAgICAgICAgdmFsdWU9e3Byb3BzLmNvbmZpZy5tYXhGaWxlU2l6ZSA/PyAxMH1cbiAgICAgICAgICBvbkNoYW5nZT17b25NYXhGaWxlU2l6ZUNoYW5nZX1cbiAgICAgICAgICBtaW49ezF9XG4gICAgICAgICAgbWF4PXsxMDB9XG4gICAgICAgICAgc3RlcD17MX1cbiAgICAgICAgICBjbGFzc05hbWU9XCJ3LTEwMFwiXG4gICAgICAgIC8+XG4gICAgICAgIDxzbWFsbCBjbGFzc05hbWU9XCJ0ZXh0LW11dGVkXCI+XG4gICAgICAgICAgVGFpbGxlIG1heGltYWxlIGFjY2VwdMOpZSBwb3VyIGxlcyBmaWNoaWVycyBFeGNlbFxuICAgICAgICA8L3NtYWxsPlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxociBjbGFzc05hbWU9XCJteS0zXCIgLz5cblxuICAgICAgPGRpdiBjbGFzc05hbWU9XCJtYi0zXCI+XG4gICAgICAgIDxoNj5TZXJ2aWNlcyBDb25maWd1csOpcyA6PC9oNj5cbiAgICAgICAgPHVsIGNsYXNzTmFtZT1cInRleHQtbXV0ZWRcIiBzdHlsZT17eyBmb250U2l6ZTogJzEycHgnIH19PlxuICAgICAgICAgIDxsaT5Eb25uw6llIDogRmVhdHVyZVNlcnZlci8zPC9saT5cbiAgICAgICAgICA8bGk+U2VjdGV1ciA6IEZlYXR1cmVTZXJ2ZXIvNTwvbGk+XG4gICAgICAgICAgPGxpPlNvdXMtU2VjdGV1ciA6IEZlYXR1cmVTZXJ2ZXIvNzwvbGk+XG4gICAgICAgICAgPGxpPlZlY3RldXIgw4luZXJnw6l0aXF1ZSA6IEZlYXR1cmVTZXJ2ZXIvMTA8L2xpPlxuICAgICAgICAgIDxsaT5WYWxldXJzIEluZGljYXRldXIgOiBGZWF0dXJlU2VydmVyLzk8L2xpPlxuICAgICAgICA8L3VsPlxuICAgICAgPC9kaXY+XG5cbiAgICA8L2Rpdj5cbiAgKVxufVxuXG5leHBvcnQgZGVmYXVsdCBTZXR0aW5nXG5cbiBleHBvcnQgZnVuY3Rpb24gX19zZXRfd2VicGFja19wdWJsaWNfcGF0aF9fKHVybCkgeyBfX3dlYnBhY2tfcHVibGljX3BhdGhfXyA9IHVybCB9Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9