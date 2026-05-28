System.register(["jimu-core"], function(__WEBPACK_DYNAMIC_EXPORT__, __system_context__) {
	var __WEBPACK_EXTERNAL_MODULE_jimu_core__ = {};
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_core__, "__esModule", { value: true });
	return {
		setters: [
			function(module) {
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_core__[key] = module[key];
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
/*!************************************************************************************!*\
  !*** ./your-extensions/widgets/printCustomized/src/tools/app-config-operations.ts ***!
  \************************************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AppConfigOperation)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");

class AppConfigOperation {
    constructor() {
        this.id = 'print-app-config-operation';
    }
    dataSourceWillRemove(appConfig, dataSourceId) {
        let isPrintConfigChanged = false;
        const addUseDataSourcesForPrintWidget = (config) => {
            config.widgets && Object.keys(config.widgets).forEach(widgetId => {
                var _a;
                const widgetJson = config.widgets[widgetId];
                if (widgetJson.uri === 'widgets/common/print/') {
                    const printTemplates = ((_a = widgetJson.config) === null || _a === void 0 ? void 0 : _a.printCustomTemplate) || [];
                    const newPrintTemplates = printTemplates.map(temp => {
                        const reportOptions = (temp === null || temp === void 0 ? void 0 : temp.reportOptions) || {};
                        const reportSectionOverrides = (reportOptions === null || reportOptions === void 0 ? void 0 : reportOptions.reportSectionOverrides) || {};
                        Object.keys(reportSectionOverrides).forEach(key => {
                            var _a, _b, _c;
                            const exbDataSource = (_a = reportSectionOverrides[key]) === null || _a === void 0 ? void 0 : _a.exbDatasource;
                            if (exbDataSource) {
                                const newExbDataSource = exbDataSource.filter(ds => {
                                    const needRemoveDs = (ds === null || ds === void 0 ? void 0 : ds.dataSourceId) === dataSourceId || (ds === null || ds === void 0 ? void 0 : ds.rootDataSourceId) === dataSourceId || (ds === null || ds === void 0 ? void 0 : ds.mainDataSourceId) === dataSourceId;
                                    if (needRemoveDs) {
                                        isPrintConfigChanged = true;
                                    }
                                    return !needRemoveDs;
                                });
                                if ((newExbDataSource === null || newExbDataSource === void 0 ? void 0 : newExbDataSource.length) === 0) {
                                    if ((_b = reportSectionOverrides[key]) === null || _b === void 0 ? void 0 : _b.isDsOutputDs) {
                                        (_c = reportSectionOverrides[key]) === null || _c === void 0 ? true : delete _c.isDsOutputDs;
                                    }
                                    delete reportSectionOverrides[key].exbDatasource;
                                }
                                else {
                                    reportSectionOverrides[key].exbDatasource = newExbDataSource;
                                }
                            }
                        });
                        reportOptions.reportSectionOverrides = reportSectionOverrides;
                        temp.reportOptions = reportOptions;
                        return temp;
                    });
                    isPrintConfigChanged && (config.widgets[widgetId].config.printCustomTemplate = newPrintTemplates);
                }
            });
            return config;
        };
        const newAppConfig = addUseDataSourcesForPrintWidget(appConfig === null || appConfig === void 0 ? void 0 : appConfig.asMutable({ deep: true }));
        return isPrintConfigChanged ? (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.Immutable)(newAppConfig) : appConfig;
    }
}

})();

/******/ 	return __webpack_exports__;
/******/ })()

			);
		}
	};
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9wcmludEN1c3RvbWl6ZWQvZGlzdC90b29scy9hcHAtY29uZmlnLW9wZXJhdGlvbnMuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTs7Ozs7O1VDQUE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTs7VUFFQTtVQUNBOztVQUVBO1VBQ0E7VUFDQTs7Ozs7V0N0QkE7V0FDQTtXQUNBO1dBQ0E7V0FDQSx5Q0FBeUMsd0NBQXdDO1dBQ2pGO1dBQ0E7V0FDQTs7Ozs7V0NQQTs7Ozs7V0NBQTtXQUNBO1dBQ0E7V0FDQSx1REFBdUQsaUJBQWlCO1dBQ3hFO1dBQ0EsZ0RBQWdELGFBQWE7V0FDN0Q7Ozs7O1dDTkE7Ozs7Ozs7Ozs7QUNBQTs7O0tBR0s7QUFDTCxxQkFBdUIsR0FBRyxNQUFNLENBQUMsVUFBVSxDQUFDLE9BQU87Ozs7Ozs7Ozs7Ozs7OztBQ0p3QztBQUU1RSxNQUFNLGtCQUFrQjtJQUF2QztRQUNFLE9BQUUsR0FBRyw0QkFBNEI7SUEyQ25DLENBQUM7SUExQ0Msb0JBQW9CLENBQUUsU0FBc0IsRUFBRSxZQUFvQjtRQUNoRSxJQUFJLG9CQUFvQixHQUFHLEtBQUs7UUFDaEMsTUFBTSwrQkFBK0IsR0FBRyxDQUFDLE1BQWlCLEVBQWEsRUFBRTtZQUN2RSxNQUFNLENBQUMsT0FBTyxJQUFJLE1BQU0sQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDLE9BQU8sQ0FBQyxDQUFDLE9BQU8sQ0FBQyxRQUFRLENBQUMsRUFBRTs7Z0JBQy9ELE1BQU0sVUFBVSxHQUFHLE1BQU0sQ0FBQyxPQUFPLENBQUMsUUFBUSxDQUFDO2dCQUMzQyxJQUFJLFVBQVUsQ0FBQyxHQUFHLEtBQUssdUJBQXVCLEVBQUUsQ0FBQztvQkFDL0MsTUFBTSxjQUFjLEdBQUcsaUJBQVUsQ0FBQyxNQUFNLDBDQUFFLG1CQUFtQixLQUFJLEVBQUU7b0JBQ25FLE1BQU0saUJBQWlCLEdBQUcsY0FBYyxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsRUFBRTt3QkFDbEQsTUFBTSxhQUFhLEdBQUcsS0FBSSxhQUFKLElBQUksdUJBQUosSUFBSSxDQUFFLGFBQWEsS0FBSSxFQUFFO3dCQUMvQyxNQUFNLHNCQUFzQixHQUFHLGNBQWEsYUFBYixhQUFhLHVCQUFiLGFBQWEsQ0FBRSxzQkFBc0IsS0FBSSxFQUFFO3dCQUMxRSxNQUFNLENBQUMsSUFBSSxDQUFDLHNCQUFzQixDQUFDLENBQUMsT0FBTyxDQUFDLEdBQUcsQ0FBQyxFQUFFOzs0QkFDaEQsTUFBTSxhQUFhLEdBQUcsNEJBQXNCLENBQUMsR0FBRyxDQUFDLDBDQUFFLGFBQWE7NEJBQ2hFLElBQUksYUFBYSxFQUFFLENBQUM7Z0NBQ2xCLE1BQU0sZ0JBQWdCLEdBQUcsYUFBYSxDQUFDLE1BQU0sQ0FBQyxFQUFFLENBQUMsRUFBRTtvQ0FDakQsTUFBTSxZQUFZLEdBQUcsR0FBRSxhQUFGLEVBQUUsdUJBQUYsRUFBRSxDQUFFLFlBQVksTUFBSyxZQUFZLElBQUksR0FBRSxhQUFGLEVBQUUsdUJBQUYsRUFBRSxDQUFFLGdCQUFnQixNQUFLLFlBQVksSUFBSSxHQUFFLGFBQUYsRUFBRSx1QkFBRixFQUFFLENBQUUsZ0JBQWdCLE1BQUssWUFBWTtvQ0FDeEksSUFBSSxZQUFZLEVBQUUsQ0FBQzt3Q0FDakIsb0JBQW9CLEdBQUcsSUFBSTtvQ0FDN0IsQ0FBQztvQ0FDRCxPQUFPLENBQUMsWUFBWTtnQ0FDdEIsQ0FBQyxDQUFDO2dDQUNGLElBQUksaUJBQWdCLGFBQWhCLGdCQUFnQix1QkFBaEIsZ0JBQWdCLENBQUUsTUFBTSxNQUFLLENBQUMsRUFBRSxDQUFDO29DQUNuQyxJQUFJLDRCQUFzQixDQUFDLEdBQUcsQ0FBQywwQ0FBRSxZQUFZLEVBQUUsQ0FBQzt3Q0FDdkMsNEJBQXNCLENBQUMsR0FBRyxDQUFDLCtDQUFFLFlBQVk7b0NBQ2xELENBQUM7b0NBQ0QsT0FBTyxzQkFBc0IsQ0FBQyxHQUFHLENBQUMsQ0FBQyxhQUFhO2dDQUNsRCxDQUFDO3FDQUFNLENBQUM7b0NBQ04sc0JBQXNCLENBQUMsR0FBRyxDQUFDLENBQUMsYUFBYSxHQUFHLGdCQUFnQjtnQ0FDOUQsQ0FBQzs0QkFDSCxDQUFDO3dCQUNILENBQUMsQ0FBQzt3QkFDRixhQUFhLENBQUMsc0JBQXNCLEdBQUcsc0JBQXNCO3dCQUM3RCxJQUFJLENBQUMsYUFBYSxHQUFHLGFBQWE7d0JBQ2xDLE9BQU8sSUFBSTtvQkFDYixDQUFDLENBQUM7b0JBQ0Ysb0JBQW9CLElBQUksQ0FBQyxNQUFNLENBQUMsT0FBTyxDQUFDLFFBQVEsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxtQkFBbUIsR0FBRyxpQkFBaUIsQ0FBQztnQkFDbkcsQ0FBQztZQUNILENBQUMsQ0FBQztZQUNGLE9BQU8sTUFBTTtRQUNmLENBQUM7UUFDRCxNQUFNLFlBQVksR0FBRywrQkFBK0IsQ0FBQyxTQUFTLGFBQVQsU0FBUyx1QkFBVCxTQUFTLENBQUUsU0FBUyxDQUFDLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxDQUFDLENBQUM7UUFDMUYsT0FBTyxvQkFBb0IsQ0FBQyxDQUFDLENBQUMsb0RBQVMsQ0FBQyxZQUFZLENBQUMsQ0FBQyxDQUFDLENBQUMsU0FBUztJQUNuRSxDQUFDO0NBQ0YiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImppbXUtY29yZVwiIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvZGVmaW5lIHByb3BlcnR5IGdldHRlcnMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvaGFzT3duUHJvcGVydHkgc2hvcnRoYW5kIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL21ha2UgbmFtZXNwYWNlIG9iamVjdCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9wdWJsaWNQYXRoIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi9qaW11LWNvcmUvbGliL3NldC1wdWJsaWMtcGF0aC50cyIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4veW91ci1leHRlbnNpb25zL3dpZGdldHMvcHJpbnRDdXN0b21pemVkL3NyYy90b29scy9hcHAtY29uZmlnLW9wZXJhdGlvbnMudHMiXSwic291cmNlc0NvbnRlbnQiOlsibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2ppbXVfY29yZV9fOyIsIi8vIFRoZSBtb2R1bGUgY2FjaGVcbnZhciBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX18gPSB7fTtcblxuLy8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbmZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG5cdHZhciBjYWNoZWRNb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdO1xuXHRpZiAoY2FjaGVkTW9kdWxlICE9PSB1bmRlZmluZWQpIHtcblx0XHRyZXR1cm4gY2FjaGVkTW9kdWxlLmV4cG9ydHM7XG5cdH1cblx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcblx0dmFyIG1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF0gPSB7XG5cdFx0Ly8gbm8gbW9kdWxlLmlkIG5lZWRlZFxuXHRcdC8vIG5vIG1vZHVsZS5sb2FkZWQgbmVlZGVkXG5cdFx0ZXhwb3J0czoge31cblx0fTtcblxuXHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cblx0X193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0obW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cblx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcblx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xufVxuXG4iLCIvLyBkZWZpbmUgZ2V0dGVyIGZ1bmN0aW9ucyBmb3IgaGFybW9ueSBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSAoZXhwb3J0cywgZGVmaW5pdGlvbikgPT4ge1xuXHRmb3IodmFyIGtleSBpbiBkZWZpbml0aW9uKSB7XG5cdFx0aWYoX193ZWJwYWNrX3JlcXVpcmVfXy5vKGRlZmluaXRpb24sIGtleSkgJiYgIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBrZXkpKSB7XG5cdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywga2V5LCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZGVmaW5pdGlvbltrZXldIH0pO1xuXHRcdH1cblx0fVxufTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLm8gPSAob2JqLCBwcm9wKSA9PiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iaiwgcHJvcCkpIiwiLy8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5yID0gKGV4cG9ydHMpID0+IHtcblx0aWYodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG5cdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFN5bWJvbC50b1N0cmluZ1RhZywgeyB2YWx1ZTogJ01vZHVsZScgfSk7XG5cdH1cblx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsICdfX2VzTW9kdWxlJywgeyB2YWx1ZTogdHJ1ZSB9KTtcbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5wID0gXCJcIjsiLCIvKipcclxuICogV2VicGFjayB3aWxsIHJlcGxhY2UgX193ZWJwYWNrX3B1YmxpY19wYXRoX18gd2l0aCBfX3dlYnBhY2tfcmVxdWlyZV9fLnAgdG8gc2V0IHRoZSBwdWJsaWMgcGF0aCBkeW5hbWljYWxseS5cclxuICogVGhlIHJlYXNvbiB3aHkgd2UgY2FuJ3Qgc2V0IHRoZSBwdWJsaWNQYXRoIGluIHdlYnBhY2sgY29uZmlnIGlzOiB3ZSBjaGFuZ2UgdGhlIHB1YmxpY1BhdGggd2hlbiBkb3dubG9hZC5cclxuICogKi9cclxuX193ZWJwYWNrX3B1YmxpY19wYXRoX18gPSB3aW5kb3cuamltdUNvbmZpZy5iYXNlVXJsXHJcbiIsImltcG9ydCB7IHR5cGUgZXh0ZW5zaW9uU3BlYywgdHlwZSBJTUFwcENvbmZpZywgdHlwZSBBcHBDb25maWcsIEltbXV0YWJsZSB9IGZyb20gJ2ppbXUtY29yZSdcclxuXHJcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEFwcENvbmZpZ09wZXJhdGlvbiBpbXBsZW1lbnRzIGV4dGVuc2lvblNwZWMuQXBwQ29uZmlnT3BlcmF0aW9uc0V4dGVuc2lvbiB7XHJcbiAgaWQgPSAncHJpbnQtYXBwLWNvbmZpZy1vcGVyYXRpb24nXHJcbiAgZGF0YVNvdXJjZVdpbGxSZW1vdmUgKGFwcENvbmZpZzogSU1BcHBDb25maWcsIGRhdGFTb3VyY2VJZDogc3RyaW5nKTogSU1BcHBDb25maWcge1xyXG4gICAgbGV0IGlzUHJpbnRDb25maWdDaGFuZ2VkID0gZmFsc2VcclxuICAgIGNvbnN0IGFkZFVzZURhdGFTb3VyY2VzRm9yUHJpbnRXaWRnZXQgPSAoY29uZmlnOiBBcHBDb25maWcpOiBBcHBDb25maWcgPT4ge1xyXG4gICAgICBjb25maWcud2lkZ2V0cyAmJiBPYmplY3Qua2V5cyhjb25maWcud2lkZ2V0cykuZm9yRWFjaCh3aWRnZXRJZCA9PiB7XHJcbiAgICAgICAgY29uc3Qgd2lkZ2V0SnNvbiA9IGNvbmZpZy53aWRnZXRzW3dpZGdldElkXVxyXG4gICAgICAgIGlmICh3aWRnZXRKc29uLnVyaSA9PT0gJ3dpZGdldHMvY29tbW9uL3ByaW50LycpIHtcclxuICAgICAgICAgIGNvbnN0IHByaW50VGVtcGxhdGVzID0gd2lkZ2V0SnNvbi5jb25maWc/LnByaW50Q3VzdG9tVGVtcGxhdGUgfHwgW11cclxuICAgICAgICAgIGNvbnN0IG5ld1ByaW50VGVtcGxhdGVzID0gcHJpbnRUZW1wbGF0ZXMubWFwKHRlbXAgPT4ge1xyXG4gICAgICAgICAgICBjb25zdCByZXBvcnRPcHRpb25zID0gdGVtcD8ucmVwb3J0T3B0aW9ucyB8fCB7fVxyXG4gICAgICAgICAgICBjb25zdCByZXBvcnRTZWN0aW9uT3ZlcnJpZGVzID0gcmVwb3J0T3B0aW9ucz8ucmVwb3J0U2VjdGlvbk92ZXJyaWRlcyB8fCB7fVxyXG4gICAgICAgICAgICBPYmplY3Qua2V5cyhyZXBvcnRTZWN0aW9uT3ZlcnJpZGVzKS5mb3JFYWNoKGtleSA9PiB7XHJcbiAgICAgICAgICAgICAgY29uc3QgZXhiRGF0YVNvdXJjZSA9IHJlcG9ydFNlY3Rpb25PdmVycmlkZXNba2V5XT8uZXhiRGF0YXNvdXJjZVxyXG4gICAgICAgICAgICAgIGlmIChleGJEYXRhU291cmNlKSB7XHJcbiAgICAgICAgICAgICAgICBjb25zdCBuZXdFeGJEYXRhU291cmNlID0gZXhiRGF0YVNvdXJjZS5maWx0ZXIoZHMgPT4ge1xyXG4gICAgICAgICAgICAgICAgICBjb25zdCBuZWVkUmVtb3ZlRHMgPSBkcz8uZGF0YVNvdXJjZUlkID09PSBkYXRhU291cmNlSWQgfHwgZHM/LnJvb3REYXRhU291cmNlSWQgPT09IGRhdGFTb3VyY2VJZCB8fCBkcz8ubWFpbkRhdGFTb3VyY2VJZCA9PT0gZGF0YVNvdXJjZUlkXHJcbiAgICAgICAgICAgICAgICAgIGlmIChuZWVkUmVtb3ZlRHMpIHtcclxuICAgICAgICAgICAgICAgICAgICBpc1ByaW50Q29uZmlnQ2hhbmdlZCA9IHRydWVcclxuICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICByZXR1cm4gIW5lZWRSZW1vdmVEc1xyXG4gICAgICAgICAgICAgICAgfSlcclxuICAgICAgICAgICAgICAgIGlmIChuZXdFeGJEYXRhU291cmNlPy5sZW5ndGggPT09IDApIHtcclxuICAgICAgICAgICAgICAgICAgaWYgKHJlcG9ydFNlY3Rpb25PdmVycmlkZXNba2V5XT8uaXNEc091dHB1dERzKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgZGVsZXRlIHJlcG9ydFNlY3Rpb25PdmVycmlkZXNba2V5XT8uaXNEc091dHB1dERzXHJcbiAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgZGVsZXRlIHJlcG9ydFNlY3Rpb25PdmVycmlkZXNba2V5XS5leGJEYXRhc291cmNlXHJcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgICByZXBvcnRTZWN0aW9uT3ZlcnJpZGVzW2tleV0uZXhiRGF0YXNvdXJjZSA9IG5ld0V4YkRhdGFTb3VyY2VcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH0pXHJcbiAgICAgICAgICAgIHJlcG9ydE9wdGlvbnMucmVwb3J0U2VjdGlvbk92ZXJyaWRlcyA9IHJlcG9ydFNlY3Rpb25PdmVycmlkZXNcclxuICAgICAgICAgICAgdGVtcC5yZXBvcnRPcHRpb25zID0gcmVwb3J0T3B0aW9uc1xyXG4gICAgICAgICAgICByZXR1cm4gdGVtcFxyXG4gICAgICAgICAgfSlcclxuICAgICAgICAgIGlzUHJpbnRDb25maWdDaGFuZ2VkICYmIChjb25maWcud2lkZ2V0c1t3aWRnZXRJZF0uY29uZmlnLnByaW50Q3VzdG9tVGVtcGxhdGUgPSBuZXdQcmludFRlbXBsYXRlcylcclxuICAgICAgICB9XHJcbiAgICAgIH0pXHJcbiAgICAgIHJldHVybiBjb25maWdcclxuICAgIH1cclxuICAgIGNvbnN0IG5ld0FwcENvbmZpZyA9IGFkZFVzZURhdGFTb3VyY2VzRm9yUHJpbnRXaWRnZXQoYXBwQ29uZmlnPy5hc011dGFibGUoeyBkZWVwOiB0cnVlIH0pKVxyXG4gICAgcmV0dXJuIGlzUHJpbnRDb25maWdDaGFuZ2VkID8gSW1tdXRhYmxlKG5ld0FwcENvbmZpZykgOiBhcHBDb25maWdcclxuICB9XHJcbn1cclxuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9