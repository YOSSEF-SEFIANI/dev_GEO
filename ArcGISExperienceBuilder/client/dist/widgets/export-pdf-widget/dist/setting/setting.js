System.register(["jimu-core","jimu-ui","jimu-ui/advanced/setting-components"], function(__WEBPACK_DYNAMIC_EXPORT__, __system_context__) {
	var __WEBPACK_EXTERNAL_MODULE_jimu_core__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_ui__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_setting_components__ = {};
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_core__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_ui__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_setting_components__, "__esModule", { value: true });
	return {
		setters: [
			function(module) {
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_core__[key] = module[key];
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

/***/ "jimu-core":
/*!****************************!*\
  !*** external "jimu-core" ***!
  \****************************/
/***/ ((module) => {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_core__;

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
/*!***************************************************************************!*\
  !*** ./your-extensions/widgets/export-pdf-widget/src/setting/setting.tsx ***!
  \***************************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __set_webpack_public_path__: () => (/* binding */ __set_webpack_public_path__),
/* harmony export */   "default": () => (/* binding */ Setting)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var jimu_ui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jimu-ui */ "jimu-ui");
/* harmony import */ var jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! jimu-ui/advanced/setting-components */ "jimu-ui/advanced/setting-components");
/** @jsx jsx */
/**
 * setting.tsx — Panneau de configuration du widget Export PDF Hybride
 *
 * Permet au constructeur d'appli ExB de configurer :
 *   - URL du GP Service
 *   - Qualité par défaut
 *   - Titre par défaut
 *   - Organisme
 *   - Sélection des widgets à capturer
 *   - Options de capture (scale, delay, etc.)
 *   - Options de polling (interval, timeout)
 */



const settingStyles = (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
  .epw-setting {
    font-family: "Avenir Next", "Helvetica Neue", Arial, sans-serif;
  }

  /* ── Fix: empêcher le texte vertical dans les labels ── */
  .jimu-widget-setting .setting-row .setting-row-label {
    white-space: normal;
    word-break: normal;
    overflow-wrap: break-word;
    min-width: 0;
    flex-shrink: 1;
    font-size: 13px;
    line-height: 1.4;
    color: #333;
  }

  .jimu-widget-setting .setting-row {
    flex-wrap: wrap;
  }

  .epw-setting-header {
    font-size: 13px;
    font-weight: 700;
    color: #1a3c5e;
    margin-bottom: 8px;
  }

  .epw-setting-help {
    font-size: 11px;
    color: #7f8c8d;
    margin-top: 4px;
  }

  .epw-collapsible-header {
    font-size: 12px;
    font-weight: 600;
    color: #2c5f8a;
    cursor: pointer;
    padding: 8px 0;
    border-bottom: 1px solid #ecf0f1;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .epw-collapsible-header:hover {
    color: #1a3c5e;
  }

  .epw-widget-list {
    max-height: 250px;
    overflow-y: auto;
    border: 1px solid #e0e0e0;
    border-radius: 4px;
    padding: 8px;
    margin-top: 8px;
    background: #fafafa;
  }

  /* ── Item de widget dans la liste ── */
  .epw-widget-item {
    display: flex;
    flex-direction: column;
    padding: 6px 8px;
    margin: 3px 0;
    border-radius: 6px;
    background: white;
    border: 1px solid #e8e8e8;
    transition: border-color 0.15s, background 0.15s;
  }

  .epw-widget-item:hover {
    border-color: #2c5f8a;
    background: #f5f9fc;
  }

  .epw-widget-item.is-selected {
    border-color: #2c5f8a;
    background: #f0f6fc;
  }

  /* Ligne principale : checkbox + icône + label + badge */
  .epw-widget-item-header {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 28px;
  }

  .epw-widget-item-info {
    display: flex;
    align-items: center;
    gap: 6px;
    flex: 1;
    min-width: 0;
  }

  .epw-widget-item-label {
    font-size: 12px;
    font-weight: 500;
    color: #222;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    flex: 1;
  }

  .epw-widget-type-badge {
    flex-shrink: 0;
    font-size: 9px;
    font-weight: 600;
    padding: 2px 7px;
    border-radius: 10px;
    background: #e0e0e0;
    color: #555;
    text-transform: uppercase;
    letter-spacing: 0.3px;
  }

  .epw-widget-type-badge.map       { background: #4a90d9; color: white; }
  .epw-widget-type-badge.chart     { background: #27ae60; color: white; }
  .epw-widget-type-badge.table     { background: #e67e22; color: white; }
  .epw-widget-type-badge.indicator { background: #9b59b6; color: white; }
  .epw-widget-type-badge.other     { background: #95a5a6; color: white; }

  /* Sous-sections (titre, config table) — indentées sous la checkbox */
  .epw-widget-item-sub {
    margin-top: 6px;
    padding-left: 28px;
    min-width: 0;
    overflow: hidden;
  }

  /* Ligne titre personnalisé */
  .epw-widget-title-row {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    overflow: hidden;
  }

  .epw-widget-title-label {
    font-size: 10px;
    color: #666;
    white-space: nowrap;
    flex-shrink: 0;
  }

  /* Bloc config Feature Layer pour les tables */
  .epw-table-config {
    margin-top: 6px;
    padding: 8px 10px;
    background: #fff8e6;
    border-radius: 4px;
    border: 1px solid #f0c36d;
  }

  .epw-table-config-title {
    font-size: 11px;
    font-weight: 600;
    color: #7a5c1e;
    margin-bottom: 6px;
  }

  .epw-table-config-row {
    margin-bottom: 6px;
  }

  .epw-table-config-row:last-child {
    margin-bottom: 0;
  }

  .epw-table-config-label {
    display: block;
    font-size: 10px;
    color: #666;
    margin-bottom: 2px;
  }

  .epw-table-config-fields {
    display: flex;
    gap: 8px;
  }

  .epw-table-config-fields > div {
    flex: 1;
    min-width: 0;
  }

  /* Actions de sélection rapide */
  .epw-selection-actions {
    display: flex;
    gap: 8px;
    margin-top: 8px;
    flex-wrap: wrap;
  }

  .epw-no-widgets {
    text-align: center;
    color: #888;
    padding: 20px;
    font-style: italic;
  }

  /* ── Liste des éléments du rapport (nouvelle UI) ── */
  .epw-elements-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 8px;
  }

  .epw-element-card {
    border: 1px solid #d6dde3;
    border-radius: 6px;
    background: #ffffff;
    padding: 10px 12px;
    position: relative;
    transition: border-color 0.15s, box-shadow 0.15s;
  }

  .epw-element-card:hover {
    border-color: #2c5f8a;
    box-shadow: 0 1px 4px rgba(44, 95, 138, 0.12);
  }

  .epw-element-card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 8px;
  }

  .epw-element-card-title {
    font-size: 11px;
    font-weight: 600;
    color: #2c5f8a;
    text-transform: uppercase;
    letter-spacing: 0.4px;
  }

  .epw-element-card-actions {
    display: flex;
    gap: 4px;
  }

  .epw-element-card-actions button {
    padding: 2px 6px;
    font-size: 11px;
    line-height: 1;
  }

  .epw-element-field {
    margin-bottom: 6px;
  }

  .epw-element-field:last-child {
    margin-bottom: 0;
  }

  .epw-element-field-label {
    display: block;
    font-size: 11px;
    color: #555;
    margin-bottom: 3px;
    font-weight: 500;
  }

  .epw-element-empty {
    text-align: center;
    color: #888;
    padding: 24px 12px;
    font-style: italic;
    background: #fafbfc;
    border: 1px dashed #d6dde3;
    border-radius: 6px;
  }
`;
/**
 * Détermine le type de widget à partir de son manifest/uri
 */
function getWidgetType(widgetUri, widgetLabel) {
    var _a, _b;
    const uri = (_a = widgetUri === null || widgetUri === void 0 ? void 0 : widgetUri.toLowerCase()) !== null && _a !== void 0 ? _a : "";
    const label = (_b = widgetLabel === null || widgetLabel === void 0 ? void 0 : widgetLabel.toLowerCase()) !== null && _b !== void 0 ? _b : "";
    // Détection des graphiques/charts (priorité haute car "chart" peut être dans d'autres contextes)
    if (uri.includes("chart") ||
        uri.includes("serial-chart") ||
        uri.includes("pie-chart") ||
        uri.includes("bar-chart") ||
        uri.includes("line-chart") ||
        uri.includes("area-chart") ||
        uri.includes("scatter-chart") ||
        uri.includes("histogram") ||
        label.includes("chart") ||
        label.includes("graphique") ||
        label.includes("diagramme") ||
        label.includes("total par") ||
        label.includes("evolution") ||
        label.includes("évolution") ||
        label.includes("répartition") ||
        label.includes("distribution")) {
        return "chart";
    }
    // Détection des cartes (après chart pour éviter les faux positifs)
    if (uri.includes("arcgis-map") ||
        uri.includes("webmap") ||
        uri.includes("mapview") ||
        uri.includes("/map/") ||
        uri.includes("-map") ||
        (uri.includes("map") &&
            !uri.includes("bitmap") &&
            !uri.includes("heatmap")) ||
        label.includes("carte") ||
        (label.includes("map") && !label.includes("bitmap"))) {
        return "map";
    }
    // Détection des tableaux
    if (uri.includes("table") ||
        uri.includes("feature-info") ||
        uri.includes("featureinfo") ||
        uri.includes("attribute-table") ||
        uri.includes("data-table") ||
        uri.includes("grid") ||
        label.includes("table") ||
        label.includes("tableau") ||
        label.includes("données") ||
        label.includes("attributs")) {
        return "table";
    }
    // Détection des listes
    if (uri.includes("list") ||
        uri.includes("feature-list") ||
        label.includes("liste") ||
        label.includes("list")) {
        return "table";
    }
    // Détection des indicateurs
    if (uri.includes("indicator") ||
        uri.includes("gauge") ||
        uri.includes("number") ||
        uri.includes("kpi") ||
        uri.includes("stat") ||
        label.includes("indicator") ||
        label.includes("indicateur") ||
        label.includes("kpi") ||
        label.includes("valeur") ||
        label.includes("total") ||
        label.includes("count") ||
        label.includes("moyenne") ||
        label.includes("somme")) {
        return "indicator";
    }
    return "other";
}
/**
 * Icône du type de widget
 */
function getWidgetTypeIcon(type) {
    switch (type) {
        case "map":
            return "🗺️";
        case "chart":
            return "📊";
        case "table":
            return "📋";
        case "indicator":
            return "📈";
        default:
            return "🔲";
    }
}
class Setting extends jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.PureComponent {
    constructor(props) {
        super(props);
        /**
         * Force la mise à jour de la liste des widgets
         */
        this.refreshWidgetList = () => {
            this.setState((prevState) => ({ refreshKey: prevState.refreshKey + 1 }));
        };
        /**
         * Met à jour un champ de configuration
         */
        this.updateConfig = (key, value) => {
            this.props.onSettingChange({
                id: this.props.id,
                config: this.props.config.set(key, value),
            });
        };
        /**
         * Récupère la liste des widgets disponibles dans l'application
         */
        this.getAvailableWidgets = () => {
            var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o;
            const { id: currentWidgetId } = this.props;
            const widgets = [];
            // Essayer d'obtenir appConfig depuis props
            let appConfig = this.props.appConfig;
            console.log("[Export PDF] appConfig depuis props:", !!appConfig, (appConfig === null || appConfig === void 0 ? void 0 : appConfig.widgets) ? Object.keys(appConfig.widgets) : "pas de widgets");
            // Dans le Builder, les widgets de l'APP sont dans appStateInBuilder.appConfig
            // et non dans appConfig (qui contient les widgets du builder lui-même)
            if (!appConfig || !appConfig.widgets) {
                try {
                    const state = (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.getAppStore)().getState();
                    console.log("[Export PDF] State keys:", Object.keys(state || {}));
                    // IMPORTANT: Dans ExB Builder, l'appConfig de l'app en cours d'édition
                    // est dans state.appStateInBuilder.appConfig
                    if ((_b = (_a = state === null || state === void 0 ? void 0 : state.appStateInBuilder) === null || _a === void 0 ? void 0 : _a.appConfig) === null || _b === void 0 ? void 0 : _b.widgets) {
                        appConfig = state.appStateInBuilder.appConfig;
                        console.log("[Export PDF] Utilisation de appStateInBuilder.appConfig");
                    }
                    else if ((_c = state === null || state === void 0 ? void 0 : state.appConfig) === null || _c === void 0 ? void 0 : _c.widgets) {
                        appConfig = state.appConfig;
                        console.log("[Export PDF] Utilisation de state.appConfig");
                    }
                }
                catch (e) {
                    console.log("[Export PDF] Erreur lors de l'accès au store:", e);
                }
            }
            // Fallback 2: essayer window._appState ou jimuConfig
            if (!appConfig || !appConfig.widgets) {
                try {
                    const win = window;
                    // Chercher dans différents emplacements possibles
                    const possibleConfigs = [
                        (_d = win._appState) === null || _d === void 0 ? void 0 : _d.appConfig,
                        (_e = win.jimuConfig) === null || _e === void 0 ? void 0 : _e.appConfig,
                        win._appConfig,
                        (_g = (_f = win.parent) === null || _f === void 0 ? void 0 : _f._appState) === null || _g === void 0 ? void 0 : _g.appConfig,
                        (_j = (_h = win.parent) === null || _h === void 0 ? void 0 : _h.jimuConfig) === null || _j === void 0 ? void 0 : _j.appConfig,
                    ];
                    for (const cfg of possibleConfigs) {
                        if ((cfg === null || cfg === void 0 ? void 0 : cfg.widgets) && Object.keys(cfg.widgets).length > 0) {
                            // Vérifier que ce n'est pas les widgets du builder
                            const widgetIds = Object.keys(cfg.widgets);
                            const isBuilderConfig = widgetIds.some((id) => ["header", "status-bar", "app-loader", "builder-entry"].includes(id));
                            if (!isBuilderConfig) {
                                appConfig = cfg;
                                console.log("[Export PDF] Utilisation de window config:", widgetIds);
                                break;
                            }
                        }
                    }
                }
                catch (e) {
                    console.log("[Export PDF] Erreur fallback window:", e);
                }
            }
            // Fallback 3: Chercher dans l'iframe de prévisualisation
            if (!appConfig || !appConfig.widgets) {
                try {
                    const previewIframe = document.querySelector('iframe[id*="preview"], iframe[class*="preview"], iframe[src*="preview"]');
                    if (previewIframe === null || previewIframe === void 0 ? void 0 : previewIframe.contentWindow) {
                        const iframeWin = previewIframe.contentWindow;
                        const iframeState = (_m = (_l = (_k = iframeWin.getAppStore) === null || _k === void 0 ? void 0 : _k.call(iframeWin)) === null || _l === void 0 ? void 0 : _l.getState) === null || _m === void 0 ? void 0 : _m.call(_l);
                        if ((_o = iframeState === null || iframeState === void 0 ? void 0 : iframeState.appConfig) === null || _o === void 0 ? void 0 : _o.widgets) {
                            appConfig = iframeState.appConfig;
                            console.log("[Export PDF] Utilisation de iframe preview appConfig");
                        }
                    }
                }
                catch (e) {
                    console.log("[Export PDF] Erreur accès iframe:", e);
                }
            }
            if (!appConfig || !appConfig.widgets) {
                console.log("[Export PDF] appConfig.widgets non disponible - tentative de détection DOM");
                // Fallback final: Détecter les widgets par le DOM
                return this.getWidgetsFromDOM(currentWidgetId);
            }
            // Gérer les objets Immutable.js
            let widgetsObj;
            try {
                if (typeof appConfig.widgets.toJS === "function") {
                    widgetsObj = appConfig.widgets.toJS();
                }
                else if (typeof appConfig.widgets.asMutable === "function") {
                    widgetsObj = appConfig.widgets.asMutable({ deep: true });
                }
                else {
                    widgetsObj = appConfig.widgets;
                }
            }
            catch (e) {
                console.log("[Export PDF] Erreur conversion Immutable:", e);
                widgetsObj = appConfig.widgets;
            }
            const widgetIds = Object.keys(widgetsObj || {});
            console.log("[Export PDF] Widgets trouvés dans appConfig:", widgetIds.length, widgetIds);
            // Parcourir tous les widgets de l'application
            widgetIds.forEach((widgetId) => {
                var _a, _b;
                const widget = widgetsObj[widgetId];
                if (!widget)
                    return;
                // Exclure le widget actuel (export-pdf)
                if (widgetId === currentWidgetId)
                    return;
                // Récupérer l'URI du widget
                const uri = (widget.uri || ((_a = widget.manifest) === null || _a === void 0 ? void 0 : _a.uri) || "").toLowerCase();
                // Liste des widgets système à exclure (ExB builder widgets)
                const systemWidgetPatterns = [
                    "layout-",
                    "controller",
                    "window-",
                    "placeholder",
                    "app-loader",
                    "app-setting",
                    "builder",
                    "sidebar",
                    "menu",
                    "header",
                    "footer",
                    "navigation",
                    "toolbar",
                    "theme",
                    "splash",
                    "loading",
                    "share",
                    "print",
                    "fullscreen",
                    "zoom",
                    "home",
                    "compass",
                    "scale-bar",
                    "basemap",
                    "layer-list",
                    "legend",
                    "search",
                    "coordinate",
                    "measurement",
                    "draw",
                    "edit",
                    "selection",
                    "filter",
                    "query",
                    "bookmark",
                    "extent-navigate",
                    "fly",
                ];
                // Vérifier si c'est un widget système par son URI
                const isSystemByUri = systemWidgetPatterns.some((pattern) => uri.includes(pattern));
                // Vérifier si c'est un widget système par son ID ou label
                const widgetLabel = widget.label || ((_b = widget.manifest) === null || _b === void 0 ? void 0 : _b.label) || widget.id || widgetId;
                const labelLower = widgetLabel.toLowerCase();
                const idLower = widgetId.toLowerCase();
                const isSystemByName = systemWidgetPatterns.some((pattern) => labelLower.includes(pattern) || idLower.includes(pattern)) ||
                    labelLower.includes("barre") ||
                    labelLower.includes("créer") ||
                    labelLower.includes("nouvelle");
                // Exclure les widgets système
                if (isSystemByUri || isSystemByName) {
                    console.log(`[Export PDF] Widget système exclu: ${widgetId} (${widgetLabel})`);
                    return;
                }
                // Exclure les widgets sans URI valide
                if (!uri)
                    return;
                const widgetType = getWidgetType(uri, widgetLabel);
                // Tous les types sont inclus (map, chart, table, indicator, other)
                console.log(`[Export PDF] Widget utilisateur ajouté: ${widgetId} (${widgetLabel}) - type: ${widgetType} - uri: ${uri}`);
                widgets.push({
                    id: widgetId,
                    label: widgetLabel,
                    type: widgetType,
                    uri: uri,
                });
            });
            // Trier par type puis par label
            return widgets.sort((a, b) => {
                var _a, _b;
                const typeOrder = { map: 0, chart: 1, indicator: 2, table: 3, other: 4 };
                const typeCompare = ((_a = typeOrder[a.type]) !== null && _a !== void 0 ? _a : 5) - ((_b = typeOrder[b.type]) !== null && _b !== void 0 ? _b : 5);
                if (typeCompare !== 0)
                    return typeCompare;
                return a.label.localeCompare(b.label);
            });
        };
        /**
         * Fallback: Détecter les widgets par analyse du DOM
         */
        this.getWidgetsFromDOM = (currentWidgetId) => {
            const widgets = [];
            const seenIds = new Set();
            // Fonction pour analyser un document (principal ou iframe)
            const scanDocument = (doc, source) => {
                try {
                    // Chercher les widgets ExB avec data-widgetid
                    const widgetElements = doc.querySelectorAll("[data-widgetid]");
                    console.log(`[Export PDF] ${source}: ${widgetElements.length} éléments avec data-widgetid`);
                    widgetElements.forEach((el) => {
                        const widgetId = el.getAttribute("data-widgetid");
                        if (!widgetId ||
                            widgetId === currentWidgetId ||
                            seenIds.has(widgetId))
                            return;
                        // Exclure les widgets système
                        if (this.isSystemWidget(widgetId, "")) {
                            console.log(`[Export PDF] ${source}: Widget système exclu:`, widgetId);
                            return;
                        }
                        seenIds.add(widgetId);
                        const { type: widgetType, label: widgetLabel } = this.detectWidgetTypeFromDOM(el, widgetId);
                        // Tous les types sont inclus (map, chart, table, indicator, other)
                        console.log(`[Export PDF] ${source}: Widget trouvé: ${widgetId} (${widgetLabel}) - type: ${widgetType}`);
                        widgets.push({
                            id: widgetId,
                            label: widgetLabel,
                            type: widgetType,
                            uri: "dom-detected",
                        });
                    });
                    // Chercher aussi les widgets jimu par classe
                    const jimuWidgets = doc.querySelectorAll('[class*="jimu-widget"], [class*="widget-"]');
                    console.log(`[Export PDF] ${source}: ${jimuWidgets.length} éléments avec classes jimu-widget`);
                    jimuWidgets.forEach((el) => {
                        // Extraire l'ID depuis les classes ou attributs
                        const classList = Array.from(el.classList);
                        let widgetId = el.getAttribute("data-widgetid");
                        if (!widgetId) {
                            // Essayer d'extraire depuis les classes comme "widget_widget_1"
                            for (const cls of classList) {
                                const match = cls.match(/widget[_-](\w+)/i);
                                if (match &&
                                    !["header", "footer", "sidebar", "content"].includes(match[1])) {
                                    widgetId = match[1];
                                    break;
                                }
                            }
                        }
                        if (!widgetId ||
                            widgetId === currentWidgetId ||
                            seenIds.has(widgetId))
                            return;
                        if (this.isSystemWidget(widgetId, classList.join(" ")))
                            return;
                        seenIds.add(widgetId);
                        const { type: widgetType, label: widgetLabel } = this.detectWidgetTypeFromDOM(el, widgetId);
                        // Tous les types sont inclus (map, chart, table, indicator, other)
                        console.log(`[Export PDF] ${source}: Widget jimu trouvé: ${widgetId} (${widgetLabel}) - type: ${widgetType}`);
                        widgets.push({
                            id: widgetId,
                            label: widgetLabel,
                            type: widgetType,
                            uri: "dom-detected",
                        });
                    });
                }
                catch (e) {
                    console.log(`[Export PDF] Erreur scan ${source}:`, e);
                }
            };
            // 1. Scanner le document principal
            scanDocument(document, "Document principal");
            // 2. Scanner toutes les iframes (preview, etc.)
            try {
                const iframes = document.querySelectorAll("iframe");
                console.log(`[Export PDF] Nombre d'iframes:`, iframes.length);
                iframes.forEach((iframe, index) => {
                    var _a;
                    try {
                        const iframeDoc = iframe.contentDocument || ((_a = iframe.contentWindow) === null || _a === void 0 ? void 0 : _a.document);
                        if (iframeDoc) {
                            scanDocument(iframeDoc, `iframe[${index}]`);
                        }
                    }
                    catch (e) {
                        // CORS peut bloquer l'accès
                        console.log(`[Export PDF] Impossible d'accéder à iframe[${index}]`);
                    }
                });
            }
            catch (e) {
                console.log("[Export PDF] Erreur scan iframes:", e);
            }
            // 3. Si toujours rien, chercher les éléments visuels (canvas, svg avec graphiques)
            if (widgets.length === 0) {
                console.log("[Export PDF] Recherche d'éléments visuels (canvas, svg)...");
                try {
                    // Chercher les canvas (souvent des charts)
                    const canvases = document.querySelectorAll("canvas");
                    canvases.forEach((canvas, idx) => {
                        // Vérifier si c'est dans un widget
                        const parent = canvas.closest("[data-widgetid], [class*='widget']");
                        if (parent && !seenIds.has(`canvas_${idx}`)) {
                            seenIds.add(`canvas_${idx}`);
                            const parentId = parent.getAttribute("data-widgetid") || `chart_${idx}`;
                            widgets.push({
                                id: parentId,
                                label: `Graphique ${idx + 1}`,
                                type: "chart",
                                uri: "canvas-detected",
                            });
                            console.log(`[Export PDF] Canvas détecté comme chart: ${parentId}`);
                        }
                    });
                    // Chercher les SVG (charts, graphiques)
                    const svgs = document.querySelectorAll("svg");
                    svgs.forEach((svg, idx) => {
                        // Ignorer les petites icônes SVG
                        const rect = svg.getBoundingClientRect();
                        if (rect.width < 100 || rect.height < 100)
                            return;
                        const parent = svg.closest("[data-widgetid], [class*='widget'], [class*='chart']");
                        if (parent && !seenIds.has(`svg_${idx}`)) {
                            seenIds.add(`svg_${idx}`);
                            const parentId = parent.getAttribute("data-widgetid") || `chart_svg_${idx}`;
                            widgets.push({
                                id: parentId,
                                label: `Graphique ${idx + 1}`,
                                type: "chart",
                                uri: "svg-detected",
                            });
                            console.log(`[Export PDF] SVG détecté comme chart: ${parentId} (${rect.width}x${rect.height})`);
                        }
                    });
                    // Chercher les cartes ArcGIS
                    const mapViews = document.querySelectorAll(".esri-view, .esri-map-view, [class*='arcgis-map']");
                    mapViews.forEach((mapEl, idx) => {
                        const parent = mapEl.closest("[data-widgetid], [class*='widget']");
                        if (parent && !seenIds.has(`map_${idx}`)) {
                            seenIds.add(`map_${idx}`);
                            const parentId = parent.getAttribute("data-widgetid") || `map_${idx}`;
                            widgets.push({
                                id: parentId,
                                label: `Carte ${idx + 1}`,
                                type: "map",
                                uri: "esri-detected",
                            });
                            console.log(`[Export PDF] MapView ESRI détectée: ${parentId}`);
                        }
                    });
                }
                catch (e) {
                    console.log("[Export PDF] Erreur recherche éléments visuels:", e);
                }
            }
            console.log(`[Export PDF] Total widgets détectés par DOM: ${widgets.length}`);
            return widgets;
        };
        /**
         * Vérifie si un widget est un widget système à exclure
         */
        this.isSystemWidget = (widgetId, classes) => {
            const systemPatterns = [
                "header",
                "footer",
                "sidebar",
                "status-bar",
                "toc",
                "app-loader",
                "builder",
                "setting",
                "choose-template",
                "data-source",
                "utility",
                "element-selector",
                "theme",
                "dynamic-setting",
                "navigator",
                "controller",
                "layout",
            ];
            const idLower = widgetId.toLowerCase();
            const classLower = classes.toLowerCase();
            return systemPatterns.some((p) => idLower.includes(p) || classLower.includes(p));
        };
        /**
         * Détecte le type de widget depuis ses éléments DOM
         */
        this.detectWidgetTypeFromDOM = (el, widgetId) => {
            var _a;
            const classList = Array.from(el.classList).join(" ").toLowerCase();
            let widgetType = "other";
            let widgetLabel = widgetId;
            // Détection par contenu
            if (el.querySelector(".esri-view, .esri-map-view") ||
                classList.includes("map")) {
                widgetType = "map";
                widgetLabel = "Carte";
            }
            else if (el.querySelector("canvas") ||
                el.querySelector("svg path") ||
                classList.includes("chart")) {
                widgetType = "chart";
                widgetLabel = "Graphique";
            }
            else if (el.querySelector("table, .ag-grid, [class*='table']") ||
                classList.includes("table")) {
                widgetType = "table";
                widgetLabel = "Tableau";
            }
            else if (classList.includes("indicator") ||
                classList.includes("number") ||
                classList.includes("gauge")) {
                widgetType = "indicator";
                widgetLabel = "Indicateur";
            }
            // Essayer de lire le titre du widget
            const titleEl = el.querySelector('.widget-header, h3, h4, [class*="title"], .chart-title');
            if ((_a = titleEl === null || titleEl === void 0 ? void 0 : titleEl.textContent) === null || _a === void 0 ? void 0 : _a.trim()) {
                widgetLabel = titleEl.textContent.trim();
            }
            return { type: widgetType, label: widgetLabel };
        };
        /**
         * Convertit selectedWidgets (Immutable ou plain array) en tableau JS natif
         */
        this.getSelectedWidgetsJS = () => {
            var _a;
            const raw = (_a = this.props.config) === null || _a === void 0 ? void 0 : _a.selectedWidgets;
            if (!raw)
                return [];
            if (typeof raw.toJS === "function")
                return raw.toJS();
            if (Array.isArray(raw))
                return raw.map((sw) => typeof (sw === null || sw === void 0 ? void 0 : sw.toJS) === "function" ? sw.toJS() : Object.assign({}, sw));
            return [];
        };
        /**
         * Vérifie si un widget est sélectionné
         */
        this.isWidgetSelected = (widgetId) => {
            return this.getSelectedWidgetsJS().some((sw) => sw.widgetId === widgetId && sw.enabled);
        };
        /**
         * Toggle la sélection d'un widget
         */
        this.toggleWidgetSelection = (widgetId, widgetLabel, widgetType) => {
            // toJS() pour obtenir des objets JS natifs — le spread d'un Immutable Map
            // sans conversion donne un objet vide, ce qui corrompt widgetId et inverte la sélection
            const currentSelected = this.getSelectedWidgetsJS();
            const existingIndex = currentSelected.findIndex((sw) => sw.widgetId === widgetId);
            let newSelected;
            if (existingIndex >= 0) {
                // Toggle enabled state
                newSelected = [...currentSelected];
                newSelected[existingIndex] = Object.assign(Object.assign({}, newSelected[existingIndex]), { enabled: !newSelected[existingIndex].enabled });
            }
            else {
                // Add new widget
                newSelected = [
                    ...currentSelected,
                    {
                        widgetId,
                        widgetLabel,
                        widgetType,
                        enabled: true,
                    },
                ];
            }
            this.updateConfig("selectedWidgets", (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.Immutable)(newSelected));
        };
        /**
         * Sélectionner tous les widgets
         */
        this.selectAllWidgets = () => {
            const availableWidgets = this.getAvailableWidgets();
            const newSelected = availableWidgets.map((w) => ({
                widgetId: w.id,
                widgetLabel: w.label,
                widgetType: w.type,
                enabled: true,
            }));
            this.updateConfig("selectedWidgets", (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.Immutable)(newSelected));
        };
        /**
         * Désélectionner tous les widgets
         */
        this.deselectAllWidgets = () => {
            this.updateConfig("selectedWidgets", (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.Immutable)([]));
        };
        /**
         * Sélectionner par type
         */
        this.selectByType = (type) => {
            var _a, _b, _c, _d;
            const availableWidgets = this.getAvailableWidgets();
            const currentSelected = (_d = (_c = (_b = (_a = this.props.config) === null || _a === void 0 ? void 0 : _a.selectedWidgets) === null || _b === void 0 ? void 0 : _b.asMutable) === null || _c === void 0 ? void 0 : _c.call(_b)) !== null && _d !== void 0 ? _d : [];
            const widgetsOfType = availableWidgets.filter((w) => w.type === type);
            const newSelected = [...currentSelected];
            widgetsOfType.forEach((w) => {
                const existingIndex = newSelected.findIndex((sw) => sw.widgetId === w.id);
                if (existingIndex >= 0) {
                    newSelected[existingIndex] = Object.assign(Object.assign({}, newSelected[existingIndex]), { enabled: true });
                }
                else {
                    newSelected.push({
                        widgetId: w.id,
                        widgetLabel: w.label,
                        widgetType: w.type,
                        enabled: true,
                    });
                }
            });
            this.updateConfig("selectedWidgets", (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.Immutable)(newSelected));
        };
        /**
         * Mettre à jour la configuration d'une table (layerUrl, whereClause, outFields)
         */
        this.updateTableWidgetConfig = (widgetId, field, value) => {
            const currentSelected = this.getSelectedWidgetsJS();
            const existingIndex = currentSelected.findIndex((sw) => sw.widgetId === widgetId);
            if (existingIndex >= 0) {
                const newSelected = [...currentSelected];
                newSelected[existingIndex] = Object.assign(Object.assign({}, newSelected[existingIndex]), { [field]: value });
                this.updateConfig("selectedWidgets", (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.Immutable)(newSelected));
            }
        };
        /**
         * Obtenir la config d'un widget sélectionné
         */
        this.getSelectedWidgetConfig = (widgetId) => {
            return this.getSelectedWidgetsJS().find((sw) => sw.widgetId === widgetId);
        };
        // ════════════════════════════════════════════════════════════════
        //  Gestion des éléments du rapport (nouvelle UI)
        // ════════════════════════════════════════════════════════════════
        /**
         * Génère un identifiant unique pour un nouvel élément.
         */
        this.generateId = () => `el_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
        /**
         * Lit la liste des éléments en plain JS (Immutable → Array).
         */
        this.getReportElementsJS = () => {
            var _a;
            const raw = (_a = this.props.config) === null || _a === void 0 ? void 0 : _a.reportElements;
            if (!raw)
                return [];
            if (typeof raw.toJS === "function")
                return raw.toJS();
            if (Array.isArray(raw))
                return raw.map((e) => typeof (e === null || e === void 0 ? void 0 : e.toJS) === "function" ? e.toJS() : Object.assign({}, e));
            return [];
        };
        /**
         * Ajoute un élément vide à la fin de la liste.
         * Si un type est passé, pré-remplit le type (utile pour boutons "Ajouter carte").
         */
        this.addReportElement = (type = "map") => {
            const current = this.getReportElementsJS();
            const newElement = {
                id: this.generateId(),
                title: "",
                type,
                widgetId: "",
                widgetLabel: "",
                description: "",
            };
            this.updateConfig("reportElements", (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.Immutable)([...current, newElement]));
        };
        /**
         * Supprime un élément par son id.
         */
        this.removeReportElement = (id) => {
            const current = this.getReportElementsJS();
            const next = current.filter((e) => e.id !== id);
            this.updateConfig("reportElements", (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.Immutable)(next));
        };
        /**
         * Met à jour un champ d'un élément.
         * Si on change le widgetId, on met aussi widgetLabel à jour automatiquement.
         */
        this.updateReportElement = (id, field, value) => {
            var _a;
            const current = this.getReportElementsJS();
            const idx = current.findIndex((e) => e.id === id);
            if (idx < 0)
                return;
            const next = [...current];
            const updated = Object.assign(Object.assign({}, next[idx]), { [field]: value });
            // Si on change le widgetId → resync le widgetLabel depuis les widgets dispo
            if (field === "widgetId" && value) {
                const widget = this.getAvailableWidgets().find((w) => w.id === value);
                if (widget) {
                    updated.widgetLabel = widget.label;
                    // Si pas encore de titre, pré-remplir avec le label du widget
                    if (!((_a = updated.title) === null || _a === void 0 ? void 0 : _a.trim())) {
                        updated.title = widget.label;
                    }
                }
            }
            next[idx] = updated;
            this.updateConfig("reportElements", (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.Immutable)(next));
        };
        /**
         * Déplace un élément vers le haut (-1) ou le bas (+1).
         */
        this.moveReportElement = (id, direction) => {
            const current = this.getReportElementsJS();
            const idx = current.findIndex((e) => e.id === id);
            if (idx < 0)
                return;
            const target = idx + direction;
            if (target < 0 || target >= current.length)
                return;
            const next = [...current];
            [next[idx], next[target]] = [next[target], next[idx]];
            this.updateConfig("reportElements", (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.Immutable)(next));
        };
        this.state = {
            advancedOpen: false,
            widgetSelectorOpen: true,
            refreshKey: 0,
        };
    }
    render() {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
        const { config } = this.props;
        const { advancedOpen, widgetSelectorOpen, refreshKey } = this.state;
        // Debug: afficher les props disponibles
        console.log("[Export PDF] Render setting - refreshKey:", refreshKey);
        console.log("[Export PDF] appConfig disponible:", !!this.props.appConfig);
        console.log("[Export PDF] appConfig.widgets:", ((_a = this.props.appConfig) === null || _a === void 0 ? void 0 : _a.widgets) ? "présent" : "absent");
        // Tous les types ExB sont exportables : cartes, graphiques (régénérés
        // par data consommée), tableaux, indicateurs, et autres widgets.
        const availableWidgets = this.getAvailableWidgets();
        const selectionMode = (_b = config === null || config === void 0 ? void 0 : config.widgetSelectionMode) !== null && _b !== void 0 ? _b : "all";
        console.log("[Export PDF] Widgets disponibles:", availableWidgets.length, availableWidgets);
        return ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "jimu-widget-setting", css: settingStyles },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-setting" },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingSection, { title: "\uD83D\uDD17 Connexion serveur" },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { flow: "wrap", label: "URL du GP Service" },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.TextInput, { value: (_c = config === null || config === void 0 ? void 0 : config.gpServiceUrl) !== null && _c !== void 0 ? _c : "", onChange: (e) => {
                                this.updateConfig("gpServiceUrl", e.target.value);
                            }, placeholder: "https://<serveur>/arcgis/rest/services/<Service>/GPServer/<Task>", style: { width: "100%" } })),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", { className: "epw-setting-help" },
                        "URL compl\u00E8te du Geoprocessing Service publi\u00E9 sur ArcGIS Server (toolbox ",
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", null, "RapportExBWord.pyt"),
                        " ou ",
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", null, "RapportHybride.pyt"),
                        "). Exemple :",
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("br", null),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("code", { style: { wordBreak: "break-all", fontSize: "10px" } }, "https://si-mr-recette.amee.ma/server/rest/services/GenererRapportExB/GPServer/G\u00E9n\u00E9rer Rapport ExB Word"))),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingSection, { title: "\uD83D\uDCC4 Rapport" },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { flow: "wrap", label: "Titre par d\u00E9faut" },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.TextInput, { value: (_d = config === null || config === void 0 ? void 0 : config.defaultTitle) !== null && _d !== void 0 ? _d : "Rapport des Indicateurs", onChange: (e) => {
                                this.updateConfig("defaultTitle", e.target.value);
                            }, style: { width: "100%" } })),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { flow: "wrap", label: "Organisme" },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.TextInput, { value: (_e = config === null || config === void 0 ? void 0 : config.organisme) !== null && _e !== void 0 ? _e : "", onChange: (e) => {
                                this.updateConfig("organisme", e.target.value);
                            }, placeholder: "Nom de l'organisme", style: { width: "100%" } })),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { flow: "wrap", label: "Qualit\u00E9 par d\u00E9faut" },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Select, { value: (_f = config === null || config === void 0 ? void 0 : config.quality) !== null && _f !== void 0 ? _f : "standard", onChange: (e) => {
                                this.updateConfig("quality", e.target.value);
                            }, style: { width: "100%" } },
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", { value: "screen" }, "\u00C9cran (72 DPI)"),
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", { value: "standard" }, "Standard (150 DPI)"),
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", { value: "high" }, "Haute qualit\u00E9 (300 DPI)"))),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { label: "Inclure les statistiques" },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Switch, { checked: (_g = config === null || config === void 0 ? void 0 : config.includeStats) !== null && _g !== void 0 ? _g : true, onChange: (_, checked) => {
                                this.updateConfig("includeStats", checked);
                            } })),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { label: "Inclure les graphiques serveur" },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Switch, { checked: (_h = config === null || config === void 0 ? void 0 : config.includeCharts) !== null && _h !== void 0 ? _h : true, onChange: (_, checked) => {
                                this.updateConfig("includeCharts", checked);
                            } })),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { label: "Aussi g\u00E9n\u00E9rer le PDF (Word + PDF)" },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Switch, { checked: (_j = config === null || config === void 0 ? void 0 : config.generatePdf) !== null && _j !== void 0 ? _j : false, onChange: (_, checked) => {
                                this.updateConfig("generatePdf", checked);
                            } })),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", { className: "epw-setting-help" }, "N\u00E9cessite Microsoft Word et docx2pdf install\u00E9s c\u00F4t\u00E9 serveur ArcGIS. Si d\u00E9coch\u00E9, seul le DOCX est produit.")),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingSection, { title: "\u2699\uFE0F Options avanc\u00E9es" },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-collapsible-header", onClick: () => {
                            this.setState({ advancedOpen: !advancedOpen });
                        } },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "Param\u00E8tres de capture et polling"),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, advancedOpen ? "▼" : "▶")),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Collapse, { isOpen: advancedOpen },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { flow: "wrap", label: "\u00C9chelle de capture" },
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.NumericInput, { value: (_k = config === null || config === void 0 ? void 0 : config.captureScale) !== null && _k !== void 0 ? _k : 2, min: 1, max: 4, step: 1, onChange: (value) => {
                                    this.updateConfig("captureScale", value);
                                }, style: { width: 80 } })),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", { className: "epw-setting-help" }, "1 = r\u00E9solution normale, 2 = double (recommand\u00E9), 3 = triple"),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { flow: "wrap", label: "Largeur max des images (px)" },
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.NumericInput, { value: (_l = config === null || config === void 0 ? void 0 : config.maxImageWidth) !== null && _l !== void 0 ? _l : 2400, min: 800, max: 6000, step: 200, onChange: (value) => {
                                    this.updateConfig("maxImageWidth", value);
                                }, style: { width: 100 } })),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { flow: "wrap", label: "D\u00E9lai avant capture (ms)" },
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.NumericInput, { value: (_m = config === null || config === void 0 ? void 0 : config.captureDelayMs) !== null && _m !== void 0 ? _m : 500, min: 100, max: 3000, step: 100, onChange: (value) => {
                                    this.updateConfig("captureDelayMs", value);
                                }, style: { width: 100 } })),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { flow: "wrap", label: "Intervalle polling (ms)" },
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.NumericInput, { value: (_o = config === null || config === void 0 ? void 0 : config.pollingIntervalMs) !== null && _o !== void 0 ? _o : 2000, min: 500, max: 10000, step: 500, onChange: (value) => {
                                    this.updateConfig("pollingIntervalMs", value);
                                }, style: { width: 100 } })),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { flow: "wrap", label: "Timeout du job (ms)" },
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.NumericInput, { value: (_p = config === null || config === void 0 ? void 0 : config.jobTimeoutMs) !== null && _p !== void 0 ? _p : 300000, min: 30000, max: 600000, step: 30000, onChange: (value) => {
                                    this.updateConfig("jobTimeoutMs", value);
                                }, style: { width: 120 } })),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", { className: "epw-setting-help" }, "Dur\u00E9e maximale d'attente pour la g\u00E9n\u00E9ration du PDF (300000 ms = 5 min)"))))));
    }
}
function __set_webpack_public_path__(url) { __webpack_require__.p = url; }

})();

/******/ 	return __webpack_exports__;
/******/ })()

			);
		}
	};
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9leHBvcnQtcGRmLXdpZGdldC9kaXN0L3NldHRpbmcvc2V0dGluZy5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7Ozs7Ozs7Ozs7O0FDQUE7Ozs7Ozs7Ozs7O0FDQUE7Ozs7OztVQ0FBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7O1VBRUE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7Ozs7O1dDdEJBO1dBQ0E7V0FDQTtXQUNBO1dBQ0EseUNBQXlDLHdDQUF3QztXQUNqRjtXQUNBO1dBQ0E7Ozs7O1dDUEE7Ozs7O1dDQUE7V0FDQTtXQUNBO1dBQ0EsdURBQXVELGlCQUFpQjtXQUN4RTtXQUNBLGdEQUFnRCxhQUFhO1dBQzdEOzs7OztXQ05BOzs7Ozs7Ozs7O0FDQUE7OztLQUdLO0FBQ0wscUJBQXVCLEdBQUcsTUFBTSxDQUFDLFVBQVUsQ0FBQyxPQUFPOzs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNKbkQsZUFBZTtBQUNmOzs7Ozs7Ozs7OztHQVdHO0FBU2dCO0FBV0Y7QUFJNEI7QUFRN0MsTUFBTSxhQUFhLEdBQUcsOENBQUc7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztDQXVSeEIsQ0FBQztBQVFGOztHQUVHO0FBQ0gsU0FBUyxhQUFhLENBQ3BCLFNBQWlCLEVBQ2pCLFdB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QU0sdUJBQU4sTUFBTSxDQUFFLFlBQVksbUNBQUksTUFBTSxFQUNyQyxHQUFHLEVBQUUsS0FBSyxFQUNWLEdBQUcsRUFBRSxNQUFNLEVBQ1gsSUFBSSxFQUFFLEtBQUssRUFDWCxRQUFRLEVBQUUsQ0FBQyxLQUFLLEVBQUUsRUFBRTtvQ0FDbEIsSUFBSSxDQUFDLFlBQVksQ0FBQyxjQUFjLEVBQUUsS0FBSyxDQUFDLENBQUM7Z0NBQzNDLENBQUMsRUFDRCxLQUFLLEVBQUUsRUFBRSxLQUFLLEVBQUUsR0FBRyxFQUFFLEdBQ3JCLENBQ1M7d0JBQ2Isc0RBQUcsU0FBUyxFQUFDLGtCQUFrQiw0RkFHM0IsQ0FDSyxDQUNJLENBQ2IsQ0FDRixDQUNQLENBQUM7SUFDSixDQUFDO0NBQ0Y7QUFFTyxTQUFTLDJCQUEyQixDQUFDLEdBQUcsSUFBSSxxQkFBdUIsR0FBRyxHQUFHLEVBQUMsQ0FBQyIsInNvdXJjZXMiOlsid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiamltdS1jb3JlXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LXVpXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LXVpL2FkdmFuY2VkL3NldHRpbmctY29tcG9uZW50c1wiIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvZGVmaW5lIHByb3BlcnR5IGdldHRlcnMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvaGFzT3duUHJvcGVydHkgc2hvcnRoYW5kIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL21ha2UgbmFtZXNwYWNlIG9iamVjdCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9wdWJsaWNQYXRoIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi9qaW11LWNvcmUvbGliL3NldC1wdWJsaWMtcGF0aC50cyIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4veW91ci1leHRlbnNpb25zL3dpZGdldHMvZXhwb3J0LXBkZi13aWRnZXQvc3JjL3NldHRpbmcvc2V0dGluZy50c3giXSwic291cmNlc0NvbnRlbnQiOlsibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2ppbXVfY29yZV9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9qaW11X3VpX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2ppbXVfdWlfYWR2YW5jZWRfc2V0dGluZ19jb21wb25lbnRzX187IiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHQvLyBubyBtb2R1bGUuaWQgbmVlZGVkXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsIi8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb25zIGZvciBoYXJtb255IGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uZCA9IChleHBvcnRzLCBkZWZpbml0aW9uKSA9PiB7XG5cdGZvcih2YXIga2V5IGluIGRlZmluaXRpb24pIHtcblx0XHRpZihfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZGVmaW5pdGlvbiwga2V5KSAmJiAhX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIGtleSkpIHtcblx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBrZXksIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBkZWZpbml0aW9uW2tleV0gfSk7XG5cdFx0fVxuXHR9XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ubyA9IChvYmosIHByb3ApID0+IChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqLCBwcm9wKSkiLCIvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSAoZXhwb3J0cykgPT4ge1xuXHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcblx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcblx0fVxuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xufTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLnAgPSBcIlwiOyIsIi8qKlxyXG4gKiBXZWJwYWNrIHdpbGwgcmVwbGFjZSBfX3dlYnBhY2tfcHVibGljX3BhdGhfXyB3aXRoIF9fd2VicGFja19yZXF1aXJlX18ucCB0byBzZXQgdGhlIHB1YmxpYyBwYXRoIGR5bmFtaWNhbGx5LlxyXG4gKiBUaGUgcmVhc29uIHdoeSB3ZSBjYW4ndCBzZXQgdGhlIHB1YmxpY1BhdGggaW4gd2VicGFjayBjb25maWcgaXM6IHdlIGNoYW5nZSB0aGUgcHVibGljUGF0aCB3aGVuIGRvd25sb2FkLlxyXG4gKiAqL1xyXG5fX3dlYnBhY2tfcHVibGljX3BhdGhfXyA9IHdpbmRvdy5qaW11Q29uZmlnLmJhc2VVcmxcclxuIiwiLyoqIEBqc3gganN4ICovXG4vKipcbiAqIHNldHRpbmcudHN4IOKAlCBQYW5uZWF1IGRlIGNvbmZpZ3VyYXRpb24gZHUgd2lkZ2V0IEV4cG9ydCBQREYgSHlicmlkZVxuICpcbiAqIFBlcm1ldCBhdSBjb25zdHJ1Y3RldXIgZCdhcHBsaSBFeEIgZGUgY29uZmlndXJlciA6XG4gKiAgIC0gVVJMIGR1IEdQIFNlcnZpY2VcbiAqICAgLSBRdWFsaXTDqSBwYXIgZMOpZmF1dFxuICogICAtIFRpdHJlIHBhciBkw6lmYXV0XG4gKiAgIC0gT3JnYW5pc21lXG4gKiAgIC0gU8OpbGVjdGlvbiBkZXMgd2lkZ2V0cyDDoCBjYXB0dXJlclxuICogICAtIE9wdGlvbnMgZGUgY2FwdHVyZSAoc2NhbGUsIGRlbGF5LCBldGMuKVxuICogICAtIE9wdGlvbnMgZGUgcG9sbGluZyAoaW50ZXJ2YWwsIHRpbWVvdXQpXG4gKi9cblxuaW1wb3J0IHtcbiAgUmVhY3QsXG4gIGpzeCxcbiAgY3NzLFxuICB0eXBlIElNQXBwQ29uZmlnLFxuICBJbW11dGFibGUsXG4gIGdldEFwcFN0b3JlLFxufSBmcm9tIFwiamltdS1jb3JlXCI7XG5pbXBvcnQgeyB0eXBlIEFsbFdpZGdldFNldHRpbmdQcm9wcyB9IGZyb20gXCJqaW11LWZvci1idWlsZGVyXCI7XG5pbXBvcnQge1xuICBUZXh0SW5wdXQsXG4gIFNlbGVjdCxcbiAgU3dpdGNoLFxuICBOdW1lcmljSW5wdXQsXG4gIExhYmVsLFxuICBDb2xsYXBzZSxcbiAgQ2hlY2tib3gsXG4gIEJ1dHRvbixcbn0gZnJvbSBcImppbXUtdWlcIjtcbmltcG9ydCB7XG4gIFNldHRpbmdTZWN0aW9uLFxuICBTZXR0aW5nUm93LFxufSBmcm9tIFwiamltdS11aS9hZHZhbmNlZC9zZXR0aW5nLWNvbXBvbmVudHNcIjtcbmltcG9ydCB7XG4gIHR5cGUgSU1Db25maWcsXG4gIHR5cGUgU2VsZWN0ZWRXaWRnZXQsXG4gIHR5cGUgUmVwb3J0RWxlbWVudCxcbiAgdHlwZSBSZXBvcnRFbGVtZW50VHlwZSxcbn0gZnJvbSBcIi4uL2NvbmZpZ1wiO1xuXG5jb25zdCBzZXR0aW5nU3R5bGVzID0gY3NzYFxuICAuZXB3LXNldHRpbmcge1xuICAgIGZvbnQtZmFtaWx5OiBcIkF2ZW5pciBOZXh0XCIsIFwiSGVsdmV0aWNhIE5ldWVcIiwgQXJpYWwsIHNhbnMtc2VyaWY7XG4gIH1cblxuICAvKiDilIDilIAgRml4OiBlbXDDqmNoZXIgbGUgdGV4dGUgdmVydGljYWwgZGFucyBsZXMgbGFiZWxzIOKUgOKUgCAqL1xuICAuamltdS13aWRnZXQtc2V0dGluZyAuc2V0dGluZy1yb3cgLnNldHRpbmctcm93LWxhYmVsIHtcbiAgICB3aGl0ZS1zcGFjZTogbm9ybWFsO1xuICAgIHdvcmQtYnJlYWs6IG5vcm1hbDtcbiAgICBvdmVyZmxvdy13cmFwOiBicmVhay13b3JkO1xuICAgIG1pbi13aWR0aDogMDtcbiAgICBmbGV4LXNocmluazogMTtcbiAgICBmb250LXNpemU6IDEzcHg7XG4gICAgbGluZS1oZWlnaHQ6IDEuNDtcbiAgICBjb2xvcjogIzMzMztcbiAgfVxuXG4gIC5qaW11LXdpZGdldC1zZXR0aW5nIC5zZXR0aW5nLXJvdyB7XG4gICAgZmxleC13cmFwOiB3cmFwO1xuICB9XG5cbiAgLmVwdy1zZXR0aW5nLWhlYWRlciB7XG4gICAgZm9udC1zaXplOiAxM3B4O1xuICAgIGZvbnQtd2VpZ2h0OiA3MDA7XG4gICAgY29sb3I6ICMxYTNjNWU7XG4gICAgbWFyZ2luLWJvdHRvbTogOHB4O1xuICB9XG5cbiAgLmVwdy1zZXR0aW5nLWhlbHAge1xuICAgIGZvbnQtc2l6ZTogMTFweDtcbiAgICBjb2xvcjogIzdmOGM4ZDtcbiAgICBtYXJnaW4tdG9wOiA0cHg7XG4gIH1cblxuICAuZXB3LWNvbGxhcHNpYmxlLWhlYWRlciB7XG4gICAgZm9udC1zaXplOiAxMnB4O1xuICAgIGZvbnQtd2VpZ2h0OiA2MDA7XG4gICAgY29sb3I6ICMyYzVmOGE7XG4gICAgY3Vyc29yOiBwb2ludGVyO1xuICAgIHBhZGRpbmc6IDhweCAwO1xuICAgIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZWNmMGYxO1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIH1cblxuICAuZXB3LWNvbGxhcHNpYmxlLWhlYWRlcjpob3ZlciB7XG4gICAgY29sb3I6ICMxYTNjNWU7XG4gIH1cblxuICAuZXB3LXdpZGdldC1saXN0IHtcbiAgICBtYXgtaGVpZ2h0OiAyNTBweDtcbiAgICBvdmVyZmxvdy15OiBhdXRvO1xuICAgIGJvcmRlcjogMXB4IHNvbGlkICNlMGUwZTA7XG4gICAgYm9yZGVyLXJhZGl1czogNHB4O1xuICAgIHBhZGRpbmc6IDhweDtcbiAgICBtYXJnaW4tdG9wOiA4cHg7XG4gICAgYmFja2dyb3VuZDogI2ZhZmFmYTtcbiAgfVxuXG4gIC8qIOKUgOKUgCBJdGVtIGRlIHdpZGdldCBkYW5zIGxhIGxpc3RlIOKUgOKUgCAqL1xuICAuZXB3LXdpZGdldC1pdGVtIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgcGFkZGluZzogNnB4IDhweDtcbiAgICBtYXJnaW46IDNweCAwO1xuICAgIGJvcmRlci1yYWRpdXM6IDZweDtcbiAgICBiYWNrZ3JvdW5kOiB3aGl0ZTtcbiAgICBib3JkZXI6IDFweCBzb2xpZCAjZThlOGU4O1xuICAgIHRyYW5zaXRpb246IGJvcmRlci1jb2xvciAwLjE1cywgYmFja2dyb3VuZCAwLjE1cztcbiAgfVxuXG4gIC5lcHctd2lkZ2V0LWl0ZW06aG92ZXIge1xuICAgIGJvcmRlci1jb2xvcjogIzJjNWY4YTtcbiAgICBiYWNrZ3JvdW5kOiAjZjVmOWZjO1xuICB9XG5cbiAgLmVwdy13aWRnZXQtaXRlbS5pcy1zZWxlY3RlZCB7XG4gICAgYm9yZGVyLWNvbG9yOiAjMmM1ZjhhO1xuICAgIGJhY2tncm91bmQ6ICNmMGY2ZmM7XG4gIH1cblxuICAvKiBMaWduZSBwcmluY2lwYWxlIDogY2hlY2tib3ggKyBpY8O0bmUgKyBsYWJlbCArIGJhZGdlICovXG4gIC5lcHctd2lkZ2V0LWl0ZW0taGVhZGVyIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgZ2FwOiA4cHg7XG4gICAgbWluLWhlaWdodDogMjhweDtcbiAgfVxuXG4gIC5lcHctd2lkZ2V0LWl0ZW0taW5mbyB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGdhcDogNnB4O1xuICAgIGZsZXg6IDE7XG4gICAgbWluLXdpZHRoOiAwO1xuICB9XG5cbiAgLmVwdy13aWRnZXQtaXRlbS1sYWJlbCB7XG4gICAgZm9udC1zaXplOiAxMnB4O1xuICAgIGZvbnQtd2VpZ2h0OiA1MDA7XG4gICAgY29sb3I6ICMyMjI7XG4gICAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbiAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgIHRleHQtb3ZlcmZsb3c6IGVsbGlwc2lzO1xuICAgIGZsZXg6IDE7XG4gIH1cblxuICAuZXB3LXdpZGdldC10eXBlLWJhZGdlIHtcbiAgICBmbGV4LXNocmluazogMDtcbiAgICBmb250LXNpemU6IDlweDtcbiAgICBmb250LXdlaWdodDogNjAwO1xuICAgIHBhZGRpbmc6IDJweCA3cHg7XG4gICAgYm9yZGVyLXJhZGl1czogMTBweDtcbiAgICBiYWNrZ3JvdW5kOiAjZTBlMGUwO1xuICAgIGNvbG9yOiAjNTU1O1xuICAgIHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XG4gICAgbGV0dGVyLXNwYWNpbmc6IDAuM3B4O1xuICB9XG5cbiAgLmVwdy13aWRnZXQtdHlwZS1iYWRnZS5tYXAgICAgICAgeyBiYWNrZ3JvdW5kOiAjNGE5MGQ5OyBjb2xvcjogd2hpdGU7IH1cbiAgLmVwdy13aWRnZXQtdHlwZS1iYWRnZS5jaGFydCAgICAgeyBiYWNrZ3JvdW5kOiAjMjdhZTYwOyBjb2xvcjogd2hpdGU7IH1cbiAgLmVwdy13aWRnZXQtdHlwZS1iYWRnZS50YWJsZSAgICAgeyBiYWNrZ3JvdW5kOiAjZTY3ZTIyOyBjb2xvcjogd2hpdGU7IH1cbiAgLmVwdy13aWRnZXQtdHlwZS1iYWRnZS5pbmRpY2F0b3IgeyBiYWNrZ3JvdW5kOiAjOWI1OWI2OyBjb2xvcjogd2hpdGU7IH1cbiAgLmVwdy13aWRnZXQtdHlwZS1iYWRnZS5vdGhlciAgICAgeyBiYWNrZ3JvdW5kOiAjOTVhNWE2OyBjb2xvcjogd2hpdGU7IH1cblxuICAvKiBTb3VzLXNlY3Rpb25zICh0aXRyZSwgY29uZmlnIHRhYmxlKSDigJQgaW5kZW50w6llcyBzb3VzIGxhIGNoZWNrYm94ICovXG4gIC5lcHctd2lkZ2V0LWl0ZW0tc3ViIHtcbiAgICBtYXJnaW4tdG9wOiA2cHg7XG4gICAgcGFkZGluZy1sZWZ0OiAyOHB4O1xuICAgIG1pbi13aWR0aDogMDtcbiAgICBvdmVyZmxvdzogaGlkZGVuO1xuICB9XG5cbiAgLyogTGlnbmUgdGl0cmUgcGVyc29ubmFsaXPDqSAqL1xuICAuZXB3LXdpZGdldC10aXRsZS1yb3cge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBnYXA6IDZweDtcbiAgICBtaW4td2lkdGg6IDA7XG4gICAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgfVxuXG4gIC5lcHctd2lkZ2V0LXRpdGxlLWxhYmVsIHtcbiAgICBmb250LXNpemU6IDEwcHg7XG4gICAgY29sb3I6ICM2NjY7XG4gICAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbiAgICBmbGV4LXNocmluazogMDtcbiAgfVxuXG4gIC8qIEJsb2MgY29uZmlnIEZlYXR1cmUgTGF5ZXIgcG91ciBsZXMgdGFibGVzICovXG4gIC5lcHctdGFibGUtY29uZmlnIHtcbiAgICBtYXJnaW4tdG9wOiA2cHg7XG4gICAgcGFkZGluZzogOHB4IDEwcHg7XG4gICAgYmFja2dyb3VuZDogI2ZmZjhlNjtcbiAgICBib3JkZXItcmFkaXVzOiA0cHg7XG4gICAgYm9yZGVyOiAxcHggc29saWQgI2YwYzM2ZDtcbiAgfVxuXG4gIC5lcHctdGFibGUtY29uZmlnLXRpdGxlIHtcbiAgICBmb250LXNpemU6IDExcHg7XG4gICAgZm9udC13ZWlnaHQ6IDYwMDtcbiAgICBjb2xvcjogIzdhNWMxZTtcbiAgICBtYXJnaW4tYm90dG9tOiA2cHg7XG4gIH1cblxuICAuZXB3LXRhYmxlLWNvbmZpZy1yb3cge1xuICAgIG1hcmdpbi1ib3R0b206IDZweDtcbiAgfVxuXG4gIC5lcHctdGFibGUtY29uZmlnLXJvdzpsYXN0LWNoaWxkIHtcbiAgICBtYXJnaW4tYm90dG9tOiAwO1xuICB9XG5cbiAgLmVwdy10YWJsZS1jb25maWctbGFiZWwge1xuICAgIGRpc3BsYXk6IGJsb2NrO1xuICAgIGZvbnQtc2l6ZTogMTBweDtcbiAgICBjb2xvcjogIzY2NjtcbiAgICBtYXJnaW4tYm90dG9tOiAycHg7XG4gIH1cblxuICAuZXB3LXRhYmxlLWNvbmZpZy1maWVsZHMge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZ2FwOiA4cHg7XG4gIH1cblxuICAuZXB3LXRhYmxlLWNvbmZpZy1maWVsZHMgPiBkaXYge1xuICAgIGZsZXg6IDE7XG4gICAgbWluLXdpZHRoOiAwO1xuICB9XG5cbiAgLyogQWN0aW9ucyBkZSBzw6lsZWN0aW9uIHJhcGlkZSAqL1xuICAuZXB3LXNlbGVjdGlvbi1hY3Rpb25zIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGdhcDogOHB4O1xuICAgIG1hcmdpbi10b3A6IDhweDtcbiAgICBmbGV4LXdyYXA6IHdyYXA7XG4gIH1cblxuICAuZXB3LW5vLXdpZGdldHMge1xuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICBjb2xvcjogIzg4ODtcbiAgICBwYWRkaW5nOiAyMHB4O1xuICAgIGZvbnQtc3R5bGU6IGl0YWxpYztcbiAgfVxuXG4gIC8qIOKUgOKUgCBMaXN0ZSBkZXMgw6lsw6ltZW50cyBkdSByYXBwb3J0IChub3V2ZWxsZSBVSSkg4pSA4pSAICovXG4gIC5lcHctZWxlbWVudHMtbGlzdCB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIGdhcDogMTBweDtcbiAgICBtYXJnaW4tdG9wOiA4cHg7XG4gIH1cblxuICAuZXB3LWVsZW1lbnQtY2FyZCB7XG4gICAgYm9yZGVyOiAxcHggc29saWQgI2Q2ZGRlMztcbiAgICBib3JkZXItcmFkaXVzOiA2cHg7XG4gICAgYmFja2dyb3VuZDogI2ZmZmZmZjtcbiAgICBwYWRkaW5nOiAxMHB4IDEycHg7XG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgIHRyYW5zaXRpb246IGJvcmRlci1jb2xvciAwLjE1cywgYm94LXNoYWRvdyAwLjE1cztcbiAgfVxuXG4gIC5lcHctZWxlbWVudC1jYXJkOmhvdmVyIHtcbiAgICBib3JkZXItY29sb3I6ICMyYzVmOGE7XG4gICAgYm94LXNoYWRvdzogMCAxcHggNHB4IHJnYmEoNDQsIDk1LCAxMzgsIDAuMTIpO1xuICB9XG5cbiAgLmVwdy1lbGVtZW50LWNhcmQtaGVhZGVyIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICAgIG1hcmdpbi1ib3R0b206IDhweDtcbiAgfVxuXG4gIC5lcHctZWxlbWVudC1jYXJkLXRpdGxlIHtcbiAgICBmb250LXNpemU6IDExcHg7XG4gICAgZm9udC13ZWlnaHQ6IDYwMDtcbiAgICBjb2xvcjogIzJjNWY4YTtcbiAgICB0ZXh0LXRyYW5zZm9ybTogdXBwZXJjYXNlO1xuICAgIGxldHRlci1zcGFjaW5nOiAwLjRweDtcbiAgfVxuXG4gIC5lcHctZWxlbWVudC1jYXJkLWFjdGlvbnMge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZ2FwOiA0cHg7XG4gIH1cblxuICAuZXB3LWVsZW1lbnQtY2FyZC1hY3Rpb25zIGJ1dHRvbiB7XG4gICAgcGFkZGluZzogMnB4IDZweDtcbiAgICBmb250LXNpemU6IDExcHg7XG4gICAgbGluZS1oZWlnaHQ6IDE7XG4gIH1cblxuICAuZXB3LWVsZW1lbnQtZmllbGQge1xuICAgIG1hcmdpbi1ib3R0b206IDZweDtcbiAgfVxuXG4gIC5lcHctZWxlbWVudC1maWVsZDpsYXN0LWNoaWxkIHtcbiAgICBtYXJnaW4tYm90dG9tOiAwO1xuICB9XG5cbiAgLmVwdy1lbGVtZW50LWZpZWxkLWxhYmVsIHtcbiAgICBkaXNwbGF5OiBibG9jaztcbiAgICBmb250LXNpemU6IDExcHg7XG4gICAgY29sb3I6ICM1NTU7XG4gICAgbWFyZ2luLWJvdHRvbTogM3B4O1xuICAgIGZvbnQtd2VpZ2h0OiA1MDA7XG4gIH1cblxuICAuZXB3LWVsZW1lbnQtZW1wdHkge1xuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICBjb2xvcjogIzg4ODtcbiAgICBwYWRkaW5nOiAyNHB4IDEycHg7XG4gICAgZm9udC1zdHlsZTogaXRhbGljO1xuICAgIGJhY2tncm91bmQ6ICNmYWZiZmM7XG4gICAgYm9yZGVyOiAxcHggZGFzaGVkICNkNmRkZTM7XG4gICAgYm9yZGVyLXJhZGl1czogNnB4O1xuICB9XG5gO1xuXG5pbnRlcmZhY2UgU2V0dGluZ1N0YXRlIHtcbiAgYWR2YW5jZWRPcGVuOiBib29sZWFuO1xuICB3aWRnZXRTZWxlY3Rvck9wZW46IGJvb2xlYW47XG4gIHJlZnJlc2hLZXk6IG51bWJlcjtcbn1cblxuLyoqXG4gKiBEw6l0ZXJtaW5lIGxlIHR5cGUgZGUgd2lkZ2V0IMOgIHBhcnRpciBkZSBzb24gbWFuaWZlc3QvdXJpXG4gKi9cbmZ1bmN0aW9uIGdldFdpZGdldFR5cGUoXG4gIHdpZGdldFVyaTogc3RyaW5nLFxuICB3aWRnZXRMYWJlbD86IHN0cmluZyxcbik6IFwibWFwXCIgfCBcImNoYXJ0XCIgfCBcInRhYmxlXCIgfCBcImluZGljYXRvclwiIHwgXCJvdGhlclwiIHtcbiAgY29uc3QgdXJpID0gd2lkZ2V0VXJpPy50b0xvd2VyQ2FzZSgpID8/IFwiXCI7XG4gIGNvbnN0IGxhYmVsID0gd2lkZ2V0TGFiZWw/LnRvTG93ZXJDYXNlKCkgPz8gXCJcIjtcblxuICAvLyBEw6l0ZWN0aW9uIGRlcyBncmFwaGlxdWVzL2NoYXJ0cyAocHJpb3JpdMOpIGhhdXRlIGNhciBcImNoYXJ0XCIgcGV1dCDDqnRyZSBkYW5zIGQnYXV0cmVzIGNvbnRleHRlcylcbiAgaWYgKFxuICAgIHVyaS5pbmNsdWRlcyhcImNoYXJ0XCIpIHx8XG4gICAgdXJpLmluY2x1ZGVzKFwic2VyaWFsLWNoYXJ0XCIpIHx8XG4gICAgdXJpLmluY2x1ZGVzKFwicGllLWNoYXJ0XCIpIHx8XG4gICAgdXJpLmluY2x1ZGVzKFwiYmFyLWNoYXJ0XCIpIHx8XG4gICAgdXJpLmluY2x1ZGVzKFwibGluZS1jaGFydFwiKSB8fFxuICAgIHVyaS5pbmNsdWRlcyhcImFyZWEtY2hhcnRcIikgfHxcbiAgICB1cmkuaW5jbHVkZXMoXCJzY2F0dGVyLWNoYXJ0XCIpIHx8XG4gICAgdXJpLmluY2x1ZGVzKFwiaGlzdG9ncmFtXCIpIHx8XG4gICAgbGFiZWwuaW5jbHVkZXMoXCJjaGFydFwiKSB8fFxuICAgIGxhYmVsLmluY2x1ZGVzKFwiZ3JhcGhpcXVlXCIpIHx8XG4gICAgbGFiZWwuaW5jbHVkZXMoXCJkaWFncmFtbWVcIikgfHxcbiAgICBsYWJlbC5pbmNsdWRlcyhcInRvdGFsIHBhclwiKSB8fFxuICAgIGxhYmVsLmluY2x1ZGVzKFwiZXZvbHV0aW9uXCIpIHx8XG4gICAgbGFiZWwuaW5jbHVkZXMoXCLDqXZvbHV0aW9uXCIpIHx8XG4gICAgbGFiZWwuaW5jbHVkZXMoXCJyw6lwYXJ0aXRpb25cIikgfHxcbiAgICBsYWJlbC5pbmNsdWRlcyhcImRpc3RyaWJ1dGlvblwiKVxuICApIHtcbiAgICByZXR1cm4gXCJjaGFydFwiO1xuICB9XG5cbiAgLy8gRMOpdGVjdGlvbiBkZXMgY2FydGVzIChhcHLDqHMgY2hhcnQgcG91ciDDqXZpdGVyIGxlcyBmYXV4IHBvc2l0aWZzKVxuICBpZiAoXG4gICAgdXJpLmluY2x1ZGVzKFwiYXJjZ2lzLW1hcFwiKSB8fFxuICAgIHVyaS5pbmNsdWRlcyhcIndlYm1hcFwiKSB8fFxuICAgIHVyaS5pbmNsdWRlcyhcIm1hcHZpZXdcIikgfHxcbiAgICB1cmkuaW5jbHVkZXMoXCIvbWFwL1wiKSB8fFxuICAgIHVyaS5pbmNsdWRlcyhcIi1tYXBcIikgfHxcbiAgICAodXJpLmluY2x1ZGVzKFwibWFwXCIpICYmXG4gICAgICAhdXJpLmluY2x1ZGVzKFwiYml0bWFwXCIpICYmXG4gICAgICAhdXJpLmluY2x1ZGVzKFwiaGVhdG1hcFwiKSkgfHxcbiAgICBsYWJlbC5pbmNsdWRlcyhcImNhcnRlXCIpIHx8XG4gICAgKGxhYmVsLmluY2x1ZGVzKFwibWFwXCIpICYmICFsYWJlbC5pbmNsdWRlcyhcImJpdG1hcFwiKSlcbiAgKSB7XG4gICAgcmV0dXJuIFwibWFwXCI7XG4gIH1cblxuICAvLyBEw6l0ZWN0aW9uIGRlcyB0YWJsZWF1eFxuICBpZiAoXG4gICAgdXJpLmluY2x1ZGVzKFwidGFibGVcIikgfHxcbiAgICB1cmkuaW5jbHVkZXMoXCJmZWF0dXJlLWluZm9cIikgfHxcbiAgICB1cmkuaW5jbHVkZXMoXCJmZWF0dXJlaW5mb1wiKSB8fFxuICAgIHVyaS5pbmNsdWRlcyhcImF0dHJpYnV0ZS10YWJsZVwiKSB8fFxuICAgIHVyaS5pbmNsdWRlcyhcImRhdGEtdGFibGVcIikgfHxcbiAgICB1cmkuaW5jbHVkZXMoXCJncmlkXCIpIHx8XG4gICAgbGFiZWwuaW5jbHVkZXMoXCJ0YWJsZVwiKSB8fFxuICAgIGxhYmVsLmluY2x1ZGVzKFwidGFibGVhdVwiKSB8fFxuICAgIGxhYmVsLmluY2x1ZGVzKFwiZG9ubsOpZXNcIikgfHxcbiAgICBsYWJlbC5pbmNsdWRlcyhcImF0dHJpYnV0c1wiKVxuICApIHtcbiAgICByZXR1cm4gXCJ0YWJsZVwiO1xuICB9XG5cbiAgLy8gRMOpdGVjdGlvbiBkZXMgbGlzdGVzXG4gIGlmIChcbiAgICB1cmkuaW5jbHVkZXMoXCJsaXN0XCIpIHx8XG4gICAgdXJpLmluY2x1ZGVzKFwiZmVhdHVyZS1saXN0XCIpIHx8XG4gICAgbGFiZWwuaW5jbHVkZXMoXCJsaXN0ZVwiKSB8fFxuICAgIGxhYmVsLmluY2x1ZGVzKFwibGlzdFwiKVxuICApIHtcbiAgICByZXR1cm4gXCJ0YWJsZVwiO1xuICB9XG5cbiAgLy8gRMOpdGVjdGlvbiBkZXMgaW5kaWNhdGV1cnNcbiAgaWYgKFxuICAgIHVyaS5pbmNsdWRlcyhcImluZGljYXRvclwiKSB8fFxuICAgIHVyaS5pbmNsdWRlcyhcImdhdWdlXCIpIHx8XG4gICAgdXJpLmluY2x1ZGVzKFwibnVtYmVyXCIpIHx8XG4gICAgdXJpLmluY2x1ZGVzKFwia3BpXCIpIHx8XG4gICAgdXJpLmluY2x1ZGVzKFwic3RhdFwiKSB8fFxuICAgIGxhYmVsLmluY2x1ZGVzKFwiaW5kaWNhdG9yXCIpIHx8XG4gICAgbGFiZWwuaW5jbHVkZXMoXCJpbmRpY2F0ZXVyXCIpIHx8XG4gICAgbGFiZWwuaW5jbHVkZXMoXCJrcGlcIikgfHxcbiAgICBsYWJlbC5pbmNsdWRlcyhcInZhbGV1clwiKSB8fFxuICAgIGxhYmVsLmluY2x1ZGVzKFwidG90YWxcIikgfHxcbiAgICBsYWJlbC5pbmNsdWRlcyhcImNvdW50XCIpIHx8XG4gICAgbGFiZWwuaW5jbHVkZXMoXCJtb3llbm5lXCIpIHx8XG4gICAgbGFiZWwuaW5jbHVkZXMoXCJzb21tZVwiKVxuICApIHtcbiAgICByZXR1cm4gXCJpbmRpY2F0b3JcIjtcbiAgfVxuXG4gIHJldHVybiBcIm90aGVyXCI7XG59XG5cbi8qKlxuICogSWPDtG5lIGR1IHR5cGUgZGUgd2lkZ2V0XG4gKi9cbmZ1bmN0aW9uIGdldFdpZGdldFR5cGVJY29uKHR5cGU6IHN0cmluZyk6IHN0cmluZyB7XG4gIHN3aXRjaCAodHlwZSkge1xuICAgIGNhc2UgXCJtYXBcIjpcbiAgICAgIHJldHVybiBcIvCfl7rvuI9cIjtcbiAgICBjYXNlIFwiY2hhcnRcIjpcbiAgICAgIHJldHVybiBcIvCfk4pcIjtcbiAgICBjYXNlIFwidGFibGVcIjpcbiAgICAgIHJldHVybiBcIvCfk4tcIjtcbiAgICBjYXNlIFwiaW5kaWNhdG9yXCI6XG4gICAgICByZXR1cm4gXCLwn5OIXCI7XG4gICAgZGVmYXVsdDpcbiAgICAgIHJldHVybiBcIvCflLJcIjtcbiAgfVxufVxuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBTZXR0aW5nIGV4dGVuZHMgUmVhY3QuUHVyZUNvbXBvbmVudDxcbiAgQWxsV2lkZ2V0U2V0dGluZ1Byb3BzPElNQ29uZmlnPixcbiAgU2V0dGluZ1N0YXRlXG4+IHtcbiAgY29uc3RydWN0b3IocHJvcHM6IEFsbFdpZGdldFNldHRpbmdQcm9wczxJTUNvbmZpZz4pIHtcbiAgICBzdXBlcihwcm9wcyk7XG4gICAgdGhpcy5zdGF0ZSA9IHtcbiAgICAgIGFkdmFuY2VkT3BlbjogZmFsc2UsXG4gICAgICB3aWRnZXRTZWxlY3Rvck9wZW46IHRydWUsXG4gICAgICByZWZyZXNoS2V5OiAwLFxuICAgIH07XG4gIH1cblxuICAvKipcbiAgICogRm9yY2UgbGEgbWlzZSDDoCBqb3VyIGRlIGxhIGxpc3RlIGRlcyB3aWRnZXRzXG4gICAqL1xuICByZWZyZXNoV2lkZ2V0TGlzdCA9ICgpOiB2b2lkID0+IHtcbiAgICB0aGlzLnNldFN0YXRlKChwcmV2U3RhdGUpID0+ICh7IHJlZnJlc2hLZXk6IHByZXZTdGF0ZS5yZWZyZXNoS2V5ICsgMSB9KSk7XG4gIH07XG5cbiAgLyoqXG4gICAqIE1ldCDDoCBqb3VyIHVuIGNoYW1wIGRlIGNvbmZpZ3VyYXRpb25cbiAgICovXG4gIHVwZGF0ZUNvbmZpZyA9IChrZXk6IHN0cmluZywgdmFsdWU6IGFueSk6IHZvaWQgPT4ge1xuICAgIHRoaXMucHJvcHMub25TZXR0aW5nQ2hhbmdlKHtcbiAgICAgIGlkOiB0aGlzLnByb3BzLmlkLFxuICAgICAgY29uZmlnOiB0aGlzLnByb3BzLmNvbmZpZy5zZXQoa2V5LCB2YWx1ZSksXG4gICAgfSk7XG4gIH07XG5cbiAgLyoqXG4gICAqIFLDqWN1cMOocmUgbGEgbGlzdGUgZGVzIHdpZGdldHMgZGlzcG9uaWJsZXMgZGFucyBsJ2FwcGxpY2F0aW9uXG4gICAqL1xuICBnZXRBdmFpbGFibGVXaWRnZXRzID0gKCk6IEFycmF5PHtcbiAgICBpZDogc3RyaW5nO1xuICAgIGxhYmVsOiBzdHJpbmc7XG4gICAgdHlwZTogXCJtYXBcIiB8IFwiY2hhcnRcIiB8IFwidGFibGVcIiB8IFwiaW5kaWNhdG9yXCIgfCBcIm90aGVyXCI7XG4gICAgdXJpOiBzdHJpbmc7XG4gIH0+ID0+IHtcbiAgICBjb25zdCB7IGlkOiBjdXJyZW50V2lkZ2V0SWQgfSA9IHRoaXMucHJvcHM7XG4gICAgY29uc3Qgd2lkZ2V0czogQXJyYXk8e1xuICAgICAgaWQ6IHN0cmluZztcbiAgICAgIGxhYmVsOiBzdHJpbmc7XG4gICAgICB0eXBlOiBcIm1hcFwiIHwgXCJjaGFydFwiIHwgXCJ0YWJsZVwiIHwgXCJpbmRpY2F0b3JcIiB8IFwib3RoZXJcIjtcbiAgICAgIHVyaTogc3RyaW5nO1xuICAgIH0+ID0gW107XG5cbiAgICAvLyBFc3NheWVyIGQnb2J0ZW5pciBhcHBDb25maWcgZGVwdWlzIHByb3BzXG4gICAgbGV0IGFwcENvbmZpZyA9IHRoaXMucHJvcHMuYXBwQ29uZmlnO1xuICAgIGNvbnNvbGUubG9nKFxuICAgICAgXCJbRXhwb3J0IFBERl0gYXBwQ29uZmlnIGRlcHVpcyBwcm9wczpcIixcbiAgICAgICEhYXBwQ29uZmlnLFxuICAgICAgYXBwQ29uZmlnPy53aWRnZXRzID8gT2JqZWN0LmtleXMoYXBwQ29uZmlnLndpZGdldHMpIDogXCJwYXMgZGUgd2lkZ2V0c1wiLFxuICAgICk7XG5cbiAgICAvLyBEYW5zIGxlIEJ1aWxkZXIsIGxlcyB3aWRnZXRzIGRlIGwnQVBQIHNvbnQgZGFucyBhcHBTdGF0ZUluQnVpbGRlci5hcHBDb25maWdcbiAgICAvLyBldCBub24gZGFucyBhcHBDb25maWcgKHF1aSBjb250aWVudCBsZXMgd2lkZ2V0cyBkdSBidWlsZGVyIGx1aS1tw6ptZSlcbiAgICBpZiAoIWFwcENvbmZpZyB8fCAhYXBwQ29uZmlnLndpZGdldHMpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHN0YXRlID0gZ2V0QXBwU3RvcmUoKS5nZXRTdGF0ZSgpO1xuICAgICAgICBjb25zb2xlLmxvZyhcIltFeHBvcnQgUERGXSBTdGF0ZSBrZXlzOlwiLCBPYmplY3Qua2V5cyhzdGF0ZSB8fCB7fSkpO1xuXG4gICAgICAgIC8vIElNUE9SVEFOVDogRGFucyBFeEIgQnVpbGRlciwgbCdhcHBDb25maWcgZGUgbCdhcHAgZW4gY291cnMgZCfDqWRpdGlvblxuICAgICAgICAvLyBlc3QgZGFucyBzdGF0ZS5hcHBTdGF0ZUluQnVpbGRlci5hcHBDb25maWdcbiAgICAgICAgaWYgKHN0YXRlPy5hcHBTdGF0ZUluQnVpbGRlcj8uYXBwQ29uZmlnPy53aWRnZXRzKSB7XG4gICAgICAgICAgYXBwQ29uZmlnID0gc3RhdGUuYXBwU3RhdGVJbkJ1aWxkZXIuYXBwQ29uZmlnO1xuICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgXCJbRXhwb3J0IFBERl0gVXRpbGlzYXRpb24gZGUgYXBwU3RhdGVJbkJ1aWxkZXIuYXBwQ29uZmlnXCIsXG4gICAgICAgICAgKTtcbiAgICAgICAgfSBlbHNlIGlmIChzdGF0ZT8uYXBwQ29uZmlnPy53aWRnZXRzKSB7XG4gICAgICAgICAgYXBwQ29uZmlnID0gc3RhdGUuYXBwQ29uZmlnO1xuICAgICAgICAgIGNvbnNvbGUubG9nKFwiW0V4cG9ydCBQREZdIFV0aWxpc2F0aW9uIGRlIHN0YXRlLmFwcENvbmZpZ1wiKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICBjb25zb2xlLmxvZyhcIltFeHBvcnQgUERGXSBFcnJldXIgbG9ycyBkZSBsJ2FjY8OocyBhdSBzdG9yZTpcIiwgZSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gRmFsbGJhY2sgMjogZXNzYXllciB3aW5kb3cuX2FwcFN0YXRlIG91IGppbXVDb25maWdcbiAgICBpZiAoIWFwcENvbmZpZyB8fCAhYXBwQ29uZmlnLndpZGdldHMpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHdpbiA9IHdpbmRvdyBhcyBhbnk7XG4gICAgICAgIC8vIENoZXJjaGVyIGRhbnMgZGlmZsOpcmVudHMgZW1wbGFjZW1lbnRzIHBvc3NpYmxlc1xuICAgICAgICBjb25zdCBwb3NzaWJsZUNvbmZpZ3MgPSBbXG4gICAgICAgICAgd2luLl9hcHBTdGF0ZT8uYXBwQ29uZmlnLFxuICAgICAgICAgIHdpbi5qaW11Q29uZmlnPy5hcHBDb25maWcsXG4gICAgICAgICAgd2luLl9hcHBDb25maWcsXG4gICAgICAgICAgd2luLnBhcmVudD8uX2FwcFN0YXRlPy5hcHBDb25maWcsXG4gICAgICAgICAgd2luLnBhcmVudD8uamltdUNvbmZpZz8uYXBwQ29uZmlnLFxuICAgICAgICBdO1xuXG4gICAgICAgIGZvciAoY29uc3QgY2ZnIG9mIHBvc3NpYmxlQ29uZmlncykge1xuICAgICAgICAgIGlmIChjZmc/LndpZGdldHMgJiYgT2JqZWN0LmtleXMoY2ZnLndpZGdldHMpLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgIC8vIFbDqXJpZmllciBxdWUgY2Ugbidlc3QgcGFzIGxlcyB3aWRnZXRzIGR1IGJ1aWxkZXJcbiAgICAgICAgICAgIGNvbnN0IHdpZGdldElkcyA9IE9iamVjdC5rZXlzKGNmZy53aWRnZXRzKTtcbiAgICAgICAgICAgIGNvbnN0IGlzQnVpbGRlckNvbmZpZyA9IHdpZGdldElkcy5zb21lKChpZCkgPT5cbiAgICAgICAgICAgICAgW1wiaGVhZGVyXCIsIFwic3RhdHVzLWJhclwiLCBcImFwcC1sb2FkZXJcIiwgXCJidWlsZGVyLWVudHJ5XCJdLmluY2x1ZGVzKFxuICAgICAgICAgICAgICAgIGlkLFxuICAgICAgICAgICAgICApLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIGlmICghaXNCdWlsZGVyQ29uZmlnKSB7XG4gICAgICAgICAgICAgIGFwcENvbmZpZyA9IGNmZztcbiAgICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgICAgXCJbRXhwb3J0IFBERl0gVXRpbGlzYXRpb24gZGUgd2luZG93IGNvbmZpZzpcIixcbiAgICAgICAgICAgICAgICB3aWRnZXRJZHMsXG4gICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICBjb25zb2xlLmxvZyhcIltFeHBvcnQgUERGXSBFcnJldXIgZmFsbGJhY2sgd2luZG93OlwiLCBlKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBGYWxsYmFjayAzOiBDaGVyY2hlciBkYW5zIGwnaWZyYW1lIGRlIHByw6l2aXN1YWxpc2F0aW9uXG4gICAgaWYgKCFhcHBDb25maWcgfHwgIWFwcENvbmZpZy53aWRnZXRzKSB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwcmV2aWV3SWZyYW1lID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcbiAgICAgICAgICAnaWZyYW1lW2lkKj1cInByZXZpZXdcIl0sIGlmcmFtZVtjbGFzcyo9XCJwcmV2aWV3XCJdLCBpZnJhbWVbc3JjKj1cInByZXZpZXdcIl0nLFxuICAgICAgICApIGFzIEhUTUxJRnJhbWVFbGVtZW50O1xuICAgICAgICBpZiAocHJldmlld0lmcmFtZT8uY29udGVudFdpbmRvdykge1xuICAgICAgICAgIGNvbnN0IGlmcmFtZVdpbiA9IHByZXZpZXdJZnJhbWUuY29udGVudFdpbmRvdyBhcyBhbnk7XG4gICAgICAgICAgY29uc3QgaWZyYW1lU3RhdGUgPSBpZnJhbWVXaW4uZ2V0QXBwU3RvcmU/LigpPy5nZXRTdGF0ZT8uKCk7XG4gICAgICAgICAgaWYgKGlmcmFtZVN0YXRlPy5hcHBDb25maWc/LndpZGdldHMpIHtcbiAgICAgICAgICAgIGFwcENvbmZpZyA9IGlmcmFtZVN0YXRlLmFwcENvbmZpZztcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFwiW0V4cG9ydCBQREZdIFV0aWxpc2F0aW9uIGRlIGlmcmFtZSBwcmV2aWV3IGFwcENvbmZpZ1wiKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgY29uc29sZS5sb2coXCJbRXhwb3J0IFBERl0gRXJyZXVyIGFjY8OocyBpZnJhbWU6XCIsIGUpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmICghYXBwQ29uZmlnIHx8ICFhcHBDb25maWcud2lkZ2V0cykge1xuICAgICAgY29uc29sZS5sb2coXG4gICAgICAgIFwiW0V4cG9ydCBQREZdIGFwcENvbmZpZy53aWRnZXRzIG5vbiBkaXNwb25pYmxlIC0gdGVudGF0aXZlIGRlIGTDqXRlY3Rpb24gRE9NXCIsXG4gICAgICApO1xuXG4gICAgICAvLyBGYWxsYmFjayBmaW5hbDogRMOpdGVjdGVyIGxlcyB3aWRnZXRzIHBhciBsZSBET01cbiAgICAgIHJldHVybiB0aGlzLmdldFdpZGdldHNGcm9tRE9NKGN1cnJlbnRXaWRnZXRJZCk7XG4gICAgfVxuXG4gICAgLy8gR8OpcmVyIGxlcyBvYmpldHMgSW1tdXRhYmxlLmpzXG4gICAgbGV0IHdpZGdldHNPYmo6IFJlY29yZDxzdHJpbmcsIGFueT47XG4gICAgdHJ5IHtcbiAgICAgIGlmICh0eXBlb2YgYXBwQ29uZmlnLndpZGdldHMudG9KUyA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgICAgIHdpZGdldHNPYmogPSBhcHBDb25maWcud2lkZ2V0cy50b0pTKCk7XG4gICAgICB9IGVsc2UgaWYgKHR5cGVvZiBhcHBDb25maWcud2lkZ2V0cy5hc011dGFibGUgPT09IFwiZnVuY3Rpb25cIikge1xuICAgICAgICB3aWRnZXRzT2JqID0gYXBwQ29uZmlnLndpZGdldHMuYXNNdXRhYmxlKHsgZGVlcDogdHJ1ZSB9KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHdpZGdldHNPYmogPSBhcHBDb25maWcud2lkZ2V0cztcbiAgICAgIH1cbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICBjb25zb2xlLmxvZyhcIltFeHBvcnQgUERGXSBFcnJldXIgY29udmVyc2lvbiBJbW11dGFibGU6XCIsIGUpO1xuICAgICAgd2lkZ2V0c09iaiA9IGFwcENvbmZpZy53aWRnZXRzO1xuICAgIH1cblxuICAgIGNvbnN0IHdpZGdldElkcyA9IE9iamVjdC5rZXlzKHdpZGdldHNPYmogfHwge30pO1xuICAgIGNvbnNvbGUubG9nKFxuICAgICAgXCJbRXhwb3J0IFBERl0gV2lkZ2V0cyB0cm91dsOpcyBkYW5zIGFwcENvbmZpZzpcIixcbiAgICAgIHdpZGdldElkcy5sZW5ndGgsXG4gICAgICB3aWRnZXRJZHMsXG4gICAgKTtcblxuICAgIC8vIFBhcmNvdXJpciB0b3VzIGxlcyB3aWRnZXRzIGRlIGwnYXBwbGljYXRpb25cbiAgICB3aWRnZXRJZHMuZm9yRWFjaCgod2lkZ2V0SWQpID0+IHtcbiAgICAgIGNvbnN0IHdpZGdldCA9IHdpZGdldHNPYmpbd2lkZ2V0SWRdO1xuICAgICAgaWYgKCF3aWRnZXQpIHJldHVybjtcblxuICAgICAgLy8gRXhjbHVyZSBsZSB3aWRnZXQgYWN0dWVsIChleHBvcnQtcGRmKVxuICAgICAgaWYgKHdpZGdldElkID09PSBjdXJyZW50V2lkZ2V0SWQpIHJldHVybjtcblxuICAgICAgLy8gUsOpY3Vww6lyZXIgbCdVUkkgZHUgd2lkZ2V0XG4gICAgICBjb25zdCB1cmkgPSAod2lkZ2V0LnVyaSB8fCB3aWRnZXQubWFuaWZlc3Q/LnVyaSB8fCBcIlwiKS50b0xvd2VyQ2FzZSgpO1xuXG4gICAgICAvLyBMaXN0ZSBkZXMgd2lkZ2V0cyBzeXN0w6htZSDDoCBleGNsdXJlIChFeEIgYnVpbGRlciB3aWRnZXRzKVxuICAgICAgY29uc3Qgc3lzdGVtV2lkZ2V0UGF0dGVybnMgPSBbXG4gICAgICAgIFwibGF5b3V0LVwiLFxuICAgICAgICBcImNvbnRyb2xsZXJcIixcbiAgICAgICAgXCJ3aW5kb3ctXCIsXG4gICAgICAgIFwicGxhY2Vob2xkZXJcIixcbiAgICAgICAgXCJhcHAtbG9hZGVyXCIsXG4gICAgICAgIFwiYXBwLXNldHRpbmdcIixcbiAgICAgICAgXCJidWlsZGVyXCIsXG4gICAgICAgIFwic2lkZWJhclwiLFxuICAgICAgICBcIm1lbnVcIixcbiAgICAgICAgXCJoZWFkZXJcIixcbiAgICAgICAgXCJmb290ZXJcIixcbiAgICAgICAgXCJuYXZpZ2F0aW9uXCIsXG4gICAgICAgIFwidG9vbGJhclwiLFxuICAgICAgICBcInRoZW1lXCIsXG4gICAgICAgIFwic3BsYXNoXCIsXG4gICAgICAgIFwibG9hZGluZ1wiLFxuICAgICAgICBcInNoYXJlXCIsXG4gICAgICAgIFwicHJpbnRcIixcbiAgICAgICAgXCJmdWxsc2NyZWVuXCIsXG4gICAgICAgIFwiem9vbVwiLFxuICAgICAgICBcImhvbWVcIixcbiAgICAgICAgXCJjb21wYXNzXCIsXG4gICAgICAgIFwic2NhbGUtYmFyXCIsXG4gICAgICAgIFwiYmFzZW1hcFwiLFxuICAgICAgICBcImxheWVyLWxpc3RcIixcbiAgICAgICAgXCJsZWdlbmRcIixcbiAgICAgICAgXCJzZWFyY2hcIixcbiAgICAgICAgXCJjb29yZGluYXRlXCIsXG4gICAgICAgIFwibWVhc3VyZW1lbnRcIixcbiAgICAgICAgXCJkcmF3XCIsXG4gICAgICAgIFwiZWRpdFwiLFxuICAgICAgICBcInNlbGVjdGlvblwiLFxuICAgICAgICBcImZpbHRlclwiLFxuICAgICAgICBcInF1ZXJ5XCIsXG4gICAgICAgIFwiYm9va21hcmtcIixcbiAgICAgICAgXCJleHRlbnQtbmF2aWdhdGVcIixcbiAgICAgICAgXCJmbHlcIixcbiAgICAgIF07XG5cbiAgICAgIC8vIFbDqXJpZmllciBzaSBjJ2VzdCB1biB3aWRnZXQgc3lzdMOobWUgcGFyIHNvbiBVUklcbiAgICAgIGNvbnN0IGlzU3lzdGVtQnlVcmkgPSBzeXN0ZW1XaWRnZXRQYXR0ZXJucy5zb21lKChwYXR0ZXJuKSA9PlxuICAgICAgICB1cmkuaW5jbHVkZXMocGF0dGVybiksXG4gICAgICApO1xuXG4gICAgICAvLyBWw6lyaWZpZXIgc2kgYydlc3QgdW4gd2lkZ2V0IHN5c3TDqG1lIHBhciBzb24gSUQgb3UgbGFiZWxcbiAgICAgIGNvbnN0IHdpZGdldExhYmVsID1cbiAgICAgICAgd2lkZ2V0LmxhYmVsIHx8IHdpZGdldC5tYW5pZmVzdD8ubGFiZWwgfHwgd2lkZ2V0LmlkIHx8IHdpZGdldElkO1xuICAgICAgY29uc3QgbGFiZWxMb3dlciA9IHdpZGdldExhYmVsLnRvTG93ZXJDYXNlKCk7XG4gICAgICBjb25zdCBpZExvd2VyID0gd2lkZ2V0SWQudG9Mb3dlckNhc2UoKTtcblxuICAgICAgY29uc3QgaXNTeXN0ZW1CeU5hbWUgPVxuICAgICAgICBzeXN0ZW1XaWRnZXRQYXR0ZXJucy5zb21lKFxuICAgICAgICAgIChwYXR0ZXJuKSA9PlxuICAgICAgICAgICAgbGFiZWxMb3dlci5pbmNsdWRlcyhwYXR0ZXJuKSB8fCBpZExvd2VyLmluY2x1ZGVzKHBhdHRlcm4pLFxuICAgICAgICApIHx8XG4gICAgICAgIGxhYmVsTG93ZXIuaW5jbHVkZXMoXCJiYXJyZVwiKSB8fFxuICAgICAgICBsYWJlbExvd2VyLmluY2x1ZGVzKFwiY3LDqWVyXCIpIHx8XG4gICAgICAgIGxhYmVsTG93ZXIuaW5jbHVkZXMoXCJub3V2ZWxsZVwiKTtcblxuICAgICAgLy8gRXhjbHVyZSBsZXMgd2lkZ2V0cyBzeXN0w6htZVxuICAgICAgaWYgKGlzU3lzdGVtQnlVcmkgfHwgaXNTeXN0ZW1CeU5hbWUpIHtcbiAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgYFtFeHBvcnQgUERGXSBXaWRnZXQgc3lzdMOobWUgZXhjbHU6ICR7d2lkZ2V0SWR9ICgke3dpZGdldExhYmVsfSlgLFxuICAgICAgICApO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIC8vIEV4Y2x1cmUgbGVzIHdpZGdldHMgc2FucyBVUkkgdmFsaWRlXG4gICAgICBpZiAoIXVyaSkgcmV0dXJuO1xuXG4gICAgICBjb25zdCB3aWRnZXRUeXBlID0gZ2V0V2lkZ2V0VHlwZSh1cmksIHdpZGdldExhYmVsKTtcblxuICAgICAgLy8gVG91cyBsZXMgdHlwZXMgc29udCBpbmNsdXMgKG1hcCwgY2hhcnQsIHRhYmxlLCBpbmRpY2F0b3IsIG90aGVyKVxuXG4gICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgYFtFeHBvcnQgUERGXSBXaWRnZXQgdXRpbGlzYXRldXIgYWpvdXTDqTogJHt3aWRnZXRJZH0gKCR7d2lkZ2V0TGFiZWx9KSAtIHR5cGU6ICR7d2lkZ2V0VHlwZX0gLSB1cmk6ICR7dXJpfWAsXG4gICAgICApO1xuXG4gICAgICB3aWRnZXRzLnB1c2goe1xuICAgICAgICBpZDogd2lkZ2V0SWQsXG4gICAgICAgIGxhYmVsOiB3aWRnZXRMYWJlbCxcbiAgICAgICAgdHlwZTogd2lkZ2V0VHlwZSxcbiAgICAgICAgdXJpOiB1cmksXG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIC8vIFRyaWVyIHBhciB0eXBlIHB1aXMgcGFyIGxhYmVsXG4gICAgcmV0dXJuIHdpZGdldHMuc29ydCgoYSwgYikgPT4ge1xuICAgICAgY29uc3QgdHlwZU9yZGVyID0geyBtYXA6IDAsIGNoYXJ0OiAxLCBpbmRpY2F0b3I6IDIsIHRhYmxlOiAzLCBvdGhlcjogNCB9O1xuICAgICAgY29uc3QgdHlwZUNvbXBhcmUgPSAodHlwZU9yZGVyW2EudHlwZV0gPz8gNSkgLSAodHlwZU9yZGVyW2IudHlwZV0gPz8gNSk7XG4gICAgICBpZiAodHlwZUNvbXBhcmUgIT09IDApIHJldHVybiB0eXBlQ29tcGFyZTtcbiAgICAgIHJldHVybiBhLmxhYmVsLmxvY2FsZUNvbXBhcmUoYi5sYWJlbCk7XG4gICAgfSk7XG4gIH07XG5cbiAgLyoqXG4gICAqIEZhbGxiYWNrOiBEw6l0ZWN0ZXIgbGVzIHdpZGdldHMgcGFyIGFuYWx5c2UgZHUgRE9NXG4gICAqL1xuICBnZXRXaWRnZXRzRnJvbURPTSA9IChcbiAgICBjdXJyZW50V2lkZ2V0SWQ6IHN0cmluZyxcbiAgKTogQXJyYXk8e1xuICAgIGlkOiBzdHJpbmc7XG4gICAgbGFiZWw6IHN0cmluZztcbiAgICB0eXBlOiBcIm1hcFwiIHwgXCJjaGFydFwiIHwgXCJ0YWJsZVwiIHwgXCJpbmRpY2F0b3JcIiB8IFwib3RoZXJcIjtcbiAgICB1cmk6IHN0cmluZztcbiAgfT4gPT4ge1xuICAgIGNvbnN0IHdpZGdldHM6IEFycmF5PHtcbiAgICAgIGlkOiBzdHJpbmc7XG4gICAgICBsYWJlbDogc3RyaW5nO1xuICAgICAgdHlwZTogXCJtYXBcIiB8IFwiY2hhcnRcIiB8IFwidGFibGVcIiB8IFwiaW5kaWNhdG9yXCIgfCBcIm90aGVyXCI7XG4gICAgICB1cmk6IHN0cmluZztcbiAgICB9PiA9IFtdO1xuICAgIGNvbnN0IHNlZW5JZHMgPSBuZXcgU2V0PHN0cmluZz4oKTtcblxuICAgIC8vIEZvbmN0aW9uIHBvdXIgYW5hbHlzZXIgdW4gZG9jdW1lbnQgKHByaW5jaXBhbCBvdSBpZnJhbWUpXG4gICAgY29uc3Qgc2NhbkRvY3VtZW50ID0gKGRvYzogRG9jdW1lbnQsIHNvdXJjZTogc3RyaW5nKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICAvLyBDaGVyY2hlciBsZXMgd2lkZ2V0cyBFeEIgYXZlYyBkYXRhLXdpZGdldGlkXG4gICAgICAgIGNvbnN0IHdpZGdldEVsZW1lbnRzID0gZG9jLnF1ZXJ5U2VsZWN0b3JBbGwoXCJbZGF0YS13aWRnZXRpZF1cIik7XG4gICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgIGBbRXhwb3J0IFBERl0gJHtzb3VyY2V9OiAke3dpZGdldEVsZW1lbnRzLmxlbmd0aH0gw6lsw6ltZW50cyBhdmVjIGRhdGEtd2lkZ2V0aWRgLFxuICAgICAgICApO1xuXG4gICAgICAgIHdpZGdldEVsZW1lbnRzLmZvckVhY2goKGVsKSA9PiB7XG4gICAgICAgICAgY29uc3Qgd2lkZ2V0SWQgPSBlbC5nZXRBdHRyaWJ1dGUoXCJkYXRhLXdpZGdldGlkXCIpO1xuICAgICAgICAgIGlmIChcbiAgICAgICAgICAgICF3aWRnZXRJZCB8fFxuICAgICAgICAgICAgd2lkZ2V0SWQgPT09IGN1cnJlbnRXaWRnZXRJZCB8fFxuICAgICAgICAgICAgc2Vlbklkcy5oYXMod2lkZ2V0SWQpXG4gICAgICAgICAgKVxuICAgICAgICAgICAgcmV0dXJuO1xuXG4gICAgICAgICAgLy8gRXhjbHVyZSBsZXMgd2lkZ2V0cyBzeXN0w6htZVxuICAgICAgICAgIGlmICh0aGlzLmlzU3lzdGVtV2lkZ2V0KHdpZGdldElkLCBcIlwiKSkge1xuICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgIGBbRXhwb3J0IFBERl0gJHtzb3VyY2V9OiBXaWRnZXQgc3lzdMOobWUgZXhjbHU6YCxcbiAgICAgICAgICAgICAgd2lkZ2V0SWQsXG4gICAgICAgICAgICApO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIHNlZW5JZHMuYWRkKHdpZGdldElkKTtcblxuICAgICAgICAgIGNvbnN0IHsgdHlwZTogd2lkZ2V0VHlwZSwgbGFiZWw6IHdpZGdldExhYmVsIH0gPVxuICAgICAgICAgICAgdGhpcy5kZXRlY3RXaWRnZXRUeXBlRnJvbURPTShlbCBhcyBIVE1MRWxlbWVudCwgd2lkZ2V0SWQpO1xuXG4gICAgICAgICAgLy8gVG91cyBsZXMgdHlwZXMgc29udCBpbmNsdXMgKG1hcCwgY2hhcnQsIHRhYmxlLCBpbmRpY2F0b3IsIG90aGVyKVxuXG4gICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICBgW0V4cG9ydCBQREZdICR7c291cmNlfTogV2lkZ2V0IHRyb3V2w6k6ICR7d2lkZ2V0SWR9ICgke3dpZGdldExhYmVsfSkgLSB0eXBlOiAke3dpZGdldFR5cGV9YCxcbiAgICAgICAgICApO1xuXG4gICAgICAgICAgd2lkZ2V0cy5wdXNoKHtcbiAgICAgICAgICAgIGlkOiB3aWRnZXRJZCxcbiAgICAgICAgICAgIGxhYmVsOiB3aWRnZXRMYWJlbCxcbiAgICAgICAgICAgIHR5cGU6IHdpZGdldFR5cGUsXG4gICAgICAgICAgICB1cmk6IFwiZG9tLWRldGVjdGVkXCIsXG4gICAgICAgICAgfSk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIC8vIENoZXJjaGVyIGF1c3NpIGxlcyB3aWRnZXRzIGppbXUgcGFyIGNsYXNzZVxuICAgICAgICBjb25zdCBqaW11V2lkZ2V0cyA9IGRvYy5xdWVyeVNlbGVjdG9yQWxsKFxuICAgICAgICAgICdbY2xhc3MqPVwiamltdS13aWRnZXRcIl0sIFtjbGFzcyo9XCJ3aWRnZXQtXCJdJyxcbiAgICAgICAgKTtcbiAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgYFtFeHBvcnQgUERGXSAke3NvdXJjZX06ICR7amltdVdpZGdldHMubGVuZ3RofSDDqWzDqW1lbnRzIGF2ZWMgY2xhc3NlcyBqaW11LXdpZGdldGAsXG4gICAgICAgICk7XG5cbiAgICAgICAgamltdVdpZGdldHMuZm9yRWFjaCgoZWwpID0+IHtcbiAgICAgICAgICAvLyBFeHRyYWlyZSBsJ0lEIGRlcHVpcyBsZXMgY2xhc3NlcyBvdSBhdHRyaWJ1dHNcbiAgICAgICAgICBjb25zdCBjbGFzc0xpc3QgPSBBcnJheS5mcm9tKGVsLmNsYXNzTGlzdCk7XG4gICAgICAgICAgbGV0IHdpZGdldElkID0gZWwuZ2V0QXR0cmlidXRlKFwiZGF0YS13aWRnZXRpZFwiKTtcblxuICAgICAgICAgIGlmICghd2lkZ2V0SWQpIHtcbiAgICAgICAgICAgIC8vIEVzc2F5ZXIgZCdleHRyYWlyZSBkZXB1aXMgbGVzIGNsYXNzZXMgY29tbWUgXCJ3aWRnZXRfd2lkZ2V0XzFcIlxuICAgICAgICAgICAgZm9yIChjb25zdCBjbHMgb2YgY2xhc3NMaXN0KSB7XG4gICAgICAgICAgICAgIGNvbnN0IG1hdGNoID0gY2xzLm1hdGNoKC93aWRnZXRbXy1dKFxcdyspL2kpO1xuICAgICAgICAgICAgICBpZiAoXG4gICAgICAgICAgICAgICAgbWF0Y2ggJiZcbiAgICAgICAgICAgICAgICAhW1wiaGVhZGVyXCIsIFwiZm9vdGVyXCIsIFwic2lkZWJhclwiLCBcImNvbnRlbnRcIl0uaW5jbHVkZXMobWF0Y2hbMV0pXG4gICAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgIHdpZGdldElkID0gbWF0Y2hbMV07XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG5cbiAgICAgICAgICBpZiAoXG4gICAgICAgICAgICAhd2lkZ2V0SWQgfHxcbiAgICAgICAgICAgIHdpZGdldElkID09PSBjdXJyZW50V2lkZ2V0SWQgfHxcbiAgICAgICAgICAgIHNlZW5JZHMuaGFzKHdpZGdldElkKVxuICAgICAgICAgIClcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICBpZiAodGhpcy5pc1N5c3RlbVdpZGdldCh3aWRnZXRJZCwgY2xhc3NMaXN0LmpvaW4oXCIgXCIpKSkgcmV0dXJuO1xuXG4gICAgICAgICAgc2Vlbklkcy5hZGQod2lkZ2V0SWQpO1xuXG4gICAgICAgICAgY29uc3QgeyB0eXBlOiB3aWRnZXRUeXBlLCBsYWJlbDogd2lkZ2V0TGFiZWwgfSA9XG4gICAgICAgICAgICB0aGlzLmRldGVjdFdpZGdldFR5cGVGcm9tRE9NKGVsIGFzIEhUTUxFbGVtZW50LCB3aWRnZXRJZCk7XG5cbiAgICAgICAgICAvLyBUb3VzIGxlcyB0eXBlcyBzb250IGluY2x1cyAobWFwLCBjaGFydCwgdGFibGUsIGluZGljYXRvciwgb3RoZXIpXG5cbiAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgIGBbRXhwb3J0IFBERl0gJHtzb3VyY2V9OiBXaWRnZXQgamltdSB0cm91dsOpOiAke3dpZGdldElkfSAoJHt3aWRnZXRMYWJlbH0pIC0gdHlwZTogJHt3aWRnZXRUeXBlfWAsXG4gICAgICAgICAgKTtcblxuICAgICAgICAgIHdpZGdldHMucHVzaCh7XG4gICAgICAgICAgICBpZDogd2lkZ2V0SWQsXG4gICAgICAgICAgICBsYWJlbDogd2lkZ2V0TGFiZWwsXG4gICAgICAgICAgICB0eXBlOiB3aWRnZXRUeXBlLFxuICAgICAgICAgICAgdXJpOiBcImRvbS1kZXRlY3RlZFwiLFxuICAgICAgICAgIH0pO1xuICAgICAgICB9KTtcbiAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgY29uc29sZS5sb2coYFtFeHBvcnQgUERGXSBFcnJldXIgc2NhbiAke3NvdXJjZX06YCwgZSk7XG4gICAgICB9XG4gICAgfTtcblxuICAgIC8vIDEuIFNjYW5uZXIgbGUgZG9jdW1lbnQgcHJpbmNpcGFsXG4gICAgc2NhbkRvY3VtZW50KGRvY3VtZW50LCBcIkRvY3VtZW50IHByaW5jaXBhbFwiKTtcblxuICAgIC8vIDIuIFNjYW5uZXIgdG91dGVzIGxlcyBpZnJhbWVzIChwcmV2aWV3LCBldGMuKVxuICAgIHRyeSB7XG4gICAgICBjb25zdCBpZnJhbWVzID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbChcImlmcmFtZVwiKTtcbiAgICAgIGNvbnNvbGUubG9nKGBbRXhwb3J0IFBERl0gTm9tYnJlIGQnaWZyYW1lczpgLCBpZnJhbWVzLmxlbmd0aCk7XG5cbiAgICAgIGlmcmFtZXMuZm9yRWFjaCgoaWZyYW1lLCBpbmRleCkgPT4ge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IGlmcmFtZURvYyA9XG4gICAgICAgICAgICBpZnJhbWUuY29udGVudERvY3VtZW50IHx8IGlmcmFtZS5jb250ZW50V2luZG93Py5kb2N1bWVudDtcbiAgICAgICAgICBpZiAoaWZyYW1lRG9jKSB7XG4gICAgICAgICAgICBzY2FuRG9jdW1lbnQoaWZyYW1lRG9jLCBgaWZyYW1lWyR7aW5kZXh9XWApO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICAgIC8vIENPUlMgcGV1dCBibG9xdWVyIGwnYWNjw6hzXG4gICAgICAgICAgY29uc29sZS5sb2coYFtFeHBvcnQgUERGXSBJbXBvc3NpYmxlIGQnYWNjw6lkZXIgw6AgaWZyYW1lWyR7aW5kZXh9XWApO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICBjb25zb2xlLmxvZyhcIltFeHBvcnQgUERGXSBFcnJldXIgc2NhbiBpZnJhbWVzOlwiLCBlKTtcbiAgICB9XG5cbiAgICAvLyAzLiBTaSB0b3Vqb3VycyByaWVuLCBjaGVyY2hlciBsZXMgw6lsw6ltZW50cyB2aXN1ZWxzIChjYW52YXMsIHN2ZyBhdmVjIGdyYXBoaXF1ZXMpXG4gICAgaWYgKHdpZGdldHMubGVuZ3RoID09PSAwKSB7XG4gICAgICBjb25zb2xlLmxvZyhcIltFeHBvcnQgUERGXSBSZWNoZXJjaGUgZCfDqWzDqW1lbnRzIHZpc3VlbHMgKGNhbnZhcywgc3ZnKS4uLlwiKTtcbiAgICAgIHRyeSB7XG4gICAgICAgIC8vIENoZXJjaGVyIGxlcyBjYW52YXMgKHNvdXZlbnQgZGVzIGNoYXJ0cylcbiAgICAgICAgY29uc3QgY2FudmFzZXMgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKFwiY2FudmFzXCIpO1xuICAgICAgICBjYW52YXNlcy5mb3JFYWNoKChjYW52YXMsIGlkeCkgPT4ge1xuICAgICAgICAgIC8vIFbDqXJpZmllciBzaSBjJ2VzdCBkYW5zIHVuIHdpZGdldFxuICAgICAgICAgIGNvbnN0IHBhcmVudCA9IGNhbnZhcy5jbG9zZXN0KFwiW2RhdGEtd2lkZ2V0aWRdLCBbY2xhc3MqPSd3aWRnZXQnXVwiKTtcbiAgICAgICAgICBpZiAocGFyZW50ICYmICFzZWVuSWRzLmhhcyhgY2FudmFzXyR7aWR4fWApKSB7XG4gICAgICAgICAgICBzZWVuSWRzLmFkZChgY2FudmFzXyR7aWR4fWApO1xuICAgICAgICAgICAgY29uc3QgcGFyZW50SWQgPVxuICAgICAgICAgICAgICBwYXJlbnQuZ2V0QXR0cmlidXRlKFwiZGF0YS13aWRnZXRpZFwiKSB8fCBgY2hhcnRfJHtpZHh9YDtcblxuICAgICAgICAgICAgd2lkZ2V0cy5wdXNoKHtcbiAgICAgICAgICAgICAgaWQ6IHBhcmVudElkLFxuICAgICAgICAgICAgICBsYWJlbDogYEdyYXBoaXF1ZSAke2lkeCArIDF9YCxcbiAgICAgICAgICAgICAgdHlwZTogXCJjaGFydFwiLFxuICAgICAgICAgICAgICB1cmk6IFwiY2FudmFzLWRldGVjdGVkXCIsXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKGBbRXhwb3J0IFBERl0gQ2FudmFzIGTDqXRlY3TDqSBjb21tZSBjaGFydDogJHtwYXJlbnRJZH1gKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIC8vIENoZXJjaGVyIGxlcyBTVkcgKGNoYXJ0cywgZ3JhcGhpcXVlcylcbiAgICAgICAgY29uc3Qgc3ZncyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoXCJzdmdcIik7XG4gICAgICAgIHN2Z3MuZm9yRWFjaCgoc3ZnLCBpZHgpID0+IHtcbiAgICAgICAgICAvLyBJZ25vcmVyIGxlcyBwZXRpdGVzIGljw7RuZXMgU1ZHXG4gICAgICAgICAgY29uc3QgcmVjdCA9IHN2Zy5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcbiAgICAgICAgICBpZiAocmVjdC53aWR0aCA8IDEwMCB8fCByZWN0LmhlaWdodCA8IDEwMCkgcmV0dXJuO1xuXG4gICAgICAgICAgY29uc3QgcGFyZW50ID0gc3ZnLmNsb3Nlc3QoXG4gICAgICAgICAgICBcIltkYXRhLXdpZGdldGlkXSwgW2NsYXNzKj0nd2lkZ2V0J10sIFtjbGFzcyo9J2NoYXJ0J11cIixcbiAgICAgICAgICApO1xuICAgICAgICAgIGlmIChwYXJlbnQgJiYgIXNlZW5JZHMuaGFzKGBzdmdfJHtpZHh9YCkpIHtcbiAgICAgICAgICAgIHNlZW5JZHMuYWRkKGBzdmdfJHtpZHh9YCk7XG4gICAgICAgICAgICBjb25zdCBwYXJlbnRJZCA9XG4gICAgICAgICAgICAgIHBhcmVudC5nZXRBdHRyaWJ1dGUoXCJkYXRhLXdpZGdldGlkXCIpIHx8IGBjaGFydF9zdmdfJHtpZHh9YDtcblxuICAgICAgICAgICAgd2lkZ2V0cy5wdXNoKHtcbiAgICAgICAgICAgICAgaWQ6IHBhcmVudElkLFxuICAgICAgICAgICAgICBsYWJlbDogYEdyYXBoaXF1ZSAke2lkeCArIDF9YCxcbiAgICAgICAgICAgICAgdHlwZTogXCJjaGFydFwiLFxuICAgICAgICAgICAgICB1cmk6IFwic3ZnLWRldGVjdGVkXCIsXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgICBgW0V4cG9ydCBQREZdIFNWRyBkw6l0ZWN0w6kgY29tbWUgY2hhcnQ6ICR7cGFyZW50SWR9ICgke3JlY3Qud2lkdGh9eCR7cmVjdC5oZWlnaHR9KWAsXG4gICAgICAgICAgICApO1xuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgLy8gQ2hlcmNoZXIgbGVzIGNhcnRlcyBBcmNHSVNcbiAgICAgICAgY29uc3QgbWFwVmlld3MgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKFxuICAgICAgICAgIFwiLmVzcmktdmlldywgLmVzcmktbWFwLXZpZXcsIFtjbGFzcyo9J2FyY2dpcy1tYXAnXVwiLFxuICAgICAgICApO1xuICAgICAgICBtYXBWaWV3cy5mb3JFYWNoKChtYXBFbCwgaWR4KSA9PiB7XG4gICAgICAgICAgY29uc3QgcGFyZW50ID0gbWFwRWwuY2xvc2VzdChcIltkYXRhLXdpZGdldGlkXSwgW2NsYXNzKj0nd2lkZ2V0J11cIik7XG4gICAgICAgICAgaWYgKHBhcmVudCAmJiAhc2Vlbklkcy5oYXMoYG1hcF8ke2lkeH1gKSkge1xuICAgICAgICAgICAgc2Vlbklkcy5hZGQoYG1hcF8ke2lkeH1gKTtcbiAgICAgICAgICAgIGNvbnN0IHBhcmVudElkID1cbiAgICAgICAgICAgICAgcGFyZW50LmdldEF0dHJpYnV0ZShcImRhdGEtd2lkZ2V0aWRcIikgfHwgYG1hcF8ke2lkeH1gO1xuXG4gICAgICAgICAgICB3aWRnZXRzLnB1c2goe1xuICAgICAgICAgICAgICBpZDogcGFyZW50SWQsXG4gICAgICAgICAgICAgIGxhYmVsOiBgQ2FydGUgJHtpZHggKyAxfWAsXG4gICAgICAgICAgICAgIHR5cGU6IFwibWFwXCIsXG4gICAgICAgICAgICAgIHVyaTogXCJlc3JpLWRldGVjdGVkXCIsXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKGBbRXhwb3J0IFBERl0gTWFwVmlldyBFU1JJIGTDqXRlY3TDqWU6ICR7cGFyZW50SWR9YCk7XG4gICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgY29uc29sZS5sb2coXCJbRXhwb3J0IFBERl0gRXJyZXVyIHJlY2hlcmNoZSDDqWzDqW1lbnRzIHZpc3VlbHM6XCIsIGUpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnNvbGUubG9nKFxuICAgICAgYFtFeHBvcnQgUERGXSBUb3RhbCB3aWRnZXRzIGTDqXRlY3TDqXMgcGFyIERPTTogJHt3aWRnZXRzLmxlbmd0aH1gLFxuICAgICk7XG4gICAgcmV0dXJuIHdpZGdldHM7XG4gIH07XG5cbiAgLyoqXG4gICAqIFbDqXJpZmllIHNpIHVuIHdpZGdldCBlc3QgdW4gd2lkZ2V0IHN5c3TDqG1lIMOgIGV4Y2x1cmVcbiAgICovXG4gIGlzU3lzdGVtV2lkZ2V0ID0gKHdpZGdldElkOiBzdHJpbmcsIGNsYXNzZXM6IHN0cmluZyk6IGJvb2xlYW4gPT4ge1xuICAgIGNvbnN0IHN5c3RlbVBhdHRlcm5zID0gW1xuICAgICAgXCJoZWFkZXJcIixcbiAgICAgIFwiZm9vdGVyXCIsXG4gICAgICBcInNpZGViYXJcIixcbiAgICAgIFwic3RhdHVzLWJhclwiLFxuICAgICAgXCJ0b2NcIixcbiAgICAgIFwiYXBwLWxvYWRlclwiLFxuICAgICAgXCJidWlsZGVyXCIsXG4gICAgICBcInNldHRpbmdcIixcbiAgICAgIFwiY2hvb3NlLXRlbXBsYXRlXCIsXG4gICAgICBcImRhdGEtc291cmNlXCIsXG4gICAgICBcInV0aWxpdHlcIixcbiAgICAgIFwiZWxlbWVudC1zZWxlY3RvclwiLFxuICAgICAgXCJ0aGVtZVwiLFxuICAgICAgXCJkeW5hbWljLXNldHRpbmdcIixcbiAgICAgIFwibmF2aWdhdG9yXCIsXG4gICAgICBcImNvbnRyb2xsZXJcIixcbiAgICAgIFwibGF5b3V0XCIsXG4gICAgXTtcblxuICAgIGNvbnN0IGlkTG93ZXIgPSB3aWRnZXRJZC50b0xvd2VyQ2FzZSgpO1xuICAgIGNvbnN0IGNsYXNzTG93ZXIgPSBjbGFzc2VzLnRvTG93ZXJDYXNlKCk7XG5cbiAgICByZXR1cm4gc3lzdGVtUGF0dGVybnMuc29tZShcbiAgICAgIChwKSA9PiBpZExvd2VyLmluY2x1ZGVzKHApIHx8IGNsYXNzTG93ZXIuaW5jbHVkZXMocCksXG4gICAgKTtcbiAgfTtcblxuICAvKipcbiAgICogRMOpdGVjdGUgbGUgdHlwZSBkZSB3aWRnZXQgZGVwdWlzIHNlcyDDqWzDqW1lbnRzIERPTVxuICAgKi9cbiAgZGV0ZWN0V2lkZ2V0VHlwZUZyb21ET00gPSAoXG4gICAgZWw6IEhUTUxFbGVtZW50LFxuICAgIHdpZGdldElkOiBzdHJpbmcsXG4gICk6IHtcbiAgICB0eXBlOiBcIm1hcFwiIHwgXCJjaGFydFwiIHwgXCJ0YWJsZVwiIHwgXCJpbmRpY2F0b3JcIiB8IFwib3RoZXJcIjtcbiAgICBsYWJlbDogc3RyaW5nO1xuICB9ID0+IHtcbiAgICBjb25zdCBjbGFzc0xpc3QgPSBBcnJheS5mcm9tKGVsLmNsYXNzTGlzdCkuam9pbihcIiBcIikudG9Mb3dlckNhc2UoKTtcbiAgICBsZXQgd2lkZ2V0VHlwZTogXCJtYXBcIiB8IFwiY2hhcnRcIiB8IFwidGFibGVcIiB8IFwiaW5kaWNhdG9yXCIgfCBcIm90aGVyXCIgPSBcIm90aGVyXCI7XG4gICAgbGV0IHdpZGdldExhYmVsID0gd2lkZ2V0SWQ7XG5cbiAgICAvLyBEw6l0ZWN0aW9uIHBhciBjb250ZW51XG4gICAgaWYgKFxuICAgICAgZWwucXVlcnlTZWxlY3RvcihcIi5lc3JpLXZpZXcsIC5lc3JpLW1hcC12aWV3XCIpIHx8XG4gICAgICBjbGFzc0xpc3QuaW5jbHVkZXMoXCJtYXBcIilcbiAgICApIHtcbiAgICAgIHdpZGdldFR5cGUgPSBcIm1hcFwiO1xuICAgICAgd2lkZ2V0TGFiZWwgPSBcIkNhcnRlXCI7XG4gICAgfSBlbHNlIGlmIChcbiAgICAgIGVsLnF1ZXJ5U2VsZWN0b3IoXCJjYW52YXNcIikgfHxcbiAgICAgIGVsLnF1ZXJ5U2VsZWN0b3IoXCJzdmcgcGF0aFwiKSB8fFxuICAgICAgY2xhc3NMaXN0LmluY2x1ZGVzKFwiY2hhcnRcIilcbiAgICApIHtcbiAgICAgIHdpZGdldFR5cGUgPSBcImNoYXJ0XCI7XG4gICAgICB3aWRnZXRMYWJlbCA9IFwiR3JhcGhpcXVlXCI7XG4gICAgfSBlbHNlIGlmIChcbiAgICAgIGVsLnF1ZXJ5U2VsZWN0b3IoXCJ0YWJsZSwgLmFnLWdyaWQsIFtjbGFzcyo9J3RhYmxlJ11cIikgfHxcbiAgICAgIGNsYXNzTGlzdC5pbmNsdWRlcyhcInRhYmxlXCIpXG4gICAgKSB7XG4gICAgICB3aWRnZXRUeXBlID0gXCJ0YWJsZVwiO1xuICAgICAgd2lkZ2V0TGFiZWwgPSBcIlRhYmxlYXVcIjtcbiAgICB9IGVsc2UgaWYgKFxuICAgICAgY2xhc3NMaXN0LmluY2x1ZGVzKFwiaW5kaWNhdG9yXCIpIHx8XG4gICAgICBjbGFzc0xpc3QuaW5jbHVkZXMoXCJudW1iZXJcIikgfHxcbiAgICAgIGNsYXNzTGlzdC5pbmNsdWRlcyhcImdhdWdlXCIpXG4gICAgKSB7XG4gICAgICB3aWRnZXRUeXBlID0gXCJpbmRpY2F0b3JcIjtcbiAgICAgIHdpZGdldExhYmVsID0gXCJJbmRpY2F0ZXVyXCI7XG4gICAgfVxuXG4gICAgLy8gRXNzYXllciBkZSBsaXJlIGxlIHRpdHJlIGR1IHdpZGdldFxuICAgIGNvbnN0IHRpdGxlRWwgPSBlbC5xdWVyeVNlbGVjdG9yKFxuICAgICAgJy53aWRnZXQtaGVhZGVyLCBoMywgaDQsIFtjbGFzcyo9XCJ0aXRsZVwiXSwgLmNoYXJ0LXRpdGxlJyxcbiAgICApO1xuICAgIGlmICh0aXRsZUVsPy50ZXh0Q29udGVudD8udHJpbSgpKSB7XG4gICAgICB3aWRnZXRMYWJlbCA9IHRpdGxlRWwudGV4dENvbnRlbnQudHJpbSgpO1xuICAgIH1cblxuICAgIHJldHVybiB7IHR5cGU6IHdpZGdldFR5cGUsIGxhYmVsOiB3aWRnZXRMYWJlbCB9O1xuICB9O1xuXG4gIC8qKlxuICAgKiBDb252ZXJ0aXQgc2VsZWN0ZWRXaWRnZXRzIChJbW11dGFibGUgb3UgcGxhaW4gYXJyYXkpIGVuIHRhYmxlYXUgSlMgbmF0aWZcbiAgICovXG4gIHByaXZhdGUgZ2V0U2VsZWN0ZWRXaWRnZXRzSlMgPSAoKTogU2VsZWN0ZWRXaWRnZXRbXSA9PiB7XG4gICAgY29uc3QgcmF3ID0gdGhpcy5wcm9wcy5jb25maWc/LnNlbGVjdGVkV2lkZ2V0cztcbiAgICBpZiAoIXJhdykgcmV0dXJuIFtdO1xuICAgIGlmICh0eXBlb2YgKHJhdyBhcyBhbnkpLnRvSlMgPT09IFwiZnVuY3Rpb25cIikgcmV0dXJuIChyYXcgYXMgYW55KS50b0pTKCk7XG4gICAgaWYgKEFycmF5LmlzQXJyYXkocmF3KSlcbiAgICAgIHJldHVybiByYXcubWFwKChzdzogYW55KSA9PlxuICAgICAgICB0eXBlb2Ygc3c/LnRvSlMgPT09IFwiZnVuY3Rpb25cIiA/IHN3LnRvSlMoKSA6IHsgLi4uc3cgfSxcbiAgICAgICk7XG4gICAgcmV0dXJuIFtdO1xuICB9O1xuXG4gIC8qKlxuICAgKiBWw6lyaWZpZSBzaSB1biB3aWRnZXQgZXN0IHPDqWxlY3Rpb25uw6lcbiAgICovXG4gIGlzV2lkZ2V0U2VsZWN0ZWQgPSAod2lkZ2V0SWQ6IHN0cmluZyk6IGJvb2xlYW4gPT4ge1xuICAgIHJldHVybiB0aGlzLmdldFNlbGVjdGVkV2lkZ2V0c0pTKCkuc29tZShcbiAgICAgIChzdykgPT4gc3cud2lkZ2V0SWQgPT09IHdpZGdldElkICYmIHN3LmVuYWJsZWQsXG4gICAgKTtcbiAgfTtcblxuICAvKipcbiAgICogVG9nZ2xlIGxhIHPDqWxlY3Rpb24gZCd1biB3aWRnZXRcbiAgICovXG4gIHRvZ2dsZVdpZGdldFNlbGVjdGlvbiA9IChcbiAgICB3aWRnZXRJZDogc3RyaW5nLFxuICAgIHdpZGdldExhYmVsOiBzdHJpbmcsXG4gICAgd2lkZ2V0VHlwZTogXCJtYXBcIiB8IFwiY2hhcnRcIiB8IFwidGFibGVcIiB8IFwiaW5kaWNhdG9yXCIgfCBcIm90aGVyXCIsXG4gICk6IHZvaWQgPT4ge1xuICAgIC8vIHRvSlMoKSBwb3VyIG9idGVuaXIgZGVzIG9iamV0cyBKUyBuYXRpZnMg4oCUIGxlIHNwcmVhZCBkJ3VuIEltbXV0YWJsZSBNYXBcbiAgICAvLyBzYW5zIGNvbnZlcnNpb24gZG9ubmUgdW4gb2JqZXQgdmlkZSwgY2UgcXVpIGNvcnJvbXB0IHdpZGdldElkIGV0IGludmVydGUgbGEgc8OpbGVjdGlvblxuICAgIGNvbnN0IGN1cnJlbnRTZWxlY3RlZDogU2VsZWN0ZWRXaWRnZXRbXSA9IHRoaXMuZ2V0U2VsZWN0ZWRXaWRnZXRzSlMoKTtcbiAgICBjb25zdCBleGlzdGluZ0luZGV4ID0gY3VycmVudFNlbGVjdGVkLmZpbmRJbmRleChcbiAgICAgIChzdykgPT4gc3cud2lkZ2V0SWQgPT09IHdpZGdldElkLFxuICAgICk7XG5cbiAgICBsZXQgbmV3U2VsZWN0ZWQ6IFNlbGVjdGVkV2lkZ2V0W107XG4gICAgaWYgKGV4aXN0aW5nSW5kZXggPj0gMCkge1xuICAgICAgLy8gVG9nZ2xlIGVuYWJsZWQgc3RhdGVcbiAgICAgIG5ld1NlbGVjdGVkID0gWy4uLmN1cnJlbnRTZWxlY3RlZF07XG4gICAgICBuZXdTZWxlY3RlZFtleGlzdGluZ0luZGV4XSA9IHtcbiAgICAgICAgLi4ubmV3U2VsZWN0ZWRbZXhpc3RpbmdJbmRleF0sXG4gICAgICAgIGVuYWJsZWQ6ICFuZXdTZWxlY3RlZFtleGlzdGluZ0luZGV4XS5lbmFibGVkLFxuICAgICAgfTtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gQWRkIG5ldyB3aWRnZXRcbiAgICAgIG5ld1NlbGVjdGVkID0gW1xuICAgICAgICAuLi5jdXJyZW50U2VsZWN0ZWQsXG4gICAgICAgIHtcbiAgICAgICAgICB3aWRnZXRJZCxcbiAgICAgICAgICB3aWRnZXRMYWJlbCxcbiAgICAgICAgICB3aWRnZXRUeXBlLFxuICAgICAgICAgIGVuYWJsZWQ6IHRydWUsXG4gICAgICAgIH0sXG4gICAgICBdO1xuICAgIH1cblxuICAgIHRoaXMudXBkYXRlQ29uZmlnKFwic2VsZWN0ZWRXaWRnZXRzXCIsIEltbXV0YWJsZShuZXdTZWxlY3RlZCkpO1xuICB9O1xuXG4gIC8qKlxuICAgKiBTw6lsZWN0aW9ubmVyIHRvdXMgbGVzIHdpZGdldHNcbiAgICovXG4gIHNlbGVjdEFsbFdpZGdldHMgPSAoKTogdm9pZCA9PiB7XG4gICAgY29uc3QgYXZhaWxhYmxlV2lkZ2V0cyA9IHRoaXMuZ2V0QXZhaWxhYmxlV2lkZ2V0cygpO1xuICAgIGNvbnN0IG5ld1NlbGVjdGVkOiBTZWxlY3RlZFdpZGdldFtdID0gYXZhaWxhYmxlV2lkZ2V0cy5tYXAoKHcpID0+ICh7XG4gICAgICB3aWRnZXRJZDogdy5pZCxcbiAgICAgIHdpZGdldExhYmVsOiB3LmxhYmVsLFxuICAgICAgd2lkZ2V0VHlwZTogdy50eXBlLFxuICAgICAgZW5hYmxlZDogdHJ1ZSxcbiAgICB9KSk7XG4gICAgdGhpcy51cGRhdGVDb25maWcoXCJzZWxlY3RlZFdpZGdldHNcIiwgSW1tdXRhYmxlKG5ld1NlbGVjdGVkKSk7XG4gIH07XG5cbiAgLyoqXG4gICAqIETDqXPDqWxlY3Rpb25uZXIgdG91cyBsZXMgd2lkZ2V0c1xuICAgKi9cbiAgZGVzZWxlY3RBbGxXaWRnZXRzID0gKCk6IHZvaWQgPT4ge1xuICAgIHRoaXMudXBkYXRlQ29uZmlnKFwic2VsZWN0ZWRXaWRnZXRzXCIsIEltbXV0YWJsZShbXSkpO1xuICB9O1xuXG4gIC8qKlxuICAgKiBTw6lsZWN0aW9ubmVyIHBhciB0eXBlXG4gICAqL1xuICBzZWxlY3RCeVR5cGUgPSAoXG4gICAgdHlwZTogXCJtYXBcIiB8IFwiY2hhcnRcIiB8IFwidGFibGVcIiB8IFwiaW5kaWNhdG9yXCIgfCBcIm90aGVyXCIsXG4gICk6IHZvaWQgPT4ge1xuICAgIGNvbnN0IGF2YWlsYWJsZVdpZGdldHMgPSB0aGlzLmdldEF2YWlsYWJsZVdpZGdldHMoKTtcbiAgICBjb25zdCBjdXJyZW50U2VsZWN0ZWQ6IFNlbGVjdGVkV2lkZ2V0W10gPVxuICAgICAgdGhpcy5wcm9wcy5jb25maWc/LnNlbGVjdGVkV2lkZ2V0cz8uYXNNdXRhYmxlPy4oKSA/PyBbXTtcblxuICAgIGNvbnN0IHdpZGdldHNPZlR5cGUgPSBhdmFpbGFibGVXaWRnZXRzLmZpbHRlcigodykgPT4gdy50eXBlID09PSB0eXBlKTtcbiAgICBjb25zdCBuZXdTZWxlY3RlZCA9IFsuLi5jdXJyZW50U2VsZWN0ZWRdO1xuXG4gICAgd2lkZ2V0c09mVHlwZS5mb3JFYWNoKCh3KSA9PiB7XG4gICAgICBjb25zdCBleGlzdGluZ0luZGV4ID0gbmV3U2VsZWN0ZWQuZmluZEluZGV4KChzdykgPT4gc3cud2lkZ2V0SWQgPT09IHcuaWQpO1xuICAgICAgaWYgKGV4aXN0aW5nSW5kZXggPj0gMCkge1xuICAgICAgICBuZXdTZWxlY3RlZFtleGlzdGluZ0luZGV4XSA9IHtcbiAgICAgICAgICAuLi5uZXdTZWxlY3RlZFtleGlzdGluZ0luZGV4XSxcbiAgICAgICAgICBlbmFibGVkOiB0cnVlLFxuICAgICAgICB9O1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgbmV3U2VsZWN0ZWQucHVzaCh7XG4gICAgICAgICAgd2lkZ2V0SWQ6IHcuaWQsXG4gICAgICAgICAgd2lkZ2V0TGFiZWw6IHcubGFiZWwsXG4gICAgICAgICAgd2lkZ2V0VHlwZTogdy50eXBlLFxuICAgICAgICAgIGVuYWJsZWQ6IHRydWUsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy51cGRhdGVDb25maWcoXCJzZWxlY3RlZFdpZGdldHNcIiwgSW1tdXRhYmxlKG5ld1NlbGVjdGVkKSk7XG4gIH07XG5cbiAgLyoqXG4gICAqIE1ldHRyZSDDoCBqb3VyIGxhIGNvbmZpZ3VyYXRpb24gZCd1bmUgdGFibGUgKGxheWVyVXJsLCB3aGVyZUNsYXVzZSwgb3V0RmllbGRzKVxuICAgKi9cbiAgdXBkYXRlVGFibGVXaWRnZXRDb25maWcgPSAoXG4gICAgd2lkZ2V0SWQ6IHN0cmluZyxcbiAgICBmaWVsZDogXCJsYXllclVybFwiIHwgXCJ3aGVyZUNsYXVzZVwiIHwgXCJvdXRGaWVsZHNcIiB8IFwiY3VzdG9tVGl0bGVcIixcbiAgICB2YWx1ZTogc3RyaW5nLFxuICApOiB2b2lkID0+IHtcbiAgICBjb25zdCBjdXJyZW50U2VsZWN0ZWQ6IFNlbGVjdGVkV2lkZ2V0W10gPSB0aGlzLmdldFNlbGVjdGVkV2lkZ2V0c0pTKCk7XG4gICAgY29uc3QgZXhpc3RpbmdJbmRleCA9IGN1cnJlbnRTZWxlY3RlZC5maW5kSW5kZXgoXG4gICAgICAoc3cpID0+IHN3LndpZGdldElkID09PSB3aWRnZXRJZCxcbiAgICApO1xuXG4gICAgaWYgKGV4aXN0aW5nSW5kZXggPj0gMCkge1xuICAgICAgY29uc3QgbmV3U2VsZWN0ZWQgPSBbLi4uY3VycmVudFNlbGVjdGVkXTtcbiAgICAgIG5ld1NlbGVjdGVkW2V4aXN0aW5nSW5kZXhdID0ge1xuICAgICAgICAuLi5uZXdTZWxlY3RlZFtleGlzdGluZ0luZGV4XSxcbiAgICAgICAgW2ZpZWxkXTogdmFsdWUsXG4gICAgICB9O1xuICAgICAgdGhpcy51cGRhdGVDb25maWcoXCJzZWxlY3RlZFdpZGdldHNcIiwgSW1tdXRhYmxlKG5ld1NlbGVjdGVkKSk7XG4gICAgfVxuICB9O1xuXG4gIC8qKlxuICAgKiBPYnRlbmlyIGxhIGNvbmZpZyBkJ3VuIHdpZGdldCBzw6lsZWN0aW9ubsOpXG4gICAqL1xuICBnZXRTZWxlY3RlZFdpZGdldENvbmZpZyA9ICh3aWRnZXRJZDogc3RyaW5nKTogU2VsZWN0ZWRXaWRnZXQgfCB1bmRlZmluZWQgPT4ge1xuICAgIHJldHVybiB0aGlzLmdldFNlbGVjdGVkV2lkZ2V0c0pTKCkuZmluZCgoc3cpID0+IHN3LndpZGdldElkID09PSB3aWRnZXRJZCk7XG4gIH07XG5cbiAgLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gIC8vICBHZXN0aW9uIGRlcyDDqWzDqW1lbnRzIGR1IHJhcHBvcnQgKG5vdXZlbGxlIFVJKVxuICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcblxuICAvKipcbiAgICogR8OpbsOocmUgdW4gaWRlbnRpZmlhbnQgdW5pcXVlIHBvdXIgdW4gbm91dmVsIMOpbMOpbWVudC5cbiAgICovXG4gIGdlbmVyYXRlSWQgPSAoKTogc3RyaW5nID0+XG4gICAgYGVsXyR7RGF0ZS5ub3coKX1fJHtNYXRoLnJhbmRvbSgpLnRvU3RyaW5nKDM2KS5zbGljZSgyLCA4KX1gO1xuXG4gIC8qKlxuICAgKiBMaXQgbGEgbGlzdGUgZGVzIMOpbMOpbWVudHMgZW4gcGxhaW4gSlMgKEltbXV0YWJsZSDihpIgQXJyYXkpLlxuICAgKi9cbiAgZ2V0UmVwb3J0RWxlbWVudHNKUyA9ICgpOiBSZXBvcnRFbGVtZW50W10gPT4ge1xuICAgIGNvbnN0IHJhdzogYW55ID0gKHRoaXMucHJvcHMuY29uZmlnIGFzIGFueSk/LnJlcG9ydEVsZW1lbnRzO1xuICAgIGlmICghcmF3KSByZXR1cm4gW107XG4gICAgaWYgKHR5cGVvZiByYXcudG9KUyA9PT0gXCJmdW5jdGlvblwiKSByZXR1cm4gcmF3LnRvSlMoKTtcbiAgICBpZiAoQXJyYXkuaXNBcnJheShyYXcpKVxuICAgICAgcmV0dXJuIHJhdy5tYXAoKGU6IGFueSkgPT5cbiAgICAgICAgdHlwZW9mIGU/LnRvSlMgPT09IFwiZnVuY3Rpb25cIiA/IGUudG9KUygpIDogeyAuLi5lIH0sXG4gICAgICApO1xuICAgIHJldHVybiBbXTtcbiAgfTtcblxuICAvKipcbiAgICogQWpvdXRlIHVuIMOpbMOpbWVudCB2aWRlIMOgIGxhIGZpbiBkZSBsYSBsaXN0ZS5cbiAgICogU2kgdW4gdHlwZSBlc3QgcGFzc8OpLCBwcsOpLXJlbXBsaXQgbGUgdHlwZSAodXRpbGUgcG91ciBib3V0b25zIFwiQWpvdXRlciBjYXJ0ZVwiKS5cbiAgICovXG4gIGFkZFJlcG9ydEVsZW1lbnQgPSAodHlwZTogUmVwb3J0RWxlbWVudFR5cGUgPSBcIm1hcFwiKTogdm9pZCA9PiB7XG4gICAgY29uc3QgY3VycmVudCA9IHRoaXMuZ2V0UmVwb3J0RWxlbWVudHNKUygpO1xuICAgIGNvbnN0IG5ld0VsZW1lbnQ6IFJlcG9ydEVsZW1lbnQgPSB7XG4gICAgICBpZDogdGhpcy5nZW5lcmF0ZUlkKCksXG4gICAgICB0aXRsZTogXCJcIixcbiAgICAgIHR5cGUsXG4gICAgICB3aWRnZXRJZDogXCJcIixcbiAgICAgIHdpZGdldExhYmVsOiBcIlwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiXCIsXG4gICAgfTtcbiAgICB0aGlzLnVwZGF0ZUNvbmZpZyhcInJlcG9ydEVsZW1lbnRzXCIsIEltbXV0YWJsZShbLi4uY3VycmVudCwgbmV3RWxlbWVudF0pKTtcbiAgfTtcblxuICAvKipcbiAgICogU3VwcHJpbWUgdW4gw6lsw6ltZW50IHBhciBzb24gaWQuXG4gICAqL1xuICByZW1vdmVSZXBvcnRFbGVtZW50ID0gKGlkOiBzdHJpbmcpOiB2b2lkID0+IHtcbiAgICBjb25zdCBjdXJyZW50ID0gdGhpcy5nZXRSZXBvcnRFbGVtZW50c0pTKCk7XG4gICAgY29uc3QgbmV4dCA9IGN1cnJlbnQuZmlsdGVyKChlKSA9PiBlLmlkICE9PSBpZCk7XG4gICAgdGhpcy51cGRhdGVDb25maWcoXCJyZXBvcnRFbGVtZW50c1wiLCBJbW11dGFibGUobmV4dCkpO1xuICB9O1xuXG4gIC8qKlxuICAgKiBNZXQgw6Agam91ciB1biBjaGFtcCBkJ3VuIMOpbMOpbWVudC5cbiAgICogU2kgb24gY2hhbmdlIGxlIHdpZGdldElkLCBvbiBtZXQgYXVzc2kgd2lkZ2V0TGFiZWwgw6Agam91ciBhdXRvbWF0aXF1ZW1lbnQuXG4gICAqL1xuICB1cGRhdGVSZXBvcnRFbGVtZW50ID0gKFxuICAgIGlkOiBzdHJpbmcsXG4gICAgZmllbGQ6IGtleW9mIFJlcG9ydEVsZW1lbnQsXG4gICAgdmFsdWU6IHN0cmluZyxcbiAgKTogdm9pZCA9PiB7XG4gICAgY29uc3QgY3VycmVudCA9IHRoaXMuZ2V0UmVwb3J0RWxlbWVudHNKUygpO1xuICAgIGNvbnN0IGlkeCA9IGN1cnJlbnQuZmluZEluZGV4KChlKSA9PiBlLmlkID09PSBpZCk7XG4gICAgaWYgKGlkeCA8IDApIHJldHVybjtcblxuICAgIGNvbnN0IG5leHQgPSBbLi4uY3VycmVudF07XG4gICAgY29uc3QgdXBkYXRlZDogUmVwb3J0RWxlbWVudCA9IHsgLi4ubmV4dFtpZHhdLCBbZmllbGRdOiB2YWx1ZSB9O1xuXG4gICAgLy8gU2kgb24gY2hhbmdlIGxlIHdpZGdldElkIOKGkiByZXN5bmMgbGUgd2lkZ2V0TGFiZWwgZGVwdWlzIGxlcyB3aWRnZXRzIGRpc3BvXG4gICAgaWYgKGZpZWxkID09PSBcIndpZGdldElkXCIgJiYgdmFsdWUpIHtcbiAgICAgIGNvbnN0IHdpZGdldCA9IHRoaXMuZ2V0QXZhaWxhYmxlV2lkZ2V0cygpLmZpbmQoKHcpID0+IHcuaWQgPT09IHZhbHVlKTtcbiAgICAgIGlmICh3aWRnZXQpIHtcbiAgICAgICAgdXBkYXRlZC53aWRnZXRMYWJlbCA9IHdpZGdldC5sYWJlbDtcbiAgICAgICAgLy8gU2kgcGFzIGVuY29yZSBkZSB0aXRyZSwgcHLDqS1yZW1wbGlyIGF2ZWMgbGUgbGFiZWwgZHUgd2lkZ2V0XG4gICAgICAgIGlmICghdXBkYXRlZC50aXRsZT8udHJpbSgpKSB7XG4gICAgICAgICAgdXBkYXRlZC50aXRsZSA9IHdpZGdldC5sYWJlbDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIG5leHRbaWR4XSA9IHVwZGF0ZWQ7XG4gICAgdGhpcy51cGRhdGVDb25maWcoXCJyZXBvcnRFbGVtZW50c1wiLCBJbW11dGFibGUobmV4dCkpO1xuICB9O1xuXG4gIC8qKlxuICAgKiBEw6lwbGFjZSB1biDDqWzDqW1lbnQgdmVycyBsZSBoYXV0ICgtMSkgb3UgbGUgYmFzICgrMSkuXG4gICAqL1xuICBtb3ZlUmVwb3J0RWxlbWVudCA9IChpZDogc3RyaW5nLCBkaXJlY3Rpb246IC0xIHwgMSk6IHZvaWQgPT4ge1xuICAgIGNvbnN0IGN1cnJlbnQgPSB0aGlzLmdldFJlcG9ydEVsZW1lbnRzSlMoKTtcbiAgICBjb25zdCBpZHggPSBjdXJyZW50LmZpbmRJbmRleCgoZSkgPT4gZS5pZCA9PT0gaWQpO1xuICAgIGlmIChpZHggPCAwKSByZXR1cm47XG4gICAgY29uc3QgdGFyZ2V0ID0gaWR4ICsgZGlyZWN0aW9uO1xuICAgIGlmICh0YXJnZXQgPCAwIHx8IHRhcmdldCA+PSBjdXJyZW50Lmxlbmd0aCkgcmV0dXJuO1xuICAgIGNvbnN0IG5leHQgPSBbLi4uY3VycmVudF07XG4gICAgW25leHRbaWR4XSwgbmV4dFt0YXJnZXRdXSA9IFtuZXh0W3RhcmdldF0sIG5leHRbaWR4XV07XG4gICAgdGhpcy51cGRhdGVDb25maWcoXCJyZXBvcnRFbGVtZW50c1wiLCBJbW11dGFibGUobmV4dCkpO1xuICB9O1xuXG4gIHJlbmRlcigpOiBSZWFjdC5SZWFjdE5vZGUge1xuICAgIGNvbnN0IHsgY29uZmlnIH0gPSB0aGlzLnByb3BzO1xuICAgIGNvbnN0IHsgYWR2YW5jZWRPcGVuLCB3aWRnZXRTZWxlY3Rvck9wZW4sIHJlZnJlc2hLZXkgfSA9IHRoaXMuc3RhdGU7XG5cbiAgICAvLyBEZWJ1ZzogYWZmaWNoZXIgbGVzIHByb3BzIGRpc3BvbmlibGVzXG4gICAgY29uc29sZS5sb2coXCJbRXhwb3J0IFBERl0gUmVuZGVyIHNldHRpbmcgLSByZWZyZXNoS2V5OlwiLCByZWZyZXNoS2V5KTtcbiAgICBjb25zb2xlLmxvZyhcIltFeHBvcnQgUERGXSBhcHBDb25maWcgZGlzcG9uaWJsZTpcIiwgISF0aGlzLnByb3BzLmFwcENvbmZpZyk7XG4gICAgY29uc29sZS5sb2coXG4gICAgICBcIltFeHBvcnQgUERGXSBhcHBDb25maWcud2lkZ2V0czpcIixcbiAgICAgIHRoaXMucHJvcHMuYXBwQ29uZmlnPy53aWRnZXRzID8gXCJwcsOpc2VudFwiIDogXCJhYnNlbnRcIixcbiAgICApO1xuXG4gICAgLy8gVG91cyBsZXMgdHlwZXMgRXhCIHNvbnQgZXhwb3J0YWJsZXMgOiBjYXJ0ZXMsIGdyYXBoaXF1ZXMgKHLDqWfDqW7DqXLDqXNcbiAgICAvLyBwYXIgZGF0YSBjb25zb21tw6llKSwgdGFibGVhdXgsIGluZGljYXRldXJzLCBldCBhdXRyZXMgd2lkZ2V0cy5cbiAgICBjb25zdCBhdmFpbGFibGVXaWRnZXRzID0gdGhpcy5nZXRBdmFpbGFibGVXaWRnZXRzKCk7XG4gICAgY29uc3Qgc2VsZWN0aW9uTW9kZSA9IGNvbmZpZz8ud2lkZ2V0U2VsZWN0aW9uTW9kZSA/PyBcImFsbFwiO1xuXG4gICAgY29uc29sZS5sb2coXG4gICAgICBcIltFeHBvcnQgUERGXSBXaWRnZXRzIGRpc3BvbmlibGVzOlwiLFxuICAgICAgYXZhaWxhYmxlV2lkZ2V0cy5sZW5ndGgsXG4gICAgICBhdmFpbGFibGVXaWRnZXRzLFxuICAgICk7XG5cbiAgICByZXR1cm4gKFxuICAgICAgPGRpdiBjbGFzc05hbWU9XCJqaW11LXdpZGdldC1zZXR0aW5nXCIgY3NzPXtzZXR0aW5nU3R5bGVzfT5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJlcHctc2V0dGluZ1wiPlxuXG4gICAgICAgICAgey8qIOKVkOKVkOKVkCBTZWN0aW9uIENvbm5leGlvbiBzZXJ2ZXVyIOKVkOKVkOKVkCAqL31cbiAgICAgICAgICA8U2V0dGluZ1NlY3Rpb24gdGl0bGU9XCLwn5SXIENvbm5leGlvbiBzZXJ2ZXVyXCI+XG4gICAgICAgICAgICA8U2V0dGluZ1JvdyBmbG93PVwid3JhcFwiIGxhYmVsPVwiVVJMIGR1IEdQIFNlcnZpY2VcIj5cbiAgICAgICAgICAgICAgPFRleHRJbnB1dFxuICAgICAgICAgICAgICAgIHZhbHVlPXsoY29uZmlnIGFzIGFueSk/LmdwU2VydmljZVVybCA/PyBcIlwifVxuICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4ge1xuICAgICAgICAgICAgICAgICAgdGhpcy51cGRhdGVDb25maWcoXCJncFNlcnZpY2VVcmxcIiwgZS50YXJnZXQudmFsdWUpO1xuICAgICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAgICAgcGxhY2Vob2xkZXI9XCJodHRwczovLzxzZXJ2ZXVyPi9hcmNnaXMvcmVzdC9zZXJ2aWNlcy88U2VydmljZT4vR1BTZXJ2ZXIvPFRhc2s+XCJcbiAgICAgICAgICAgICAgICBzdHlsZT17eyB3aWR0aDogXCIxMDAlXCIgfX1cbiAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgIDwvU2V0dGluZ1Jvdz5cbiAgICAgICAgICAgIDxwIGNsYXNzTmFtZT1cImVwdy1zZXR0aW5nLWhlbHBcIj5cbiAgICAgICAgICAgICAgVVJMIGNvbXBsw6h0ZSBkdSBHZW9wcm9jZXNzaW5nIFNlcnZpY2UgcHVibGnDqSBzdXIgQXJjR0lTIFNlcnZlclxuICAgICAgICAgICAgICAodG9vbGJveCA8Y29kZT5SYXBwb3J0RXhCV29yZC5weXQ8L2NvZGU+IG91IDxjb2RlPlJhcHBvcnRIeWJyaWRlLnB5dDwvY29kZT4pLlxuICAgICAgICAgICAgICBFeGVtcGxlIDpcbiAgICAgICAgICAgICAgPGJyIC8+XG4gICAgICAgICAgICAgIDxjb2RlIHN0eWxlPXt7IHdvcmRCcmVhazogXCJicmVhay1hbGxcIiwgZm9udFNpemU6IFwiMTBweFwiIH19PlxuICAgICAgICAgICAgICAgIGh0dHBzOi8vc2ktbXItcmVjZXR0ZS5hbWVlLm1hL3NlcnZlci9yZXN0L3NlcnZpY2VzL0dlbmVyZXJSYXBwb3J0RXhCL0dQU2VydmVyL0fDqW7DqXJlciBSYXBwb3J0IEV4QiBXb3JkXG4gICAgICAgICAgICAgIDwvY29kZT5cbiAgICAgICAgICAgIDwvcD5cbiAgICAgICAgICA8L1NldHRpbmdTZWN0aW9uPlxuXG4gICAgICAgICAgey8qIOKVkOKVkOKVkCBTZWN0aW9uIFJhcHBvcnQg4pWQ4pWQ4pWQICovfVxuICAgICAgICAgIDxTZXR0aW5nU2VjdGlvbiB0aXRsZT1cIvCfk4QgUmFwcG9ydFwiPlxuICAgICAgICAgICAgPFNldHRpbmdSb3cgZmxvdz1cIndyYXBcIiBsYWJlbD1cIlRpdHJlIHBhciBkw6lmYXV0XCI+XG4gICAgICAgICAgICAgIDxUZXh0SW5wdXRcbiAgICAgICAgICAgICAgICB2YWx1ZT17Y29uZmlnPy5kZWZhdWx0VGl0bGUgPz8gXCJSYXBwb3J0IGRlcyBJbmRpY2F0ZXVyc1wifVxuICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4ge1xuICAgICAgICAgICAgICAgICAgdGhpcy51cGRhdGVDb25maWcoXCJkZWZhdWx0VGl0bGVcIiwgZS50YXJnZXQudmFsdWUpO1xuICAgICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAgICAgc3R5bGU9e3sgd2lkdGg6IFwiMTAwJVwiIH19XG4gICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICA8L1NldHRpbmdSb3c+XG5cbiAgICAgICAgICAgIDxTZXR0aW5nUm93IGZsb3c9XCJ3cmFwXCIgbGFiZWw9XCJPcmdhbmlzbWVcIj5cbiAgICAgICAgICAgICAgPFRleHRJbnB1dFxuICAgICAgICAgICAgICAgIHZhbHVlPXtjb25maWc/Lm9yZ2FuaXNtZSA/PyBcIlwifVxuICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4ge1xuICAgICAgICAgICAgICAgICAgdGhpcy51cGRhdGVDb25maWcoXCJvcmdhbmlzbWVcIiwgZS50YXJnZXQudmFsdWUpO1xuICAgICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAgICAgcGxhY2Vob2xkZXI9XCJOb20gZGUgbCdvcmdhbmlzbWVcIlxuICAgICAgICAgICAgICAgIHN0eWxlPXt7IHdpZHRoOiBcIjEwMCVcIiB9fVxuICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgPC9TZXR0aW5nUm93PlxuXG4gICAgICAgICAgICA8U2V0dGluZ1JvdyBmbG93PVwid3JhcFwiIGxhYmVsPVwiUXVhbGl0w6kgcGFyIGTDqWZhdXRcIj5cbiAgICAgICAgICAgICAgPFNlbGVjdFxuICAgICAgICAgICAgICAgIHZhbHVlPXtjb25maWc/LnF1YWxpdHkgPz8gXCJzdGFuZGFyZFwifVxuICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4ge1xuICAgICAgICAgICAgICAgICAgdGhpcy51cGRhdGVDb25maWcoXCJxdWFsaXR5XCIsIGUudGFyZ2V0LnZhbHVlKTtcbiAgICAgICAgICAgICAgICB9fVxuICAgICAgICAgICAgICAgIHN0eWxlPXt7IHdpZHRoOiBcIjEwMCVcIiB9fVxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cInNjcmVlblwiPsOJY3JhbiAoNzIgRFBJKTwvb3B0aW9uPlxuICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJzdGFuZGFyZFwiPlN0YW5kYXJkICgxNTAgRFBJKTwvb3B0aW9uPlxuICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJoaWdoXCI+SGF1dGUgcXVhbGl0w6kgKDMwMCBEUEkpPC9vcHRpb24+XG4gICAgICAgICAgICAgIDwvU2VsZWN0PlxuICAgICAgICAgICAgPC9TZXR0aW5nUm93PlxuXG4gICAgICAgICAgICA8U2V0dGluZ1JvdyBsYWJlbD1cIkluY2x1cmUgbGVzIHN0YXRpc3RpcXVlc1wiPlxuICAgICAgICAgICAgICA8U3dpdGNoXG4gICAgICAgICAgICAgICAgY2hlY2tlZD17Y29uZmlnPy5pbmNsdWRlU3RhdHMgPz8gdHJ1ZX1cbiAgICAgICAgICAgICAgICBvbkNoYW5nZT17KF8sIGNoZWNrZWQpID0+IHtcbiAgICAgICAgICAgICAgICAgIHRoaXMudXBkYXRlQ29uZmlnKFwiaW5jbHVkZVN0YXRzXCIsIGNoZWNrZWQpO1xuICAgICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICA8L1NldHRpbmdSb3c+XG5cbiAgICAgICAgICAgIDxTZXR0aW5nUm93IGxhYmVsPVwiSW5jbHVyZSBsZXMgZ3JhcGhpcXVlcyBzZXJ2ZXVyXCI+XG4gICAgICAgICAgICAgIDxTd2l0Y2hcbiAgICAgICAgICAgICAgICBjaGVja2VkPXtjb25maWc/LmluY2x1ZGVDaGFydHMgPz8gdHJ1ZX1cbiAgICAgICAgICAgICAgICBvbkNoYW5nZT17KF8sIGNoZWNrZWQpID0+IHtcbiAgICAgICAgICAgICAgICAgIHRoaXMudXBkYXRlQ29uZmlnKFwiaW5jbHVkZUNoYXJ0c1wiLCBjaGVja2VkKTtcbiAgICAgICAgICAgICAgICB9fVxuICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgPC9TZXR0aW5nUm93PlxuXG4gICAgICAgICAgICA8U2V0dGluZ1JvdyBsYWJlbD1cIkF1c3NpIGfDqW7DqXJlciBsZSBQREYgKFdvcmQgKyBQREYpXCI+XG4gICAgICAgICAgICAgIDxTd2l0Y2hcbiAgICAgICAgICAgICAgICBjaGVja2VkPXtjb25maWc/LmdlbmVyYXRlUGRmID8/IGZhbHNlfVxuICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsoXywgY2hlY2tlZCkgPT4ge1xuICAgICAgICAgICAgICAgICAgdGhpcy51cGRhdGVDb25maWcoXCJnZW5lcmF0ZVBkZlwiLCBjaGVja2VkKTtcbiAgICAgICAgICAgICAgICB9fVxuICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgPC9TZXR0aW5nUm93PlxuICAgICAgICAgICAgPHAgY2xhc3NOYW1lPVwiZXB3LXNldHRpbmctaGVscFwiPlxuICAgICAgICAgICAgICBOw6ljZXNzaXRlIE1pY3Jvc29mdCBXb3JkIGV0IGRvY3gycGRmIGluc3RhbGzDqXMgY8O0dMOpIHNlcnZldXIgQXJjR0lTLlxuICAgICAgICAgICAgICBTaSBkw6ljb2Now6ksIHNldWwgbGUgRE9DWCBlc3QgcHJvZHVpdC5cbiAgICAgICAgICAgIDwvcD5cbiAgICAgICAgICA8L1NldHRpbmdTZWN0aW9uPlxuXG4gICAgICAgICAgey8qIOKVkOKVkOKVkCBTZWN0aW9uIEF2YW5jw6llIChjb2xsYXBzaWJsZSkg4pWQ4pWQ4pWQICovfVxuICAgICAgICAgIDxTZXR0aW5nU2VjdGlvbiB0aXRsZT1cIuKame+4jyBPcHRpb25zIGF2YW5jw6llc1wiPlxuICAgICAgICAgICAgPGRpdlxuICAgICAgICAgICAgICBjbGFzc05hbWU9XCJlcHctY29sbGFwc2libGUtaGVhZGVyXCJcbiAgICAgICAgICAgICAgb25DbGljaz17KCkgPT4ge1xuICAgICAgICAgICAgICAgIHRoaXMuc2V0U3RhdGUoeyBhZHZhbmNlZE9wZW46ICFhZHZhbmNlZE9wZW4gfSk7XG4gICAgICAgICAgICAgIH19XG4gICAgICAgICAgICA+XG4gICAgICAgICAgICAgIDxzcGFuPlBhcmFtw6h0cmVzIGRlIGNhcHR1cmUgZXQgcG9sbGluZzwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4+e2FkdmFuY2VkT3BlbiA/IFwi4pa8XCIgOiBcIuKWtlwifTwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICA8Q29sbGFwc2UgaXNPcGVuPXthZHZhbmNlZE9wZW59PlxuICAgICAgICAgICAgICA8U2V0dGluZ1JvdyBmbG93PVwid3JhcFwiIGxhYmVsPVwiw4ljaGVsbGUgZGUgY2FwdHVyZVwiPlxuICAgICAgICAgICAgICAgIDxOdW1lcmljSW5wdXRcbiAgICAgICAgICAgICAgICAgIHZhbHVlPXtjb25maWc/LmNhcHR1cmVTY2FsZSA/PyAyfVxuICAgICAgICAgICAgICAgICAgbWluPXsxfVxuICAgICAgICAgICAgICAgICAgbWF4PXs0fVxuICAgICAgICAgICAgICAgICAgc3RlcD17MX1cbiAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsodmFsdWUpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy51cGRhdGVDb25maWcoXCJjYXB0dXJlU2NhbGVcIiwgdmFsdWUpO1xuICAgICAgICAgICAgICAgICAgfX1cbiAgICAgICAgICAgICAgICAgIHN0eWxlPXt7IHdpZHRoOiA4MCB9fVxuICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgIDwvU2V0dGluZ1Jvdz5cbiAgICAgICAgICAgICAgPHAgY2xhc3NOYW1lPVwiZXB3LXNldHRpbmctaGVscFwiPlxuICAgICAgICAgICAgICAgIDEgPSByw6lzb2x1dGlvbiBub3JtYWxlLCAyID0gZG91YmxlIChyZWNvbW1hbmTDqSksIDMgPSB0cmlwbGVcbiAgICAgICAgICAgICAgPC9wPlxuXG4gICAgICAgICAgICAgIDxTZXR0aW5nUm93IGZsb3c9XCJ3cmFwXCIgbGFiZWw9XCJMYXJnZXVyIG1heCBkZXMgaW1hZ2VzIChweClcIj5cbiAgICAgICAgICAgICAgICA8TnVtZXJpY0lucHV0XG4gICAgICAgICAgICAgICAgICB2YWx1ZT17Y29uZmlnPy5tYXhJbWFnZVdpZHRoID8/IDI0MDB9XG4gICAgICAgICAgICAgICAgICBtaW49ezgwMH1cbiAgICAgICAgICAgICAgICAgIG1heD17NjAwMH1cbiAgICAgICAgICAgICAgICAgIHN0ZXA9ezIwMH1cbiAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsodmFsdWUpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy51cGRhdGVDb25maWcoXCJtYXhJbWFnZVdpZHRoXCIsIHZhbHVlKTtcbiAgICAgICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAgICAgICBzdHlsZT17eyB3aWR0aDogMTAwIH19XG4gICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgPC9TZXR0aW5nUm93PlxuXG4gICAgICAgICAgICAgIDxTZXR0aW5nUm93IGZsb3c9XCJ3cmFwXCIgbGFiZWw9XCJEw6lsYWkgYXZhbnQgY2FwdHVyZSAobXMpXCI+XG4gICAgICAgICAgICAgICAgPE51bWVyaWNJbnB1dFxuICAgICAgICAgICAgICAgICAgdmFsdWU9e2NvbmZpZz8uY2FwdHVyZURlbGF5TXMgPz8gNTAwfVxuICAgICAgICAgICAgICAgICAgbWluPXsxMDB9XG4gICAgICAgICAgICAgICAgICBtYXg9ezMwMDB9XG4gICAgICAgICAgICAgICAgICBzdGVwPXsxMDB9XG4gICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KHZhbHVlKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMudXBkYXRlQ29uZmlnKFwiY2FwdHVyZURlbGF5TXNcIiwgdmFsdWUpO1xuICAgICAgICAgICAgICAgICAgfX1cbiAgICAgICAgICAgICAgICAgIHN0eWxlPXt7IHdpZHRoOiAxMDAgfX1cbiAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICA8L1NldHRpbmdSb3c+XG5cbiAgICAgICAgICAgICAgPFNldHRpbmdSb3cgZmxvdz1cIndyYXBcIiBsYWJlbD1cIkludGVydmFsbGUgcG9sbGluZyAobXMpXCI+XG4gICAgICAgICAgICAgICAgPE51bWVyaWNJbnB1dFxuICAgICAgICAgICAgICAgICAgdmFsdWU9e2NvbmZpZz8ucG9sbGluZ0ludGVydmFsTXMgPz8gMjAwMH1cbiAgICAgICAgICAgICAgICAgIG1pbj17NTAwfVxuICAgICAgICAgICAgICAgICAgbWF4PXsxMDAwMH1cbiAgICAgICAgICAgICAgICAgIHN0ZXA9ezUwMH1cbiAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsodmFsdWUpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy51cGRhdGVDb25maWcoXCJwb2xsaW5nSW50ZXJ2YWxNc1wiLCB2YWx1ZSk7XG4gICAgICAgICAgICAgICAgICB9fVxuICAgICAgICAgICAgICAgICAgc3R5bGU9e3sgd2lkdGg6IDEwMCB9fVxuICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgIDwvU2V0dGluZ1Jvdz5cblxuICAgICAgICAgICAgICA8U2V0dGluZ1JvdyBmbG93PVwid3JhcFwiIGxhYmVsPVwiVGltZW91dCBkdSBqb2IgKG1zKVwiPlxuICAgICAgICAgICAgICAgIDxOdW1lcmljSW5wdXRcbiAgICAgICAgICAgICAgICAgIHZhbHVlPXtjb25maWc/LmpvYlRpbWVvdXRNcyA/PyAzMDAwMDB9XG4gICAgICAgICAgICAgICAgICBtaW49ezMwMDAwfVxuICAgICAgICAgICAgICAgICAgbWF4PXs2MDAwMDB9XG4gICAgICAgICAgICAgICAgICBzdGVwPXszMDAwMH1cbiAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsodmFsdWUpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy51cGRhdGVDb25maWcoXCJqb2JUaW1lb3V0TXNcIiwgdmFsdWUpO1xuICAgICAgICAgICAgICAgICAgfX1cbiAgICAgICAgICAgICAgICAgIHN0eWxlPXt7IHdpZHRoOiAxMjAgfX1cbiAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICA8L1NldHRpbmdSb3c+XG4gICAgICAgICAgICAgIDxwIGNsYXNzTmFtZT1cImVwdy1zZXR0aW5nLWhlbHBcIj5cbiAgICAgICAgICAgICAgICBEdXLDqWUgbWF4aW1hbGUgZCdhdHRlbnRlIHBvdXIgbGEgZ8OpbsOpcmF0aW9uIGR1IFBERiAoMzAwMDAwIG1zID1cbiAgICAgICAgICAgICAgICA1IG1pbilcbiAgICAgICAgICAgICAgPC9wPlxuICAgICAgICAgICAgPC9Db2xsYXBzZT5cbiAgICAgICAgICA8L1NldHRpbmdTZWN0aW9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgICk7XG4gIH1cbn1cblxuIGV4cG9ydCBmdW5jdGlvbiBfX3NldF93ZWJwYWNrX3B1YmxpY19wYXRoX18odXJsKSB7IF9fd2VicGFja19wdWJsaWNfcGF0aF9fID0gdXJsIH0iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=