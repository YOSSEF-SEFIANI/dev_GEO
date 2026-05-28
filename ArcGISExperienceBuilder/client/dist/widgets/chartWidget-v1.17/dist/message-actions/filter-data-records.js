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
/*!**********************************************************************************************!*\
  !*** ./your-extensions/widgets/chartWidget-v1.17/src/message-actions/filter-data-records.ts ***!
  \**********************************************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ FilterDataRecordsAction)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};

// Key used to store/clear the drill-down WHERE via updateQueryParams
const DRILL_DOWN_WIDGET_ID_PREFIX = '__chart_drilldown__';
class FilterDataRecordsAction extends jimu_core__WEBPACK_IMPORTED_MODULE_0__.AbstractMessageAction {
    filterMessageDescription(messageDescription) {
        return messageDescription.messageType === jimu_core__WEBPACK_IMPORTED_MODULE_0__.MessageType.DataRecordsSelectionChange;
    }
    filterMessage(_message) {
        return true;
    }
    onRemoveListen(_messageType, _messageWidgetId) {
        // When the action link is removed, clear any active drill-down filter
        this._clearFilter();
    }
    onExecute(message, actionConfig) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b;
            if (message.type !== jimu_core__WEBPACK_IMPORTED_MODULE_0__.MessageType.DataRecordsSelectionChange)
                return true;
            const selectionMsg = message;
            const records = (_a = selectionMsg.records) !== null && _a !== void 0 ? _a : [];
            const cfg = (actionConfig === null || actionConfig === void 0 ? void 0 : actionConfig.asMutable)
                ? actionConfig.asMutable({ deep: true })
                : actionConfig;
            if (!((_b = cfg === null || cfg === void 0 ? void 0 : cfg.actionUseDataSource) === null || _b === void 0 ? void 0 : _b.dataSourceId)) {
                // Fallback: try to resolve from widget's own useDataSources
                this._applyFilterFromWidgetDS(records, cfg);
                return true;
            }
            const ds = jimu_core__WEBPACK_IMPORTED_MODULE_0__.DataSourceManager.getInstance().getDataSource(cfg.actionUseDataSource.dataSourceId);
            if (!ds)
                return true;
            const whereSQL = records.length === 0
                ? ''
                : this._buildWhereSQL(records, cfg);
            ds.updateQueryParams({ where: whereSQL || '1=1' }, `${DRILL_DOWN_WIDGET_ID_PREFIX}${this.widgetId}`);
            return true;
        });
    }
    // ── helpers ────────────────────────────────────────────────────────────────
    _buildWhereSQL(records, cfg) {
        const triggerField = cfg === null || cfg === void 0 ? void 0 : cfg.triggerFieldName;
        const actionField = cfg === null || cfg === void 0 ? void 0 : cfg.actionFieldName;
        if (!triggerField || !actionField)
            return '';
        const values = records
            .map(r => {
            const data = r.getData();
            return data[triggerField];
        })
            .filter(v => v !== undefined && v !== null);
        if (values.length === 0)
            return '';
        const unique = [...new Set(values)];
        const isNumeric = unique.every(v => typeof v === 'number' || (typeof v === 'string' && !isNaN(Number(v))));
        const list = unique.map(v => isNumeric ? String(v) : `'${String(v).replace(/'/g, "''")}'`).join(', ');
        return `${actionField} IN (${list})`;
    }
    _applyFilterFromWidgetDS(records, cfg) {
        var _a, _b;
        // Resolve the widget's data source from app config
        const appConfig = (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.getAppStore)().getState().appConfig;
        const widgetConfig = (_a = appConfig === null || appConfig === void 0 ? void 0 : appConfig.widgets) === null || _a === void 0 ? void 0 : _a[this.widgetId];
        const useDataSources = (_b = widgetConfig === null || widgetConfig === void 0 ? void 0 : widgetConfig.useDataSources) !== null && _b !== void 0 ? _b : [];
        useDataSources.forEach(uds => {
            const ds = jimu_core__WEBPACK_IMPORTED_MODULE_0__.DataSourceManager.getInstance().getDataSource(uds.dataSourceId);
            if (!ds || typeof ds.updateQueryParams !== 'function')
                return;
            const whereSQL = records.length === 0
                ? ''
                : this._buildWhereSQL(records, cfg !== null && cfg !== void 0 ? cfg : { triggerFieldName: '', actionFieldName: '', actionUseDataSource: uds });
            ds.updateQueryParams({ where: whereSQL || '1=1' }, `${DRILL_DOWN_WIDGET_ID_PREFIX}${this.widgetId}`);
        });
    }
    _clearFilter() {
        var _a, _b;
        const appConfig = (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.getAppStore)().getState().appConfig;
        const widgetConfig = (_a = appConfig === null || appConfig === void 0 ? void 0 : appConfig.widgets) === null || _a === void 0 ? void 0 : _a[this.widgetId];
        const useDataSources = (_b = widgetConfig === null || widgetConfig === void 0 ? void 0 : widgetConfig.useDataSources) !== null && _b !== void 0 ? _b : [];
        useDataSources.forEach(uds => {
            const ds = jimu_core__WEBPACK_IMPORTED_MODULE_0__.DataSourceManager.getInstance().getDataSource(uds.dataSourceId);
            if (ds && typeof ds.updateQueryParams === 'function') {
                ;
                ds.updateQueryParams({ where: '1=1' }, `${DRILL_DOWN_WIDGET_ID_PREFIX}${this.widgetId}`);
            }
        });
    }
}

})();

/******/ 	return __webpack_exports__;
/******/ })()

			);
		}
	};
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9jaGFydFdpZGdldC12MS4xNy9kaXN0L21lc3NhZ2UtYWN0aW9ucy9maWx0ZXItZGF0YS1yZWNvcmRzLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7Ozs7OztVQ0FBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7O1VBRUE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7Ozs7O1dDdEJBO1dBQ0E7V0FDQTtXQUNBO1dBQ0EseUNBQXlDLHdDQUF3QztXQUNqRjtXQUNBO1dBQ0E7Ozs7O1dDUEE7Ozs7O1dDQUE7V0FDQTtXQUNBO1dBQ0EsdURBQXVELGlCQUFpQjtXQUN4RTtXQUNBLGdEQUFnRCxhQUFhO1dBQzdEOzs7OztXQ05BOzs7Ozs7Ozs7O0FDQUE7OztLQUdLO0FBQ0wscUJBQXVCLEdBQUcsTUFBTSxDQUFDLFVBQVUsQ0FBQyxPQUFPOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNPakM7QUFhbEIscUVBQXFFO0FBQ3JFLE1BQU0sMkJBQTJCLEdBQUcscUJBQXFCO0FBRTFDLE1BQU0sdUJBQXdCLFNBQVEsNERBQXFCO0lBQ3hFLHdCQUF3QixDQUFDLGtCQUFzQztRQUM3RCxPQUFPLGtCQUFrQixDQUFDLFdBQVcsS0FBSyxrREFBVyxDQUFDLDBCQUEwQjtJQUNsRixDQUFDO0lBRUQsYUFBYSxDQUFDLFFBQWlCO1FBQzdCLE9BQU8sSUFBSTtJQUNiLENBQUM7SUFFRCxjQUFjLENBQUMsWUFBeUIsRUFBRSxnQkFBeUI7UUFDakUsc0VBQXNFO1FBQ3RFLElBQUksQ0FBQyxZQUFZLEVBQUU7SUFDckIsQ0FBQztJQUVLLFNBQVMsQ0FBQyxPQUFnQixFQUFFLFlBQXNDOzs7WUFDdEUsSUFBSSxPQUFPLENBQUMsSUFBSSxLQUFLLGtEQUFXLENBQUMsMEJBQTBCO2dCQUFFLE9BQU8sSUFBSTtZQUV4RSxNQUFNLFlBQVksR0FBRyxPQUE0QztZQUNqRSxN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QUFvQixrQkFBWSxhQUFaLFlBQVksdUJBQVosWUFBWSxDQUFFLGNBQWMsbUNBQUksRUFBRTtRQUUxRSxjQUFjLENBQUMsT0FBTyxDQUFDLEdBQUcsQ0FBQyxFQUFFO1lBQzNCLE1BQU0sRUFBRSxHQUFHLHdEQUFpQixDQUFDLFdBQVcsRUFBRSxDQUFDLGFBQWEsQ0FBQyxHQUFHLENBQUMsWUFBWSxDQUF3QjtZQUNqRyxJQUFJLEVBQUUsSUFBSSxPQUFRLEVBQVUsQ0FBQyxpQkFBaUIsS0FBSyxVQUFVLEVBQUUsQ0FBQztnQkFDOUQsQ0FBQztnQkFBQyxFQUFVLENBQUMsaUJBQWlCLENBQUMsRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEVBQUUsR0FBRywyQkFBMkIsR0FBRyxJQUFJLENBQUMsUUFBUSxFQUFFLENBQUM7WUFDcEcsQ0FBQztRQUNILENBQUMsQ0FBQztJQUNKLENBQUM7Q0FDRiIsInNvdXJjZXMiOlsid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiamltdS1jb3JlXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL2Jvb3RzdHJhcCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9kZWZpbmUgcHJvcGVydHkgZ2V0dGVycyIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9oYXNPd25Qcm9wZXJ0eSBzaG9ydGhhbmQiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvbWFrZSBuYW1lc3BhY2Ugb2JqZWN0Iiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL3B1YmxpY1BhdGgiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL2ppbXUtY29yZS9saWIvc2V0LXB1YmxpYy1wYXRoLnRzIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9jaGFydFdpZGdldC12MS4xNy9zcmMvbWVzc2FnZS1hY3Rpb25zL2ZpbHRlci1kYXRhLXJlY29yZHMudHMiXSwic291cmNlc0NvbnRlbnQiOlsibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2ppbXVfY29yZV9fOyIsIi8vIFRoZSBtb2R1bGUgY2FjaGVcbnZhciBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX18gPSB7fTtcblxuLy8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbmZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG5cdHZhciBjYWNoZWRNb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdO1xuXHRpZiAoY2FjaGVkTW9kdWxlICE9PSB1bmRlZmluZWQpIHtcblx0XHRyZXR1cm4gY2FjaGVkTW9kdWxlLmV4cG9ydHM7XG5cdH1cblx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcblx0dmFyIG1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF0gPSB7XG5cdFx0Ly8gbm8gbW9kdWxlLmlkIG5lZWRlZFxuXHRcdC8vIG5vIG1vZHVsZS5sb2FkZWQgbmVlZGVkXG5cdFx0ZXhwb3J0czoge31cblx0fTtcblxuXHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cblx0X193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0obW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cblx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcblx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xufVxuXG4iLCIvLyBkZWZpbmUgZ2V0dGVyIGZ1bmN0aW9ucyBmb3IgaGFybW9ueSBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSAoZXhwb3J0cywgZGVmaW5pdGlvbikgPT4ge1xuXHRmb3IodmFyIGtleSBpbiBkZWZpbml0aW9uKSB7XG5cdFx0aWYoX193ZWJwYWNrX3JlcXVpcmVfXy5vKGRlZmluaXRpb24sIGtleSkgJiYgIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBrZXkpKSB7XG5cdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywga2V5LCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZGVmaW5pdGlvbltrZXldIH0pO1xuXHRcdH1cblx0fVxufTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLm8gPSAob2JqLCBwcm9wKSA9PiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iaiwgcHJvcCkpIiwiLy8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5yID0gKGV4cG9ydHMpID0+IHtcblx0aWYodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG5cdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFN5bWJvbC50b1N0cmluZ1RhZywgeyB2YWx1ZTogJ01vZHVsZScgfSk7XG5cdH1cblx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsICdfX2VzTW9kdWxlJywgeyB2YWx1ZTogdHJ1ZSB9KTtcbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5wID0gXCJcIjsiLCIvKipcclxuICogV2VicGFjayB3aWxsIHJlcGxhY2UgX193ZWJwYWNrX3B1YmxpY19wYXRoX18gd2l0aCBfX3dlYnBhY2tfcmVxdWlyZV9fLnAgdG8gc2V0IHRoZSBwdWJsaWMgcGF0aCBkeW5hbWljYWxseS5cclxuICogVGhlIHJlYXNvbiB3aHkgd2UgY2FuJ3Qgc2V0IHRoZSBwdWJsaWNQYXRoIGluIHdlYnBhY2sgY29uZmlnIGlzOiB3ZSBjaGFuZ2UgdGhlIHB1YmxpY1BhdGggd2hlbiBkb3dubG9hZC5cclxuICogKi9cclxuX193ZWJwYWNrX3B1YmxpY19wYXRoX18gPSB3aW5kb3cuamltdUNvbmZpZy5iYXNlVXJsXHJcbiIsImltcG9ydCB7XG4gIEFic3RyYWN0TWVzc2FnZUFjdGlvbixcbiAgTWVzc2FnZVR5cGUsXG4gIHR5cGUgTWVzc2FnZSxcbiAgdHlwZSBNZXNzYWdlRGVzY3JpcHRpb24sXG4gIHR5cGUgRGF0YVJlY29yZHNTZWxlY3Rpb25DaGFuZ2VNZXNzYWdlLFxuICBEYXRhU291cmNlTWFuYWdlcixcbiAgZ2V0QXBwU3RvcmUsXG4gIHR5cGUgUXVlcmlhYmxlRGF0YVNvdXJjZSxcbiAgdHlwZSBVc2VEYXRhU291cmNlLFxuICB0eXBlIEltbXV0YWJsZU9iamVjdCxcbn0gZnJvbSAnamltdS1jb3JlJ1xuXG5leHBvcnQgaW50ZXJmYWNlIEZpbHRlckRyaWxsRG93bkNvbmZpZyB7XG4gIC8qKiBEYXRhIHNvdXJjZSBvZiB0aGUgY2hhcnQgcmVjZWl2aW5nIHRoZSBmaWx0ZXIgKi9cbiAgYWN0aW9uVXNlRGF0YVNvdXJjZTogVXNlRGF0YVNvdXJjZVxuICAvKiogRmllbGQgbmFtZSBpbiB0aGUgdHJpZ2dlciAoc291cmNlKSByZWNvcmRzIHRvIHJlYWQgY2F0ZWdvcnkgdmFsdWVzIGZyb20gKi9cbiAgdHJpZ2dlckZpZWxkTmFtZTogc3RyaW5nXG4gIC8qKiBGaWVsZCBuYW1lIGluIHRoZSB0YXJnZXQgZGF0YSBzb3VyY2UgdG8gZmlsdGVyIGJ5ICovXG4gIGFjdGlvbkZpZWxkTmFtZTogc3RyaW5nXG59XG5cbmV4cG9ydCB0eXBlIElNRmlsdGVyRHJpbGxEb3duQ29uZmlnID0gSW1tdXRhYmxlT2JqZWN0PEZpbHRlckRyaWxsRG93bkNvbmZpZz5cblxuLy8gS2V5IHVzZWQgdG8gc3RvcmUvY2xlYXIgdGhlIGRyaWxsLWRvd24gV0hFUkUgdmlhIHVwZGF0ZVF1ZXJ5UGFyYW1zXG5jb25zdCBEUklMTF9ET1dOX1dJREdFVF9JRF9QUkVGSVggPSAnX19jaGFydF9kcmlsbGRvd25fXydcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgRmlsdGVyRGF0YVJlY29yZHNBY3Rpb24gZXh0ZW5kcyBBYnN0cmFjdE1lc3NhZ2VBY3Rpb24ge1xuICBmaWx0ZXJNZXNzYWdlRGVzY3JpcHRpb24obWVzc2FnZURlc2NyaXB0aW9uOiBNZXNzYWdlRGVzY3JpcHRpb24pOiBib29sZWFuIHtcbiAgICByZXR1cm4gbWVzc2FnZURlc2NyaXB0aW9uLm1lc3NhZ2VUeXBlID09PSBNZXNzYWdlVHlwZS5EYXRhUmVjb3Jkc1NlbGVjdGlvbkNoYW5nZVxuICB9XG5cbiAgZmlsdGVyTWVzc2FnZShfbWVzc2FnZTogTWVzc2FnZSk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0cnVlXG4gIH1cblxuICBvblJlbW92ZUxpc3RlbihfbWVzc2FnZVR5cGU6IE1lc3NhZ2VUeXBlLCBfbWVzc2FnZVdpZGdldElkPzogc3RyaW5nKTogdm9pZCB7XG4gICAgLy8gV2hlbiB0aGUgYWN0aW9uIGxpbmsgaXMgcmVtb3ZlZCwgY2xlYXIgYW55IGFjdGl2ZSBkcmlsbC1kb3duIGZpbHRlclxuICAgIHRoaXMuX2NsZWFyRmlsdGVyKClcbiAgfVxuXG4gIGFzeW5jIG9uRXhlY3V0ZShtZXNzYWdlOiBNZXNzYWdlLCBhY3Rpb25Db25maWc/OiBJTUZpbHRlckRyaWxsRG93bkNvbmZpZyk6IFByb21pc2U8Ym9vbGVhbj4ge1xuICAgIGlmIChtZXNzYWdlLnR5cGUgIT09IE1lc3NhZ2VUeXBlLkRhdGFSZWNvcmRzU2VsZWN0aW9uQ2hhbmdlKSByZXR1cm4gdHJ1ZVxuXG4gICAgY29uc3Qgc2VsZWN0aW9uTXNnID0gbWVzc2FnZSBhcyBEYXRhUmVjb3Jkc1NlbGVjdGlvbkNoYW5nZU1lc3NhZ2VcbiAgICBjb25zdCByZWNvcmRzID0gc2VsZWN0aW9uTXNnLnJlY29yZHMgPz8gW11cblxuICAgIGNvbnN0IGNmZyA9IGFjdGlvbkNvbmZpZz8uYXNNdXRhYmxlXG4gICAgICA/IChhY3Rpb25Db25maWcgYXMgYW55KS5hc011dGFibGUoeyBkZWVwOiB0cnVlIH0pIGFzIEZpbHRlckRyaWxsRG93bkNvbmZpZ1xuICAgICAgOiBhY3Rpb25Db25maWcgYXMgdW5rbm93biBhcyBGaWx0ZXJEcmlsbERvd25Db25maWdcblxuICAgIGlmICghY2ZnPy5hY3Rpb25Vc2VEYXRhU291cmNlPy5kYXRhU291cmNlSWQpIHtcbiAgICAgIC8vIEZhbGxiYWNrOiB0cnkgdG8gcmVzb2x2ZSBmcm9tIHdpZGdldCdzIG93biB1c2VEYXRhU291cmNlc1xuICAgICAgdGhpcy5fYXBwbHlGaWx0ZXJGcm9tV2lkZ2V0RFMocmVjb3JkcywgY2ZnKVxuICAgICAgcmV0dXJuIHRydWVcbiAgICB9XG5cbiAgICBjb25zdCBkcyA9IERhdGFTb3VyY2VNYW5hZ2VyLmdldEluc3RhbmNlKCkuZ2V0RGF0YVNvdXJjZShjZmcuYWN0aW9uVXNlRGF0YVNvdXJjZS5kYXRhU291cmNlSWQpIGFzIFF1ZXJpYWJsZURhdGFTb3VyY2VcbiAgICBpZiAoIWRzKSByZXR1cm4gdHJ1ZVxuXG4gICAgY29uc3Qgd2hlcmVTUUwgPSByZWNvcmRzLmxlbmd0aCA9PT0gMFxuICAgICAgPyAnJ1xuICAgICAgOiB0aGlzLl9idWlsZFdoZXJlU1FMKHJlY29yZHMsIGNmZylcblxuICAgIDsoZHMgYXMgYW55KS51cGRhdGVRdWVyeVBhcmFtcyh7IHdoZXJlOiB3aGVyZVNRTCB8fCAnMT0xJyB9LCBgJHtEUklMTF9ET1dOX1dJREdFVF9JRF9QUkVGSVh9JHt0aGlzLndpZGdldElkfWApXG4gICAgcmV0dXJuIHRydWVcbiAgfVxuXG4gIC8vIOKUgOKUgCBoZWxwZXJzIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuXG4gIHByaXZhdGUgX2J1aWxkV2hlcmVTUUwoXG4gICAgcmVjb3JkczogRGF0YVJlY29yZHNTZWxlY3Rpb25DaGFuZ2VNZXNzYWdlWydyZWNvcmRzJ10sXG4gICAgY2ZnOiBGaWx0ZXJEcmlsbERvd25Db25maWdcbiAgKTogc3RyaW5nIHtcbiAgICBjb25zdCB0cmlnZ2VyRmllbGQgPSBjZmc/LnRyaWdnZXJGaWVsZE5hbWVcbiAgICBjb25zdCBhY3Rpb25GaWVsZCA9IGNmZz8uYWN0aW9uRmllbGROYW1lXG5cbiAgICBpZiAoIXRyaWdnZXJGaWVsZCB8fCAhYWN0aW9uRmllbGQpIHJldHVybiAnJ1xuXG4gICAgY29uc3QgdmFsdWVzID0gcmVjb3Jkc1xuICAgICAgLm1hcChyID0+IHtcbiAgICAgICAgY29uc3QgZGF0YSA9IHIuZ2V0RGF0YSgpXG4gICAgICAgIHJldHVybiBkYXRhW3RyaWdnZXJGaWVsZF1cbiAgICAgIH0pXG4gICAgICAuZmlsdGVyKHYgPT4gdiAhPT0gdW5kZWZpbmVkICYmIHYgIT09IG51bGwpXG5cbiAgICBpZiAodmFsdWVzLmxlbmd0aCA9PT0gMCkgcmV0dXJuICcnXG5cbiAgICBjb25zdCB1bmlxdWUgPSBbLi4ubmV3IFNldCh2YWx1ZXMpXVxuICAgIGNvbnN0IGlzTnVtZXJpYyA9IHVuaXF1ZS5ldmVyeSh2ID0+IHR5cGVvZiB2ID09PSAnbnVtYmVyJyB8fCAodHlwZW9mIHYgPT09ICdzdHJpbmcnICYmICFpc05hTihOdW1iZXIodikpKSlcblxuICAgIGNvbnN0IGxpc3QgPSB1bmlxdWUubWFwKHYgPT5cbiAgICAgIGlzTnVtZXJpYyA/IFN0cmluZyh2KSA6IGAnJHtTdHJpbmcodikucmVwbGFjZSgvJy9nLCBcIicnXCIpfSdgXG4gICAgKS5qb2luKCcsICcpXG5cbiAgICByZXR1cm4gYCR7YWN0aW9uRmllbGR9IElOICgke2xpc3R9KWBcbiAgfVxuXG4gIHByaXZhdGUgX2FwcGx5RmlsdGVyRnJvbVdpZGdldERTKFxuICAgIHJlY29yZHM6IERhdGFSZWNvcmRzU2VsZWN0aW9uQ2hhbmdlTWVzc2FnZVsncmVjb3JkcyddLFxuICAgIGNmZz86IEZpbHRlckRyaWxsRG93bkNvbmZpZ1xuICApOiB2b2lkIHtcbiAgICAvLyBSZXNvbHZlIHRoZSB3aWRnZXQncyBkYXRhIHNvdXJjZSBmcm9tIGFwcCBjb25maWdcbiAgICBjb25zdCBhcHBDb25maWcgPSBnZXRBcHBTdG9yZSgpLmdldFN0YXRlKCkuYXBwQ29uZmlnXG4gICAgY29uc3Qgd2lkZ2V0Q29uZmlnID0gYXBwQ29uZmlnPy53aWRnZXRzPy5bdGhpcy53aWRnZXRJZF1cbiAgICBjb25zdCB1c2VEYXRhU291cmNlczogVXNlRGF0YVNvdXJjZVtdID0gd2lkZ2V0Q29uZmlnPy51c2VEYXRhU291cmNlcyA/PyBbXVxuXG4gICAgdXNlRGF0YVNvdXJjZXMuZm9yRWFjaCh1ZHMgPT4ge1xuICAgICAgY29uc3QgZHMgPSBEYXRhU291cmNlTWFuYWdlci5nZXRJbnN0YW5jZSgpLmdldERhdGFTb3VyY2UodWRzLmRhdGFTb3VyY2VJZCkgYXMgUXVlcmlhYmxlRGF0YVNvdXJjZVxuICAgICAgaWYgKCFkcyB8fCB0eXBlb2YgKGRzIGFzIGFueSkudXBkYXRlUXVlcnlQYXJhbXMgIT09ICdmdW5jdGlvbicpIHJldHVyblxuXG4gICAgICBjb25zdCB3aGVyZVNRTCA9IHJlY29yZHMubGVuZ3RoID09PSAwXG4gICAgICAgID8gJydcbiAgICAgICAgOiB0aGlzLl9idWlsZFdoZXJlU1FMKHJlY29yZHMsIGNmZyA/PyB7IHRyaWdnZXJGaWVsZE5hbWU6ICcnLCBhY3Rpb25GaWVsZE5hbWU6ICcnLCBhY3Rpb25Vc2VEYXRhU291cmNlOiB1ZHMgfSlcblxuICAgICAgOyhkcyBhcyBhbnkpLnVwZGF0ZVF1ZXJ5UGFyYW1zKFxuICAgICAgICB7IHdoZXJlOiB3aGVyZVNRTCB8fCAnMT0xJyB9LFxuICAgICAgICBgJHtEUklMTF9ET1dOX1dJREdFVF9JRF9QUkVGSVh9JHt0aGlzLndpZGdldElkfWBcbiAgICAgIClcbiAgICB9KVxuICB9XG5cbiAgcHJpdmF0ZSBfY2xlYXJGaWx0ZXIoKTogdm9pZCB7XG4gICAgY29uc3QgYXBwQ29uZmlnID0gZ2V0QXBwU3RvcmUoKS5nZXRTdGF0ZSgpLmFwcENvbmZpZ1xuICAgIGNvbnN0IHdpZGdldENvbmZpZyA9IGFwcENvbmZpZz8ud2lkZ2V0cz8uW3RoaXMud2lkZ2V0SWRdXG4gICAgY29uc3QgdXNlRGF0YVNvdXJjZXM6IFVzZURhdGFTb3VyY2VbXSA9IHdpZGdldENvbmZpZz8udXNlRGF0YVNvdXJjZXMgPz8gW11cblxuICAgIHVzZURhdGFTb3VyY2VzLmZvckVhY2godWRzID0+IHtcbiAgICAgIGNvbnN0IGRzID0gRGF0YVNvdXJjZU1hbmFnZXIuZ2V0SW5zdGFuY2UoKS5nZXREYXRhU291cmNlKHVkcy5kYXRhU291cmNlSWQpIGFzIFF1ZXJpYWJsZURhdGFTb3VyY2VcbiAgICAgIGlmIChkcyAmJiB0eXBlb2YgKGRzIGFzIGFueSkudXBkYXRlUXVlcnlQYXJhbXMgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgOyhkcyBhcyBhbnkpLnVwZGF0ZVF1ZXJ5UGFyYW1zKHsgd2hlcmU6ICcxPTEnIH0sIGAke0RSSUxMX0RPV05fV0lER0VUX0lEX1BSRUZJWH0ke3RoaXMud2lkZ2V0SWR9YClcbiAgICAgIH1cbiAgICB9KVxuICB9XG59XG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=