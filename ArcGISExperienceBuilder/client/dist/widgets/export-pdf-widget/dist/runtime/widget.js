System.register(["jimu-core","jimu-ui","jimu-arcgis"], function(__WEBPACK_DYNAMIC_EXPORT__, __system_context__) {
	var __WEBPACK_EXTERNAL_MODULE_jimu_core__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_ui__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_arcgis__ = {};
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_core__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_ui__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_arcgis__, "__esModule", { value: true });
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
					__WEBPACK_EXTERNAL_MODULE_jimu_arcgis__[key] = module[key];
				});
			}
		],
		execute: function() {
			__WEBPACK_DYNAMIC_EXPORT__(
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./your-extensions/widgets/export-pdf-widget/src/runtime/utils/capture-engine.ts":
/*!***************************************************************************************!*\
  !*** ./your-extensions/widgets/export-pdf-widget/src/runtime/utils/capture-engine.ts ***!
  \***************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   captureAllWidgets: () => (/* binding */ captureAllWidgets),
/* harmony export */   captureSingleWidget: () => (/* binding */ captureSingleWidget)
/* harmony export */ });
/* harmony import */ var _data_source_helper__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./data-source-helper */ "./your-extensions/widgets/export-pdf-widget/src/runtime/utils/data-source-helper.ts");
/**
 * capture-engine.ts
 * Moteur de capture des widgets ArcGIS Experience Builder.
 *
 * Capture les widgets visibles dans l'application ExB :
 *   - Cartes (MapView.takeScreenshot + html2canvas fallback)
 *   - Graphiques (canvas.toDataURL / SVG→canvas / html2canvas)
 *   - Tableaux (DOM parsing + screenshot + query Feature Layer)
 *   - Indicateurs (extraction valeur + screenshot)
 *   - Autres widgets (html2canvas générique)
 */
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
/* global HTMLCanvasElement, HTMLElement */
// Mettre a true pour activer les logs de debug
const DEBUG = true;

// Cache pour MapViewManager et views trouvées
let cachedMapViewManager = null;
let cachedArcGISViews = new Map();
// Cache pour les DataSources des tables (éviter re-calcul)
let cachedTableDataSources = null;
/**
 * Recherche toutes les views ArcGIS disponibles dans l'application
 */
function findAllArcGISViews() {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b, _c;
        if (cachedArcGISViews.size > 0)
            return cachedArcGISViews;
        console.log("[Capture] Recherche de toutes les views ArcGIS...");
        // Méthode 1: Via MapViewManager (jimu-arcgis)
        try {
            const mapViewManager = yield getMapViewManager();
            if (mapViewManager) {
                const viewIds = ((_a = mapViewManager.getAllJimuMapViewIds) === null || _a === void 0 ? void 0 : _a.call(mapViewManager)) || [];
                console.log("[Capture] JimuMapView IDs:", viewIds);
                for (const viewId of viewIds) {
                    const jimuView = (_b = mapViewManager.getJimuMapViewById) === null || _b === void 0 ? void 0 : _b.call(mapViewManager, viewId);
                    if (jimuView === null || jimuView === void 0 ? void 0 : jimuView.view) {
                        cachedArcGISViews.set(viewId, jimuView.view);
                        console.log(`[Capture] View ArcGIS trouvée: ${viewId}`);
                    }
                }
            }
        }
        catch (err) {
            console.log("[Capture] Erreur MapViewManager:", err);
        }
        // Méthode 2: Via require global (AMD)
        try {
            const req = window.require;
            if ((_c = req === null || req === void 0 ? void 0 : req.defined) === null || _c === void 0 ? void 0 : _c.call(req, "esri/views/MapView")) {
                console.log("[Capture] Module esri/views/MapView défini");
            }
        }
        catch (_d) {
            // Ignore
        }
        // Méthode 3: Chercher dans le DOM les éléments avec __view
        try {
            document
                .querySelectorAll(".esri-view, .esri-view-root, .esri-ui")
                .forEach((el, idx) => {
                const view = el.__view || el._view || el.view;
                if (view === null || view === void 0 ? void 0 : view.takeScreenshot) {
                    const key = `dom-view-${idx}`;
                    if (!cachedArcGISViews.has(key)) {
                        cachedArcGISViews.set(key, view);
                        console.log(`[Capture] View trouvée dans DOM: ${key}`);
                    }
                }
            });
        }
        catch (_e) {
            // Ignore
        }
        // Méthode 4: Via window.__ARCGIS_VIEW__ (parfois exposé par ExB)
        try {
            const globalView = window.__ARCGIS_VIEW__ || window.arcgisView;
            if (globalView === null || globalView === void 0 ? void 0 : globalView.takeScreenshot) {
                cachedArcGISViews.set("global-view", globalView);
                console.log("[Capture] View globale trouvée");
            }
        }
        catch (_f) {
            // Ignore
        }
        console.log(`[Capture] Total views trouvées: ${cachedArcGISViews.size}`);
        return cachedArcGISViews;
    });
}
/**
 * Tente de charger MapViewManager depuis jimu-arcgis
 */
function getMapViewManager() {
    return __awaiter(this, void 0, void 0, function* () {
        var _a;
        if (cachedMapViewManager)
            return cachedMapViewManager;
        try {
            // Méthode 1: Import dynamique
            const jimuArcgis = yield Promise.resolve(/*! import() */).then(__webpack_require__.bind(__webpack_require__, /*! jimu-arcgis */ "jimu-arcgis"));
            if (jimuArcgis === null || jimuArcgis === void 0 ? void 0 : jimuArcgis.MapViewManager) {
                cachedMapViewManager = jimuArcgis.MapViewManager.getInstance();
                console.log("[Capture] MapViewManager chargé via import");
                return cachedMapViewManager;
            }
        }
        catch (err) {
            console.log("[Capture] Import jimu-arcgis échoué:", err);
        }
        // Méthode 2: Via window global (fallback)
        try {
            if ((_a = window.jimuArcgis) === null || _a === void 0 ? void 0 : _a.MapViewManager) {
                cachedMapViewManager = window.jimuArcgis.MapViewManager.getInstance();
                console.log("[Capture] MapViewManager trouvé via window.jimuArcgis");
                return cachedMapViewManager;
            }
        }
        catch (_b) {
            // Ignore
        }
        // Méthode 3: Via _mapViewManager global (ExB interne)
        try {
            if (window._mapViewManager) {
                cachedMapViewManager = window._mapViewManager;
                console.log("[Capture] MapViewManager trouvé via _mapViewManager");
                return cachedMapViewManager;
            }
        }
        catch (_c) {
            // Ignore
        }
        return null;
    });
}
/**
 * Capture une carte via JimuMapView.takeScreenshot (méthode officielle)
 * Avec fallback sur toutes les views trouvées
 */
function captureMapViaJimuMapView(widgetId, options) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
        try {
            const mapViewManager = yield getMapViewManager();
            if (!mapViewManager) {
                console.log("[Capture] MapViewManager non disponible, tentative findAllArcGISViews...");
            }
            else {
                // Obtenir toutes les JimuMapViews
                const jimuMapViewIds = ((_a = mapViewManager.getAllJimuMapViewIds) === null || _a === void 0 ? void 0 : _a.call(mapViewManager)) || [];
                console.log("[Capture] JimuMapView IDs disponibles:", jimuMapViewIds);
                for (const viewId of jimuMapViewIds) {
                    const jimuMapView = (_b = mapViewManager.getJimuMapViewById) === null || _b === void 0 ? void 0 : _b.call(mapViewManager, viewId);
                    if (!(jimuMapView === null || jimuMapView === void 0 ? void 0 : jimuMapView.view))
                        continue;
                    // Vérifier si cette vue correspond au widget demandé
                    if (viewId.includes(widgetId) || jimuMapView.mapWidgetId === widgetId) {
                        console.log(`[Capture] JimuMapView trouvée pour widget ${widgetId}`);
                        const view = jimuMapView.view;
                        if (view.takeScreenshot) {
                            const screenshot = yield view.takeScreenshot({
                                format: "png",
                                quality: 95,
                                width: options.maxWidth,
                            });
                            let extent = null;
                            if (view.extent) {
                                extent = {
                                    xmin: view.extent.xmin,
                                    ymin: view.extent.ymin,
                                    xmax: view.extent.xmax,
                                    ymax: view.extent.ymax,
                                    spatialReference: {
                                        wkid: (_d = (_c = view.extent.spatialReference) === null || _c === void 0 ? void 0 : _c.wkid) !== null && _d !== void 0 ? _d : 4326,
                                    },
                                };
                            }
                            console.log(`[Capture] ✓ Screenshot JimuMapView: ${((_e = screenshot.dataUrl) === null || _e === void 0 ? void 0 : _e.length) || 0} caractères`);
                            return { dataUrl: screenshot.dataUrl, extent };
                        }
                    }
                }
                // Fallback: essayer avec TOUTES les views disponibles (pas de filtrage par widgetId)
                console.log("[Capture] Aucune view correspondante, essai avec première view disponible...");
                for (const viewId of jimuMapViewIds) {
                    const jimuMapView = (_f = mapViewManager.getJimuMapViewById) === null || _f === void 0 ? void 0 : _f.call(mapViewManager, viewId);
                    if ((_g = jimuMapView === null || jimuMapView === void 0 ? void 0 : jimuMapView.view) === null || _g === void 0 ? void 0 : _g.takeScreenshot) {
                        console.log(`[Capture] Utilisation de ${viewId} comme fallback`);
                        const view = jimuMapView.view;
                        const screenshot = yield view.takeScreenshot({
                            format: "png",
                            quality: 95,
                            width: options.maxWidth,
                        });
                        let extent = null;
                        if (view.extent) {
                            extent = {
                                xmin: view.extent.xmin,
                                ymin: view.extent.ymin,
                                xmax: view.extent.xmax,
                                ymax: view.extent.ymax,
                                spatialReference: {
                                    wkid: (_j = (_h = view.extent.spatialReference) === null || _h === void 0 ? void 0 : _h.wkid) !== null && _j !== void 0 ? _j : 4326,
                                },
                            };
                        }
                        return { dataUrl: screenshot.dataUrl, extent };
                    }
                }
            }
        }
        catch (err) {
            console.log("[Capture] Erreur captureMapViaJimuMapView:", err);
        }
        // Fallback: utiliser findAllArcGISViews pour trouver n'importe quelle view
        try {
            const allViews = yield findAllArcGISViews();
            if (allViews.size > 0) {
                const firstEntry = allViews.entries().next().value;
                if (firstEntry) {
                    const [viewKey, view] = firstEntry;
                    console.log(`[Capture] Fallback: utilisation de ${viewKey}`);
                    if (view === null || view === void 0 ? void 0 : view.takeScreenshot) {
                        const screenshot = yield view.takeScreenshot({
                            format: "png",
                            quality: 95,
                            width: options.maxWidth,
                        });
                        let extent = null;
                        if (view.extent) {
                            extent = {
                                xmin: view.extent.xmin,
                                ymin: view.extent.ymin,
                                xmax: view.extent.xmax,
                                ymax: view.extent.ymax,
                                spatialReference: {
                                    wkid: (_l = (_k = view.extent.spatialReference) === null || _k === void 0 ? void 0 : _k.wkid) !== null && _l !== void 0 ? _l : 4326,
                                },
                            };
                        }
                        return { dataUrl: screenshot.dataUrl, extent };
                    }
                }
            }
        }
        catch (err2) {
            console.log("[Capture] Erreur findAllArcGISViews:", err2);
        }
        return null;
    });
}
// ─── Sélecteurs CSS pour trouver les widgets ExB ───
const SELECTORS = {
    map: [
        ".jimu-widget--map",
        '[data-widgetid*="map"]',
        ".esri-view:not(.esri-view-root)", // Exclure esri-view-root pour éviter doublons
        ".widget-map",
        '[class*="map-widget"]',
        // Note: esri-view-root retiré car c'est un enfant de esri-view
        '[data-widgetid][class*="map"]',
        ".jimu-widget-map",
    ],
    chart: [
        ".jimu-widget--chart",
        '[data-widgetid*="chart"]',
        ".widget-chart",
        ".jimu-widget--chartwidget",
        '[class*="chart-widget"]',
        ".recharts-wrapper",
        ".echarts-wrapper",
        '[data-widgetid][class*="chart"]',
        ".jimu-widget-chart",
    ],
    table: [
        ".jimu-widget--table",
        '[data-widgetid*="table"]',
        ".widget-table",
        ".jimu-widget--featureinfo",
        '[class*="table-widget"]',
        ".ag-root-wrapper",
        ".ag-theme-alpine",
        '[role="grid"]',
        '[data-widgetid][class*="table"]',
        ".jimu-widget-table",
        ".feature-info",
        ".jimu-widget--list",
        '[data-widgetid*="list"]',
    ],
    indicator: [
        ".jimu-widget--indicator",
        '[data-widgetid*="indicator"]',
        ".widget-indicator",
        ".jimu-widget--number",
        '[class*="indicator-widget"]',
        '[data-widgetid][class*="indicator"]',
        '[data-widgetid*="number"]',
        ".jimu-widget-number",
    ],
};
/**
 * Charge html2canvas dynamiquement (CDN fallback)
 */
let html2canvasLib = null;
function loadHtml2Canvas() {
    return __awaiter(this, void 0, void 0, function* () {
        var _a;
        if (html2canvasLib != null)
            return html2canvasLib;
        // Essayer l'import ES module
        try {
            const mod = yield __webpack_require__.e(/*! import() */ "vendors-node_modules_html2canvas_dist_html2canvas_esm_js").then(__webpack_require__.bind(__webpack_require__, /*! html2canvas */ "./node_modules/html2canvas/dist/html2canvas.esm.js"));
            html2canvasLib = (_a = mod.default) !== null && _a !== void 0 ? _a : mod;
            return html2canvasLib;
        }
        catch (_b) {
            // Fallback CDN
            return yield new Promise((resolve, reject) => {
                if (window.html2canvas != null) {
                    html2canvasLib = window.html2canvas;
                    resolve(html2canvasLib);
                    return;
                }
                const script = document.createElement("script");
                script.src =
                    "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
                script.onload = () => {
                    html2canvasLib = window.html2canvas;
                    resolve(html2canvasLib);
                };
                script.onerror = () => {
                    reject(new Error("html2canvas non disponible"));
                };
                document.head.appendChild(script);
            });
        }
    });
}
/**
 * Attente en ms
 */
function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
// Patterns URI pour identifier le type d'un widget ExB depuis son AppConfig
// Dans ExB, les widget IDs sont "widget_1", "widget_2" etc. — ils ne contiennent
// jamais "chart" ou "table". Le type est dans l'URI, ex: "widgets/common/chart/"
const WIDGET_URI_PATTERNS = {
    map: ["arcgis-map", "/map/", "arcgismap"],
    chart: ["chart", "arcgis-charts"],
    table: ["table", "feature-info", "featureinfo", "list"],
    indicator: ["number", "indicator", "counter"],
};
/**
 * Cherche dans l'AppConfig ExB les widget IDs correspondant à un type donné.
 * Retourne les IDs + les éléments DOM trouvés via data-widgetid exact.
 */
function findWidgetElementsByAppConfig(type) {
    var _a, _b, _c, _d, _e, _f, _g;
    try {
        const appStore = window._appStore ||
            window.jimuStore ||
            ((_b = (_a = window).getAppStore) === null || _b === void 0 ? void 0 : _b.call(_a));
        if (!(appStore === null || appStore === void 0 ? void 0 : appStore.getState))
            return [];
        const state = appStore.getState();
        const appConfig = ((_c = state === null || state === void 0 ? void 0 : state.appStateInBuilder) === null || _c === void 0 ? void 0 : _c.appConfig) || (state === null || state === void 0 ? void 0 : state.appConfig);
        if (!(appConfig === null || appConfig === void 0 ? void 0 : appConfig.widgets))
            return [];
        const patterns = WIDGET_URI_PATTERNS[type] || [];
        const matchingIds = [];
        for (const [widgetId, widget] of Object.entries(appConfig.widgets)) {
            const uri = (widget.uri || "").toLowerCase();
            const manifestName = (((_d = widget.manifest) === null || _d === void 0 ? void 0 : _d.name) || "").toLowerCase();
            const combined = uri + " " + manifestName;
            if (patterns.some((p) => combined.includes(p))) {
                matchingIds.push(widgetId);
            }
        }
        console.log(`[findWidget AppConfig] type=${type}, patterns=${patterns.join("|")}, matched IDs:`, matchingIds);
        // Log diagnostic: tous les attributs widget présents dans le DOM
        const allWidgetIdEls = document.querySelectorAll("[data-widgetid]");
        const allIdEls = document.querySelectorAll('[id^="widget_"]');
        console.log(`[findWidget AppConfig] DOM: ${allWidgetIdEls.length} [data-widgetid], ${allIdEls.length} [id^=widget_]`);
        const result = [];
        for (const wid of matchingIds) {
            // Essayer plusieurs attributs utilisés par les différentes versions d'ExB
            const el = (_g = (_f = (_e = document.querySelector(`[data-widgetid="${wid}"]`)) !== null && _e !== void 0 ? _e : document.querySelector(`#${wid}`)) !== null && _f !== void 0 ? _f : document.querySelector(`[widgetid="${wid}"]`)) !== null && _g !== void 0 ? _g : document.querySelector(`[class~="${wid}"]`);
            if (el) {
                const rect = el.getBoundingClientRect();
                if (rect.width > 10 && rect.height > 10) {
                    result.push(el);
                    console.log(`[findWidget AppConfig]   ✓ ${wid} → size ${Math.round(rect.width)}x${Math.round(rect.height)}`);
                }
                else {
                    // Élément trouvé mais hors-écran: essayer quand même avec parent visible
                    let parent = el.parentElement;
                    while (parent) {
                        const pr = parent.getBoundingClientRect();
                        if (pr.width > 10 && pr.height > 10) {
                            result.push(parent);
                            console.log(`[findWidget AppConfig]   ✓ ${wid} (via parent) → size ${Math.round(pr.width)}x${Math.round(pr.height)}`);
                            break;
                        }
                        parent = parent.parentElement;
                    }
                    if (!parent) {
                        console.log(`[findWidget AppConfig]   ✗ ${wid} → hors écran/invisible`);
                    }
                }
            }
            else {
                console.log(`[findWidget AppConfig]   ✗ ${wid} → absent du DOM (data-widgetid, id, widgetid, class)`);
            }
        }
        return result;
    }
    catch (e) {
        console.warn("[findWidget AppConfig] Erreur:", e);
        return [];
    }
}
/**
 * Cherche les éléments DOM correspondant à un type de widget.
 * Méthode 1 (prioritaire): AppConfig ExB → widget IDs exacts → data-widgetid
 * Méthode 2 (fallback): Sélecteurs CSS.
 */
function findWidgetElements(type, selectedWidgetIds) {
    var _a;
    const found = new Set();
    // ── Méthode 1: AppConfig (la plus fiable pour ExB) ──
    const appConfigElements = findWidgetElementsByAppConfig(type);
    for (const el of appConfigElements) {
        found.add(el);
    }
    // ── Méthode 2: Sélecteurs CSS (fallback si AppConfig vide) ──
    if (found.size === 0) {
        console.log(`[findWidget] AppConfig vide pour type=${type}, fallback CSS selectors`);
        // Note: [id^="widget_"] retiré car trop générique — trouve n'importe quel widget
        // ExB (filtre, indicateur, etc.), pas seulement le type cherché.
        // La méthode AppConfig gère déjà les id="widget_XXX" via querySelector('#widgetId').
        const selectors = [...SELECTORS[type]];
        for (const sel of selectors) {
            document.querySelectorAll(sel).forEach((el) => {
                const rect = el.getBoundingClientRect();
                if (rect.width > 10 && rect.height > 10) {
                    let isDescendant = false;
                    for (const existing of found) {
                        if (existing.contains(el) || el.contains(existing)) {
                            isDescendant = true;
                            if (el.contains(existing)) {
                                found.delete(existing);
                                isDescendant = false;
                            }
                            break;
                        }
                    }
                    if (!isDescendant)
                        found.add(el);
                }
            });
        }
    }
    // ── Filtre par selectedWidgetIds ──
    if (selectedWidgetIds != null && selectedWidgetIds.length > 0) {
        for (const el of [...found]) {
            // Chercher l'ID sur l'élément lui-même, ses parents, OU ses enfants
            // (les éléments hors-écran peuvent être des parents sans data-widgetid)
            let wid = getWidgetIdFromElement(el);
            if (wid == null) {
                // Chercher dans les enfants directs
                const child = el.querySelector("[data-widgetid]");
                wid = (_a = child === null || child === void 0 ? void 0 : child.getAttribute("data-widgetid")) !== null && _a !== void 0 ? _a : null;
            }
            if (wid == null || !selectedWidgetIds.includes(wid)) {
                found.delete(el);
            }
        }
    }
    return Array.from(found);
}
/**
 * Récupère l'ID du widget depuis un élément DOM
 */
function getWidgetIdFromElement(el) {
    // Chercher l'attribut data-widgetid sur l'élément ou ses parents
    let current = el;
    while (current != null) {
        const widgetId = current.getAttribute("data-widgetid");
        if (widgetId != null)
            return widgetId;
        // Vérifier aussi les classes qui pourraient contenir l'ID
        const classList = current.classList;
        for (const cls of classList) {
            if (cls.startsWith("widget_")) {
                return cls.replace("widget_", "");
            }
        }
        current = current.parentElement;
    }
    return null;
}
// ═══════════════════════════════════════════════════════
//  CAPTURE CARTES - Version améliorée
// ═══════════════════════════════════════════════════════
/**
 * Recherche toutes les vues ArcGIS dans la page via différentes méthodes
 */
function findArcGISViewInElement(el) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b, _c;
        console.log("[findArcGISView] Recherche de la view ArcGIS...");
        // Méthode 1: Attribut __view sur l'élément ou ses enfants
        const candidates = [
            el,
            el.querySelector(".esri-view"),
            el.querySelector(".esri-view-root"),
            el.querySelector(".esri-view-surface"),
            el.querySelector('[class*="map-view"]'),
            ...Array.from(el.querySelectorAll("*")).slice(0, 100), // Premiers 100 éléments
        ].filter(Boolean);
        for (const candidate of candidates) {
            const view = candidate.__view ||
                candidate._view ||
                candidate.view ||
                candidate.mapView ||
                candidate._mapView;
            if (view === null || view === void 0 ? void 0 : view.takeScreenshot) {
                console.log("[findArcGISView] View trouvée sur élément:", candidate);
                return view;
            }
        }
        // Méthode 2: Via window globals
        const globalViews = [
            window.__esriView,
            window.esriView,
            window.__arcgisView,
            window.arcgisView,
            window.__mapView,
            window.mapView,
        ].filter(Boolean);
        for (const view of globalViews) {
            if (view === null || view === void 0 ? void 0 : view.takeScreenshot) {
                console.log("[findArcGISView] View trouvée via window global");
                return view;
            }
        }
        // Méthode 3: Via MapViewManager
        try {
            const mapViewManager = yield getMapViewManager();
            if (mapViewManager) {
                const viewIds = ((_a = mapViewManager.getAllJimuMapViewIds) === null || _a === void 0 ? void 0 : _a.call(mapViewManager)) || [];
                for (const viewId of viewIds) {
                    const jimuView = (_b = mapViewManager.getJimuMapViewById) === null || _b === void 0 ? void 0 : _b.call(mapViewManager, viewId);
                    if ((_c = jimuView === null || jimuView === void 0 ? void 0 : jimuView.view) === null || _c === void 0 ? void 0 : _c.takeScreenshot) {
                        console.log("[findArcGISView] View trouvée via MapViewManager:", viewId);
                        return jimuView.view;
                    }
                }
            }
        }
        catch (err) {
            console.log("[findArcGISView] Erreur MapViewManager:", err);
        }
        return null;
    });
}
/**
 * Capture tous les canvas d'un élément et les combine
 */
function captureAllCanvases(el) {
    const canvases = Array.from(el.querySelectorAll("canvas"));
    if (canvases.length === 0)
        return null;
    console.log(`[captureAllCanvases] ${canvases.length} canvas trouvés`);
    // Trouver le plus grand canvas
    let largestCanvas = null;
    let maxArea = 0;
    for (const canvas of canvases) {
        const area = canvas.width * canvas.height;
        console.log(`[captureAllCanvases] Canvas ${canvas.width}x${canvas.height} = ${area}px²`);
        if (area > maxArea && canvas.width > 50 && canvas.height > 50) {
            maxArea = area;
            largestCanvas = canvas;
        }
    }
    if (largestCanvas === null)
        return null;
    const targetCanvas = largestCanvas;
    try {
        // Essayer de capturer le canvas directement
        const dataUrl = targetCanvas.toDataURL("image/png");
        console.log(`[captureAllCanvases] Canvas capturé: ${dataUrl.length} caractères`);
        return dataUrl.length > 1000 ? dataUrl : null;
    }
    catch (err) {
        console.log("[captureAllCanvases] Erreur toDataURL (CORS/WebGL):", err);
        // Fallback: créer un nouveau canvas et dessiner
        try {
            const newCanvas = document.createElement("canvas");
            newCanvas.width = targetCanvas.width;
            newCanvas.height = targetCanvas.height;
            const ctx = newCanvas.getContext("2d");
            if (ctx) {
                ctx.drawImage(targetCanvas, 0, 0);
                return newCanvas.toDataURL("image/png");
            }
        }
        catch (err2) {
            console.log("[captureAllCanvases] Fallback canvas aussi échoué:", err2);
        }
    }
    return null;
}
function captureMapWidget(el, options, index) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b;
        let dataUrl = "";
        let extent = null;
        let method = "none";
        // Log des dimensions de l'élément
        const rect = el.getBoundingClientRect();
        console.log(`[Capture Map ${index + 1}] ═══════════════════════════════════`);
        console.log(`[Capture Map ${index + 1}] Élément: ${el.tagName}.${el.className}`);
        console.log(`[Capture Map ${index + 1}] Dimensions CSS: ${Math.round(rect.width)}x${Math.round(rect.height)} px`);
        // Vérifier si l'élément est visible
        const style = window.getComputedStyle(el);
        if (style.display === "none" ||
            style.visibility === "hidden" ||
            rect.width < 10) {
            console.log(`[Capture Map ${index + 1}] Élément non visible, skip`);
            return {
                image: { data: "", title: `Carte ${index + 1}`, type: "map" },
                extent: null,
            };
        }
        // ═══════════════════════════════════════════════════
        // MÉTHODE 1: Trouver la view ArcGIS et utiliser takeScreenshot
        // ═══════════════════════════════════════════════════
        try {
            console.log(`[Capture Map ${index + 1}] Méthode 1: Recherche ArcGIS View...`);
            const view = yield findArcGISViewInElement(el);
            if (view === null || view === void 0 ? void 0 : view.takeScreenshot) {
                console.log(`[Capture Map ${index + 1}] View ArcGIS trouvée, takeScreenshot disponible`);
                // Attendre que la vue soit prête
                if (view.ready === false) {
                    yield new Promise((resolve) => {
                        view.when(() => resolve());
                        setTimeout(resolve, 3000); // Timeout 3s
                    });
                }
                const screenshot = yield view.takeScreenshot({
                    format: "png",
                    quality: 100,
                    width: options.maxWidth || 2400,
                });
                if ((screenshot === null || screenshot === void 0 ? void 0 : screenshot.dataUrl) && screenshot.dataUrl.length > 1000) {
                    dataUrl = screenshot.dataUrl;
                    method = "takeScreenshot";
                    console.log(`[Capture Map ${index + 1}] ✓ takeScreenshot: ${dataUrl.length} caractères`);
                    // Extraire l'extent
                    if (view.extent) {
                        extent = {
                            xmin: view.extent.xmin,
                            ymin: view.extent.ymin,
                            xmax: view.extent.xmax,
                            ymax: view.extent.ymax,
                            spatialReference: {
                                wkid: (_b = (_a = view.extent.spatialReference) === null || _a === void 0 ? void 0 : _a.wkid) !== null && _b !== void 0 ? _b : 4326,
                            },
                        };
                    }
                }
            }
        }
        catch (err) {
            console.log(`[Capture Map ${index + 1}] Erreur méthode 1:`, err);
        }
        // ═══════════════════════════════════════════════════
        // MÉTHODE 2: Capturer les canvas directement
        // ═══════════════════════════════════════════════════
        if (!dataUrl || dataUrl.length < 1000) {
            console.log(`[Capture Map ${index + 1}] Méthode 2: Capture canvas...`);
            const canvasData = captureAllCanvases(el);
            if (canvasData && canvasData.length > 1000) {
                dataUrl = canvasData;
                method = "canvas-direct";
                console.log(`[Capture Map ${index + 1}] ✓ Canvas direct: ${dataUrl.length} caractères`);
            }
        }
        // ═══════════════════════════════════════════════════
        // MÉTHODE 3: html2canvas (fallback)
        // ═══════════════════════════════════════════════════
        if (!dataUrl || dataUrl.length < 1000) {
            try {
                console.log(`[Capture Map ${index + 1}] Méthode 3: html2canvas...`);
                const captureWidth = Math.max(rect.width, 800);
                const captureHeight = Math.max(rect.height, 600);
                const html2canvas = yield loadHtml2Canvas();
                const canvas = yield html2canvas(el, {
                    scale: Math.max(options.scale || 2, 3),
                    width: captureWidth,
                    height: captureHeight,
                    useCORS: true,
                    allowTaint: true,
                    logging: false,
                    backgroundColor: "#f5f5f5",
                    imageTimeout: 15000,
                    removeContainer: true,
                    foreignObjectRendering: false, // Plus stable pour les cartes
                    onclone: (_clonedDoc, clonedEl) => {
                        clonedEl.style.width = `${captureWidth}px`;
                        clonedEl.style.height = `${captureHeight}px`;
                        clonedEl.style.overflow = "hidden";
                        // Rendre les canvas visibles
                        clonedEl.querySelectorAll("canvas").forEach((c) => {
                            c.style.visibility = "visible";
                            c.style.opacity = "1";
                        });
                    },
                });
                dataUrl = canvas.toDataURL("image/png");
                if (dataUrl.length > 1000) {
                    method = "html2canvas";
                    console.log(`[Capture Map ${index + 1}] ✓ html2canvas: ${dataUrl.length} caractères`);
                }
            }
            catch (err) {
                console.log(`[Capture Map ${index + 1}] Erreur méthode 3:`, err);
            }
        }
        console.log(`[Capture Map ${index + 1}] Résultat: méthode=${method}, taille=${dataUrl.length} caractères`);
        return {
            image: {
                data: dataUrl,
                title: `Carte ${index + 1}`,
                type: "map",
                width: rect.width,
                height: rect.height,
            },
            extent,
        };
    });
}
// ═══════════════════════════════════════════════════════
//  EXTRACTION CONFIGURATION CARTE DEPUIS ExB
//  Récupère la config pour régénération côté serveur
// ═══════════════════════════════════════════════════════
/**
 * Extrait la configuration d'un widget Map ExB pour régénération serveur
 */
function extractMapConfigFromExB(el, index) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q;
        console.log(`[ExB Map ${index + 1}] Extraction config depuis ExB state...`);
        let webMapId;
        let basemap;
        let layers = [];
        let extent;
        // 1. Récupérer l'ID du widget
        const widgetId = getWidgetIdFromElement(el);
        console.log(`[ExB Map ${index + 1}] Widget ID: ${widgetId}`);
        // 2. Accéder à l'AppConfig ExB
        let appConfig = null;
        try {
            const appStore = window._appStore ||
                window.jimuStore ||
                ((_b = (_a = window).getAppStore) === null || _b === void 0 ? void 0 : _b.call(_a));
            if (appStore === null || appStore === void 0 ? void 0 : appStore.getState) {
                const state = appStore.getState();
                appConfig = ((_c = state === null || state === void 0 ? void 0 : state.appStateInBuilder) === null || _c === void 0 ? void 0 : _c.appConfig) || (state === null || state === void 0 ? void 0 : state.appConfig);
            }
            if (!appConfig) {
                appConfig =
                    window.__appState ||
                        ((_d = window.jimuConfig) === null || _d === void 0 ? void 0 : _d.appConfig) ||
                        ((_e = window._builderState) === null || _e === void 0 ? void 0 : _e.appConfig);
            }
        }
        catch (err) {
            console.warn(`[ExB Map ${index + 1}] Erreur accès AppConfig:`, err);
        }
        if (!appConfig) {
            console.log(`[ExB Map ${index + 1}] AppConfig non trouvé`);
            return null;
        }
        // 3. Récupérer la configuration du widget Map
        if (widgetId) {
            const widgetJson = (_f = appConfig === null || appConfig === void 0 ? void 0 : appConfig.widgets) === null || _f === void 0 ? void 0 : _f[widgetId];
            console.log(`[ExB Map ${index + 1}] WidgetJson trouvé: ${!!widgetJson}`);
            if (widgetJson) {
                // Récupérer les DataSources utilisées
                const useDataSources = widgetJson.useDataSources || [];
                const mapConfig = widgetJson.config || {};
                console.log(`[ExB Map ${index + 1}] UseDataSources: ${useDataSources.length}`);
                console.log(`[ExB Map ${index + 1}] MapConfig keys: ${Object.keys(mapConfig).join(", ")}`);
                // WebMap ID
                if (mapConfig.webmapId || mapConfig.itemId) {
                    webMapId = mapConfig.webmapId || mapConfig.itemId;
                    console.log(`[ExB Map ${index + 1}] WebMap ID: ${webMapId}`);
                }
                // Basemap
                if (mapConfig.basemap) {
                    basemap = mapConfig.basemap;
                    console.log(`[ExB Map ${index + 1}] Basemap: ${basemap}`);
                }
                // Initial extent
                if ((_g = mapConfig.initialMapState) === null || _g === void 0 ? void 0 : _g.extent) {
                    const ext = mapConfig.initialMapState.extent;
                    extent = {
                        xmin: ext.xmin,
                        ymin: ext.ymin,
                        xmax: ext.xmax,
                        ymax: ext.ymax,
                        spatialReference: { wkid: ((_h = ext.spatialReference) === null || _h === void 0 ? void 0 : _h.wkid) || 4326 },
                    };
                    console.log(`[ExB Map ${index + 1}] Initial extent configuré`);
                }
                // Parcourir les DataSources pour les layers
                for (const ds of useDataSources) {
                    const dsId = ds.dataSourceId || ds.id;
                    if (dsId) {
                        // Essayer via DataSourceManager
                        const layerUrl = (0,_data_source_helper__WEBPACK_IMPORTED_MODULE_0__.getLayerUrlFromDataSource)(dsId);
                        if (layerUrl) {
                            // Chercher le titre dans la config des dataSources
                            const dsConfig = (_j = appConfig === null || appConfig === void 0 ? void 0 : appConfig.dataSources) === null || _j === void 0 ? void 0 : _j[dsId];
                            const layerTitle = (dsConfig === null || dsConfig === void 0 ? void 0 : dsConfig.label) || (dsConfig === null || dsConfig === void 0 ? void 0 : dsConfig.sourceLabel) || dsId;
                            layers.push({
                                url: layerUrl,
                                title: layerTitle,
                                visible: true,
                            });
                            console.log(`[ExB Map ${index + 1}] Layer ajouté: ${layerTitle} -> ${layerUrl}`);
                        }
                    }
                }
            }
        }
        // 4. Essayer de récupérer l'extent actuel via la vue ArcGIS
        try {
            const view = yield findArcGISViewInElement(el);
            if (view === null || view === void 0 ? void 0 : view.extent) {
                extent = {
                    xmin: view.extent.xmin,
                    ymin: view.extent.ymin,
                    xmax: view.extent.xmax,
                    ymax: view.extent.ymax,
                    spatialReference: { wkid: ((_k = view.extent.spatialReference) === null || _k === void 0 ? void 0 : _k.wkid) || 4326 },
                };
                console.log(`[ExB Map ${index + 1}] Extent actuel récupéré depuis la vue`);
                // Récupérer les layers visibles depuis la vue
                if ((_l = view.map) === null || _l === void 0 ? void 0 : _l.allLayers) {
                    const allLayers = ((_o = (_m = view.map.allLayers).toArray) === null || _o === void 0 ? void 0 : _o.call(_m)) || [];
                    for (const layer of allLayers) {
                        if (layer.url && layer.visible !== false) {
                            // Ne pas ajouter si déjà présent
                            const exists = layers.some((l) => l.url === layer.url);
                            if (!exists) {
                                layers.push({
                                    url: layer.url,
                                    title: layer.title || layer.id || "Layer",
                                    visible: layer.visible !== false,
                                });
                                console.log(`[ExB Map ${index + 1}] Layer depuis vue: ${layer.title} -> ${layer.url}`);
                            }
                        }
                    }
                }
                // Basemap depuis la vue
                if (!basemap && ((_q = (_p = view.map) === null || _p === void 0 ? void 0 : _p.basemap) === null || _q === void 0 ? void 0 : _q.title)) {
                    basemap = view.map.basemap.title;
                }
            }
        }
        catch (err) {
            console.warn(`[ExB Map ${index + 1}] Erreur récupération vue:`, err);
        }
        // Vérifier qu'on a au moins quelque chose
        if (!webMapId && layers.length === 0 && !extent) {
            console.log(`[ExB Map ${index + 1}] Aucune config extractible`);
            return null;
        }
        // ═══════════════════════════════════════════════════════
        //  Construction du webMapAsJSON pour arcpy.mp (ArcGIS Pro)
        //  Format compatible avec ConvertWebMapToArcGISProject
        // ═══════════════════════════════════════════════════════
        let webMapAsJSON = "";
        try {
            const BASEMAP_URLS = {
                "topo-vector": "https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer",
                Topographic: "https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer",
                streets: "https://services.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer",
                satellite: "https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer",
                hybrid: "https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer",
                "dark-gray-vector": "https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer",
                "gray-vector": "https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer",
            };
            const webMap = {
                operationalLayers: layers.map((l) => ({
                    url: l.url,
                    title: l.title,
                    opacity: 1,
                    visibility: l.visible,
                })),
                baseMap: {
                    baseMapLayers: [
                        {
                            url: BASEMAP_URLS[basemap || "topo-vector"] ||
                                BASEMAP_URLS["topo-vector"],
                            opacity: 1,
                            visibility: true,
                        },
                    ],
                    title: basemap || "Topographic",
                },
                exportOptions: {
                    dpi: 300,
                    outputSize: [2481, 1754],
                },
            };
            if (extent) {
                webMap.mapOptions = { extent };
            }
            webMapAsJSON = JSON.stringify(webMap);
            console.log(`[ExB Map ${index + 1}] webMapAsJSON construit (${webMapAsJSON.length} chars)`);
        }
        catch (err) {
            console.warn(`[ExB Map ${index + 1}] Erreur construction webMapAsJSON:`, err);
        }
        console.log(`[ExB Map ${index + 1}] ✓ Config extraite: webMapId=${webMapId || "none"}, layers=${layers.length}, basemap=${basemap || "none"}`);
        return {
            webMapId,
            webMapAsJSON,
            layers,
            extent,
            basemap,
        };
    });
}
// ═══════════════════════════════════════════════════════
//  EXTRACTION DONNÉES GRAPHIQUES DEPUIS ExB
//  Récupère les données SANS screenshot pour régénération ArcGIS Pro
// ═══════════════════════════════════════════════════════
/**
 * Extrait les données d'un widget Chart ExB directement depuis l'état
 * SANS faire de screenshot - pour régénération côté serveur
 */
function extractChartDataFromExB(el, index) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
        console.log(`[ExB Chart ${index + 1}] Extraction données depuis ExB state...`);
        let chartType = "unknown";
        let data = [];
        let title = "";
        let description = "";
        let series = [];
        let categories = [];
        let colors = [];
        let layerUrl = "";
        let categoryField = "";
        let valueField = "";
        // 1. Récupérer l'ID du widget
        const widgetId = getWidgetIdFromElement(el);
        console.log(`[ExB Chart ${index + 1}] Widget ID: ${widgetId}`);
        // 2. Accéder à l'AppConfig ExB
        let appConfig = null;
        let appState = null;
        try {
            const appStore = window._appStore ||
                window.jimuStore ||
                ((_b = (_a = window).getAppStore) === null || _b === void 0 ? void 0 : _b.call(_a));
            if (appStore === null || appStore === void 0 ? void 0 : appStore.getState) {
                appState = appStore.getState();
                appConfig = ((_c = appState === null || appState === void 0 ? void 0 : appState.appStateInBuilder) === null || _c === void 0 ? void 0 : _c.appConfig) || (appState === null || appState === void 0 ? void 0 : appState.appConfig);
            }
            if (!appConfig) {
                appConfig =
                    window.__appState || ((_d = window.jimuConfig) === null || _d === void 0 ? void 0 : _d.appConfig);
            }
        }
        catch (err) {
            console.log(`[ExB Chart ${index + 1}] Erreur accès AppConfig:`, err);
        }
        // 3. Extraire la configuration du widget Chart
        if (appConfig && widgetId) {
            const widgetJson = (_e = appConfig === null || appConfig === void 0 ? void 0 : appConfig.widgets) === null || _e === void 0 ? void 0 : _e[widgetId];
            console.log(`[ExB Chart ${index + 1}] Widget config trouvée:`, !!widgetJson);
            if (widgetJson) {
                // Extraire la config du chart (structure standard ExB Chart Widget)
                const chartConfig = widgetJson.config || {};
                console.log(`[ExB Chart ${index + 1}] Chart config keys:`, Object.keys(chartConfig));
                // ═══════════════════════════════════════════════════════
                //  ExB Chart Widget utilise la structure webChart
                //  Voir: chartConfig.webChart.series[].x, chartConfig.webChart.series[].y
                // ═══════════════════════════════════════════════════════
                const webChart = chartConfig.webChart || {};
                console.log(`[ExB Chart ${index + 1}] webChart keys:`, Object.keys(webChart));
                console.log(`[ExB Chart ${index + 1}] webChart.series:`, webChart.series);
                // ═══ TITRE: Extraire le texte du titre ═══
                // webChart.title peut être un objet chartText {content: {text: '...'}} ou une string
                let rawTitle = webChart.title ||
                    chartConfig.title ||
                    widgetJson.label ||
                    widgetJson.name;
                if (rawTitle && typeof rawTitle === "object") {
                    // Format chartText: {type: 'chartText', content: {text: '...'}}
                    if (rawTitle.content && rawTitle.content.text) {
                        title = rawTitle.content.text;
                    }
                    else if (rawTitle.text) {
                        title = rawTitle.text;
                    }
                    else {
                        title = `Graphique ${index + 1}`;
                    }
                }
                else {
                    title = rawTitle || `Graphique ${index + 1}`;
                }
                console.log(`[ExB Chart ${index + 1}] Titre extrait: "${title}"`);
                // ═══ DESCRIPTION: Extraire depuis webChart.description ═══
                let rawDesc = webChart.description || chartConfig.description || "";
                if (rawDesc && typeof rawDesc === "object") {
                    if (rawDesc.content && rawDesc.content.text) {
                        description = rawDesc.content.text;
                    }
                    else if (rawDesc.text) {
                        description = rawDesc.text;
                    }
                }
                else {
                    description = rawDesc || "";
                }
                if (description) {
                    console.log(`[ExB Chart ${index + 1}] Description extraite: "${description}"`);
                }
                // Extraire le type depuis webChart
                const allSeries = webChart.series || [];
                const isMultiSeries = allSeries.length > 1;
                if (allSeries.length > 0) {
                    const firstSeries = allSeries[0];
                    console.log(`[ExB Chart ${index + 1}] firstSeries:`, JSON.stringify(firstSeries, null, 2));
                    console.log(`[ExB Chart ${index + 1}] Nombre de séries: ${allSeries.length} (multi=${isMultiSeries})`);
                    // Type de graphique
                    if (firstSeries.type) {
                        chartType = mapExBChartType(firstSeries.type);
                    }
                    // Champs X et Y depuis la série
                    categoryField =
                        firstSeries.x ||
                            firstSeries.categoryField ||
                            firstSeries.labelField ||
                            "";
                    valueField =
                        firstSeries.y ||
                            firstSeries.valueField ||
                            firstSeries.numericField ||
                            "";
                    console.log(`[ExB Chart ${index + 1}] Series fields: x=${categoryField}, y=${valueField}`);
                    // ═══ Multi-séries: extraire toutes les infos pour query serveur ═══
                    if (isMultiSeries) {
                        console.log(`[ExB Chart ${index + 1}] Chart multi-séries détecté - extraction infos séries...`);
                        series = allSeries.map((s, idx) => {
                            var _a, _b, _c, _d;
                            return ({
                                name: s.name || s.id || `Serie ${idx + 1}`,
                                data: [], // Vide - sera rempli par query serveur
                                color: ((_a = s.lineSymbol) === null || _a === void 0 ? void 0 : _a.color) ||
                                    ((_b = s.fillSymbol) === null || _b === void 0 ? void 0 : _b.color) ||
                                    ((_c = s.markerSymbol) === null || _c === void 0 ? void 0 : _c.color) ||
                                    "",
                                where: ((_d = s.query) === null || _d === void 0 ? void 0 : _d.where) || "", // Clause WHERE pour filtrer
                            });
                        });
                        console.log(`[ExB Chart ${index + 1}] Séries extraites:`, series.map((s) => ({ name: s.name, where: s.where })));
                    }
                }
                // Fallback: chercher directement dans chartConfig
                if (!categoryField) {
                    categoryField =
                        chartConfig.categoryField ||
                            chartConfig.xField ||
                            chartConfig.labelField ||
                            "";
                }
                if (!valueField) {
                    valueField =
                        chartConfig.valueField ||
                            chartConfig.yField ||
                            chartConfig.numericField ||
                            "";
                }
                // Type de graphique depuis chartConfig (fallback)
                if (chartType === "unknown") {
                    if (chartConfig.type) {
                        chartType = mapExBChartType(chartConfig.type);
                    }
                    if (chartConfig.chartType) {
                        chartType = mapExBChartType(chartConfig.chartType);
                    }
                }
                // Couleurs définies
                if (chartConfig.colors || chartConfig.seriesColors) {
                    colors = chartConfig.colors || chartConfig.seriesColors;
                }
                // Couleurs depuis webChart
                if ((_h = (_g = (_f = webChart.series) === null || _f === void 0 ? void 0 : _f[0]) === null || _g === void 0 ? void 0 : _g.fillSymbol) === null || _h === void 0 ? void 0 : _h.color) {
                    colors = [webChart.series[0].fillSymbol.color];
                }
                // Récupérer les DataSources du widget
                const useDataSources = widgetJson.useDataSources || [];
                if (useDataSources.length > 0) {
                    const dsId = useDataSources[0].dataSourceId || useDataSources[0].id;
                    console.log(`[ExB Chart ${index + 1}] DataSource ID: ${dsId}`);
                    // Récupérer l'URL du layer via DataSourceManager
                    layerUrl = (0,_data_source_helper__WEBPACK_IMPORTED_MODULE_0__.getLayerUrlFromDataSource)(dsId) || "";
                    console.log(`[ExB Chart ${index + 1}] Layer URL: ${layerUrl || "non trouvé"}`);
                    console.log(`[ExB Chart ${index + 1}] Fields FINAL: category=${categoryField}, value=${valueField}`);
                    // ═══ Récupérer les données depuis le DataSource ═══
                    if (dsId && categoryField && valueField) {
                        try {
                            const dsRecords = yield queryDataSourceRecords(dsId);
                            if (dsRecords && dsRecords.length > 0) {
                                console.log(`[ExB Chart ${index + 1}] DataSource records: ${dsRecords.length}`);
                                data = dsRecords.map((record, i) => {
                                    const attrs = record.attributes || record;
                                    return {
                                        label: String(attrs[categoryField] || `Item ${i + 1}`),
                                        value: parseFloat(attrs[valueField]) || 0,
                                        color: colors[i % colors.length] || undefined,
                                    };
                                });
                                categories = data.map((d) => d.label);
                                console.log(`[ExB Chart ${index + 1}] Données extraites: ${data.length} points`);
                            }
                        }
                        catch (err) {
                            console.log(`[ExB Chart ${index + 1}] Erreur query DataSource:`, err);
                        }
                    }
                    // ═══ Fallback: Récupérer depuis le widget state (données en mémoire) ═══
                    if (data.length === 0 && ((_j = appState === null || appState === void 0 ? void 0 : appState.widgetsState) === null || _j === void 0 ? void 0 : _j[widgetId])) {
                        const widgetState = appState.widgetsState[widgetId];
                        console.log(`[ExB Chart ${index + 1}] Widget state keys:`, Object.keys(widgetState));
                        // Certains widgets stockent leurs données dans outputDataSources ou records
                        const outputDs = widgetState.outputDataSources || widgetState.data;
                        if (outputDs) {
                            console.log(`[ExB Chart ${index + 1}] Output data trouvé:`, typeof outputDs);
                        }
                    }
                }
                // ═══ Extraction depuis config.series (ArcGIS Charts style) ═══
                if (data.length === 0 && chartConfig.series) {
                    console.log(`[ExB Chart ${index + 1}] Extraction depuis config.series...`);
                    const seriesData = Array.isArray(chartConfig.series)
                        ? chartConfig.series
                        : [chartConfig.series];
                    seriesData.forEach((s, sIdx) => {
                        if (s.data && Array.isArray(s.data)) {
                            series.push({
                                name: s.name || s.label || `Serie ${sIdx + 1}`,
                                data: s.data.map((v) => typeof v === "number" ? v : (v === null || v === void 0 ? void 0 : v.value) || 0),
                            });
                            // Première série: construire data
                            if (sIdx === 0) {
                                data = s.data.map((item, i) => ({
                                    label: item.label || item.name || categories[i] || `Item ${i + 1}`,
                                    value: typeof item === "number" ? item : (item === null || item === void 0 ? void 0 : item.value) || 0,
                                    color: item.color || colors[i % colors.length],
                                }));
                            }
                        }
                    });
                }
                // ═══ Extraction des categories depuis config ═══
                if (categories.length === 0 && chartConfig.categories) {
                    categories = chartConfig.categories;
                }
                if (categories.length === 0 && ((_k = chartConfig.xAxis) === null || _k === void 0 ? void 0 : _k.data)) {
                    categories = chartConfig.xAxis.data;
                }
            }
        }
        // 4. Décision: retourner config ou null (fallback vers DOM/Canvas)
        // ═══════════════════════════════════════════════════════════════════
        // CAS 1: On a des données → retourner config avec données
        // CAS 2: On a layer_url + champs → retourner config SANS données (serveur fera la query)
        // CAS 3: Aucun des deux → retourner null (fallback image)
        // ═══════════════════════════════════════════════════════════════════
        const hasData = data.length > 0 || series.length > 0;
        const canQueryServer = layerUrl && categoryField && valueField;
        if (!hasData && !canQueryServer) {
            console.log(`[ExB Chart ${index + 1}] Aucune donnée ET pas de layer_url/champs pour query serveur`);
            return null;
        }
        if (!hasData && canQueryServer) {
            console.log(`[ExB Chart ${index + 1}] ✓ Pas de données locales, mais layer_url disponible pour query serveur`);
            console.log(`[ExB Chart ${index + 1}]   → layerUrl: ${layerUrl}`);
            console.log(`[ExB Chart ${index + 1}]   → categoryField: ${categoryField}`);
            console.log(`[ExB Chart ${index + 1}]   → valueField: ${valueField}`);
        }
        console.log(`[ExB Chart ${index + 1}] ✓ Extraction réussie: type=${chartType}, data=${data.length}, series=${series.length}, canQueryServer=${canQueryServer}`);
        return {
            chartType,
            title,
            description,
            data,
            series,
            categories,
            colors,
            xAxisLabel: "",
            yAxisLabel: "",
            layerUrl, // Pour permettre query côté serveur
            categoryField, // Champ X pour query côté serveur
            valueField, // Champ Y pour query côté serveur
        };
    });
}
/**
 * Query les records d'un DataSource ExB
 */
function queryDataSourceRecords(dataSourceId) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b, _c, _d, _e, _f, _g;
        try {
            // Via DataSourceManager
            const dsManager = ((_c = (_b = (_a = window.jimu) === null || _a === void 0 ? void 0 : _a.DataSourceManager) === null || _b === void 0 ? void 0 : _b.getInstance) === null || _c === void 0 ? void 0 : _c.call(_b)) ||
                ((_e = (_d = window.DataSourceManager) === null || _d === void 0 ? void 0 : _d.getInstance) === null || _e === void 0 ? void 0 : _e.call(_d));
            if (dsManager === null || dsManager === void 0 ? void 0 : dsManager.getDataSource) {
                const ds = dsManager.getDataSource(dataSourceId);
                if (ds) {
                    // Méthode 1: getRecords (données déjà chargées)
                    const records = ((_f = ds.getRecords) === null || _f === void 0 ? void 0 : _f.call(ds)) || ds.records;
                    if (records && records.length > 0) {
                        return records;
                    }
                    // Méthode 2: loadRecords (forcer chargement)
                    if (ds.loadRecords) {
                        yield ds.loadRecords();
                        return ((_g = ds.getRecords) === null || _g === void 0 ? void 0 : _g.call(ds)) || [];
                    }
                    // Méthode 3: query
                    if (ds.query) {
                        const result = yield ds.query({
                            where: "1=1",
                            returnGeometry: false,
                        });
                        return (result === null || result === void 0 ? void 0 : result.records) || [];
                    }
                }
            }
        }
        catch (err) {
            console.log(`[QueryDS] Erreur:`, err);
        }
        return [];
    });
}
/**
 * Mappe les types de graphiques ExB vers nos types standards
 */
function mapExBChartType(type) {
    if (!type)
        return "unknown";
    const t = type.toLowerCase();
    const mapping = {
        bar: "bar",
        column: "bar",
        barSeries: "bar",
        line: "line",
        lineSeries: "line",
        pie: "pie",
        pieSeries: "pie",
        donut: "donut",
        doughnut: "donut",
        area: "area",
        scatter: "scatter",
        histogram: "bar",
        serial: "bar",
    };
    return mapping[t] || mapping[type] || "unknown";
}
// ═══════════════════════════════════════════════════════
//  CAPTURE GRAPHIQUES - APPROCHE HYBRIDE
//  Capture l'image ET extrait la configuration pour régénération
// ═══════════════════════════════════════════════════════
/**
 * Extrait la configuration d'un graphique depuis le DOM/Canvas
 * Supporte: ECharts, Chart.js, ArcGIS Charts, SVG natifs
 */
function extractChartConfig(el, index) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
    console.log(`[Chart Config ${index + 1}] Extraction de la configuration...`);
    let chartType = "unknown";
    let data = [];
    let title = "";
    let series = [];
    let categories = [];
    let colors = [];
    // Extraire le titre
    const titleEl = el.querySelector('.chart-title, .widget-header, h3, h4, [class*="title"]');
    title = (_b = (_a = titleEl === null || titleEl === void 0 ? void 0 : titleEl.textContent) === null || _a === void 0 ? void 0 : _a.trim()) !== null && _b !== void 0 ? _b : `Graphique ${index + 1}`;
    // ═══ Méthode 1: ECharts (stocke l'option dans __bindbindbindbindbindbindBindbindBindBindbind) ═══
    try {
        const canvas = el.querySelector("canvas");
        if (canvas) {
            // ECharts stocke l'instance dans _bindbindbindBindbind__bindBindBindBindBindBind__bindBindBindBindBindbindBindbindBindbind
            const echartsInstance = canvas
                .__bindbindBindBindBindBindbind__bindBindBindBindBindbindBindbindBindbindBindbindBindbind ||
                canvas
                    ._bindBindBindbind__bindBindBindBindBindBindbindBindbindBindbindBindbindBindbindBindbindBindbind ||
                canvas
                    .__bindBindBindBindBindBindbindBindbindBindbindBindbindBindbindBindbindBindbindBindbindBind ||
                canvas
                    .__bindBindBindBindBindBindbindBindbindBindbindBindbindBindbindBindbindBindbindBchBindBindbindBindbindBindbindBindbindbindBindbindBindbindBind_bindBindBind;
            // Essayer via echarts.getInstanceByDom
            const echarts = window.echarts;
            if (echarts === null || echarts === void 0 ? void 0 : echarts.getInstanceByDom) {
                const instance = echarts.getInstanceByDom(canvas);
                if (instance === null || instance === void 0 ? void 0 : instance.getOption) {
                    const option = instance.getOption();
                    console.log(`[Chart Config ${index + 1}] ECharts option trouvée:`, Object.keys(option));
                    // Extraire le type
                    if ((_d = (_c = option.series) === null || _c === void 0 ? void 0 : _c[0]) === null || _d === void 0 ? void 0 : _d.type) {
                        const echartsType = option.series[0].type;
                        chartType = mapEchartsType(echartsType);
                    }
                    // Extraire les données
                    if ((_f = (_e = option.xAxis) === null || _e === void 0 ? void 0 : _e[0]) === null || _f === void 0 ? void 0 : _f.data) {
                        categories = option.xAxis[0].data;
                    }
                    if (option.series) {
                        series = option.series.map((s) => ({
                            name: s.name || "",
                            data: s.data || [],
                        }));
                        // Construire data pour graphiques simples
                        if (categories.length > 0 && series.length > 0) {
                            data = categories.map((cat, i) => ({
                                label: String(cat),
                                value: Number(series[0].data[i]) || 0,
                            }));
                        }
                    }
                    // Pour les pie charts
                    if (((_h = (_g = option.series) === null || _g === void 0 ? void 0 : _g[0]) === null || _h === void 0 ? void 0 : _h.data) && chartType === "pie") {
                        data = option.series[0].data.map((d) => ({
                            label: d.name || "",
                            value: Number(d.value) || 0,
                        }));
                    }
                    // Couleurs
                    if (option.color) {
                        colors = option.color;
                    }
                    console.log(`[Chart Config ${index + 1}] ECharts: type=${chartType}, data=${data.length} points`);
                }
            }
        }
    }
    catch (err) {
        console.log(`[Chart Config ${index + 1}] Erreur ECharts:`, err);
    }
    // ═══ Méthode 2: Chart.js ═══
    if (data.length === 0) {
        try {
            const canvas = el.querySelector("canvas");
            if (canvas) {
                // Chart.js stocke l'instance dans chart
                const chartInstance = canvas.$chartjs || canvas.chart;
                if (chartInstance === null || chartInstance === void 0 ? void 0 : chartInstance.config) {
                    const config = chartInstance.config;
                    console.log(`[Chart Config ${index + 1}] Chart.js config trouvée`);
                    chartType = mapChartJsType(config.type);
                    if ((_j = config.data) === null || _j === void 0 ? void 0 : _j.labels) {
                        categories = config.data.labels;
                    }
                    if ((_k = config.data) === null || _k === void 0 ? void 0 : _k.datasets) {
                        series = config.data.datasets.map((ds) => ({
                            name: ds.label || "",
                            data: ds.data || [],
                        }));
                        // Construire data
                        if (categories.length > 0 && series.length > 0) {
                            data = categories.map((cat, i) => {
                                var _a, _b;
                                return ({
                                    label: String(cat),
                                    value: Number(series[0].data[i]) || 0,
                                    color: (_b = (_a = config.data.datasets[0]) === null || _a === void 0 ? void 0 : _a.backgroundColor) === null || _b === void 0 ? void 0 : _b[i],
                                });
                            });
                        }
                    }
                    console.log(`[Chart Config ${index + 1}] Chart.js: type=${chartType}, data=${data.length} points`);
                }
            }
        }
        catch (err) {
            console.log(`[Chart Config ${index + 1}] Erreur Chart.js:`, err);
        }
    }
    // ═══ Méthode 3: Extraction depuis SVG (ArcGIS Charts, D3, etc.) ═══
    if (data.length === 0) {
        try {
            const svg = el.querySelector("svg");
            if (svg) {
                console.log(`[Chart Config ${index + 1}] Extraction depuis SVG...`);
                // Détecter le type par la structure SVG
                const bars = svg.querySelectorAll('rect[class*="bar"], rect[height]');
                const paths = svg.querySelectorAll('path[class*="line"], path[d*="L"]');
                const slices = svg.querySelectorAll('path[class*="slice"], path[class*="arc"]');
                const circles = svg.querySelectorAll('circle[class*="point"], circle[r]');
                if (slices.length > 2) {
                    chartType = "pie";
                    // Extraire données du pie depuis les textes
                    const labels = svg.querySelectorAll('text[class*="label"], tspan');
                    labels.forEach((label, i) => {
                        var _a;
                        const text = ((_a = label.textContent) === null || _a === void 0 ? void 0 : _a.trim()) || "";
                        // Chercher si c'est une valeur ou un label
                        const numMatch = text.match(/[\d.,]+/);
                        if (numMatch && data.length > 0) {
                            data[data.length - 1].value = parseFloat(numMatch[0].replace(",", "."));
                        }
                        else if (text && !text.match(/^[\d.,]+$/)) {
                            data.push({ label: text, value: 0 });
                        }
                    });
                }
                else if (bars.length > 2) {
                    chartType = "bar";
                    // Extraire données des barres
                    bars.forEach((bar, i) => {
                        const height = parseFloat(bar.getAttribute("height") || "0");
                        if (height > 0) {
                            data.push({ label: `Item ${i + 1}`, value: height });
                        }
                    });
                }
                else if (paths.length > 0 && circles.length > 2) {
                    chartType = "scatter";
                }
                else if (paths.length > 0) {
                    chartType = "line";
                }
                // Extraire les labels d'axe X
                const xLabels = svg.querySelectorAll('.x-axis text, [class*="axis"] text, .tick text');
                if (xLabels.length > 0) {
                    categories = Array.from(xLabels).map((el) => { var _a; return ((_a = el.textContent) === null || _a === void 0 ? void 0 : _a.trim()) || ""; });
                    // Mettre à jour les labels dans data
                    if (categories.length === data.length) {
                        data = data.map((d, i) => (Object.assign(Object.assign({}, d), { label: categories[i] })));
                    }
                }
                console.log(`[Chart Config ${index + 1}] SVG: type=${chartType}, data=${data.length} points`);
            }
        }
        catch (err) {
            console.log(`[Chart Config ${index + 1}] Erreur SVG:`, err);
        }
    }
    // ═══ Méthode 4: Extraction depuis le texte visible (fallback) ═══
    if (data.length === 0) {
        try {
            // Chercher des légendes ou valeurs dans le DOM
            const legendItems = el.querySelectorAll('.legend-item, [class*="legend"] span, [class*="label"]');
            legendItems.forEach((item) => {
                var _a;
                const text = ((_a = item.textContent) === null || _a === void 0 ? void 0 : _a.trim()) || "";
                const numMatch = text.match(/([\d.,]+)/);
                if (numMatch) {
                    const labelPart = text.replace(numMatch[0], "").trim();
                    data.push({
                        label: labelPart || `Valeur`,
                        value: parseFloat(numMatch[0].replace(",", ".")),
                    });
                }
            });
            if (data.length > 0) {
                chartType = "bar"; // Par défaut
                console.log(`[Chart Config ${index + 1}] DOM fallback: ${data.length} points`);
            }
        }
        catch (err) {
            console.log(`[Chart Config ${index + 1}] Erreur DOM fallback:`, err);
        }
    }
    // Retourner null si pas de données
    if (data.length === 0 && series.length === 0) {
        console.log(`[Chart Config ${index + 1}] Aucune donnée extractible`);
        return null;
    }
    return {
        chartType,
        title,
        data,
        series,
        categories,
        colors,
        xAxisLabel: "",
        yAxisLabel: "",
    };
}
/**
 * Mappe les types ECharts vers nos types standards
 */
function mapEchartsType(type) {
    const mapping = {
        bar: "bar",
        line: "line",
        pie: "pie",
        scatter: "scatter",
        area: "area",
        radar: "unknown",
        gauge: "unknown",
        funnel: "unknown",
    };
    return mapping[type] || "unknown";
}
/**
 * Mappe les types Chart.js vers nos types standards
 */
function mapChartJsType(type) {
    const mapping = {
        bar: "bar",
        horizontalBar: "bar",
        line: "line",
        pie: "pie",
        doughnut: "donut",
        scatter: "scatter",
        bubble: "scatter",
        polarArea: "pie",
        radar: "unknown",
    };
    return mapping[type] || "unknown";
}
function captureChartWidget(el, options, index) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a;
        let dataUrl = "";
        let method = "none";
        console.log(`[Capture Chart ${index + 1}] Début de la capture...`);
        console.log(`[Capture Chart ${index + 1}] Element: ${el.tagName}, classes: ${el.className}`);
        // Remonter au widget parent si nécessaire
        let captureEl = el;
        let parent = el.parentElement;
        while (parent && !parent.hasAttribute("data-widgetid")) {
            parent = parent.parentElement;
        }
        if (parent && parent.hasAttribute("data-widgetid")) {
            captureEl = parent;
            console.log(`[Capture Chart ${index + 1}] Remontée au parent: ${captureEl.tagName}`);
        }
        // ═══════════════════════════════════════════════════════
        //  PRIORITÉ 1: Extraction données depuis ExB (SANS screenshot)
        //  Permet régénération matplotlib côté ArcGIS Pro
        // ═══════════════════════════════════════════════════════
        let config = null;
        // Essayer d'abord l'extraction directe depuis ExB state
        config = yield extractChartDataFromExB(captureEl, index);
        // Vérifier si on a assez d'infos pour query serveur
        const canQueryServer = config && config.layerUrl && config.categoryField && config.valueField;
        // Si ExB n'a pas marché ET pas de layer_url, fallback vers extraction DOM/Canvas
        if ((!config || config.data.length === 0) && !canQueryServer) {
            config = extractChartConfig(captureEl, index);
        }
        // ═══════════════════════════════════════════════════════
        //  Si config extraite avec succès OU si layer_url disponible, screenshot est OPTIONNEL
        //  Mode "config" = ArcGIS Pro régénère le graphique (avec données OU via query)
        // ═══════════════════════════════════════════════════════
        // Si le serveur peut être interrogé directement, la capture DOM est inutile
        const skipScreenshot = options.skipChartScreenshots === true || Boolean(canQueryServer);
        const hasValidConfig = config && (config.data.length > 0 || canQueryServer);
        if (canQueryServer && config && config.data.length === 0) {
            console.log(`[Capture Chart ${index + 1}] ✓ Mode query-serveur (layer_url: ${config.layerUrl})`);
        }
        if (skipScreenshot && hasValidConfig) {
            console.log(`[Capture Chart ${index + 1}] ✓ Mode config-only (screenshot skip)`);
        }
        else {
            // Méthode 1 : canvas.toDataURL (Chart.js, ECharts)
            try {
                const canvas = captureEl.querySelector("canvas");
                if (canvas != null) {
                    console.log(`[Capture Chart ${index + 1}] Canvas trouvé: ${canvas.width}x${canvas.height}`);
                    dataUrl = canvas.toDataURL("image/png");
                    method = "canvas";
                    console.log(`[Capture Chart ${index + 1}] ✓ canvas.toDataURL: ${dataUrl.length} caractères`);
                }
            }
            catch (err) {
                console.log(`[Capture Chart ${index + 1}] Erreur canvas:`, err);
            }
            // Méthode 2 : Convertir SVG → Canvas (ignorer les petits SVG - icônes)
            if (dataUrl === "" || dataUrl.length < 5000) {
                try {
                    const svg = captureEl.querySelector("svg");
                    if (svg != null) {
                        const svgRect = svg.getBoundingClientRect();
                        console.log(`[Capture Chart ${index + 1}] SVG trouvé: ${svgRect.width}x${svgRect.height}`);
                        // Ignorer les petits SVG (< 100px) - ce sont des icônes, pas des graphiques
                        if (svgRect.width >= 100 && svgRect.height >= 100) {
                            dataUrl = yield svgToDataUrl(svg, options);
                            method = "svg";
                            console.log(`[Capture Chart ${index + 1}] ✓ SVG converti: ${dataUrl.length} caractères`);
                        }
                        else {
                            console.log(`[Capture Chart ${index + 1}] ⚠️ SVG trop petit (icône), ignoré`);
                        }
                    }
                }
                catch (err) {
                    console.log(`[Capture Chart ${index + 1}] Erreur SVG:`, err);
                }
            }
            // Méthode 3 : html2canvas sur le widget parent complet
            if ((dataUrl === "" || dataUrl.length < 5000) && !hasValidConfig) {
                // Ne faire html2canvas que si on n'a pas de config valide
                try {
                    console.log(`[Capture Chart ${index + 1}] html2canvas sur ${captureEl.tagName}...`);
                    const rect = captureEl.getBoundingClientRect();
                    const captureWidth = Math.max(rect.width, 300);
                    const captureHeight = Math.max(rect.height, 200);
                    const html2canvas = yield loadHtml2Canvas();
                    const canvas = yield html2canvas(captureEl, {
                        scale: options.scale,
                        width: captureWidth,
                        height: captureHeight,
                        useCORS: true,
                        allowTaint: true,
                        logging: false,
                        backgroundColor: "#ffffff",
                    });
                    dataUrl = canvas.toDataURL("image/png");
                    method = "html2canvas";
                    console.log(`[Capture Chart ${index + 1}] ✓ html2canvas: ${dataUrl.length} caractères`);
                }
                catch (err) {
                    console.log(`[Capture Chart ${index + 1}] Erreur html2canvas:`, err);
                }
            }
        }
        // Extraire le titre
        const titleEl = captureEl.querySelector('.chart-title, .widget-header, h3, h4, [class*="title"]');
        const title = (config === null || config === void 0 ? void 0 : config.title) || ((_a = titleEl === null || titleEl === void 0 ? void 0 : titleEl.textContent) === null || _a === void 0 ? void 0 : _a.trim()) || `Graphique ${index + 1}`;
        // Déterminer le mode
        let mode = "image";
        if (hasValidConfig) {
            mode = dataUrl ? "both" : "config";
        }
        console.log(`[Capture Chart ${index + 1}] ═══ RÉSULTAT ═══`);
        console.log(`[Capture Chart ${index + 1}]   Titre: "${title}"`);
        console.log(`[Capture Chart ${index + 1}]   Mode: ${mode}`);
        console.log(`[Capture Chart ${index + 1}]   Config: ${hasValidConfig ? `type=${config === null || config === void 0 ? void 0 : config.chartType}, ${config === null || config === void 0 ? void 0 : config.data.length} points` : "non"}`);
        if (config === null || config === void 0 ? void 0 : config.layerUrl) {
            console.log(`[Capture Chart ${index + 1}]   LayerUrl: ${config.layerUrl}`);
            console.log(`[Capture Chart ${index + 1}]   CategoryField: ${config.categoryField}`);
            console.log(`[Capture Chart ${index + 1}]   ValueField: ${config.valueField}`);
        }
        console.log(`[Capture Chart ${index + 1}]   Image: ${dataUrl ? `${dataUrl.length} chars (${method})` : "non"}`);
        return {
            image: dataUrl || undefined,
            title,
            config: config || undefined,
            mode,
        };
    });
}
/**
 * Convertit un SVG en dataURL PNG
 */
function svgToDataUrl(svg, options) {
    return __awaiter(this, void 0, void 0, function* () {
        return yield new Promise((resolve, reject) => {
            const svgData = new XMLSerializer().serializeToString(svg);
            const svgBlob = new Blob([svgData], {
                type: "image/svg+xml;charset=utf-8",
            });
            const url = URL.createObjectURL(svgBlob);
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement("canvas");
                const w = Math.min(img.width * options.scale, options.maxWidth);
                const h = img.height * (w / img.width);
                canvas.width = w;
                canvas.height = h;
                const ctx = canvas.getContext("2d");
                if (ctx != null) {
                    ctx.fillStyle = "#ffffff";
                    ctx.fillRect(0, 0, w, h);
                    ctx.drawImage(img, 0, 0, w, h);
                }
                URL.revokeObjectURL(url);
                resolve(canvas.toDataURL("image/png"));
            };
            img.onerror = () => {
                URL.revokeObjectURL(url);
                reject(new Error("SVG conversion échouée"));
            };
            img.src = url;
        });
    });
}
// ═══════════════════════════════════════════════════════
//  CAPTURE TABLEAUX - Support ExB (AG-Grid + HTML natif)
// ═══════════════════════════════════════════════════════
function extractTableData(el, index) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y;
    console.log(`[Capture Table ${index + 1}] Extraction des données...`);
    console.log(`[Capture Table ${index + 1}] Element: ${el.tagName}, classes: ${el.className}`);
    let headers = [];
    let rows = [];
    let title = `Tableau ${index + 1}`;
    // ═══════════════════════════════════════════════════
    // MÉTHODE 1: Table HTML native
    // ═══════════════════════════════════════════════════
    const htmlTable = el.querySelector("table");
    if (htmlTable) {
        console.log(`[Capture Table ${index + 1}] Table HTML trouvée`);
        // En-têtes
        const thElements = htmlTable.querySelectorAll("thead th, thead td");
        if (thElements.length > 0) {
            thElements.forEach((th) => {
                var _a, _b;
                headers.push((_b = (_a = th.textContent) === null || _a === void 0 ? void 0 : _a.trim()) !== null && _b !== void 0 ? _b : "");
            });
        }
        else {
            const firstRow = htmlTable.querySelector("tr");
            if (firstRow) {
                firstRow.querySelectorAll("th, td").forEach((cell) => {
                    var _a, _b;
                    headers.push((_b = (_a = cell.textContent) === null || _a === void 0 ? void 0 : _a.trim()) !== null && _b !== void 0 ? _b : "");
                });
            }
        }
        // Lignes
        const bodyRows = htmlTable.querySelectorAll("tbody tr");
        const rowsToScan = bodyRows.length > 0 ? bodyRows : htmlTable.querySelectorAll("tr");
        rowsToScan.forEach((tr, rowIdx) => {
            if (thElements.length === 0 && rowIdx === 0)
                return;
            const cells = [];
            tr.querySelectorAll("td, th").forEach((cell) => {
                var _a, _b;
                cells.push((_b = (_a = cell.textContent) === null || _a === void 0 ? void 0 : _a.trim()) !== null && _b !== void 0 ? _b : "");
            });
            if (cells.length > 0)
                rows.push(cells);
        });
    }
    // ═══════════════════════════════════════════════════
    // MÉTHODE 2: Esri Feature Table / ExB Table Widget
    // ═══════════════════════════════════════════════════
    // Liste des textes de boutons UI à exclure (toolbar Esri Feature Table)
    const UI_BUTTON_TEXTS = [
        "afficher la sélection",
        "effacer la sélection",
        "actualiser",
        "afficher/masquer les colonnes",
        "tri croissant",
        "tri décroissant",
        "show selection",
        "clear selection",
        "refresh",
        "show/hide columns",
        "sort ascending",
        "sort descending",
        "filter",
        "zoom to",
        "more",
        "options",
        "menu",
        "fermer",
        "close",
        "annuler",
        "cancel",
        "ok",
        "sélectionner tout",
        "select all",
        "désélectionner",
        "deselect",
    ];
    function isUIButtonText(text) {
        if (!text)
            return true;
        const lower = text.toLowerCase().trim();
        // Vérifier les textes exacts
        if (UI_BUTTON_TEXTS.some((btn) => lower === btn || lower.includes(btn)))
            return true;
        // Vérifier les patterns de tri (ex: "OBJECTIDTri croissantTri décroissant")
        if (/tri (croissant|décroissant)/i.test(lower))
            return true;
        if (/sort (asc|desc)/i.test(lower))
            return true;
        // Texte trop court ou juste des symboles
        if (lower.length <= 2 || /^[×x\-+]+$/.test(lower))
            return true;
        return false;
    }
    if (headers.length === 0 || rows.length === 0) {
        // Sélecteurs pour Esri Feature Table (ExB 1.17+)
        const esriTable = el.querySelector('.esri-feature-table, .esri-table, [class*="feature-table"], [class*="esri-table"]');
        // Chercher les headers de colonne spécifiquement dans la zone d'en-tête du tableau
        // Éviter les boutons de toolbar
        const tableHeader = el.querySelector('.esri-feature-table__header, [class*="table-header"], thead');
        const columnHeaders = (tableHeader || el).querySelectorAll("th[data-field], " +
            "th[data-column-id], " +
            '[class*="column-header"]:not(button), ' +
            "[data-column-id]:not(button), " +
            '[role="columnheader"], ' +
            'th[scope="col"]');
        if (columnHeaders.length > 0 || esriTable) {
            console.log(`[Capture Table ${index + 1}] Esri Feature Table détecté`);
            // Extraire les headers depuis les attributs data-* (plus fiable)
            if (columnHeaders.length > 0) {
                headers = [];
                columnHeaders.forEach((h) => {
                    var _a, _b;
                    // Priorité aux attributs data-* qui contiennent le vrai nom du champ
                    let text = h.getAttribute("data-field") ||
                        h.getAttribute("data-column-id") ||
                        h.getAttribute("data-column-name") ||
                        h.getAttribute("aria-label");
                    // Fallback au contenu texte nettoyé
                    if (!text) {
                        text =
                            ((_a = h.querySelector(".header-text, .column-name")) === null || _a === void 0 ? void 0 : _a.textContent) ||
                                h.textContent;
                        // Nettoyer le texte des suffixes de tri
                        text = text === null || text === void 0 ? void 0 : text.replace(/Tri (croissant|décroissant)/gi, "").trim();
                    }
                    text = (_b = text === null || text === void 0 ? void 0 : text.trim()) !== null && _b !== void 0 ? _b : "";
                    // Filtrer les textes de boutons UI
                    if (text &&
                        text.length < 50 &&
                        !headers.includes(text) &&
                        !isUIButtonText(text)) {
                        headers.push(text);
                    }
                });
                console.log(`[Capture Table ${index + 1}] Esri Table headers: ${headers.join(", ")}`);
            }
            // Extraire les lignes depuis les cellules
            const tableRows = el.querySelectorAll(".esri-feature-table__body tr, " +
                ".table-body-row, " +
                '[class*="table-row"]:not([class*="header"]), ' +
                "tr[data-objectid], " +
                "tr[data-row-index]");
            if (tableRows.length > 0) {
                rows = [];
                tableRows.forEach((row) => {
                    const cells = [];
                    row
                        .querySelectorAll('td, [class*="table-cell"], [class*="cell-content"]')
                        .forEach((cell) => {
                        var _a, _b;
                        const text = (_b = (_a = cell.textContent) === null || _a === void 0 ? void 0 : _a.trim()) !== null && _b !== void 0 ? _b : "";
                        if (text.length < 200) {
                            // Éviter les cellules avec trop de contenu
                            cells.push(text);
                        }
                    });
                    if (cells.length > 0 && cells.some((c) => c !== "")) {
                        rows.push(cells);
                    }
                });
                console.log(`[Capture Table ${index + 1}] Esri Table rows: ${rows.length}`);
            }
        }
    }
    // ═══════════════════════════════════════════════════
    // MÉTHODE 2b: AG-Grid (fallback)
    // ═══════════════════════════════════════════════════
    if (headers.length === 0 || rows.length === 0) {
        const agGrid = el.querySelector(".ag-root, .ag-root-wrapper, [class*='ag-theme']");
        if (agGrid) {
            console.log(`[Capture Table ${index + 1}] AG-Grid détecté`);
            // En-têtes AG-Grid
            const headerCells = agGrid.querySelectorAll(".ag-header-cell, .ag-header-cell-label");
            if (headerCells.length > 0) {
                headers = [];
                headerCells.forEach((cell) => {
                    var _a, _b;
                    const text = (_b = (_a = cell.textContent) === null || _a === void 0 ? void 0 : _a.trim()) !== null && _b !== void 0 ? _b : "";
                    if (text && !headers.includes(text)) {
                        headers.push(text);
                    }
                });
                console.log(`[Capture Table ${index + 1}] AG-Grid headers: ${headers.join(", ")}`);
            }
            // Lignes AG-Grid
            const agRows = agGrid.querySelectorAll(".ag-row, [role='row']");
            rows = [];
            agRows.forEach((row) => {
                // Ignorer les lignes d'en-tête
                if (row.classList.contains("ag-header-row"))
                    return;
                const cells = [];
                row
                    .querySelectorAll(".ag-cell, [role='gridcell'], [role='cell']")
                    .forEach((cell) => {
                    var _a, _b;
                    const text = (_b = (_a = cell.textContent) === null || _a === void 0 ? void 0 : _a.trim()) !== null && _b !== void 0 ? _b : "";
                    cells.push(text);
                });
                if (cells.length > 0 && cells.some((c) => c !== "")) {
                    rows.push(cells);
                }
            });
            console.log(`[Capture Table ${index + 1}] AG-Grid rows: ${rows.length}`);
        }
    }
    // ═══════════════════════════════════════════════════
    // MÉTHODE 3: Grille ARIA (role="grid")
    // ═══════════════════════════════════════════════════
    if (headers.length === 0 || rows.length === 0) {
        const ariaGrid = el.querySelector('[role="grid"], [role="table"]');
        if (ariaGrid) {
            console.log(`[Capture Table ${index + 1}] Grille ARIA détectée`);
            // En-têtes ARIA
            const ariaHeaders = ariaGrid.querySelectorAll('[role="columnheader"]');
            if (ariaHeaders.length > 0) {
                headers = [];
                ariaHeaders.forEach((h) => {
                    var _a, _b;
                    headers.push((_b = (_a = h.textContent) === null || _a === void 0 ? void 0 : _a.trim()) !== null && _b !== void 0 ? _b : "");
                });
            }
            // Lignes ARIA
            const ariaRows = ariaGrid.querySelectorAll('[role="row"]');
            rows = [];
            ariaRows.forEach((row, idx) => {
                if (idx === 0 && ariaHeaders.length > 0)
                    return; // Skip header row
                const cells = [];
                row
                    .querySelectorAll('[role="gridcell"], [role="cell"]')
                    .forEach((cell) => {
                    var _a, _b;
                    cells.push((_b = (_a = cell.textContent) === null || _a === void 0 ? void 0 : _a.trim()) !== null && _b !== void 0 ? _b : "");
                });
                if (cells.length > 0)
                    rows.push(cells);
            });
        }
    }
    // ═══════════════════════════════════════════════════
    // MÉTHODE 4: Scan intelligent du DOM (fallback amélioré)
    // ═══════════════════════════════════════════════════
    if (headers.length === 0 || rows.length === 0) {
        console.log(`[Capture Table ${index + 1}] Scan intelligent du DOM...`);
        // Chercher les éléments avec data-field ou data-column (plus fiable que le texte)
        const fieldElements = el.querySelectorAll("[data-field], [data-column], [data-column-id], [data-column-name]");
        // Collecter les noms de champs depuis les attributs data-*
        const candidateHeaders = [];
        fieldElements.forEach((elem) => {
            const fieldName = elem.getAttribute("data-field") ||
                elem.getAttribute("data-column") ||
                elem.getAttribute("data-column-id") ||
                elem.getAttribute("data-column-name");
            if (fieldName && fieldName.length > 0 && fieldName.length < 50) {
                if (!candidateHeaders.includes(fieldName) &&
                    !isUIButtonText(fieldName)) {
                    candidateHeaders.push(fieldName);
                }
            }
        });
        // Si pas trouvé via data-*, chercher dans les éléments de type header
        if (candidateHeaders.length < 2) {
            const headerCells = el.querySelectorAll('[role="columnheader"], th, [class*="column-header"]:not(button)');
            headerCells.forEach((cell) => {
                var _a;
                let text = ((_a = cell.textContent) === null || _a === void 0 ? void 0 : _a.trim()) || "";
                // Nettoyer des suffixes de tri
                text = text.replace(/Tri (croissant|décroissant)/gi, "").trim();
                if (text &&
                    text.length > 2 &&
                    text.length < 50 &&
                    !candidateHeaders.includes(text) &&
                    !isUIButtonText(text)) {
                    candidateHeaders.push(text);
                }
            });
        }
        // Si on a trouvé des candidats header valides
        if (candidateHeaders.length >= 2) {
            headers = candidateHeaders;
            console.log(`[Capture Table ${index + 1}] Headers trouvés via scan: ${headers.join(", ")}`);
        }
        // Chercher les lignes de données
        const allRows = el.querySelectorAll('tr, [class*="row"]:not([class*="header"]), ' +
            '[class*="record"], [class*="item"]');
        if (allRows.length > 1 && rows.length === 0) {
            rows = [];
            allRows.forEach((rowEl, idx) => {
                // Ignorer si c'est probablement un header
                if (rowEl.classList.toString().includes("header"))
                    return;
                const cells = [];
                // Chercher les cellules dans cette ligne
                const cellElements = rowEl.querySelectorAll('td, [class*="cell"], [class*="value"], span:not(:empty)');
                cellElements.forEach((cellEl) => {
                    var _a, _b;
                    const text = (_b = (_a = cellEl.textContent) === null || _a === void 0 ? void 0 : _a.trim()) !== null && _b !== void 0 ? _b : "";
                    // Filtrer les textes vides ou trop longs
                    if (text && text.length < 150 && text.length > 0) {
                        // Éviter les doublons consécutifs (enfants imbriqués)
                        if (cells.length === 0 || cells[cells.length - 1] !== text) {
                            cells.push(text);
                        }
                    }
                });
                // Si on a des cellules et pas trop peu
                if (cells.length >= 2) {
                    rows.push(cells);
                }
            });
        }
        // Dernière tentative: structure de divs répétitive
        if (rows.length === 0) {
            const listItems = el.querySelectorAll('[class*="row"], [class*="item"], [class*="record"]');
            if (listItems.length > 2) {
                console.log(`[Capture Table ${index + 1}] Structure div répétitive: ${listItems.length} éléments`);
                rows = [];
                listItems.forEach((item) => {
                    const cells = [];
                    const textNodes = item.querySelectorAll("span, div, p, label");
                    textNodes.forEach((node) => {
                        var _a, _b;
                        const text = (_b = (_a = node.textContent) === null || _a === void 0 ? void 0 : _a.trim()) !== null && _b !== void 0 ? _b : "";
                        if (text && text.length < 100 && text.length > 0) {
                            if (cells.length === 0 || cells[cells.length - 1] !== text) {
                                cells.push(text);
                            }
                        }
                    });
                    if (cells.length > 0)
                        rows.push(cells);
                });
            }
        }
        // Générer des headers génériques seulement si vraiment nécessaire
        if (rows.length > 0 && headers.length === 0) {
            const maxCols = Math.max(...rows.map((r) => r.length));
            headers = Array.from({ length: maxCols }, (_, i) => `Colonne ${i + 1}`);
            console.log(`[Capture Table ${index + 1}] Headers génériques générés`);
        }
    }
    // ═══════════════════════════════════════════════════
    // Récupérer le titre
    // ═══════════════════════════════════════════════════
    const titleEl = el.querySelector('.widget-header, .widget-title, h3, h4, [class*="title"], [class*="header-text"]');
    if (titleEl) {
        title = ((_a = titleEl.textContent) === null || _a === void 0 ? void 0 : _a.trim()) || title;
    }
    // ═══════════════════════════════════════════════════
    // EXTRACTION DYNAMIQUE DES RÉFÉRENCES DataSource
    // Utilise DataSourceManager pour obtenir les URLs automatiquement
    // ═══════════════════════════════════════════════════
    let layerUrl;
    let whereClause;
    let outFields;
    let dataSourceId;
    // Récupérer le widgetId
    const widgetId = el.getAttribute("data-widgetid") ||
        ((_b = el.closest("[data-widgetid]")) === null || _b === void 0 ? void 0 : _b.getAttribute("data-widgetid"));
    if (widgetId) {
        console.log(`[Capture Table ${index + 1}] Widget ID: ${widgetId}`);
        // DEBUG: Afficher la config complete du widget Table
        if (DEBUG)
            (0,_data_source_helper__WEBPACK_IMPORTED_MODULE_0__.debugTableWidgetConfig)(widgetId);
        try {
            // Obtenir l'appConfig depuis le store Redux ExB
            let appConfig = null;
            // Essayer plusieurs sources pour l'appConfig
            const appStore = window._appStore ||
                window.jimuStore ||
                ((_d = (_c = window).getAppStore) === null || _d === void 0 ? void 0 : _d.call(_c));
            if (appStore === null || appStore === void 0 ? void 0 : appStore.getState) {
                const state = appStore.getState();
                appConfig = ((_e = state === null || state === void 0 ? void 0 : state.appStateInBuilder) === null || _e === void 0 ? void 0 : _e.appConfig) || (state === null || state === void 0 ? void 0 : state.appConfig);
            }
            // Fallback: sources globales
            if (!appConfig) {
                appConfig =
                    window.__appState ||
                        ((_f = window.jimuConfig) === null || _f === void 0 ? void 0 : _f.appConfig) ||
                        ((_g = window._builderState) === null || _g === void 0 ? void 0 : _g.appConfig);
            }
            console.log(`[Capture Table ${index + 1}] AppConfig trouvé: ${!!appConfig}`);
            if (appConfig) {
                const widgetJson = (_h = appConfig === null || appConfig === void 0 ? void 0 : appConfig.widgets) === null || _h === void 0 ? void 0 : _h[widgetId];
                if (widgetJson) {
                    // Récupérer les DataSources utilisés par ce widget
                    const useDataSources = widgetJson.useDataSources || [];
                    console.log(`[Capture Table ${index + 1}] UseDataSources: ${useDataSources.length}`);
                    if (useDataSources.length > 0) {
                        const ds = useDataSources[0];
                        dataSourceId = ds.dataSourceId || ds.id;
                        console.log(`[Capture Table ${index + 1}] DataSource ID: ${dataSourceId}`);
                        // ═══════════════════════════════════════════════════
                        // MÉTHODE PRIORITAIRE: Utiliser DataSourceManager
                        // ═══════════════════════════════════════════════════
                        if (dataSourceId) {
                            const urlFromManager = (0,_data_source_helper__WEBPACK_IMPORTED_MODULE_0__.getLayerUrlFromDataSource)(dataSourceId);
                            if (urlFromManager) {
                                layerUrl = urlFromManager;
                                console.log(`[Capture Table ${index + 1}] URL via DataSourceManager: ${layerUrl}`);
                            }
                            // ═══════════════════════════════════════════════════
                            // RÉCUPÉRER LE FILTRE RUNTIME DU DATASOURCE
                            // C'est le vrai filtre utilisé dans la table ExB
                            // On passe widgetId pour chercher aussi dans la config du widget
                            // ═══════════════════════════════════════════════════
                            const runtimeFilter = (0,_data_source_helper__WEBPACK_IMPORTED_MODULE_0__.getFilterFromDataSource)(dataSourceId, widgetId);
                            if (runtimeFilter && runtimeFilter !== "1=1") {
                                whereClause = runtimeFilter;
                                console.log(`[Capture Table ${index + 1}] WHERE via DataSourceManager: ${whereClause}`);
                            }
                        }
                        // Fallback: chercher dans la config des dataSources
                        if (!layerUrl) {
                            const dataSourcesConfig = appConfig === null || appConfig === void 0 ? void 0 : appConfig.dataSources;
                            if (dataSourcesConfig && dataSourceId) {
                                const dsConfig = dataSourcesConfig[dataSourceId];
                                if (dsConfig) {
                                    layerUrl = dsConfig.url || dsConfig.portalUrl;
                                    if (dsConfig.layerId !== undefined && layerUrl) {
                                        // Ne pas ajouter le layerId si déjà présent
                                        if (!layerUrl.match(/\/\d+$/)) {
                                            layerUrl = `${layerUrl}/${dsConfig.layerId}`;
                                        }
                                    }
                                    console.log(`[Capture Table ${index + 1}] URL via config: ${layerUrl}`);
                                }
                            }
                        }
                    }
                    // Récupérer le filtre SQL si présent (fallback si pas trouvé via runtime)
                    if (!whereClause) {
                        const filterConfig = ((_j = widgetJson.config) === null || _j === void 0 ? void 0 : _j.sqlExpression) ||
                            ((_l = (_k = widgetJson.config) === null || _k === void 0 ? void 0 : _k.filter) === null || _l === void 0 ? void 0 : _l.where) ||
                            ((_o = (_m = widgetJson.config) === null || _m === void 0 ? void 0 : _m.filter) === null || _o === void 0 ? void 0 : _o.sql);
                        if (filterConfig) {
                            whereClause =
                                typeof filterConfig === "string"
                                    ? filterConfig
                                    : filterConfig.sql || filterConfig.clause;
                            console.log(`[Capture Table ${index + 1}] Where clause (from config): ${whereClause}`);
                        }
                    }
                    // Récupérer les champs à afficher
                    // Le widget Table d'ExB stocke les colonnes dans plusieurs endroits possibles
                    console.log(`[Capture Table ${index + 1}] Config keys:`, Object.keys(widgetJson.config || {}));
                    let visibleFields = [];
                    // ═══════════════════════════════════════════════════
                    // MÉTHODE PRINCIPALE: layersConfig (tableau OU objet) -> tableFields ou allFields
                    // ExB v1.17+ stocke layersConfig comme un tableau d'éléments
                    // Chaque élément a: useDataSource.dataSourceId, tableFields (optionnel), allFields
                    // ═══════════════════════════════════════════════════
                    // Champs système ArcGIS à toujours exclure
                    const SYSTEM_FIELDS = new Set([
                        "objectid", "globalid", "created_user", "created_date",
                        "last_edited_user", "last_edited_date", "last_edited_date_",
                        "shape", "shape_length", "shape_area",
                    ]);
                    if (dataSourceId && ((_p = widgetJson.config) === null || _p === void 0 ? void 0 : _p.layersConfig)) {
                        const layersConfigRaw = widgetJson.config.layersConfig;
                        const mainDsId = (_q = useDataSources[0]) === null || _q === void 0 ? void 0 : _q.mainDataSourceId;
                        // Normaliser: transformer objet ou tableau en tableau d'éléments
                        let layersConfigArray = [];
                        if (Array.isArray(layersConfigRaw)) {
                            // ExB v1.17+: layersConfig est un tableau
                            layersConfigArray = layersConfigRaw;
                            console.log(`[Capture Table ${index + 1}] layersConfig est un tableau: ${layersConfigArray.length} éléments`);
                        }
                        else if (typeof layersConfigRaw === "object") {
                            // Ancien format: objet keyed par dataSourceId
                            layersConfigArray = Object.values(layersConfigRaw);
                            console.log(`[Capture Table ${index + 1}] layersConfig est un objet: ${layersConfigArray.length} entrées`);
                        }
                        // Trouver l'élément correspondant à notre dataSource
                        let matchedLayerConfig = null;
                        for (const entry of layersConfigArray) {
                            const entryDsId = ((_r = entry === null || entry === void 0 ? void 0 : entry.useDataSource) === null || _r === void 0 ? void 0 : _r.dataSourceId) || (entry === null || entry === void 0 ? void 0 : entry.id) || "";
                            const entryMainId = ((_s = entry === null || entry === void 0 ? void 0 : entry.useDataSource) === null || _s === void 0 ? void 0 : _s.mainDataSourceId) || "";
                            if (entryDsId === dataSourceId ||
                                entryMainId === mainDsId ||
                                entryDsId === dataSourceId.replace(/-dataView_\w+$/, "") ||
                                entryMainId === dataSourceId.replace(/-dataView_\w+$/, "")) {
                                matchedLayerConfig = entry;
                                console.log(`[Capture Table ${index + 1}] Élément layersConfig trouvé via useDataSource.dataSourceId: ${entryDsId}`);
                                break;
                            }
                        }
                        // Fallback: premier élément si un seul
                        if (!matchedLayerConfig && layersConfigArray.length === 1) {
                            matchedLayerConfig = layersConfigArray[0];
                            console.log(`[Capture Table ${index + 1}] Utilisation du premier élément layersConfig (seul disponible)`);
                        }
                        if (matchedLayerConfig) {
                            // Priorité 1: tableFields (colonnes configurées explicitement)
                            if (matchedLayerConfig.tableFields && Array.isArray(matchedLayerConfig.tableFields)) {
                                const tableFields = matchedLayerConfig.tableFields;
                                visibleFields = tableFields
                                    .filter((f) => f.visible !== false)
                                    .map((f) => f.jimuName || f.name || f.fieldName)
                                    .filter((n) => n && !SYSTEM_FIELDS.has(n.toLowerCase()));
                                console.log(`[Capture Table ${index + 1}] Colonnes via tableFields (${tableFields.length}→${visibleFields.length} visibles): ${visibleFields.join(", ")}`);
                            }
                            // Priorité 2: allFields (toutes les colonnes) → filtrer les champs système
                            if (visibleFields.length === 0 && matchedLayerConfig.allFields && Array.isArray(matchedLayerConfig.allFields)) {
                                const allFields = matchedLayerConfig.allFields;
                                visibleFields = allFields
                                    .filter((f) => f.visible !== false)
                                    .map((f) => f.jimuName || f.name || f.fieldName)
                                    .filter((n) => n && !SYSTEM_FIELDS.has(n.toLowerCase()));
                                console.log(`[Capture Table ${index + 1}] Colonnes via allFields (${allFields.length}→${visibleFields.length} après filtre système): ${visibleFields.join(", ")}`);
                            }
                        }
                    }
                    // Méthode 2: tableFields au niveau config (fallback)
                    // Structure: [{jimuName: "field1", visible: true}, {jimuName: "field2", visible: false}, ...]
                    if (visibleFields.length === 0 &&
                        ((_t = widgetJson.config) === null || _t === void 0 ? void 0 : _t.tableFields) &&
                        Array.isArray(widgetJson.config.tableFields)) {
                        const tableFields = widgetJson.config.tableFields;
                        console.log(`[Capture Table ${index + 1}] config.tableFields trouvés: ${tableFields.length}`);
                        visibleFields = tableFields
                            .filter((f) => f.visible === true)
                            .map((f) => f.jimuName || f.name || f.fieldName)
                            .filter(Boolean);
                        console.log(`[Capture Table ${index + 1}] Colonnes visibles (config.tableFields): ${visibleFields.join(", ")}`);
                    }
                    // Méthode 3: columnsConfig
                    if (visibleFields.length === 0 && ((_u = widgetJson.config) === null || _u === void 0 ? void 0 : _u.columnsConfig)) {
                        const columnsConfig = widgetJson.config.columnsConfig;
                        console.log(`[Capture Table ${index + 1}] columnsConfig:`, JSON.stringify(columnsConfig));
                        visibleFields = Object.entries(columnsConfig)
                            .filter(([_, cfg]) => cfg.visible !== false)
                            .map(([fieldName, _]) => fieldName);
                    }
                    // Méthode 3: columns array
                    if (visibleFields.length === 0 &&
                        ((_v = widgetJson.config) === null || _v === void 0 ? void 0 : _v.columns) &&
                        Array.isArray(widgetJson.config.columns)) {
                        visibleFields = widgetJson.config.columns
                            .filter((c) => c.visible !== false)
                            .map((c) => c.name || c.fieldName || c.jimuName)
                            .filter(Boolean);
                    }
                    // Méthode 4: visibleFields ou displayFields direct
                    if (visibleFields.length === 0) {
                        visibleFields =
                            ((_w = widgetJson.config) === null || _w === void 0 ? void 0 : _w.visibleFields) ||
                                ((_x = widgetJson.config) === null || _x === void 0 ? void 0 : _x.displayFields) ||
                                [];
                    }
                    // Méthode 5: Extraire depuis useDataSources[].fields
                    if (visibleFields.length === 0 && useDataSources.length > 0) {
                        const dsFields = useDataSources[0].fields;
                        if (dsFields && Array.isArray(dsFields)) {
                            visibleFields = dsFields;
                            console.log(`[Capture Table ${index + 1}] Champs depuis useDataSources.fields: ${visibleFields.join(", ")}`);
                        }
                    }
                    if (visibleFields.length > 0) {
                        outFields = visibleFields.join(",");
                        console.log(`[Capture Table ${index + 1}] Out fields FINAL: ${outFields}`);
                    }
                    else {
                        console.log(`[Capture Table ${index + 1}] ⚠️ Aucune config de colonnes trouvée`);
                    }
                }
            }
        }
        catch (err) {
            console.warn(`[Capture Table ${index + 1}] Erreur extraction DataSource:`, err);
        }
    }
    // Méthode 2: Chercher l'URL dans les attributs data-* du DOM
    if (!layerUrl) {
        const urlAttr = el.getAttribute("data-layer-url") ||
            el.getAttribute("data-service-url") ||
            ((_y = el.querySelector("[data-layer-url]")) === null || _y === void 0 ? void 0 : _y.getAttribute("data-layer-url"));
        if (urlAttr) {
            layerUrl = urlAttr;
            console.log(`[Capture Table ${index + 1}] Layer URL (from DOM): ${layerUrl}`);
        }
    }
    console.log(`[Capture Table ${index + 1}] Résultat: ${headers.length} colonnes, ${rows.length} lignes`);
    console.log(`[Capture Table ${index + 1}] Headers: ${headers.slice(0, 5).join(" | ")}${headers.length > 5 ? "..." : ""}`);
    if (layerUrl) {
        console.log(`[Capture Table ${index + 1}] Mode: Query Feature Layer disponible`);
    }
    if (headers.length === 0 && rows.length === 0) {
        console.log(`[Capture Table ${index + 1}] Aucune donnée extraite`);
        return null;
    }
    // ═══════════════════════════════════════════════════
    // FALLBACK: si aucune config de colonnes trouvée, utiliser "*"
    // NE PAS utiliser les headers DOM comme outFields : les en-têtes affichés
    // sont des labels (ex: "Région", "Année") et non des noms de champs
    // techniques (ex: "nomregion", "annee"). Utiliser "*" retourne tous les
    // champs et laisse le serveur faire la sélection.
    // ═══════════════════════════════════════════════════
    if (!outFields) {
        outFields = "*";
        console.log(`[Capture Table ${index + 1}] outFields fallback → "*" (aucune config de colonnes trouvée)`);
    }
    return {
        title,
        headers,
        rows,
        // Nouvelles propriétés pour query directe
        layerUrl,
        whereClause,
        outFields,
        dataSourceId,
        widgetId: widgetId !== null && widgetId !== void 0 ? widgetId : undefined,
    };
}
// ═══════════════════════════════════════════════════════
//  CAPTURE INDICATEURS
// ═══════════════════════════════════════════════════════
function extractIndicatorValue(el) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    // Chercher la valeur (grand nombre affiché)
    const valueEl = el.querySelector('.indicator-value, .number-value, [class*="value"], [class*="number"]');
    if (valueEl == null)
        return null;
    const value = (_b = (_a = valueEl.textContent) === null || _a === void 0 ? void 0 : _a.trim()) !== null && _b !== void 0 ? _b : "";
    if (value === "")
        return null;
    // Titre
    const titleEl = el.querySelector('.indicator-title, .widget-header, [class*="title"], [class*="label"]');
    const title = (_d = (_c = titleEl === null || titleEl === void 0 ? void 0 : titleEl.textContent) === null || _c === void 0 ? void 0 : _c.trim()) !== null && _d !== void 0 ? _d : "Indicateur";
    // Tendance
    const trendEl = el.querySelector('.indicator-trend, [class*="trend"], [class*="change"]');
    const trend = (_f = (_e = trendEl === null || trendEl === void 0 ? void 0 : trendEl.textContent) === null || _e === void 0 ? void 0 : _e.trim()) !== null && _f !== void 0 ? _f : "";
    // Unité
    const uniteEl = el.querySelector('.indicator-unit, [class*="unit"], [class*="suffix"]');
    const unite = (_h = (_g = uniteEl === null || uniteEl === void 0 ? void 0 : uniteEl.textContent) === null || _g === void 0 ? void 0 : _g.trim()) !== null && _h !== void 0 ? _h : "";
    return { title, value, unite, trend };
}
function captureIndicatorScreenshot(el, options, index) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const html2canvas = yield loadHtml2Canvas();
            const canvas = yield html2canvas(el, {
                scale: options.scale,
                useCORS: true,
                logging: false,
                backgroundColor: "#ffffff",
            });
            return {
                data: canvas.toDataURL("image/png"),
                title: `Indicateur ${index + 1}`,
                type: "indicator",
            };
        }
        catch (_a) {
            return null;
        }
    });
}
// ═══════════════════════════════════════════════════════
//  CAPTURE WIDGETS GÉNÉRIQUES
// ═══════════════════════════════════════════════════════
function captureGenericWidget(el, options, index) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b;
        try {
            const html2canvas = yield loadHtml2Canvas();
            const canvas = yield html2canvas(el, {
                scale: options.scale,
                useCORS: true,
                allowTaint: true,
                logging: false,
                backgroundColor: "#ffffff",
            });
            // Récupérer le titre du widget
            const titleEl = el.querySelector('.widget-header, h3, h4, [class*="title"]');
            const title = (_b = (_a = titleEl === null || titleEl === void 0 ? void 0 : titleEl.textContent) === null || _a === void 0 ? void 0 : _a.trim()) !== null && _b !== void 0 ? _b : `Widget ${index + 1}`;
            return {
                data: canvas.toDataURL("image/png"),
                title,
                type: "widget",
            };
        }
        catch (_c) {
            return null;
        }
    });
}
/**
 * Capture tous les widgets visibles dans l'application ExB
 * @param options Options de capture incluant la liste des widgets sélectionnés
 * @param onProgress Callback de progression
 */
function captureAllWidgets(options, onProgress) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _0, _1, _2, _3, _4, _5, _6, _7, _8, _9, _10, _11, _12, _13, _14, _15, _16, _17, _18, _19, _20, _21, _22, _23, _24;
        console.log("[Capture] ═══════════════════════════════════════");
        console.log("[Capture] Démarrage de la capture...");
        console.log("[Capture] Options:", JSON.stringify({
            scale: options.scale,
            maxWidth: options.maxWidth,
            selectionMode: options.selectionMode,
            selectedWidgetIds: options.selectedWidgetIds,
        }));
        const result = {
            mapImages: [],
            chartImages: [],
            tableData: [],
            indicatorValues: [],
            indicatorScreenshots: [],
            otherWidgets: [],
            mapExtent: null,
            // Nouvelles structures hybrides
            charts: [],
            maps: [],
        };
        // Déterminer les IDs de widgets à capturer
        const selectedIds = options.selectionMode === "selected" && ((_a = options.selectedWidgetIds) === null || _a === void 0 ? void 0 : _a.length)
            ? options.selectedWidgetIds
            : undefined;
        console.log("[Capture] IDs sélectionnés:", selectedIds);
        // Diagnostic DOM
        const allWidgetElements = document.querySelectorAll("[data-widgetid], .jimu-widget");
        console.log("[Capture] Total éléments widget dans le DOM:", allWidgetElements.length);
        allWidgetElements.forEach((el) => {
            var _a;
            const wid = el.getAttribute("data-widgetid");
            const cls = (_a = el.className) === null || _a === void 0 ? void 0 : _a.toString().substring(0, 80);
            const rect = el.getBoundingClientRect();
            console.log(`[Capture]   DOM widget: id=${wid}, class=${cls}, size=${Math.round(rect.width)}x${Math.round(rect.height)}`);
        });
        onProgress === null || onProgress === void 0 ? void 0 : onProgress("Chargement du moteur de capture...", 5);
        yield loadHtml2Canvas();
        yield delay(options.delayMs);
        // ─── Cartes ───
        onProgress === null || onProgress === void 0 ? void 0 : onProgress("Capture des cartes...", 15);
        const mapElements = findWidgetElements("map", selectedIds);
        console.log("[Capture] Cartes trouvées:", mapElements.length);
        for (let i = 0; i < mapElements.length; i++) {
            try {
                console.log(`[Capture]   Carte ${i + 1}: tagName=${mapElements[i].tagName}, id=${mapElements[i].id || "none"}`);
                // ── Étape 1 : extraction config ArcGIS Pro (prioritaire) ──
                let mapConfig = null;
                try {
                    mapConfig = yield extractMapConfigFromExB(mapElements[i], i);
                }
                catch (configErr) {
                    console.warn(`[Capture]   ⚠ Carte ${i + 1} extractMapConfig erreur:`, configErr);
                }
                const hasServerConfig = Boolean((mapConfig === null || mapConfig === void 0 ? void 0 : mapConfig.webMapId) ||
                    ((mapConfig === null || mapConfig === void 0 ? void 0 : mapConfig.layers) && mapConfig.layers.length > 0));
                // ── Étape 2 : capture DOM uniquement si pas de config serveur ──
                let image = {
                    data: "",
                    title: `Carte ${i + 1}`,
                    type: "map",
                };
                let extent = (_b = mapConfig === null || mapConfig === void 0 ? void 0 : mapConfig.extent) !== null && _b !== void 0 ? _b : null;
                if (!hasServerConfig) {
                    console.log(`[Capture]   Carte ${i + 1}: aucune config serveur, capture DOM en fallback`);
                    try {
                        const captured = yield captureMapWidget(mapElements[i], options, i);
                        image = captured.image;
                        if (captured.extent != null)
                            extent = captured.extent;
                    }
                    catch (captureErr) {
                        console.warn(`[Capture]   ⚠ Carte ${i + 1} capture DOM échouée:`, captureErr);
                    }
                }
                else {
                    // L'extent est déjà disponible via extractMapConfigFromExB (JimuMapView)
                    console.log(`[Capture]   ✓ Carte ${i + 1}: config serveur disponible (webMapId=${(_c = mapConfig === null || mapConfig === void 0 ? void 0 : mapConfig.webMapId) !== null && _c !== void 0 ? _c : "non"}, layers=${(_e = (_d = mapConfig === null || mapConfig === void 0 ? void 0 : mapConfig.layers) === null || _d === void 0 ? void 0 : _d.length) !== null && _e !== void 0 ? _e : 0})`);
                }
                // ── Étape 3 : construire CapturedMap ──
                const capturedMap = {
                    image: image.data,
                    title: image.title || `Carte ${i + 1}`,
                    config: mapConfig || undefined,
                    extent: extent || undefined,
                    mode: hasServerConfig ? (image.data ? "both" : "config") : "image",
                };
                // Ajouter à la nouvelle structure hybride
                (_f = result.maps) === null || _f === void 0 ? void 0 : _f.push(capturedMap);
                // Maintenir compatibilité avec l'ancienne structure mapImages
                if (image.data !== "") {
                    result.mapImages.push(image);
                    console.log(`[Capture]   ✓ Carte ${i + 1} capturée: image=${image.data.length} chars, config=${mapConfig ? "oui" : "non"}, mode=${capturedMap.mode}`);
                }
                else if (hasServerConfig) {
                    console.log(`[Capture]   ✓ Carte ${i + 1}: config uniquement (régénération serveur possible)`);
                }
                else {
                    console.log(`[Capture]   ✗ Carte ${i + 1} échec (ni image ni config)`);
                }
                if (extent != null && result.mapExtent == null) {
                    result.mapExtent = extent;
                }
            }
            catch (mapErr) {
                console.error(`[Capture]   ✗ Carte ${i + 1} erreur fatale:`, mapErr);
            }
        }
        // ─── Graphiques (APPROCHE HYBRIDE) ───
        onProgress === null || onProgress === void 0 ? void 0 : onProgress("Capture des graphiques...", 35);
        const chartElements = findWidgetElements("chart", selectedIds);
        console.log("[Capture] Graphiques trouvés:", chartElements.length);
        for (let i = 0; i < chartElements.length; i++) {
            try {
                console.log(`[Capture]   Graphique ${i + 1}: tagName=${chartElements[i].tagName}, id=${chartElements[i].id || "none"}`);
                const chartResult = yield captureChartWidget(chartElements[i], options, i);
                // N'ajouter le graphique que s'il a au moins une image réelle ou une config avec layerUrl
                const hasRealImage = !!chartResult.image && chartResult.image.length > 1000;
                const hasServerConfig = !!(((_g = chartResult.config) === null || _g === void 0 ? void 0 : _g.layerUrl) && ((_h = chartResult.config) === null || _h === void 0 ? void 0 : _h.categoryField));
                const hasLocalData = ((_l = (_k = (_j = chartResult.config) === null || _j === void 0 ? void 0 : _j.data) === null || _k === void 0 ? void 0 : _k.length) !== null && _l !== void 0 ? _l : 0) > 0;
                if (!hasRealImage && !hasServerConfig && !hasLocalData) {
                    console.log(`[Capture]   ✗ Graphique ${i + 1} ignoré (ni image valide, ni config serveur, ni données)`);
                    // NE PAS ajouter dans result.charts
                }
                else {
                    // Ajouter à la nouvelle structure hybride
                    (_m = result.charts) === null || _m === void 0 ? void 0 : _m.push(chartResult);
                    // Maintenir compatibilité avec l'ancienne structure chartImages
                    if (hasRealImage) {
                        result.chartImages.push({
                            data: chartResult.image,
                            title: chartResult.title,
                            type: "chart",
                        });
                        console.log(`[Capture]   ✓ Graphique ${i + 1} capturé: image=${chartResult.image.length} chars, config=${chartResult.config ? "oui" : "non"}, mode=${chartResult.mode}`);
                    }
                    else if (chartResult.config) {
                        result.chartImages.push({
                            data: "",
                            title: chartResult.title,
                            type: "chart",
                        });
                        console.log(`[Capture]   ✓ Graphique ${i + 1}: config uniquement (sera régénéré serveur), type=${chartResult.config.chartType}`);
                    }
                }
            }
            catch (chartErr) {
                console.error(`[Capture]   ✗ Graphique ${i + 1} erreur fatale:`, chartErr);
            }
        }
        // ─── Fallback graphiques : AppConfig (widgets absents du DOM) ───
        // Déclencher si aucun graphique n'a de config serveur exploitable (layerUrl + categoryField)
        const hasChartWithServerConfig = (_o = result.charts) === null || _o === void 0 ? void 0 : _o.some((c) => { var _a, _b; return ((_a = c.config) === null || _a === void 0 ? void 0 : _a.layerUrl) && ((_b = c.config) === null || _b === void 0 ? void 0 : _b.categoryField); });
        if (!hasChartWithServerConfig) {
            // Vider les éventuelles entrées parasites accumulées depuis le DOM CSS fallback
            if (result.charts && result.charts.length > 0) {
                console.log(`[Capture] Réinitialisation de result.charts (${result.charts.length} entrées sans config serveur valide)`);
                result.charts = [];
                result.chartImages = [];
            }
            console.log("[Capture] Aucun graphique DOM valide → fallback AppConfig");
            try {
                const appStore = window._appStore ||
                    window.jimuStore ||
                    ((_q = (_p = window).getAppStore) === null || _q === void 0 ? void 0 : _q.call(_p));
                const appState = (_r = appStore === null || appStore === void 0 ? void 0 : appStore.getState) === null || _r === void 0 ? void 0 : _r.call(appStore);
                const appConfig = ((_s = appState === null || appState === void 0 ? void 0 : appState.appStateInBuilder) === null || _s === void 0 ? void 0 : _s.appConfig) || (appState === null || appState === void 0 ? void 0 : appState.appConfig);
                if (appConfig === null || appConfig === void 0 ? void 0 : appConfig.widgets) {
                    for (const [widgetId, widgetConfig] of Object.entries(appConfig.widgets)) {
                        const widget = widgetConfig;
                        const uri = ((widget === null || widget === void 0 ? void 0 : widget.uri) || "").toLowerCase();
                        if (!uri.includes("chart"))
                            continue;
                        // Respecter la sélection de l'utilisateur :
                        // si selectedIds est défini, n'inclure que les widgets sélectionnés
                        if (selectedIds != null && !selectedIds.includes(widgetId)) {
                            console.log(`[Capture]   Graphique AppConfig '${widgetId}' ignoré (non sélectionné par l'utilisateur)`);
                            continue;
                        }
                        const webChart = ((_t = widget === null || widget === void 0 ? void 0 : widget.config) === null || _t === void 0 ? void 0 : _t.webChart) || {};
                        const firstSeries = (webChart.series || [])[0] || {};
                        const rawChartType = firstSeries.type || webChart.type || "bar";
                        const categoryField = firstSeries.x ||
                            firstSeries.xField ||
                            firstSeries.categoryField ||
                            "";
                        const valueField = firstSeries.y || firstSeries.yField || firstSeries.valueField || "";
                        // Résoudre layerUrl via useDataSources
                        // Les datasources ExB utilisent des IDs composites (ex: "dataSource_23-19cb91dda29-layer-5-dataView_1")
                        // mais appConfig.dataSources n'a que les IDs root ("dataSource_23") avec childDataSourceJsons
                        let layerUrl = "";
                        let whereClause = "";
                        const useDS = (widget === null || widget === void 0 ? void 0 : widget.useDataSources) || [];
                        for (const usedDs of useDS) {
                            const dsId = (usedDs === null || usedDs === void 0 ? void 0 : usedDs.dataSourceId) || (usedDs === null || usedDs === void 0 ? void 0 : usedDs.id);
                            if (!dsId)
                                continue;
                            // Méthode 1: ID direct dans dataSources (cas simple)
                            const dsConfig = (appConfig.dataSources || {})[dsId];
                            if (dsConfig === null || dsConfig === void 0 ? void 0 : dsConfig.url) {
                                layerUrl = dsConfig.url;
                                if (dsConfig.layerId !== undefined && !/\/\d+$/.test(layerUrl)) {
                                    layerUrl += `/${dsConfig.layerId}`;
                                }
                                break;
                            }
                            // Méthode 2: Chercher dans childDataSourceJsons du root datasource
                            // ID composite: "dataSource_23-19cb91dda29-layer-5[-dataView_N]"
                            const rootDsId = usedDs === null || usedDs === void 0 ? void 0 : usedDs.rootDataSourceId;
                            const mainDsId = (usedDs === null || usedDs === void 0 ? void 0 : usedDs.mainDataSourceId) || dsId.replace(/-dataView_\w+$/, "");
                            if (rootDsId && mainDsId) {
                                const rootDsConfig = (appConfig.dataSources || {})[rootDsId];
                                if (rootDsConfig === null || rootDsConfig === void 0 ? void 0 : rootDsConfig.childDataSourceJsons) {
                                    const childKey = mainDsId.startsWith(rootDsId + "-")
                                        ? mainDsId.slice(rootDsId.length + 1)
                                        : mainDsId;
                                    const childConfig = rootDsConfig.childDataSourceJsons[childKey];
                                    if (childConfig === null || childConfig === void 0 ? void 0 : childConfig.url) {
                                        layerUrl = childConfig.url;
                                        if (childConfig.layerId !== undefined && !/\/\d+$/.test(layerUrl)) {
                                            layerUrl += `/${childConfig.layerId}`;
                                        }
                                        // Extraire aussi le WHERE du dataView si applicable
                                        const dvId = usedDs === null || usedDs === void 0 ? void 0 : usedDs.dataViewId;
                                        if (dvId && ((_w = (_v = (_u = childConfig.dataViews) === null || _u === void 0 ? void 0 : _u[dvId]) === null || _v === void 0 ? void 0 : _v.where) === null || _w === void 0 ? void 0 : _w.sql)) {
                                            whereClause = childConfig.dataViews[dvId].where.sql;
                                        }
                                        else if ((_y = (_x = childConfig.query) === null || _x === void 0 ? void 0 : _x.where) === null || _y === void 0 ? void 0 : _y.sql) {
                                            whereClause = childConfig.query.where.sql;
                                        }
                                        console.log(`[Capture]   layerUrl résolu via childDataSourceJsons: ${layerUrl.slice(0, 80)}`);
                                        if (whereClause)
                                            console.log(`[Capture]   whereClause: ${whereClause.slice(0, 80)}`);
                                        break;
                                    }
                                }
                            }
                        }
                        // ── WHERE runtime via DataSourceManager ──────────────────────────
                        // Appel identique à la méthode utilisée pour les tables.
                        // getFilterFromDataSource lit getCurrentQueryParams() sur le DS actif
                        // → inclut le filtre data-view ET les filtres runtime (widget filtre,
                        //   idindicateur, nomindicateur, etc.) actuellement appliqués dans ExB.
                        const chartDsId = (((_z = useDS[0]) === null || _z === void 0 ? void 0 : _z.dataSourceId) || ((_0 = useDS[0]) === null || _0 === void 0 ? void 0 : _0.id));
                        let runtimeWhere = chartDsId
                            ? (0,_data_source_helper__WEBPACK_IMPORTED_MODULE_0__.getFilterFromDataSource)(chartDsId, widgetId)
                            : "";
                        console.log(`[Capture]   [Chart WHERE] dsId=${chartDsId} runtimeWhere=${(runtimeWhere || "").slice(0, 100)}`);
                        // Si le runtime renvoie "1=1" (DS non encore instancié), construire
                        // le WHERE depuis l'appConfig statique (dataView + widget filtre).
                        if (!runtimeWhere || runtimeWhere === "1=1") {
                            runtimeWhere = whereClause || "";
                            if (whereClause) {
                                console.log(`[Capture]   [Chart WHERE] fallback dataView: ${whereClause.slice(0, 80)}`);
                            }
                            // ── Chercher le filtre widget (sqlExprObj.sql) qui cible ce DS ──
                            // Les charts non-instanciés (pages masquées) n'ont pas getCurrentQueryParams ;
                            // leur filtre nomindicateur est stocké dans le widget Filtre de l'appConfig.
                            if (chartDsId && (appConfig === null || appConfig === void 0 ? void 0 : appConfig.widgets)) {
                                for (const [, fwRaw] of Object.entries(appConfig.widgets)) {
                                    const fw = fwRaw;
                                    if (!((fw === null || fw === void 0 ? void 0 : fw.uri) || "").toLowerCase().includes("filter"))
                                        continue;
                                    for (const item of (((_1 = fw === null || fw === void 0 ? void 0 : fw.config) === null || _1 === void 0 ? void 0 : _1.filterItems) || [])) {
                                        const matchDs = ((item === null || item === void 0 ? void 0 : item.useDataSources) || []).find((ds) => (ds === null || ds === void 0 ? void 0 : ds.dataSourceId) === chartDsId);
                                        if (!matchDs)
                                            continue;
                                        // sqlExprObj (filtre SINGLE) ou sqlExprObjForGroup (filtre GROUP)
                                        const filterSql = ((_2 = item === null || item === void 0 ? void 0 : item.sqlExprObj) === null || _2 === void 0 ? void 0 : _2.sql) ||
                                            ((_4 = (_3 = ((item === null || item === void 0 ? void 0 : item.sqlExprObjForGroup) || []).find((g) => (g === null || g === void 0 ? void 0 : g.dataSourceId) === chartDsId && (g === null || g === void 0 ? void 0 : g.clause))) === null || _3 === void 0 ? void 0 : _3.clause) === null || _4 === void 0 ? void 0 : _4.sql) ||
                                            "";
                                        if (filterSql && filterSql !== "1=1") {
                                            runtimeWhere = runtimeWhere
                                                ? `(${runtimeWhere}) AND (${filterSql})`
                                                : filterSql;
                                            console.log(`[Capture]   [Chart WHERE] filtre widget statique: ${filterSql.slice(0, 100)}`);
                                        }
                                        break; // un seul filtre par chart DS
                                    }
                                }
                            }
                        }
                        // WHERE propre au widget chart (sqlExpression, filter, etc.)
                        const chartWhere = ((_6 = (_5 = webChart === null || webChart === void 0 ? void 0 : webChart.dataSet) === null || _5 === void 0 ? void 0 : _5.query) === null || _6 === void 0 ? void 0 : _6.where) ||
                            ((_7 = webChart === null || webChart === void 0 ? void 0 : webChart.query) === null || _7 === void 0 ? void 0 : _7.where) ||
                            ((_9 = (_8 = widget === null || widget === void 0 ? void 0 : widget.config) === null || _8 === void 0 ? void 0 : _8.filter) === null || _9 === void 0 ? void 0 : _9.where) ||
                            ((_11 = (_10 = widget === null || widget === void 0 ? void 0 : widget.config) === null || _10 === void 0 ? void 0 : _10.filter) === null || _11 === void 0 ? void 0 : _11.sql) ||
                            ((_13 = (_12 = widget === null || widget === void 0 ? void 0 : widget.config) === null || _12 === void 0 ? void 0 : _12.sqlExpression) === null || _13 === void 0 ? void 0 : _13.sql) ||
                            ((_14 = widget === null || widget === void 0 ? void 0 : widget.config) === null || _14 === void 0 ? void 0 : _14.sqlExpression) ||
                            "";
                        if (chartWhere) {
                            console.log(`[Capture]   [Chart WHERE] chartWhere: ${chartWhere.slice(0, 80)}`);
                        }
                        // Combiner : runtimeWhere contient déjà dataView + runtime + filtre statique.
                        const whereParts = [];
                        if (runtimeWhere && runtimeWhere !== "1=1")
                            whereParts.push(runtimeWhere);
                        if (chartWhere && chartWhere !== "1=1" && !(runtimeWhere === null || runtimeWhere === void 0 ? void 0 : runtimeWhere.includes(chartWhere))) {
                            whereParts.push(chartWhere);
                        }
                        const combinedWhere = whereParts.length > 0 ? whereParts.join(" AND ") : undefined;
                        console.log(`[Capture]   [Chart WHERE] FINAL: ${(combinedWhere || "1=1").slice(0, 120)}`);
                        // ── Titre dynamique ──────────────────────────────────────────────
                        // ExB stocke le titre du chart dans webChart.title qui peut être :
                        //   - string: "mon titre"
                        //   - objet ExB: { type:"chartText", content:{ text:"mon titre" } }
                        //   - objet simple: { text:"mon titre" }
                        // Priorité: titre webChart > label widget ExB > widgetId
                        const webChartTitle = ((_16 = (_15 = webChart === null || webChart === void 0 ? void 0 : webChart.title) === null || _15 === void 0 ? void 0 : _15.content) === null || _16 === void 0 ? void 0 : _16.text) || // format ExB v1.17+
                            ((_17 = webChart === null || webChart === void 0 ? void 0 : webChart.title) === null || _17 === void 0 ? void 0 : _17.text) || // format simplifié
                            (typeof (webChart === null || webChart === void 0 ? void 0 : webChart.title) === "string" ? webChart.title : "") ||
                            "";
                        // Priorité: customTitle (saisi dans settings) > webChart.title > widget.label > widgetId
                        const customTitleEntry = (_18 = options.selectedWidgets) === null || _18 === void 0 ? void 0 : _18.find((sw) => sw.widgetId === widgetId);
                        const chartTitle = ((_19 = customTitleEntry === null || customTitleEntry === void 0 ? void 0 : customTitleEntry.customTitle) === null || _19 === void 0 ? void 0 : _19.trim()) ||
                            webChartTitle.trim() ||
                            (widget === null || widget === void 0 ? void 0 : widget.label) ||
                            widgetId;
                        console.log(`[Capture]   [Chart TITRE] "${chartTitle}" (source: ${webChartTitle ? "webChart.title" : "widget.label"})`);
                        const config = {
                            chartType: mapExBChartType(rawChartType),
                            title: chartTitle,
                            data: [],
                            xAxisLabel: categoryField,
                            yAxisLabel: valueField,
                            layerUrl,
                            categoryField,
                            valueField,
                            whereClause: combinedWhere,
                        };
                        (_20 = result.charts) === null || _20 === void 0 ? void 0 : _20.push({ title: chartTitle, config, mode: "config" });
                        console.log(`[Capture]   ✓ Chart AppConfig: "${chartTitle}" type=${config.chartType} layerUrl=${layerUrl === null || layerUrl === void 0 ? void 0 : layerUrl.slice(0, 60)} where=${(whereClause === null || whereClause === void 0 ? void 0 : whereClause.slice(0, 40)) || "aucune"}`);
                    }
                    console.log("[Capture] Charts AppConfig trouvés:", ((_21 = result.charts) === null || _21 === void 0 ? void 0 : _21.length) || 0);
                }
            }
            catch (err) {
                console.warn("[Capture] Fallback AppConfig charts erreur:", err);
            }
        }
        // ─── Tableaux ───
        onProgress === null || onProgress === void 0 ? void 0 : onProgress("Extraction des tableaux...", 55);
        const tableElements = findWidgetElements("table", selectedIds);
        console.log("[Capture] Tableaux trouvés:", tableElements.length);
        for (let i = 0; i < tableElements.length; i++) {
            const tableData = extractTableData(tableElements[i], i);
            if (tableData != null) {
                result.tableData.push(tableData);
                console.log(`[Capture]   ✓ Tableau ${i + 1}: ${tableData.headers.length} colonnes, ${tableData.rows.length} lignes`);
            }
        }
        // ─── Fallback tableaux : AppConfig (widgets absents du DOM) ───
        // FIX: déclencher le fallback si:
        //   (a) aucune table trouvée dans le DOM, OU
        //   (b) certaines tables sélectionnées sont absentes du DOM
        {
            // Collecter les widget IDs déjà capturés depuis le DOM
            const capturedWidgetIds = new Set(tableElements
                .map((el) => getWidgetIdFromElement(el))
                .filter(Boolean));
            // Calculer les IDs sélectionnés de type table qui manquent
            let missingSelectedIds;
            if (selectedIds && selectedIds.length > 0) {
                missingSelectedIds = selectedIds.filter((id) => !capturedWidgetIds.has(id));
                if (missingSelectedIds.length > 0) {
                    console.log(`[Capture] ${missingSelectedIds.length} table(s) sélectionnée(s) absente(s) du DOM: ${missingSelectedIds.join(", ")}`);
                }
            }
            const needFallback = result.tableData.length === 0 ||
                (missingSelectedIds && missingSelectedIds.length > 0);
            if (needFallback) {
                const reason = result.tableData.length === 0
                    ? "Aucun tableau DOM"
                    : `${missingSelectedIds.length} table(s) sélectionnée(s) absente(s) du DOM`;
                console.log(`[Capture] ${reason} → fallback AppConfig getAllTableDataSources()`);
                try {
                    // Passer les IDs manquants pour ne récupérer que les tables concernées
                    const dsInfos = (0,_data_source_helper__WEBPACK_IMPORTED_MODULE_0__.getAllTableDataSources)(missingSelectedIds && missingSelectedIds.length > 0
                        ? missingSelectedIds
                        : undefined);
                    console.log("[Capture] AppConfig tables trouvées:", dsInfos.length);
                    for (const dsInfo of dsInfos) {
                        result.tableData.push({
                            title: dsInfo.layerTitle || "Tableau",
                            headers: [],
                            rows: [],
                            layerUrl: dsInfo.layerUrl,
                            whereClause: dsInfo.whereClause || "1=1",
                            dataSourceId: dsInfo.dataSourceId,
                            widgetId: dsInfo.widgetId,
                            outFields: "*",
                        });
                        console.log(`[Capture]   ✓ Table AppConfig: "${dsInfo.layerTitle}" → ${(_22 = dsInfo.layerUrl) === null || _22 === void 0 ? void 0 : _22.slice(0, 60)}`);
                    }
                }
                catch (err) {
                    console.warn("[Capture] Fallback AppConfig tables erreur:", err);
                }
            }
        }
        // ─── Indicateurs ───
        onProgress === null || onProgress === void 0 ? void 0 : onProgress("Capture des indicateurs...", 70);
        const indicatorElements = findWidgetElements("indicator", selectedIds);
        console.log("[Capture] Indicateurs trouvés:", indicatorElements.length);
        for (let i = 0; i < indicatorElements.length; i++) {
            const el = indicatorElements[i];
            // Extraire la valeur
            const indValue = extractIndicatorValue(el);
            if (indValue != null) {
                result.indicatorValues.push(indValue);
                console.log(`[Capture]   ✓ Indicateur ${i + 1}: "${indValue.title}" = ${indValue.value}`);
            }
            // Screenshot
            const screenshot = yield captureIndicatorScreenshot(el, options, i);
            if (screenshot != null) {
                result.indicatorScreenshots.push(screenshot);
            }
        }
        // ─── Autres widgets ───
        onProgress === null || onProgress === void 0 ? void 0 : onProgress("Capture des autres widgets...", 85);
        const allKnown = new Set([
            ...mapElements,
            ...chartElements,
            ...tableElements,
            ...indicatorElements,
        ]);
        const allWidgets = document.querySelectorAll("[data-widgetid], .jimu-widget");
        console.log("[Capture] Total widgets DOM:", allWidgets.length);
        let otherIdx = 0;
        for (const w of allWidgets) {
            if (!allKnown.has(w)) {
                // Si mode sélection, vérifier que ce widget est dans la liste
                if (selectedIds != null && selectedIds.length > 0) {
                    const widgetId = getWidgetIdFromElement(w);
                    if (widgetId == null || !selectedIds.includes(widgetId)) {
                        continue;
                    }
                }
                const rect = w.getBoundingClientRect();
                if (rect.width > 50 && rect.height > 50) {
                    const img = yield captureGenericWidget(w, options, otherIdx);
                    if (img != null) {
                        result.otherWidgets.push(img);
                        otherIdx++;
                    }
                }
            }
        }
        onProgress === null || onProgress === void 0 ? void 0 : onProgress("Capture terminée", 100);
        // Résumé de la capture
        console.log("[Capture] ═══════════════════════════════════════");
        console.log("[Capture] RÉSUMÉ CAPTURE:");
        console.log("[Capture]   - mapImages:", result.mapImages.length);
        console.log("[Capture]   - maps (avec config):", ((_23 = result.maps) === null || _23 === void 0 ? void 0 : _23.length) || 0);
        console.log("[Capture]   - chartImages:", result.chartImages.length);
        console.log("[Capture]   - charts (avec config):", ((_24 = result.charts) === null || _24 === void 0 ? void 0 : _24.length) || 0);
        console.log("[Capture]   - tableData:", result.tableData.length);
        console.log("[Capture]   - indicatorValues:", result.indicatorValues.length);
        console.log("[Capture]   - indicatorScreenshots:", result.indicatorScreenshots.length);
        console.log("[Capture]   - otherWidgets:", result.otherWidgets.length);
        console.log("[Capture]   - mapExtent:", result.mapExtent != null ? "OK" : "null");
        // Détails des configs extraites
        if (result.maps && result.maps.length > 0) {
            console.log("[Capture]   Maps configs:");
            result.maps.forEach((m, i) => {
                console.log(`[Capture]     ${i + 1}. ${m.title}: mode=${m.mode}, config=${m.config ? "oui" : "non"}`);
            });
        }
        if (result.charts && result.charts.length > 0) {
            console.log("[Capture]   Charts configs:");
            result.charts.forEach((c, i) => {
                var _a;
                console.log(`[Capture]     ${i + 1}. ${c.title}: mode=${c.mode}, type=${((_a = c.config) === null || _a === void 0 ? void 0 : _a.chartType) || "unknown"}`);
            });
        }
        console.log("[Capture] ═══════════════════════════════════════");
        return result;
    });
}
/**
 * Capture uniquement un widget par son ID
 */
function captureSingleWidget(widgetId, options) {
    return __awaiter(this, void 0, void 0, function* () {
        const el = document.querySelector(`[data-widgetid="${widgetId}"]`);
        if (el == null)
            return null;
        return yield captureGenericWidget(el, options, 0);
    });
}


/***/ }),

/***/ "./your-extensions/widgets/export-pdf-widget/src/runtime/utils/data-source-helper.ts":
/*!*******************************************************************************************!*\
  !*** ./your-extensions/widgets/export-pdf-widget/src/runtime/utils/data-source-helper.ts ***!
  \*******************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   debugTableWidgetConfig: () => (/* binding */ debugTableWidgetConfig),
/* harmony export */   getAllTableDataSources: () => (/* binding */ getAllTableDataSources),
/* harmony export */   getAuthToken: () => (/* binding */ getAuthToken),
/* harmony export */   getFilterFromDataSource: () => (/* binding */ getFilterFromDataSource),
/* harmony export */   getLayerUrlFromDataSource: () => (/* binding */ getLayerUrlFromDataSource),
/* harmony export */   getTokenForUrl: () => (/* binding */ getTokenForUrl)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/**
 * data-source-helper.ts
 * VERSION: 2.0 - Support DataSource composite et debug amélioré
 *
 * Utilitaires pour la gestion dynamique des DataSources et tokens dans ExB.
 * Permet de récupérer automatiquement:
 *   - Les URLs des Feature Layers depuis les widgets Table
 *   - Le token d'authentification de l'utilisateur connecté
 *
 * Note: Les imports jimu-core sont résolus au runtime par ExB
 */
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
// @ts-ignore - Module disponible au runtime ExB

// Mettre à true uniquement pour déboguer en développement
const DEBUG = true;
/**
 * Récupère le token d'authentification de l'utilisateur connecté.
 * Essaie plusieurs méthodes pour obtenir le token valide.
 */
function getAuthToken() {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b, _c;
        let token = "";
        // Méthode 1: SessionManager (principal)
        try {
            const sessionManager = jimu_core__WEBPACK_IMPORTED_MODULE_0__.SessionManager.getInstance();
            const session = (_a = sessionManager === null || sessionManager === void 0 ? void 0 : sessionManager.getMainSession) === null || _a === void 0 ? void 0 : _a.call(sessionManager);
            if (session === null || session === void 0 ? void 0 : session.token) {
                token = session.token;
                DEBUG &&
                    console.log("[DataSourceHelper] Token récupéré via SessionManager");
                return token;
            }
        }
        catch (e) {
            DEBUG &&
                console.log("[DataSourceHelper] SessionManager non disponible:", e);
        }
        // Méthode 2: PortalUser depuis le store Redux
        try {
            const state = (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.getAppStore)().getState();
            const portalUser = state === null || state === void 0 ? void 0 : state.portalUser;
            if (portalUser === null || portalUser === void 0 ? void 0 : portalUser.token) {
                token = portalUser.token;
                DEBUG && console.log("[DataSourceHelper] Token récupéré via portalUser");
                return token;
            }
        }
        catch (e) {
            DEBUG && console.log("[DataSourceHelper] Store non disponible:", e);
        }
        // Méthode 3: Credential manager (esri-loader)
        try {
            const esriId = (_c = (_b = window).require) === null || _c === void 0 ? void 0 : _c.call(_b, "esri/identity/IdentityManager");
            if (esriId) {
                const credentials = esriId.credentials || [];
                for (const cred of credentials) {
                    if (cred.token) {
                        token = cred.token;
                        DEBUG &&
                            console.log("[DataSourceHelper] Token récupéré via IdentityManager");
                        return token;
                    }
                }
            }
        }
        catch (e) {
            DEBUG &&
                console.log("[DataSourceHelper] IdentityManager non disponible:", e);
        }
        // Méthode 4: Chercher dans le DOM (token parfois stocké dans data-attributes)
        try {
            const tokenEl = document.querySelector("[data-token]");
            if (tokenEl) {
                token = tokenEl.getAttribute("data-token") || "";
                if (token) {
                    DEBUG && console.log("[DataSourceHelper] Token récupéré via DOM");
                    return token;
                }
            }
        }
        catch (e) {
            // Ignore
        }
        // Méthode 5: window._esriCredential ou similaire
        try {
            const win = window;
            const possibleTokens = [
                win._esriToken,
                win.__ARCGIS_TOKEN__,
                win.esriToken,
                win.portalToken,
            ];
            for (const t of possibleTokens) {
                if (t && typeof t === "string") {
                    token = t;
                    DEBUG &&
                        console.log("[DataSourceHelper] Token récupéré via window global");
                    return token;
                }
            }
        }
        catch (e) {
            // Ignore
        }
        console.warn("[DataSourceHelper] Aucun token trouvé");
        return token;
    });
}
/**
 * Fonction de débogage: affiche toute la config d'un widget Table et son DataSource
 * Utile pour trouver où le filtre est stocké
 */
function debugTableWidgetConfig(widgetId) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o;
    if (!DEBUG)
        return;
    try {
        const state = (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.getAppStore)().getState();
        const appConfig = ((_a = state === null || state === void 0 ? void 0 : state.appStateInBuilder) === null || _a === void 0 ? void 0 : _a.appConfig) || (state === null || state === void 0 ? void 0 : state.appConfig);
        if (!appConfig) {
            DEBUG && console.log("[DEBUG] AppConfig non trouvé");
            return;
        }
        const widgetConfig = (_b = appConfig.widgets) === null || _b === void 0 ? void 0 : _b[widgetId];
        if (!widgetConfig) {
            DEBUG && console.log(`[DEBUG] Widget ${widgetId} non trouvé`);
            return;
        }
        DEBUG &&
            console.log("════════════════════════════════════════════════════════");
        DEBUG &&
            console.log(`[DEBUG TABLE] Configuration complète du widget: ${widgetId}`);
        DEBUG &&
            console.log("════════════════════════════════════════════════════════");
        const wConfig = widgetConfig;
        DEBUG &&
            console.log("[DEBUG TABLE] Widget Config keys:", Object.keys(wConfig));
        DEBUG &&
            console.log("[DEBUG TABLE] Widget Config.config keys:", Object.keys(wConfig.config || {}));
        // Afficher spécifiquement les configurations de colonnes
        DEBUG && console.log("[DEBUG TABLE] ═══ COLONNES ═══");
        // MÉTHODE PRINCIPALE: layersConfig (structure réelle widget Table ExB)
        if ((_c = wConfig.config) === null || _c === void 0 ? void 0 : _c.layersConfig) {
            DEBUG &&
                console.log("[DEBUG TABLE] layersConfig trouvé, clés:", Object.keys(wConfig.config.layersConfig));
            for (const [dsId, layerCfg] of Object.entries(wConfig.config.layersConfig)) {
                DEBUG &&
                    console.log(`[DEBUG TABLE] layersConfig[${dsId}]:`, JSON.stringify(layerCfg, null, 2));
                if (layerCfg === null || layerCfg === void 0 ? void 0 : layerCfg.tableFields) {
                    DEBUG &&
                        console.log(`[DEBUG TABLE] -> tableFields: ${layerCfg.tableFields.length} champs`);
                    const visibleCols = layerCfg.tableFields
                        .filter((f) => f.visible === true)
                        .map((f) => f.jimuName || f.name);
                    DEBUG &&
                        console.log(`[DEBUG TABLE] -> Colonnes visibles: ${visibleCols.join(", ")}`);
                }
            }
        }
        if ((_d = wConfig.config) === null || _d === void 0 ? void 0 : _d.tableFields) {
            DEBUG &&
                console.log("[DEBUG TABLE] tableFields:", JSON.stringify(wConfig.config.tableFields, null, 2));
        }
        if ((_e = wConfig.config) === null || _e === void 0 ? void 0 : _e.columns) {
            DEBUG &&
                console.log("[DEBUG TABLE] columns:", JSON.stringify(wConfig.config.columns, null, 2));
        }
        if ((_f = wConfig.config) === null || _f === void 0 ? void 0 : _f.columnsConfig) {
            DEBUG &&
                console.log("[DEBUG TABLE] columnsConfig:", JSON.stringify(wConfig.config.columnsConfig, null, 2));
        }
        if ((_g = wConfig.config) === null || _g === void 0 ? void 0 : _g.visibleFields) {
            DEBUG &&
                console.log("[DEBUG TABLE] visibleFields:", wConfig.config.visibleFields);
        }
        if ((_h = wConfig.config) === null || _h === void 0 ? void 0 : _h.displayFields) {
            DEBUG &&
                console.log("[DEBUG TABLE] displayFields:", wConfig.config.displayFields);
        }
        DEBUG &&
            console.log("[DEBUG TABLE] Widget Config FULL:", JSON.stringify(widgetConfig, null, 2));
        // Afficher les DataSources utilisés
        const useDataSources = widgetConfig.useDataSources || [];
        DEBUG && console.log("[DEBUG TABLE] ═══ USE DATA SOURCES ═══");
        for (const uds of useDataSources) {
            const dsId = uds.dataSourceId || uds.id;
            DEBUG && console.log(`[DEBUG TABLE] DataSource utilisé: ${dsId}`);
            DEBUG &&
                console.log("[DEBUG TABLE] UseDataSource entry:", JSON.stringify(uds, null, 2));
            // Important: vérifier les champs configurés
            if (uds.fields) {
                DEBUG &&
                    console.log("[DEBUG TABLE] useDataSources.fields:", uds.fields);
            }
            if (uds.useFieldsInDataSource) {
                DEBUG &&
                    console.log("[DEBUG TABLE] useFieldsInDataSource:", uds.useFieldsInDataSource);
            }
            // Parser le DataSource ID composite
            const dsIdParts = dsId.split("-");
            let parentDsId = dsId;
            let viewId = null;
            if (dsIdParts.length >= 2 && dsIdParts[0].startsWith("dataSource_")) {
                parentDsId = dsIdParts[0];
                viewId = dsIdParts.slice(1).join("-");
                DEBUG &&
                    console.log(`[DEBUG TABLE] DataSource composite: parent=${parentDsId}, viewId=${viewId}`);
            }
            // Afficher la config du DataSource parent
            const parentDsConfig = (_j = appConfig.dataSources) === null || _j === void 0 ? void 0 : _j[parentDsId];
            if (parentDsConfig) {
                DEBUG &&
                    console.log(`[DEBUG TABLE] Parent DataSource ${parentDsId} config:`, JSON.stringify(parentDsConfig, null, 2));
                // Afficher les dataViews si présentes
                if (parentDsConfig.dataViews) {
                    DEBUG &&
                        console.log(`[DEBUG TABLE] DataViews disponibles:`, Object.keys(parentDsConfig.dataViews));
                    if (viewId && parentDsConfig.dataViews[viewId]) {
                        DEBUG &&
                            console.log(`[DEBUG TABLE] DataView ${viewId} config:`, JSON.stringify(parentDsConfig.dataViews[viewId], null, 2));
                    }
                }
            }
            // Afficher l'état runtime du DataSource
            const dsManager = jimu_core__WEBPACK_IMPORTED_MODULE_0__.DataSourceManager.getInstance();
            const ds = dsManager.getDataSource(dsId);
            if (ds) {
                const dsAny = ds;
                DEBUG &&
                    console.log(`[DEBUG TABLE] DataSource ${dsId} runtime props:`, Object.keys(dsAny));
                DEBUG &&
                    console.log(`[DEBUG TABLE] DataSource ${dsId} runtime info:`, {
                        id: dsAny.id,
                        type: dsAny.type,
                        url: dsAny.url,
                        currentQuery: dsAny.currentQuery,
                        filter: dsAny.filter,
                        queryParams: dsAny.queryParams,
                    });
                // Tenter d'appeler les méthodes de query
                if (typeof dsAny.getCurrentQueryParams === "function") {
                    DEBUG &&
                        console.log(`[DEBUG TABLE] getCurrentQueryParams():`, dsAny.getCurrentQueryParams());
                }
                if (typeof dsAny.getQuery === "function") {
                    DEBUG && console.log(`[DEBUG TABLE] getQuery():`, dsAny.getQuery());
                }
                if (typeof dsAny.getRuntimeQueryParams === "function") {
                    DEBUG &&
                        console.log(`[DEBUG TABLE] getRuntimeQueryParams():`, dsAny.getRuntimeQueryParams());
                }
            }
            // Afficher le state Redux pour ce DataSource
            DEBUG && console.log("[DEBUG TABLE] ═══ Redux State ═══");
            if ((_k = state.dataSourcesState) === null || _k === void 0 ? void 0 : _k[dsId]) {
                DEBUG &&
                    console.log(`[DEBUG TABLE] dataSourcesState[${dsId}]:`, JSON.stringify(state.dataSourcesState[dsId], null, 2));
            }
            if ((_l = state.dataSourcesState) === null || _l === void 0 ? void 0 : _l[parentDsId]) {
                DEBUG &&
                    console.log(`[DEBUG TABLE] dataSourcesState[${parentDsId}]:`, JSON.stringify(state.dataSourcesState[parentDsId], null, 2));
            }
            if ((_m = state.dataSourcesInfo) === null || _m === void 0 ? void 0 : _m[dsId]) {
                DEBUG &&
                    console.log(`[DEBUG TABLE] dataSourcesInfo[${dsId}]:`, JSON.stringify(state.dataSourcesInfo[dsId], null, 2));
            }
        }
        // Afficher tous les widgets pour voir les filtres connectés
        DEBUG && console.log("[DEBUG TABLE] ═══ Widgets Filter connectés ═══");
        const widgets = appConfig.widgets || {};
        for (const [wId, wConfig] of Object.entries(widgets)) {
            const w = wConfig;
            if ((_o = w.uri) === null || _o === void 0 ? void 0 : _o.toLowerCase().includes("filter")) {
                DEBUG && console.log(`[DEBUG TABLE] Widget Filter trouvé: ${wId}`);
                DEBUG &&
                    console.log(`[DEBUG TABLE] Filter config:`, JSON.stringify(w.config, null, 2));
                DEBUG &&
                    console.log(`[DEBUG TABLE] Filter useDataSources:`, JSON.stringify(w.useDataSources, null, 2));
            }
        }
        // Afficher les messageConfigs (liens entre widgets)
        DEBUG && console.log("[DEBUG TABLE] ═══ Message Configs ═══");
        if (appConfig.messageConfigs) {
            DEBUG &&
                console.log("[DEBUG TABLE] messageConfigs:", JSON.stringify(appConfig.messageConfigs, null, 2));
        }
        DEBUG &&
            console.log("════════════════════════════════════════════════════════");
    }
    catch (e) {
        console.error("[DEBUG TABLE] Erreur:", e);
    }
}
/**
 * Récupère le filtre/WHERE clause actuel depuis un DataSource ExB au runtime.
 * Essaie plusieurs méthodes pour obtenir le filtre actif:
 * - definitionExpression du layer sous-jacent
 * - query params du DataSource
 * - config du DataSource
 * @param dataSourceId ID du DataSource dans la config ExB
 * @param widgetId (optionnel) ID du widget pour chercher le filtre dans sa config
 */
function getFilterFromDataSource(dataSourceId, widgetId) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _0, _1, _2, _3, _4, _5;
    if (!dataSourceId)
        return "1=1";
    DEBUG &&
        console.log(`[DataSourceHelper] Recherche filtre pour DS: ${dataSourceId}, Widget: ${widgetId || "N/A"}`);
    try {
        const dsManager = jimu_core__WEBPACK_IMPORTED_MODULE_0__.DataSourceManager.getInstance();
        const ds = dsManager.getDataSource(dataSourceId);
        // Obtenir l'appConfig pour chercher dans les configs de widgets
        const state = (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.getAppStore)().getState();
        const appConfig = ((_a = state === null || state === void 0 ? void 0 : state.appStateInBuilder) === null || _a === void 0 ? void 0 : _a.appConfig) || (state === null || state === void 0 ? void 0 : state.appConfig);
        // ═══════════════════════════════════════════════════
        // MÉTHODE -2: Parser le DataSource ID composite
        // Format: {rootDsId}-{childKey}[-{dataViewId}]
        // Ex: dataSource_23-19cb91dda2e-layer-13-dataView_1
        // ═══════════════════════════════════════════════════
        // Extraire le dataViewId s'il est présent (suffixe -dataView_N)
        const dvSuffixMatch = dataSourceId.match(/^(.+)-(dataView_\w+)$/);
        const mainDsId = dvSuffixMatch ? dvSuffixMatch[1] : dataSourceId;
        const extractedDataViewId = dvSuffixMatch ? dvSuffixMatch[2] : null;
        // Extraire rootDsId et childKey
        const rootDsMatch = mainDsId.match(/^(dataSource_\d+)-(.+)$/);
        let parentDsId = rootDsMatch ? rootDsMatch[1] : dataSourceId;
        let childKey = rootDsMatch ? rootDsMatch[2] : null;
        // Pour compatibilité avec le code plus bas (MÉTHODE 8)
        let embeddedViewId = dvSuffixMatch
            ? dvSuffixMatch[1].replace(/^dataSource_\d+-/, "") +
                "-" +
                dvSuffixMatch[2]
            : rootDsMatch
                ? rootDsMatch[2]
                : null;
        DEBUG &&
            console.log(`[DataSourceHelper] DataSource composite: parent=${parentDsId}, childKey=${childKey}, dataViewId=${extractedDataViewId}`);
        // WHERE statique (dataView config) — sauvegardé comme fallback si aucun filtre runtime trouvé
        let staticWhere = "";
        // Chercher le filtre dans le childDataSourceJsons si on a rootDsId + childKey
        if (childKey && ((_b = appConfig === null || appConfig === void 0 ? void 0 : appConfig.dataSources) === null || _b === void 0 ? void 0 : _b[parentDsId])) {
            const rootDsConfig = appConfig.dataSources[parentDsId];
            DEBUG &&
                console.log(`[DataSourceHelper] Parent DS config keys:`, Object.keys(rootDsConfig));
            const childDsConfig = (_c = rootDsConfig === null || rootDsConfig === void 0 ? void 0 : rootDsConfig.childDataSourceJsons) === null || _c === void 0 ? void 0 : _c[childKey];
            if (childDsConfig) {
                // Chercher le filtre dans la dataView spécifique
                if (extractedDataViewId &&
                    ((_d = childDsConfig.dataViews) === null || _d === void 0 ? void 0 : _d[extractedDataViewId])) {
                    const viewConfig = childDsConfig.dataViews[extractedDataViewId];
                    const viewWhere = ((_e = viewConfig === null || viewConfig === void 0 ? void 0 : viewConfig.where) === null || _e === void 0 ? void 0 : _e.sql) || (viewConfig === null || viewConfig === void 0 ? void 0 : viewConfig.where);
                    if (viewWhere &&
                        typeof viewWhere === "string" &&
                        viewWhere !== "1=1") {
                        DEBUG &&
                            console.log(`[DataSourceHelper] WHERE static (dataView) depuis childDataSourceJsons[${childKey}].dataViews[${extractedDataViewId}]: ${viewWhere}`);
                        // Ne pas retourner ici — continuer pour combiner avec les filtres runtime
                        // (idindicateur, annee, etc.) via getCurrentQueryParams (Méthode 2)
                        staticWhere = staticWhere || viewWhere;
                    }
                }
                // Fallback: query.where du childDataSourceJson (filtre par défaut du layer)
                if (((_f = childDsConfig.query) === null || _f === void 0 ? void 0 : _f.where) && childDsConfig.query.where !== "1=1") {
                    DEBUG &&
                        console.log(`[DataSourceHelper] WHERE depuis childDataSourceJsons[${childKey}].query: ${childDsConfig.query.where}`);
                    // Ne pas retourner ici — c'est la config statique, pas le runtime filter
                    // On continue pour chercher le runtime filter via getCurrentQueryParams
                }
            }
        }
        // ═══════════════════════════════════════════════════
        // MÉTHODE -1: Chercher le dataViewId utilisé par le widget
        // et récupérer le filtre de cette data view
        // ═══════════════════════════════════════════════════
        if (widgetId && ((_g = appConfig === null || appConfig === void 0 ? void 0 : appConfig.widgets) === null || _g === void 0 ? void 0 : _g[widgetId])) {
            const widgetConfig = appConfig.widgets[widgetId];
            const useDataSources = widgetConfig.useDataSources || [];
            for (const uds of useDataSources) {
                if ((uds.dataSourceId || uds.id) === dataSourceId) {
                    // Vérifier si un dataViewId est spécifié
                    const dataViewId = uds.dataViewId;
                    DEBUG &&
                        console.log(`[DataSourceHelper] dataViewId: ${dataViewId || "aucun"}`);
                    if (dataViewId &&
                        dataViewId !== "output" &&
                        dataViewId !== "selection") {
                        // Chercher la dataView dans la config du DataSource
                        const dsConfig = (_h = appConfig.dataSources) === null || _h === void 0 ? void 0 : _h[dataSourceId];
                        if ((_j = dsConfig === null || dsConfig === void 0 ? void 0 : dsConfig.dataViews) === null || _j === void 0 ? void 0 : _j[dataViewId]) {
                            const viewConfig = dsConfig.dataViews[dataViewId];
                            DEBUG &&
                                console.log(`[DataSourceHelper] DataView ${dataViewId} config:`, viewConfig);
                            if (viewConfig.where && viewConfig.where !== "1=1") {
                                DEBUG &&
                                    console.log(`[DataSourceHelper] WHERE static (dataView) depuis dataView ${dataViewId}: ${viewConfig.where}`);
                                // Ne pas retourner ici — continuer pour combiner avec les filtres runtime
                                staticWhere = staticWhere || viewConfig.where;
                            }
                        }
                    }
                }
            }
        }
        // ═══════════════════════════════════════════════════
        // MÉTHODE 0: Chercher dans la config du widget (PRIORITAIRE pour Table)
        // Le widget Table stocke souvent son filtre dans config.sqlExpression
        // ═══════════════════════════════════════════════════
        if (widgetId && ((_k = appConfig === null || appConfig === void 0 ? void 0 : appConfig.widgets) === null || _k === void 0 ? void 0 : _k[widgetId])) {
            const widgetConfig = appConfig.widgets[widgetId];
            DEBUG &&
                console.log(`[DataSourceHelper] Widget config trouvée:`, Object.keys(widgetConfig.config || {}));
            // Chercher sqlExpression (format ExB Table widget)
            const sqlExpr = (_l = widgetConfig.config) === null || _l === void 0 ? void 0 : _l.sqlExpression;
            if (sqlExpr) {
                // sqlExpression peut être un objet {sql: "...", displaySQL: "..."}
                const sql = typeof sqlExpr === "string" ? sqlExpr : sqlExpr.sql || sqlExpr.where;
                if (sql && sql !== "1=1") {
                    DEBUG &&
                        console.log(`[DataSourceHelper] WHERE depuis widget.config.sqlExpression: ${sql}`);
                    return sql;
                }
            }
            // Chercher filter.clause ou filter.where
            const filterConfig = (_m = widgetConfig.config) === null || _m === void 0 ? void 0 : _m.filter;
            if (filterConfig) {
                const filterWhere = filterConfig.where || filterConfig.clause || filterConfig.sql;
                if (filterWhere && filterWhere !== "1=1") {
                    DEBUG &&
                        console.log(`[DataSourceHelper] WHERE depuis widget.config.filter: ${filterWhere}`);
                    return filterWhere;
                }
            }
            // Chercher dans enableDataAction avec sqlExpression
            if ((_p = (_o = widgetConfig.config) === null || _o === void 0 ? void 0 : _o.enableDataAction) === null || _p === void 0 ? void 0 : _p.sqlExpression) {
                const sql = widgetConfig.config.enableDataAction.sqlExpression;
                if (sql && sql !== "1=1") {
                    DEBUG &&
                        console.log(`[DataSourceHelper] WHERE depuis enableDataAction: ${sql}`);
                    return sql;
                }
            }
            // Chercher filterConfig comme objet complexe avec sql
            if ((_q = widgetConfig.config) === null || _q === void 0 ? void 0 : _q.filterConfig) {
                const fc = widgetConfig.config.filterConfig;
                const sql = fc.sql || fc.where || fc.clause;
                if (sql && sql !== "1=1") {
                    DEBUG &&
                        console.log(`[DataSourceHelper] WHERE depuis filterConfig: ${sql}`);
                    return sql;
                }
            }
        }
        // ═══════════════════════════════════════════════════
        // MÉTHODE 0b: Chercher dans TOUS les widgets qui utilisent ce DataSource
        // ═══════════════════════════════════════════════════
        if (!widgetId && (appConfig === null || appConfig === void 0 ? void 0 : appConfig.widgets)) {
            for (const [wId, wConfig] of Object.entries(appConfig.widgets)) {
                const widget = wConfig;
                const useDataSources = widget.useDataSources || [];
                // Vérifier si ce widget utilise notre DataSource
                const usesOurDs = useDataSources.some((uds) => (uds.dataSourceId || uds.id) === dataSourceId);
                if (usesOurDs) {
                    // Chercher le filtre dans ce widget
                    const sqlExpr = (_r = widget.config) === null || _r === void 0 ? void 0 : _r.sqlExpression;
                    if (sqlExpr) {
                        const sql = typeof sqlExpr === "string"
                            ? sqlExpr
                            : sqlExpr.sql || sqlExpr.where;
                        if (sql && sql !== "1=1") {
                            DEBUG &&
                                console.log(`[DataSourceHelper] WHERE depuis widget ${wId}.config.sqlExpression: ${sql}`);
                            return sql;
                        }
                    }
                    const filterConfig = (_s = widget.config) === null || _s === void 0 ? void 0 : _s.filter;
                    if (filterConfig) {
                        const filterWhere = filterConfig.where || filterConfig.clause || filterConfig.sql;
                        if (filterWhere && filterWhere !== "1=1") {
                            DEBUG &&
                                console.log(`[DataSourceHelper] WHERE depuis widget ${wId}.config.filter: ${filterWhere}`);
                            return filterWhere;
                        }
                    }
                }
            }
        }
        // ═══════════════════════════════════════════════════
        // MÉTHODE 1: Chercher dans la config du DataSource lui-même
        // ═══════════════════════════════════════════════════
        if ((_t = appConfig === null || appConfig === void 0 ? void 0 : appConfig.dataSources) === null || _t === void 0 ? void 0 : _t[dataSourceId]) {
            const dsConfig = appConfig.dataSources[dataSourceId];
            DEBUG &&
                console.log(`[DataSourceHelper] DS config keys:`, Object.keys(dsConfig));
            // Chercher query.where dans la config
            if (((_u = dsConfig.query) === null || _u === void 0 ? void 0 : _u.where) && dsConfig.query.where !== "1=1") {
                DEBUG &&
                    console.log(`[DataSourceHelper] WHERE depuis dsConfig.query: ${dsConfig.query.where}`);
                return dsConfig.query.where;
            }
            // Chercher filter dans la config
            if (((_v = dsConfig.filter) === null || _v === void 0 ? void 0 : _v.where) && dsConfig.filter.where !== "1=1") {
                DEBUG &&
                    console.log(`[DataSourceHelper] WHERE depuis dsConfig.filter: ${dsConfig.filter.where}`);
                return dsConfig.filter.where;
            }
        }
        if (!ds) {
            DEBUG &&
                console.log(`[DataSourceHelper] DataSource ${dataSourceId} non instancié`);
            // FIX: retourner le WHERE statique de la dataView si disponible,
            // plutôt que "1=1" qui efface le filtre configuré
            return staticWhere || "1=1";
        }
        const dsAny = ds;
        DEBUG &&
            console.log(`[DataSourceHelper] DS runtime props:`, Object.keys(dsAny).slice(0, 20));
        // ═══════════════════════════════════════════════════
        // MÉTHODE 2: getCurrentQueryParams (ExB DataSource API)
        // ═══════════════════════════════════════════════════
        if (typeof dsAny.getCurrentQueryParams === "function") {
            const queryParams = dsAny.getCurrentQueryParams();
            DEBUG &&
                console.log(`[DataSourceHelper] getCurrentQueryParams:`, queryParams);
            if ((queryParams === null || queryParams === void 0 ? void 0 : queryParams.where) && queryParams.where !== "1=1") {
                DEBUG &&
                    console.log(`[DataSourceHelper] WHERE depuis getCurrentQueryParams: ${queryParams.where}`);
                return queryParams.where;
            }
        }
        // ═══════════════════════════════════════════════════
        // MÉTHODE 3: getQuery (alternative API)
        // ═══════════════════════════════════════════════════
        if (typeof dsAny.getQuery === "function") {
            const query = dsAny.getQuery();
            DEBUG && console.log(`[DataSourceHelper] getQuery:`, query);
            if ((query === null || query === void 0 ? void 0 : query.where) && query.where !== "1=1") {
                DEBUG &&
                    console.log(`[DataSourceHelper] WHERE depuis getQuery: ${query.where}`);
                return query.where;
            }
        }
        // ═══════════════════════════════════════════════════
        // MÉTHODE 4: getRuntimeQueryParams ou getConfigQueryParams
        // ═══════════════════════════════════════════════════
        if (typeof dsAny.getRuntimeQueryParams === "function") {
            const runtimeQuery = dsAny.getRuntimeQueryParams();
            DEBUG &&
                console.log(`[DataSourceHelper] getRuntimeQueryParams:`, runtimeQuery);
            if ((runtimeQuery === null || runtimeQuery === void 0 ? void 0 : runtimeQuery.where) && runtimeQuery.where !== "1=1") {
                DEBUG &&
                    console.log(`[DataSourceHelper] WHERE depuis getRuntimeQueryParams: ${runtimeQuery.where}`);
                return runtimeQuery.where;
            }
        }
        if (typeof dsAny.getConfigQueryParams === "function") {
            const configQuery = dsAny.getConfigQueryParams();
            DEBUG &&
                console.log(`[DataSourceHelper] getConfigQueryParams:`, configQuery);
            if ((configQuery === null || configQuery === void 0 ? void 0 : configQuery.where) && configQuery.where !== "1=1") {
                DEBUG &&
                    console.log(`[DataSourceHelper] WHERE depuis getConfigQueryParams: ${configQuery.where}`);
                return configQuery.where;
            }
        }
        // ═══════════════════════════════════════════════════
        // MÉTHODE 5: definitionExpression du layer ArcGIS
        // ═══════════════════════════════════════════════════
        const layer = dsAny.layer || dsAny.featureLayer || dsAny._layer;
        if (layer === null || layer === void 0 ? void 0 : layer.definitionExpression) {
            DEBUG &&
                console.log(`[DataSourceHelper] WHERE depuis definitionExpression: ${layer.definitionExpression}`);
            return layer.definitionExpression;
        }
        // ═══════════════════════════════════════════════════
        // MÉTHODE 6: currentQuery ou filter dans l'état du DataSource
        // ═══════════════════════════════════════════════════
        if ((_w = dsAny.currentQuery) === null || _w === void 0 ? void 0 : _w.where) {
            DEBUG &&
                console.log(`[DataSourceHelper] WHERE depuis currentQuery: ${dsAny.currentQuery.where}`);
            return dsAny.currentQuery.where;
        }
        if ((_x = dsAny.filter) === null || _x === void 0 ? void 0 : _x.where) {
            DEBUG &&
                console.log(`[DataSourceHelper] WHERE depuis filter: ${dsAny.filter.where}`);
            return dsAny.filter.where;
        }
        // ═══════════════════════════════════════════════════
        // MÉTHODE 7: Accéder au widgetsRuntimeInfo pour les filtres actifs
        // ═══════════════════════════════════════════════════
        try {
            const widgetsRuntimeInfo = state === null || state === void 0 ? void 0 : state.widgetsRuntimeInfo;
            if (widgetsRuntimeInfo) {
                for (const [wId, wInfo] of Object.entries(widgetsRuntimeInfo)) {
                    const wInfoAny = wInfo;
                    // Chercher si ce widget a un filtre appliqué au DataSource
                    if ((_z = (_y = wInfoAny === null || wInfoAny === void 0 ? void 0 : wInfoAny.queryParams) === null || _y === void 0 ? void 0 : _y[dataSourceId]) === null || _z === void 0 ? void 0 : _z.where) {
                        const where = wInfoAny.queryParams[dataSourceId].where;
                        if (where !== "1=1") {
                            DEBUG &&
                                console.log(`[DataSourceHelper] WHERE depuis widgetsRuntimeInfo[${wId}]: ${where}`);
                            return where;
                        }
                    }
                }
            }
        }
        catch (e) {
            // Ignore
        }
        // ═══════════════════════════════════════════════════
        // MÉTHODE 8: Accéder au runtime state du DataSource
        // ═══════════════════════════════════════════════════
        try {
            const dataSourcesState = state === null || state === void 0 ? void 0 : state.dataSourcesState;
            if (dataSourcesState === null || dataSourcesState === void 0 ? void 0 : dataSourcesState[dataSourceId]) {
                const dsState = dataSourcesState[dataSourceId];
                DEBUG &&
                    console.log(`[DataSourceHelper] dataSourcesState keys:`, Object.keys(dsState));
                if (((_0 = dsState.queryParams) === null || _0 === void 0 ? void 0 : _0.where) && dsState.queryParams.where !== "1=1") {
                    DEBUG &&
                        console.log(`[DataSourceHelper] WHERE depuis dataSourcesState: ${dsState.queryParams.where}`);
                    return dsState.queryParams.where;
                }
            }
            // Chercher aussi dans le parent DataSource state si c'est un DS composite
            if (parentDsId !== dataSourceId && (dataSourcesState === null || dataSourcesState === void 0 ? void 0 : dataSourcesState[parentDsId])) {
                const parentDsState = dataSourcesState[parentDsId];
                DEBUG &&
                    console.log(`[DataSourceHelper] Parent dataSourcesState keys:`, Object.keys(parentDsState));
                // Chercher le filtre dans les dataViews du state
                if ((_2 = (_1 = parentDsState.dataViewInfos) === null || _1 === void 0 ? void 0 : _1[embeddedViewId]) === null || _2 === void 0 ? void 0 : _2.where) {
                    const where = parentDsState.dataViewInfos[embeddedViewId].where;
                    if (where !== "1=1") {
                        DEBUG &&
                            console.log(`[DataSourceHelper] WHERE depuis parent dataViewInfos: ${where}`);
                        return where;
                    }
                }
            }
        }
        catch (e) {
            // Ignore
        }
        // ═══════════════════════════════════════════════════
        // MÉTHODE 8b: Chercher dans dataSourcesInfo (structure globale)
        // ═══════════════════════════════════════════════════
        try {
            const dataSourcesInfo = state === null || state === void 0 ? void 0 : state.dataSourcesInfo;
            if (dataSourcesInfo) {
                DEBUG &&
                    console.log(`[DataSourceHelper] dataSourcesInfo keys:`, Object.keys(dataSourcesInfo));
                // Chercher dans le DataSource composite
                if ((_4 = (_3 = dataSourcesInfo[dataSourceId]) === null || _3 === void 0 ? void 0 : _3.queryParams) === null || _4 === void 0 ? void 0 : _4.where) {
                    const where = dataSourcesInfo[dataSourceId].queryParams.where;
                    if (where !== "1=1") {
                        DEBUG &&
                            console.log(`[DataSourceHelper] WHERE depuis dataSourcesInfo: ${where}`);
                        return where;
                    }
                }
                // Chercher dans le parent DataSource
                if (parentDsId !== dataSourceId && dataSourcesInfo[parentDsId]) {
                    const parentInfo = dataSourcesInfo[parentDsId];
                    DEBUG &&
                        console.log(`[DataSourceHelper] Parent dataSourcesInfo:`, JSON.stringify(parentInfo).slice(0, 500));
                }
            }
        }
        catch (e) {
            // Ignore
        }
        // ═══════════════════════════════════════════════════
        // MÉTHODE 9: Examiner les selectedIds pour construire une clause IN
        // ═══════════════════════════════════════════════════
        if (dsAny.getSelectedRecordIds &&
            typeof dsAny.getSelectedRecordIds === "function") {
            const selectedIds = dsAny.getSelectedRecordIds();
            if (selectedIds && selectedIds.length > 0) {
                const objectIdField = ((_5 = dsAny.getIdField) === null || _5 === void 0 ? void 0 : _5.call(dsAny)) || (layer === null || layer === void 0 ? void 0 : layer.objectIdField) || "OBJECTID";
                const whereClause = `${objectIdField} IN (${selectedIds.join(",")})`;
                DEBUG &&
                    console.log(`[DataSourceHelper] WHERE depuis sélection: ${whereClause}`);
                return whereClause;
            }
        }
        // Fallback: utiliser le WHERE statique de la dataView si aucun filtre runtime trouvé
        if (staticWhere) {
            DEBUG &&
                console.log(`[DataSourceHelper] WHERE fallback static: ${staticWhere}`);
            return staticWhere;
        }
        DEBUG &&
            console.log(`[DataSourceHelper] Aucun filtre trouvé pour ${dataSourceId}, utilisant 1=1`);
    }
    catch (e) {
        console.error(`[DataSourceHelper] Erreur extraction filtre:`, e);
    }
    return "1=1";
}
/**
 * Récupère l'URL du Feature Layer depuis un DataSource ExB.
 * @param dataSourceId ID du DataSource dans la config ExB
 */
function getLayerUrlFromDataSource(dataSourceId) {
    var _a, _b, _c;
    if (!dataSourceId)
        return null;
    try {
        const dsManager = jimu_core__WEBPACK_IMPORTED_MODULE_0__.DataSourceManager.getInstance();
        const ds = dsManager.getDataSource(dataSourceId);
        if (!ds) {
            // Fallback: construire l'URL depuis AppConfig.childDataSourceJsons
            // Format ID composite: {rootDsId}-{childKey}[-{dataViewId}]
            // Ex: dataSource_23-19cb91dda2e-layer-13-dataView_2
            try {
                const state2 = (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.getAppStore)().getState();
                const appConfig2 = ((_a = state2 === null || state2 === void 0 ? void 0 : state2.appStateInBuilder) === null || _a === void 0 ? void 0 : _a.appConfig) || (state2 === null || state2 === void 0 ? void 0 : state2.appConfig);
                if (appConfig2) {
                    // Supprimer le suffixe -dataView_N si présent
                    const dvMatch = dataSourceId.match(/^(.+)-(dataView_\w+)$/);
                    const mainDsId2 = dvMatch ? dvMatch[1] : dataSourceId;
                    // Extraire rootDsId et childKey: rootDsId = "dataSource_N", childKey = tout le reste
                    const rootMatch = mainDsId2.match(/^(dataSource_\d+)-(.+)$/);
                    if (rootMatch) {
                        const rootDsId = rootMatch[1];
                        const childKey = rootMatch[2];
                        const rootDsConfig = (_b = appConfig2.dataSources) === null || _b === void 0 ? void 0 : _b[rootDsId];
                        const childConfig = (_c = rootDsConfig === null || rootDsConfig === void 0 ? void 0 : rootDsConfig.childDataSourceJsons) === null || _c === void 0 ? void 0 : _c[childKey];
                        if (childConfig === null || childConfig === void 0 ? void 0 : childConfig.url) {
                            DEBUG &&
                                console.log(`[DataSourceHelper] URL depuis AppConfig childDataSourceJsons[${childKey}]: ${childConfig.url}`);
                            return childConfig.url;
                        }
                    }
                }
            }
            catch (_e2) { }
            DEBUG &&
                console.log(`[DataSourceHelper] DataSource ${dataSourceId} non trouvé`);
            return null;
        }
        // Essayer de récupérer l'URL depuis différentes propriétés
        const dsAny = ds;
        // Pour FeatureLayerDataSource
        if (dsAny.url) {
            DEBUG && console.log(`[DataSourceHelper] URL trouvée: ${dsAny.url}`);
            return dsAny.url;
        }
        // Pour les sous-couches (itemId + layerId)
        if (dsAny.itemId && dsAny.layerId !== undefined) {
            // Construire l'URL depuis le portalUrl
            const portalUrl = dsAny.portalUrl || "https://www.arcgis.com";
            const serviceUrl = `${portalUrl}/sharing/rest/content/items/${dsAny.itemId}/data`;
            DEBUG &&
                console.log(`[DataSourceHelper] URL construite: ${serviceUrl}/${dsAny.layerId}`);
            return `${serviceUrl}/${dsAny.layerId}`;
        }
        // Accéder au layer sous-jacent
        const layer = dsAny.layer || dsAny.featureLayer || dsAny._layer;
        if (layer === null || layer === void 0 ? void 0 : layer.url) {
            DEBUG && console.log(`[DataSourceHelper] URL depuis layer: ${layer.url}`);
            return layer.url;
        }
        // Accéder à la config du DataSource
        const dsConfig = dsAny.dataSourceJson || dsAny.dsJson;
        if (dsConfig === null || dsConfig === void 0 ? void 0 : dsConfig.url) {
            DEBUG &&
                console.log(`[DataSourceHelper] URL depuis config: ${dsConfig.url}`);
            return dsConfig.url;
        }
        DEBUG &&
            console.log(`[DataSourceHelper] Impossible d'extraire l'URL de ${dataSourceId}`);
    }
    catch (e) {
        console.error(`[DataSourceHelper] Erreur extraction URL:`, e);
    }
    return null;
}
/**
 * Récupère toutes les informations des DataSources utilisés par les widgets Table.
 * Parcourt la configuration de l'app pour trouver tous les widgets de type Table
 * et extrait leurs DataSources avec les URLs correspondantes.
 */
function getAllTableDataSources(widgetIds) {
    var _a, _b, _c;
    const results = [];
    try {
        // Obtenir la config de l'app
        const state = (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.getAppStore)().getState();
        const appConfig = ((_a = state === null || state === void 0 ? void 0 : state.appStateInBuilder) === null || _a === void 0 ? void 0 : _a.appConfig) || (state === null || state === void 0 ? void 0 : state.appConfig);
        if (!(appConfig === null || appConfig === void 0 ? void 0 : appConfig.widgets)) {
            DEBUG &&
                console.log("[DataSourceHelper] Aucune config de widgets trouvée");
            return results;
        }
        const widgets = appConfig.widgets;
        const dataSources = appConfig.dataSources || {};
        // Parcourir tous les widgets
        for (const [widgetId, widgetConfig] of Object.entries(widgets)) {
            // FIX: si une liste d'IDs est fournie, ne traiter que ceux-là
            if (widgetIds && widgetIds.length > 0 && !widgetIds.includes(widgetId)) {
                continue;
            }
            const widget = widgetConfig;
            const uri = ((_b = widget === null || widget === void 0 ? void 0 : widget.uri) === null || _b === void 0 ? void 0 : _b.toLowerCase()) || "";
            const label = ((_c = widget === null || widget === void 0 ? void 0 : widget.label) === null || _c === void 0 ? void 0 : _c.toLowerCase()) || "";
            // Détecter les widgets de type Table
            const isTable = uri.includes("table") ||
                uri.includes("list") ||
                uri.includes("feature-info") ||
                label.includes("table") ||
                label.includes("tableau");
            if (!isTable)
                continue;
            // Extraire les DataSources utilisés
            const useDataSources = (widget === null || widget === void 0 ? void 0 : widget.useDataSources) || [];
            for (const usedDs of useDataSources) {
                const dsId = (usedDs === null || usedDs === void 0 ? void 0 : usedDs.dataSourceId) || (usedDs === null || usedDs === void 0 ? void 0 : usedDs.id);
                if (!dsId)
                    continue;
                // Récupérer l'URL du DataSource
                let layerUrl = getLayerUrlFromDataSource(dsId);
                // Fallback: chercher dans la config
                if (!layerUrl && dataSources[dsId]) {
                    const dsConfig = dataSources[dsId];
                    layerUrl = dsConfig === null || dsConfig === void 0 ? void 0 : dsConfig.url;
                    if ((dsConfig === null || dsConfig === void 0 ? void 0 : dsConfig.layerId) !== undefined && layerUrl) {
                        layerUrl = `${layerUrl}/${dsConfig.layerId}`;
                    }
                }
                if (layerUrl) {
                    // Obtenir le filtre runtime du DataSource (pas juste la config statique)
                    // On passe widgetId pour chercher aussi dans la config du widget Table
                    const whereClause = getFilterFromDataSource(dsId, widgetId);
                    results.push({
                        dataSourceId: dsId,
                        layerUrl,
                        layerTitle: (widget === null || widget === void 0 ? void 0 : widget.label) || widgetId,
                        whereClause,
                        widgetId,
                    });
                    DEBUG &&
                        console.log(`[DataSourceHelper] Table détectée: ${(widget === null || widget === void 0 ? void 0 : widget.label) || widgetId}`);
                    DEBUG && console.log(`[DataSourceHelper]   DataSource: ${dsId}`);
                    DEBUG && console.log(`[DataSourceHelper]   URL: ${layerUrl}`);
                    DEBUG && console.log(`[DataSourceHelper]   WHERE: ${whereClause}`);
                }
            }
        }
    }
    catch (e) {
        console.error("[DataSourceHelper] Erreur getAllTableDataSources:", e);
    }
    return results;
}
/**
 * Génère un token pour une URL spécifique en utilisant les credentials existants.
 * Utile quand le service cible nécessite un token différent.
 */
function getTokenForUrl(serviceUrl) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b;
        // D'abord essayer le token général
        const mainToken = yield getAuthToken();
        if (mainToken)
            return mainToken;
        // Sinon essayer via IdentityManager pour cette URL spécifique
        try {
            const esriId = (_b = (_a = window).require) === null || _b === void 0 ? void 0 : _b.call(_a, "esri/identity/IdentityManager");
            if (esriId === null || esriId === void 0 ? void 0 : esriId.getCredential) {
                const credential = yield esriId.getCredential(serviceUrl);
                if (credential === null || credential === void 0 ? void 0 : credential.token) {
                    return credential.token;
                }
            }
        }
        catch (e) {
            DEBUG &&
                console.log(`[DataSourceHelper] Pas de credential pour ${serviceUrl}:`, e);
        }
        return "";
    });
}


/***/ }),

/***/ "./your-extensions/widgets/export-pdf-widget/src/runtime/utils/gp-service-client.ts":
/*!******************************************************************************************!*\
  !*** ./your-extensions/widgets/export-pdf-widget/src/runtime/utils/gp-service-client.ts ***!
  \******************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   buildPayload: () => (/* binding */ buildPayload),
/* harmony export */   checkJobStatus: () => (/* binding */ checkJobStatus),
/* harmony export */   downloadPdf: () => (/* binding */ downloadPdf),
/* harmony export */   executeGPWorkflow: () => (/* binding */ executeGPWorkflow),
/* harmony export */   getJobResult: () => (/* binding */ getJobResult),
/* harmony export */   pollJob: () => (/* binding */ pollJob),
/* harmony export */   submitJob: () => (/* binding */ submitJob)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/**
 * gp-service-client.ts
 * Client pour le GP Service ArcGIS Server (mode asynchrone).
 *
 * Workflow :
 *   1. submitJob  → POST payload JSON → reçoit jobId
 *   2. pollJob    → GET jobId/status  → attend esriJobSucceeded
 *   3. getResult  → GET jobId/results → récupère l'URL du PDF
 *   4. downloadPdf → fetch blob       → déclenche le téléchargement
 *
 * Authentification : utilise esri/identity/IdentityManager (officiel Esri)
 */
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};

// Mettre à true uniquement pour déboguer en développement
const DEBUG = true;
// Cache pour IdentityManager
let esriIdentityManager = null;
/**
 * Construit le payload JSON à envoyer au GP Service
 */
function buildPayload(captureResult, title, organisme, quality, includeStats, authToken, reportElements, generatePdf) {
    const payload = {
        report_title: title,
        organisme,
        quality,
        include_stats: includeStats,
        // ── Nouveaux champs depuis la refonte UI ──
        // Liste ordonnée d'éléments tels que définis dans le setting
        // (titre, type, description). Le toolbox utilise cet ordre pour
        // structurer le rapport au lieu de l'ordre des captures DOM.
        report_elements: (reportElements !== null && reportElements !== void 0 ? reportElements : []).map((el) => ({
            id: el.id,
            title: el.title || "",
            type: el.type,
            widget_id: el.widgetId || "",
            widget_label: el.widgetLabel || "",
            description: el.description || "",
        })),
        // Si true, le toolbox produit aussi un PDF en plus du DOCX
        generate_pdf: !!generatePdf,
        auth_token: authToken || "", // Token pour Feature Layers sécurisés
        // Si hybrid maps/charts existent, vider les anciens tableaux pour éviter duplication
        // Le serveur utilise hybrid_maps/hybrid_charts en priorité
        map_images: captureResult.maps && captureResult.maps.length > 0
            ? []
            : captureResult.mapImages.map((img) => ({
                data: img.data,
                title: img.title,
            })),
        chart_images: captureResult.charts && captureResult.charts.length > 0
            ? []
            : captureResult.chartImages.map((img) => ({
                data: img.data,
                title: img.title,
            })),
        // ═══════════════════════════════════════════════════════
        //  NOUVELLE STRUCTURE HYBRIDE: charts avec config
        //  Permet régénération serveur si image non disponible
        //  layerUrl + fields permettent query côté ArcGIS Pro
        // ═══════════════════════════════════════════════════════
        charts: (captureResult.charts || []).map((chart) => ({
            title: chart.title,
            image: chart.image || null,
            mode: chart.mode,
            config: chart.config
                ? {
                    chart_type: chart.config.chartType,
                    title: chart.config.title,
                    data: chart.config.data,
                    series: chart.config.series || [],
                    categories: chart.config.categories || [],
                    colors: chart.config.colors || [],
                    x_axis_label: chart.config.xAxisLabel || "",
                    y_axis_label: chart.config.yAxisLabel || "",
                    // Pour query côté serveur sans screenshot
                    layer_url: chart.config.layerUrl || "",
                    category_field: chart.config.categoryField || "",
                    value_field: chart.config.valueField || "",
                    where_clause: chart.config.whereClause || "",
                }
                : null,
        })),
        indicator_screenshots: captureResult.indicatorScreenshots.map((img) => ({
            data: img.data,
            title: img.title,
        })),
        other_widgets: captureResult.otherWidgets.map((img) => ({
            data: img.data,
            title: img.title,
        })),
        // ═══════════════════════════════════════════════════════
        //  CARTES HYBRIDES: config + image pour export ArcGIS Pro
        //  Permet régénération haute qualité via arcpy.mp
        // ═══════════════════════════════════════════════════════
        maps: (captureResult.maps || []).map((m) => ({
            title: m.title || "Carte",
            image: m.image || null,
            mode: m.mode || "image",
            config: m.config
                ? {
                    webMapId: m.config.webMapId || "",
                    basemap: m.config.basemap || "",
                    layers: m.config.layers || [],
                    extent: m.extent || m.config.extent || null,
                    webMapAsJSON: m.config.webMapAsJSON || "",
                }
                : null,
            extent: m.extent || null,
        })),
        table_data: captureResult.tableData,
        indicator_values: captureResult.indicatorValues,
        map_extent: captureResult.mapExtent,
    };
    if (DEBUG) {
        console.log("[Export PDF] ═══════════════════════════════════════");
        console.log("[Export PDF] PAYLOAD DEBUG:");
        console.log("[Export PDF]   - report_title:", payload.report_title);
        console.log("[Export PDF]   - organisme:", payload.organisme);
        console.log("[Export PDF]   - quality:", payload.quality);
        console.log("[Export PDF]   - map_images:", payload.map_images.length, "images");
        payload.map_images.forEach((img, i) => {
            var _a;
            console.log(`[Export PDF]     [${i}] title="${img.title}", data.length=${((_a = img.data) === null || _a === void 0 ? void 0 : _a.length) || 0}`);
        });
        console.log("[Export PDF]   - chart_images:", payload.chart_images.length, "images");
        payload.chart_images.forEach((img, i) => {
            var _a;
            console.log(`[Export PDF]     [${i}] title="${img.title}", data.length=${((_a = img.data) === null || _a === void 0 ? void 0 : _a.length) || 0}`);
        });
        console.log("[Export PDF]   - charts (hybride):", payload.charts.length, "graphiques");
        payload.charts.forEach((chart, i) => {
            var _a;
            console.log(`[Export PDF]     [${i}] title="${chart.title}", mode=${chart.mode}, config=${chart.config ? chart.config.chart_type : "non"}`);
            if ((_a = chart.config) === null || _a === void 0 ? void 0 : _a.layer_url) {
                console.log(`[Export PDF]       -> layer_url: ${chart.config.layer_url}`);
            }
        });
        console.log("[Export PDF]   - indicator_screenshots:", payload.indicator_screenshots.length, "images");
        console.log("[Export PDF]   - other_widgets:", payload.other_widgets.length, "images");
        console.log("[Export PDF]   - table_data:", payload.table_data.length, "tables");
        payload.table_data.forEach((table, i) => {
            var _a;
            console.log(`[Export PDF]     [${i}] title="${table.title}", rows=${((_a = table.rows) === null || _a === void 0 ? void 0 : _a.length) || 0}`);
        });
        console.log("[Export PDF]   - indicator_values:", payload.indicator_values.length);
        console.log("[Export PDF] Payload size:", JSON.stringify(payload).length, "chars");
        console.log("[Export PDF] ═══════════════════════════════════════");
    }
    return payload;
}
/**
 * Charge l'IdentityManager de l'API ArcGIS JS
 */
function loadIdentityManager() {
    return __awaiter(this, void 0, void 0, function* () {
        if (esriIdentityManager != null) {
            return esriIdentityManager;
        }
        try {
            const modules = yield (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.loadArcGISJSAPIModules)([
                "esri/identity/IdentityManager",
            ]);
            esriIdentityManager = modules[0];
            return esriIdentityManager;
        }
        catch (err) {
            console.warn("Impossible de charger IdentityManager:", err);
            return null;
        }
    });
}
/**
 * Récupère le token d'authentification via IdentityManager (méthode officielle Esri)
 *
 * Approches dans l'ordre :
 * 1. IdentityManager.getCredential() - pour services sécurisés
 * 2. Credentials existantes dans IdentityManager
 * 3. Token du portail depuis getAppStore()
 */
function getToken(serviceUrl) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b, _c;
        try {
            // Méthode 1: Utiliser IdentityManager.getCredential (officiel Esri)
            const identityManager = yield loadIdentityManager();
            if (identityManager != null) {
                try {
                    // Chercher dans les credentials existantes (par URL du serveur REST)
                    const serverUrl = serviceUrl.split("/rest/")[0] + "/rest/services";
                    const serverCredential = identityManager.findCredential(serverUrl);
                    if (serverCredential === null || serverCredential === void 0 ? void 0 : serverCredential.token) {
                        return serverCredential.token;
                    }
                }
                catch (findErr) {
                    console.debug("IdentityManager.findCredential:", findErr);
                }
                try {
                    // Essayer d'obtenir un credential (sans popup)
                    const serverUrl = serviceUrl.split("/rest/")[0] + "/rest/services";
                    const newCredential = yield identityManager.getCredential(serverUrl, {
                        prompt: false,
                    });
                    if (newCredential === null || newCredential === void 0 ? void 0 : newCredential.token) {
                        return newCredential.token;
                    }
                }
                catch (credErr) {
                    // getCredential peut échouer si pas authentifié
                    console.debug("IdentityManager.getCredential:", credErr);
                }
            }
            // Méthode 2: Récupérer le token depuis l'état de l'app ExB
            const appState = (_a = (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.getAppStore)()) === null || _a === void 0 ? void 0 : _a.getState();
            if ((_b = appState === null || appState === void 0 ? void 0 : appState.user) === null || _b === void 0 ? void 0 : _b.token) {
                return appState.user.token;
            }
            // Méthode 3: Token du portail
            if ((_c = appState === null || appState === void 0 ? void 0 : appState.portalSelf) === null || _c === void 0 ? void 0 : _c.token) {
                return appState.portalSelf.token;
            }
        }
        catch (err) {
            console.warn("Erreur récupération token:", err);
        }
        return null;
    });
}
/**
 * Soumet un job asynchrone au GP Service
 */
function submitJob(serviceUrl, payload) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b;
        const submitUrl = `${serviceUrl}/submitJob`;
        console.log("[GP Service] submitJob URL:", submitUrl);
        // Obtenir le token d'authentification
        let token = null;
        try {
            token = yield getToken(serviceUrl);
        }
        catch (tokenErr) {
            console.warn("[GP Service] Erreur getToken (ignorée):", tokenErr);
        }
        const formData = new FormData();
        formData.append("payload_json", JSON.stringify(payload));
        formData.append("f", "json");
        if (token != null) {
            formData.append("token", token);
        }
        const response = yield fetch(submitUrl, {
            method: "POST",
            body: formData,
            credentials: "include",
        });
        if (!response.ok) {
            throw new Error(`Erreur HTTP ${response.status} lors de la soumission du job`);
        }
        const data = yield response.json();
        if (data.error != null) {
            const errMsg = (_b = (_a = data.error.message) !== null && _a !== void 0 ? _a : data.error.description) !== null && _b !== void 0 ? _b : "Erreur GP Service";
            throw new Error(errMsg);
        }
        if (data.jobId == null) {
            throw new Error("Pas de jobId dans la réponse du serveur");
        }
        return data.jobId;
    });
}
/**
 * Interroge le statut d'un job
 */
function checkJobStatus(serviceUrl, jobId, token) {
    return __awaiter(this, void 0, void 0, function* () {
        const tokenParam = token != null ? `&token=${encodeURIComponent(token)}` : "";
        const statusUrl = `${serviceUrl}/jobs/${jobId}?f=json${tokenParam}`;
        const response = yield fetch(statusUrl, { credentials: "include" });
        if (!response.ok) {
            throw new Error(`Erreur HTTP ${response.status} lors de la vérification du job`);
        }
        const data = yield response.json();
        // Extraire les messages
        const messages = [];
        if (Array.isArray(data.messages)) {
            for (const msg of data.messages) {
                if (typeof msg === "string") {
                    messages.push(msg);
                }
                else if (msg.description != null) {
                    messages.push(msg.description);
                }
            }
        }
        // Calculer la progression approximative
        let progress = 0;
        const status = data.jobStatus;
        switch (status) {
            case "esriJobSubmitted":
                progress = 10;
                break;
            case "esriJobWaiting":
                progress = 15;
                break;
            case "esriJobExecuting":
                progress = 50;
                break;
            case "esriJobSucceeded":
                progress = 100;
                break;
            case "esriJobFailed":
            case "esriJobTimedOut":
            case "esriJobCancelling":
            case "esriJobCancelled":
                progress = 100;
                break;
            default:
                progress = 20;
        }
        return {
            jobId,
            jobStatus: status,
            progress,
            messages,
        };
    });
}
/**
 * Poll le job jusqu'à la fin (succès ou échec)
 */
function pollJob(serviceUrl, jobId, options, onProgress, signal) {
    return __awaiter(this, void 0, void 0, function* () {
        // Récupérer le token une seule fois pour tout le cycle de polling
        let token = null;
        try {
            token = yield getToken(serviceUrl);
        }
        catch (_a) {
            /* ignore */
        }
        const startTime = Date.now();
        return yield new Promise((resolve, reject) => {
            // Propager l'annulation immédiatement si déjà annulé
            if (signal === null || signal === void 0 ? void 0 : signal.aborted) {
                reject(new Error("Opération annulée"));
                return;
            }
            signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", () => {
                reject(new Error("Opération annulée"));
            });
            const check = () => __awaiter(this, void 0, void 0, function* () {
                if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                    return;
                try {
                    const elapsed = Date.now() - startTime;
                    if (elapsed > options.jobTimeoutMs) {
                        reject(new Error("Timeout : le job a dépassé la durée maximale"));
                        return;
                    }
                    const status = yield checkJobStatus(serviceUrl, jobId, token);
                    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                        return;
                    onProgress === null || onProgress === void 0 ? void 0 : onProgress(status);
                    if (status.jobStatus === "esriJobSucceeded") {
                        resolve(status);
                        return;
                    }
                    if (status.jobStatus === "esriJobFailed" ||
                        status.jobStatus === "esriJobCancelled" ||
                        status.jobStatus === "esriJobTimedOut") {
                        const lastMsg = status.messages.length > 0
                            ? status.messages[status.messages.length - 1]
                            : "Job echoue";
                        reject(new Error(`GP Service: ${status.jobStatus} - ${lastMsg}`));
                        return;
                    }
                    // Continuer le polling
                    setTimeout(() => {
                        void check();
                    }, options.pollingIntervalMs);
                }
                catch (err) {
                    if (!(signal === null || signal === void 0 ? void 0 : signal.aborted))
                        reject(err);
                }
            });
            void check();
        });
    });
}
/**
 * Récupère le résultat d'un job terminé (URL du PDF)
 */
function getJobResult(serviceUrl, jobId) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b, _c;
        // Obtenir le token
        let token = null;
        try {
            token = yield getToken(serviceUrl);
        }
        catch (_d) {
            /* ignore */
        }
        const tokenParam = token != null ? `&token=${encodeURIComponent(token)}` : "";
        // Le nom du paramètre de sortie diffère selon le toolbox publié :
        //   • RapportExBWord.pyt → "output_docx"
        //   • RapportHybride.pyt → "output_pdf"
        // On essaye les deux dans l'ordre pour compatibilité.
        const outputParamNames = ["output_docx", "output_pdf"];
        let data = null;
        let usedParamName = "";
        let lastErr = null;
        for (const paramName of outputParamNames) {
            const resultUrl = `${serviceUrl}/jobs/${jobId}/results/${paramName}?f=json${tokenParam}`;
            console.log(`[Export PDF] Essai résultat (${paramName}):`, resultUrl);
            try {
                const response = yield fetch(resultUrl, { credentials: "include" });
                if (!response.ok) {
                    lastErr = `HTTP ${response.status}`;
                    continue;
                }
                const json = yield response.json();
                if (json.error != null) {
                    // Param probablement inexistant côté toolbox — on tente le suivant
                    lastErr = (_a = json.error.message) !== null && _a !== void 0 ? _a : "param introuvable";
                    continue;
                }
                data = json;
                usedParamName = paramName;
                break;
            }
            catch (e) {
                lastErr = e;
            }
        }
        if (data === null) {
            throw new Error(`Impossible de récupérer le résultat (output_docx/output_pdf) : ${String(lastErr)}`);
        }
        console.log(`[Export PDF] Données résultat ${usedParamName}:`, data);
        if (data.error != null) {
            console.error("[Export PDF] Erreur GP:", data.error);
            throw new Error((_b = data.error.message) !== null && _b !== void 0 ? _b : "Erreur récupération résultat");
        }
        // L'URL du fichier PDF
        let pdfUrl = "";
        if (((_c = data.value) === null || _c === void 0 ? void 0 : _c.url) != null) {
            pdfUrl = data.value.url;
        }
        else if (typeof data.value === "string") {
            pdfUrl = data.value;
        }
        console.log("[Export PDF] URL PDF extraite:", pdfUrl);
        // Aussi récupérer le result_json si disponible
        let resultJson = null;
        try {
            const jsonUrl = `${serviceUrl}/jobs/${jobId}/results/result_json?f=json${tokenParam}`;
            const jsonResp = yield fetch(jsonUrl, { credentials: "include" });
            if (jsonResp.ok) {
                const jsonData = yield jsonResp.json();
                if (typeof jsonData.value === "string") {
                    resultJson = JSON.parse(jsonData.value);
                }
                else {
                    resultJson = jsonData.value;
                }
            }
        }
        catch (_e) {
            // result_json optionnel
        }
        return {
            pdfUrl,
            pdfPath: pdfUrl,
            resultJson,
        };
    });
}
/**
 * Télécharge le PDF et déclenche le téléchargement dans le navigateur
 */
function downloadPdf(pdfUrl, fileName) {
    return __awaiter(this, void 0, void 0, function* () {
        console.log("[Export PDF] URL du PDF à télécharger:", pdfUrl);
        // Vérifier que l'URL est valide
        if (!pdfUrl || pdfUrl.trim() === "") {
            throw new Error("URL du PDF vide ou invalide - le serveur n'a pas généré de fichier");
        }
        // Ajouter le token en paramètre de requête (compatible toutes versions Enterprise)
        const dlToken = yield getToken(pdfUrl);
        let dlUrl = pdfUrl;
        if (dlToken != null) {
            const sep = pdfUrl.includes("?") ? "&" : "?";
            dlUrl = `${pdfUrl}${sep}token=${encodeURIComponent(dlToken)}`;
        }
        console.log("[Export PDF] Tentative de téléchargement...");
        const response = yield fetch(dlUrl, { credentials: "include" });
        if (!response.ok) {
            // Essayer de lire le corps de l'erreur pour plus de détails
            let errorDetails = "";
            try {
                const errorText = yield response.text();
                errorDetails = errorText.substring(0, 500);
                console.error("[Export PDF] Détails erreur serveur:", errorDetails);
            }
            catch (_a) {
                // ignore
            }
            throw new Error(`Erreur HTTP ${response.status} lors du téléchargement du PDF. ${errorDetails ? "Détails: " + errorDetails : ""}`);
        }
        const blob = yield response.blob();
        const name = fileName !== null && fileName !== void 0 ? fileName : `Rapport_${new Date().toISOString().slice(0, 10)}.pdf`;
        // Créer un lien de téléchargement
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = name;
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        // Nettoyage
        setTimeout(() => {
            URL.revokeObjectURL(url);
            a.remove();
        }, 5000);
    });
}
/**
 * Workflow complet : submit → poll → result → download
 */
function executeGPWorkflow(captureResult, config, onProgress, signal) {
    return __awaiter(this, void 0, void 0, function* () {
        // 1. Construire le payload
        onProgress === null || onProgress === void 0 ? void 0 : onProgress("Préparation du payload...", 5);
        const payload = buildPayload(captureResult, config.title, config.organisme, config.quality, config.includeStats, config.authToken, // Passer le token
        config.reportElements, config.generatePdf);
        // 2. Soumettre le job
        onProgress === null || onProgress === void 0 ? void 0 : onProgress("Envoi au serveur...", 15);
        const payloadSize = JSON.stringify(payload).length;
        console.log(`[Export PDF] Taille payload: ${(payloadSize / 1024 / 1024).toFixed(2)} MB`);
        const jobId = yield submitJob(config.gpServiceUrl, payload);
        console.log(`[Export PDF] Job soumis avec succès: ${jobId}`);
        onProgress === null || onProgress === void 0 ? void 0 : onProgress(`Job soumis : ${jobId}`, 20);
        // 3. Polling
        yield pollJob(config.gpServiceUrl, jobId, {
            gpServiceUrl: config.gpServiceUrl,
            pollingIntervalMs: config.pollingIntervalMs,
            jobTimeoutMs: config.jobTimeoutMs,
        }, (status) => {
            const pct = 20 + Math.round(status.progress * 0.6); // 20-80%
            const lastMsg = status.messages.length > 0
                ? status.messages[status.messages.length - 1]
                : status.jobStatus;
            onProgress === null || onProgress === void 0 ? void 0 : onProgress(lastMsg, pct);
        }, signal);
        // 4. Récupérer le résultat
        onProgress === null || onProgress === void 0 ? void 0 : onProgress("Récupération du PDF...", 85);
        const result = yield getJobResult(config.gpServiceUrl, jobId);
        console.log("[Export PDF] Résultat GP Service:", result);
        // 5. Télécharger
        if (!result.pdfUrl || result.pdfUrl.trim() === "") {
            console.error("[Export PDF] Pas d'URL PDF dans le résultat:", result);
            throw new Error("Le serveur n'a pas retourné d'URL pour le PDF. Vérifiez les logs du GP Service.");
        }
        onProgress === null || onProgress === void 0 ? void 0 : onProgress("Téléchargement...", 95);
        yield downloadPdf(result.pdfUrl);
        onProgress === null || onProgress === void 0 ? void 0 : onProgress("Terminé !", 100);
        return result;
    });
}


/***/ }),

/***/ "jimu-arcgis":
/*!******************************!*\
  !*** external "jimu-arcgis" ***!
  \******************************/
/***/ ((module) => {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_arcgis__;

/***/ }),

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
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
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
/******/ 	/* webpack/runtime/ensure chunk */
/******/ 	(() => {
/******/ 		__webpack_require__.f = {};
/******/ 		// This file contains only the entry chunk.
/******/ 		// The chunk loading function for additional chunks
/******/ 		__webpack_require__.e = (chunkId) => {
/******/ 			return Promise.all(Object.keys(__webpack_require__.f).reduce((promises, key) => {
/******/ 				__webpack_require__.f[key](chunkId, promises);
/******/ 				return promises;
/******/ 			}, []));
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/get javascript chunk filename */
/******/ 	(() => {
/******/ 		// This function allow to reference async chunks
/******/ 		__webpack_require__.u = (chunkId) => {
/******/ 			// return url for filenames not based on template
/******/ 			if (chunkId === "vendors-node_modules_html2canvas_dist_html2canvas_esm_js") return "widgets/chunks/vendors-node_modules_html2canvas_dist_html2canvas_esm_js.js";
/******/ 			// return url for filenames based on template
/******/ 			return undefined;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/load script */
/******/ 	(() => {
/******/ 		var inProgress = {};
/******/ 		var dataWebpackPrefix = "exb-client:";
/******/ 		// loadScript function to load a script via script tag
/******/ 		__webpack_require__.l = (url, done, key, chunkId) => {
/******/ 			if(inProgress[url]) { inProgress[url].push(done); return; }
/******/ 			var script, needAttach;
/******/ 			if(key !== undefined) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				for(var i = 0; i < scripts.length; i++) {
/******/ 					var s = scripts[i];
/******/ 					if(s.getAttribute("src") == url || s.getAttribute("data-webpack") == dataWebpackPrefix + key) { script = s; break; }
/******/ 				}
/******/ 			}
/******/ 			if(!script) {
/******/ 				needAttach = true;
/******/ 				script = document.createElement('script');
/******/ 		
/******/ 				script.charset = 'utf-8';
/******/ 				script.timeout = 120;
/******/ 				if (__webpack_require__.nc) {
/******/ 					script.setAttribute("nonce", __webpack_require__.nc);
/******/ 				}
/******/ 				script.setAttribute("data-webpack", dataWebpackPrefix + key);
/******/ 		
/******/ 				script.src = url;
/******/ 			}
/******/ 			inProgress[url] = [done];
/******/ 			var onScriptComplete = (prev, event) => {
/******/ 				// avoid mem leaks in IE.
/******/ 				script.onerror = script.onload = null;
/******/ 				clearTimeout(timeout);
/******/ 				var doneFns = inProgress[url];
/******/ 				delete inProgress[url];
/******/ 				script.parentNode && script.parentNode.removeChild(script);
/******/ 				doneFns && doneFns.forEach((fn) => (fn(event)));
/******/ 				if(prev) return prev(event);
/******/ 			}
/******/ 			var timeout = setTimeout(onScriptComplete.bind(null, undefined, { type: 'timeout', target: script }), 120000);
/******/ 			script.onerror = onScriptComplete.bind(null, script.onerror);
/******/ 			script.onload = onScriptComplete.bind(null, script.onload);
/******/ 			needAttach && document.head.appendChild(script);
/******/ 		};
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
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			"widgets/export-pdf-widget/dist/runtime/widget": 0
/******/ 		};
/******/ 		
/******/ 		__webpack_require__.f.j = (chunkId, promises) => {
/******/ 				// JSONP chunk loading for javascript
/******/ 				var installedChunkData = __webpack_require__.o(installedChunks, chunkId) ? installedChunks[chunkId] : undefined;
/******/ 				if(installedChunkData !== 0) { // 0 means "already installed".
/******/ 		
/******/ 					// a Promise means "currently loading".
/******/ 					if(installedChunkData) {
/******/ 						promises.push(installedChunkData[2]);
/******/ 					} else {
/******/ 						if(true) { // all chunks have JS
/******/ 							// setup Promise in chunk cache
/******/ 							var promise = new Promise((resolve, reject) => (installedChunkData = installedChunks[chunkId] = [resolve, reject]));
/******/ 							promises.push(installedChunkData[2] = promise);
/******/ 		
/******/ 							// start chunk loading
/******/ 							var url = __webpack_require__.p + __webpack_require__.u(chunkId);
/******/ 							// create error before stack unwound to get useful stacktrace later
/******/ 							var error = new Error();
/******/ 							var loadingEnded = (event) => {
/******/ 								if(__webpack_require__.o(installedChunks, chunkId)) {
/******/ 									installedChunkData = installedChunks[chunkId];
/******/ 									if(installedChunkData !== 0) installedChunks[chunkId] = undefined;
/******/ 									if(installedChunkData) {
/******/ 										var errorType = event && (event.type === 'load' ? 'missing' : event.type);
/******/ 										var realSrc = event && event.target && event.target.src;
/******/ 										error.message = 'Loading chunk ' + chunkId + ' failed.\n(' + errorType + ': ' + realSrc + ')';
/******/ 										error.name = 'ChunkLoadError';
/******/ 										error.type = errorType;
/******/ 										error.request = realSrc;
/******/ 										installedChunkData[1](error);
/******/ 									}
/******/ 								}
/******/ 							};
/******/ 							__webpack_require__.l(url, loadingEnded, "chunk-" + chunkId, chunkId);
/******/ 						}
/******/ 					}
/******/ 				}
/******/ 		};
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		// no on chunks loaded
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		var webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			var [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 		
/******/ 		}
/******/ 		
/******/ 		var chunkLoadingGlobal = self["webpackChunkexb_client"] = self["webpackChunkexb_client"] || [];
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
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
/*!**************************************************************************!*\
  !*** ./your-extensions/widgets/export-pdf-widget/src/runtime/widget.tsx ***!
  \**************************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __set_webpack_public_path__: () => (/* binding */ __set_webpack_public_path__),
/* harmony export */   "default": () => (/* binding */ ExportPdfWidget)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var jimu_ui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jimu-ui */ "jimu-ui");
/* harmony import */ var _utils_capture_engine__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./utils/capture-engine */ "./your-extensions/widgets/export-pdf-widget/src/runtime/utils/capture-engine.ts");
/* harmony import */ var _utils_gp_service_client__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./utils/gp-service-client */ "./your-extensions/widgets/export-pdf-widget/src/runtime/utils/gp-service-client.ts");
/* harmony import */ var _utils_data_source_helper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./utils/data-source-helper */ "./your-extensions/widgets/export-pdf-widget/src/runtime/utils/data-source-helper.ts");
/** @jsx jsx */
/**
 * widget.tsx — Composant principal du widget Export PDF Hybride
 *
 * Interface utilisateur :
 *   - Titre du rapport (éditable)
 *   - Sélection de qualité
 *   - Bouton « Générer le PDF »
 *   - Barre de progression avec messages d'état
 *   - Résumé du résultat
 */
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};





// ─── Styles ─── (inspiré du design Notion/Material — traits fins, sobre)
const widgetStyles = (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.css) `
  /* Palette */
  --bg: #fafafa;
  --surface: #ffffff;
  --ink: #111418;
  --ink-2: #424850;
  --muted: #7a818b;
  --line: #e7e8ec;
  --line-2: #eef0f3;
  --hover: #f4f5f7;
  --shadow-sm: 0 1px 2px rgba(16, 18, 22, 0.04);
  --shadow-md:
    0 6px 24px -8px rgba(16, 18, 22, 0.1), 0 2px 6px rgba(16, 18, 22, 0.04);
  --shadow-lg: -16px 0 48px -24px rgba(16, 18, 22, 0.18);
  --r-sm: 6px;
  --r-md: 10px;
  --r-lg: 14px;
  --ease: cubic-bezier(0.22, 0.61, 0.36, 1);

  font-family:
    "Inter",
    system-ui,
    -apple-system,
    "Segoe UI",
    sans-serif;
  font-size: 14px;
  line-height: 1.5;
  color: var(--ink);
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;

  /* ── Widget shell ──
     Pas de hauteur fixe : le widget remplit le conteneur ExB.
     Hauteur min pour conserver une apparence quand l'app le réduit.
  */
  .epw-widget {
    width: 100%;
    max-width: 720px;
    height: 100%;
    min-height: 73px;
    margin: 0 auto;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: var(--r-lg);
    box-shadow: var(--shadow-sm);
    overflow: hidden;
    position: relative;
    display: flex;
    flex-direction: column;
  }
  /* État replié : on garde le widget dans le flux normal,
     hauteur auto pour s'ajuster à la taille de l'en-tête. */
  .epw-widget.is-collapsed {
    height: auto;
    min-height: 0;
  }
  .epw-widget.is-collapsed .epw-header {
    border-bottom-color: transparent;
  }
  .epw-widget-main {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
  }
  .epw-widget.is-collapsed .epw-widget-main {
    display: none;
  }
  /* Bouton chevron toggle dans l'en-tête */
  .epw-widget-toggle {
    width: 28px;
    height: 28px;
    border: 1px solid var(--line);
    background: var(--surface);
    border-radius: 8px;
    color: var(--ink-2);
    display: grid;
    place-items: center;
    cursor: pointer;
    padding: 0;
    transition: all 0.15s var(--ease);
  }
  .epw-widget-toggle:hover {
    background: var(--hover);
    color: var(--ink);
    border-color: #d2d5db;
  }
  .epw-widget-toggle .chev {
    transition: transform 0.25s var(--ease);
  }

  /* ── Header ── */
  .epw-header {
    padding: 22px 24px 18px;
    border-bottom: 1px solid var(--line-2);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .epw-header-left {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .epw-header-icon {
    width: 28px;
    height: 28px;
    border: 1px solid var(--line);
    border-radius: 8px;
    display: grid;
    place-items: center;
    color: var(--ink-2);
    background: #fbfbfc;
  }
  .epw-eyebrow {
    font-size: 11px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--muted);
    font-weight: 500;
  }
  .epw-status {
    font-size: 12px;
    color: var(--muted);
    display: flex;
    align-items: center;
    gap: 6px;
    margin-top: 2px;
  }
  .epw-status-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #10b981;
    display: inline-block;
  }
  .epw-status-dot.warn {
    background: #f59e0b;
  }
  .epw-status-dot.err {
    background: #ef4444;
  }
  .epw-count {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-size: 11px;
    color: var(--muted);
    padding: 4px 8px;
    border: 1px solid var(--line);
    border-radius: 999px;
    background: var(--surface);
  }
  .epw-count b {
    color: var(--ink);
    font-weight: 500;
  }

  /* ── Title field ── */
  .epw-title-field {
    padding: 18px 24px 20px;
    border-bottom: 1px solid var(--line-2);
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .epw-label {
    font-size: 12px;
    color: var(--muted);
    font-weight: 500;
  }
  .epw-title-input {
    border: none;
    outline: none;
    background: transparent;
    font:
      600 22px/1.3 "Inter",
      sans-serif;
    color: var(--ink);
    padding: 4px 0;
    width: 100%;
  }
  .epw-title-input::placeholder {
    color: #b9bdc4;
    font-weight: 500;
  }

  /* ── Options inline (qualité + stats) ── */
  .epw-options {
    padding: 12px 24px 14px;
    border-bottom: 1px solid var(--line-2);
    display: flex;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
  }
  .epw-option {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    color: var(--ink-2);
  }
  .epw-option select {
    border: 1px solid var(--line);
    border-radius: 6px;
    padding: 5px 8px;
    font:
      400 12px "Inter",
      sans-serif;
    background: var(--surface);
    color: var(--ink);
    outline: none;
    cursor: pointer;
    transition: border-color 0.15s var(--ease);
  }
  .epw-option select:hover {
    border-color: #d2d5db;
  }
  .epw-option select:focus {
    border-color: var(--ink);
    box-shadow: 0 0 0 3px rgba(17, 20, 24, 0.06);
  }

  /* ── List ── */
  .epw-list-wrap {
    padding: 16px 16px 12px;
    min-height: 200px;
    flex: 1;
    overflow-y: auto;
    overscroll-behavior: contain;
    scroll-behavior: smooth;
    /* fade haut et bas pendant le scroll */
    -webkit-mask-image: linear-gradient(
      180deg,
      transparent 0,
      #000 14px,
      #000 calc(100% - 14px),
      transparent 100%
    );
    mask-image: linear-gradient(
      180deg,
      transparent 0,
      #000 14px,
      #000 calc(100% - 14px),
      transparent 100%
    );
    scrollbar-width: thin;
    scrollbar-color: #d8dade transparent;
  }
  .epw-list-wrap::-webkit-scrollbar {
    width: 8px;
  }
  .epw-list-wrap::-webkit-scrollbar-track {
    background: transparent;
  }
  .epw-list-wrap::-webkit-scrollbar-thumb {
    background: #d8dade;
    border: 2px solid var(--surface);
    border-radius: 999px;
  }
  .epw-list-wrap::-webkit-scrollbar-thumb:hover {
    background: #b9bdc4;
  }
  .epw-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .epw-card {
    display: grid;
    grid-template-columns: 36px 1fr auto;
    align-items: center;
    gap: 14px;
    padding: 14px;
    border: 1px solid var(--line);
    border-radius: var(--r-md);
    background: var(--surface);
    transition:
      border-color 0.18s var(--ease),
      background 0.18s var(--ease);
    animation: epwCardIn 0.35s var(--ease) both;
  }
  .epw-card:hover {
    border-color: #d8dade;
    background: #fcfcfd;
  }
  @keyframes epwCardIn {
    from {
      opacity: 0;
      transform: translateY(6px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  .epw-card-icon {
    width: 36px;
    height: 36px;
    border: 1px solid var(--line);
    border-radius: 8px;
    display: grid;
    place-items: center;
    color: var(--ink-2);
    background: #fbfbfc;
  }
  .epw-card-body {
    min-width: 0;
  }
  .epw-card-title {
    font-weight: 500;
    font-size: 14px;
    color: var(--ink);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .epw-card-meta {
    margin-top: 2px;
    font-size: 12px;
    color: var(--muted);
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  .epw-card-type {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-size: 11px;
    color: var(--ink-2);
  }
  .epw-card-type::before {
    content: "";
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: var(--muted);
    display: inline-block;
  }
  .epw-card-desc {
    font-size: 12px;
    color: var(--muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 320px;
  }
  .epw-card-actions {
    display: flex;
    gap: 2px;
    opacity: 0;
    transition: opacity 0.15s var(--ease);
  }
  .epw-card:hover .epw-card-actions {
    opacity: 1;
  }
  .epw-icon-btn {
    width: 28px;
    height: 28px;
    border-radius: 6px;
    border: 1px solid transparent;
    background: transparent;
    color: var(--muted);
    display: grid;
    place-items: center;
    cursor: pointer;
    transition: all 0.15s var(--ease);
    padding: 0;
  }
  .epw-icon-btn:hover {
    background: var(--hover);
    color: var(--ink);
  }
  .epw-icon-btn:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }

  /* ── Empty state ── */
  .epw-empty {
    padding: 48px 24px;
    text-align: center;
    color: var(--muted);
    border: 1px dashed var(--line);
    border-radius: var(--r-md);
    background: #fcfcfd;
  }
  .epw-empty-icon {
    width: 40px;
    height: 40px;
    border: 1px solid var(--line);
    border-radius: 10px;
    margin: 0 auto 14px;
    display: grid;
    place-items: center;
    color: var(--ink-2);
    background: var(--surface);
  }
  .epw-empty-title {
    color: var(--ink-2);
    font-weight: 500;
    font-size: 13px;
    margin-bottom: 4px;
  }
  .epw-empty-sub {
    font-size: 12px;
    color: var(--muted);
  }

  /* ── Footer ── */
  .epw-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 18px;
    border-top: 1px solid var(--line-2);
    background: #fbfbfc;
  }
  .epw-footer-hint {
    font-size: 12px;
    color: var(--muted);
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .epw-kbd {
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-size: 11px;
    padding: 2px 6px;
    border: 1px solid var(--line);
    border-bottom-width: 2px;
    border-radius: 4px;
    background: var(--surface);
    color: var(--ink-2);
  }

  /* ── Buttons ── */
  .epw-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 34px;
    padding: 0 14px;
    border-radius: 8px;
    border: 1px solid var(--line);
    background: var(--surface);
    color: var(--ink);
    font:
      500 13px/1 "Inter",
      sans-serif;
    cursor: pointer;
    transition: all 0.15s var(--ease);
    box-shadow: var(--shadow-sm);
  }
  .epw-btn:hover:not(:disabled) {
    border-color: #c9ccd2;
    background: #fcfcfd;
  }
  .epw-btn:active:not(:disabled) {
    transform: translateY(0.5px);
  }
  .epw-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  .epw-btn--primary {
    background: var(--ink);
    color: #fff;
    border-color: var(--ink);
  }
  .epw-btn--primary:hover:not(:disabled) {
    background: #000;
    border-color: #000;
  }
  .epw-btn--ghost {
    background: transparent;
    border-color: transparent;
    box-shadow: none;
    color: var(--ink-2);
  }
  .epw-btn--ghost:hover:not(:disabled) {
    background: var(--hover);
    color: var(--ink);
  }
  .epw-btn--danger {
    background: var(--surface);
    color: #b91c1c;
    border-color: var(--line);
  }
  .epw-btn--danger:hover:not(:disabled) {
    background: #fef2f2;
    border-color: #ef4444;
  }

  /* ── Generate (CTA principal) ── */
  .epw-generate-row {
    display: flex;
    justify-content: center;
    padding: 12px 18px 18px;
  }
  .epw-btn-generate {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 40px;
    padding: 0 20px;
    border-radius: 8px;
    border: 1px solid var(--ink);
    background: var(--ink);
    color: #fff;
    font:
      600 13px/1 "Inter",
      sans-serif;
    cursor: pointer;
    transition: all 0.15s var(--ease);
    box-shadow: var(--shadow-sm);
  }
  .epw-btn-generate:hover:not(:disabled) {
    background: #000;
    border-color: #000;
  }
  .epw-btn-generate:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  .epw-btn-generate.is-working {
    background: #d97706;
    border-color: #d97706;
  }
  .epw-btn-generate.is-success {
    background: #15803d;
    border-color: #15803d;
  }
  .epw-btn-generate.is-error {
    background: #b91c1c;
    border-color: #b91c1c;
  }

  /* ── Progress ── */
  .epw-progress {
    margin: 0 18px 14px;
    padding: 10px 12px;
    background: var(--hover);
    border-radius: var(--r-sm);
  }
  .epw-progress-bar-bg {
    width: 100%;
    height: 4px;
    background: #d5d8dc;
    border-radius: 2px;
    overflow: hidden;
    margin-bottom: 6px;
  }
  .epw-progress-bar {
    height: 100%;
    border-radius: 2px;
    transition: width 0.4s var(--ease);
    background: var(--ink);
  }
  .epw-progress-bar.error {
    background: #ef4444;
  }
  .epw-progress-bar.success {
    background: #10b981;
  }
  .epw-progress-msg-row {
    display: flex;
    justify-content: space-between;
    font-size: 11px;
    color: var(--muted);
  }
  .epw-progress-pct {
    font-family: "JetBrains Mono", ui-monospace, monospace;
    color: var(--ink-2);
    font-weight: 500;
  }

  /* ── Error + Summary ── */
  .epw-error {
    margin: 0 18px 14px;
    padding: 10px 12px;
    background: #fef2f2;
    border-left: 3px solid #ef4444;
    border-radius: 0 var(--r-sm) var(--r-sm) 0;
    font-size: 12px;
    color: #b91c1c;
  }
  .epw-summary {
    margin: 0 18px 14px;
    padding: 12px;
    background: #f0fdf4;
    border-left: 3px solid #10b981;
    border-radius: 0 var(--r-sm) var(--r-sm) 0;
    font-size: 12px;
    color: var(--ink-2);
  }
  .epw-summary h4 {
    margin: 0 0 8px;
    font-size: 12px;
    color: #15803d;
    font-weight: 600;
  }
  .epw-summary-row {
    display: flex;
    justify-content: space-between;
    padding: 2px 0;
  }
  .epw-summary-label {
    color: var(--muted);
  }
  .epw-summary-value {
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-weight: 500;
    color: var(--ink);
  }

  /* ── SVG icônes outline ── */
  .epw-ico {
    stroke: currentColor;
    stroke-width: 1.5;
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  /* ════════════════════════════════════════════════════════════
     Drawer : panneau latéral à l'intérieur du widget (absolute)
     ════════════════════════════════════════════════════════════ */
  .epw-scrim {
    position: absolute;
    inset: 0;
    background: rgba(17, 20, 24, 0.14);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.25s var(--ease);
    z-index: 40;
    backdrop-filter: blur(1.5px);
  }
  .epw-scrim.is-open {
    opacity: 1;
    pointer-events: auto;
  }
  .epw-drawer {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    width: 380px;
    max-width: 100%;
    background: var(--surface);
    border-left: 1px solid var(--line);
    box-shadow: var(--shadow-lg);
    transform: translateX(100%);
    transition: transform 0.35s var(--ease);
    z-index: 50;
    display: flex;
    flex-direction: column;
  }
  .epw-drawer.is-open {
    transform: translateX(0);
  }
  @media (max-width: 480px) {
    .epw-drawer {
      width: 100%;
    }
  }

  .epw-drawer-header {
    padding: 18px 22px 16px;
    border-bottom: 1px solid var(--line-2);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .epw-drawer-title {
    font-size: 15px;
    font-weight: 600;
    color: var(--ink);
  }
  .epw-drawer-sub {
    font-size: 12px;
    color: var(--muted);
    margin-top: 2px;
  }
  .epw-drawer-close {
    width: 28px;
    height: 28px;
    border-radius: 6px;
    border: 1px solid transparent;
    background: transparent;
    color: var(--muted);
    display: grid;
    place-items: center;
    cursor: pointer;
    transition: all 0.15s var(--ease);
    padding: 0;
  }
  .epw-drawer-close:hover {
    background: var(--hover);
    color: var(--ink);
  }
  .epw-drawer-body {
    flex: 1;
    overflow-y: auto;
    padding: 20px 22px;
    display: flex;
    flex-direction: column;
    gap: 18px;
    scrollbar-width: thin;
    scrollbar-color: #d8dade transparent;
  }
  .epw-drawer-body::-webkit-scrollbar {
    width: 8px;
  }
  .epw-drawer-body::-webkit-scrollbar-track {
    background: transparent;
  }
  .epw-drawer-body::-webkit-scrollbar-thumb {
    background: #d8dade;
    border: 2px solid var(--surface);
    border-radius: 999px;
  }
  .epw-drawer-body::-webkit-scrollbar-thumb:hover {
    background: #b9bdc4;
  }
  .epw-field {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .epw-field-label {
    font-size: 12px;
    color: var(--ink-2);
    font-weight: 500;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .epw-field-label .optional {
    color: var(--muted);
    font-weight: 400;
    font-size: 11px;
  }
  .epw-input,
  .epw-textarea,
  .epw-select {
    width: 100%;
    border: 1px solid var(--line);
    background: var(--surface);
    border-radius: 8px;
    padding: 10px 12px;
    font:
      400 13px/1.4 "Inter",
      sans-serif;
    color: var(--ink);
    outline: none;
    transition:
      border-color 0.15s var(--ease),
      box-shadow 0.15s var(--ease);
  }
  .epw-input:hover,
  .epw-textarea:hover,
  .epw-select:hover {
    border-color: #d2d5db;
  }
  .epw-input:focus,
  .epw-textarea:focus,
  .epw-select:focus {
    border-color: var(--ink);
    box-shadow: 0 0 0 3px rgba(17, 20, 24, 0.06);
  }
  .epw-textarea {
    min-height: 96px;
    resize: vertical;
    font-family: inherit;
  }

  .epw-type-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
  }
  .epw-type-card {
    border: 1px solid var(--line);
    background: var(--surface);
    border-radius: 10px;
    padding: 14px 10px 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    transition: all 0.18s var(--ease);
    color: var(--ink-2);
  }
  .epw-type-card:hover {
    border-color: #c9ccd2;
    background: #fcfcfd;
  }
  .epw-type-card.is-active {
    border-color: var(--ink);
    color: var(--ink);
    box-shadow: 0 0 0 3px rgba(17, 20, 24, 0.05);
  }
  .epw-type-card-icon {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    display: grid;
    place-items: center;
    border: 1px solid var(--line-2);
    background: #fbfbfc;
  }
  .epw-type-card.is-active .epw-type-card-icon {
    border-color: var(--line);
    background: #fff;
  }
  .epw-type-card-label {
    font-size: 12px;
    font-weight: 500;
  }
  .epw-drawer-footer {
    padding: 14px 18px;
    border-top: 1px solid var(--line-2);
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    background: #fbfbfc;
  }
`;
/* ── Icônes SVG outline ── */
const Icons = {
    Plus: () => ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", { className: "epw-ico", width: "14", height: "14", viewBox: "0 0 24 24" },
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", { d: "M12 5v14M5 12h14" }))),
    Close: () => ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", { className: "epw-ico", width: "14", height: "14", viewBox: "0 0 24 24" },
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", { d: "M6 6l12 12M18 6L6 18" }))),
    Chart: (p) => {
        var _a, _b;
        return ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", { className: "epw-ico", width: (_a = p.size) !== null && _a !== void 0 ? _a : 18, height: (_b = p.size) !== null && _b !== void 0 ? _b : 18, viewBox: "0 0 24 24" },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", { d: "M4 20h16" }),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", { d: "M7 16V11" }),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", { d: "M12 16V7" }),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", { d: "M17 16v-6" })));
    },
    Table: (p) => {
        var _a, _b;
        return ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", { className: "epw-ico", width: (_a = p.size) !== null && _a !== void 0 ? _a : 18, height: (_b = p.size) !== null && _b !== void 0 ? _b : 18, viewBox: "0 0 24 24" },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("rect", { x: "4", y: "5", width: "16", height: "14", rx: "1.5" }),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", { d: "M4 10h16" }),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", { d: "M10 10v9" })));
    },
    Map: (p) => {
        var _a, _b;
        return ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", { className: "epw-ico", width: (_a = p.size) !== null && _a !== void 0 ? _a : 18, height: (_b = p.size) !== null && _b !== void 0 ? _b : 18, viewBox: "0 0 24 24" },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", { d: "M9 4 4 6v14l5-2 6 2 5-2V4l-5 2-6-2z" }),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", { d: "M9 4v14" }),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", { d: "M15 6v14" })));
    },
    Doc: (p) => {
        var _a, _b;
        return ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", { className: "epw-ico", width: (_a = p.size) !== null && _a !== void 0 ? _a : 15, height: (_b = p.size) !== null && _b !== void 0 ? _b : 15, viewBox: "0 0 24 24" },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", { d: "M14 4H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V9z" }),
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", { d: "M14 4v5h5" })));
    },
    Edit: () => ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", { className: "epw-ico", width: "14", height: "14", viewBox: "0 0 24 24" },
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", { d: "M4 20h4l10-10-4-4L4 16v4z" }),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", { d: "M14 6l4 4" }))),
    Trash: () => ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", { className: "epw-ico", width: "14", height: "14", viewBox: "0 0 24 24" },
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", { d: "M4 7h16" }),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", { d: "M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2" }),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", { d: "M6 7l1 12a2 2 0 002 2h6a2 2 0 002-2l1-12" }))),
    ArrowUp: () => ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", { className: "epw-ico", width: "12", height: "12", viewBox: "0 0 24 24" },
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", { d: "M12 19V5M5 12l7-7 7 7" }))),
    ArrowDown: () => ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", { className: "epw-ico", width: "12", height: "12", viewBox: "0 0 24 24" },
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", { d: "M12 5v14M5 12l7 7 7-7" }))),
    Refresh: () => ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", { className: "epw-ico", width: "14", height: "14", viewBox: "0 0 24 24" },
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", { d: "M3 12a9 9 0 0115-6.7L21 8" }),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", { d: "M21 3v5h-5" }),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", { d: "M21 12a9 9 0 01-15 6.7L3 16" }),
        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", { d: "M3 21v-5h5" }))),
};
const TYPE_META = {
    chart: { label: "Chart", Icon: Icons.Chart },
    table: { label: "Table", Icon: Icons.Table },
    map: { label: "Carte", Icon: Icons.Map },
};
class ExportPdfWidget extends jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.PureComponent {
    constructor(props) {
        var _a, _b, _c, _d, _e, _f, _g;
        super(props);
        this.abortController = null;
        /** Bascule l'état replié / déplié du widget */
        this.toggleCollapsed = () => {
            this.setState((prev) => {
                const next = !prev.isCollapsed;
                return { isCollapsed: next };
            });
        };
        // ─── Gestion de la progression ───
        this.updateProgress = (msg, pct) => {
            this.setState({ progressMsg: msg, progressPct: pct });
        };
        // ════════════════════════════════════════════════════════════════
        //  Détection des widgets disponibles dans l'app (runtime)
        // ════════════════════════════════════════════════════════════════
        /** Détermine le type d'un widget à partir de son uri/label */
        this.classifyWidget = (uri, label) => {
            const u = (uri || "").toLowerCase();
            const l = (label || "").toLowerCase();
            if (u.includes("chart") ||
                l.includes("chart") ||
                l.includes("graphique") ||
                l.includes("diagramme"))
                return "chart";
            if (u.includes("arcgis-map") ||
                u.includes("webmap") ||
                u.includes("mapview") ||
                (u.includes("map") && !u.includes("bitmap") && !u.includes("heatmap")) ||
                l.includes("carte") ||
                (l.includes("map") && !l.includes("bitmap")))
                return "map";
            if (u.includes("table") ||
                u.includes("feature-info") ||
                u.includes("attribute-table") ||
                l.includes("table") ||
                l.includes("tableau") ||
                l.includes("données"))
                return "table";
            if (u.includes("indicator") ||
                u.includes("gauge") ||
                u.includes("number") ||
                u.includes("kpi") ||
                l.includes("indicator") ||
                l.includes("indicateur") ||
                l.includes("kpi"))
                return "indicator";
            return "other";
        };
        /** Lit la liste des widgets de l'app depuis le store ExB */
        this.refreshAvailableWidgets = () => {
            var _a;
            const widgets = [];
            try {
                const state = (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.getAppStore)().getState();
                const appConfig = ((_a = state === null || state === void 0 ? void 0 : state.appStateInBuilder) === null || _a === void 0 ? void 0 : _a.appConfig) || (state === null || state === void 0 ? void 0 : state.appConfig);
                const widgetsObj = (appConfig === null || appConfig === void 0 ? void 0 : appConfig.widgets)
                    ? typeof appConfig.widgets.toJS === "function"
                        ? appConfig.widgets.toJS()
                        : appConfig.widgets
                    : {};
                const systemPatterns = [
                    "layout-",
                    "controller",
                    "placeholder",
                    "header",
                    "footer",
                    "menu",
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
                ];
                Object.keys(widgetsObj).forEach((wid) => {
                    var _a, _b;
                    if (wid === this.props.id)
                        return;
                    const w = widgetsObj[wid];
                    if (!w)
                        return;
                    const uri = (w.uri || ((_a = w.manifest) === null || _a === void 0 ? void 0 : _a.uri) || "").toLowerCase();
                    if (!uri)
                        return;
                    const label = w.label || ((_b = w.manifest) === null || _b === void 0 ? void 0 : _b.label) || wid;
                    const lowerAll = `${uri} ${label.toLowerCase()} ${wid.toLowerCase()}`;
                    if (systemPatterns.some((p) => lowerAll.includes(p)))
                        return;
                    widgets.push({
                        id: wid,
                        label,
                        type: this.classifyWidget(uri, label),
                    });
                });
            }
            catch (e) {
                console.warn("[Export PDF] Erreur détection widgets:", e);
            }
            widgets.sort((a, b) => {
                const order = { map: 0, chart: 1, indicator: 2, table: 3, other: 4 };
                const t = order[a.type] - order[b.type];
                return t !== 0 ? t : a.label.localeCompare(b.label);
            });
            this.setState({ availableWidgets: widgets });
        };
        // ════════════════════════════════════════════════════════════════
        //  Gestion des éléments du rapport (édités par l'utilisateur final)
        // ════════════════════════════════════════════════════════════════
        this.generateElementId = () => `el_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
        /** Ouvre le panneau d'ajout avec un brouillon vide (type Carte par défaut) */
        this.openAddPanel = () => {
            this.setState({
                isAddPanelOpen: true,
                draftElement: {
                    id: this.generateElementId(),
                    title: "",
                    type: "map",
                    widgetId: "",
                    widgetLabel: "",
                    description: "",
                },
            });
        };
        /** Ferme le panneau sans enregistrer */
        this.closeAddPanel = () => {
            this.setState({ isAddPanelOpen: false, draftElement: null });
        };
        /** Met à jour un champ du brouillon en cours de saisie */
        this.updateDraft = (field, value) => {
            this.setState((prev) => {
                var _a;
                if (!prev.draftElement)
                    return prev;
                const draft = Object.assign(Object.assign({}, prev.draftElement), { [field]: value });
                // Resync widgetLabel automatique quand on change le widget
                if (field === "widgetId" && value) {
                    const w = prev.availableWidgets.find((x) => x.id === value);
                    if (w) {
                        draft.widgetLabel = w.label;
                        if (!((_a = draft.title) === null || _a === void 0 ? void 0 : _a.trim()))
                            draft.title = w.label;
                    }
                }
                // Reset widgetId si on change de type (incompatible)
                if (field === "type") {
                    draft.widgetId = "";
                    draft.widgetLabel = "";
                }
                return { draftElement: draft };
            });
        };
        /** Valide le brouillon et l'ajoute à la liste, puis ferme le panneau */
        this.confirmDraft = () => {
            this.setState((prev) => {
                var _a, _b;
                if (!prev.draftElement)
                    return prev;
                // Validation minimale : un titre OU un widget lié
                const d = prev.draftElement;
                if (!((_a = d.title) === null || _a === void 0 ? void 0 : _a.trim()) && !((_b = d.widgetId) === null || _b === void 0 ? void 0 : _b.trim())) {
                    // Rien à enregistrer — on ferme silencieusement
                    return { isAddPanelOpen: false, draftElement: null };
                }
                return {
                    reportElements: [...prev.reportElements, d],
                    isAddPanelOpen: false,
                    draftElement: null,
                };
            });
        };
        /** Supprime un élément */
        this.removeElement = (id) => {
            this.setState((prev) => ({
                reportElements: prev.reportElements.filter((e) => e.id !== id),
            }));
        };
        /** Met à jour un champ d'un élément */
        this.updateElement = (id, field, value) => {
            this.setState((prev) => {
                const next = prev.reportElements.map((el) => {
                    var _a;
                    if (el.id !== id)
                        return el;
                    const updated = Object.assign(Object.assign({}, el), { [field]: value });
                    // Resync widgetLabel quand on change widgetId
                    if (field === "widgetId" && value) {
                        const w = prev.availableWidgets.find((x) => x.id === value);
                        if (w) {
                            updated.widgetLabel = w.label;
                            if (!((_a = updated.title) === null || _a === void 0 ? void 0 : _a.trim())) {
                                updated.title = w.label;
                            }
                        }
                    }
                    return updated;
                });
                return { reportElements: next };
            });
        };
        /** Déplace un élément haut/bas */
        this.moveElement = (id, direction) => {
            this.setState((prev) => {
                const idx = prev.reportElements.findIndex((e) => e.id === id);
                if (idx < 0)
                    return prev;
                const target = idx + direction;
                if (target < 0 || target >= prev.reportElements.length)
                    return prev;
                const next = [...prev.reportElements];
                [next[idx], next[target]] = [next[target], next[idx]];
                return { reportElements: next };
            });
        };
        // ─── Workflow principal ───
        this.handleGenerate = () => __awaiter(this, void 0, void 0, function* () {
            var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
            const { config } = this.props;
            const { reportTitle, quality, includeStats } = this.state;
            // Vérifier la configuration
            const gpServiceUrl = (_b = (_a = config === null || config === void 0 ? void 0 : config.gpServiceUrl) === null || _a === void 0 ? void 0 : _a.trim()) !== null && _b !== void 0 ? _b : "";
            if (!gpServiceUrl) {
                this.setState({
                    phase: "error",
                    errorMsg: "URL du GP Service non configurée. Ouvrez les paramètres du widget.",
                });
                return;
            }
            // Créer un AbortController pour permettre l'annulation
            this.abortController = new AbortController();
            const { signal } = this.abortController;
            try {
                // ── Phase 1 : Capture ──
                this.setState({
                    phase: "capturing",
                    progressPct: 0,
                    progressMsg: "Démarrage de la capture...",
                    errorMsg: "",
                    gpResult: null,
                    summaryVisible: false,
                });
                // ═══════════════════════════════════════════════════════════
                //  SOURCE DE VÉRITÉ : this.state.reportElements
                //  L'utilisateur final compose la liste dans le widget runtime.
                //  Les éléments avec widgetId vide sont ignorés pour la capture
                //  mais conservés dans le payload (pour les sections sans capture
                //  comme une description seule).
                // ═══════════════════════════════════════════════════════════
                const reportElementsJS = this.state.reportElements;
                // Conversion reportElements → selectedWidgets pour le capture-engine
                // Un élément avec widgetId vide = ignoré pour la capture mais resté
                // dans reportElementsJS pour qu'il apparaisse dans le payload final.
                const derivedSelectedWidgets = reportElementsJS
                    .filter((el) => el.widgetId && el.widgetId.trim() !== "")
                    .map((el) => ({
                    widgetId: el.widgetId,
                    widgetLabel: el.widgetLabel || el.title || el.widgetId,
                    widgetType: el.type,
                    enabled: true,
                    customTitle: el.title || undefined,
                }));
                // Convertir la config des widgets sélectionnés en plain JS (Immutable → Array)
                const rawConfig = config.selectedWidgets;
                const legacySelectedWidgetsJS = rawConfig
                    ? typeof rawConfig.toJS === "function"
                        ? rawConfig.toJS()
                        : Array.isArray(rawConfig)
                            ? rawConfig.map((w) => typeof (w === null || w === void 0 ? void 0 : w.toJS) === "function" ? w.toJS() : Object.assign({}, w))
                            : []
                    : [];
                // Priorité à reportElements si non-vide, sinon fallback legacy
                const selectedWidgetsJS = derivedSelectedWidgets.length > 0
                    ? derivedSelectedWidgets
                    : legacySelectedWidgetsJS;
                const enabledWidgetsJS = selectedWidgetsJS.filter((w) => w.enabled);
                console.log(`[Export PDF] reportElements: ${reportElementsJS.length}, ` +
                    `derivedSelectedWidgets: ${derivedSelectedWidgets.length}, ` +
                    `legacy: ${legacySelectedWidgetsJS.length}, ` +
                    `final: ${enabledWidgetsJS.length}`);
                const captureOptions = {
                    scale: (_c = config.captureScale) !== null && _c !== void 0 ? _c : 2,
                    maxWidth: (_d = config.maxImageWidth) !== null && _d !== void 0 ? _d : 2400,
                    delayMs: (_e = config.captureDelayMs) !== null && _e !== void 0 ? _e : 500,
                    // Sélection des widgets à capturer — fallback "all" si liste vide
                    selectionMode: config.widgetSelectionMode === "selected" &&
                        enabledWidgetsJS.length > 0
                        ? "selected"
                        : "all",
                    selectedWidgetIds: enabledWidgetsJS.map((w) => w.widgetId),
                    // Config complète des widgets sélectionnés (pour customTitle dans capture-engine)
                    selectedWidgets: enabledWidgetsJS,
                };
                console.log("[Export PDF] captureOptions:", JSON.stringify({
                    selectionMode: captureOptions.selectionMode,
                    selectedWidgetIds: captureOptions.selectedWidgetIds,
                }));
                const captureResult = yield (0,_utils_capture_engine__WEBPACK_IMPORTED_MODULE_2__.captureAllWidgets)(captureOptions, (step, pct) => {
                    // Phase capture = 0-40% de la barre
                    this.updateProgress(step, Math.round(pct * 0.4));
                });
                // ═══════════════════════════════════════════════════
                //  ENRICHISSEMENT DYNAMIQUE DES TABLES
                //  1. Filtrage par widgets sélectionnés (si mode "selected")
                //  2. Priorité à la config manuelle (selectedWidgets)
                //  3. Sinon, auto-détection via DataSourceManager
                //  4. Sinon, utiliser ce qui a été capturé du DOM
                // ═══════════════════════════════════════════════════
                // Convertir Immutable List → plain JS pour éviter les bugs de lecture
                // (w.enabled retourne toujours undefined sur Immutable Map sans conversion)
                // Réutilise selectedWidgetsJS dérivé plus haut (qui combine reportElements + legacy).
                const selectedWidgetsConfigJS = selectedWidgetsJS;
                // Widgets de type table présents dans les settings (cochés OU décochés)
                const configuredTableWidgets = selectedWidgetsConfigJS.filter((w) => w.widgetType === "table");
                // Widgets de type table cochés uniquement
                const enabledTableWidgets = configuredTableWidgets.filter((w) => w.enabled);
                // Règle : si des tables sont configurées ET au moins une est cochée
                //   → n'inclure QUE les tables cochées (enabled)
                // Sinon (aucune configurée, ou toutes décochées) → garder toutes les tables capturées
                // Note: si enabledTableWidgets.length === 0 (bug config ou aucune cochée),
                //   on ne filtre PAS pour éviter "Aucun widget capturé" à tort.
                const filteredTableData = configuredTableWidgets.length > 0 && enabledTableWidgets.length > 0
                    ? captureResult.tableData.filter((table) => enabledTableWidgets.some((w) => 
                    // Correspondance par widgetId (fiable, prioritaire)
                    (w.widgetId && w.widgetId === table.widgetId) ||
                        (w.widgetId && w.widgetId === table.dataSourceId) ||
                        // Correspondance par label (fallback)
                        (w.widgetLabel &&
                            table.title &&
                            (table.title
                                .toLowerCase()
                                .includes(w.widgetLabel.toLowerCase()) ||
                                w.widgetLabel
                                    .toLowerCase()
                                    .includes(table.title.toLowerCase())))))
                    : captureResult.tableData;
                console.log(`[Export PDF] Tables: ${captureResult.tableData.length} capturées → ${filteredTableData.length} affichées` +
                    ` (${configuredTableWidgets.length} configurées, ${enabledTableWidgets.length} cochées)`);
                // Récupérer toutes les sources de données des tables (auto-détection)
                let autoDetectedSources = [];
                try {
                    autoDetectedSources = (0,_utils_data_source_helper__WEBPACK_IMPORTED_MODULE_4__.getAllTableDataSources)();
                    console.log(`[Export PDF] Auto-détection: ${autoDetectedSources.length} sources de tables trouvées`);
                }
                catch (e) {
                    console.warn("[Export PDF] Erreur auto-détection:", e);
                }
                const enrichedTableData = filteredTableData.map((table) => {
                    // ── Méthode 1: Config manuelle (prioritaire) ──
                    // Correspondance par widgetId (fiable) ou par label en fallback
                    const widgetConfig = selectedWidgetsConfigJS.find((w) => w.widgetType === "table" &&
                        w.enabled &&
                        (w.widgetId === table.widgetId ||
                            w.widgetId === table.dataSourceId ||
                            (w.widgetLabel &&
                                table.title &&
                                (table.title
                                    .toLowerCase()
                                    .includes(w.widgetLabel.toLowerCase()) ||
                                    w.widgetLabel
                                        .toLowerCase()
                                        .includes(table.title.toLowerCase())))));
                    // Appliquer customTitle si saisi dans les settings (toutes méthodes)
                    const resolveTitle = (base) => { var _a; return ((_a = widgetConfig === null || widgetConfig === void 0 ? void 0 : widgetConfig.customTitle) === null || _a === void 0 ? void 0 : _a.trim()) || base; };
                    if (widgetConfig === null || widgetConfig === void 0 ? void 0 : widgetConfig.layerUrl) {
                        console.log(`[Export PDF] Table "${table.title}" → Config manuelle: ${widgetConfig.layerUrl}`);
                        return Object.assign(Object.assign({}, table), { title: resolveTitle(table.title), layerUrl: widgetConfig.layerUrl, whereClause: widgetConfig.whereClause || table.whereClause || "1=1", outFields: widgetConfig.outFields || table.outFields || "*" });
                    }
                    // ── Méthode 2: LayerUrl déjà capturé (via capture-engine) ──
                    if (table.layerUrl) {
                        console.log(`[Export PDF] Table "${table.title}" → Déjà capturé: ${table.layerUrl}`);
                        return Object.assign(Object.assign({}, table), { title: resolveTitle(table.title) });
                    }
                    // ── Méthode 3: Auto-détection via DataSourceManager ──
                    if (table.dataSourceId) {
                        const autoSource = autoDetectedSources.find((s) => s.dataSourceId === table.dataSourceId);
                        if (autoSource === null || autoSource === void 0 ? void 0 : autoSource.layerUrl) {
                            console.log(`[Export PDF] Table "${table.title}" → Auto-détecté: ${autoSource.layerUrl}`);
                            return Object.assign(Object.assign({}, table), { title: resolveTitle(table.title), layerUrl: autoSource.layerUrl, whereClause: autoSource.whereClause || table.whereClause || "1=1" });
                        }
                    }
                    // ── Méthode 4: Correspondance par titre ──
                    const matchByTitle = autoDetectedSources.find((s) => s.layerTitle &&
                        table.title &&
                        (s.layerTitle.toLowerCase().includes(table.title.toLowerCase()) ||
                            table.title.toLowerCase().includes(s.layerTitle.toLowerCase())));
                    if (matchByTitle === null || matchByTitle === void 0 ? void 0 : matchByTitle.layerUrl) {
                        console.log(`[Export PDF] Table "${table.title}" → Match par titre: ${matchByTitle.layerUrl}`);
                        return Object.assign(Object.assign({}, table), { title: resolveTitle(table.title), layerUrl: matchByTitle.layerUrl, whereClause: matchByTitle.whereClause || table.whereClause || "1=1" });
                    }
                    console.log(`[Export PDF] Table "${table.title}" → Pas de layerUrl (données DOM uniquement)`);
                    return Object.assign(Object.assign({}, table), { title: resolveTitle(table.title) });
                });
                // Mettre à jour le captureResult avec les tableData enrichies
                const enrichedCaptureResult = Object.assign(Object.assign({}, captureResult), { tableData: enrichedTableData });
                this.setState({ captureResult: enrichedCaptureResult });
                // Vérifier qu'on a capturé quelque chose
                const totalCaptures = enrichedCaptureResult.mapImages.length +
                    enrichedCaptureResult.chartImages.length +
                    enrichedCaptureResult.tableData.length +
                    enrichedCaptureResult.indicatorValues.length +
                    enrichedCaptureResult.otherWidgets.length +
                    (((_f = enrichedCaptureResult.maps) === null || _f === void 0 ? void 0 : _f.length) || 0) +
                    (((_g = enrichedCaptureResult.charts) === null || _g === void 0 ? void 0 : _g.length) || 0);
                if (totalCaptures === 0) {
                    this.setState({
                        phase: "error",
                        errorMsg: "Aucun widget capturé. Vérifiez que les widgets sont visibles.",
                    });
                    return;
                }
                // ── Phase 2 : Envoi au GP Service ──
                this.setState({ phase: "submitting" });
                // ═══════════════════════════════════════════════════
                // RÉCUPÉRATION DU TOKEN (dynamique uniquement)
                // ═══════════════════════════════════════════════════
                let authToken = "";
                try {
                    authToken = yield (0,_utils_data_source_helper__WEBPACK_IMPORTED_MODULE_4__.getAuthToken)();
                    console.log("[Export PDF] Token dynamique:", authToken
                        ? "Oui (" + authToken.substring(0, 20) + "...)"
                        : "Non / Service public");
                }
                catch (e) {
                    console.warn("[Export PDF] Erreur récupération token dynamique:", e);
                }
                const gpResult = yield (0,_utils_gp_service_client__WEBPACK_IMPORTED_MODULE_3__.executeGPWorkflow)(enrichedCaptureResult, {
                    gpServiceUrl,
                    title: reportTitle,
                    organisme: (_h = config.organisme) !== null && _h !== void 0 ? _h : "",
                    quality,
                    includeStats,
                    authToken, // Token pour les Feature Layers sécurisés
                    pollingIntervalMs: (_j = config.pollingIntervalMs) !== null && _j !== void 0 ? _j : 2000,
                    jobTimeoutMs: (_k = config.jobTimeoutMs) !== null && _k !== void 0 ? _k : 300000,
                    // ── Nouveaux champs depuis la refonte UI ──
                    reportElements: reportElementsJS,
                    generatePdf: (_l = config === null || config === void 0 ? void 0 : config.generatePdf) !== null && _l !== void 0 ? _l : false,
                }, (step, pct) => {
                    // Phase GP = 40-100% de la barre
                    const phase = pct < 50 ? "submitting" : pct < 95 ? "processing" : "downloading";
                    this.setState({
                        phase,
                        progressPct: 40 + Math.round(pct * 0.6),
                        progressMsg: step,
                    });
                }, signal);
                this.abortController = null;
                // ── Succès ──
                this.setState({
                    phase: "success",
                    progressPct: 100,
                    progressMsg: "Rapport PDF généré avec succès !",
                    gpResult,
                    summaryVisible: true,
                });
            }
            catch (err) {
                // Si annulation volontaire, ne pas afficher d'erreur
                if (signal.aborted)
                    return;
                this.abortController = null;
                this.setState({
                    phase: "error",
                    errorMsg: (_m = err.message) !== null && _m !== void 0 ? _m : "Erreur inconnue",
                    progressPct: 0,
                });
            }
        });
        // ─── Annuler la génération en cours ───
        this.handleCancel = () => {
            var _a;
            (_a = this.abortController) === null || _a === void 0 ? void 0 : _a.abort();
            this.abortController = null;
            this.setState({
                phase: "idle",
                progressPct: 0,
                progressMsg: "",
                errorMsg: "",
            });
        };
        // ─── Réinitialiser ───
        this.handleReset = () => {
            this.setState({
                phase: "idle",
                progressPct: 0,
                progressMsg: "",
                errorMsg: "",
                captureResult: null,
                gpResult: null,
                summaryVisible: false,
            });
        };
        // ════════════════════════════════════════════════════════════════
        //  Raccourcis clavier globaux : ⌘K (ouvrir), Esc (fermer), ⌘+Enter (valider)
        // ════════════════════════════════════════════════════════════════
        this.handleKeyDown = (e) => {
            const { isAddPanelOpen } = this.state;
            // ⌘K / Ctrl+K → ouvrir le drawer
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                if (!isAddPanelOpen)
                    this.openAddPanel();
                return;
            }
            // Si drawer ouvert : Esc ferme, ⌘+Enter valide
            if (isAddPanelOpen) {
                if (e.key === "Escape")
                    this.closeAddPanel();
                else if ((e.metaKey || e.ctrlKey) && e.key === "Enter")
                    this.confirmDraft();
            }
        };
        // ════════════════════════════════════════════════════════════════
        //  Rendu d'une carte élément (utilisé dans la liste)
        // ════════════════════════════════════════════════════════════════
        this.renderCard = (el, idx, total, isWorking) => {
            const meta = TYPE_META[el.type];
            const I = meta.Icon;
            return ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { key: el.id, className: "epw-card" },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-card-icon" },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(I, { size: 16 })),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-card-body" },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-card-title" }, el.title || (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("em", { style: { color: "#b9bdc4" } }, "Sans titre")),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-card-meta" },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "epw-card-type" }, meta.label),
                        el.widgetLabel && ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "epw-card-desc" }, el.widgetLabel)),
                        el.description && ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "epw-card-desc" },
                            "\u2014 ",
                            el.description)))),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-card-actions" },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", className: "epw-icon-btn", onClick: () => {
                            this.moveElement(el.id, -1);
                        }, disabled: idx === 0 || isWorking, title: "Monter" },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Icons.ArrowUp, null)),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", className: "epw-icon-btn", onClick: () => {
                            this.moveElement(el.id, 1);
                        }, disabled: idx === total - 1 || isWorking, title: "Descendre" },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Icons.ArrowDown, null)),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", className: "epw-icon-btn", onClick: () => {
                            this.removeElement(el.id);
                        }, disabled: isWorking, title: "Supprimer" },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Icons.Trash, null)))));
        };
        // Initialisation depuis la config — l'admin peut pré-remplir une liste
        // d'éléments par défaut via le setting, mais l'utilisateur final l'édite ici.
        const rawElements = (_a = props.config) === null || _a === void 0 ? void 0 : _a.reportElements;
        const initialElements = rawElements
            ? typeof rawElements.toJS === "function"
                ? rawElements.toJS()
                : Array.isArray(rawElements)
                    ? rawElements.map((e) => typeof (e === null || e === void 0 ? void 0 : e.toJS) === "function" ? e.toJS() : Object.assign({}, e))
                    : []
            : [];
        this.state = {
            phase: "idle",
            reportTitle: (_c = (_b = props.config) === null || _b === void 0 ? void 0 : _b.defaultTitle) !== null && _c !== void 0 ? _c : "Rapport des Indicateurs",
            quality: (_e = (_d = props.config) === null || _d === void 0 ? void 0 : _d.quality) !== null && _e !== void 0 ? _e : "standard",
            includeStats: (_g = (_f = props.config) === null || _f === void 0 ? void 0 : _f.includeStats) !== null && _g !== void 0 ? _g : true,
            progressPct: 0,
            progressMsg: "",
            errorMsg: "",
            captureResult: null,
            gpResult: null,
            summaryVisible: false,
            reportElements: initialElements,
            availableWidgets: [],
            isAddPanelOpen: false,
            draftElement: null,
            isCollapsed: false,
        };
    }
    componentDidMount() {
        // Détection initiale des widgets disponibles
        this.refreshAvailableWidgets();
        // Raccourcis clavier : ⌘K (ouvrir), Esc (fermer), ⌘+Enter (valider)
        window.addEventListener("keydown", this.handleKeyDown);
    }
    componentWillUnmount() {
        var _a;
        window.removeEventListener("keydown", this.handleKeyDown);
        (_a = this.abortController) === null || _a === void 0 ? void 0 : _a.abort();
    }
    // ─── Mise à jour quand la config change ───
    componentDidUpdate(prevProps) {
        var _a, _b;
        if (prevProps.config !== this.props.config) {
            const cfg = this.props.config;
            if (cfg != null) {
                this.setState({
                    quality: (_a = cfg.quality) !== null && _a !== void 0 ? _a : "standard",
                    includeStats: (_b = cfg.includeStats) !== null && _b !== void 0 ? _b : true,
                });
            }
        }
    }
    // ─── Rendu principal ───
    render() {
        var _a, _b, _c, _d;
        const { phase, reportTitle, quality, progressPct, progressMsg, errorMsg, captureResult, gpResult, summaryVisible, reportElements, availableWidgets, isAddPanelOpen, draftElement, isCollapsed, } = this.state;
        const widgetsByType = {
            map: availableWidgets.filter((w) => w.type === "map"),
            chart: availableWidgets.filter((w) => w.type === "chart"),
            table: availableWidgets.filter((w) => w.type === "table" || w.type === "indicator"),
        };
        const draftMatchingWidgets = draftElement
            ? widgetsByType[draftElement.type] || []
            : [];
        const isWorking = phase !== "idle" && phase !== "success" && phase !== "error";
        // Statut affiché dans le header (à côté du dot vert)
        const statusInfo = (() => {
            if (phase === "error")
                return { text: "Erreur — voir détails", cls: "err" };
            if (phase === "success")
                return { text: "Rapport généré", cls: "" };
            if (isWorking)
                return { text: progressMsg || "Travail en cours…", cls: "warn" };
            return { text: "Prêt", cls: "" };
        })();
        const generateBtnLabel = phase === "error"
            ? "Réessayer"
            : phase === "success"
                ? "Nouveau rapport"
                : isWorking
                    ? "Annuler"
                    : "Générer le PDF";
        const generateBtnClass = phase === "error"
            ? "epw-btn-generate is-error"
            : phase === "success"
                ? "epw-btn-generate is-success"
                : isWorking
                    ? "epw-btn-generate is-working"
                    : "epw-btn-generate";
        const generateBtnAction = () => {
            if (phase === "error" || phase === "success")
                this.handleReset();
            else if (isWorking)
                this.handleCancel();
            else
                void this.handleGenerate();
        };
        return ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "jimu-widget", css: widgetStyles },
            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("section", { className: `epw-widget${isCollapsed ? " is-collapsed" : ""}`, "aria-label": "G\u00E9n\u00E9rateur de rapport" },
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("header", { className: "epw-header" },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-header-left" },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "epw-header-icon" },
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Icons.Doc, null)),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", null,
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-eyebrow" }, "G\u00E9n\u00E9rateur de rapport"),
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-status" },
                                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: `epw-status-dot ${statusInfo.cls}` }),
                                statusInfo.text))),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { display: "flex", alignItems: "center", gap: 10 } },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "epw-count" },
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("b", null, reportElements.length),
                            " \u00E9l\u00E9ment",
                            reportElements.length > 1 ? "s" : ""),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", className: "epw-widget-toggle", onClick: this.toggleCollapsed, title: isCollapsed ? "Ouvrir" : "Fermer", "aria-label": isCollapsed ? "Ouvrir le widget" : "Fermer le widget", "aria-expanded": !isCollapsed },
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", { className: "epw-ico chev", width: "14", height: "14", viewBox: "0 0 24 24", style: {
                                    transform: isCollapsed ? "rotate(-180deg)" : "rotate(0)",
                                } },
                                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", { d: "M6 9l6 6 6-6" }))))),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-widget-main" },
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-title-field" },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("label", { className: "epw-label", htmlFor: "epw-rep-title" }, "Titre du rapport"),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("input", { id: "epw-rep-title", className: "epw-title-input", value: reportTitle, onChange: (e) => {
                                this.setState({ reportTitle: e.target.value });
                            }, disabled: isWorking, placeholder: "Sans titre" })),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-list-wrap" }, reportElements.length === 0 ? ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-empty" },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-empty-icon" },
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Icons.Plus, null)),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-empty-title" }, "Aucun \u00E9l\u00E9ment pour l\u2019instant"),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-empty-sub" }, "Ajoutez un graphique, un tableau ou une carte."))) : ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-list" }, reportElements.map((el, idx) => this.renderCard(el, idx, reportElements.length, isWorking))))),
                    (isWorking || phase === "success" || phase === "error") && ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-progress" },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-progress-bar-bg" },
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: `epw-progress-bar${phase === "error"
                                    ? " error"
                                    : phase === "success"
                                        ? " success"
                                        : ""}`, style: { width: `${progressPct}%` } })),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-progress-msg-row" },
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, progressMsg),
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "epw-progress-pct" },
                                progressPct,
                                "%")))),
                    phase === "error" && errorMsg !== "" && ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-error" },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("strong", null, "Erreur :"),
                        " ",
                        errorMsg)),
                    phase === "success" && summaryVisible && captureResult != null && ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-summary" },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("h4", null, "Rapport g\u00E9n\u00E9r\u00E9 avec succ\u00E8s"),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-summary-row" },
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "epw-summary-label" }, "Cartes"),
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "epw-summary-value" }, captureResult.mapImages.length)),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-summary-row" },
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "epw-summary-label" }, "Graphiques"),
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "epw-summary-value" }, captureResult.chartImages.length)),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-summary-row" },
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "epw-summary-label" }, "Tableaux"),
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "epw-summary-value" }, captureResult.tableData.length)),
                        (gpResult === null || gpResult === void 0 ? void 0 : gpResult.resultJson) != null && ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.Fragment, null,
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-summary-row" },
                                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "epw-summary-label" }, "Pages"),
                                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "epw-summary-value" }, (_a = gpResult.resultJson.pages) !== null && _a !== void 0 ? _a : "—")),
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-summary-row" },
                                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "epw-summary-label" }, "Taille"),
                                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "epw-summary-value" }, gpResult.resultJson.pdf_size_kb != null
                                    ? `${gpResult.resultJson.pdf_size_kb} Ko`
                                    : "—")),
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-summary-row" },
                                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "epw-summary-label" }, "Dur\u00E9e"),
                                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "epw-summary-value" }, gpResult.resultJson.elapsed_seconds != null
                                    ? `${gpResult.resultJson.elapsed_seconds}s`
                                    : "—")))))),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-generate-row" },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", className: generateBtnClass, onClick: generateBtnAction },
                            isWorking && (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Loading, { type: "SECONDARY" }),
                            generateBtnLabel)),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("footer", { className: "epw-footer" },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-footer-hint" },
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "epw-kbd" }, "\u2318"),
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "epw-kbd" }, "K"),
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", null, "pour ajouter rapidement")),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { display: "flex", gap: 6 } },
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", className: "epw-btn epw-btn--ghost", onClick: this.refreshAvailableWidgets, disabled: isWorking, title: "Rafra\u00EEchir la liste des widgets de l'app" },
                                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Icons.Refresh, null)),
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", className: "epw-btn", onClick: this.openAddPanel, disabled: isWorking || isAddPanelOpen },
                                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Icons.Plus, null),
                                "Ajouter")))),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: `epw-scrim${isAddPanelOpen ? " is-open" : ""}`, onClick: this.closeAddPanel, "aria-hidden": !isAddPanelOpen }),
                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("aside", { className: `epw-drawer${isAddPanelOpen ? " is-open" : ""}`, role: "dialog", "aria-label": "Ajouter un \u00E9l\u00E9ment", "aria-hidden": !isAddPanelOpen }, draftElement !== null && ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.Fragment, null,
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-drawer-header" },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", null,
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-drawer-title" }, "Nouvel \u00E9l\u00E9ment"),
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-drawer-sub" }, "Composez un bloc pour votre rapport")),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", className: "epw-drawer-close", onClick: this.closeAddPanel, "aria-label": "Fermer" },
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(Icons.Close, null))),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-drawer-body" },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-field" },
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-field-label" }, "Type d\u2019\u00E9l\u00E9ment"),
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-type-grid" }, ["chart", "table", "map"].map((t) => {
                                const meta = TYPE_META[t];
                                const I = meta.Icon;
                                const active = draftElement.type === t;
                                return ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { key: t, type: "button", className: `epw-type-card${active ? " is-active" : ""}`, onClick: () => {
                                        this.updateDraft("type", t);
                                    } },
                                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "epw-type-card-icon" },
                                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)(I, { size: 16 })),
                                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "epw-type-card-label" }, meta.label)));
                            }))),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-field" },
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("label", { className: "epw-field-label", htmlFor: "epw-draft-widget" },
                                "Widget li\u00E9",
                                draftMatchingWidgets.length === 0 && ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "optional" }, "aucun de ce type"))),
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("select", { id: "epw-draft-widget", className: "epw-select", value: (_b = draftElement.widgetId) !== null && _b !== void 0 ? _b : "", onChange: (e) => {
                                    this.updateDraft("widgetId", e.target.value);
                                } },
                                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", { value: "" }, "\u2014 S\u00E9lectionner \u2014"),
                                draftMatchingWidgets.map((w) => ((0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", { key: w.id, value: w.id }, w.label))))),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-field" },
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("label", { className: "epw-field-label", htmlFor: "epw-draft-title" }, "Titre de l\u2019\u00E9l\u00E9ment"),
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("input", { id: "epw-draft-title", className: "epw-input", type: "text", value: (_c = draftElement.title) !== null && _c !== void 0 ? _c : "", onChange: (e) => {
                                    this.updateDraft("title", e.target.value);
                                }, placeholder: "Ex. \u00C9volution des ventes 2025", autoComplete: "off" })),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-field" },
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("label", { className: "epw-field-label", htmlFor: "epw-draft-desc" },
                                "Description ",
                                (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "optional" }, "facultatif")),
                            (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("textarea", { id: "epw-draft-desc", className: "epw-textarea", value: (_d = draftElement.description) !== null && _d !== void 0 ? _d : "", onChange: (e) => {
                                    this.updateDraft("description", e.target.value);
                                }, placeholder: "Ajoutez du contexte, une source ou une note interne\u2026" }))),
                    (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { className: "epw-drawer-footer" },
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", className: "epw-drawer-btn epw-drawer-btn--ghost", onClick: this.closeAddPanel }, "Annuler"),
                        (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { type: "button", className: "epw-drawer-btn epw-drawer-btn--primary", onClick: this.confirmDraft }, "Valider"))))))));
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9leHBvcnQtcGRmLXdpZGdldC9kaXN0L3J1bnRpbWUvd2lkZ2V0LmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTs7Ozs7Ozs7OztHQVVHOzs7Ozs7Ozs7O0FBRUgsMkNBQTJDO0FBRTNDLCtDQUErQztBQUMvQyxNQUFNLEtBQUssR0FBRyxJQUFJLENBQUM7QUFPVztBQUU5Qiw4Q0FBOEM7QUFDOUMsSUFBSSxvQkFBb0IsR0FBUSxJQUFJLENBQUM7QUFDckMsSUFBSSxpQkFBaUIsR0FBcUIsSUFBSSxHQUFHLEVBQUUsQ0FBQztBQUNwRCwyREFBMkQ7QUFDM0QsSUFBSSxzQkFBc0IsR0FBK0IsSUFBSSxDQUFDO0FBRTlEOztHQUVHO0FBQ0gsU0FBZSxrQkFBa0I7OztRQUMvQixJQUFJLGlCQUFpQixDQUFDLElBQUksR0FBRyxDQUFDO1lBQUUsT0FBTyxpQkFBaUIsQ0FBQztRQUV6RCxPQUFPLENBQUMsR0FBRyxDQUFDLG1EQUFtRCxDQUFDLENBQUM7UUFFakUsOENBQThDO1FBQzlDLElBQUksQ0FBQztZQUNILE1BQU0sY0FBYyxHQUFHLE1BQU0saUJBQWlCLEVBQUUsQ0FBQztZQUNqRCxJQUFJLGNBQWMsRUFBRSxDQUFDO2dCQUNuQixNQUFNLE9BQU8sR0FBRyxxQkFBYyxDQUFDLG9CQUFvQiw4REFBSSxLQUFJLEVBQUUsQ0FBQztnQkFDOUQsT0FBTyxDQUFDLEdBQUcsQ0FBQyw0QkFBNEIsRUFBRSxPQUFPLENBQUMsQ0FBQztnQkFDbkQsS0FBSyxNQUFNLE1BQU0sSUFBSSxPQUFPLEVBQUUsQ0FBQztvQkFDN0IsTUFBTSxRQUFRLEdBQUcsb0JBQWMsQ0FBQyxrQkFBa0IsK0RBQUcsTUFBTSxDQUFDLENBQUM7b0JBQzdELElBQUksUUFBUSxhQUFSLFFBQVEsdUJBQVIsUUFBUSxDQUFFLElBQUksRUFBRSxDQUFDO3dCQUNuQixpQkFBaUIsQ0FBQyxHQUFHLENBQUMsTUFBTSxFQUFFLFFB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QztJQUNKLENBQUM7Q0FDRjtBQUVPLFNBQVMsMkJBQTJCLENBQUMsR0FBRyxJQUFJLHFCQUF1QixHQUFHLEdBQUcsRUFBQyxDQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL3lvdXItZXh0ZW5zaW9ucy93aWRnZXRzL2V4cG9ydC1wZGYtd2lkZ2V0L3NyYy9ydW50aW1lL3V0aWxzL2NhcHR1cmUtZW5naW5lLnRzIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9leHBvcnQtcGRmLXdpZGdldC9zcmMvcnVudGltZS91dGlscy9kYXRhLXNvdXJjZS1oZWxwZXIudHMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL3lvdXItZXh0ZW5zaW9ucy93aWRnZXRzL2V4cG9ydC1wZGYtd2lkZ2V0L3NyYy9ydW50aW1lL3V0aWxzL2dwLXNlcnZpY2UtY2xpZW50LnRzIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiamltdS1hcmNnaXNcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImppbXUtY29yZVwiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiamltdS11aVwiIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvZGVmaW5lIHByb3BlcnR5IGdldHRlcnMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvZW5zdXJlIGNodW5rIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL2dldCBqYXZhc2NyaXB0IGNodW5rIGZpbGVuYW1lIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL2hhc093blByb3BlcnR5IHNob3J0aGFuZCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9sb2FkIHNjcmlwdCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9tYWtlIG5hbWVzcGFjZSBvYmplY3QiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvcHVibGljUGF0aCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9qc29ucCBjaHVuayBsb2FkaW5nIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi9qaW11LWNvcmUvbGliL3NldC1wdWJsaWMtcGF0aC50cyIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4veW91ci1leHRlbnNpb25zL3dpZGdldHMvZXhwb3J0LXBkZi13aWRnZXQvc3JjL3J1bnRpbWUvd2lkZ2V0LnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyIvKipcbiAqIGNhcHR1cmUtZW5naW5lLnRzXG4gKiBNb3RldXIgZGUgY2FwdHVyZSBkZXMgd2lkZ2V0cyBBcmNHSVMgRXhwZXJpZW5jZSBCdWlsZGVyLlxuICpcbiAqIENhcHR1cmUgbGVzIHdpZGdldHMgdmlzaWJsZXMgZGFucyBsJ2FwcGxpY2F0aW9uIEV4QiA6XG4gKiAgIC0gQ2FydGVzIChNYXBWaWV3LnRha2VTY3JlZW5zaG90ICsgaHRtbDJjYW52YXMgZmFsbGJhY2spXG4gKiAgIC0gR3JhcGhpcXVlcyAoY2FudmFzLnRvRGF0YVVSTCAvIFNWR+KGkmNhbnZhcyAvIGh0bWwyY2FudmFzKVxuICogICAtIFRhYmxlYXV4IChET00gcGFyc2luZyArIHNjcmVlbnNob3QgKyBxdWVyeSBGZWF0dXJlIExheWVyKVxuICogICAtIEluZGljYXRldXJzIChleHRyYWN0aW9uIHZhbGV1ciArIHNjcmVlbnNob3QpXG4gKiAgIC0gQXV0cmVzIHdpZGdldHMgKGh0bWwyY2FudmFzIGfDqW7DqXJpcXVlKVxuICovXG5cbi8qIGdsb2JhbCBIVE1MQ2FudmFzRWxlbWVudCwgSFRNTEVsZW1lbnQgKi9cblxuLy8gTWV0dHJlIGEgdHJ1ZSBwb3VyIGFjdGl2ZXIgbGVzIGxvZ3MgZGUgZGVidWdcbmNvbnN0IERFQlVHID0gdHJ1ZTtcblxuaW1wb3J0IHtcbiAgZ2V0TGF5ZXJVcmxGcm9tRGF0YVNvdXJjZSxcbiAgZ2V0QWxsVGFibGVEYXRhU291cmNlcyxcbiAgZ2V0RmlsdGVyRnJvbURhdGFTb3VyY2UsXG4gIGRlYnVnVGFibGVXaWRnZXRDb25maWcsXG59IGZyb20gXCIuL2RhdGEtc291cmNlLWhlbHBlclwiO1xuXG4vLyBDYWNoZSBwb3VyIE1hcFZpZXdNYW5hZ2VyIGV0IHZpZXdzIHRyb3V2w6llc1xubGV0IGNhY2hlZE1hcFZpZXdNYW5hZ2VyOiBhbnkgPSBudWxsO1xubGV0IGNhY2hlZEFyY0dJU1ZpZXdzOiBNYXA8c3RyaW5nLCBhbnk+ID0gbmV3IE1hcCgpO1xuLy8gQ2FjaGUgcG91ciBsZXMgRGF0YVNvdXJjZXMgZGVzIHRhYmxlcyAow6l2aXRlciByZS1jYWxjdWwpXG5sZXQgY2FjaGVkVGFibGVEYXRhU291cmNlczogTWFwPHN0cmluZywgc3RyaW5nPiB8IG51bGwgPSBudWxsO1xuXG4vKipcbiAqIFJlY2hlcmNoZSB0b3V0ZXMgbGVzIHZpZXdzIEFyY0dJUyBkaXNwb25pYmxlcyBkYW5zIGwnYXBwbGljYXRpb25cbiAqL1xuYXN5bmMgZnVuY3Rpb24gZmluZEFsbEFyY0dJU1ZpZXdzKCk6IFByb21pc2U8TWFwPHN0cmluZywgYW55Pj4ge1xuICBpZiAoY2FjaGVkQXJjR0lTVmlld3Muc2l6ZSA+IDApIHJldHVybiBjYWNoZWRBcmNHSVNWaWV3cztcblxuICBjb25zb2xlLmxvZyhcIltDYXB0dXJlXSBSZWNoZXJjaGUgZGUgdG91dGVzIGxlcyB2aWV3cyBBcmNHSVMuLi5cIik7XG5cbiAgLy8gTcOpdGhvZGUgMTogVmlhIE1hcFZpZXdNYW5hZ2VyIChqaW11LWFyY2dpcylcbiAgdHJ5IHtcbiAgICBjb25zdCBtYXBWaWV3TWFuYWdlciA9IGF3YWl0IGdldE1hcFZpZXdNYW5hZ2VyKCk7XG4gICAgaWYgKG1hcFZpZXdNYW5hZ2VyKSB7XG4gICAgICBjb25zdCB2aWV3SWRzID0gbWFwVmlld01hbmFnZXIuZ2V0QWxsSmltdU1hcFZpZXdJZHM/LigpIHx8IFtdO1xuICAgICAgY29uc29sZS5sb2coXCJbQ2FwdHVyZV0gSmltdU1hcFZpZXcgSURzOlwiLCB2aWV3SWRzKTtcbiAgICAgIGZvciAoY29uc3Qgdmlld0lkIG9mIHZpZXdJZHMpIHtcbiAgICAgICAgY29uc3QgamltdVZpZXcgPSBtYXBWaWV3TWFuYWdlci5nZXRKaW11TWFwVmlld0J5SWQ/Lih2aWV3SWQpO1xuICAgICAgICBpZiAoamltdVZpZXc/LnZpZXcpIHtcbiAgICAgICAgICBjYWNoZWRBcmNHSVNWaWV3cy5zZXQodmlld0lkLCBqaW11Vmlldy52aWV3KTtcbiAgICAgICAgICBjb25zb2xlLmxvZyhgW0NhcHR1cmVdIFZpZXcgQXJjR0lTIHRyb3V2w6llOiAke3ZpZXdJZH1gKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfSBjYXRjaCAoZXJyKSB7XG4gICAgY29uc29sZS5sb2coXCJbQ2FwdHVyZV0gRXJyZXVyIE1hcFZpZXdNYW5hZ2VyOlwiLCBlcnIpO1xuICB9XG5cbiAgLy8gTcOpdGhvZGUgMjogVmlhIHJlcXVpcmUgZ2xvYmFsIChBTUQpXG4gIHRyeSB7XG4gICAgY29uc3QgcmVxID0gKHdpbmRvdyBhcyBhbnkpLnJlcXVpcmU7XG4gICAgaWYgKHJlcT8uZGVmaW5lZD8uKFwiZXNyaS92aWV3cy9NYXBWaWV3XCIpKSB7XG4gICAgICBjb25zb2xlLmxvZyhcIltDYXB0dXJlXSBNb2R1bGUgZXNyaS92aWV3cy9NYXBWaWV3IGTDqWZpbmlcIik7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmVcbiAgfVxuXG4gIC8vIE3DqXRob2RlIDM6IENoZXJjaGVyIGRhbnMgbGUgRE9NIGxlcyDDqWzDqW1lbnRzIGF2ZWMgX192aWV3XG4gIHRyeSB7XG4gICAgZG9jdW1lbnRcbiAgICAgIC5xdWVyeVNlbGVjdG9yQWxsKFwiLmVzcmktdmlldywgLmVzcmktdmlldy1yb290LCAuZXNyaS11aVwiKVxuICAgICAgLmZvckVhY2goKGVsLCBpZHgpID0+IHtcbiAgICAgICAgY29uc3QgdmlldyA9XG4gICAgICAgICAgKGVsIGFzIGFueSkuX192aWV3IHx8IChlbCBhcyBhbnkpLl92aWV3IHx8IChlbCBhcyBhbnkpLnZpZXc7XG4gICAgICAgIGlmICh2aWV3Py50YWtlU2NyZWVuc2hvdCkge1xuICAgICAgICAgIGNvbnN0IGtleSA9IGBkb20tdmlldy0ke2lkeH1gO1xuICAgICAgICAgIGlmICghY2FjaGVkQXJjR0lTVmlld3MuaGFzKGtleSkpIHtcbiAgICAgICAgICAgIGNhY2hlZEFyY0dJU1ZpZXdzLnNldChrZXksIHZpZXcpO1xuICAgICAgICAgICAgY29uc29sZS5sb2coYFtDYXB0dXJlXSBWaWV3IHRyb3V2w6llIGRhbnMgRE9NOiAke2tleX1gKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmVcbiAgfVxuXG4gIC8vIE3DqXRob2RlIDQ6IFZpYSB3aW5kb3cuX19BUkNHSVNfVklFV19fIChwYXJmb2lzIGV4cG9zw6kgcGFyIEV4QilcbiAgdHJ5IHtcbiAgICBjb25zdCBnbG9iYWxWaWV3ID1cbiAgICAgICh3aW5kb3cgYXMgYW55KS5fX0FSQ0dJU19WSUVXX18gfHwgKHdpbmRvdyBhcyBhbnkpLmFyY2dpc1ZpZXc7XG4gICAgaWYgKGdsb2JhbFZpZXc/LnRha2VTY3JlZW5zaG90KSB7XG4gICAgICBjYWNoZWRBcmNHSVNWaWV3cy5zZXQoXCJnbG9iYWwtdmlld1wiLCBnbG9iYWxWaWV3KTtcbiAgICAgIGNvbnNvbGUubG9nKFwiW0NhcHR1cmVdIFZpZXcgZ2xvYmFsZSB0cm91dsOpZVwiKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZVxuICB9XG5cbiAgY29uc29sZS5sb2coYFtDYXB0dXJlXSBUb3RhbCB2aWV3cyB0cm91dsOpZXM6ICR7Y2FjaGVkQXJjR0lTVmlld3Muc2l6ZX1gKTtcbiAgcmV0dXJuIGNhY2hlZEFyY0dJU1ZpZXdzO1xufVxuXG4vKipcbiAqIFRlbnRlIGRlIGNoYXJnZXIgTWFwVmlld01hbmFnZXIgZGVwdWlzIGppbXUtYXJjZ2lzXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIGdldE1hcFZpZXdNYW5hZ2VyKCk6IFByb21pc2U8YW55PiB7XG4gIGlmIChjYWNoZWRNYXBWaWV3TWFuYWdlcikgcmV0dXJuIGNhY2hlZE1hcFZpZXdNYW5hZ2VyO1xuXG4gIHRyeSB7XG4gICAgLy8gTcOpdGhvZGUgMTogSW1wb3J0IGR5bmFtaXF1ZVxuICAgIGNvbnN0IGppbXVBcmNnaXMgPSBhd2FpdCBpbXBvcnQoXCJqaW11LWFyY2dpc1wiKTtcbiAgICBpZiAoamltdUFyY2dpcz8uTWFwVmlld01hbmFnZXIpIHtcbiAgICAgIGNhY2hlZE1hcFZpZXdNYW5hZ2VyID0gamltdUFyY2dpcy5NYXBWaWV3TWFuYWdlci5nZXRJbnN0YW5jZSgpO1xuICAgICAgY29uc29sZS5sb2coXCJbQ2FwdHVyZV0gTWFwVmlld01hbmFnZXIgY2hhcmfDqSB2aWEgaW1wb3J0XCIpO1xuICAgICAgcmV0dXJuIGNhY2hlZE1hcFZpZXdNYW5hZ2VyO1xuICAgIH1cbiAgfSBjYXRjaCAoZXJyKSB7XG4gICAgY29uc29sZS5sb2coXCJbQ2FwdHVyZV0gSW1wb3J0IGppbXUtYXJjZ2lzIMOpY2hvdcOpOlwiLCBlcnIpO1xuICB9XG5cbiAgLy8gTcOpdGhvZGUgMjogVmlhIHdpbmRvdyBnbG9iYWwgKGZhbGxiYWNrKVxuICB0cnkge1xuICAgIGlmICgod2luZG93IGFzIGFueSkuamltdUFyY2dpcz8uTWFwVmlld01hbmFnZXIpIHtcbiAgICAgIGNhY2hlZE1hcFZpZXdNYW5hZ2VyID0gKFxuICAgICAgICB3aW5kb3cgYXMgYW55XG4gICAgICApLmppbXVBcmNnaXMuTWFwVmlld01hbmFnZXIuZ2V0SW5zdGFuY2UoKTtcbiAgICAgIGNvbnNvbGUubG9nKFwiW0NhcHR1cmVdIE1hcFZpZXdNYW5hZ2VyIHRyb3V2w6kgdmlhIHdpbmRvdy5qaW11QXJjZ2lzXCIpO1xuICAgICAgcmV0dXJuIGNhY2hlZE1hcFZpZXdNYW5hZ2VyO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlXG4gIH1cblxuICAvLyBNw6l0aG9kZSAzOiBWaWEgX21hcFZpZXdNYW5hZ2VyIGdsb2JhbCAoRXhCIGludGVybmUpXG4gIHRyeSB7XG4gICAgaWYgKCh3aW5kb3cgYXMgYW55KS5fbWFwVmlld01hbmFnZXIpIHtcbiAgICAgIGNhY2hlZE1hcFZpZXdNYW5hZ2VyID0gKHdpbmRvdyBhcyBhbnkpLl9tYXBWaWV3TWFuYWdlcjtcbiAgICAgIGNvbnNvbGUubG9nKFwiW0NhcHR1cmVdIE1hcFZpZXdNYW5hZ2VyIHRyb3V2w6kgdmlhIF9tYXBWaWV3TWFuYWdlclwiKTtcbiAgICAgIHJldHVybiBjYWNoZWRNYXBWaWV3TWFuYWdlcjtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZVxuICB9XG5cbiAgcmV0dXJuIG51bGw7XG59XG5cbi8qKlxuICogQ2FwdHVyZSB1bmUgY2FydGUgdmlhIEppbXVNYXBWaWV3LnRha2VTY3JlZW5zaG90IChtw6l0aG9kZSBvZmZpY2llbGxlKVxuICogQXZlYyBmYWxsYmFjayBzdXIgdG91dGVzIGxlcyB2aWV3cyB0cm91dsOpZXNcbiAqL1xuYXN5bmMgZnVuY3Rpb24gY2FwdHVyZU1hcFZpYUppbXVNYXBWaWV3KFxuICB3aWRnZXRJZDogc3RyaW5nLFxuICBvcHRpb25zOiBDYXB0dXJlT3B0aW9ucyxcbik6IFByb21pc2U8eyBkYXRhVXJsOiBzdHJpbmc7IGV4dGVudDogTWFwRXh0ZW50IHwgbnVsbCB9IHwgbnVsbD4ge1xuICB0cnkge1xuICAgIGNvbnN0IG1hcFZpZXdNYW5hZ2VyID0gYXdhaXQgZ2V0TWFwVmlld01hbmFnZXIoKTtcbiAgICBpZiAoIW1hcFZpZXdNYW5hZ2VyKSB7XG4gICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgXCJbQ2FwdHVyZV0gTWFwVmlld01hbmFnZXIgbm9uIGRpc3BvbmlibGUsIHRlbnRhdGl2ZSBmaW5kQWxsQXJjR0lTVmlld3MuLi5cIixcbiAgICAgICk7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIE9idGVuaXIgdG91dGVzIGxlcyBKaW11TWFwVmlld3NcbiAgICAgIGNvbnN0IGppbXVNYXBWaWV3SWRzID0gbWFwVmlld01hbmFnZXIuZ2V0QWxsSmltdU1hcFZpZXdJZHM/LigpIHx8IFtdO1xuICAgICAgY29uc29sZS5sb2coXCJbQ2FwdHVyZV0gSmltdU1hcFZpZXcgSURzIGRpc3BvbmlibGVzOlwiLCBqaW11TWFwVmlld0lkcyk7XG5cbiAgICAgIGZvciAoY29uc3Qgdmlld0lkIG9mIGppbXVNYXBWaWV3SWRzKSB7XG4gICAgICAgIGNvbnN0IGppbXVNYXBWaWV3ID0gbWFwVmlld01hbmFnZXIuZ2V0SmltdU1hcFZpZXdCeUlkPy4odmlld0lkKTtcbiAgICAgICAgaWYgKCFqaW11TWFwVmlldz8udmlldykgY29udGludWU7XG5cbiAgICAgICAgLy8gVsOpcmlmaWVyIHNpIGNldHRlIHZ1ZSBjb3JyZXNwb25kIGF1IHdpZGdldCBkZW1hbmTDqVxuICAgICAgICBpZiAodmlld0lkLmluY2x1ZGVzKHdpZGdldElkKSB8fCBqaW11TWFwVmlldy5tYXBXaWRnZXRJZCA9PT0gd2lkZ2V0SWQpIHtcbiAgICAgICAgICBjb25zb2xlLmxvZyhgW0NhcHR1cmVdIEppbXVNYXBWaWV3IHRyb3V2w6llIHBvdXIgd2lkZ2V0ICR7d2lkZ2V0SWR9YCk7XG5cbiAgICAgICAgICBjb25zdCB2aWV3ID0gamltdU1hcFZpZXcudmlldztcbiAgICAgICAgICBpZiAodmlldy50YWtlU2NyZWVuc2hvdCkge1xuICAgICAgICAgICAgY29uc3Qgc2NyZWVuc2hvdCA9IGF3YWl0IHZpZXcudGFrZVNjcmVlbnNob3Qoe1xuICAgICAgICAgICAgICBmb3JtYXQ6IFwicG5nXCIsXG4gICAgICAgICAgICAgIHF1YWxpdHk6IDk1LFxuICAgICAgICAgICAgICB3aWR0aDogb3B0aW9ucy5tYXhXaWR0aCxcbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICBsZXQgZXh0ZW50OiBNYXBFeHRlbnQgfCBudWxsID0gbnVsbDtcbiAgICAgICAgICAgIGlmICh2aWV3LmV4dGVudCkge1xuICAgICAgICAgICAgICBleHRlbnQgPSB7XG4gICAgICAgICAgICAgICAgeG1pbjogdmlldy5leHRlbnQueG1pbixcbiAgICAgICAgICAgICAgICB5bWluOiB2aWV3LmV4dGVudC55bWluLFxuICAgICAgICAgICAgICAgIHhtYXg6IHZpZXcuZXh0ZW50LnhtYXgsXG4gICAgICAgICAgICAgICAgeW1heDogdmlldy5leHRlbnQueW1heCxcbiAgICAgICAgICAgICAgICBzcGF0aWFsUmVmZXJlbmNlOiB7XG4gICAgICAgICAgICAgICAgICB3a2lkOiB2aWV3LmV4dGVudC5zcGF0aWFsUmVmZXJlbmNlPy53a2lkID8/IDQzMjYsXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgIGBbQ2FwdHVyZV0g4pyTIFNjcmVlbnNob3QgSmltdU1hcFZpZXc6ICR7c2NyZWVuc2hvdC5kYXRhVXJsPy5sZW5ndGggfHwgMH0gY2FyYWN0w6hyZXNgLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIHJldHVybiB7IGRhdGFVcmw6IHNjcmVlbnNob3QuZGF0YVVybCwgZXh0ZW50IH07XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIEZhbGxiYWNrOiBlc3NheWVyIGF2ZWMgVE9VVEVTIGxlcyB2aWV3cyBkaXNwb25pYmxlcyAocGFzIGRlIGZpbHRyYWdlIHBhciB3aWRnZXRJZClcbiAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICBcIltDYXB0dXJlXSBBdWN1bmUgdmlldyBjb3JyZXNwb25kYW50ZSwgZXNzYWkgYXZlYyBwcmVtacOocmUgdmlldyBkaXNwb25pYmxlLi4uXCIsXG4gICAgICApO1xuICAgICAgZm9yIChjb25zdCB2aWV3SWQgb2YgamltdU1hcFZpZXdJZHMpIHtcbiAgICAgICAgY29uc3QgamltdU1hcFZpZXcgPSBtYXBWaWV3TWFuYWdlci5nZXRKaW11TWFwVmlld0J5SWQ/Lih2aWV3SWQpO1xuICAgICAgICBpZiAoamltdU1hcFZpZXc/LnZpZXc/LnRha2VTY3JlZW5zaG90KSB7XG4gICAgICAgICAgY29uc29sZS5sb2coYFtDYXB0dXJlXSBVdGlsaXNhdGlvbiBkZSAke3ZpZXdJZH0gY29tbWUgZmFsbGJhY2tgKTtcbiAgICAgICAgICBjb25zdCB2aWV3ID0gamltdU1hcFZpZXcudmlldztcbiAgICAgICAgICBjb25zdCBzY3JlZW5zaG90ID0gYXdhaXQgdmlldy50YWtlU2NyZWVuc2hvdCh7XG4gICAgICAgICAgICBmb3JtYXQ6IFwicG5nXCIsXG4gICAgICAgICAgICBxdWFsaXR5OiA5NSxcbiAgICAgICAgICAgIHdpZHRoOiBvcHRpb25zLm1heFdpZHRoLFxuICAgICAgICAgIH0pO1xuICAgICAgICAgIGxldCBleHRlbnQ6IE1hcEV4dGVudCB8IG51bGwgPSBudWxsO1xuICAgICAgICAgIGlmICh2aWV3LmV4dGVudCkge1xuICAgICAgICAgICAgZXh0ZW50ID0ge1xuICAgICAgICAgICAgICB4bWluOiB2aWV3LmV4dGVudC54bWluLFxuICAgICAgICAgICAgICB5bWluOiB2aWV3LmV4dGVudC55bWluLFxuICAgICAgICAgICAgICB4bWF4OiB2aWV3LmV4dGVudC54bWF4LFxuICAgICAgICAgICAgICB5bWF4OiB2aWV3LmV4dGVudC55bWF4LFxuICAgICAgICAgICAgICBzcGF0aWFsUmVmZXJlbmNlOiB7XG4gICAgICAgICAgICAgICAgd2tpZDogdmlldy5leHRlbnQuc3BhdGlhbFJlZmVyZW5jZT8ud2tpZCA/PyA0MzI2LFxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfTtcbiAgICAgICAgICB9XG4gICAgICAgICAgcmV0dXJuIHsgZGF0YVVybDogc2NyZWVuc2hvdC5kYXRhVXJsLCBleHRlbnQgfTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfSBjYXRjaCAoZXJyKSB7XG4gICAgY29uc29sZS5sb2coXCJbQ2FwdHVyZV0gRXJyZXVyIGNhcHR1cmVNYXBWaWFKaW11TWFwVmlldzpcIiwgZXJyKTtcbiAgfVxuXG4gIC8vIEZhbGxiYWNrOiB1dGlsaXNlciBmaW5kQWxsQXJjR0lTVmlld3MgcG91ciB0cm91dmVyIG4naW1wb3J0ZSBxdWVsbGUgdmlld1xuICB0cnkge1xuICAgIGNvbnN0IGFsbFZpZXdzID0gYXdhaXQgZmluZEFsbEFyY0dJU1ZpZXdzKCk7XG4gICAgaWYgKGFsbFZpZXdzLnNpemUgPiAwKSB7XG4gICAgICBjb25zdCBmaXJzdEVudHJ5ID0gYWxsVmlld3MuZW50cmllcygpLm5leHQoKS52YWx1ZSBhc1xuICAgICAgICB8IFtzdHJpbmcsIGFueV1cbiAgICAgICAgfCB1bmRlZmluZWQ7XG4gICAgICBpZiAoZmlyc3RFbnRyeSkge1xuICAgICAgICBjb25zdCBbdmlld0tleSwgdmlld10gPSBmaXJzdEVudHJ5O1xuICAgICAgICBjb25zb2xlLmxvZyhgW0NhcHR1cmVdIEZhbGxiYWNrOiB1dGlsaXNhdGlvbiBkZSAke3ZpZXdLZXl9YCk7XG4gICAgICAgIGlmICh2aWV3Py50YWtlU2NyZWVuc2hvdCkge1xuICAgICAgICAgIGNvbnN0IHNjcmVlbnNob3QgPSBhd2FpdCB2aWV3LnRha2VTY3JlZW5zaG90KHtcbiAgICAgICAgICAgIGZvcm1hdDogXCJwbmdcIixcbiAgICAgICAgICAgIHF1YWxpdHk6IDk1LFxuICAgICAgICAgICAgd2lkdGg6IG9wdGlvbnMubWF4V2lkdGgsXG4gICAgICAgICAgfSk7XG4gICAgICAgICAgbGV0IGV4dGVudDogTWFwRXh0ZW50IHwgbnVsbCA9IG51bGw7XG4gICAgICAgICAgaWYgKHZpZXcuZXh0ZW50KSB7XG4gICAgICAgICAgICBleHRlbnQgPSB7XG4gICAgICAgICAgICAgIHhtaW46IHZpZXcuZXh0ZW50LnhtaW4sXG4gICAgICAgICAgICAgIHltaW46IHZpZXcuZXh0ZW50LnltaW4sXG4gICAgICAgICAgICAgIHhtYXg6IHZpZXcuZXh0ZW50LnhtYXgsXG4gICAgICAgICAgICAgIHltYXg6IHZpZXcuZXh0ZW50LnltYXgsXG4gICAgICAgICAgICAgIHNwYXRpYWxSZWZlcmVuY2U6IHtcbiAgICAgICAgICAgICAgICB3a2lkOiB2aWV3LmV4dGVudC5zcGF0aWFsUmVmZXJlbmNlPy53a2lkID8/IDQzMjYsXG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB9O1xuICAgICAgICAgIH1cbiAgICAgICAgICByZXR1cm4geyBkYXRhVXJsOiBzY3JlZW5zaG90LmRhdGFVcmwsIGV4dGVudCB9O1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9IGNhdGNoIChlcnIyKSB7XG4gICAgY29uc29sZS5sb2coXCJbQ2FwdHVyZV0gRXJyZXVyIGZpbmRBbGxBcmNHSVNWaWV3czpcIiwgZXJyMik7XG4gIH1cblxuICByZXR1cm4gbnVsbDtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBDYXB0dXJlZEltYWdlIHtcbiAgZGF0YTogc3RyaW5nOyAvLyBkYXRhOmltYWdlL3BuZztiYXNlNjQsLi4uXG4gIHRpdGxlOiBzdHJpbmc7XG4gIHR5cGU6IFwibWFwXCIgfCBcImNoYXJ0XCIgfCBcInRhYmxlXCIgfCBcImluZGljYXRvclwiIHwgXCJ3aWRnZXRcIjtcbiAgd2lkdGg/OiBudW1iZXI7XG4gIGhlaWdodD86IG51bWJlcjtcbn1cblxuLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4vLyAgQVBQUk9DSEUgSFlCUklERTogQ29uZmlndXJhdGlvbiBkZXMgZ3JhcGhpcXVlcyBwb3VyIHLDqWfDqW7DqXJhdGlvblxuLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG5leHBvcnQgaW50ZXJmYWNlIENoYXJ0RGF0YVBvaW50IHtcbiAgbGFiZWw6IHN0cmluZztcbiAgdmFsdWU6IG51bWJlcjtcbiAgY29sb3I/OiBzdHJpbmc7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgQ2hhcnRDb25maWcge1xuICBjaGFydFR5cGU6XG4gICAgfCBcImJhclwiXG4gICAgfCBcImxpbmVcIlxuICAgIHwgXCJwaWVcIlxuICAgIHwgXCJhcmVhXCJcbiAgICB8IFwic2NhdHRlclwiXG4gICAgfCBcImRvbnV0XCJcbiAgICB8IFwiY29sdW1uXCJcbiAgICB8IFwidW5rbm93blwiO1xuICB0aXRsZTogc3RyaW5nO1xuICBkZXNjcmlwdGlvbj86IHN0cmluZzsgLy8gRGVzY3JpcHRpb24vc291cy10aXRyZSBkdSBncmFwaGlxdWUgKGFmZmljaMOpIGVuIGJhcylcbiAgZGF0YTogQ2hhcnREYXRhUG9pbnRbXTtcbiAgeEF4aXNMYWJlbD86IHN0cmluZztcbiAgeUF4aXNMYWJlbD86IHN0cmluZztcbiAgY29sb3JzPzogc3RyaW5nW107XG4gIGxlZ2VuZD86IHN0cmluZ1tdO1xuICAvLyBEb25uw6llcyBicnV0ZXMgcG91ciByw6lnw6luw6lyYXRpb24gYXZhbmPDqWVcbiAgc2VyaWVzPzogQXJyYXk8e1xuICAgIG5hbWU6IHN0cmluZztcbiAgICBkYXRhOiBudW1iZXJbXTtcbiAgICBjb2xvcj86IHN0cmluZzsgLy8gQ291bGV1ciBkZSBsYSBzw6lyaWVcbiAgICB3aGVyZT86IHN0cmluZzsgLy8gQ2xhdXNlIFdIRVJFIHBvdXIgZmlsdHJlciAobXVsdGktc8OpcmllcylcbiAgfT47XG4gIGNhdGVnb3JpZXM/OiBzdHJpbmdbXTtcbiAgLy8gVVJMIGR1IEZlYXR1cmUgTGF5ZXIgc291cmNlIChwb3VyIHF1ZXJ5IGPDtHTDqSBzZXJ2ZXVyKVxuICBsYXllclVybD86IHN0cmluZztcbiAgLy8gQ2hhbXBzIHV0aWxpc8OpcyAocG91ciBxdWVyeSBjw7R0w6kgc2VydmV1cilcbiAgY2F0ZWdvcnlGaWVsZD86IHN0cmluZztcbiAgdmFsdWVGaWVsZD86IHN0cmluZztcbiAgLy8gQ2xhdXNlIFdIRVJFIGR1IGRhdGFWaWV3IChmaWx0cmUgc3RhdGlxdWUgZGUgbGEgc291cmNlIGRlIGRvbm7DqWVzKVxuICB3aGVyZUNsYXVzZT86IHN0cmluZztcbn1cblxuZXhwb3J0IGludGVyZmFjZSBDYXB0dXJlZENoYXJ0IHtcbiAgLy8gSW1hZ2UgY2FwdHVyw6llIChmYWxsYmFjaylcbiAgaW1hZ2U/OiBzdHJpbmc7IC8vIGRhdGE6aW1hZ2UvcG5nO2Jhc2U2NCwuLi5cbiAgdGl0bGU6IHN0cmluZztcbiAgLy8gQ29uZmlndXJhdGlvbiBwb3VyIHLDqWfDqW7DqXJhdGlvbiBzZXJ2ZXVyIChwcmlvcml0YWlyZSBzaSBkaXNwb25pYmxlKVxuICBjb25maWc/OiBDaGFydENvbmZpZztcbiAgLy8gTW9kZTogJ2ltYWdlJyA9IHV0aWxpc2VyIGNhcHR1cmUsICdjb25maWcnID0gcsOpZ8OpbsOpcmVyXG4gIG1vZGU6IFwiaW1hZ2VcIiB8IFwiY29uZmlnXCIgfCBcImJvdGhcIjtcbn1cblxuLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4vLyAgQVBQUk9DSEUgSFlCUklERTogQ29uZmlndXJhdGlvbiBkZXMgY2FydGVzXG4vLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbmV4cG9ydCBpbnRlcmZhY2UgTWFwQ29uZmlnIHtcbiAgd2ViTWFwSWQ/OiBzdHJpbmc7XG4gIHdlYk1hcEFzSlNPTj86IHN0cmluZzsgLy8gSlNPTiBjb21wbGV0IHBvdXIgYXJjcHkubXAuQ29udmVydFdlYk1hcFRvQXJjR0lTUHJvamVjdFxuICBsYXllcnM/OiBBcnJheTx7XG4gICAgdXJsOiBzdHJpbmc7XG4gICAgdGl0bGU6IHN0cmluZztcbiAgICB2aXNpYmxlOiBib29sZWFuO1xuICB9PjtcbiAgZXh0ZW50PzogTWFwRXh0ZW50O1xuICBiYXNlbWFwPzogc3RyaW5nO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIENhcHR1cmVkTWFwIHtcbiAgLy8gSW1hZ2UgY2FwdHVyw6llIChmYWxsYmFjaylcbiAgaW1hZ2U/OiBzdHJpbmc7XG4gIHRpdGxlOiBzdHJpbmc7XG4gIC8vIENvbmZpZ3VyYXRpb24gcG91ciByw6lnw6luw6lyYXRpb25cbiAgY29uZmlnPzogTWFwQ29uZmlnO1xuICBleHRlbnQ/OiBNYXBFeHRlbnQ7XG4gIG1vZGU6IFwiaW1hZ2VcIiB8IFwiY29uZmlnXCIgfCBcImJvdGhcIjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBDYXB0dXJlZFRhYmxlIHtcbiAgdGl0bGU6IHN0cmluZztcbiAgaGVhZGVyczogc3RyaW5nW107XG4gIHJvd3M6IHN0cmluZ1tdW107XG4gIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICAvLyAgTk9VVkVBVVg6IFLDqWbDqXJlbmNlcyBEYXRhU291cmNlIHBvdXIgcXVlcnkgZGlyZWN0ZVxuICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgbGF5ZXJVcmw/OiBzdHJpbmc7IC8vIFVSTCBkdSBGZWF0dXJlIExheWVyIChzaSBkaXNwb25pYmxlKVxuICB3aGVyZUNsYXVzZT86IHN0cmluZzsgLy8gRmlsdHJlIFNRTCBhcHBsaXF1w6lcbiAgb3V0RmllbGRzPzogc3RyaW5nOyAvLyBDaGFtcHMgw6AgcmVxdcOqdGVyIChub21zIHRlY2huaXF1ZXMsIHBhcyBsYWJlbHMgYWZmaWNow6lzKVxuICBkYXRhU291cmNlSWQ/OiBzdHJpbmc7IC8vIElEIGR1IERhdGFTb3VyY2UgRXhCXG4gIHdpZGdldElkPzogc3RyaW5nOyAvLyBJRCBkdSB3aWRnZXQgRXhCIHNvdXJjZSAocG91ciBjb3JyZXNwb25kYW5jZSBhdmVjIHNlbGVjdGVkV2lkZ2V0cylcbn1cblxuZXhwb3J0IGludGVyZmFjZSBDYXB0dXJlZEluZGljYXRvciB7XG4gIHRpdGxlOiBzdHJpbmc7XG4gIHZhbHVlOiBzdHJpbmc7XG4gIHVuaXRlPzogc3RyaW5nO1xuICB0cmVuZD86IHN0cmluZztcbiAgc3RhdHV0Pzogc3RyaW5nO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIE1hcEV4dGVudCB7XG4gIHhtaW46IG51bWJlcjtcbiAgeW1pbjogbnVtYmVyO1xuICB4bWF4OiBudW1iZXI7XG4gIHltYXg6IG51bWJlcjtcbiAgc3BhdGlhbFJlZmVyZW5jZTogeyB3a2lkOiBudW1iZXIgfTtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBDYXB0dXJlUmVzdWx0IHtcbiAgLy8gQW5jaWVubmVzIHN0cnVjdHVyZXMgKGNvbXBhdGliaWxpdMOpKVxuICBtYXBJbWFnZXM6IENhcHR1cmVkSW1hZ2VbXTtcbiAgY2hhcnRJbWFnZXM6IENhcHR1cmVkSW1hZ2VbXTtcbiAgdGFibGVEYXRhOiBDYXB0dXJlZFRhYmxlW107XG4gIGluZGljYXRvclZhbHVlczogQ2FwdHVyZWRJbmRpY2F0b3JbXTtcbiAgaW5kaWNhdG9yU2NyZWVuc2hvdHM6IENhcHR1cmVkSW1hZ2VbXTtcbiAgb3RoZXJXaWRnZXRzOiBDYXB0dXJlZEltYWdlW107XG4gIG1hcEV4dGVudDogTWFwRXh0ZW50IHwgbnVsbDtcbiAgLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gIC8vICBOT1VWRUxMRVMgU1RSVUNUVVJFUyBIWUJSSURFU1xuICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgY2hhcnRzPzogQ2FwdHVyZWRDaGFydFtdOyAvLyBHcmFwaGlxdWVzIGF2ZWMgY29uZmlnIHBvdXIgcsOpZ8OpbsOpcmF0aW9uXG4gIG1hcHM/OiBDYXB0dXJlZE1hcFtdOyAvLyBDYXJ0ZXMgYXZlYyBjb25maWcgcG91ciByw6lnw6luw6lyYXRpb25cbn1cblxuZXhwb3J0IGludGVyZmFjZSBDYXB0dXJlT3B0aW9ucyB7XG4gIHNjYWxlOiBudW1iZXI7XG4gIG1heFdpZHRoOiBudW1iZXI7XG4gIGRlbGF5TXM6IG51bWJlcjtcbiAgLyoqIExpc3RlIGRlcyBJRHMgZGUgd2lkZ2V0cyDDoCBjYXB0dXJlciAob3B0aW9ubmVsLCBzaSB2aWRlID0gdG91dCBjYXB0dXJlcikgKi9cbiAgc2VsZWN0ZWRXaWRnZXRJZHM/OiBzdHJpbmdbXTtcbiAgLyoqIE1vZGUgZGUgc8OpbGVjdGlvbiA6ICdhbGwnID0gdG91cywgJ3NlbGVjdGVkJyA9IHNldWxlbWVudCBjZXV4IHPDqWxlY3Rpb25uw6lzICovXG4gIHNlbGVjdGlvbk1vZGU/OiBcImFsbFwiIHwgXCJzZWxlY3RlZFwiO1xuICAvKiogU2tpcCBsZXMgc2NyZWVuc2hvdHMgZGVzIGdyYXBoaXF1ZXMgc2kgY29uZmlnIGRpc3BvbmlibGUgKG1vZGUgZGF0YS1vbmx5KSAqL1xuICBza2lwQ2hhcnRTY3JlZW5zaG90cz86IGJvb2xlYW47XG4gIC8qKiBDb25maWcgZGVzIHdpZGdldHMgc8OpbGVjdGlvbm7DqXMgKHBvdXIgY3VzdG9tVGl0bGUsIGxheWVyVXJsLCBldGMuKSAqL1xuICBzZWxlY3RlZFdpZGdldHM/OiBBcnJheTx7XG4gICAgd2lkZ2V0SWQ6IHN0cmluZztcbiAgICB3aWRnZXRMYWJlbD86IHN0cmluZztcbiAgICBjdXN0b21UaXRsZT86IHN0cmluZztcbiAgICBba2V5OiBzdHJpbmddOiBhbnk7XG4gIH0+O1xufVxuXG4vLyDilIDilIDilIAgU8OpbGVjdGV1cnMgQ1NTIHBvdXIgdHJvdXZlciBsZXMgd2lkZ2V0cyBFeEIg4pSA4pSA4pSAXG5jb25zdCBTRUxFQ1RPUlMgPSB7XG4gIG1hcDogW1xuICAgIFwiLmppbXUtd2lkZ2V0LS1tYXBcIixcbiAgICAnW2RhdGEtd2lkZ2V0aWQqPVwibWFwXCJdJyxcbiAgICBcIi5lc3JpLXZpZXc6bm90KC5lc3JpLXZpZXctcm9vdClcIiwgLy8gRXhjbHVyZSBlc3JpLXZpZXctcm9vdCBwb3VyIMOpdml0ZXIgZG91YmxvbnNcbiAgICBcIi53aWRnZXQtbWFwXCIsXG4gICAgJ1tjbGFzcyo9XCJtYXAtd2lkZ2V0XCJdJyxcbiAgICAvLyBOb3RlOiBlc3JpLXZpZXctcm9vdCByZXRpcsOpIGNhciBjJ2VzdCB1biBlbmZhbnQgZGUgZXNyaS12aWV3XG4gICAgJ1tkYXRhLXdpZGdldGlkXVtjbGFzcyo9XCJtYXBcIl0nLFxuICAgIFwiLmppbXUtd2lkZ2V0LW1hcFwiLFxuICBdLFxuICBjaGFydDogW1xuICAgIFwiLmppbXUtd2lkZ2V0LS1jaGFydFwiLFxuICAgICdbZGF0YS13aWRnZXRpZCo9XCJjaGFydFwiXScsXG4gICAgXCIud2lkZ2V0LWNoYXJ0XCIsXG4gICAgXCIuamltdS13aWRnZXQtLWNoYXJ0d2lkZ2V0XCIsXG4gICAgJ1tjbGFzcyo9XCJjaGFydC13aWRnZXRcIl0nLFxuICAgIFwiLnJlY2hhcnRzLXdyYXBwZXJcIixcbiAgICBcIi5lY2hhcnRzLXdyYXBwZXJcIixcbiAgICAnW2RhdGEtd2lkZ2V0aWRdW2NsYXNzKj1cImNoYXJ0XCJdJyxcbiAgICBcIi5qaW11LXdpZGdldC1jaGFydFwiLFxuICBdLFxuICB0YWJsZTogW1xuICAgIFwiLmppbXUtd2lkZ2V0LS10YWJsZVwiLFxuICAgICdbZGF0YS13aWRnZXRpZCo9XCJ0YWJsZVwiXScsXG4gICAgXCIud2lkZ2V0LXRhYmxlXCIsXG4gICAgXCIuamltdS13aWRnZXQtLWZlYXR1cmVpbmZvXCIsXG4gICAgJ1tjbGFzcyo9XCJ0YWJsZS13aWRnZXRcIl0nLFxuICAgIFwiLmFnLXJvb3Qtd3JhcHBlclwiLFxuICAgIFwiLmFnLXRoZW1lLWFscGluZVwiLFxuICAgICdbcm9sZT1cImdyaWRcIl0nLFxuICAgICdbZGF0YS13aWRnZXRpZF1bY2xhc3MqPVwidGFibGVcIl0nLFxuICAgIFwiLmppbXUtd2lkZ2V0LXRhYmxlXCIsXG4gICAgXCIuZmVhdHVyZS1pbmZvXCIsXG4gICAgXCIuamltdS13aWRnZXQtLWxpc3RcIixcbiAgICAnW2RhdGEtd2lkZ2V0aWQqPVwibGlzdFwiXScsXG4gIF0sXG4gIGluZGljYXRvcjogW1xuICAgIFwiLmppbXUtd2lkZ2V0LS1pbmRpY2F0b3JcIixcbiAgICAnW2RhdGEtd2lkZ2V0aWQqPVwiaW5kaWNhdG9yXCJdJyxcbiAgICBcIi53aWRnZXQtaW5kaWNhdG9yXCIsXG4gICAgXCIuamltdS13aWRnZXQtLW51bWJlclwiLFxuICAgICdbY2xhc3MqPVwiaW5kaWNhdG9yLXdpZGdldFwiXScsXG4gICAgJ1tkYXRhLXdpZGdldGlkXVtjbGFzcyo9XCJpbmRpY2F0b3JcIl0nLFxuICAgICdbZGF0YS13aWRnZXRpZCo9XCJudW1iZXJcIl0nLFxuICAgIFwiLmppbXUtd2lkZ2V0LW51bWJlclwiLFxuICBdLFxufTtcblxuLyoqXG4gKiBDaGFyZ2UgaHRtbDJjYW52YXMgZHluYW1pcXVlbWVudCAoQ0ROIGZhbGxiYWNrKVxuICovXG5sZXQgaHRtbDJjYW52YXNMaWI6IGFueSA9IG51bGw7XG5cbmFzeW5jIGZ1bmN0aW9uIGxvYWRIdG1sMkNhbnZhcygpOiBQcm9taXNlPGFueT4ge1xuICBpZiAoaHRtbDJjYW52YXNMaWIgIT0gbnVsbCkgcmV0dXJuIGh0bWwyY2FudmFzTGliO1xuXG4gIC8vIEVzc2F5ZXIgbCdpbXBvcnQgRVMgbW9kdWxlXG4gIHRyeSB7XG4gICAgY29uc3QgbW9kID0gYXdhaXQgaW1wb3J0KFwiaHRtbDJjYW52YXNcIik7XG4gICAgaHRtbDJjYW52YXNMaWIgPSBtb2QuZGVmYXVsdCA/PyBtb2Q7XG4gICAgcmV0dXJuIGh0bWwyY2FudmFzTGliO1xuICB9IGNhdGNoIHtcbiAgICAvLyBGYWxsYmFjayBDRE5cbiAgICByZXR1cm4gYXdhaXQgbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgICAgaWYgKCh3aW5kb3cgYXMgYW55KS5odG1sMmNhbnZhcyAhPSBudWxsKSB7XG4gICAgICAgIGh0bWwyY2FudmFzTGliID0gKHdpbmRvdyBhcyBhbnkpLmh0bWwyY2FudmFzO1xuICAgICAgICByZXNvbHZlKGh0bWwyY2FudmFzTGliKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc2NyaXB0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInNjcmlwdFwiKTtcbiAgICAgIHNjcmlwdC5zcmMgPVxuICAgICAgICBcImh0dHBzOi8vY2RuanMuY2xvdWRmbGFyZS5jb20vYWpheC9saWJzL2h0bWwyY2FudmFzLzEuNC4xL2h0bWwyY2FudmFzLm1pbi5qc1wiO1xuICAgICAgc2NyaXB0Lm9ubG9hZCA9ICgpID0+IHtcbiAgICAgICAgaHRtbDJjYW52YXNMaWIgPSAod2luZG93IGFzIGFueSkuaHRtbDJjYW52YXM7XG4gICAgICAgIHJlc29sdmUoaHRtbDJjYW52YXNMaWIpO1xuICAgICAgfTtcbiAgICAgIHNjcmlwdC5vbmVycm9yID0gKCkgPT4ge1xuICAgICAgICByZWplY3QobmV3IEVycm9yKFwiaHRtbDJjYW52YXMgbm9uIGRpc3BvbmlibGVcIikpO1xuICAgICAgfTtcbiAgICAgIGRvY3VtZW50LmhlYWQuYXBwZW5kQ2hpbGQoc2NyaXB0KTtcbiAgICB9KTtcbiAgfVxufVxuXG4vKipcbiAqIEF0dGVudGUgZW4gbXNcbiAqL1xuZnVuY3Rpb24gZGVsYXkobXM6IG51bWJlcik6IFByb21pc2U8dm9pZD4ge1xuICByZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUpID0+IHNldFRpbWVvdXQocmVzb2x2ZSwgbXMpKTtcbn1cblxuLy8gUGF0dGVybnMgVVJJIHBvdXIgaWRlbnRpZmllciBsZSB0eXBlIGQndW4gd2lkZ2V0IEV4QiBkZXB1aXMgc29uIEFwcENvbmZpZ1xuLy8gRGFucyBFeEIsIGxlcyB3aWRnZXQgSURzIHNvbnQgXCJ3aWRnZXRfMVwiLCBcIndpZGdldF8yXCIgZXRjLiDigJQgaWxzIG5lIGNvbnRpZW5uZW50XG4vLyBqYW1haXMgXCJjaGFydFwiIG91IFwidGFibGVcIi4gTGUgdHlwZSBlc3QgZGFucyBsJ1VSSSwgZXg6IFwid2lkZ2V0cy9jb21tb24vY2hhcnQvXCJcbmNvbnN0IFdJREdFVF9VUklfUEFUVEVSTlM6IFJlY29yZDxrZXlvZiB0eXBlb2YgU0VMRUNUT1JTLCBzdHJpbmdbXT4gPSB7XG4gIG1hcDogW1wiYXJjZ2lzLW1hcFwiLCBcIi9tYXAvXCIsIFwiYXJjZ2lzbWFwXCJdLFxuICBjaGFydDogW1wiY2hhcnRcIiwgXCJhcmNnaXMtY2hhcnRzXCJdLFxuICB0YWJsZTogW1widGFibGVcIiwgXCJmZWF0dXJlLWluZm9cIiwgXCJmZWF0dXJlaW5mb1wiLCBcImxpc3RcIl0sXG4gIGluZGljYXRvcjogW1wibnVtYmVyXCIsIFwiaW5kaWNhdG9yXCIsIFwiY291bnRlclwiXSxcbn07XG5cbi8qKlxuICogQ2hlcmNoZSBkYW5zIGwnQXBwQ29uZmlnIEV4QiBsZXMgd2lkZ2V0IElEcyBjb3JyZXNwb25kYW50IMOgIHVuIHR5cGUgZG9ubsOpLlxuICogUmV0b3VybmUgbGVzIElEcyArIGxlcyDDqWzDqW1lbnRzIERPTSB0cm91dsOpcyB2aWEgZGF0YS13aWRnZXRpZCBleGFjdC5cbiAqL1xuZnVuY3Rpb24gZmluZFdpZGdldEVsZW1lbnRzQnlBcHBDb25maWcoXG4gIHR5cGU6IGtleW9mIHR5cGVvZiBTRUxFQ1RPUlMsXG4pOiBIVE1MRWxlbWVudFtdIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBhcHBTdG9yZSA9XG4gICAgICAod2luZG93IGFzIGFueSkuX2FwcFN0b3JlIHx8XG4gICAgICAod2luZG93IGFzIGFueSkuamltdVN0b3JlIHx8XG4gICAgICAod2luZG93IGFzIGFueSkuZ2V0QXBwU3RvcmU/LigpO1xuICAgIGlmICghYXBwU3RvcmU/LmdldFN0YXRlKSByZXR1cm4gW107XG5cbiAgICBjb25zdCBzdGF0ZSA9IGFwcFN0b3JlLmdldFN0YXRlKCk7XG4gICAgY29uc3QgYXBwQ29uZmlnID0gc3RhdGU/LmFwcFN0YXRlSW5CdWlsZGVyPy5hcHBDb25maWcgfHwgc3RhdGU/LmFwcENvbmZpZztcbiAgICBpZiAoIWFwcENvbmZpZz8ud2lkZ2V0cykgcmV0dXJuIFtdO1xuXG4gICAgY29uc3QgcGF0dGVybnMgPSBXSURHRVRfVVJJX1BBVFRFUk5TW3R5cGVdIHx8IFtdO1xuICAgIGNvbnN0IG1hdGNoaW5nSWRzOiBzdHJpbmdbXSA9IFtdO1xuXG4gICAgZm9yIChjb25zdCBbd2lkZ2V0SWQsIHdpZGdldF0gb2YgT2JqZWN0LmVudHJpZXMoXG4gICAgICBhcHBDb25maWcud2lkZ2V0cyBhcyBSZWNvcmQ8c3RyaW5nLCBhbnk+LFxuICAgICkpIHtcbiAgICAgIGNvbnN0IHVyaSA9ICgod2lkZ2V0IGFzIGFueSkudXJpIHx8IFwiXCIpLnRvTG93ZXJDYXNlKCk7XG4gICAgICBjb25zdCBtYW5pZmVzdE5hbWUgPSAoKHdpZGdldCBhcyBhbnkpLm1hbmlmZXN0Py5uYW1lIHx8IFwiXCIpLnRvTG93ZXJDYXNlKCk7XG4gICAgICBjb25zdCBjb21iaW5lZCA9IHVyaSArIFwiIFwiICsgbWFuaWZlc3ROYW1lO1xuICAgICAgaWYgKHBhdHRlcm5zLnNvbWUoKHApID0+IGNvbWJpbmVkLmluY2x1ZGVzKHApKSkge1xuICAgICAgICBtYXRjaGluZ0lkcy5wdXNoKHdpZGdldElkKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zb2xlLmxvZyhcbiAgICAgIGBbZmluZFdpZGdldCBBcHBDb25maWddIHR5cGU9JHt0eXBlfSwgcGF0dGVybnM9JHtwYXR0ZXJucy5qb2luKFwifFwiKX0sIG1hdGNoZWQgSURzOmAsXG4gICAgICBtYXRjaGluZ0lkcyxcbiAgICApO1xuXG4gICAgLy8gTG9nIGRpYWdub3N0aWM6IHRvdXMgbGVzIGF0dHJpYnV0cyB3aWRnZXQgcHLDqXNlbnRzIGRhbnMgbGUgRE9NXG4gICAgY29uc3QgYWxsV2lkZ2V0SWRFbHMgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKFwiW2RhdGEtd2lkZ2V0aWRdXCIpO1xuICAgIGNvbnN0IGFsbElkRWxzID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgnW2lkXj1cIndpZGdldF9cIl0nKTtcbiAgICBjb25zb2xlLmxvZyhcbiAgICAgIGBbZmluZFdpZGdldCBBcHBDb25maWddIERPTTogJHthbGxXaWRnZXRJZEVscy5sZW5ndGh9IFtkYXRhLXdpZGdldGlkXSwgJHthbGxJZEVscy5sZW5ndGh9IFtpZF49d2lkZ2V0X11gLFxuICAgICk7XG5cbiAgICBjb25zdCByZXN1bHQ6IEhUTUxFbGVtZW50W10gPSBbXTtcbiAgICBmb3IgKGNvbnN0IHdpZCBvZiBtYXRjaGluZ0lkcykge1xuICAgICAgLy8gRXNzYXllciBwbHVzaWV1cnMgYXR0cmlidXRzIHV0aWxpc8OpcyBwYXIgbGVzIGRpZmbDqXJlbnRlcyB2ZXJzaW9ucyBkJ0V4QlxuICAgICAgY29uc3QgZWwgPVxuICAgICAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yPEhUTUxFbGVtZW50PihgW2RhdGEtd2lkZ2V0aWQ9XCIke3dpZH1cIl1gKSA/P1xuICAgICAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yPEhUTUxFbGVtZW50PihgIyR7d2lkfWApID8/XG4gICAgICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3I8SFRNTEVsZW1lbnQ+KGBbd2lkZ2V0aWQ9XCIke3dpZH1cIl1gKSA/P1xuICAgICAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yPEhUTUxFbGVtZW50PihgW2NsYXNzfj1cIiR7d2lkfVwiXWApO1xuXG4gICAgICBpZiAoZWwpIHtcbiAgICAgICAgY29uc3QgcmVjdCA9IGVsLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICAgICAgICBpZiAocmVjdC53aWR0aCA+IDEwICYmIHJlY3QuaGVpZ2h0ID4gMTApIHtcbiAgICAgICAgICByZXN1bHQucHVzaChlbCk7XG4gICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICBgW2ZpbmRXaWRnZXQgQXBwQ29uZmlnXSAgIOKckyAke3dpZH0g4oaSIHNpemUgJHtNYXRoLnJvdW5kKHJlY3Qud2lkdGgpfXgke01hdGgucm91bmQocmVjdC5oZWlnaHQpfWAsXG4gICAgICAgICAgKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAvLyDDiWzDqW1lbnQgdHJvdXbDqSBtYWlzIGhvcnMtw6ljcmFuOiBlc3NheWVyIHF1YW5kIG3Dqm1lIGF2ZWMgcGFyZW50IHZpc2libGVcbiAgICAgICAgICBsZXQgcGFyZW50OiBIVE1MRWxlbWVudCB8IG51bGwgPSBlbC5wYXJlbnRFbGVtZW50O1xuICAgICAgICAgIHdoaWxlIChwYXJlbnQpIHtcbiAgICAgICAgICAgIGNvbnN0IHByID0gcGFyZW50LmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICAgICAgICAgICAgaWYgKHByLndpZHRoID4gMTAgJiYgcHIuaGVpZ2h0ID4gMTApIHtcbiAgICAgICAgICAgICAgcmVzdWx0LnB1c2gocGFyZW50KTtcbiAgICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgICAgYFtmaW5kV2lkZ2V0IEFwcENvbmZpZ10gICDinJMgJHt3aWR9ICh2aWEgcGFyZW50KSDihpIgc2l6ZSAke01hdGgucm91bmQocHIud2lkdGgpfXgke01hdGgucm91bmQocHIuaGVpZ2h0KX1gLFxuICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHBhcmVudCA9IHBhcmVudC5wYXJlbnRFbGVtZW50O1xuICAgICAgICAgIH1cbiAgICAgICAgICBpZiAoIXBhcmVudCkge1xuICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgIGBbZmluZFdpZGdldCBBcHBDb25maWddICAg4pyXICR7d2lkfSDihpIgaG9ycyDDqWNyYW4vaW52aXNpYmxlYCxcbiAgICAgICAgICAgICk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICBgW2ZpbmRXaWRnZXQgQXBwQ29uZmlnXSAgIOKclyAke3dpZH0g4oaSIGFic2VudCBkdSBET00gKGRhdGEtd2lkZ2V0aWQsIGlkLCB3aWRnZXRpZCwgY2xhc3MpYCxcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIHJlc3VsdDtcbiAgfSBjYXRjaCAoZSkge1xuICAgIGNvbnNvbGUud2FybihcIltmaW5kV2lkZ2V0IEFwcENvbmZpZ10gRXJyZXVyOlwiLCBlKTtcbiAgICByZXR1cm4gW107XG4gIH1cbn1cblxuLyoqXG4gKiBDaGVyY2hlIGxlcyDDqWzDqW1lbnRzIERPTSBjb3JyZXNwb25kYW50IMOgIHVuIHR5cGUgZGUgd2lkZ2V0LlxuICogTcOpdGhvZGUgMSAocHJpb3JpdGFpcmUpOiBBcHBDb25maWcgRXhCIOKGkiB3aWRnZXQgSURzIGV4YWN0cyDihpIgZGF0YS13aWRnZXRpZFxuICogTcOpdGhvZGUgMiAoZmFsbGJhY2spOiBTw6lsZWN0ZXVycyBDU1MuXG4gKi9cbmZ1bmN0aW9uIGZpbmRXaWRnZXRFbGVtZW50cyhcbiAgdHlwZToga2V5b2YgdHlwZW9mIFNFTEVDVE9SUyxcbiAgc2VsZWN0ZWRXaWRnZXRJZHM/OiBzdHJpbmdbXSxcbik6IEhUTUxFbGVtZW50W10ge1xuICBjb25zdCBmb3VuZCA9IG5ldyBTZXQ8SFRNTEVsZW1lbnQ+KCk7XG5cbiAgLy8g4pSA4pSAIE3DqXRob2RlIDE6IEFwcENvbmZpZyAobGEgcGx1cyBmaWFibGUgcG91ciBFeEIpIOKUgOKUgFxuICBjb25zdCBhcHBDb25maWdFbGVtZW50cyA9IGZpbmRXaWRnZXRFbGVtZW50c0J5QXBwQ29uZmlnKHR5cGUpO1xuICBmb3IgKGNvbnN0IGVsIG9mIGFwcENvbmZpZ0VsZW1lbnRzKSB7XG4gICAgZm91bmQuYWRkKGVsKTtcbiAgfVxuXG4gIC8vIOKUgOKUgCBNw6l0aG9kZSAyOiBTw6lsZWN0ZXVycyBDU1MgKGZhbGxiYWNrIHNpIEFwcENvbmZpZyB2aWRlKSDilIDilIBcbiAgaWYgKGZvdW5kLnNpemUgPT09IDApIHtcbiAgICBjb25zb2xlLmxvZyhcbiAgICAgIGBbZmluZFdpZGdldF0gQXBwQ29uZmlnIHZpZGUgcG91ciB0eXBlPSR7dHlwZX0sIGZhbGxiYWNrIENTUyBzZWxlY3RvcnNgLFxuICAgICk7XG4gICAgLy8gTm90ZTogW2lkXj1cIndpZGdldF9cIl0gcmV0aXLDqSBjYXIgdHJvcCBnw6luw6lyaXF1ZSDigJQgdHJvdXZlIG4naW1wb3J0ZSBxdWVsIHdpZGdldFxuICAgIC8vIEV4QiAoZmlsdHJlLCBpbmRpY2F0ZXVyLCBldGMuKSwgcGFzIHNldWxlbWVudCBsZSB0eXBlIGNoZXJjaMOpLlxuICAgIC8vIExhIG3DqXRob2RlIEFwcENvbmZpZyBnw6hyZSBkw6lqw6AgbGVzIGlkPVwid2lkZ2V0X1hYWFwiIHZpYSBxdWVyeVNlbGVjdG9yKCcjd2lkZ2V0SWQnKS5cbiAgICBjb25zdCBzZWxlY3RvcnMgPSBbLi4uU0VMRUNUT1JTW3R5cGVdXTtcbiAgICBmb3IgKGNvbnN0IHNlbCBvZiBzZWxlY3RvcnMpIHtcbiAgICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEVsZW1lbnQ+KHNlbCkuZm9yRWFjaCgoZWwpID0+IHtcbiAgICAgICAgY29uc3QgcmVjdCA9IGVsLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICAgICAgICBpZiAocmVjdC53aWR0aCA+IDEwICYmIHJlY3QuaGVpZ2h0ID4gMTApIHtcbiAgICAgICAgICBsZXQgaXNEZXNjZW5kYW50ID0gZmFsc2U7XG4gICAgICAgICAgZm9yIChjb25zdCBleGlzdGluZyBvZiBmb3VuZCkge1xuICAgICAgICAgICAgaWYgKGV4aXN0aW5nLmNvbnRhaW5zKGVsKSB8fCBlbC5jb250YWlucyhleGlzdGluZykpIHtcbiAgICAgICAgICAgICAgaXNEZXNjZW5kYW50ID0gdHJ1ZTtcbiAgICAgICAgICAgICAgaWYgKGVsLmNvbnRhaW5zKGV4aXN0aW5nKSkge1xuICAgICAgICAgICAgICAgIGZvdW5kLmRlbGV0ZShleGlzdGluZyk7XG4gICAgICAgICAgICAgICAgaXNEZXNjZW5kYW50ID0gZmFsc2U7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICAgIGlmICghaXNEZXNjZW5kYW50KSBmb3VuZC5hZGQoZWwpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICAvLyDilIDilIAgRmlsdHJlIHBhciBzZWxlY3RlZFdpZGdldElkcyDilIDilIBcbiAgaWYgKHNlbGVjdGVkV2lkZ2V0SWRzICE9IG51bGwgJiYgc2VsZWN0ZWRXaWRnZXRJZHMubGVuZ3RoID4gMCkge1xuICAgIGZvciAoY29uc3QgZWwgb2YgWy4uLmZvdW5kXSkge1xuICAgICAgLy8gQ2hlcmNoZXIgbCdJRCBzdXIgbCfDqWzDqW1lbnQgbHVpLW3Dqm1lLCBzZXMgcGFyZW50cywgT1Ugc2VzIGVuZmFudHNcbiAgICAgIC8vIChsZXMgw6lsw6ltZW50cyBob3JzLcOpY3JhbiBwZXV2ZW50IMOqdHJlIGRlcyBwYXJlbnRzIHNhbnMgZGF0YS13aWRnZXRpZClcbiAgICAgIGxldCB3aWQgPSBnZXRXaWRnZXRJZEZyb21FbGVtZW50KGVsKTtcbiAgICAgIGlmICh3aWQgPT0gbnVsbCkge1xuICAgICAgICAvLyBDaGVyY2hlciBkYW5zIGxlcyBlbmZhbnRzIGRpcmVjdHNcbiAgICAgICAgY29uc3QgY2hpbGQgPSBlbC5xdWVyeVNlbGVjdG9yPEhUTUxFbGVtZW50PihcIltkYXRhLXdpZGdldGlkXVwiKTtcbiAgICAgICAgd2lkID0gY2hpbGQ/LmdldEF0dHJpYnV0ZShcImRhdGEtd2lkZ2V0aWRcIikgPz8gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmICh3aWQgPT0gbnVsbCB8fCAhc2VsZWN0ZWRXaWRnZXRJZHMuaW5jbHVkZXMod2lkKSkge1xuICAgICAgICBmb3VuZC5kZWxldGUoZWwpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiBBcnJheS5mcm9tKGZvdW5kKTtcbn1cblxuLyoqXG4gKiBSw6ljdXDDqHJlIGwnSUQgZHUgd2lkZ2V0IGRlcHVpcyB1biDDqWzDqW1lbnQgRE9NXG4gKi9cbmZ1bmN0aW9uIGdldFdpZGdldElkRnJvbUVsZW1lbnQoZWw6IEhUTUxFbGVtZW50KTogc3RyaW5nIHwgbnVsbCB7XG4gIC8vIENoZXJjaGVyIGwnYXR0cmlidXQgZGF0YS13aWRnZXRpZCBzdXIgbCfDqWzDqW1lbnQgb3Ugc2VzIHBhcmVudHNcbiAgbGV0IGN1cnJlbnQ6IEhUTUxFbGVtZW50IHwgbnVsbCA9IGVsO1xuICB3aGlsZSAoY3VycmVudCAhPSBudWxsKSB7XG4gICAgY29uc3Qgd2lkZ2V0SWQgPSBjdXJyZW50LmdldEF0dHJpYnV0ZShcImRhdGEtd2lkZ2V0aWRcIik7XG4gICAgaWYgKHdpZGdldElkICE9IG51bGwpIHJldHVybiB3aWRnZXRJZDtcblxuICAgIC8vIFbDqXJpZmllciBhdXNzaSBsZXMgY2xhc3NlcyBxdWkgcG91cnJhaWVudCBjb250ZW5pciBsJ0lEXG4gICAgY29uc3QgY2xhc3NMaXN0ID0gY3VycmVudC5jbGFzc0xpc3Q7XG4gICAgZm9yIChjb25zdCBjbHMgb2YgY2xhc3NMaXN0KSB7XG4gICAgICBpZiAoY2xzLnN0YXJ0c1dpdGgoXCJ3aWRnZXRfXCIpKSB7XG4gICAgICAgIHJldHVybiBjbHMucmVwbGFjZShcIndpZGdldF9cIiwgXCJcIik7XG4gICAgICB9XG4gICAgfVxuXG4gICAgY3VycmVudCA9IGN1cnJlbnQucGFyZW50RWxlbWVudDtcbiAgfVxuICByZXR1cm4gbnVsbDtcbn1cblxuLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4vLyAgQ0FQVFVSRSBDQVJURVMgLSBWZXJzaW9uIGFtw6lsaW9yw6llXG4vLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcblxuLyoqXG4gKiBSZWNoZXJjaGUgdG91dGVzIGxlcyB2dWVzIEFyY0dJUyBkYW5zIGxhIHBhZ2UgdmlhIGRpZmbDqXJlbnRlcyBtw6l0aG9kZXNcbiAqL1xuYXN5bmMgZnVuY3Rpb24gZmluZEFyY0dJU1ZpZXdJbkVsZW1lbnQoZWw6IEhUTUxFbGVtZW50KTogUHJvbWlzZTxhbnkgfCBudWxsPiB7XG4gIGNvbnNvbGUubG9nKFwiW2ZpbmRBcmNHSVNWaWV3XSBSZWNoZXJjaGUgZGUgbGEgdmlldyBBcmNHSVMuLi5cIik7XG5cbiAgLy8gTcOpdGhvZGUgMTogQXR0cmlidXQgX192aWV3IHN1ciBsJ8OpbMOpbWVudCBvdSBzZXMgZW5mYW50c1xuICBjb25zdCBjYW5kaWRhdGVzID0gW1xuICAgIGVsLFxuICAgIGVsLnF1ZXJ5U2VsZWN0b3IoXCIuZXNyaS12aWV3XCIpLFxuICAgIGVsLnF1ZXJ5U2VsZWN0b3IoXCIuZXNyaS12aWV3LXJvb3RcIiksXG4gICAgZWwucXVlcnlTZWxlY3RvcihcIi5lc3JpLXZpZXctc3VyZmFjZVwiKSxcbiAgICBlbC5xdWVyeVNlbGVjdG9yKCdbY2xhc3MqPVwibWFwLXZpZXdcIl0nKSxcbiAgICAuLi5BcnJheS5mcm9tKGVsLnF1ZXJ5U2VsZWN0b3JBbGwoXCIqXCIpKS5zbGljZSgwLCAxMDApLCAvLyBQcmVtaWVycyAxMDAgw6lsw6ltZW50c1xuICBdLmZpbHRlcihCb29sZWFuKTtcblxuICBmb3IgKGNvbnN0IGNhbmRpZGF0ZSBvZiBjYW5kaWRhdGVzKSB7XG4gICAgY29uc3QgdmlldyA9XG4gICAgICAoY2FuZGlkYXRlIGFzIGFueSkuX192aWV3IHx8XG4gICAgICAoY2FuZGlkYXRlIGFzIGFueSkuX3ZpZXcgfHxcbiAgICAgIChjYW5kaWRhdGUgYXMgYW55KS52aWV3IHx8XG4gICAgICAoY2FuZGlkYXRlIGFzIGFueSkubWFwVmlldyB8fFxuICAgICAgKGNhbmRpZGF0ZSBhcyBhbnkpLl9tYXBWaWV3O1xuICAgIGlmICh2aWV3Py50YWtlU2NyZWVuc2hvdCkge1xuICAgICAgY29uc29sZS5sb2coXCJbZmluZEFyY0dJU1ZpZXddIFZpZXcgdHJvdXbDqWUgc3VyIMOpbMOpbWVudDpcIiwgY2FuZGlkYXRlKTtcbiAgICAgIHJldHVybiB2aWV3O1xuICAgIH1cbiAgfVxuXG4gIC8vIE3DqXRob2RlIDI6IFZpYSB3aW5kb3cgZ2xvYmFsc1xuICBjb25zdCBnbG9iYWxWaWV3cyA9IFtcbiAgICAod2luZG93IGFzIGFueSkuX19lc3JpVmlldyxcbiAgICAod2luZG93IGFzIGFueSkuZXNyaVZpZXcsXG4gICAgKHdpbmRvdyBhcyBhbnkpLl9fYXJjZ2lzVmlldyxcbiAgICAod2luZG93IGFzIGFueSkuYXJjZ2lzVmlldyxcbiAgICAod2luZG93IGFzIGFueSkuX19tYXBWaWV3LFxuICAgICh3aW5kb3cgYXMgYW55KS5tYXBWaWV3LFxuICBdLmZpbHRlcihCb29sZWFuKTtcblxuICBmb3IgKGNvbnN0IHZpZXcgb2YgZ2xvYmFsVmlld3MpIHtcbiAgICBpZiAodmlldz8udGFrZVNjcmVlbnNob3QpIHtcbiAgICAgIGNvbnNvbGUubG9nKFwiW2ZpbmRBcmNHSVNWaWV3XSBWaWV3IHRyb3V2w6llIHZpYSB3aW5kb3cgZ2xvYmFsXCIpO1xuICAgICAgcmV0dXJuIHZpZXc7XG4gICAgfVxuICB9XG5cbiAgLy8gTcOpdGhvZGUgMzogVmlhIE1hcFZpZXdNYW5hZ2VyXG4gIHRyeSB7XG4gICAgY29uc3QgbWFwVmlld01hbmFnZXIgPSBhd2FpdCBnZXRNYXBWaWV3TWFuYWdlcigpO1xuICAgIGlmIChtYXBWaWV3TWFuYWdlcikge1xuICAgICAgY29uc3Qgdmlld0lkcyA9IG1hcFZpZXdNYW5hZ2VyLmdldEFsbEppbXVNYXBWaWV3SWRzPy4oKSB8fCBbXTtcbiAgICAgIGZvciAoY29uc3Qgdmlld0lkIG9mIHZpZXdJZHMpIHtcbiAgICAgICAgY29uc3QgamltdVZpZXcgPSBtYXBWaWV3TWFuYWdlci5nZXRKaW11TWFwVmlld0J5SWQ/Lih2aWV3SWQpO1xuICAgICAgICBpZiAoamltdVZpZXc/LnZpZXc/LnRha2VTY3JlZW5zaG90KSB7XG4gICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICBcIltmaW5kQXJjR0lTVmlld10gVmlldyB0cm91dsOpZSB2aWEgTWFwVmlld01hbmFnZXI6XCIsXG4gICAgICAgICAgICB2aWV3SWQsXG4gICAgICAgICAgKTtcbiAgICAgICAgICByZXR1cm4gamltdVZpZXcudmlldztcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfSBjYXRjaCAoZXJyKSB7XG4gICAgY29uc29sZS5sb2coXCJbZmluZEFyY0dJU1ZpZXddIEVycmV1ciBNYXBWaWV3TWFuYWdlcjpcIiwgZXJyKTtcbiAgfVxuXG4gIHJldHVybiBudWxsO1xufVxuXG4vKipcbiAqIENhcHR1cmUgdG91cyBsZXMgY2FudmFzIGQndW4gw6lsw6ltZW50IGV0IGxlcyBjb21iaW5lXG4gKi9cbmZ1bmN0aW9uIGNhcHR1cmVBbGxDYW52YXNlcyhlbDogSFRNTEVsZW1lbnQpOiBzdHJpbmcgfCBudWxsIHtcbiAgY29uc3QgY2FudmFzZXMgPSBBcnJheS5mcm9tKFxuICAgIGVsLnF1ZXJ5U2VsZWN0b3JBbGwoXCJjYW52YXNcIiksXG4gICkgYXMgSFRNTENhbnZhc0VsZW1lbnRbXTtcbiAgaWYgKGNhbnZhc2VzLmxlbmd0aCA9PT0gMCkgcmV0dXJuIG51bGw7XG5cbiAgY29uc29sZS5sb2coYFtjYXB0dXJlQWxsQ2FudmFzZXNdICR7Y2FudmFzZXMubGVuZ3RofSBjYW52YXMgdHJvdXbDqXNgKTtcblxuICAvLyBUcm91dmVyIGxlIHBsdXMgZ3JhbmQgY2FudmFzXG4gIGxldCBsYXJnZXN0Q2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWF4QXJlYSA9IDA7XG5cbiAgZm9yIChjb25zdCBjYW52YXMgb2YgY2FudmFzZXMpIHtcbiAgICBjb25zdCBhcmVhID0gY2FudmFzLndpZHRoICogY2FudmFzLmhlaWdodDtcbiAgICBjb25zb2xlLmxvZyhcbiAgICAgIGBbY2FwdHVyZUFsbENhbnZhc2VzXSBDYW52YXMgJHtjYW52YXMud2lkdGh9eCR7Y2FudmFzLmhlaWdodH0gPSAke2FyZWF9cHjCsmAsXG4gICAgKTtcbiAgICBpZiAoYXJlYSA+IG1heEFyZWEgJiYgY2FudmFzLndpZHRoID4gNTAgJiYgY2FudmFzLmhlaWdodCA+IDUwKSB7XG4gICAgICBtYXhBcmVhID0gYXJlYTtcbiAgICAgIGxhcmdlc3RDYW52YXMgPSBjYW52YXM7XG4gICAgfVxuICB9XG5cbiAgaWYgKGxhcmdlc3RDYW52YXMgPT09IG51bGwpIHJldHVybiBudWxsO1xuXG4gIGNvbnN0IHRhcmdldENhbnZhcyA9IGxhcmdlc3RDYW52YXM7XG5cbiAgdHJ5IHtcbiAgICAvLyBFc3NheWVyIGRlIGNhcHR1cmVyIGxlIGNhbnZhcyBkaXJlY3RlbWVudFxuICAgIGNvbnN0IGRhdGFVcmwgPSB0YXJnZXRDYW52YXMudG9EYXRhVVJMKFwiaW1hZ2UvcG5nXCIpO1xuICAgIGNvbnNvbGUubG9nKFxuICAgICAgYFtjYXB0dXJlQWxsQ2FudmFzZXNdIENhbnZhcyBjYXB0dXLDqTogJHtkYXRhVXJsLmxlbmd0aH0gY2FyYWN0w6hyZXNgLFxuICAgICk7XG4gICAgcmV0dXJuIGRhdGFVcmwubGVuZ3RoID4gMTAwMCA/IGRhdGFVcmwgOiBudWxsO1xuICB9IGNhdGNoIChlcnIpIHtcbiAgICBjb25zb2xlLmxvZyhcIltjYXB0dXJlQWxsQ2FudmFzZXNdIEVycmV1ciB0b0RhdGFVUkwgKENPUlMvV2ViR0wpOlwiLCBlcnIpO1xuXG4gICAgLy8gRmFsbGJhY2s6IGNyw6llciB1biBub3V2ZWF1IGNhbnZhcyBldCBkZXNzaW5lclxuICAgIHRyeSB7XG4gICAgICBjb25zdCBuZXdDYW52YXMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiY2FudmFzXCIpO1xuICAgICAgbmV3Q2FudmFzLndpZHRoID0gdGFyZ2V0Q2FudmFzLndpZHRoO1xuICAgICAgbmV3Q2FudmFzLmhlaWdodCA9IHRhcmdldENhbnZhcy5oZWlnaHQ7XG4gICAgICBjb25zdCBjdHggPSBuZXdDYW52YXMuZ2V0Q29udGV4dChcIjJkXCIpO1xuICAgICAgaWYgKGN0eCkge1xuICAgICAgICBjdHguZHJhd0ltYWdlKHRhcmdldENhbnZhcywgMCwgMCk7XG4gICAgICAgIHJldHVybiBuZXdDYW52YXMudG9EYXRhVVJMKFwiaW1hZ2UvcG5nXCIpO1xuICAgICAgfVxuICAgIH0gY2F0Y2ggKGVycjIpIHtcbiAgICAgIGNvbnNvbGUubG9nKFwiW2NhcHR1cmVBbGxDYW52YXNlc10gRmFsbGJhY2sgY2FudmFzIGF1c3NpIMOpY2hvdcOpOlwiLCBlcnIyKTtcbiAgICB9XG4gIH1cblxuICByZXR1cm4gbnVsbDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gY2FwdHVyZU1hcFdpZGdldChcbiAgZWw6IEhUTUxFbGVtZW50LFxuICBvcHRpb25zOiBDYXB0dXJlT3B0aW9ucyxcbiAgaW5kZXg6IG51bWJlcixcbik6IFByb21pc2U8eyBpbWFnZTogQ2FwdHVyZWRJbWFnZTsgZXh0ZW50OiBNYXBFeHRlbnQgfCBudWxsIH0+IHtcbiAgbGV0IGRhdGFVcmwgPSBcIlwiO1xuICBsZXQgZXh0ZW50OiBNYXBFeHRlbnQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1ldGhvZCA9IFwibm9uZVwiO1xuXG4gIC8vIExvZyBkZXMgZGltZW5zaW9ucyBkZSBsJ8OpbMOpbWVudFxuICBjb25zdCByZWN0ID0gZWwuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG4gIGNvbnNvbGUubG9nKGBbQ2FwdHVyZSBNYXAgJHtpbmRleCArIDF9XSDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBgKTtcbiAgY29uc29sZS5sb2coXG4gICAgYFtDYXB0dXJlIE1hcCAke2luZGV4ICsgMX1dIMOJbMOpbWVudDogJHtlbC50YWdOYW1lfS4ke2VsLmNsYXNzTmFtZX1gLFxuICApO1xuICBjb25zb2xlLmxvZyhcbiAgICBgW0NhcHR1cmUgTWFwICR7aW5kZXggKyAxfV0gRGltZW5zaW9ucyBDU1M6ICR7TWF0aC5yb3VuZChyZWN0LndpZHRoKX14JHtNYXRoLnJvdW5kKHJlY3QuaGVpZ2h0KX0gcHhgLFxuICApO1xuXG4gIC8vIFbDqXJpZmllciBzaSBsJ8OpbMOpbWVudCBlc3QgdmlzaWJsZVxuICBjb25zdCBzdHlsZSA9IHdpbmRvdy5nZXRDb21wdXRlZFN0eWxlKGVsKTtcbiAgaWYgKFxuICAgIHN0eWxlLmRpc3BsYXkgPT09IFwibm9uZVwiIHx8XG4gICAgc3R5bGUudmlzaWJpbGl0eSA9PT0gXCJoaWRkZW5cIiB8fFxuICAgIHJlY3Qud2lkdGggPCAxMFxuICApIHtcbiAgICBjb25zb2xlLmxvZyhgW0NhcHR1cmUgTWFwICR7aW5kZXggKyAxfV0gw4lsw6ltZW50IG5vbiB2aXNpYmxlLCBza2lwYCk7XG4gICAgcmV0dXJuIHtcbiAgICAgIGltYWdlOiB7IGRhdGE6IFwiXCIsIHRpdGxlOiBgQ2FydGUgJHtpbmRleCArIDF9YCwgdHlwZTogXCJtYXBcIiB9LFxuICAgICAgZXh0ZW50OiBudWxsLFxuICAgIH07XG4gIH1cblxuICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgLy8gTcOJVEhPREUgMTogVHJvdXZlciBsYSB2aWV3IEFyY0dJUyBldCB1dGlsaXNlciB0YWtlU2NyZWVuc2hvdFxuICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgdHJ5IHtcbiAgICBjb25zb2xlLmxvZyhcbiAgICAgIGBbQ2FwdHVyZSBNYXAgJHtpbmRleCArIDF9XSBNw6l0aG9kZSAxOiBSZWNoZXJjaGUgQXJjR0lTIFZpZXcuLi5gLFxuICAgICk7XG4gICAgY29uc3QgdmlldyA9IGF3YWl0IGZpbmRBcmNHSVNWaWV3SW5FbGVtZW50KGVsKTtcblxuICAgIGlmICh2aWV3Py50YWtlU2NyZWVuc2hvdCkge1xuICAgICAgY29uc29sZS5sb2coXG4gICAgICAgIGBbQ2FwdHVyZSBNYXAgJHtpbmRleCArIDF9XSBWaWV3IEFyY0dJUyB0cm91dsOpZSwgdGFrZVNjcmVlbnNob3QgZGlzcG9uaWJsZWAsXG4gICAgICApO1xuXG4gICAgICAvLyBBdHRlbmRyZSBxdWUgbGEgdnVlIHNvaXQgcHLDqnRlXG4gICAgICBpZiAodmlldy5yZWFkeSA9PT0gZmFsc2UpIHtcbiAgICAgICAgYXdhaXQgbmV3IFByb21pc2U8dm9pZD4oKHJlc29sdmUpID0+IHtcbiAgICAgICAgICB2aWV3LndoZW4oKCkgPT4gcmVzb2x2ZSgpKTtcbiAgICAgICAgICBzZXRUaW1lb3V0KHJlc29sdmUsIDMwMDApOyAvLyBUaW1lb3V0IDNzXG4gICAgICAgIH0pO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBzY3JlZW5zaG90ID0gYXdhaXQgdmlldy50YWtlU2NyZWVuc2hvdCh7XG4gICAgICAgIGZvcm1hdDogXCJwbmdcIixcbiAgICAgICAgcXVhbGl0eTogMTAwLFxuICAgICAgICB3aWR0aDogb3B0aW9ucy5tYXhXaWR0aCB8fCAyNDAwLFxuICAgICAgfSk7XG5cbiAgICAgIGlmIChzY3JlZW5zaG90Py5kYXRhVXJsICYmIHNjcmVlbnNob3QuZGF0YVVybC5sZW5ndGggPiAxMDAwKSB7XG4gICAgICAgIGRhdGFVcmwgPSBzY3JlZW5zaG90LmRhdGFVcmw7XG4gICAgICAgIG1ldGhvZCA9IFwidGFrZVNjcmVlbnNob3RcIjtcbiAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgYFtDYXB0dXJlIE1hcCAke2luZGV4ICsgMX1dIOKckyB0YWtlU2NyZWVuc2hvdDogJHtkYXRhVXJsLmxlbmd0aH0gY2FyYWN0w6hyZXNgLFxuICAgICAgICApO1xuXG4gICAgICAgIC8vIEV4dHJhaXJlIGwnZXh0ZW50XG4gICAgICAgIGlmICh2aWV3LmV4dGVudCkge1xuICAgICAgICAgIGV4dGVudCA9IHtcbiAgICAgICAgICAgIHhtaW46IHZpZXcuZXh0ZW50LnhtaW4sXG4gICAgICAgICAgICB5bWluOiB2aWV3LmV4dGVudC55bWluLFxuICAgICAgICAgICAgeG1heDogdmlldy5leHRlbnQueG1heCxcbiAgICAgICAgICAgIHltYXg6IHZpZXcuZXh0ZW50LnltYXgsXG4gICAgICAgICAgICBzcGF0aWFsUmVmZXJlbmNlOiB7XG4gICAgICAgICAgICAgIHdraWQ6IHZpZXcuZXh0ZW50LnNwYXRpYWxSZWZlcmVuY2U/LndraWQgPz8gNDMyNixcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfSBjYXRjaCAoZXJyKSB7XG4gICAgY29uc29sZS5sb2coYFtDYXB0dXJlIE1hcCAke2luZGV4ICsgMX1dIEVycmV1ciBtw6l0aG9kZSAxOmAsIGVycik7XG4gIH1cblxuICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgLy8gTcOJVEhPREUgMjogQ2FwdHVyZXIgbGVzIGNhbnZhcyBkaXJlY3RlbWVudFxuICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgaWYgKCFkYXRhVXJsIHx8IGRhdGFVcmwubGVuZ3RoIDwgMTAwMCkge1xuICAgIGNvbnNvbGUubG9nKGBbQ2FwdHVyZSBNYXAgJHtpbmRleCArIDF9XSBNw6l0aG9kZSAyOiBDYXB0dXJlIGNhbnZhcy4uLmApO1xuICAgIGNvbnN0IGNhbnZhc0RhdGEgPSBjYXB0dXJlQWxsQ2FudmFzZXMoZWwpO1xuICAgIGlmIChjYW52YXNEYXRhICYmIGNhbnZhc0RhdGEubGVuZ3RoID4gMTAwMCkge1xuICAgICAgZGF0YVVybCA9IGNhbnZhc0RhdGE7XG4gICAgICBtZXRob2QgPSBcImNhbnZhcy1kaXJlY3RcIjtcbiAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICBgW0NhcHR1cmUgTWFwICR7aW5kZXggKyAxfV0g4pyTIENhbnZhcyBkaXJlY3Q6ICR7ZGF0YVVybC5sZW5ndGh9IGNhcmFjdMOocmVzYCxcbiAgICAgICk7XG4gICAgfVxuICB9XG5cbiAgLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gIC8vIE3DiVRIT0RFIDM6IGh0bWwyY2FudmFzIChmYWxsYmFjaylcbiAgLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gIGlmICghZGF0YVVybCB8fCBkYXRhVXJsLmxlbmd0aCA8IDEwMDApIHtcbiAgICB0cnkge1xuICAgICAgY29uc29sZS5sb2coYFtDYXB0dXJlIE1hcCAke2luZGV4ICsgMX1dIE3DqXRob2RlIDM6IGh0bWwyY2FudmFzLi4uYCk7XG5cbiAgICAgIGNvbnN0IGNhcHR1cmVXaWR0aCA9IE1hdGgubWF4KHJlY3Qud2lkdGgsIDgwMCk7XG4gICAgICBjb25zdCBjYXB0dXJlSGVpZ2h0ID0gTWF0aC5tYXgocmVjdC5oZWlnaHQsIDYwMCk7XG5cbiAgICAgIGNvbnN0IGh0bWwyY2FudmFzID0gYXdhaXQgbG9hZEh0bWwyQ2FudmFzKCk7XG4gICAgICBjb25zdCBjYW52YXMgPSBhd2FpdCBodG1sMmNhbnZhcyhlbCwge1xuICAgICAgICBzY2FsZTogTWF0aC5tYXgob3B0aW9ucy5zY2FsZSB8fCAyLCAzKSxcbiAgICAgICAgd2lkdGg6IGNhcHR1cmVXaWR0aCxcbiAgICAgICAgaGVpZ2h0OiBjYXB0dXJlSGVpZ2h0LFxuICAgICAgICB1c2VDT1JTOiB0cnVlLFxuICAgICAgICBhbGxvd1RhaW50OiB0cnVlLFxuICAgICAgICBsb2dnaW5nOiBmYWxzZSxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiBcIiNmNWY1ZjVcIixcbiAgICAgICAgaW1hZ2VUaW1lb3V0OiAxNTAwMCxcbiAgICAgICAgcmVtb3ZlQ29udGFpbmVyOiB0cnVlLFxuICAgICAgICBmb3JlaWduT2JqZWN0UmVuZGVyaW5nOiBmYWxzZSwgLy8gUGx1cyBzdGFibGUgcG91ciBsZXMgY2FydGVzXG4gICAgICAgIG9uY2xvbmU6IChfY2xvbmVkRG9jOiBEb2N1bWVudCwgY2xvbmVkRWw6IEhUTUxFbGVtZW50KSA9PiB7XG4gICAgICAgICAgY2xvbmVkRWwuc3R5bGUud2lkdGggPSBgJHtjYXB0dXJlV2lkdGh9cHhgO1xuICAgICAgICAgIGNsb25lZEVsLnN0eWxlLmhlaWdodCA9IGAke2NhcHR1cmVIZWlnaHR9cHhgO1xuICAgICAgICAgIGNsb25lZEVsLnN0eWxlLm92ZXJmbG93ID0gXCJoaWRkZW5cIjtcbiAgICAgICAgICAvLyBSZW5kcmUgbGVzIGNhbnZhcyB2aXNpYmxlc1xuICAgICAgICAgIGNsb25lZEVsLnF1ZXJ5U2VsZWN0b3JBbGwoXCJjYW52YXNcIikuZm9yRWFjaCgoYykgPT4ge1xuICAgICAgICAgICAgKGMgYXMgSFRNTEVsZW1lbnQpLnN0eWxlLnZpc2liaWxpdHkgPSBcInZpc2libGVcIjtcbiAgICAgICAgICAgIChjIGFzIEhUTUxFbGVtZW50KS5zdHlsZS5vcGFjaXR5ID0gXCIxXCI7XG4gICAgICAgICAgfSk7XG4gICAgICAgIH0sXG4gICAgICB9KTtcblxuICAgICAgZGF0YVVybCA9IGNhbnZhcy50b0RhdGFVUkwoXCJpbWFnZS9wbmdcIik7XG4gICAgICBpZiAoZGF0YVVybC5sZW5ndGggPiAxMDAwKSB7XG4gICAgICAgIG1ldGhvZCA9IFwiaHRtbDJjYW52YXNcIjtcbiAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgYFtDYXB0dXJlIE1hcCAke2luZGV4ICsgMX1dIOKckyBodG1sMmNhbnZhczogJHtkYXRhVXJsLmxlbmd0aH0gY2FyYWN0w6hyZXNgLFxuICAgICAgICApO1xuICAgICAgfVxuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgY29uc29sZS5sb2coYFtDYXB0dXJlIE1hcCAke2luZGV4ICsgMX1dIEVycmV1ciBtw6l0aG9kZSAzOmAsIGVycik7XG4gICAgfVxuICB9XG5cbiAgY29uc29sZS5sb2coXG4gICAgYFtDYXB0dXJlIE1hcCAke2luZGV4ICsgMX1dIFLDqXN1bHRhdDogbcOpdGhvZGU9JHttZXRob2R9LCB0YWlsbGU9JHtkYXRhVXJsLmxlbmd0aH0gY2FyYWN0w6hyZXNgLFxuICApO1xuXG4gIHJldHVybiB7XG4gICAgaW1hZ2U6IHtcbiAgICAgIGRhdGE6IGRhdGFVcmwsXG4gICAgICB0aXRsZTogYENhcnRlICR7aW5kZXggKyAxfWAsXG4gICAgICB0eXBlOiBcIm1hcFwiLFxuICAgICAgd2lkdGg6IHJlY3Qud2lkdGgsXG4gICAgICBoZWlnaHQ6IHJlY3QuaGVpZ2h0LFxuICAgIH0sXG4gICAgZXh0ZW50LFxuICB9O1xufVxuXG4vLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbi8vICBFWFRSQUNUSU9OIENPTkZJR1VSQVRJT04gQ0FSVEUgREVQVUlTIEV4QlxuLy8gIFLDqWN1cMOocmUgbGEgY29uZmlnIHBvdXIgcsOpZ8OpbsOpcmF0aW9uIGPDtHTDqSBzZXJ2ZXVyXG4vLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcblxuLyoqXG4gKiBFeHRyYWl0IGxhIGNvbmZpZ3VyYXRpb24gZCd1biB3aWRnZXQgTWFwIEV4QiBwb3VyIHLDqWfDqW7DqXJhdGlvbiBzZXJ2ZXVyXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIGV4dHJhY3RNYXBDb25maWdGcm9tRXhCKFxuICBlbDogSFRNTEVsZW1lbnQsXG4gIGluZGV4OiBudW1iZXIsXG4pOiBQcm9taXNlPE1hcENvbmZpZyB8IG51bGw+IHtcbiAgY29uc29sZS5sb2coYFtFeEIgTWFwICR7aW5kZXggKyAxfV0gRXh0cmFjdGlvbiBjb25maWcgZGVwdWlzIEV4QiBzdGF0ZS4uLmApO1xuXG4gIGxldCB3ZWJNYXBJZDogc3RyaW5nIHwgdW5kZWZpbmVkO1xuICBsZXQgYmFzZW1hcDogc3RyaW5nIHwgdW5kZWZpbmVkO1xuICBsZXQgbGF5ZXJzOiBBcnJheTx7IHVybDogc3RyaW5nOyB0aXRsZTogc3RyaW5nOyB2aXNpYmxlOiBib29sZWFuIH0+ID0gW107XG4gIGxldCBleHRlbnQ6IE1hcEV4dGVudCB8IHVuZGVmaW5lZDtcblxuICAvLyAxLiBSw6ljdXDDqXJlciBsJ0lEIGR1IHdpZGdldFxuICBjb25zdCB3aWRnZXRJZCA9IGdldFdpZGdldElkRnJvbUVsZW1lbnQoZWwpO1xuICBjb25zb2xlLmxvZyhgW0V4QiBNYXAgJHtpbmRleCArIDF9XSBXaWRnZXQgSUQ6ICR7d2lkZ2V0SWR9YCk7XG5cbiAgLy8gMi4gQWNjw6lkZXIgw6AgbCdBcHBDb25maWcgRXhCXG4gIGxldCBhcHBDb25maWc6IGFueSA9IG51bGw7XG5cbiAgdHJ5IHtcbiAgICBjb25zdCBhcHBTdG9yZSA9XG4gICAgICAod2luZG93IGFzIGFueSkuX2FwcFN0b3JlIHx8XG4gICAgICAod2luZG93IGFzIGFueSkuamltdVN0b3JlIHx8XG4gICAgICAod2luZG93IGFzIGFueSkuZ2V0QXBwU3RvcmU/LigpO1xuXG4gICAgaWYgKGFwcFN0b3JlPy5nZXRTdGF0ZSkge1xuICAgICAgY29uc3Qgc3RhdGUgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuICAgICAgYXBwQ29uZmlnID0gc3RhdGU/LmFwcFN0YXRlSW5CdWlsZGVyPy5hcHBDb25maWcgfHwgc3RhdGU/LmFwcENvbmZpZztcbiAgICB9XG5cbiAgICBpZiAoIWFwcENvbmZpZykge1xuICAgICAgYXBwQ29uZmlnID1cbiAgICAgICAgKHdpbmRvdyBhcyBhbnkpLl9fYXBwU3RhdGUgfHxcbiAgICAgICAgKHdpbmRvdyBhcyBhbnkpLmppbXVDb25maWc/LmFwcENvbmZpZyB8fFxuICAgICAgICAod2luZG93IGFzIGFueSkuX2J1aWxkZXJTdGF0ZT8uYXBwQ29uZmlnO1xuICAgIH1cbiAgfSBjYXRjaCAoZXJyKSB7XG4gICAgY29uc29sZS53YXJuKGBbRXhCIE1hcCAke2luZGV4ICsgMX1dIEVycmV1ciBhY2PDqHMgQXBwQ29uZmlnOmAsIGVycik7XG4gIH1cblxuICBpZiAoIWFwcENvbmZpZykge1xuICAgIGNvbnNvbGUubG9nKGBbRXhCIE1hcCAke2luZGV4ICsgMX1dIEFwcENvbmZpZyBub24gdHJvdXbDqWApO1xuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgLy8gMy4gUsOpY3Vww6lyZXIgbGEgY29uZmlndXJhdGlvbiBkdSB3aWRnZXQgTWFwXG4gIGlmICh3aWRnZXRJZCkge1xuICAgIGNvbnN0IHdpZGdldEpzb24gPSBhcHBDb25maWc/LndpZGdldHM/Llt3aWRnZXRJZF07XG4gICAgY29uc29sZS5sb2coYFtFeEIgTWFwICR7aW5kZXggKyAxfV0gV2lkZ2V0SnNvbiB0cm91dsOpOiAkeyEhd2lkZ2V0SnNvbn1gKTtcblxuICAgIGlmICh3aWRnZXRKc29uKSB7XG4gICAgICAvLyBSw6ljdXDDqXJlciBsZXMgRGF0YVNvdXJjZXMgdXRpbGlzw6llc1xuICAgICAgY29uc3QgdXNlRGF0YVNvdXJjZXMgPSB3aWRnZXRKc29uLnVzZURhdGFTb3VyY2VzIHx8IFtdO1xuICAgICAgY29uc3QgbWFwQ29uZmlnID0gd2lkZ2V0SnNvbi5jb25maWcgfHwge307XG5cbiAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICBgW0V4QiBNYXAgJHtpbmRleCArIDF9XSBVc2VEYXRhU291cmNlczogJHt1c2VEYXRhU291cmNlcy5sZW5ndGh9YCxcbiAgICAgICk7XG4gICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgYFtFeEIgTWFwICR7aW5kZXggKyAxfV0gTWFwQ29uZmlnIGtleXM6ICR7T2JqZWN0LmtleXMobWFwQ29uZmlnKS5qb2luKFwiLCBcIil9YCxcbiAgICAgICk7XG5cbiAgICAgIC8vIFdlYk1hcCBJRFxuICAgICAgaWYgKG1hcENvbmZpZy53ZWJtYXBJZCB8fCBtYXBDb25maWcuaXRlbUlkKSB7XG4gICAgICAgIHdlYk1hcElkID0gbWFwQ29uZmlnLndlYm1hcElkIHx8IG1hcENvbmZpZy5pdGVtSWQ7XG4gICAgICAgIGNvbnNvbGUubG9nKGBbRXhCIE1hcCAke2luZGV4ICsgMX1dIFdlYk1hcCBJRDogJHt3ZWJNYXBJZH1gKTtcbiAgICAgIH1cblxuICAgICAgLy8gQmFzZW1hcFxuICAgICAgaWYgKG1hcENvbmZpZy5iYXNlbWFwKSB7XG4gICAgICAgIGJhc2VtYXAgPSBtYXBDb25maWcuYmFzZW1hcDtcbiAgICAgICAgY29uc29sZS5sb2coYFtFeEIgTWFwICR7aW5kZXggKyAxfV0gQmFzZW1hcDogJHtiYXNlbWFwfWApO1xuICAgICAgfVxuXG4gICAgICAvLyBJbml0aWFsIGV4dGVudFxuICAgICAgaWYgKG1hcENvbmZpZy5pbml0aWFsTWFwU3RhdGU/LmV4dGVudCkge1xuICAgICAgICBjb25zdCBleHQgPSBtYXBDb25maWcuaW5pdGlhbE1hcFN0YXRlLmV4dGVudDtcbiAgICAgICAgZXh0ZW50ID0ge1xuICAgICAgICAgIHhtaW46IGV4dC54bWluLFxuICAgICAgICAgIHltaW46IGV4dC55bWluLFxuICAgICAgICAgIHhtYXg6IGV4dC54bWF4LFxuICAgICAgICAgIHltYXg6IGV4dC55bWF4LFxuICAgICAgICAgIHNwYXRpYWxSZWZlcmVuY2U6IHsgd2tpZDogZXh0LnNwYXRpYWxSZWZlcmVuY2U/LndraWQgfHwgNDMyNiB9LFxuICAgICAgICB9O1xuICAgICAgICBjb25zb2xlLmxvZyhgW0V4QiBNYXAgJHtpbmRleCArIDF9XSBJbml0aWFsIGV4dGVudCBjb25maWd1csOpYCk7XG4gICAgICB9XG5cbiAgICAgIC8vIFBhcmNvdXJpciBsZXMgRGF0YVNvdXJjZXMgcG91ciBsZXMgbGF5ZXJzXG4gICAgICBmb3IgKGNvbnN0IGRzIG9mIHVzZURhdGFTb3VyY2VzKSB7XG4gICAgICAgIGNvbnN0IGRzSWQgPSBkcy5kYXRhU291cmNlSWQgfHwgZHMuaWQ7XG4gICAgICAgIGlmIChkc0lkKSB7XG4gICAgICAgICAgLy8gRXNzYXllciB2aWEgRGF0YVNvdXJjZU1hbmFnZXJcbiAgICAgICAgICBjb25zdCBsYXllclVybCA9IGdldExheWVyVXJsRnJvbURhdGFTb3VyY2UoZHNJZCk7XG4gICAgICAgICAgaWYgKGxheWVyVXJsKSB7XG4gICAgICAgICAgICAvLyBDaGVyY2hlciBsZSB0aXRyZSBkYW5zIGxhIGNvbmZpZyBkZXMgZGF0YVNvdXJjZXNcbiAgICAgICAgICAgIGNvbnN0IGRzQ29uZmlnID0gYXBwQ29uZmlnPy5kYXRhU291cmNlcz8uW2RzSWRdO1xuICAgICAgICAgICAgY29uc3QgbGF5ZXJUaXRsZSA9IGRzQ29uZmlnPy5sYWJlbCB8fCBkc0NvbmZpZz8uc291cmNlTGFiZWwgfHwgZHNJZDtcblxuICAgICAgICAgICAgbGF5ZXJzLnB1c2goe1xuICAgICAgICAgICAgICB1cmw6IGxheWVyVXJsLFxuICAgICAgICAgICAgICB0aXRsZTogbGF5ZXJUaXRsZSxcbiAgICAgICAgICAgICAgdmlzaWJsZTogdHJ1ZSxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgIGBbRXhCIE1hcCAke2luZGV4ICsgMX1dIExheWVyIGFqb3V0w6k6ICR7bGF5ZXJUaXRsZX0gLT4gJHtsYXllclVybH1gLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICAvLyA0LiBFc3NheWVyIGRlIHLDqWN1cMOpcmVyIGwnZXh0ZW50IGFjdHVlbCB2aWEgbGEgdnVlIEFyY0dJU1xuICB0cnkge1xuICAgIGNvbnN0IHZpZXcgPSBhd2FpdCBmaW5kQXJjR0lTVmlld0luRWxlbWVudChlbCk7XG4gICAgaWYgKHZpZXc/LmV4dGVudCkge1xuICAgICAgZXh0ZW50ID0ge1xuICAgICAgICB4bWluOiB2aWV3LmV4dGVudC54bWluLFxuICAgICAgICB5bWluOiB2aWV3LmV4dGVudC55bWluLFxuICAgICAgICB4bWF4OiB2aWV3LmV4dGVudC54bWF4LFxuICAgICAgICB5bWF4OiB2aWV3LmV4dGVudC55bWF4LFxuICAgICAgICBzcGF0aWFsUmVmZXJlbmNlOiB7IHdraWQ6IHZpZXcuZXh0ZW50LnNwYXRpYWxSZWZlcmVuY2U/LndraWQgfHwgNDMyNiB9LFxuICAgICAgfTtcbiAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICBgW0V4QiBNYXAgJHtpbmRleCArIDF9XSBFeHRlbnQgYWN0dWVsIHLDqWN1cMOpcsOpIGRlcHVpcyBsYSB2dWVgLFxuICAgICAgKTtcblxuICAgICAgLy8gUsOpY3Vww6lyZXIgbGVzIGxheWVycyB2aXNpYmxlcyBkZXB1aXMgbGEgdnVlXG4gICAgICBpZiAodmlldy5tYXA/LmFsbExheWVycykge1xuICAgICAgICBjb25zdCBhbGxMYXllcnMgPSB2aWV3Lm1hcC5hbGxMYXllcnMudG9BcnJheT8uKCkgfHwgW107XG4gICAgICAgIGZvciAoY29uc3QgbGF5ZXIgb2YgYWxsTGF5ZXJzKSB7XG4gICAgICAgICAgaWYgKGxheWVyLnVybCAmJiBsYXllci52aXNpYmxlICE9PSBmYWxzZSkge1xuICAgICAgICAgICAgLy8gTmUgcGFzIGFqb3V0ZXIgc2kgZMOpasOgIHByw6lzZW50XG4gICAgICAgICAgICBjb25zdCBleGlzdHMgPSBsYXllcnMuc29tZSgobCkgPT4gbC51cmwgPT09IGxheWVyLnVybCk7XG4gICAgICAgICAgICBpZiAoIWV4aXN0cykge1xuICAgICAgICAgICAgICBsYXllcnMucHVzaCh7XG4gICAgICAgICAgICAgICAgdXJsOiBsYXllci51cmwsXG4gICAgICAgICAgICAgICAgdGl0bGU6IGxheWVyLnRpdGxlIHx8IGxheWVyLmlkIHx8IFwiTGF5ZXJcIixcbiAgICAgICAgICAgICAgICB2aXNpYmxlOiBsYXllci52aXNpYmxlICE9PSBmYWxzZSxcbiAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgICAgIGBbRXhCIE1hcCAke2luZGV4ICsgMX1dIExheWVyIGRlcHVpcyB2dWU6ICR7bGF5ZXIudGl0bGV9IC0+ICR7bGF5ZXIudXJsfWAsXG4gICAgICAgICAgICAgICk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIEJhc2VtYXAgZGVwdWlzIGxhIHZ1ZVxuICAgICAgaWYgKCFiYXNlbWFwICYmIHZpZXcubWFwPy5iYXNlbWFwPy50aXRsZSkge1xuICAgICAgICBiYXNlbWFwID0gdmlldy5tYXAuYmFzZW1hcC50aXRsZTtcbiAgICAgIH1cbiAgICB9XG4gIH0gY2F0Y2ggKGVycikge1xuICAgIGNvbnNvbGUud2FybihgW0V4QiBNYXAgJHtpbmRleCArIDF9XSBFcnJldXIgcsOpY3Vww6lyYXRpb24gdnVlOmAsIGVycik7XG4gIH1cblxuICAvLyBWw6lyaWZpZXIgcXUnb24gYSBhdSBtb2lucyBxdWVscXVlIGNob3NlXG4gIGlmICghd2ViTWFwSWQgJiYgbGF5ZXJzLmxlbmd0aCA9PT0gMCAmJiAhZXh0ZW50KSB7XG4gICAgY29uc29sZS5sb2coYFtFeEIgTWFwICR7aW5kZXggKyAxfV0gQXVjdW5lIGNvbmZpZyBleHRyYWN0aWJsZWApO1xuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gIC8vICBDb25zdHJ1Y3Rpb24gZHUgd2ViTWFwQXNKU09OIHBvdXIgYXJjcHkubXAgKEFyY0dJUyBQcm8pXG4gIC8vICBGb3JtYXQgY29tcGF0aWJsZSBhdmVjIENvbnZlcnRXZWJNYXBUb0FyY0dJU1Byb2plY3RcbiAgLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gIGxldCB3ZWJNYXBBc0pTT04gPSBcIlwiO1xuICB0cnkge1xuICAgIGNvbnN0IEJBU0VNQVBfVVJMUzogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgICAgIFwidG9wby12ZWN0b3JcIjpcbiAgICAgICAgXCJodHRwczovL3NlcnZpY2VzLmFyY2dpc29ubGluZS5jb20vQXJjR0lTL3Jlc3Qvc2VydmljZXMvV29ybGRfVG9wb19NYXAvTWFwU2VydmVyXCIsXG4gICAgICBUb3BvZ3JhcGhpYzpcbiAgICAgICAgXCJodHRwczovL3NlcnZpY2VzLmFyY2dpc29ubGluZS5jb20vQXJjR0lTL3Jlc3Qvc2VydmljZXMvV29ybGRfVG9wb19NYXAvTWFwU2VydmVyXCIsXG4gICAgICBzdHJlZXRzOlxuICAgICAgICBcImh0dHBzOi8vc2VydmljZXMuYXJjZ2lzb25saW5lLmNvbS9BcmNHSVMvcmVzdC9zZXJ2aWNlcy9Xb3JsZF9TdHJlZXRfTWFwL01hcFNlcnZlclwiLFxuICAgICAgc2F0ZWxsaXRlOlxuICAgICAgICBcImh0dHBzOi8vc2VydmljZXMuYXJjZ2lzb25saW5lLmNvbS9BcmNHSVMvcmVzdC9zZXJ2aWNlcy9Xb3JsZF9JbWFnZXJ5L01hcFNlcnZlclwiLFxuICAgICAgaHlicmlkOlxuICAgICAgICBcImh0dHBzOi8vc2VydmljZXMuYXJjZ2lzb25saW5lLmNvbS9BcmNHSVMvcmVzdC9zZXJ2aWNlcy9Xb3JsZF9JbWFnZXJ5L01hcFNlcnZlclwiLFxuICAgICAgXCJkYXJrLWdyYXktdmVjdG9yXCI6XG4gICAgICAgIFwiaHR0cHM6Ly9zZXJ2aWNlcy5hcmNnaXNvbmxpbmUuY29tL0FyY0dJUy9yZXN0L3NlcnZpY2VzL0NhbnZhcy9Xb3JsZF9EYXJrX0dyYXlfQmFzZS9NYXBTZXJ2ZXJcIixcbiAgICAgIFwiZ3JheS12ZWN0b3JcIjpcbiAgICAgICAgXCJodHRwczovL3NlcnZpY2VzLmFyY2dpc29ubGluZS5jb20vQXJjR0lTL3Jlc3Qvc2VydmljZXMvQ2FudmFzL1dvcmxkX0xpZ2h0X0dyYXlfQmFzZS9NYXBTZXJ2ZXJcIixcbiAgICB9O1xuXG4gICAgY29uc3Qgd2ViTWFwOiBhbnkgPSB7XG4gICAgICBvcGVyYXRpb25hbExheWVyczogbGF5ZXJzLm1hcCgobCkgPT4gKHtcbiAgICAgICAgdXJsOiBsLnVybCxcbiAgICAgICAgdGl0bGU6IGwudGl0bGUsXG4gICAgICAgIG9wYWNpdHk6IDEsXG4gICAgICAgIHZpc2liaWxpdHk6IGwudmlzaWJsZSxcbiAgICAgIH0pKSxcbiAgICAgIGJhc2VNYXA6IHtcbiAgICAgICAgYmFzZU1hcExheWVyczogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIHVybDpcbiAgICAgICAgICAgICAgQkFTRU1BUF9VUkxTW2Jhc2VtYXAgfHwgXCJ0b3BvLXZlY3RvclwiXSB8fFxuICAgICAgICAgICAgICBCQVNFTUFQX1VSTFNbXCJ0b3BvLXZlY3RvclwiXSxcbiAgICAgICAgICAgIG9wYWNpdHk6IDEsXG4gICAgICAgICAgICB2aXNpYmlsaXR5OiB0cnVlLFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICAgIHRpdGxlOiBiYXNlbWFwIHx8IFwiVG9wb2dyYXBoaWNcIixcbiAgICAgIH0sXG4gICAgICBleHBvcnRPcHRpb25zOiB7XG4gICAgICAgIGRwaTogMzAwLFxuICAgICAgICBvdXRwdXRTaXplOiBbMjQ4MSwgMTc1NF0sXG4gICAgICB9LFxuICAgIH07XG5cbiAgICBpZiAoZXh0ZW50KSB7XG4gICAgICB3ZWJNYXAubWFwT3B0aW9ucyA9IHsgZXh0ZW50IH07XG4gICAgfVxuXG4gICAgd2ViTWFwQXNKU09OID0gSlNPTi5zdHJpbmdpZnkod2ViTWFwKTtcbiAgICBjb25zb2xlLmxvZyhcbiAgICAgIGBbRXhCIE1hcCAke2luZGV4ICsgMX1dIHdlYk1hcEFzSlNPTiBjb25zdHJ1aXQgKCR7d2ViTWFwQXNKU09OLmxlbmd0aH0gY2hhcnMpYCxcbiAgICApO1xuICB9IGNhdGNoIChlcnIpIHtcbiAgICBjb25zb2xlLndhcm4oXG4gICAgICBgW0V4QiBNYXAgJHtpbmRleCArIDF9XSBFcnJldXIgY29uc3RydWN0aW9uIHdlYk1hcEFzSlNPTjpgLFxuICAgICAgZXJyLFxuICAgICk7XG4gIH1cblxuICBjb25zb2xlLmxvZyhcbiAgICBgW0V4QiBNYXAgJHtpbmRleCArIDF9XSDinJMgQ29uZmlnIGV4dHJhaXRlOiB3ZWJNYXBJZD0ke3dlYk1hcElkIHx8IFwibm9uZVwifSwgbGF5ZXJzPSR7bGF5ZXJzLmxlbmd0aH0sIGJhc2VtYXA9JHtiYXNlbWFwIHx8IFwibm9uZVwifWAsXG4gICk7XG5cbiAgcmV0dXJuIHtcbiAgICB3ZWJNYXBJZCxcbiAgICB3ZWJNYXBBc0pTT04sXG4gICAgbGF5ZXJzLFxuICAgIGV4dGVudCxcbiAgICBiYXNlbWFwLFxuICB9O1xufVxuXG4vLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbi8vICBFWFRSQUNUSU9OIERPTk7DiUVTIEdSQVBISVFVRVMgREVQVUlTIEV4QlxuLy8gIFLDqWN1cMOocmUgbGVzIGRvbm7DqWVzIFNBTlMgc2NyZWVuc2hvdCBwb3VyIHLDqWfDqW7DqXJhdGlvbiBBcmNHSVMgUHJvXG4vLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcblxuLyoqXG4gKiBFeHRyYWl0IGxlcyBkb25uw6llcyBkJ3VuIHdpZGdldCBDaGFydCBFeEIgZGlyZWN0ZW1lbnQgZGVwdWlzIGwnw6l0YXRcbiAqIFNBTlMgZmFpcmUgZGUgc2NyZWVuc2hvdCAtIHBvdXIgcsOpZ8OpbsOpcmF0aW9uIGPDtHTDqSBzZXJ2ZXVyXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIGV4dHJhY3RDaGFydERhdGFGcm9tRXhCKFxuICBlbDogSFRNTEVsZW1lbnQsXG4gIGluZGV4OiBudW1iZXIsXG4pOiBQcm9taXNlPENoYXJ0Q29uZmlnIHwgbnVsbD4ge1xuICBjb25zb2xlLmxvZyhcbiAgICBgW0V4QiBDaGFydCAke2luZGV4ICsgMX1dIEV4dHJhY3Rpb24gZG9ubsOpZXMgZGVwdWlzIEV4QiBzdGF0ZS4uLmAsXG4gICk7XG5cbiAgbGV0IGNoYXJ0VHlwZTogQ2hhcnRDb25maWdbXCJjaGFydFR5cGVcIl0gPSBcInVua25vd25cIjtcbiAgbGV0IGRhdGE6IENoYXJ0RGF0YVBvaW50W10gPSBbXTtcbiAgbGV0IHRpdGxlID0gXCJcIjtcbiAgbGV0IGRlc2NyaXB0aW9uID0gXCJcIjtcbiAgbGV0IHNlcmllczogQXJyYXk8eyBuYW1lOiBzdHJpbmc7IGRhdGE6IG51bWJlcltdIH0+ID0gW107XG4gIGxldCBjYXRlZ29yaWVzOiBzdHJpbmdbXSA9IFtdO1xuICBsZXQgY29sb3JzOiBzdHJpbmdbXSA9IFtdO1xuICBsZXQgbGF5ZXJVcmwgPSBcIlwiO1xuICBsZXQgY2F0ZWdvcnlGaWVsZCA9IFwiXCI7XG4gIGxldCB2YWx1ZUZpZWxkID0gXCJcIjtcblxuICAvLyAxLiBSw6ljdXDDqXJlciBsJ0lEIGR1IHdpZGdldFxuICBjb25zdCB3aWRnZXRJZCA9IGdldFdpZGdldElkRnJvbUVsZW1lbnQoZWwpO1xuICBjb25zb2xlLmxvZyhgW0V4QiBDaGFydCAke2luZGV4ICsgMX1dIFdpZGdldCBJRDogJHt3aWRnZXRJZH1gKTtcblxuICAvLyAyLiBBY2PDqWRlciDDoCBsJ0FwcENvbmZpZyBFeEJcbiAgbGV0IGFwcENvbmZpZzogYW55ID0gbnVsbDtcbiAgbGV0IGFwcFN0YXRlOiBhbnkgPSBudWxsO1xuICB0cnkge1xuICAgIGNvbnN0IGFwcFN0b3JlID1cbiAgICAgICh3aW5kb3cgYXMgYW55KS5fYXBwU3RvcmUgfHxcbiAgICAgICh3aW5kb3cgYXMgYW55KS5qaW11U3RvcmUgfHxcbiAgICAgICh3aW5kb3cgYXMgYW55KS5nZXRBcHBTdG9yZT8uKCk7XG5cbiAgICBpZiAoYXBwU3RvcmU/LmdldFN0YXRlKSB7XG4gICAgICBhcHBTdGF0ZSA9IGFwcFN0b3JlLmdldFN0YXRlKCk7XG4gICAgICBhcHBDb25maWcgPSBhcHBTdGF0ZT8uYXBwU3RhdGVJbkJ1aWxkZXI/LmFwcENvbmZpZyB8fCBhcHBTdGF0ZT8uYXBwQ29uZmlnO1xuICAgIH1cblxuICAgIGlmICghYXBwQ29uZmlnKSB7XG4gICAgICBhcHBDb25maWcgPVxuICAgICAgICAod2luZG93IGFzIGFueSkuX19hcHBTdGF0ZSB8fCAod2luZG93IGFzIGFueSkuamltdUNvbmZpZz8uYXBwQ29uZmlnO1xuICAgIH1cbiAgfSBjYXRjaCAoZXJyKSB7XG4gICAgY29uc29sZS5sb2coYFtFeEIgQ2hhcnQgJHtpbmRleCArIDF9XSBFcnJldXIgYWNjw6hzIEFwcENvbmZpZzpgLCBlcnIpO1xuICB9XG5cbiAgLy8gMy4gRXh0cmFpcmUgbGEgY29uZmlndXJhdGlvbiBkdSB3aWRnZXQgQ2hhcnRcbiAgaWYgKGFwcENvbmZpZyAmJiB3aWRnZXRJZCkge1xuICAgIGNvbnN0IHdpZGdldEpzb24gPSBhcHBDb25maWc/LndpZGdldHM/Llt3aWRnZXRJZF07XG4gICAgY29uc29sZS5sb2coXG4gICAgICBgW0V4QiBDaGFydCAke2luZGV4ICsgMX1dIFdpZGdldCBjb25maWcgdHJvdXbDqWU6YCxcbiAgICAgICEhd2lkZ2V0SnNvbixcbiAgICApO1xuXG4gICAgaWYgKHdpZGdldEpzb24pIHtcbiAgICAgIC8vIEV4dHJhaXJlIGxhIGNvbmZpZyBkdSBjaGFydCAoc3RydWN0dXJlIHN0YW5kYXJkIEV4QiBDaGFydCBXaWRnZXQpXG4gICAgICBjb25zdCBjaGFydENvbmZpZyA9IHdpZGdldEpzb24uY29uZmlnIHx8IHt9O1xuICAgICAgY29uc29sZS5sb2coXG4gICAgICAgIGBbRXhCIENoYXJ0ICR7aW5kZXggKyAxfV0gQ2hhcnQgY29uZmlnIGtleXM6YCxcbiAgICAgICAgT2JqZWN0LmtleXMoY2hhcnRDb25maWcpLFxuICAgICAgKTtcblxuICAgICAgLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gICAgICAvLyAgRXhCIENoYXJ0IFdpZGdldCB1dGlsaXNlIGxhIHN0cnVjdHVyZSB3ZWJDaGFydFxuICAgICAgLy8gIFZvaXI6IGNoYXJ0Q29uZmlnLndlYkNoYXJ0LnNlcmllc1tdLngsIGNoYXJ0Q29uZmlnLndlYkNoYXJ0LnNlcmllc1tdLnlcbiAgICAgIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICAgICAgY29uc3Qgd2ViQ2hhcnQgPSBjaGFydENvbmZpZy53ZWJDaGFydCB8fCB7fTtcbiAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICBgW0V4QiBDaGFydCAke2luZGV4ICsgMX1dIHdlYkNoYXJ0IGtleXM6YCxcbiAgICAgICAgT2JqZWN0LmtleXMod2ViQ2hhcnQpLFxuICAgICAgKTtcbiAgICAgIGNvbnNvbGUubG9nKGBbRXhCIENoYXJ0ICR7aW5kZXggKyAxfV0gd2ViQ2hhcnQuc2VyaWVzOmAsIHdlYkNoYXJ0LnNlcmllcyk7XG5cbiAgICAgIC8vIOKVkOKVkOKVkCBUSVRSRTogRXh0cmFpcmUgbGUgdGV4dGUgZHUgdGl0cmUg4pWQ4pWQ4pWQXG4gICAgICAvLyB3ZWJDaGFydC50aXRsZSBwZXV0IMOqdHJlIHVuIG9iamV0IGNoYXJ0VGV4dCB7Y29udGVudDoge3RleHQ6ICcuLi4nfX0gb3UgdW5lIHN0cmluZ1xuICAgICAgbGV0IHJhd1RpdGxlID1cbiAgICAgICAgd2ViQ2hhcnQudGl0bGUgfHxcbiAgICAgICAgY2hhcnRDb25maWcudGl0bGUgfHxcbiAgICAgICAgd2lkZ2V0SnNvbi5sYWJlbCB8fFxuICAgICAgICB3aWRnZXRKc29uLm5hbWU7XG4gICAgICBpZiAocmF3VGl0bGUgJiYgdHlwZW9mIHJhd1RpdGxlID09PSBcIm9iamVjdFwiKSB7XG4gICAgICAgIC8vIEZvcm1hdCBjaGFydFRleHQ6IHt0eXBlOiAnY2hhcnRUZXh0JywgY29udGVudDoge3RleHQ6ICcuLi4nfX1cbiAgICAgICAgaWYgKHJhd1RpdGxlLmNvbnRlbnQgJiYgcmF3VGl0bGUuY29udGVudC50ZXh0KSB7XG4gICAgICAgICAgdGl0bGUgPSByYXdUaXRsZS5jb250ZW50LnRleHQ7XG4gICAgICAgIH0gZWxzZSBpZiAocmF3VGl0bGUudGV4dCkge1xuICAgICAgICAgIHRpdGxlID0gcmF3VGl0bGUudGV4dDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aXRsZSA9IGBHcmFwaGlxdWUgJHtpbmRleCArIDF9YDtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGl0bGUgPSByYXdUaXRsZSB8fCBgR3JhcGhpcXVlICR7aW5kZXggKyAxfWA7XG4gICAgICB9XG4gICAgICBjb25zb2xlLmxvZyhgW0V4QiBDaGFydCAke2luZGV4ICsgMX1dIFRpdHJlIGV4dHJhaXQ6IFwiJHt0aXRsZX1cImApO1xuXG4gICAgICAvLyDilZDilZDilZAgREVTQ1JJUFRJT046IEV4dHJhaXJlIGRlcHVpcyB3ZWJDaGFydC5kZXNjcmlwdGlvbiDilZDilZDilZBcbiAgICAgIGxldCByYXdEZXNjID0gd2ViQ2hhcnQuZGVzY3JpcHRpb24gfHwgY2hhcnRDb25maWcuZGVzY3JpcHRpb24gfHwgXCJcIjtcbiAgICAgIGlmIChyYXdEZXNjICYmIHR5cGVvZiByYXdEZXNjID09PSBcIm9iamVjdFwiKSB7XG4gICAgICAgIGlmIChyYXdEZXNjLmNvbnRlbnQgJiYgcmF3RGVzYy5jb250ZW50LnRleHQpIHtcbiAgICAgICAgICBkZXNjcmlwdGlvbiA9IHJhd0Rlc2MuY29udGVudC50ZXh0O1xuICAgICAgICB9IGVsc2UgaWYgKHJhd0Rlc2MudGV4dCkge1xuICAgICAgICAgIGRlc2NyaXB0aW9uID0gcmF3RGVzYy50ZXh0O1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBkZXNjcmlwdGlvbiA9IHJhd0Rlc2MgfHwgXCJcIjtcbiAgICAgIH1cbiAgICAgIGlmIChkZXNjcmlwdGlvbikge1xuICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICBgW0V4QiBDaGFydCAke2luZGV4ICsgMX1dIERlc2NyaXB0aW9uIGV4dHJhaXRlOiBcIiR7ZGVzY3JpcHRpb259XCJgLFxuICAgICAgICApO1xuICAgICAgfVxuXG4gICAgICAvLyBFeHRyYWlyZSBsZSB0eXBlIGRlcHVpcyB3ZWJDaGFydFxuICAgICAgY29uc3QgYWxsU2VyaWVzID0gd2ViQ2hhcnQuc2VyaWVzIHx8IFtdO1xuICAgICAgY29uc3QgaXNNdWx0aVNlcmllcyA9IGFsbFNlcmllcy5sZW5ndGggPiAxO1xuXG4gICAgICBpZiAoYWxsU2VyaWVzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgY29uc3QgZmlyc3RTZXJpZXMgPSBhbGxTZXJpZXNbMF07XG4gICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgIGBbRXhCIENoYXJ0ICR7aW5kZXggKyAxfV0gZmlyc3RTZXJpZXM6YCxcbiAgICAgICAgICBKU09OLnN0cmluZ2lmeShmaXJzdFNlcmllcywgbnVsbCwgMiksXG4gICAgICAgICk7XG4gICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgIGBbRXhCIENoYXJ0ICR7aW5kZXggKyAxfV0gTm9tYnJlIGRlIHPDqXJpZXM6ICR7YWxsU2VyaWVzLmxlbmd0aH0gKG11bHRpPSR7aXNNdWx0aVNlcmllc30pYCxcbiAgICAgICAgKTtcblxuICAgICAgICAvLyBUeXBlIGRlIGdyYXBoaXF1ZVxuICAgICAgICBpZiAoZmlyc3RTZXJpZXMudHlwZSkge1xuICAgICAgICAgIGNoYXJ0VHlwZSA9IG1hcEV4QkNoYXJ0VHlwZShmaXJzdFNlcmllcy50eXBlKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIENoYW1wcyBYIGV0IFkgZGVwdWlzIGxhIHPDqXJpZVxuICAgICAgICBjYXRlZ29yeUZpZWxkID1cbiAgICAgICAgICBmaXJzdFNlcmllcy54IHx8XG4gICAgICAgICAgZmlyc3RTZXJpZXMuY2F0ZWdvcnlGaWVsZCB8fFxuICAgICAgICAgIGZpcnN0U2VyaWVzLmxhYmVsRmllbGQgfHxcbiAgICAgICAgICBcIlwiO1xuICAgICAgICB2YWx1ZUZpZWxkID1cbiAgICAgICAgICBmaXJzdFNlcmllcy55IHx8XG4gICAgICAgICAgZmlyc3RTZXJpZXMudmFsdWVGaWVsZCB8fFxuICAgICAgICAgIGZpcnN0U2VyaWVzLm51bWVyaWNGaWVsZCB8fFxuICAgICAgICAgIFwiXCI7XG5cbiAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgYFtFeEIgQ2hhcnQgJHtpbmRleCArIDF9XSBTZXJpZXMgZmllbGRzOiB4PSR7Y2F0ZWdvcnlGaWVsZH0sIHk9JHt2YWx1ZUZpZWxkfWAsXG4gICAgICAgICk7XG5cbiAgICAgICAgLy8g4pWQ4pWQ4pWQIE11bHRpLXPDqXJpZXM6IGV4dHJhaXJlIHRvdXRlcyBsZXMgaW5mb3MgcG91ciBxdWVyeSBzZXJ2ZXVyIOKVkOKVkOKVkFxuICAgICAgICBpZiAoaXNNdWx0aVNlcmllcykge1xuICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgYFtFeEIgQ2hhcnQgJHtpbmRleCArIDF9XSBDaGFydCBtdWx0aS1zw6lyaWVzIGTDqXRlY3TDqSAtIGV4dHJhY3Rpb24gaW5mb3Mgc8Opcmllcy4uLmAsXG4gICAgICAgICAgKTtcbiAgICAgICAgICBzZXJpZXMgPSBhbGxTZXJpZXMubWFwKChzOiBhbnksIGlkeDogbnVtYmVyKSA9PiAoe1xuICAgICAgICAgICAgbmFtZTogcy5uYW1lIHx8IHMuaWQgfHwgYFNlcmllICR7aWR4ICsgMX1gLFxuICAgICAgICAgICAgZGF0YTogW10sIC8vIFZpZGUgLSBzZXJhIHJlbXBsaSBwYXIgcXVlcnkgc2VydmV1clxuICAgICAgICAgICAgY29sb3I6XG4gICAgICAgICAgICAgIHMubGluZVN5bWJvbD8uY29sb3IgfHxcbiAgICAgICAgICAgICAgcy5maWxsU3ltYm9sPy5jb2xvciB8fFxuICAgICAgICAgICAgICBzLm1hcmtlclN5bWJvbD8uY29sb3IgfHxcbiAgICAgICAgICAgICAgXCJcIixcbiAgICAgICAgICAgIHdoZXJlOiBzLnF1ZXJ5Py53aGVyZSB8fCBcIlwiLCAvLyBDbGF1c2UgV0hFUkUgcG91ciBmaWx0cmVyXG4gICAgICAgICAgfSkpO1xuICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgYFtFeEIgQ2hhcnQgJHtpbmRleCArIDF9XSBTw6lyaWVzIGV4dHJhaXRlczpgLFxuICAgICAgICAgICAgc2VyaWVzLm1hcCgoczogYW55KSA9PiAoeyBuYW1lOiBzLm5hbWUsIHdoZXJlOiBzLndoZXJlIH0pKSxcbiAgICAgICAgICApO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIEZhbGxiYWNrOiBjaGVyY2hlciBkaXJlY3RlbWVudCBkYW5zIGNoYXJ0Q29uZmlnXG4gICAgICBpZiAoIWNhdGVnb3J5RmllbGQpIHtcbiAgICAgICAgY2F0ZWdvcnlGaWVsZCA9XG4gICAgICAgICAgY2hhcnRDb25maWcuY2F0ZWdvcnlGaWVsZCB8fFxuICAgICAgICAgIGNoYXJ0Q29uZmlnLnhGaWVsZCB8fFxuICAgICAgICAgIGNoYXJ0Q29uZmlnLmxhYmVsRmllbGQgfHxcbiAgICAgICAgICBcIlwiO1xuICAgICAgfVxuICAgICAgaWYgKCF2YWx1ZUZpZWxkKSB7XG4gICAgICAgIHZhbHVlRmllbGQgPVxuICAgICAgICAgIGNoYXJ0Q29uZmlnLnZhbHVlRmllbGQgfHxcbiAgICAgICAgICBjaGFydENvbmZpZy55RmllbGQgfHxcbiAgICAgICAgICBjaGFydENvbmZpZy5udW1lcmljRmllbGQgfHxcbiAgICAgICAgICBcIlwiO1xuICAgICAgfVxuXG4gICAgICAvLyBUeXBlIGRlIGdyYXBoaXF1ZSBkZXB1aXMgY2hhcnRDb25maWcgKGZhbGxiYWNrKVxuICAgICAgaWYgKGNoYXJ0VHlwZSA9PT0gXCJ1bmtub3duXCIpIHtcbiAgICAgICAgaWYgKGNoYXJ0Q29uZmlnLnR5cGUpIHtcbiAgICAgICAgICBjaGFydFR5cGUgPSBtYXBFeEJDaGFydFR5cGUoY2hhcnRDb25maWcudHlwZSk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGNoYXJ0Q29uZmlnLmNoYXJ0VHlwZSkge1xuICAgICAgICAgIGNoYXJ0VHlwZSA9IG1hcEV4QkNoYXJ0VHlwZShjaGFydENvbmZpZy5jaGFydFR5cGUpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIENvdWxldXJzIGTDqWZpbmllc1xuICAgICAgaWYgKGNoYXJ0Q29uZmlnLmNvbG9ycyB8fCBjaGFydENvbmZpZy5zZXJpZXNDb2xvcnMpIHtcbiAgICAgICAgY29sb3JzID0gY2hhcnRDb25maWcuY29sb3JzIHx8IGNoYXJ0Q29uZmlnLnNlcmllc0NvbG9ycztcbiAgICAgIH1cbiAgICAgIC8vIENvdWxldXJzIGRlcHVpcyB3ZWJDaGFydFxuICAgICAgaWYgKHdlYkNoYXJ0LnNlcmllcz8uWzBdPy5maWxsU3ltYm9sPy5jb2xvcikge1xuICAgICAgICBjb2xvcnMgPSBbd2ViQ2hhcnQuc2VyaWVzWzBdLmZpbGxTeW1ib2wuY29sb3JdO1xuICAgICAgfVxuXG4gICAgICAvLyBSw6ljdXDDqXJlciBsZXMgRGF0YVNvdXJjZXMgZHUgd2lkZ2V0XG4gICAgICBjb25zdCB1c2VEYXRhU291cmNlcyA9IHdpZGdldEpzb24udXNlRGF0YVNvdXJjZXMgfHwgW107XG4gICAgICBpZiAodXNlRGF0YVNvdXJjZXMubGVuZ3RoID4gMCkge1xuICAgICAgICBjb25zdCBkc0lkID0gdXNlRGF0YVNvdXJjZXNbMF0uZGF0YVNvdXJjZUlkIHx8IHVzZURhdGFTb3VyY2VzWzBdLmlkO1xuICAgICAgICBjb25zb2xlLmxvZyhgW0V4QiBDaGFydCAke2luZGV4ICsgMX1dIERhdGFTb3VyY2UgSUQ6ICR7ZHNJZH1gKTtcblxuICAgICAgICAvLyBSw6ljdXDDqXJlciBsJ1VSTCBkdSBsYXllciB2aWEgRGF0YVNvdXJjZU1hbmFnZXJcbiAgICAgICAgbGF5ZXJVcmwgPSBnZXRMYXllclVybEZyb21EYXRhU291cmNlKGRzSWQpIHx8IFwiXCI7XG4gICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgIGBbRXhCIENoYXJ0ICR7aW5kZXggKyAxfV0gTGF5ZXIgVVJMOiAke2xheWVyVXJsIHx8IFwibm9uIHRyb3V2w6lcIn1gLFxuICAgICAgICApO1xuXG4gICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgIGBbRXhCIENoYXJ0ICR7aW5kZXggKyAxfV0gRmllbGRzIEZJTkFMOiBjYXRlZ29yeT0ke2NhdGVnb3J5RmllbGR9LCB2YWx1ZT0ke3ZhbHVlRmllbGR9YCxcbiAgICAgICAgKTtcblxuICAgICAgICAvLyDilZDilZDilZAgUsOpY3Vww6lyZXIgbGVzIGRvbm7DqWVzIGRlcHVpcyBsZSBEYXRhU291cmNlIOKVkOKVkOKVkFxuICAgICAgICBpZiAoZHNJZCAmJiBjYXRlZ29yeUZpZWxkICYmIHZhbHVlRmllbGQpIHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgY29uc3QgZHNSZWNvcmRzID0gYXdhaXQgcXVlcnlEYXRhU291cmNlUmVjb3Jkcyhkc0lkKTtcbiAgICAgICAgICAgIGlmIChkc1JlY29yZHMgJiYgZHNSZWNvcmRzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgICAgYFtFeEIgQ2hhcnQgJHtpbmRleCArIDF9XSBEYXRhU291cmNlIHJlY29yZHM6ICR7ZHNSZWNvcmRzLmxlbmd0aH1gLFxuICAgICAgICAgICAgICApO1xuXG4gICAgICAgICAgICAgIGRhdGEgPSBkc1JlY29yZHMubWFwKChyZWNvcmQ6IGFueSwgaTogbnVtYmVyKSA9PiB7XG4gICAgICAgICAgICAgICAgY29uc3QgYXR0cnMgPSByZWNvcmQuYXR0cmlidXRlcyB8fCByZWNvcmQ7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgICAgIGxhYmVsOiBTdHJpbmcoYXR0cnNbY2F0ZWdvcnlGaWVsZF0gfHwgYEl0ZW0gJHtpICsgMX1gKSxcbiAgICAgICAgICAgICAgICAgIHZhbHVlOiBwYXJzZUZsb2F0KGF0dHJzW3ZhbHVlRmllbGRdKSB8fCAwLFxuICAgICAgICAgICAgICAgICAgY29sb3I6IGNvbG9yc1tpICUgY29sb3JzLmxlbmd0aF0gfHwgdW5kZWZpbmVkLFxuICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICAgIGNhdGVnb3JpZXMgPSBkYXRhLm1hcCgoZCkgPT4gZC5sYWJlbCk7XG4gICAgICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgICAgIGBbRXhCIENoYXJ0ICR7aW5kZXggKyAxfV0gRG9ubsOpZXMgZXh0cmFpdGVzOiAke2RhdGEubGVuZ3RofSBwb2ludHNgLFxuICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgIGBbRXhCIENoYXJ0ICR7aW5kZXggKyAxfV0gRXJyZXVyIHF1ZXJ5IERhdGFTb3VyY2U6YCxcbiAgICAgICAgICAgICAgZXJyLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICAvLyDilZDilZDilZAgRmFsbGJhY2s6IFLDqWN1cMOpcmVyIGRlcHVpcyBsZSB3aWRnZXQgc3RhdGUgKGRvbm7DqWVzIGVuIG3DqW1vaXJlKSDilZDilZDilZBcbiAgICAgICAgaWYgKGRhdGEubGVuZ3RoID09PSAwICYmIGFwcFN0YXRlPy53aWRnZXRzU3RhdGU/Llt3aWRnZXRJZF0pIHtcbiAgICAgICAgICBjb25zdCB3aWRnZXRTdGF0ZSA9IGFwcFN0YXRlLndpZGdldHNTdGF0ZVt3aWRnZXRJZF07XG4gICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICBgW0V4QiBDaGFydCAke2luZGV4ICsgMX1dIFdpZGdldCBzdGF0ZSBrZXlzOmAsXG4gICAgICAgICAgICBPYmplY3Qua2V5cyh3aWRnZXRTdGF0ZSksXG4gICAgICAgICAgKTtcblxuICAgICAgICAgIC8vIENlcnRhaW5zIHdpZGdldHMgc3RvY2tlbnQgbGV1cnMgZG9ubsOpZXMgZGFucyBvdXRwdXREYXRhU291cmNlcyBvdSByZWNvcmRzXG4gICAgICAgICAgY29uc3Qgb3V0cHV0RHMgPSB3aWRnZXRTdGF0ZS5vdXRwdXREYXRhU291cmNlcyB8fCB3aWRnZXRTdGF0ZS5kYXRhO1xuICAgICAgICAgIGlmIChvdXRwdXREcykge1xuICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgIGBbRXhCIENoYXJ0ICR7aW5kZXggKyAxfV0gT3V0cHV0IGRhdGEgdHJvdXbDqTpgLFxuICAgICAgICAgICAgICB0eXBlb2Ygb3V0cHV0RHMsXG4gICAgICAgICAgICApO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyDilZDilZDilZAgRXh0cmFjdGlvbiBkZXB1aXMgY29uZmlnLnNlcmllcyAoQXJjR0lTIENoYXJ0cyBzdHlsZSkg4pWQ4pWQ4pWQXG4gICAgICBpZiAoZGF0YS5sZW5ndGggPT09IDAgJiYgY2hhcnRDb25maWcuc2VyaWVzKSB7XG4gICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgIGBbRXhCIENoYXJ0ICR7aW5kZXggKyAxfV0gRXh0cmFjdGlvbiBkZXB1aXMgY29uZmlnLnNlcmllcy4uLmAsXG4gICAgICAgICk7XG4gICAgICAgIGNvbnN0IHNlcmllc0RhdGEgPSBBcnJheS5pc0FycmF5KGNoYXJ0Q29uZmlnLnNlcmllcylcbiAgICAgICAgICA/IGNoYXJ0Q29uZmlnLnNlcmllc1xuICAgICAgICAgIDogW2NoYXJ0Q29uZmlnLnNlcmllc107XG5cbiAgICAgICAgc2VyaWVzRGF0YS5mb3JFYWNoKChzOiBhbnksIHNJZHg6IG51bWJlcikgPT4ge1xuICAgICAgICAgIGlmIChzLmRhdGEgJiYgQXJyYXkuaXNBcnJheShzLmRhdGEpKSB7XG4gICAgICAgICAgICBzZXJpZXMucHVzaCh7XG4gICAgICAgICAgICAgIG5hbWU6IHMubmFtZSB8fCBzLmxhYmVsIHx8IGBTZXJpZSAke3NJZHggKyAxfWAsXG4gICAgICAgICAgICAgIGRhdGE6IHMuZGF0YS5tYXAoKHY6IGFueSkgPT5cbiAgICAgICAgICAgICAgICB0eXBlb2YgdiA9PT0gXCJudW1iZXJcIiA/IHYgOiB2Py52YWx1ZSB8fCAwLFxuICAgICAgICAgICAgICApLFxuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIC8vIFByZW1pw6hyZSBzw6lyaWU6IGNvbnN0cnVpcmUgZGF0YVxuICAgICAgICAgICAgaWYgKHNJZHggPT09IDApIHtcbiAgICAgICAgICAgICAgZGF0YSA9IHMuZGF0YS5tYXAoKGl0ZW06IGFueSwgaTogbnVtYmVyKSA9PiAoe1xuICAgICAgICAgICAgICAgIGxhYmVsOlxuICAgICAgICAgICAgICAgICAgaXRlbS5sYWJlbCB8fCBpdGVtLm5hbWUgfHwgY2F0ZWdvcmllc1tpXSB8fCBgSXRlbSAke2kgKyAxfWAsXG4gICAgICAgICAgICAgICAgdmFsdWU6IHR5cGVvZiBpdGVtID09PSBcIm51bWJlclwiID8gaXRlbSA6IGl0ZW0/LnZhbHVlIHx8IDAsXG4gICAgICAgICAgICAgICAgY29sb3I6IGl0ZW0uY29sb3IgfHwgY29sb3JzW2kgJSBjb2xvcnMubGVuZ3RoXSxcbiAgICAgICAgICAgICAgfSkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgICB9XG5cbiAgICAgIC8vIOKVkOKVkOKVkCBFeHRyYWN0aW9uIGRlcyBjYXRlZ29yaWVzIGRlcHVpcyBjb25maWcg4pWQ4pWQ4pWQXG4gICAgICBpZiAoY2F0ZWdvcmllcy5sZW5ndGggPT09IDAgJiYgY2hhcnRDb25maWcuY2F0ZWdvcmllcykge1xuICAgICAgICBjYXRlZ29yaWVzID0gY2hhcnRDb25maWcuY2F0ZWdvcmllcztcbiAgICAgIH1cbiAgICAgIGlmIChjYXRlZ29yaWVzLmxlbmd0aCA9PT0gMCAmJiBjaGFydENvbmZpZy54QXhpcz8uZGF0YSkge1xuICAgICAgICBjYXRlZ29yaWVzID0gY2hhcnRDb25maWcueEF4aXMuZGF0YTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICAvLyA0LiBEw6ljaXNpb246IHJldG91cm5lciBjb25maWcgb3UgbnVsbCAoZmFsbGJhY2sgdmVycyBET00vQ2FudmFzKVxuICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgLy8gQ0FTIDE6IE9uIGEgZGVzIGRvbm7DqWVzIOKGkiByZXRvdXJuZXIgY29uZmlnIGF2ZWMgZG9ubsOpZXNcbiAgLy8gQ0FTIDI6IE9uIGEgbGF5ZXJfdXJsICsgY2hhbXBzIOKGkiByZXRvdXJuZXIgY29uZmlnIFNBTlMgZG9ubsOpZXMgKHNlcnZldXIgZmVyYSBsYSBxdWVyeSlcbiAgLy8gQ0FTIDM6IEF1Y3VuIGRlcyBkZXV4IOKGkiByZXRvdXJuZXIgbnVsbCAoZmFsbGJhY2sgaW1hZ2UpXG4gIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuXG4gIGNvbnN0IGhhc0RhdGEgPSBkYXRhLmxlbmd0aCA+IDAgfHwgc2VyaWVzLmxlbmd0aCA+IDA7XG4gIGNvbnN0IGNhblF1ZXJ5U2VydmVyID0gbGF5ZXJVcmwgJiYgY2F0ZWdvcnlGaWVsZCAmJiB2YWx1ZUZpZWxkO1xuXG4gIGlmICghaGFzRGF0YSAmJiAhY2FuUXVlcnlTZXJ2ZXIpIHtcbiAgICBjb25zb2xlLmxvZyhcbiAgICAgIGBbRXhCIENoYXJ0ICR7aW5kZXggKyAxfV0gQXVjdW5lIGRvbm7DqWUgRVQgcGFzIGRlIGxheWVyX3VybC9jaGFtcHMgcG91ciBxdWVyeSBzZXJ2ZXVyYCxcbiAgICApO1xuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgaWYgKCFoYXNEYXRhICYmIGNhblF1ZXJ5U2VydmVyKSB7XG4gICAgY29uc29sZS5sb2coXG4gICAgICBgW0V4QiBDaGFydCAke2luZGV4ICsgMX1dIOKckyBQYXMgZGUgZG9ubsOpZXMgbG9jYWxlcywgbWFpcyBsYXllcl91cmwgZGlzcG9uaWJsZSBwb3VyIHF1ZXJ5IHNlcnZldXJgLFxuICAgICk7XG4gICAgY29uc29sZS5sb2coYFtFeEIgQ2hhcnQgJHtpbmRleCArIDF9XSAgIOKGkiBsYXllclVybDogJHtsYXllclVybH1gKTtcbiAgICBjb25zb2xlLmxvZyhgW0V4QiBDaGFydCAke2luZGV4ICsgMX1dICAg4oaSIGNhdGVnb3J5RmllbGQ6ICR7Y2F0ZWdvcnlGaWVsZH1gKTtcbiAgICBjb25zb2xlLmxvZyhgW0V4QiBDaGFydCAke2luZGV4ICsgMX1dICAg4oaSIHZhbHVlRmllbGQ6ICR7dmFsdWVGaWVsZH1gKTtcbiAgfVxuXG4gIGNvbnNvbGUubG9nKFxuICAgIGBbRXhCIENoYXJ0ICR7aW5kZXggKyAxfV0g4pyTIEV4dHJhY3Rpb24gcsOpdXNzaWU6IHR5cGU9JHtjaGFydFR5cGV9LCBkYXRhPSR7ZGF0YS5sZW5ndGh9LCBzZXJpZXM9JHtzZXJpZXMubGVuZ3RofSwgY2FuUXVlcnlTZXJ2ZXI9JHtjYW5RdWVyeVNlcnZlcn1gLFxuICApO1xuXG4gIHJldHVybiB7XG4gICAgY2hhcnRUeXBlLFxuICAgIHRpdGxlLFxuICAgIGRlc2NyaXB0aW9uLFxuICAgIGRhdGEsXG4gICAgc2VyaWVzLFxuICAgIGNhdGVnb3JpZXMsXG4gICAgY29sb3JzLFxuICAgIHhBeGlzTGFiZWw6IFwiXCIsXG4gICAgeUF4aXNMYWJlbDogXCJcIixcbiAgICBsYXllclVybCwgLy8gUG91ciBwZXJtZXR0cmUgcXVlcnkgY8O0dMOpIHNlcnZldXJcbiAgICBjYXRlZ29yeUZpZWxkLCAvLyBDaGFtcCBYIHBvdXIgcXVlcnkgY8O0dMOpIHNlcnZldXJcbiAgICB2YWx1ZUZpZWxkLCAvLyBDaGFtcCBZIHBvdXIgcXVlcnkgY8O0dMOpIHNlcnZldXJcbiAgfTtcbn1cblxuLyoqXG4gKiBRdWVyeSBsZXMgcmVjb3JkcyBkJ3VuIERhdGFTb3VyY2UgRXhCXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIHF1ZXJ5RGF0YVNvdXJjZVJlY29yZHMoZGF0YVNvdXJjZUlkOiBzdHJpbmcpOiBQcm9taXNlPGFueVtdPiB7XG4gIHRyeSB7XG4gICAgLy8gVmlhIERhdGFTb3VyY2VNYW5hZ2VyXG4gICAgY29uc3QgZHNNYW5hZ2VyID1cbiAgICAgICh3aW5kb3cgYXMgYW55KS5qaW11Py5EYXRhU291cmNlTWFuYWdlcj8uZ2V0SW5zdGFuY2U/LigpIHx8XG4gICAgICAod2luZG93IGFzIGFueSkuRGF0YVNvdXJjZU1hbmFnZXI/LmdldEluc3RhbmNlPy4oKTtcblxuICAgIGlmIChkc01hbmFnZXI/LmdldERhdGFTb3VyY2UpIHtcbiAgICAgIGNvbnN0IGRzID0gZHNNYW5hZ2VyLmdldERhdGFTb3VyY2UoZGF0YVNvdXJjZUlkKTtcbiAgICAgIGlmIChkcykge1xuICAgICAgICAvLyBNw6l0aG9kZSAxOiBnZXRSZWNvcmRzIChkb25uw6llcyBkw6lqw6AgY2hhcmfDqWVzKVxuICAgICAgICBjb25zdCByZWNvcmRzID0gZHMuZ2V0UmVjb3Jkcz8uKCkgfHwgZHMucmVjb3JkcztcbiAgICAgICAgaWYgKHJlY29yZHMgJiYgcmVjb3Jkcy5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgcmV0dXJuIHJlY29yZHM7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBNw6l0aG9kZSAyOiBsb2FkUmVjb3JkcyAoZm9yY2VyIGNoYXJnZW1lbnQpXG4gICAgICAgIGlmIChkcy5sb2FkUmVjb3Jkcykge1xuICAgICAgICAgIGF3YWl0IGRzLmxvYWRSZWNvcmRzKCk7XG4gICAgICAgICAgcmV0dXJuIGRzLmdldFJlY29yZHM/LigpIHx8IFtdO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gTcOpdGhvZGUgMzogcXVlcnlcbiAgICAgICAgaWYgKGRzLnF1ZXJ5KSB7XG4gICAgICAgICAgY29uc3QgcmVzdWx0ID0gYXdhaXQgZHMucXVlcnkoe1xuICAgICAgICAgICAgd2hlcmU6IFwiMT0xXCIsXG4gICAgICAgICAgICByZXR1cm5HZW9tZXRyeTogZmFsc2UsXG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcmV0dXJuIHJlc3VsdD8ucmVjb3JkcyB8fCBbXTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfSBjYXRjaCAoZXJyKSB7XG4gICAgY29uc29sZS5sb2coYFtRdWVyeURTXSBFcnJldXI6YCwgZXJyKTtcbiAgfVxuICByZXR1cm4gW107XG59XG5cbi8qKlxuICogTWFwcGUgbGVzIHR5cGVzIGRlIGdyYXBoaXF1ZXMgRXhCIHZlcnMgbm9zIHR5cGVzIHN0YW5kYXJkc1xuICovXG5mdW5jdGlvbiBtYXBFeEJDaGFydFR5cGUodHlwZTogc3RyaW5nKTogQ2hhcnRDb25maWdbXCJjaGFydFR5cGVcIl0ge1xuICBpZiAoIXR5cGUpIHJldHVybiBcInVua25vd25cIjtcblxuICBjb25zdCB0ID0gdHlwZS50b0xvd2VyQ2FzZSgpO1xuICBjb25zdCBtYXBwaW5nOiBSZWNvcmQ8c3RyaW5nLCBDaGFydENvbmZpZ1tcImNoYXJ0VHlwZVwiXT4gPSB7XG4gICAgYmFyOiBcImJhclwiLFxuICAgIGNvbHVtbjogXCJiYXJcIixcbiAgICBiYXJTZXJpZXM6IFwiYmFyXCIsXG4gICAgbGluZTogXCJsaW5lXCIsXG4gICAgbGluZVNlcmllczogXCJsaW5lXCIsXG4gICAgcGllOiBcInBpZVwiLFxuICAgIHBpZVNlcmllczogXCJwaWVcIixcbiAgICBkb251dDogXCJkb251dFwiLFxuICAgIGRvdWdobnV0OiBcImRvbnV0XCIsXG4gICAgYXJlYTogXCJhcmVhXCIsXG4gICAgc2NhdHRlcjogXCJzY2F0dGVyXCIsXG4gICAgaGlzdG9ncmFtOiBcImJhclwiLFxuICAgIHNlcmlhbDogXCJiYXJcIixcbiAgfTtcblxuICByZXR1cm4gbWFwcGluZ1t0XSB8fCBtYXBwaW5nW3R5cGVdIHx8IFwidW5rbm93blwiO1xufVxuXG4vLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbi8vICBDQVBUVVJFIEdSQVBISVFVRVMgLSBBUFBST0NIRSBIWUJSSURFXG4vLyAgQ2FwdHVyZSBsJ2ltYWdlIEVUIGV4dHJhaXQgbGEgY29uZmlndXJhdGlvbiBwb3VyIHLDqWfDqW7DqXJhdGlvblxuLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG5cbi8qKlxuICogRXh0cmFpdCBsYSBjb25maWd1cmF0aW9uIGQndW4gZ3JhcGhpcXVlIGRlcHVpcyBsZSBET00vQ2FudmFzXG4gKiBTdXBwb3J0ZTogRUNoYXJ0cywgQ2hhcnQuanMsIEFyY0dJUyBDaGFydHMsIFNWRyBuYXRpZnNcbiAqL1xuZnVuY3Rpb24gZXh0cmFjdENoYXJ0Q29uZmlnKFxuICBlbDogSFRNTEVsZW1lbnQsXG4gIGluZGV4OiBudW1iZXIsXG4pOiBDaGFydENvbmZpZyB8IG51bGwge1xuICBjb25zb2xlLmxvZyhgW0NoYXJ0IENvbmZpZyAke2luZGV4ICsgMX1dIEV4dHJhY3Rpb24gZGUgbGEgY29uZmlndXJhdGlvbi4uLmApO1xuXG4gIGxldCBjaGFydFR5cGU6IENoYXJ0Q29uZmlnW1wiY2hhcnRUeXBlXCJdID0gXCJ1bmtub3duXCI7XG4gIGxldCBkYXRhOiBDaGFydERhdGFQb2ludFtdID0gW107XG4gIGxldCB0aXRsZSA9IFwiXCI7XG4gIGxldCBzZXJpZXM6IEFycmF5PHsgbmFtZTogc3RyaW5nOyBkYXRhOiBudW1iZXJbXSB9PiA9IFtdO1xuICBsZXQgY2F0ZWdvcmllczogc3RyaW5nW10gPSBbXTtcbiAgbGV0IGNvbG9yczogc3RyaW5nW10gPSBbXTtcblxuICAvLyBFeHRyYWlyZSBsZSB0aXRyZVxuICBjb25zdCB0aXRsZUVsID0gZWwucXVlcnlTZWxlY3RvcihcbiAgICAnLmNoYXJ0LXRpdGxlLCAud2lkZ2V0LWhlYWRlciwgaDMsIGg0LCBbY2xhc3MqPVwidGl0bGVcIl0nLFxuICApO1xuICB0aXRsZSA9IHRpdGxlRWw/LnRleHRDb250ZW50Py50cmltKCkgPz8gYEdyYXBoaXF1ZSAke2luZGV4ICsgMX1gO1xuXG4gIC8vIOKVkOKVkOKVkCBNw6l0aG9kZSAxOiBFQ2hhcnRzIChzdG9ja2UgbCdvcHRpb24gZGFucyBfX2JpbmRiaW5kYmluZGJpbmRiaW5kYmluZEJpbmRiaW5kQmluZEJpbmRiaW5kKSDilZDilZDilZBcbiAgdHJ5IHtcbiAgICBjb25zdCBjYW52YXMgPSBlbC5xdWVyeVNlbGVjdG9yKFwiY2FudmFzXCIpIGFzIEhUTUxDYW52YXNFbGVtZW50IHwgbnVsbDtcbiAgICBpZiAoY2FudmFzKSB7XG4gICAgICAvLyBFQ2hhcnRzIHN0b2NrZSBsJ2luc3RhbmNlIGRhbnMgX2JpbmRiaW5kYmluZEJpbmRiaW5kX19iaW5kQmluZEJpbmRCaW5kQmluZEJpbmRfX2JpbmRCaW5kQmluZEJpbmRCaW5kYmluZEJpbmRiaW5kQmluZGJpbmRcbiAgICAgIGNvbnN0IGVjaGFydHNJbnN0YW5jZSA9XG4gICAgICAgIChjYW52YXMgYXMgYW55KVxuICAgICAgICAgIC5fX2JpbmRiaW5kQmluZEJpbmRCaW5kQmluZGJpbmRfX2JpbmRCaW5kQmluZEJpbmRCaW5kYmluZEJpbmRiaW5kQmluZGJpbmRCaW5kYmluZEJpbmRiaW5kIHx8XG4gICAgICAgIChjYW52YXMgYXMgYW55KVxuICAgICAgICAgIC5fYmluZEJpbmRCaW5kYmluZF9fYmluZEJpbmRCaW5kQmluZEJpbmRCaW5kYmluZEJpbmRiaW5kQmluZGJpbmRCaW5kYmluZEJpbmRiaW5kQmluZGJpbmRCaW5kYmluZCB8fFxuICAgICAgICAoY2FudmFzIGFzIGFueSlcbiAgICAgICAgICAuX19iaW5kQmluZEJpbmRCaW5kQmluZEJpbmRiaW5kQmluZGJpbmRCaW5kYmluZEJpbmRiaW5kQmluZGJpbmRCaW5kYmluZEJpbmRiaW5kQmluZGJpbmRCaW5kIHx8XG4gICAgICAgIChjYW52YXMgYXMgYW55KVxuICAgICAgICAgIC5fX2JpbmRCaW5kQmluZEJpbmRCaW5kQmluZGJpbmRCaW5kYmluZEJpbmRiaW5kQmluZGJpbmRCaW5kYmluZEJpbmRiaW5kQmluZGJpbmRCY2hCaW5kQmluZGJpbmRCaW5kYmluZEJpbmRiaW5kQmluZGJpbmRiaW5kQmluZGJpbmRCaW5kYmluZEJpbmRfYmluZEJpbmRCaW5kO1xuXG4gICAgICAvLyBFc3NheWVyIHZpYSBlY2hhcnRzLmdldEluc3RhbmNlQnlEb21cbiAgICAgIGNvbnN0IGVjaGFydHMgPSAod2luZG93IGFzIGFueSkuZWNoYXJ0cztcbiAgICAgIGlmIChlY2hhcnRzPy5nZXRJbnN0YW5jZUJ5RG9tKSB7XG4gICAgICAgIGNvbnN0IGluc3RhbmNlID0gZWNoYXJ0cy5nZXRJbnN0YW5jZUJ5RG9tKGNhbnZhcyk7XG4gICAgICAgIGlmIChpbnN0YW5jZT8uZ2V0T3B0aW9uKSB7XG4gICAgICAgICAgY29uc3Qgb3B0aW9uID0gaW5zdGFuY2UuZ2V0T3B0aW9uKCk7XG4gICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICBgW0NoYXJ0IENvbmZpZyAke2luZGV4ICsgMX1dIEVDaGFydHMgb3B0aW9uIHRyb3V2w6llOmAsXG4gICAgICAgICAgICBPYmplY3Qua2V5cyhvcHRpb24pLFxuICAgICAgICAgICk7XG5cbiAgICAgICAgICAvLyBFeHRyYWlyZSBsZSB0eXBlXG4gICAgICAgICAgaWYgKG9wdGlvbi5zZXJpZXM/LlswXT8udHlwZSkge1xuICAgICAgICAgICAgY29uc3QgZWNoYXJ0c1R5cGUgPSBvcHRpb24uc2VyaWVzWzBdLnR5cGU7XG4gICAgICAgICAgICBjaGFydFR5cGUgPSBtYXBFY2hhcnRzVHlwZShlY2hhcnRzVHlwZSk7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLy8gRXh0cmFpcmUgbGVzIGRvbm7DqWVzXG4gICAgICAgICAgaWYgKG9wdGlvbi54QXhpcz8uWzBdPy5kYXRhKSB7XG4gICAgICAgICAgICBjYXRlZ29yaWVzID0gb3B0aW9uLnhBeGlzWzBdLmRhdGE7XG4gICAgICAgICAgfVxuICAgICAgICAgIGlmIChvcHRpb24uc2VyaWVzKSB7XG4gICAgICAgICAgICBzZXJpZXMgPSBvcHRpb24uc2VyaWVzLm1hcCgoczogYW55KSA9PiAoe1xuICAgICAgICAgICAgICBuYW1lOiBzLm5hbWUgfHwgXCJcIixcbiAgICAgICAgICAgICAgZGF0YTogcy5kYXRhIHx8IFtdLFxuICAgICAgICAgICAgfSkpO1xuXG4gICAgICAgICAgICAvLyBDb25zdHJ1aXJlIGRhdGEgcG91ciBncmFwaGlxdWVzIHNpbXBsZXNcbiAgICAgICAgICAgIGlmIChjYXRlZ29yaWVzLmxlbmd0aCA+IDAgJiYgc2VyaWVzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgICAgZGF0YSA9IGNhdGVnb3JpZXMubWFwKChjYXQsIGkpID0+ICh7XG4gICAgICAgICAgICAgICAgbGFiZWw6IFN0cmluZyhjYXQpLFxuICAgICAgICAgICAgICAgIHZhbHVlOiBOdW1iZXIoc2VyaWVzWzBdLmRhdGFbaV0pIHx8IDAsXG4gICAgICAgICAgICAgIH0pKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG5cbiAgICAgICAgICAvLyBQb3VyIGxlcyBwaWUgY2hhcnRzXG4gICAgICAgICAgaWYgKG9wdGlvbi5zZXJpZXM/LlswXT8uZGF0YSAmJiBjaGFydFR5cGUgPT09IFwicGllXCIpIHtcbiAgICAgICAgICAgIGRhdGEgPSBvcHRpb24uc2VyaWVzWzBdLmRhdGEubWFwKChkOiBhbnkpID0+ICh7XG4gICAgICAgICAgICAgIGxhYmVsOiBkLm5hbWUgfHwgXCJcIixcbiAgICAgICAgICAgICAgdmFsdWU6IE51bWJlcihkLnZhbHVlKSB8fCAwLFxuICAgICAgICAgICAgfSkpO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIC8vIENvdWxldXJzXG4gICAgICAgICAgaWYgKG9wdGlvbi5jb2xvcikge1xuICAgICAgICAgICAgY29sb3JzID0gb3B0aW9uLmNvbG9yO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgYFtDaGFydCBDb25maWcgJHtpbmRleCArIDF9XSBFQ2hhcnRzOiB0eXBlPSR7Y2hhcnRUeXBlfSwgZGF0YT0ke2RhdGEubGVuZ3RofSBwb2ludHNgLFxuICAgICAgICAgICk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH0gY2F0Y2ggKGVycikge1xuICAgIGNvbnNvbGUubG9nKGBbQ2hhcnQgQ29uZmlnICR7aW5kZXggKyAxfV0gRXJyZXVyIEVDaGFydHM6YCwgZXJyKTtcbiAgfVxuXG4gIC8vIOKVkOKVkOKVkCBNw6l0aG9kZSAyOiBDaGFydC5qcyDilZDilZDilZBcbiAgaWYgKGRhdGEubGVuZ3RoID09PSAwKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGNhbnZhcyA9IGVsLnF1ZXJ5U2VsZWN0b3IoXCJjYW52YXNcIikgYXMgSFRNTENhbnZhc0VsZW1lbnQgfCBudWxsO1xuICAgICAgaWYgKGNhbnZhcykge1xuICAgICAgICAvLyBDaGFydC5qcyBzdG9ja2UgbCdpbnN0YW5jZSBkYW5zIGNoYXJ0XG4gICAgICAgIGNvbnN0IGNoYXJ0SW5zdGFuY2UgPSAoY2FudmFzIGFzIGFueSkuJGNoYXJ0anMgfHwgKGNhbnZhcyBhcyBhbnkpLmNoYXJ0O1xuICAgICAgICBpZiAoY2hhcnRJbnN0YW5jZT8uY29uZmlnKSB7XG4gICAgICAgICAgY29uc3QgY29uZmlnID0gY2hhcnRJbnN0YW5jZS5jb25maWc7XG4gICAgICAgICAgY29uc29sZS5sb2coYFtDaGFydCBDb25maWcgJHtpbmRleCArIDF9XSBDaGFydC5qcyBjb25maWcgdHJvdXbDqWVgKTtcblxuICAgICAgICAgIGNoYXJ0VHlwZSA9IG1hcENoYXJ0SnNUeXBlKGNvbmZpZy50eXBlKTtcblxuICAgICAgICAgIGlmIChjb25maWcuZGF0YT8ubGFiZWxzKSB7XG4gICAgICAgICAgICBjYXRlZ29yaWVzID0gY29uZmlnLmRhdGEubGFiZWxzO1xuICAgICAgICAgIH1cbiAgICAgICAgICBpZiAoY29uZmlnLmRhdGE/LmRhdGFzZXRzKSB7XG4gICAgICAgICAgICBzZXJpZXMgPSBjb25maWcuZGF0YS5kYXRhc2V0cy5tYXAoKGRzOiBhbnkpID0+ICh7XG4gICAgICAgICAgICAgIG5hbWU6IGRzLmxhYmVsIHx8IFwiXCIsXG4gICAgICAgICAgICAgIGRhdGE6IGRzLmRhdGEgfHwgW10sXG4gICAgICAgICAgICB9KSk7XG5cbiAgICAgICAgICAgIC8vIENvbnN0cnVpcmUgZGF0YVxuICAgICAgICAgICAgaWYgKGNhdGVnb3JpZXMubGVuZ3RoID4gMCAmJiBzZXJpZXMubGVuZ3RoID4gMCkge1xuICAgICAgICAgICAgICBkYXRhID0gY2F0ZWdvcmllcy5tYXAoKGNhdCwgaSkgPT4gKHtcbiAgICAgICAgICAgICAgICBsYWJlbDogU3RyaW5nKGNhdCksXG4gICAgICAgICAgICAgICAgdmFsdWU6IE51bWJlcihzZXJpZXNbMF0uZGF0YVtpXSkgfHwgMCxcbiAgICAgICAgICAgICAgICBjb2xvcjogY29uZmlnLmRhdGEuZGF0YXNldHNbMF0/LmJhY2tncm91bmRDb2xvcj8uW2ldLFxuICAgICAgICAgICAgICB9KSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICBgW0NoYXJ0IENvbmZpZyAke2luZGV4ICsgMX1dIENoYXJ0LmpzOiB0eXBlPSR7Y2hhcnRUeXBlfSwgZGF0YT0ke2RhdGEubGVuZ3RofSBwb2ludHNgLFxuICAgICAgICAgICk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIGNvbnNvbGUubG9nKGBbQ2hhcnQgQ29uZmlnICR7aW5kZXggKyAxfV0gRXJyZXVyIENoYXJ0LmpzOmAsIGVycik7XG4gICAgfVxuICB9XG5cbiAgLy8g4pWQ4pWQ4pWQIE3DqXRob2RlIDM6IEV4dHJhY3Rpb24gZGVwdWlzIFNWRyAoQXJjR0lTIENoYXJ0cywgRDMsIGV0Yy4pIOKVkOKVkOKVkFxuICBpZiAoZGF0YS5sZW5ndGggPT09IDApIHtcbiAgICB0cnkge1xuICAgICAgY29uc3Qgc3ZnID0gZWwucXVlcnlTZWxlY3RvcihcInN2Z1wiKTtcbiAgICAgIGlmIChzdmcpIHtcbiAgICAgICAgY29uc29sZS5sb2coYFtDaGFydCBDb25maWcgJHtpbmRleCArIDF9XSBFeHRyYWN0aW9uIGRlcHVpcyBTVkcuLi5gKTtcblxuICAgICAgICAvLyBEw6l0ZWN0ZXIgbGUgdHlwZSBwYXIgbGEgc3RydWN0dXJlIFNWR1xuICAgICAgICBjb25zdCBiYXJzID0gc3ZnLnF1ZXJ5U2VsZWN0b3JBbGwoJ3JlY3RbY2xhc3MqPVwiYmFyXCJdLCByZWN0W2hlaWdodF0nKTtcbiAgICAgICAgY29uc3QgcGF0aHMgPSBzdmcucXVlcnlTZWxlY3RvckFsbCgncGF0aFtjbGFzcyo9XCJsaW5lXCJdLCBwYXRoW2QqPVwiTFwiXScpO1xuICAgICAgICBjb25zdCBzbGljZXMgPSBzdmcucXVlcnlTZWxlY3RvckFsbChcbiAgICAgICAgICAncGF0aFtjbGFzcyo9XCJzbGljZVwiXSwgcGF0aFtjbGFzcyo9XCJhcmNcIl0nLFxuICAgICAgICApO1xuICAgICAgICBjb25zdCBjaXJjbGVzID0gc3ZnLnF1ZXJ5U2VsZWN0b3JBbGwoXG4gICAgICAgICAgJ2NpcmNsZVtjbGFzcyo9XCJwb2ludFwiXSwgY2lyY2xlW3JdJyxcbiAgICAgICAgKTtcblxuICAgICAgICBpZiAoc2xpY2VzLmxlbmd0aCA+IDIpIHtcbiAgICAgICAgICBjaGFydFR5cGUgPSBcInBpZVwiO1xuICAgICAgICAgIC8vIEV4dHJhaXJlIGRvbm7DqWVzIGR1IHBpZSBkZXB1aXMgbGVzIHRleHRlc1xuICAgICAgICAgIGNvbnN0IGxhYmVscyA9IHN2Zy5xdWVyeVNlbGVjdG9yQWxsKCd0ZXh0W2NsYXNzKj1cImxhYmVsXCJdLCB0c3BhbicpO1xuICAgICAgICAgIGxhYmVscy5mb3JFYWNoKChsYWJlbCwgaSkgPT4ge1xuICAgICAgICAgICAgY29uc3QgdGV4dCA9IGxhYmVsLnRleHRDb250ZW50Py50cmltKCkgfHwgXCJcIjtcbiAgICAgICAgICAgIC8vIENoZXJjaGVyIHNpIGMnZXN0IHVuZSB2YWxldXIgb3UgdW4gbGFiZWxcbiAgICAgICAgICAgIGNvbnN0IG51bU1hdGNoID0gdGV4dC5tYXRjaCgvW1xcZC4sXSsvKTtcbiAgICAgICAgICAgIGlmIChudW1NYXRjaCAmJiBkYXRhLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgICAgZGF0YVtkYXRhLmxlbmd0aCAtIDFdLnZhbHVlID0gcGFyc2VGbG9hdChcbiAgICAgICAgICAgICAgICBudW1NYXRjaFswXS5yZXBsYWNlKFwiLFwiLCBcIi5cIiksXG4gICAgICAgICAgICAgICk7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKHRleHQgJiYgIXRleHQubWF0Y2goL15bXFxkLixdKyQvKSkge1xuICAgICAgICAgICAgICBkYXRhLnB1c2goeyBsYWJlbDogdGV4dCwgdmFsdWU6IDAgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgIH0gZWxzZSBpZiAoYmFycy5sZW5ndGggPiAyKSB7XG4gICAgICAgICAgY2hhcnRUeXBlID0gXCJiYXJcIjtcbiAgICAgICAgICAvLyBFeHRyYWlyZSBkb25uw6llcyBkZXMgYmFycmVzXG4gICAgICAgICAgYmFycy5mb3JFYWNoKChiYXIsIGkpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGhlaWdodCA9IHBhcnNlRmxvYXQoYmFyLmdldEF0dHJpYnV0ZShcImhlaWdodFwiKSB8fCBcIjBcIik7XG4gICAgICAgICAgICBpZiAoaGVpZ2h0ID4gMCkge1xuICAgICAgICAgICAgICBkYXRhLnB1c2goeyBsYWJlbDogYEl0ZW0gJHtpICsgMX1gLCB2YWx1ZTogaGVpZ2h0IH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICB9IGVsc2UgaWYgKHBhdGhzLmxlbmd0aCA+IDAgJiYgY2lyY2xlcy5sZW5ndGggPiAyKSB7XG4gICAgICAgICAgY2hhcnRUeXBlID0gXCJzY2F0dGVyXCI7XG4gICAgICAgIH0gZWxzZSBpZiAocGF0aHMubGVuZ3RoID4gMCkge1xuICAgICAgICAgIGNoYXJ0VHlwZSA9IFwibGluZVwiO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gRXh0cmFpcmUgbGVzIGxhYmVscyBkJ2F4ZSBYXG4gICAgICAgIGNvbnN0IHhMYWJlbHMgPSBzdmcucXVlcnlTZWxlY3RvckFsbChcbiAgICAgICAgICAnLngtYXhpcyB0ZXh0LCBbY2xhc3MqPVwiYXhpc1wiXSB0ZXh0LCAudGljayB0ZXh0JyxcbiAgICAgICAgKTtcbiAgICAgICAgaWYgKHhMYWJlbHMubGVuZ3RoID4gMCkge1xuICAgICAgICAgIGNhdGVnb3JpZXMgPSBBcnJheS5mcm9tKHhMYWJlbHMpLm1hcChcbiAgICAgICAgICAgIChlbCkgPT4gZWwudGV4dENvbnRlbnQ/LnRyaW0oKSB8fCBcIlwiLFxuICAgICAgICAgICk7XG4gICAgICAgICAgLy8gTWV0dHJlIMOgIGpvdXIgbGVzIGxhYmVscyBkYW5zIGRhdGFcbiAgICAgICAgICBpZiAoY2F0ZWdvcmllcy5sZW5ndGggPT09IGRhdGEubGVuZ3RoKSB7XG4gICAgICAgICAgICBkYXRhID0gZGF0YS5tYXAoKGQsIGkpID0+ICh7IC4uLmQsIGxhYmVsOiBjYXRlZ29yaWVzW2ldIH0pKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICBgW0NoYXJ0IENvbmZpZyAke2luZGV4ICsgMX1dIFNWRzogdHlwZT0ke2NoYXJ0VHlwZX0sIGRhdGE9JHtkYXRhLmxlbmd0aH0gcG9pbnRzYCxcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIGNvbnNvbGUubG9nKGBbQ2hhcnQgQ29uZmlnICR7aW5kZXggKyAxfV0gRXJyZXVyIFNWRzpgLCBlcnIpO1xuICAgIH1cbiAgfVxuXG4gIC8vIOKVkOKVkOKVkCBNw6l0aG9kZSA0OiBFeHRyYWN0aW9uIGRlcHVpcyBsZSB0ZXh0ZSB2aXNpYmxlIChmYWxsYmFjaykg4pWQ4pWQ4pWQXG4gIGlmIChkYXRhLmxlbmd0aCA9PT0gMCkge1xuICAgIHRyeSB7XG4gICAgICAvLyBDaGVyY2hlciBkZXMgbMOpZ2VuZGVzIG91IHZhbGV1cnMgZGFucyBsZSBET01cbiAgICAgIGNvbnN0IGxlZ2VuZEl0ZW1zID0gZWwucXVlcnlTZWxlY3RvckFsbChcbiAgICAgICAgJy5sZWdlbmQtaXRlbSwgW2NsYXNzKj1cImxlZ2VuZFwiXSBzcGFuLCBbY2xhc3MqPVwibGFiZWxcIl0nLFxuICAgICAgKTtcbiAgICAgIGxlZ2VuZEl0ZW1zLmZvckVhY2goKGl0ZW0pID0+IHtcbiAgICAgICAgY29uc3QgdGV4dCA9IGl0ZW0udGV4dENvbnRlbnQ/LnRyaW0oKSB8fCBcIlwiO1xuICAgICAgICBjb25zdCBudW1NYXRjaCA9IHRleHQubWF0Y2goLyhbXFxkLixdKykvKTtcbiAgICAgICAgaWYgKG51bU1hdGNoKSB7XG4gICAgICAgICAgY29uc3QgbGFiZWxQYXJ0ID0gdGV4dC5yZXBsYWNlKG51bU1hdGNoWzBdLCBcIlwiKS50cmltKCk7XG4gICAgICAgICAgZGF0YS5wdXNoKHtcbiAgICAgICAgICAgIGxhYmVsOiBsYWJlbFBhcnQgfHwgYFZhbGV1cmAsXG4gICAgICAgICAgICB2YWx1ZTogcGFyc2VGbG9hdChudW1NYXRjaFswXS5yZXBsYWNlKFwiLFwiLCBcIi5cIikpLFxuICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgaWYgKGRhdGEubGVuZ3RoID4gMCkge1xuICAgICAgICBjaGFydFR5cGUgPSBcImJhclwiOyAvLyBQYXIgZMOpZmF1dFxuICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICBgW0NoYXJ0IENvbmZpZyAke2luZGV4ICsgMX1dIERPTSBmYWxsYmFjazogJHtkYXRhLmxlbmd0aH0gcG9pbnRzYCxcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIGNvbnNvbGUubG9nKGBbQ2hhcnQgQ29uZmlnICR7aW5kZXggKyAxfV0gRXJyZXVyIERPTSBmYWxsYmFjazpgLCBlcnIpO1xuICAgIH1cbiAgfVxuXG4gIC8vIFJldG91cm5lciBudWxsIHNpIHBhcyBkZSBkb25uw6llc1xuICBpZiAoZGF0YS5sZW5ndGggPT09IDAgJiYgc2VyaWVzLmxlbmd0aCA9PT0gMCkge1xuICAgIGNvbnNvbGUubG9nKGBbQ2hhcnQgQ29uZmlnICR7aW5kZXggKyAxfV0gQXVjdW5lIGRvbm7DqWUgZXh0cmFjdGlibGVgKTtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgY2hhcnRUeXBlLFxuICAgIHRpdGxlLFxuICAgIGRhdGEsXG4gICAgc2VyaWVzLFxuICAgIGNhdGVnb3JpZXMsXG4gICAgY29sb3JzLFxuICAgIHhBeGlzTGFiZWw6IFwiXCIsXG4gICAgeUF4aXNMYWJlbDogXCJcIixcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXBwZSBsZXMgdHlwZXMgRUNoYXJ0cyB2ZXJzIG5vcyB0eXBlcyBzdGFuZGFyZHNcbiAqL1xuZnVuY3Rpb24gbWFwRWNoYXJ0c1R5cGUodHlwZTogc3RyaW5nKTogQ2hhcnRDb25maWdbXCJjaGFydFR5cGVcIl0ge1xuICBjb25zdCBtYXBwaW5nOiBSZWNvcmQ8c3RyaW5nLCBDaGFydENvbmZpZ1tcImNoYXJ0VHlwZVwiXT4gPSB7XG4gICAgYmFyOiBcImJhclwiLFxuICAgIGxpbmU6IFwibGluZVwiLFxuICAgIHBpZTogXCJwaWVcIixcbiAgICBzY2F0dGVyOiBcInNjYXR0ZXJcIixcbiAgICBhcmVhOiBcImFyZWFcIixcbiAgICByYWRhcjogXCJ1bmtub3duXCIsXG4gICAgZ2F1Z2U6IFwidW5rbm93blwiLFxuICAgIGZ1bm5lbDogXCJ1bmtub3duXCIsXG4gIH07XG4gIHJldHVybiBtYXBwaW5nW3R5cGVdIHx8IFwidW5rbm93blwiO1xufVxuXG4vKipcbiAqIE1hcHBlIGxlcyB0eXBlcyBDaGFydC5qcyB2ZXJzIG5vcyB0eXBlcyBzdGFuZGFyZHNcbiAqL1xuZnVuY3Rpb24gbWFwQ2hhcnRKc1R5cGUodHlwZTogc3RyaW5nKTogQ2hhcnRDb25maWdbXCJjaGFydFR5cGVcIl0ge1xuICBjb25zdCBtYXBwaW5nOiBSZWNvcmQ8c3RyaW5nLCBDaGFydENvbmZpZ1tcImNoYXJ0VHlwZVwiXT4gPSB7XG4gICAgYmFyOiBcImJhclwiLFxuICAgIGhvcml6b250YWxCYXI6IFwiYmFyXCIsXG4gICAgbGluZTogXCJsaW5lXCIsXG4gICAgcGllOiBcInBpZVwiLFxuICAgIGRvdWdobnV0OiBcImRvbnV0XCIsXG4gICAgc2NhdHRlcjogXCJzY2F0dGVyXCIsXG4gICAgYnViYmxlOiBcInNjYXR0ZXJcIixcbiAgICBwb2xhckFyZWE6IFwicGllXCIsXG4gICAgcmFkYXI6IFwidW5rbm93blwiLFxuICB9O1xuICByZXR1cm4gbWFwcGluZ1t0eXBlXSB8fCBcInVua25vd25cIjtcbn1cblxuYXN5bmMgZnVuY3Rpb24gY2FwdHVyZUNoYXJ0V2lkZ2V0KFxuICBlbDogSFRNTEVsZW1lbnQsXG4gIG9wdGlvbnM6IENhcHR1cmVPcHRpb25zLFxuICBpbmRleDogbnVtYmVyLFxuKTogUHJvbWlzZTxDYXB0dXJlZENoYXJ0PiB7XG4gIGxldCBkYXRhVXJsID0gXCJcIjtcbiAgbGV0IG1ldGhvZCA9IFwibm9uZVwiO1xuXG4gIGNvbnNvbGUubG9nKGBbQ2FwdHVyZSBDaGFydCAke2luZGV4ICsgMX1dIETDqWJ1dCBkZSBsYSBjYXB0dXJlLi4uYCk7XG4gIGNvbnNvbGUubG9nKFxuICAgIGBbQ2FwdHVyZSBDaGFydCAke2luZGV4ICsgMX1dIEVsZW1lbnQ6ICR7ZWwudGFnTmFtZX0sIGNsYXNzZXM6ICR7ZWwuY2xhc3NOYW1lfWAsXG4gICk7XG5cbiAgLy8gUmVtb250ZXIgYXUgd2lkZ2V0IHBhcmVudCBzaSBuw6ljZXNzYWlyZVxuICBsZXQgY2FwdHVyZUVsID0gZWw7XG4gIGxldCBwYXJlbnQgPSBlbC5wYXJlbnRFbGVtZW50O1xuICB3aGlsZSAocGFyZW50ICYmICFwYXJlbnQuaGFzQXR0cmlidXRlKFwiZGF0YS13aWRnZXRpZFwiKSkge1xuICAgIHBhcmVudCA9IHBhcmVudC5wYXJlbnRFbGVtZW50O1xuICB9XG4gIGlmIChwYXJlbnQgJiYgcGFyZW50Lmhhc0F0dHJpYnV0ZShcImRhdGEtd2lkZ2V0aWRcIikpIHtcbiAgICBjYXB0dXJlRWwgPSBwYXJlbnQ7XG4gICAgY29uc29sZS5sb2coXG4gICAgICBgW0NhcHR1cmUgQ2hhcnQgJHtpbmRleCArIDF9XSBSZW1vbnTDqWUgYXUgcGFyZW50OiAke2NhcHR1cmVFbC50YWdOYW1lfWAsXG4gICAgKTtcbiAgfVxuXG4gIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICAvLyAgUFJJT1JJVMOJIDE6IEV4dHJhY3Rpb24gZG9ubsOpZXMgZGVwdWlzIEV4QiAoU0FOUyBzY3JlZW5zaG90KVxuICAvLyAgUGVybWV0IHLDqWfDqW7DqXJhdGlvbiBtYXRwbG90bGliIGPDtHTDqSBBcmNHSVMgUHJvXG4gIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICBsZXQgY29uZmlnOiBDaGFydENvbmZpZyB8IG51bGwgPSBudWxsO1xuXG4gIC8vIEVzc2F5ZXIgZCdhYm9yZCBsJ2V4dHJhY3Rpb24gZGlyZWN0ZSBkZXB1aXMgRXhCIHN0YXRlXG4gIGNvbmZpZyA9IGF3YWl0IGV4dHJhY3RDaGFydERhdGFGcm9tRXhCKGNhcHR1cmVFbCwgaW5kZXgpO1xuXG4gIC8vIFbDqXJpZmllciBzaSBvbiBhIGFzc2V6IGQnaW5mb3MgcG91ciBxdWVyeSBzZXJ2ZXVyXG4gIGNvbnN0IGNhblF1ZXJ5U2VydmVyID1cbiAgICBjb25maWcgJiYgY29uZmlnLmxheWVyVXJsICYmIGNvbmZpZy5jYXRlZ29yeUZpZWxkICYmIGNvbmZpZy52YWx1ZUZpZWxkO1xuXG4gIC8vIFNpIEV4QiBuJ2EgcGFzIG1hcmNow6kgRVQgcGFzIGRlIGxheWVyX3VybCwgZmFsbGJhY2sgdmVycyBleHRyYWN0aW9uIERPTS9DYW52YXNcbiAgaWYgKCghY29uZmlnIHx8IGNvbmZpZy5kYXRhLmxlbmd0aCA9PT0gMCkgJiYgIWNhblF1ZXJ5U2VydmVyKSB7XG4gICAgY29uZmlnID0gZXh0cmFjdENoYXJ0Q29uZmlnKGNhcHR1cmVFbCwgaW5kZXgpO1xuICB9XG5cbiAgLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gIC8vICBTaSBjb25maWcgZXh0cmFpdGUgYXZlYyBzdWNjw6hzIE9VIHNpIGxheWVyX3VybCBkaXNwb25pYmxlLCBzY3JlZW5zaG90IGVzdCBPUFRJT05ORUxcbiAgLy8gIE1vZGUgXCJjb25maWdcIiA9IEFyY0dJUyBQcm8gcsOpZ8OpbsOocmUgbGUgZ3JhcGhpcXVlIChhdmVjIGRvbm7DqWVzIE9VIHZpYSBxdWVyeSlcbiAgLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gIC8vIFNpIGxlIHNlcnZldXIgcGV1dCDDqnRyZSBpbnRlcnJvZ8OpIGRpcmVjdGVtZW50LCBsYSBjYXB0dXJlIERPTSBlc3QgaW51dGlsZVxuICBjb25zdCBza2lwU2NyZWVuc2hvdCA9XG4gICAgb3B0aW9ucy5za2lwQ2hhcnRTY3JlZW5zaG90cyA9PT0gdHJ1ZSB8fCBCb29sZWFuKGNhblF1ZXJ5U2VydmVyKTtcbiAgY29uc3QgaGFzVmFsaWRDb25maWcgPSBjb25maWcgJiYgKGNvbmZpZy5kYXRhLmxlbmd0aCA+IDAgfHwgY2FuUXVlcnlTZXJ2ZXIpO1xuXG4gIGlmIChjYW5RdWVyeVNlcnZlciAmJiBjb25maWcgJiYgY29uZmlnLmRhdGEubGVuZ3RoID09PSAwKSB7XG4gICAgY29uc29sZS5sb2coXG4gICAgICBgW0NhcHR1cmUgQ2hhcnQgJHtpbmRleCArIDF9XSDinJMgTW9kZSBxdWVyeS1zZXJ2ZXVyIChsYXllcl91cmw6ICR7Y29uZmlnLmxheWVyVXJsfSlgLFxuICAgICk7XG4gIH1cblxuICBpZiAoc2tpcFNjcmVlbnNob3QgJiYgaGFzVmFsaWRDb25maWcpIHtcbiAgICBjb25zb2xlLmxvZyhcbiAgICAgIGBbQ2FwdHVyZSBDaGFydCAke2luZGV4ICsgMX1dIOKckyBNb2RlIGNvbmZpZy1vbmx5IChzY3JlZW5zaG90IHNraXApYCxcbiAgICApO1xuICB9IGVsc2Uge1xuICAgIC8vIE3DqXRob2RlIDEgOiBjYW52YXMudG9EYXRhVVJMIChDaGFydC5qcywgRUNoYXJ0cylcbiAgICB0cnkge1xuICAgICAgY29uc3QgY2FudmFzID0gY2FwdHVyZUVsLnF1ZXJ5U2VsZWN0b3IoXG4gICAgICAgIFwiY2FudmFzXCIsXG4gICAgICApIGFzIEhUTUxDYW52YXNFbGVtZW50IHwgbnVsbDtcbiAgICAgIGlmIChjYW52YXMgIT0gbnVsbCkge1xuICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICBgW0NhcHR1cmUgQ2hhcnQgJHtpbmRleCArIDF9XSBDYW52YXMgdHJvdXbDqTogJHtjYW52YXMud2lkdGh9eCR7Y2FudmFzLmhlaWdodH1gLFxuICAgICAgICApO1xuICAgICAgICBkYXRhVXJsID0gY2FudmFzLnRvRGF0YVVSTChcImltYWdlL3BuZ1wiKTtcbiAgICAgICAgbWV0aG9kID0gXCJjYW52YXNcIjtcbiAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgYFtDYXB0dXJlIENoYXJ0ICR7aW5kZXggKyAxfV0g4pyTIGNhbnZhcy50b0RhdGFVUkw6ICR7ZGF0YVVybC5sZW5ndGh9IGNhcmFjdMOocmVzYCxcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIGNvbnNvbGUubG9nKGBbQ2FwdHVyZSBDaGFydCAke2luZGV4ICsgMX1dIEVycmV1ciBjYW52YXM6YCwgZXJyKTtcbiAgICB9XG5cbiAgICAvLyBNw6l0aG9kZSAyIDogQ29udmVydGlyIFNWRyDihpIgQ2FudmFzIChpZ25vcmVyIGxlcyBwZXRpdHMgU1ZHIC0gaWPDtG5lcylcbiAgICBpZiAoZGF0YVVybCA9PT0gXCJcIiB8fCBkYXRhVXJsLmxlbmd0aCA8IDUwMDApIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHN2ZyA9IGNhcHR1cmVFbC5xdWVyeVNlbGVjdG9yKFwic3ZnXCIpO1xuICAgICAgICBpZiAoc3ZnICE9IG51bGwpIHtcbiAgICAgICAgICBjb25zdCBzdmdSZWN0ID0gc3ZnLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgYFtDYXB0dXJlIENoYXJ0ICR7aW5kZXggKyAxfV0gU1ZHIHRyb3V2w6k6ICR7c3ZnUmVjdC53aWR0aH14JHtzdmdSZWN0LmhlaWdodH1gLFxuICAgICAgICAgICk7XG5cbiAgICAgICAgICAvLyBJZ25vcmVyIGxlcyBwZXRpdHMgU1ZHICg8IDEwMHB4KSAtIGNlIHNvbnQgZGVzIGljw7RuZXMsIHBhcyBkZXMgZ3JhcGhpcXVlc1xuICAgICAgICAgIGlmIChzdmdSZWN0LndpZHRoID49IDEwMCAmJiBzdmdSZWN0LmhlaWdodCA+PSAxMDApIHtcbiAgICAgICAgICAgIGRhdGFVcmwgPSBhd2FpdCBzdmdUb0RhdGFVcmwoc3ZnLCBvcHRpb25zKTtcbiAgICAgICAgICAgIG1ldGhvZCA9IFwic3ZnXCI7XG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgICAgYFtDYXB0dXJlIENoYXJ0ICR7aW5kZXggKyAxfV0g4pyTIFNWRyBjb252ZXJ0aTogJHtkYXRhVXJsLmxlbmd0aH0gY2FyYWN0w6hyZXNgLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgIGBbQ2FwdHVyZSBDaGFydCAke2luZGV4ICsgMX1dIOKaoO+4jyBTVkcgdHJvcCBwZXRpdCAoaWPDtG5lKSwgaWdub3LDqWAsXG4gICAgICAgICAgICApO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgIGNvbnNvbGUubG9nKGBbQ2FwdHVyZSBDaGFydCAke2luZGV4ICsgMX1dIEVycmV1ciBTVkc6YCwgZXJyKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBNw6l0aG9kZSAzIDogaHRtbDJjYW52YXMgc3VyIGxlIHdpZGdldCBwYXJlbnQgY29tcGxldFxuICAgIGlmICgoZGF0YVVybCA9PT0gXCJcIiB8fCBkYXRhVXJsLmxlbmd0aCA8IDUwMDApICYmICFoYXNWYWxpZENvbmZpZykge1xuICAgICAgLy8gTmUgZmFpcmUgaHRtbDJjYW52YXMgcXVlIHNpIG9uIG4nYSBwYXMgZGUgY29uZmlnIHZhbGlkZVxuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgYFtDYXB0dXJlIENoYXJ0ICR7aW5kZXggKyAxfV0gaHRtbDJjYW52YXMgc3VyICR7Y2FwdHVyZUVsLnRhZ05hbWV9Li4uYCxcbiAgICAgICAgKTtcbiAgICAgICAgY29uc3QgcmVjdCA9IGNhcHR1cmVFbC5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcbiAgICAgICAgY29uc3QgY2FwdHVyZVdpZHRoID0gTWF0aC5tYXgocmVjdC53aWR0aCwgMzAwKTtcbiAgICAgICAgY29uc3QgY2FwdHVyZUhlaWdodCA9IE1hdGgubWF4KHJlY3QuaGVpZ2h0LCAyMDApO1xuXG4gICAgICAgIGNvbnN0IGh0bWwyY2FudmFzID0gYXdhaXQgbG9hZEh0bWwyQ2FudmFzKCk7XG4gICAgICAgIGNvbnN0IGNhbnZhcyA9IGF3YWl0IGh0bWwyY2FudmFzKGNhcHR1cmVFbCwge1xuICAgICAgICAgIHNjYWxlOiBvcHRpb25zLnNjYWxlLFxuICAgICAgICAgIHdpZHRoOiBjYXB0dXJlV2lkdGgsXG4gICAgICAgICAgaGVpZ2h0OiBjYXB0dXJlSGVpZ2h0LFxuICAgICAgICAgIHVzZUNPUlM6IHRydWUsXG4gICAgICAgICAgYWxsb3dUYWludDogdHJ1ZSxcbiAgICAgICAgICBsb2dnaW5nOiBmYWxzZSxcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6IFwiI2ZmZmZmZlwiLFxuICAgICAgICB9KTtcbiAgICAgICAgZGF0YVVybCA9IGNhbnZhcy50b0RhdGFVUkwoXCJpbWFnZS9wbmdcIik7XG4gICAgICAgIG1ldGhvZCA9IFwiaHRtbDJjYW52YXNcIjtcbiAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgYFtDYXB0dXJlIENoYXJ0ICR7aW5kZXggKyAxfV0g4pyTIGh0bWwyY2FudmFzOiAke2RhdGFVcmwubGVuZ3RofSBjYXJhY3TDqHJlc2AsXG4gICAgICAgICk7XG4gICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgY29uc29sZS5sb2coYFtDYXB0dXJlIENoYXJ0ICR7aW5kZXggKyAxfV0gRXJyZXVyIGh0bWwyY2FudmFzOmAsIGVycik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgLy8gRXh0cmFpcmUgbGUgdGl0cmVcbiAgY29uc3QgdGl0bGVFbCA9IGNhcHR1cmVFbC5xdWVyeVNlbGVjdG9yKFxuICAgICcuY2hhcnQtdGl0bGUsIC53aWRnZXQtaGVhZGVyLCBoMywgaDQsIFtjbGFzcyo9XCJ0aXRsZVwiXScsXG4gICk7XG4gIGNvbnN0IHRpdGxlID1cbiAgICBjb25maWc/LnRpdGxlIHx8IHRpdGxlRWw/LnRleHRDb250ZW50Py50cmltKCkgfHwgYEdyYXBoaXF1ZSAke2luZGV4ICsgMX1gO1xuXG4gIC8vIETDqXRlcm1pbmVyIGxlIG1vZGVcbiAgbGV0IG1vZGU6IENhcHR1cmVkQ2hhcnRbXCJtb2RlXCJdID0gXCJpbWFnZVwiO1xuICBpZiAoaGFzVmFsaWRDb25maWcpIHtcbiAgICBtb2RlID0gZGF0YVVybCA/IFwiYm90aFwiIDogXCJjb25maWdcIjtcbiAgfVxuXG4gIGNvbnNvbGUubG9nKGBbQ2FwdHVyZSBDaGFydCAke2luZGV4ICsgMX1dIOKVkOKVkOKVkCBSw4lTVUxUQVQg4pWQ4pWQ4pWQYCk7XG4gIGNvbnNvbGUubG9nKGBbQ2FwdHVyZSBDaGFydCAke2luZGV4ICsgMX1dICAgVGl0cmU6IFwiJHt0aXRsZX1cImApO1xuICBjb25zb2xlLmxvZyhgW0NhcHR1cmUgQ2hhcnQgJHtpbmRleCArIDF9XSAgIE1vZGU6ICR7bW9kZX1gKTtcbiAgY29uc29sZS5sb2coXG4gICAgYFtDYXB0dXJlIENoYXJ0ICR7aW5kZXggKyAxfV0gICBDb25maWc6ICR7aGFzVmFsaWRDb25maWcgPyBgdHlwZT0ke2NvbmZpZz8uY2hhcnRUeXBlfSwgJHtjb25maWc/LmRhdGEubGVuZ3RofSBwb2ludHNgIDogXCJub25cIn1gLFxuICApO1xuICBpZiAoY29uZmlnPy5sYXllclVybCkge1xuICAgIGNvbnNvbGUubG9nKGBbQ2FwdHVyZSBDaGFydCAke2luZGV4ICsgMX1dICAgTGF5ZXJVcmw6ICR7Y29uZmlnLmxheWVyVXJsfWApO1xuICAgIGNvbnNvbGUubG9nKFxuICAgICAgYFtDYXB0dXJlIENoYXJ0ICR7aW5kZXggKyAxfV0gICBDYXRlZ29yeUZpZWxkOiAke2NvbmZpZy5jYXRlZ29yeUZpZWxkfWAsXG4gICAgKTtcbiAgICBjb25zb2xlLmxvZyhcbiAgICAgIGBbQ2FwdHVyZSBDaGFydCAke2luZGV4ICsgMX1dICAgVmFsdWVGaWVsZDogJHtjb25maWcudmFsdWVGaWVsZH1gLFxuICAgICk7XG4gIH1cbiAgY29uc29sZS5sb2coXG4gICAgYFtDYXB0dXJlIENoYXJ0ICR7aW5kZXggKyAxfV0gICBJbWFnZTogJHtkYXRhVXJsID8gYCR7ZGF0YVVybC5sZW5ndGh9IGNoYXJzICgke21ldGhvZH0pYCA6IFwibm9uXCJ9YCxcbiAgKTtcblxuICByZXR1cm4ge1xuICAgIGltYWdlOiBkYXRhVXJsIHx8IHVuZGVmaW5lZCxcbiAgICB0aXRsZSxcbiAgICBjb25maWc6IGNvbmZpZyB8fCB1bmRlZmluZWQsXG4gICAgbW9kZSxcbiAgfTtcbn1cblxuLyoqXG4gKiBDb252ZXJ0aXQgdW4gU1ZHIGVuIGRhdGFVUkwgUE5HXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIHN2Z1RvRGF0YVVybChcbiAgc3ZnOiBTVkdTVkdFbGVtZW50LFxuICBvcHRpb25zOiBDYXB0dXJlT3B0aW9ucyxcbik6IFByb21pc2U8c3RyaW5nPiB7XG4gIHJldHVybiBhd2FpdCBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgY29uc3Qgc3ZnRGF0YSA9IG5ldyBYTUxTZXJpYWxpemVyKCkuc2VyaWFsaXplVG9TdHJpbmcoc3ZnKTtcbiAgICBjb25zdCBzdmdCbG9iID0gbmV3IEJsb2IoW3N2Z0RhdGFdLCB7XG4gICAgICB0eXBlOiBcImltYWdlL3N2Zyt4bWw7Y2hhcnNldD11dGYtOFwiLFxuICAgIH0pO1xuICAgIGNvbnN0IHVybCA9IFVSTC5jcmVhdGVPYmplY3RVUkwoc3ZnQmxvYik7XG5cbiAgICBjb25zdCBpbWcgPSBuZXcgSW1hZ2UoKTtcbiAgICBpbWcub25sb2FkID0gKCkgPT4ge1xuICAgICAgY29uc3QgY2FudmFzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImNhbnZhc1wiKTtcbiAgICAgIGNvbnN0IHcgPSBNYXRoLm1pbihpbWcud2lkdGggKiBvcHRpb25zLnNjYWxlLCBvcHRpb25zLm1heFdpZHRoKTtcbiAgICAgIGNvbnN0IGggPSBpbWcuaGVpZ2h0ICogKHcgLyBpbWcud2lkdGgpO1xuICAgICAgY2FudmFzLndpZHRoID0gdztcbiAgICAgIGNhbnZhcy5oZWlnaHQgPSBoO1xuXG4gICAgICBjb25zdCBjdHggPSBjYW52YXMuZ2V0Q29udGV4dChcIjJkXCIpO1xuICAgICAgaWYgKGN0eCAhPSBudWxsKSB7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSBcIiNmZmZmZmZcIjtcbiAgICAgICAgY3R4LmZpbGxSZWN0KDAsIDAsIHcsIGgpO1xuICAgICAgICBjdHguZHJhd0ltYWdlKGltZywgMCwgMCwgdywgaCk7XG4gICAgICB9XG5cbiAgICAgIFVSTC5yZXZva2VPYmplY3RVUkwodXJsKTtcbiAgICAgIHJlc29sdmUoY2FudmFzLnRvRGF0YVVSTChcImltYWdlL3BuZ1wiKSk7XG4gICAgfTtcbiAgICBpbWcub25lcnJvciA9ICgpID0+IHtcbiAgICAgIFVSTC5yZXZva2VPYmplY3RVUkwodXJsKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoXCJTVkcgY29udmVyc2lvbiDDqWNob3XDqWVcIikpO1xuICAgIH07XG4gICAgaW1nLnNyYyA9IHVybDtcbiAgfSk7XG59XG5cbi8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuLy8gIENBUFRVUkUgVEFCTEVBVVggLSBTdXBwb3J0IEV4QiAoQUctR3JpZCArIEhUTUwgbmF0aWYpXG4vLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcblxuZnVuY3Rpb24gZXh0cmFjdFRhYmxlRGF0YShcbiAgZWw6IEhUTUxFbGVtZW50LFxuICBpbmRleDogbnVtYmVyLFxuKTogQ2FwdHVyZWRUYWJsZSB8IG51bGwge1xuICBjb25zb2xlLmxvZyhgW0NhcHR1cmUgVGFibGUgJHtpbmRleCArIDF9XSBFeHRyYWN0aW9uIGRlcyBkb25uw6llcy4uLmApO1xuICBjb25zb2xlLmxvZyhcbiAgICBgW0NhcHR1cmUgVGFibGUgJHtpbmRleCArIDF9XSBFbGVtZW50OiAke2VsLnRhZ05hbWV9LCBjbGFzc2VzOiAke2VsLmNsYXNzTmFtZX1gLFxuICApO1xuXG4gIGxldCBoZWFkZXJzOiBzdHJpbmdbXSA9IFtdO1xuICBsZXQgcm93czogc3RyaW5nW11bXSA9IFtdO1xuICBsZXQgdGl0bGUgPSBgVGFibGVhdSAke2luZGV4ICsgMX1gO1xuXG4gIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICAvLyBNw4lUSE9ERSAxOiBUYWJsZSBIVE1MIG5hdGl2ZVxuICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgY29uc3QgaHRtbFRhYmxlID0gZWwucXVlcnlTZWxlY3RvcihcInRhYmxlXCIpO1xuICBpZiAoaHRtbFRhYmxlKSB7XG4gICAgY29uc29sZS5sb2coYFtDYXB0dXJlIFRhYmxlICR7aW5kZXggKyAxfV0gVGFibGUgSFRNTCB0cm91dsOpZWApO1xuXG4gICAgLy8gRW4tdMOqdGVzXG4gICAgY29uc3QgdGhFbGVtZW50cyA9IGh0bWxUYWJsZS5xdWVyeVNlbGVjdG9yQWxsKFwidGhlYWQgdGgsIHRoZWFkIHRkXCIpO1xuICAgIGlmICh0aEVsZW1lbnRzLmxlbmd0aCA+IDApIHtcbiAgICAgIHRoRWxlbWVudHMuZm9yRWFjaCgodGgpID0+IHtcbiAgICAgICAgaGVhZGVycy5wdXNoKHRoLnRleHRDb250ZW50Py50cmltKCkgPz8gXCJcIik7XG4gICAgICB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgZmlyc3RSb3cgPSBodG1sVGFibGUucXVlcnlTZWxlY3RvcihcInRyXCIpO1xuICAgICAgaWYgKGZpcnN0Um93KSB7XG4gICAgICAgIGZpcnN0Um93LnF1ZXJ5U2VsZWN0b3JBbGwoXCJ0aCwgdGRcIikuZm9yRWFjaCgoY2VsbCkgPT4ge1xuICAgICAgICAgIGhlYWRlcnMucHVzaChjZWxsLnRleHRDb250ZW50Py50cmltKCkgPz8gXCJcIik7XG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIExpZ25lc1xuICAgIGNvbnN0IGJvZHlSb3dzID0gaHRtbFRhYmxlLnF1ZXJ5U2VsZWN0b3JBbGwoXCJ0Ym9keSB0clwiKTtcbiAgICBjb25zdCByb3dzVG9TY2FuID1cbiAgICAgIGJvZHlSb3dzLmxlbmd0aCA+IDAgPyBib2R5Um93cyA6IGh0bWxUYWJsZS5xdWVyeVNlbGVjdG9yQWxsKFwidHJcIik7XG4gICAgcm93c1RvU2Nhbi5mb3JFYWNoKCh0ciwgcm93SWR4KSA9PiB7XG4gICAgICBpZiAodGhFbGVtZW50cy5sZW5ndGggPT09IDAgJiYgcm93SWR4ID09PSAwKSByZXR1cm47XG4gICAgICBjb25zdCBjZWxsczogc3RyaW5nW10gPSBbXTtcbiAgICAgIHRyLnF1ZXJ5U2VsZWN0b3JBbGwoXCJ0ZCwgdGhcIikuZm9yRWFjaCgoY2VsbCkgPT4ge1xuICAgICAgICBjZWxscy5wdXNoKGNlbGwudGV4dENvbnRlbnQ/LnRyaW0oKSA/PyBcIlwiKTtcbiAgICAgIH0pO1xuICAgICAgaWYgKGNlbGxzLmxlbmd0aCA+IDApIHJvd3MucHVzaChjZWxscyk7XG4gICAgfSk7XG4gIH1cblxuICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgLy8gTcOJVEhPREUgMjogRXNyaSBGZWF0dXJlIFRhYmxlIC8gRXhCIFRhYmxlIFdpZGdldFxuICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcblxuICAvLyBMaXN0ZSBkZXMgdGV4dGVzIGRlIGJvdXRvbnMgVUkgw6AgZXhjbHVyZSAodG9vbGJhciBFc3JpIEZlYXR1cmUgVGFibGUpXG4gIGNvbnN0IFVJX0JVVFRPTl9URVhUUyA9IFtcbiAgICBcImFmZmljaGVyIGxhIHPDqWxlY3Rpb25cIixcbiAgICBcImVmZmFjZXIgbGEgc8OpbGVjdGlvblwiLFxuICAgIFwiYWN0dWFsaXNlclwiLFxuICAgIFwiYWZmaWNoZXIvbWFzcXVlciBsZXMgY29sb25uZXNcIixcbiAgICBcInRyaSBjcm9pc3NhbnRcIixcbiAgICBcInRyaSBkw6ljcm9pc3NhbnRcIixcbiAgICBcInNob3cgc2VsZWN0aW9uXCIsXG4gICAgXCJjbGVhciBzZWxlY3Rpb25cIixcbiAgICBcInJlZnJlc2hcIixcbiAgICBcInNob3cvaGlkZSBjb2x1bW5zXCIsXG4gICAgXCJzb3J0IGFzY2VuZGluZ1wiLFxuICAgIFwic29ydCBkZXNjZW5kaW5nXCIsXG4gICAgXCJmaWx0ZXJcIixcbiAgICBcInpvb20gdG9cIixcbiAgICBcIm1vcmVcIixcbiAgICBcIm9wdGlvbnNcIixcbiAgICBcIm1lbnVcIixcbiAgICBcImZlcm1lclwiLFxuICAgIFwiY2xvc2VcIixcbiAgICBcImFubnVsZXJcIixcbiAgICBcImNhbmNlbFwiLFxuICAgIFwib2tcIixcbiAgICBcInPDqWxlY3Rpb25uZXIgdG91dFwiLFxuICAgIFwic2VsZWN0IGFsbFwiLFxuICAgIFwiZMOpc8OpbGVjdGlvbm5lclwiLFxuICAgIFwiZGVzZWxlY3RcIixcbiAgXTtcblxuICBmdW5jdGlvbiBpc1VJQnV0dG9uVGV4dCh0ZXh0OiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBpZiAoIXRleHQpIHJldHVybiB0cnVlO1xuICAgIGNvbnN0IGxvd2VyID0gdGV4dC50b0xvd2VyQ2FzZSgpLnRyaW0oKTtcbiAgICAvLyBWw6lyaWZpZXIgbGVzIHRleHRlcyBleGFjdHNcbiAgICBpZiAoVUlfQlVUVE9OX1RFWFRTLnNvbWUoKGJ0bikgPT4gbG93ZXIgPT09IGJ0biB8fCBsb3dlci5pbmNsdWRlcyhidG4pKSlcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIC8vIFbDqXJpZmllciBsZXMgcGF0dGVybnMgZGUgdHJpIChleDogXCJPQkpFQ1RJRFRyaSBjcm9pc3NhbnRUcmkgZMOpY3JvaXNzYW50XCIpXG4gICAgaWYgKC90cmkgKGNyb2lzc2FudHxkw6ljcm9pc3NhbnQpL2kudGVzdChsb3dlcikpIHJldHVybiB0cnVlO1xuICAgIGlmICgvc29ydCAoYXNjfGRlc2MpL2kudGVzdChsb3dlcikpIHJldHVybiB0cnVlO1xuICAgIC8vIFRleHRlIHRyb3AgY291cnQgb3UganVzdGUgZGVzIHN5bWJvbGVzXG4gICAgaWYgKGxvd2VyLmxlbmd0aCA8PSAyIHx8IC9eW8OXeFxcLStdKyQvLnRlc3QobG93ZXIpKSByZXR1cm4gdHJ1ZTtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cblxuICBpZiAoaGVhZGVycy5sZW5ndGggPT09IDAgfHwgcm93cy5sZW5ndGggPT09IDApIHtcbiAgICAvLyBTw6lsZWN0ZXVycyBwb3VyIEVzcmkgRmVhdHVyZSBUYWJsZSAoRXhCIDEuMTcrKVxuICAgIGNvbnN0IGVzcmlUYWJsZSA9IGVsLnF1ZXJ5U2VsZWN0b3IoXG4gICAgICAnLmVzcmktZmVhdHVyZS10YWJsZSwgLmVzcmktdGFibGUsIFtjbGFzcyo9XCJmZWF0dXJlLXRhYmxlXCJdLCBbY2xhc3MqPVwiZXNyaS10YWJsZVwiXScsXG4gICAgKTtcblxuICAgIC8vIENoZXJjaGVyIGxlcyBoZWFkZXJzIGRlIGNvbG9ubmUgc3DDqWNpZmlxdWVtZW50IGRhbnMgbGEgem9uZSBkJ2VuLXTDqnRlIGR1IHRhYmxlYXVcbiAgICAvLyDDiXZpdGVyIGxlcyBib3V0b25zIGRlIHRvb2xiYXJcbiAgICBjb25zdCB0YWJsZUhlYWRlciA9IGVsLnF1ZXJ5U2VsZWN0b3IoXG4gICAgICAnLmVzcmktZmVhdHVyZS10YWJsZV9faGVhZGVyLCBbY2xhc3MqPVwidGFibGUtaGVhZGVyXCJdLCB0aGVhZCcsXG4gICAgKTtcbiAgICBjb25zdCBjb2x1bW5IZWFkZXJzID0gKHRhYmxlSGVhZGVyIHx8IGVsKS5xdWVyeVNlbGVjdG9yQWxsKFxuICAgICAgXCJ0aFtkYXRhLWZpZWxkXSwgXCIgK1xuICAgICAgICBcInRoW2RhdGEtY29sdW1uLWlkXSwgXCIgK1xuICAgICAgICAnW2NsYXNzKj1cImNvbHVtbi1oZWFkZXJcIl06bm90KGJ1dHRvbiksICcgK1xuICAgICAgICBcIltkYXRhLWNvbHVtbi1pZF06bm90KGJ1dHRvbiksIFwiICtcbiAgICAgICAgJ1tyb2xlPVwiY29sdW1uaGVhZGVyXCJdLCAnICtcbiAgICAgICAgJ3RoW3Njb3BlPVwiY29sXCJdJyxcbiAgICApO1xuXG4gICAgaWYgKGNvbHVtbkhlYWRlcnMubGVuZ3RoID4gMCB8fCBlc3JpVGFibGUpIHtcbiAgICAgIGNvbnNvbGUubG9nKGBbQ2FwdHVyZSBUYWJsZSAke2luZGV4ICsgMX1dIEVzcmkgRmVhdHVyZSBUYWJsZSBkw6l0ZWN0w6lgKTtcblxuICAgICAgLy8gRXh0cmFpcmUgbGVzIGhlYWRlcnMgZGVwdWlzIGxlcyBhdHRyaWJ1dHMgZGF0YS0qIChwbHVzIGZpYWJsZSlcbiAgICAgIGlmIChjb2x1bW5IZWFkZXJzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgaGVhZGVycyA9IFtdO1xuICAgICAgICBjb2x1bW5IZWFkZXJzLmZvckVhY2goKGgpID0+IHtcbiAgICAgICAgICAvLyBQcmlvcml0w6kgYXV4IGF0dHJpYnV0cyBkYXRhLSogcXVpIGNvbnRpZW5uZW50IGxlIHZyYWkgbm9tIGR1IGNoYW1wXG4gICAgICAgICAgbGV0IHRleHQgPVxuICAgICAgICAgICAgaC5nZXRBdHRyaWJ1dGUoXCJkYXRhLWZpZWxkXCIpIHx8XG4gICAgICAgICAgICBoLmdldEF0dHJpYnV0ZShcImRhdGEtY29sdW1uLWlkXCIpIHx8XG4gICAgICAgICAgICBoLmdldEF0dHJpYnV0ZShcImRhdGEtY29sdW1uLW5hbWVcIikgfHxcbiAgICAgICAgICAgIGguZ2V0QXR0cmlidXRlKFwiYXJpYS1sYWJlbFwiKTtcblxuICAgICAgICAgIC8vIEZhbGxiYWNrIGF1IGNvbnRlbnUgdGV4dGUgbmV0dG95w6lcbiAgICAgICAgICBpZiAoIXRleHQpIHtcbiAgICAgICAgICAgIHRleHQgPVxuICAgICAgICAgICAgICBoLnF1ZXJ5U2VsZWN0b3IoXCIuaGVhZGVyLXRleHQsIC5jb2x1bW4tbmFtZVwiKT8udGV4dENvbnRlbnQgfHxcbiAgICAgICAgICAgICAgaC50ZXh0Q29udGVudDtcbiAgICAgICAgICAgIC8vIE5ldHRveWVyIGxlIHRleHRlIGRlcyBzdWZmaXhlcyBkZSB0cmlcbiAgICAgICAgICAgIHRleHQgPSB0ZXh0Py5yZXBsYWNlKC9UcmkgKGNyb2lzc2FudHxkw6ljcm9pc3NhbnQpL2dpLCBcIlwiKS50cmltKCk7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgdGV4dCA9IHRleHQ/LnRyaW0oKSA/PyBcIlwiO1xuXG4gICAgICAgICAgLy8gRmlsdHJlciBsZXMgdGV4dGVzIGRlIGJvdXRvbnMgVUlcbiAgICAgICAgICBpZiAoXG4gICAgICAgICAgICB0ZXh0ICYmXG4gICAgICAgICAgICB0ZXh0Lmxlbmd0aCA8IDUwICYmXG4gICAgICAgICAgICAhaGVhZGVycy5pbmNsdWRlcyh0ZXh0KSAmJlxuICAgICAgICAgICAgIWlzVUlCdXR0b25UZXh0KHRleHQpXG4gICAgICAgICAgKSB7XG4gICAgICAgICAgICBoZWFkZXJzLnB1c2godGV4dCk7XG4gICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgYFtDYXB0dXJlIFRhYmxlICR7aW5kZXggKyAxfV0gRXNyaSBUYWJsZSBoZWFkZXJzOiAke2hlYWRlcnMuam9pbihcIiwgXCIpfWAsXG4gICAgICAgICk7XG4gICAgICB9XG5cbiAgICAgIC8vIEV4dHJhaXJlIGxlcyBsaWduZXMgZGVwdWlzIGxlcyBjZWxsdWxlc1xuICAgICAgY29uc3QgdGFibGVSb3dzID0gZWwucXVlcnlTZWxlY3RvckFsbChcbiAgICAgICAgXCIuZXNyaS1mZWF0dXJlLXRhYmxlX19ib2R5IHRyLCBcIiArXG4gICAgICAgICAgXCIudGFibGUtYm9keS1yb3csIFwiICtcbiAgICAgICAgICAnW2NsYXNzKj1cInRhYmxlLXJvd1wiXTpub3QoW2NsYXNzKj1cImhlYWRlclwiXSksICcgK1xuICAgICAgICAgIFwidHJbZGF0YS1vYmplY3RpZF0sIFwiICtcbiAgICAgICAgICBcInRyW2RhdGEtcm93LWluZGV4XVwiLFxuICAgICAgKTtcblxuICAgICAgaWYgKHRhYmxlUm93cy5sZW5ndGggPiAwKSB7XG4gICAgICAgIHJvd3MgPSBbXTtcbiAgICAgICAgdGFibGVSb3dzLmZvckVhY2goKHJvdykgPT4ge1xuICAgICAgICAgIGNvbnN0IGNlbGxzOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgICAgIHJvd1xuICAgICAgICAgICAgLnF1ZXJ5U2VsZWN0b3JBbGwoXG4gICAgICAgICAgICAgICd0ZCwgW2NsYXNzKj1cInRhYmxlLWNlbGxcIl0sIFtjbGFzcyo9XCJjZWxsLWNvbnRlbnRcIl0nLFxuICAgICAgICAgICAgKVxuICAgICAgICAgICAgLmZvckVhY2goKGNlbGwpID0+IHtcbiAgICAgICAgICAgICAgY29uc3QgdGV4dCA9IGNlbGwudGV4dENvbnRlbnQ/LnRyaW0oKSA/PyBcIlwiO1xuICAgICAgICAgICAgICBpZiAodGV4dC5sZW5ndGggPCAyMDApIHtcbiAgICAgICAgICAgICAgICAvLyDDiXZpdGVyIGxlcyBjZWxsdWxlcyBhdmVjIHRyb3AgZGUgY29udGVudVxuICAgICAgICAgICAgICAgIGNlbGxzLnB1c2godGV4dCk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgIGlmIChjZWxscy5sZW5ndGggPiAwICYmIGNlbGxzLnNvbWUoKGMpID0+IGMgIT09IFwiXCIpKSB7XG4gICAgICAgICAgICByb3dzLnB1c2goY2VsbHMpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgIGBbQ2FwdHVyZSBUYWJsZSAke2luZGV4ICsgMX1dIEVzcmkgVGFibGUgcm93czogJHtyb3dzLmxlbmd0aH1gLFxuICAgICAgICApO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICAvLyBNw4lUSE9ERSAyYjogQUctR3JpZCAoZmFsbGJhY2spXG4gIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICBpZiAoaGVhZGVycy5sZW5ndGggPT09IDAgfHwgcm93cy5sZW5ndGggPT09IDApIHtcbiAgICBjb25zdCBhZ0dyaWQgPSBlbC5xdWVyeVNlbGVjdG9yKFxuICAgICAgXCIuYWctcm9vdCwgLmFnLXJvb3Qtd3JhcHBlciwgW2NsYXNzKj0nYWctdGhlbWUnXVwiLFxuICAgICk7XG4gICAgaWYgKGFnR3JpZCkge1xuICAgICAgY29uc29sZS5sb2coYFtDYXB0dXJlIFRhYmxlICR7aW5kZXggKyAxfV0gQUctR3JpZCBkw6l0ZWN0w6lgKTtcblxuICAgICAgLy8gRW4tdMOqdGVzIEFHLUdyaWRcbiAgICAgIGNvbnN0IGhlYWRlckNlbGxzID0gYWdHcmlkLnF1ZXJ5U2VsZWN0b3JBbGwoXG4gICAgICAgIFwiLmFnLWhlYWRlci1jZWxsLCAuYWctaGVhZGVyLWNlbGwtbGFiZWxcIixcbiAgICAgICk7XG4gICAgICBpZiAoaGVhZGVyQ2VsbHMubGVuZ3RoID4gMCkge1xuICAgICAgICBoZWFkZXJzID0gW107XG4gICAgICAgIGhlYWRlckNlbGxzLmZvckVhY2goKGNlbGwpID0+IHtcbiAgICAgICAgICBjb25zdCB0ZXh0ID0gY2VsbC50ZXh0Q29udGVudD8udHJpbSgpID8/IFwiXCI7XG4gICAgICAgICAgaWYgKHRleHQgJiYgIWhlYWRlcnMuaW5jbHVkZXModGV4dCkpIHtcbiAgICAgICAgICAgIGhlYWRlcnMucHVzaCh0ZXh0KTtcbiAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICBgW0NhcHR1cmUgVGFibGUgJHtpbmRleCArIDF9XSBBRy1HcmlkIGhlYWRlcnM6ICR7aGVhZGVycy5qb2luKFwiLCBcIil9YCxcbiAgICAgICAgKTtcbiAgICAgIH1cblxuICAgICAgLy8gTGlnbmVzIEFHLUdyaWRcbiAgICAgIGNvbnN0IGFnUm93cyA9IGFnR3JpZC5xdWVyeVNlbGVjdG9yQWxsKFwiLmFnLXJvdywgW3JvbGU9J3JvdyddXCIpO1xuICAgICAgcm93cyA9IFtdO1xuICAgICAgYWdSb3dzLmZvckVhY2goKHJvdykgPT4ge1xuICAgICAgICAvLyBJZ25vcmVyIGxlcyBsaWduZXMgZCdlbi10w6p0ZVxuICAgICAgICBpZiAocm93LmNsYXNzTGlzdC5jb250YWlucyhcImFnLWhlYWRlci1yb3dcIikpIHJldHVybjtcblxuICAgICAgICBjb25zdCBjZWxsczogc3RyaW5nW10gPSBbXTtcbiAgICAgICAgcm93XG4gICAgICAgICAgLnF1ZXJ5U2VsZWN0b3JBbGwoXCIuYWctY2VsbCwgW3JvbGU9J2dyaWRjZWxsJ10sIFtyb2xlPSdjZWxsJ11cIilcbiAgICAgICAgICAuZm9yRWFjaCgoY2VsbCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgdGV4dCA9IGNlbGwudGV4dENvbnRlbnQ/LnRyaW0oKSA/PyBcIlwiO1xuICAgICAgICAgICAgY2VsbHMucHVzaCh0ZXh0KTtcbiAgICAgICAgICB9KTtcbiAgICAgICAgaWYgKGNlbGxzLmxlbmd0aCA+IDAgJiYgY2VsbHMuc29tZSgoYykgPT4gYyAhPT0gXCJcIikpIHtcbiAgICAgICAgICByb3dzLnB1c2goY2VsbHMpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICAgIGNvbnNvbGUubG9nKGBbQ2FwdHVyZSBUYWJsZSAke2luZGV4ICsgMX1dIEFHLUdyaWQgcm93czogJHtyb3dzLmxlbmd0aH1gKTtcbiAgICB9XG4gIH1cblxuICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgLy8gTcOJVEhPREUgMzogR3JpbGxlIEFSSUEgKHJvbGU9XCJncmlkXCIpXG4gIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICBpZiAoaGVhZGVycy5sZW5ndGggPT09IDAgfHwgcm93cy5sZW5ndGggPT09IDApIHtcbiAgICBjb25zdCBhcmlhR3JpZCA9IGVsLnF1ZXJ5U2VsZWN0b3IoJ1tyb2xlPVwiZ3JpZFwiXSwgW3JvbGU9XCJ0YWJsZVwiXScpO1xuICAgIGlmIChhcmlhR3JpZCkge1xuICAgICAgY29uc29sZS5sb2coYFtDYXB0dXJlIFRhYmxlICR7aW5kZXggKyAxfV0gR3JpbGxlIEFSSUEgZMOpdGVjdMOpZWApO1xuXG4gICAgICAvLyBFbi10w6p0ZXMgQVJJQVxuICAgICAgY29uc3QgYXJpYUhlYWRlcnMgPSBhcmlhR3JpZC5xdWVyeVNlbGVjdG9yQWxsKCdbcm9sZT1cImNvbHVtbmhlYWRlclwiXScpO1xuICAgICAgaWYgKGFyaWFIZWFkZXJzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgaGVhZGVycyA9IFtdO1xuICAgICAgICBhcmlhSGVhZGVycy5mb3JFYWNoKChoKSA9PiB7XG4gICAgICAgICAgaGVhZGVycy5wdXNoKGgudGV4dENvbnRlbnQ/LnRyaW0oKSA/PyBcIlwiKTtcbiAgICAgICAgfSk7XG4gICAgICB9XG5cbiAgICAgIC8vIExpZ25lcyBBUklBXG4gICAgICBjb25zdCBhcmlhUm93cyA9IGFyaWFHcmlkLnF1ZXJ5U2VsZWN0b3JBbGwoJ1tyb2xlPVwicm93XCJdJyk7XG4gICAgICByb3dzID0gW107XG4gICAgICBhcmlhUm93cy5mb3JFYWNoKChyb3csIGlkeCkgPT4ge1xuICAgICAgICBpZiAoaWR4ID09PSAwICYmIGFyaWFIZWFkZXJzLmxlbmd0aCA+IDApIHJldHVybjsgLy8gU2tpcCBoZWFkZXIgcm93XG4gICAgICAgIGNvbnN0IGNlbGxzOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgICByb3dcbiAgICAgICAgICAucXVlcnlTZWxlY3RvckFsbCgnW3JvbGU9XCJncmlkY2VsbFwiXSwgW3JvbGU9XCJjZWxsXCJdJylcbiAgICAgICAgICAuZm9yRWFjaCgoY2VsbCkgPT4ge1xuICAgICAgICAgICAgY2VsbHMucHVzaChjZWxsLnRleHRDb250ZW50Py50cmltKCkgPz8gXCJcIik7XG4gICAgICAgICAgfSk7XG4gICAgICAgIGlmIChjZWxscy5sZW5ndGggPiAwKSByb3dzLnB1c2goY2VsbHMpO1xuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gIC8vIE3DiVRIT0RFIDQ6IFNjYW4gaW50ZWxsaWdlbnQgZHUgRE9NIChmYWxsYmFjayBhbcOpbGlvcsOpKVxuICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgaWYgKGhlYWRlcnMubGVuZ3RoID09PSAwIHx8IHJvd3MubGVuZ3RoID09PSAwKSB7XG4gICAgY29uc29sZS5sb2coYFtDYXB0dXJlIFRhYmxlICR7aW5kZXggKyAxfV0gU2NhbiBpbnRlbGxpZ2VudCBkdSBET00uLi5gKTtcblxuICAgIC8vIENoZXJjaGVyIGxlcyDDqWzDqW1lbnRzIGF2ZWMgZGF0YS1maWVsZCBvdSBkYXRhLWNvbHVtbiAocGx1cyBmaWFibGUgcXVlIGxlIHRleHRlKVxuICAgIGNvbnN0IGZpZWxkRWxlbWVudHMgPSBlbC5xdWVyeVNlbGVjdG9yQWxsKFxuICAgICAgXCJbZGF0YS1maWVsZF0sIFtkYXRhLWNvbHVtbl0sIFtkYXRhLWNvbHVtbi1pZF0sIFtkYXRhLWNvbHVtbi1uYW1lXVwiLFxuICAgICk7XG5cbiAgICAvLyBDb2xsZWN0ZXIgbGVzIG5vbXMgZGUgY2hhbXBzIGRlcHVpcyBsZXMgYXR0cmlidXRzIGRhdGEtKlxuICAgIGNvbnN0IGNhbmRpZGF0ZUhlYWRlcnM6IHN0cmluZ1tdID0gW107XG4gICAgZmllbGRFbGVtZW50cy5mb3JFYWNoKChlbGVtKSA9PiB7XG4gICAgICBjb25zdCBmaWVsZE5hbWUgPVxuICAgICAgICBlbGVtLmdldEF0dHJpYnV0ZShcImRhdGEtZmllbGRcIikgfHxcbiAgICAgICAgZWxlbS5nZXRBdHRyaWJ1dGUoXCJkYXRhLWNvbHVtblwiKSB8fFxuICAgICAgICBlbGVtLmdldEF0dHJpYnV0ZShcImRhdGEtY29sdW1uLWlkXCIpIHx8XG4gICAgICAgIGVsZW0uZ2V0QXR0cmlidXRlKFwiZGF0YS1jb2x1bW4tbmFtZVwiKTtcblxuICAgICAgaWYgKGZpZWxkTmFtZSAmJiBmaWVsZE5hbWUubGVuZ3RoID4gMCAmJiBmaWVsZE5hbWUubGVuZ3RoIDwgNTApIHtcbiAgICAgICAgaWYgKFxuICAgICAgICAgICFjYW5kaWRhdGVIZWFkZXJzLmluY2x1ZGVzKGZpZWxkTmFtZSkgJiZcbiAgICAgICAgICAhaXNVSUJ1dHRvblRleHQoZmllbGROYW1lKVxuICAgICAgICApIHtcbiAgICAgICAgICBjYW5kaWRhdGVIZWFkZXJzLnB1c2goZmllbGROYW1lKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gU2kgcGFzIHRyb3V2w6kgdmlhIGRhdGEtKiwgY2hlcmNoZXIgZGFucyBsZXMgw6lsw6ltZW50cyBkZSB0eXBlIGhlYWRlclxuICAgIGlmIChjYW5kaWRhdGVIZWFkZXJzLmxlbmd0aCA8IDIpIHtcbiAgICAgIGNvbnN0IGhlYWRlckNlbGxzID0gZWwucXVlcnlTZWxlY3RvckFsbChcbiAgICAgICAgJ1tyb2xlPVwiY29sdW1uaGVhZGVyXCJdLCB0aCwgW2NsYXNzKj1cImNvbHVtbi1oZWFkZXJcIl06bm90KGJ1dHRvbiknLFxuICAgICAgKTtcblxuICAgICAgaGVhZGVyQ2VsbHMuZm9yRWFjaCgoY2VsbCkgPT4ge1xuICAgICAgICBsZXQgdGV4dCA9IGNlbGwudGV4dENvbnRlbnQ/LnRyaW0oKSB8fCBcIlwiO1xuICAgICAgICAvLyBOZXR0b3llciBkZXMgc3VmZml4ZXMgZGUgdHJpXG4gICAgICAgIHRleHQgPSB0ZXh0LnJlcGxhY2UoL1RyaSAoY3JvaXNzYW50fGTDqWNyb2lzc2FudCkvZ2ksIFwiXCIpLnRyaW0oKTtcblxuICAgICAgICBpZiAoXG4gICAgICAgICAgdGV4dCAmJlxuICAgICAgICAgIHRleHQubGVuZ3RoID4gMiAmJlxuICAgICAgICAgIHRleHQubGVuZ3RoIDwgNTAgJiZcbiAgICAgICAgICAhY2FuZGlkYXRlSGVhZGVycy5pbmNsdWRlcyh0ZXh0KSAmJlxuICAgICAgICAgICFpc1VJQnV0dG9uVGV4dCh0ZXh0KVxuICAgICAgICApIHtcbiAgICAgICAgICBjYW5kaWRhdGVIZWFkZXJzLnB1c2godGV4dCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIFNpIG9uIGEgdHJvdXbDqSBkZXMgY2FuZGlkYXRzIGhlYWRlciB2YWxpZGVzXG4gICAgaWYgKGNhbmRpZGF0ZUhlYWRlcnMubGVuZ3RoID49IDIpIHtcbiAgICAgIGhlYWRlcnMgPSBjYW5kaWRhdGVIZWFkZXJzO1xuICAgICAgY29uc29sZS5sb2coXG4gICAgICAgIGBbQ2FwdHVyZSBUYWJsZSAke2luZGV4ICsgMX1dIEhlYWRlcnMgdHJvdXbDqXMgdmlhIHNjYW46ICR7aGVhZGVycy5qb2luKFwiLCBcIil9YCxcbiAgICAgICk7XG4gICAgfVxuXG4gICAgLy8gQ2hlcmNoZXIgbGVzIGxpZ25lcyBkZSBkb25uw6llc1xuICAgIGNvbnN0IGFsbFJvd3MgPSBlbC5xdWVyeVNlbGVjdG9yQWxsKFxuICAgICAgJ3RyLCBbY2xhc3MqPVwicm93XCJdOm5vdChbY2xhc3MqPVwiaGVhZGVyXCJdKSwgJyArXG4gICAgICAgICdbY2xhc3MqPVwicmVjb3JkXCJdLCBbY2xhc3MqPVwiaXRlbVwiXScsXG4gICAgKTtcblxuICAgIGlmIChhbGxSb3dzLmxlbmd0aCA+IDEgJiYgcm93cy5sZW5ndGggPT09IDApIHtcbiAgICAgIHJvd3MgPSBbXTtcbiAgICAgIGFsbFJvd3MuZm9yRWFjaCgocm93RWwsIGlkeCkgPT4ge1xuICAgICAgICAvLyBJZ25vcmVyIHNpIGMnZXN0IHByb2JhYmxlbWVudCB1biBoZWFkZXJcbiAgICAgICAgaWYgKHJvd0VsLmNsYXNzTGlzdC50b1N0cmluZygpLmluY2x1ZGVzKFwiaGVhZGVyXCIpKSByZXR1cm47XG5cbiAgICAgICAgY29uc3QgY2VsbHM6IHN0cmluZ1tdID0gW107XG4gICAgICAgIC8vIENoZXJjaGVyIGxlcyBjZWxsdWxlcyBkYW5zIGNldHRlIGxpZ25lXG4gICAgICAgIGNvbnN0IGNlbGxFbGVtZW50cyA9IHJvd0VsLnF1ZXJ5U2VsZWN0b3JBbGwoXG4gICAgICAgICAgJ3RkLCBbY2xhc3MqPVwiY2VsbFwiXSwgW2NsYXNzKj1cInZhbHVlXCJdLCBzcGFuOm5vdCg6ZW1wdHkpJyxcbiAgICAgICAgKTtcblxuICAgICAgICBjZWxsRWxlbWVudHMuZm9yRWFjaCgoY2VsbEVsKSA9PiB7XG4gICAgICAgICAgY29uc3QgdGV4dCA9IGNlbGxFbC50ZXh0Q29udGVudD8udHJpbSgpID8/IFwiXCI7XG4gICAgICAgICAgLy8gRmlsdHJlciBsZXMgdGV4dGVzIHZpZGVzIG91IHRyb3AgbG9uZ3NcbiAgICAgICAgICBpZiAodGV4dCAmJiB0ZXh0Lmxlbmd0aCA8IDE1MCAmJiB0ZXh0Lmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgIC8vIMOJdml0ZXIgbGVzIGRvdWJsb25zIGNvbnPDqWN1dGlmcyAoZW5mYW50cyBpbWJyaXF1w6lzKVxuICAgICAgICAgICAgaWYgKGNlbGxzLmxlbmd0aCA9PT0gMCB8fCBjZWxsc1tjZWxscy5sZW5ndGggLSAxXSAhPT0gdGV4dCkge1xuICAgICAgICAgICAgICBjZWxscy5wdXNoKHRleHQpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgLy8gU2kgb24gYSBkZXMgY2VsbHVsZXMgZXQgcGFzIHRyb3AgcGV1XG4gICAgICAgIGlmIChjZWxscy5sZW5ndGggPj0gMikge1xuICAgICAgICAgIHJvd3MucHVzaChjZWxscyk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIERlcm5pw6hyZSB0ZW50YXRpdmU6IHN0cnVjdHVyZSBkZSBkaXZzIHLDqXDDqXRpdGl2ZVxuICAgIGlmIChyb3dzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgY29uc3QgbGlzdEl0ZW1zID0gZWwucXVlcnlTZWxlY3RvckFsbChcbiAgICAgICAgJ1tjbGFzcyo9XCJyb3dcIl0sIFtjbGFzcyo9XCJpdGVtXCJdLCBbY2xhc3MqPVwicmVjb3JkXCJdJyxcbiAgICAgICk7XG4gICAgICBpZiAobGlzdEl0ZW1zLmxlbmd0aCA+IDIpIHtcbiAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgYFtDYXB0dXJlIFRhYmxlICR7aW5kZXggKyAxfV0gU3RydWN0dXJlIGRpdiByw6lww6l0aXRpdmU6ICR7bGlzdEl0ZW1zLmxlbmd0aH0gw6lsw6ltZW50c2AsXG4gICAgICAgICk7XG5cbiAgICAgICAgcm93cyA9IFtdO1xuICAgICAgICBsaXN0SXRlbXMuZm9yRWFjaCgoaXRlbSkgPT4ge1xuICAgICAgICAgIGNvbnN0IGNlbGxzOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgICAgIGNvbnN0IHRleHROb2RlcyA9IGl0ZW0ucXVlcnlTZWxlY3RvckFsbChcInNwYW4sIGRpdiwgcCwgbGFiZWxcIik7XG4gICAgICAgICAgdGV4dE5vZGVzLmZvckVhY2goKG5vZGUpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IHRleHQgPSBub2RlLnRleHRDb250ZW50Py50cmltKCkgPz8gXCJcIjtcbiAgICAgICAgICAgIGlmICh0ZXh0ICYmIHRleHQubGVuZ3RoIDwgMTAwICYmIHRleHQubGVuZ3RoID4gMCkge1xuICAgICAgICAgICAgICBpZiAoY2VsbHMubGVuZ3RoID09PSAwIHx8IGNlbGxzW2NlbGxzLmxlbmd0aCAtIDFdICE9PSB0ZXh0KSB7XG4gICAgICAgICAgICAgICAgY2VsbHMucHVzaCh0ZXh0KTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIGlmIChjZWxscy5sZW5ndGggPiAwKSByb3dzLnB1c2goY2VsbHMpO1xuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBHw6luw6lyZXIgZGVzIGhlYWRlcnMgZ8OpbsOpcmlxdWVzIHNldWxlbWVudCBzaSB2cmFpbWVudCBuw6ljZXNzYWlyZVxuICAgIGlmIChyb3dzLmxlbmd0aCA+IDAgJiYgaGVhZGVycy5sZW5ndGggPT09IDApIHtcbiAgICAgIGNvbnN0IG1heENvbHMgPSBNYXRoLm1heCguLi5yb3dzLm1hcCgocikgPT4gci5sZW5ndGgpKTtcbiAgICAgIGhlYWRlcnMgPSBBcnJheS5mcm9tKHsgbGVuZ3RoOiBtYXhDb2xzIH0sIChfLCBpKSA9PiBgQ29sb25uZSAke2kgKyAxfWApO1xuICAgICAgY29uc29sZS5sb2coYFtDYXB0dXJlIFRhYmxlICR7aW5kZXggKyAxfV0gSGVhZGVycyBnw6luw6lyaXF1ZXMgZ8OpbsOpcsOpc2ApO1xuICAgIH1cbiAgfVxuXG4gIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICAvLyBSw6ljdXDDqXJlciBsZSB0aXRyZVxuICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgY29uc3QgdGl0bGVFbCA9IGVsLnF1ZXJ5U2VsZWN0b3IoXG4gICAgJy53aWRnZXQtaGVhZGVyLCAud2lkZ2V0LXRpdGxlLCBoMywgaDQsIFtjbGFzcyo9XCJ0aXRsZVwiXSwgW2NsYXNzKj1cImhlYWRlci10ZXh0XCJdJyxcbiAgKTtcbiAgaWYgKHRpdGxlRWwpIHtcbiAgICB0aXRsZSA9IHRpdGxlRWwudGV4dENvbnRlbnQ/LnRyaW0oKSB8fCB0aXRsZTtcbiAgfVxuXG4gIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICAvLyBFWFRSQUNUSU9OIERZTkFNSVFVRSBERVMgUsOJRsOJUkVOQ0VTIERhdGFTb3VyY2VcbiAgLy8gVXRpbGlzZSBEYXRhU291cmNlTWFuYWdlciBwb3VyIG9idGVuaXIgbGVzIFVSTHMgYXV0b21hdGlxdWVtZW50XG4gIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICBsZXQgbGF5ZXJVcmw6IHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgbGV0IHdoZXJlQ2xhdXNlOiBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gIGxldCBvdXRGaWVsZHM6IHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgbGV0IGRhdGFTb3VyY2VJZDogc3RyaW5nIHwgdW5kZWZpbmVkO1xuXG4gIC8vIFLDqWN1cMOpcmVyIGxlIHdpZGdldElkXG4gIGNvbnN0IHdpZGdldElkID1cbiAgICBlbC5nZXRBdHRyaWJ1dGUoXCJkYXRhLXdpZGdldGlkXCIpIHx8XG4gICAgZWwuY2xvc2VzdChcIltkYXRhLXdpZGdldGlkXVwiKT8uZ2V0QXR0cmlidXRlKFwiZGF0YS13aWRnZXRpZFwiKTtcblxuICBpZiAod2lkZ2V0SWQpIHtcbiAgICBjb25zb2xlLmxvZyhgW0NhcHR1cmUgVGFibGUgJHtpbmRleCArIDF9XSBXaWRnZXQgSUQ6ICR7d2lkZ2V0SWR9YCk7XG5cbiAgICAvLyBERUJVRzogQWZmaWNoZXIgbGEgY29uZmlnIGNvbXBsZXRlIGR1IHdpZGdldCBUYWJsZVxuICAgIGlmIChERUJVRykgZGVidWdUYWJsZVdpZGdldENvbmZpZyh3aWRnZXRJZCk7XG5cbiAgICB0cnkge1xuICAgICAgLy8gT2J0ZW5pciBsJ2FwcENvbmZpZyBkZXB1aXMgbGUgc3RvcmUgUmVkdXggRXhCXG4gICAgICBsZXQgYXBwQ29uZmlnOiBhbnkgPSBudWxsO1xuXG4gICAgICAvLyBFc3NheWVyIHBsdXNpZXVycyBzb3VyY2VzIHBvdXIgbCdhcHBDb25maWdcbiAgICAgIGNvbnN0IGFwcFN0b3JlID1cbiAgICAgICAgKHdpbmRvdyBhcyBhbnkpLl9hcHBTdG9yZSB8fFxuICAgICAgICAod2luZG93IGFzIGFueSkuamltdVN0b3JlIHx8XG4gICAgICAgICh3aW5kb3cgYXMgYW55KS5nZXRBcHBTdG9yZT8uKCk7XG5cbiAgICAgIGlmIChhcHBTdG9yZT8uZ2V0U3RhdGUpIHtcbiAgICAgICAgY29uc3Qgc3RhdGUgPSBhcHBTdG9yZS5nZXRTdGF0ZSgpO1xuICAgICAgICBhcHBDb25maWcgPSBzdGF0ZT8uYXBwU3RhdGVJbkJ1aWxkZXI/LmFwcENvbmZpZyB8fCBzdGF0ZT8uYXBwQ29uZmlnO1xuICAgICAgfVxuXG4gICAgICAvLyBGYWxsYmFjazogc291cmNlcyBnbG9iYWxlc1xuICAgICAgaWYgKCFhcHBDb25maWcpIHtcbiAgICAgICAgYXBwQ29uZmlnID1cbiAgICAgICAgICAod2luZG93IGFzIGFueSkuX19hcHBTdGF0ZSB8fFxuICAgICAgICAgICh3aW5kb3cgYXMgYW55KS5qaW11Q29uZmlnPy5hcHBDb25maWcgfHxcbiAgICAgICAgICAod2luZG93IGFzIGFueSkuX2J1aWxkZXJTdGF0ZT8uYXBwQ29uZmlnO1xuICAgICAgfVxuXG4gICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgYFtDYXB0dXJlIFRhYmxlICR7aW5kZXggKyAxfV0gQXBwQ29uZmlnIHRyb3V2w6k6ICR7ISFhcHBDb25maWd9YCxcbiAgICAgICk7XG5cbiAgICAgIGlmIChhcHBDb25maWcpIHtcbiAgICAgICAgY29uc3Qgd2lkZ2V0SnNvbiA9IGFwcENvbmZpZz8ud2lkZ2V0cz8uW3dpZGdldElkXTtcblxuICAgICAgICBpZiAod2lkZ2V0SnNvbikge1xuICAgICAgICAgIC8vIFLDqWN1cMOpcmVyIGxlcyBEYXRhU291cmNlcyB1dGlsaXPDqXMgcGFyIGNlIHdpZGdldFxuICAgICAgICAgIGNvbnN0IHVzZURhdGFTb3VyY2VzID0gd2lkZ2V0SnNvbi51c2VEYXRhU291cmNlcyB8fCBbXTtcbiAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgIGBbQ2FwdHVyZSBUYWJsZSAke2luZGV4ICsgMX1dIFVzZURhdGFTb3VyY2VzOiAke3VzZURhdGFTb3VyY2VzLmxlbmd0aH1gLFxuICAgICAgICAgICk7XG5cbiAgICAgICAgICBpZiAodXNlRGF0YVNvdXJjZXMubGVuZ3RoID4gMCkge1xuICAgICAgICAgICAgY29uc3QgZHMgPSB1c2VEYXRhU291cmNlc1swXTtcbiAgICAgICAgICAgIGRhdGFTb3VyY2VJZCA9IGRzLmRhdGFTb3VyY2VJZCB8fCBkcy5pZDtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgICBgW0NhcHR1cmUgVGFibGUgJHtpbmRleCArIDF9XSBEYXRhU291cmNlIElEOiAke2RhdGFTb3VyY2VJZH1gLFxuICAgICAgICAgICAgKTtcblxuICAgICAgICAgICAgLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gICAgICAgICAgICAvLyBNw4lUSE9ERSBQUklPUklUQUlSRTogVXRpbGlzZXIgRGF0YVNvdXJjZU1hbmFnZXJcbiAgICAgICAgICAgIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICAgICAgICAgICAgaWYgKGRhdGFTb3VyY2VJZCkge1xuICAgICAgICAgICAgICBjb25zdCB1cmxGcm9tTWFuYWdlciA9IGdldExheWVyVXJsRnJvbURhdGFTb3VyY2UoZGF0YVNvdXJjZUlkKTtcbiAgICAgICAgICAgICAgaWYgKHVybEZyb21NYW5hZ2VyKSB7XG4gICAgICAgICAgICAgICAgbGF5ZXJVcmwgPSB1cmxGcm9tTWFuYWdlcjtcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgICAgICAgIGBbQ2FwdHVyZSBUYWJsZSAke2luZGV4ICsgMX1dIFVSTCB2aWEgRGF0YVNvdXJjZU1hbmFnZXI6ICR7bGF5ZXJVcmx9YCxcbiAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gICAgICAgICAgICAgIC8vIFLDiUNVUMOJUkVSIExFIEZJTFRSRSBSVU5USU1FIERVIERBVEFTT1VSQ0VcbiAgICAgICAgICAgICAgLy8gQydlc3QgbGUgdnJhaSBmaWx0cmUgdXRpbGlzw6kgZGFucyBsYSB0YWJsZSBFeEJcbiAgICAgICAgICAgICAgLy8gT24gcGFzc2Ugd2lkZ2V0SWQgcG91ciBjaGVyY2hlciBhdXNzaSBkYW5zIGxhIGNvbmZpZyBkdSB3aWRnZXRcbiAgICAgICAgICAgICAgLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gICAgICAgICAgICAgIGNvbnN0IHJ1bnRpbWVGaWx0ZXIgPSBnZXRGaWx0ZXJGcm9tRGF0YVNvdXJjZShcbiAgICAgICAgICAgICAgICBkYXRhU291cmNlSWQsXG4gICAgICAgICAgICAgICAgd2lkZ2V0SWQsXG4gICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgIGlmIChydW50aW1lRmlsdGVyICYmIHJ1bnRpbWVGaWx0ZXIgIT09IFwiMT0xXCIpIHtcbiAgICAgICAgICAgICAgICB3aGVyZUNsYXVzZSA9IHJ1bnRpbWVGaWx0ZXI7XG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgICAgICBgW0NhcHR1cmUgVGFibGUgJHtpbmRleCArIDF9XSBXSEVSRSB2aWEgRGF0YVNvdXJjZU1hbmFnZXI6ICR7d2hlcmVDbGF1c2V9YCxcbiAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC8vIEZhbGxiYWNrOiBjaGVyY2hlciBkYW5zIGxhIGNvbmZpZyBkZXMgZGF0YVNvdXJjZXNcbiAgICAgICAgICAgIGlmICghbGF5ZXJVcmwpIHtcbiAgICAgICAgICAgICAgY29uc3QgZGF0YVNvdXJjZXNDb25maWcgPSBhcHBDb25maWc/LmRhdGFTb3VyY2VzO1xuICAgICAgICAgICAgICBpZiAoZGF0YVNvdXJjZXNDb25maWcgJiYgZGF0YVNvdXJjZUlkKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgZHNDb25maWcgPSBkYXRhU291cmNlc0NvbmZpZ1tkYXRhU291cmNlSWRdO1xuICAgICAgICAgICAgICAgIGlmIChkc0NvbmZpZykge1xuICAgICAgICAgICAgICAgICAgbGF5ZXJVcmwgPSBkc0NvbmZpZy51cmwgfHwgZHNDb25maWcucG9ydGFsVXJsO1xuICAgICAgICAgICAgICAgICAgaWYgKGRzQ29uZmlnLmxheWVySWQgIT09IHVuZGVmaW5lZCAmJiBsYXllclVybCkge1xuICAgICAgICAgICAgICAgICAgICAvLyBOZSBwYXMgYWpvdXRlciBsZSBsYXllcklkIHNpIGTDqWrDoCBwcsOpc2VudFxuICAgICAgICAgICAgICAgICAgICBpZiAoIWxheWVyVXJsLm1hdGNoKC9cXC9cXGQrJC8pKSB7XG4gICAgICAgICAgICAgICAgICAgICAgbGF5ZXJVcmwgPSBgJHtsYXllclVybH0vJHtkc0NvbmZpZy5sYXllcklkfWA7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgICAgICAgICBgW0NhcHR1cmUgVGFibGUgJHtpbmRleCArIDF9XSBVUkwgdmlhIGNvbmZpZzogJHtsYXllclVybH1gLFxuICAgICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG5cbiAgICAgICAgICAvLyBSw6ljdXDDqXJlciBsZSBmaWx0cmUgU1FMIHNpIHByw6lzZW50IChmYWxsYmFjayBzaSBwYXMgdHJvdXbDqSB2aWEgcnVudGltZSlcbiAgICAgICAgICBpZiAoIXdoZXJlQ2xhdXNlKSB7XG4gICAgICAgICAgICBjb25zdCBmaWx0ZXJDb25maWcgPVxuICAgICAgICAgICAgICB3aWRnZXRKc29uLmNvbmZpZz8uc3FsRXhwcmVzc2lvbiB8fFxuICAgICAgICAgICAgICB3aWRnZXRKc29uLmNvbmZpZz8uZmlsdGVyPy53aGVyZSB8fFxuICAgICAgICAgICAgICB3aWRnZXRKc29uLmNvbmZpZz8uZmlsdGVyPy5zcWw7XG4gICAgICAgICAgICBpZiAoZmlsdGVyQ29uZmlnKSB7XG4gICAgICAgICAgICAgIHdoZXJlQ2xhdXNlID1cbiAgICAgICAgICAgICAgICB0eXBlb2YgZmlsdGVyQ29uZmlnID09PSBcInN0cmluZ1wiXG4gICAgICAgICAgICAgICAgICA/IGZpbHRlckNvbmZpZ1xuICAgICAgICAgICAgICAgICAgOiBmaWx0ZXJDb25maWcuc3FsIHx8IGZpbHRlckNvbmZpZy5jbGF1c2U7XG4gICAgICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgICAgIGBbQ2FwdHVyZSBUYWJsZSAke2luZGV4ICsgMX1dIFdoZXJlIGNsYXVzZSAoZnJvbSBjb25maWcpOiAke3doZXJlQ2xhdXNlfWAsXG4gICAgICAgICAgICAgICk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLy8gUsOpY3Vww6lyZXIgbGVzIGNoYW1wcyDDoCBhZmZpY2hlclxuICAgICAgICAgIC8vIExlIHdpZGdldCBUYWJsZSBkJ0V4QiBzdG9ja2UgbGVzIGNvbG9ubmVzIGRhbnMgcGx1c2lldXJzIGVuZHJvaXRzIHBvc3NpYmxlc1xuICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgYFtDYXB0dXJlIFRhYmxlICR7aW5kZXggKyAxfV0gQ29uZmlnIGtleXM6YCxcbiAgICAgICAgICAgIE9iamVjdC5rZXlzKHdpZGdldEpzb24uY29uZmlnIHx8IHt9KSxcbiAgICAgICAgICApO1xuXG4gICAgICAgICAgbGV0IHZpc2libGVGaWVsZHM6IHN0cmluZ1tdID0gW107XG5cbiAgICAgICAgICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgICAgICAgICAvLyBNw4lUSE9ERSBQUklOQ0lQQUxFOiBsYXllcnNDb25maWcgKHRhYmxlYXUgT1Ugb2JqZXQpIC0+IHRhYmxlRmllbGRzIG91IGFsbEZpZWxkc1xuICAgICAgICAgIC8vIEV4QiB2MS4xNysgc3RvY2tlIGxheWVyc0NvbmZpZyBjb21tZSB1biB0YWJsZWF1IGQnw6lsw6ltZW50c1xuICAgICAgICAgIC8vIENoYXF1ZSDDqWzDqW1lbnQgYTogdXNlRGF0YVNvdXJjZS5kYXRhU291cmNlSWQsIHRhYmxlRmllbGRzIChvcHRpb25uZWwpLCBhbGxGaWVsZHNcbiAgICAgICAgICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcblxuICAgICAgICAgIC8vIENoYW1wcyBzeXN0w6htZSBBcmNHSVMgw6AgdG91am91cnMgZXhjbHVyZVxuICAgICAgICAgIGNvbnN0IFNZU1RFTV9GSUVMRFMgPSBuZXcgU2V0KFtcbiAgICAgICAgICAgIFwib2JqZWN0aWRcIiwgXCJnbG9iYWxpZFwiLCBcImNyZWF0ZWRfdXNlclwiLCBcImNyZWF0ZWRfZGF0ZVwiLFxuICAgICAgICAgICAgXCJsYXN0X2VkaXRlZF91c2VyXCIsIFwibGFzdF9lZGl0ZWRfZGF0ZVwiLCBcImxhc3RfZWRpdGVkX2RhdGVfXCIsXG4gICAgICAgICAgICBcInNoYXBlXCIsIFwic2hhcGVfbGVuZ3RoXCIsIFwic2hhcGVfYXJlYVwiLFxuICAgICAgICAgIF0pO1xuXG4gICAgICAgICAgaWYgKGRhdGFTb3VyY2VJZCAmJiB3aWRnZXRKc29uLmNvbmZpZz8ubGF5ZXJzQ29uZmlnKSB7XG4gICAgICAgICAgICBjb25zdCBsYXllcnNDb25maWdSYXcgPSB3aWRnZXRKc29uLmNvbmZpZy5sYXllcnNDb25maWc7XG4gICAgICAgICAgICBjb25zdCBtYWluRHNJZCA9IHVzZURhdGFTb3VyY2VzWzBdPy5tYWluRGF0YVNvdXJjZUlkO1xuXG4gICAgICAgICAgICAvLyBOb3JtYWxpc2VyOiB0cmFuc2Zvcm1lciBvYmpldCBvdSB0YWJsZWF1IGVuIHRhYmxlYXUgZCfDqWzDqW1lbnRzXG4gICAgICAgICAgICBsZXQgbGF5ZXJzQ29uZmlnQXJyYXk6IGFueVtdID0gW107XG4gICAgICAgICAgICBpZiAoQXJyYXkuaXNBcnJheShsYXllcnNDb25maWdSYXcpKSB7XG4gICAgICAgICAgICAgIC8vIEV4QiB2MS4xNys6IGxheWVyc0NvbmZpZyBlc3QgdW4gdGFibGVhdVxuICAgICAgICAgICAgICBsYXllcnNDb25maWdBcnJheSA9IGxheWVyc0NvbmZpZ1JhdztcbiAgICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgICAgYFtDYXB0dXJlIFRhYmxlICR7aW5kZXggKyAxfV0gbGF5ZXJzQ29uZmlnIGVzdCB1biB0YWJsZWF1OiAke2xheWVyc0NvbmZpZ0FycmF5Lmxlbmd0aH0gw6lsw6ltZW50c2AsXG4gICAgICAgICAgICAgICk7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKHR5cGVvZiBsYXllcnNDb25maWdSYXcgPT09IFwib2JqZWN0XCIpIHtcbiAgICAgICAgICAgICAgLy8gQW5jaWVuIGZvcm1hdDogb2JqZXQga2V5ZWQgcGFyIGRhdGFTb3VyY2VJZFxuICAgICAgICAgICAgICBsYXllcnNDb25maWdBcnJheSA9IE9iamVjdC52YWx1ZXMobGF5ZXJzQ29uZmlnUmF3KTtcbiAgICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgICAgYFtDYXB0dXJlIFRhYmxlICR7aW5kZXggKyAxfV0gbGF5ZXJzQ29uZmlnIGVzdCB1biBvYmpldDogJHtsYXllcnNDb25maWdBcnJheS5sZW5ndGh9IGVudHLDqWVzYCxcbiAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgLy8gVHJvdXZlciBsJ8OpbMOpbWVudCBjb3JyZXNwb25kYW50IMOgIG5vdHJlIGRhdGFTb3VyY2VcbiAgICAgICAgICAgIGxldCBtYXRjaGVkTGF5ZXJDb25maWc6IGFueSA9IG51bGw7XG4gICAgICAgICAgICBmb3IgKGNvbnN0IGVudHJ5IG9mIGxheWVyc0NvbmZpZ0FycmF5KSB7XG4gICAgICAgICAgICAgIGNvbnN0IGVudHJ5RHNJZCA9IGVudHJ5Py51c2VEYXRhU291cmNlPy5kYXRhU291cmNlSWQgfHwgZW50cnk/LmlkIHx8IFwiXCI7XG4gICAgICAgICAgICAgIGNvbnN0IGVudHJ5TWFpbklkID0gZW50cnk/LnVzZURhdGFTb3VyY2U/Lm1haW5EYXRhU291cmNlSWQgfHwgXCJcIjtcbiAgICAgICAgICAgICAgaWYgKFxuICAgICAgICAgICAgICAgIGVudHJ5RHNJZCA9PT0gZGF0YVNvdXJjZUlkIHx8XG4gICAgICAgICAgICAgICAgZW50cnlNYWluSWQgPT09IG1haW5Ec0lkIHx8XG4gICAgICAgICAgICAgICAgZW50cnlEc0lkID09PSBkYXRhU291cmNlSWQucmVwbGFjZSgvLWRhdGFWaWV3X1xcdyskLywgXCJcIikgfHxcbiAgICAgICAgICAgICAgICBlbnRyeU1haW5JZCA9PT0gZGF0YVNvdXJjZUlkLnJlcGxhY2UoLy1kYXRhVmlld19cXHcrJC8sIFwiXCIpXG4gICAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgIG1hdGNoZWRMYXllckNvbmZpZyA9IGVudHJ5O1xuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgICAgICAgYFtDYXB0dXJlIFRhYmxlICR7aW5kZXggKyAxfV0gw4lsw6ltZW50IGxheWVyc0NvbmZpZyB0cm91dsOpIHZpYSB1c2VEYXRhU291cmNlLmRhdGFTb3VyY2VJZDogJHtlbnRyeURzSWR9YCxcbiAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAvLyBGYWxsYmFjazogcHJlbWllciDDqWzDqW1lbnQgc2kgdW4gc2V1bFxuICAgICAgICAgICAgaWYgKCFtYXRjaGVkTGF5ZXJDb25maWcgJiYgbGF5ZXJzQ29uZmlnQXJyYXkubGVuZ3RoID09PSAxKSB7XG4gICAgICAgICAgICAgIG1hdGNoZWRMYXllckNvbmZpZyA9IGxheWVyc0NvbmZpZ0FycmF5WzBdO1xuICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgICAgICBgW0NhcHR1cmUgVGFibGUgJHtpbmRleCArIDF9XSBVdGlsaXNhdGlvbiBkdSBwcmVtaWVyIMOpbMOpbWVudCBsYXllcnNDb25maWcgKHNldWwgZGlzcG9uaWJsZSlgLFxuICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAobWF0Y2hlZExheWVyQ29uZmlnKSB7XG4gICAgICAgICAgICAgIC8vIFByaW9yaXTDqSAxOiB0YWJsZUZpZWxkcyAoY29sb25uZXMgY29uZmlndXLDqWVzIGV4cGxpY2l0ZW1lbnQpXG4gICAgICAgICAgICAgIGlmIChtYXRjaGVkTGF5ZXJDb25maWcudGFibGVGaWVsZHMgJiYgQXJyYXkuaXNBcnJheShtYXRjaGVkTGF5ZXJDb25maWcudGFibGVGaWVsZHMpKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgdGFibGVGaWVsZHMgPSBtYXRjaGVkTGF5ZXJDb25maWcudGFibGVGaWVsZHM7XG4gICAgICAgICAgICAgICAgdmlzaWJsZUZpZWxkcyA9IHRhYmxlRmllbGRzXG4gICAgICAgICAgICAgICAgICAuZmlsdGVyKChmOiBhbnkpID0+IGYudmlzaWJsZSAhPT0gZmFsc2UpXG4gICAgICAgICAgICAgICAgICAubWFwKChmOiBhbnkpID0+IGYuamltdU5hbWUgfHwgZi5uYW1lIHx8IGYuZmllbGROYW1lKVxuICAgICAgICAgICAgICAgICAgLmZpbHRlcigobjogc3RyaW5nKSA9PiBuICYmICFTWVNURU1fRklFTERTLmhhcyhuLnRvTG93ZXJDYXNlKCkpKTtcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgICAgICAgIGBbQ2FwdHVyZSBUYWJsZSAke2luZGV4ICsgMX1dIENvbG9ubmVzIHZpYSB0YWJsZUZpZWxkcyAoJHt0YWJsZUZpZWxkcy5sZW5ndGh94oaSJHt2aXNpYmxlRmllbGRzLmxlbmd0aH0gdmlzaWJsZXMpOiAke3Zpc2libGVGaWVsZHMuam9pbihcIiwgXCIpfWAsXG4gICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgIC8vIFByaW9yaXTDqSAyOiBhbGxGaWVsZHMgKHRvdXRlcyBsZXMgY29sb25uZXMpIOKGkiBmaWx0cmVyIGxlcyBjaGFtcHMgc3lzdMOobWVcbiAgICAgICAgICAgICAgaWYgKHZpc2libGVGaWVsZHMubGVuZ3RoID09PSAwICYmIG1hdGNoZWRMYXllckNvbmZpZy5hbGxGaWVsZHMgJiYgQXJyYXkuaXNBcnJheShtYXRjaGVkTGF5ZXJDb25maWcuYWxsRmllbGRzKSkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGFsbEZpZWxkcyA9IG1hdGNoZWRMYXllckNvbmZpZy5hbGxGaWVsZHM7XG4gICAgICAgICAgICAgICAgdmlzaWJsZUZpZWxkcyA9IGFsbEZpZWxkc1xuICAgICAgICAgICAgICAgICAgLmZpbHRlcigoZjogYW55KSA9PiBmLnZpc2libGUgIT09IGZhbHNlKVxuICAgICAgICAgICAgICAgICAgLm1hcCgoZjogYW55KSA9PiBmLmppbXVOYW1lIHx8IGYubmFtZSB8fCBmLmZpZWxkTmFtZSlcbiAgICAgICAgICAgICAgICAgIC5maWx0ZXIoKG46IHN0cmluZykgPT4gbiAmJiAhU1lTVEVNX0ZJRUxEUy5oYXMobi50b0xvd2VyQ2FzZSgpKSk7XG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgICAgICBgW0NhcHR1cmUgVGFibGUgJHtpbmRleCArIDF9XSBDb2xvbm5lcyB2aWEgYWxsRmllbGRzICgke2FsbEZpZWxkcy5sZW5ndGh94oaSJHt2aXNpYmxlRmllbGRzLmxlbmd0aH0gYXByw6hzIGZpbHRyZSBzeXN0w6htZSk6ICR7dmlzaWJsZUZpZWxkcy5qb2luKFwiLCBcIil9YCxcbiAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLy8gTcOpdGhvZGUgMjogdGFibGVGaWVsZHMgYXUgbml2ZWF1IGNvbmZpZyAoZmFsbGJhY2spXG4gICAgICAgICAgLy8gU3RydWN0dXJlOiBbe2ppbXVOYW1lOiBcImZpZWxkMVwiLCB2aXNpYmxlOiB0cnVlfSwge2ppbXVOYW1lOiBcImZpZWxkMlwiLCB2aXNpYmxlOiBmYWxzZX0sIC4uLl1cbiAgICAgICAgICBpZiAoXG4gICAgICAgICAgICB2aXNpYmxlRmllbGRzLmxlbmd0aCA9PT0gMCAmJlxuICAgICAgICAgICAgd2lkZ2V0SnNvbi5jb25maWc/LnRhYmxlRmllbGRzICYmXG4gICAgICAgICAgICBBcnJheS5pc0FycmF5KHdpZGdldEpzb24uY29uZmlnLnRhYmxlRmllbGRzKVxuICAgICAgICAgICkge1xuICAgICAgICAgICAgY29uc3QgdGFibGVGaWVsZHMgPSB3aWRnZXRKc29uLmNvbmZpZy50YWJsZUZpZWxkcztcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgICBgW0NhcHR1cmUgVGFibGUgJHtpbmRleCArIDF9XSBjb25maWcudGFibGVGaWVsZHMgdHJvdXbDqXM6ICR7dGFibGVGaWVsZHMubGVuZ3RofWAsXG4gICAgICAgICAgICApO1xuXG4gICAgICAgICAgICB2aXNpYmxlRmllbGRzID0gdGFibGVGaWVsZHNcbiAgICAgICAgICAgICAgLmZpbHRlcigoZjogYW55KSA9PiBmLnZpc2libGUgPT09IHRydWUpXG4gICAgICAgICAgICAgIC5tYXAoKGY6IGFueSkgPT4gZi5qaW11TmFtZSB8fCBmLm5hbWUgfHwgZi5maWVsZE5hbWUpXG4gICAgICAgICAgICAgIC5maWx0ZXIoQm9vbGVhbik7XG5cbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgICBgW0NhcHR1cmUgVGFibGUgJHtpbmRleCArIDF9XSBDb2xvbm5lcyB2aXNpYmxlcyAoY29uZmlnLnRhYmxlRmllbGRzKTogJHt2aXNpYmxlRmllbGRzLmpvaW4oXCIsIFwiKX1gLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICAvLyBNw6l0aG9kZSAzOiBjb2x1bW5zQ29uZmlnXG4gICAgICAgICAgaWYgKHZpc2libGVGaWVsZHMubGVuZ3RoID09PSAwICYmIHdpZGdldEpzb24uY29uZmlnPy5jb2x1bW5zQ29uZmlnKSB7XG4gICAgICAgICAgICBjb25zdCBjb2x1bW5zQ29uZmlnID0gd2lkZ2V0SnNvbi5jb25maWcuY29sdW1uc0NvbmZpZztcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgICBgW0NhcHR1cmUgVGFibGUgJHtpbmRleCArIDF9XSBjb2x1bW5zQ29uZmlnOmAsXG4gICAgICAgICAgICAgIEpTT04uc3RyaW5naWZ5KGNvbHVtbnNDb25maWcpLFxuICAgICAgICAgICAgKTtcblxuICAgICAgICAgICAgdmlzaWJsZUZpZWxkcyA9IE9iamVjdC5lbnRyaWVzKGNvbHVtbnNDb25maWcpXG4gICAgICAgICAgICAgIC5maWx0ZXIoKFtfLCBjZmddOiBbc3RyaW5nLCBhbnldKSA9PiBjZmcudmlzaWJsZSAhPT0gZmFsc2UpXG4gICAgICAgICAgICAgIC5tYXAoKFtmaWVsZE5hbWUsIF9dKSA9PiBmaWVsZE5hbWUpO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIC8vIE3DqXRob2RlIDM6IGNvbHVtbnMgYXJyYXlcbiAgICAgICAgICBpZiAoXG4gICAgICAgICAgICB2aXNpYmxlRmllbGRzLmxlbmd0aCA9PT0gMCAmJlxuICAgICAgICAgICAgd2lkZ2V0SnNvbi5jb25maWc/LmNvbHVtbnMgJiZcbiAgICAgICAgICAgIEFycmF5LmlzQXJyYXkod2lkZ2V0SnNvbi5jb25maWcuY29sdW1ucylcbiAgICAgICAgICApIHtcbiAgICAgICAgICAgIHZpc2libGVGaWVsZHMgPSB3aWRnZXRKc29uLmNvbmZpZy5jb2x1bW5zXG4gICAgICAgICAgICAgIC5maWx0ZXIoKGM6IGFueSkgPT4gYy52aXNpYmxlICE9PSBmYWxzZSlcbiAgICAgICAgICAgICAgLm1hcCgoYzogYW55KSA9PiBjLm5hbWUgfHwgYy5maWVsZE5hbWUgfHwgYy5qaW11TmFtZSlcbiAgICAgICAgICAgICAgLmZpbHRlcihCb29sZWFuKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICAvLyBNw6l0aG9kZSA0OiB2aXNpYmxlRmllbGRzIG91IGRpc3BsYXlGaWVsZHMgZGlyZWN0XG4gICAgICAgICAgaWYgKHZpc2libGVGaWVsZHMubGVuZ3RoID09PSAwKSB7XG4gICAgICAgICAgICB2aXNpYmxlRmllbGRzID1cbiAgICAgICAgICAgICAgd2lkZ2V0SnNvbi5jb25maWc/LnZpc2libGVGaWVsZHMgfHxcbiAgICAgICAgICAgICAgd2lkZ2V0SnNvbi5jb25maWc/LmRpc3BsYXlGaWVsZHMgfHxcbiAgICAgICAgICAgICAgW107XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLy8gTcOpdGhvZGUgNTogRXh0cmFpcmUgZGVwdWlzIHVzZURhdGFTb3VyY2VzW10uZmllbGRzXG4gICAgICAgICAgaWYgKHZpc2libGVGaWVsZHMubGVuZ3RoID09PSAwICYmIHVzZURhdGFTb3VyY2VzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgIGNvbnN0IGRzRmllbGRzID0gdXNlRGF0YVNvdXJjZXNbMF0uZmllbGRzO1xuICAgICAgICAgICAgaWYgKGRzRmllbGRzICYmIEFycmF5LmlzQXJyYXkoZHNGaWVsZHMpKSB7XG4gICAgICAgICAgICAgIHZpc2libGVGaWVsZHMgPSBkc0ZpZWxkcztcbiAgICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgICAgYFtDYXB0dXJlIFRhYmxlICR7aW5kZXggKyAxfV0gQ2hhbXBzIGRlcHVpcyB1c2VEYXRhU291cmNlcy5maWVsZHM6ICR7dmlzaWJsZUZpZWxkcy5qb2luKFwiLCBcIil9YCxcbiAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG5cbiAgICAgICAgICBpZiAodmlzaWJsZUZpZWxkcy5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgICBvdXRGaWVsZHMgPSB2aXNpYmxlRmllbGRzLmpvaW4oXCIsXCIpO1xuICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgIGBbQ2FwdHVyZSBUYWJsZSAke2luZGV4ICsgMX1dIE91dCBmaWVsZHMgRklOQUw6ICR7b3V0RmllbGRzfWAsXG4gICAgICAgICAgICApO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgICAgYFtDYXB0dXJlIFRhYmxlICR7aW5kZXggKyAxfV0g4pqg77iPIEF1Y3VuZSBjb25maWcgZGUgY29sb25uZXMgdHJvdXbDqWVgLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgYFtDYXB0dXJlIFRhYmxlICR7aW5kZXggKyAxfV0gRXJyZXVyIGV4dHJhY3Rpb24gRGF0YVNvdXJjZTpgLFxuICAgICAgICBlcnIsXG4gICAgICApO1xuICAgIH1cbiAgfVxuXG4gIC8vIE3DqXRob2RlIDI6IENoZXJjaGVyIGwnVVJMIGRhbnMgbGVzIGF0dHJpYnV0cyBkYXRhLSogZHUgRE9NXG4gIGlmICghbGF5ZXJVcmwpIHtcbiAgICBjb25zdCB1cmxBdHRyID1cbiAgICAgIGVsLmdldEF0dHJpYnV0ZShcImRhdGEtbGF5ZXItdXJsXCIpIHx8XG4gICAgICBlbC5nZXRBdHRyaWJ1dGUoXCJkYXRhLXNlcnZpY2UtdXJsXCIpIHx8XG4gICAgICBlbC5xdWVyeVNlbGVjdG9yKFwiW2RhdGEtbGF5ZXItdXJsXVwiKT8uZ2V0QXR0cmlidXRlKFwiZGF0YS1sYXllci11cmxcIik7XG4gICAgaWYgKHVybEF0dHIpIHtcbiAgICAgIGxheWVyVXJsID0gdXJsQXR0cjtcbiAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICBgW0NhcHR1cmUgVGFibGUgJHtpbmRleCArIDF9XSBMYXllciBVUkwgKGZyb20gRE9NKTogJHtsYXllclVybH1gLFxuICAgICAgKTtcbiAgICB9XG4gIH1cblxuICBjb25zb2xlLmxvZyhcbiAgICBgW0NhcHR1cmUgVGFibGUgJHtpbmRleCArIDF9XSBSw6lzdWx0YXQ6ICR7aGVhZGVycy5sZW5ndGh9IGNvbG9ubmVzLCAke3Jvd3MubGVuZ3RofSBsaWduZXNgLFxuICApO1xuICBjb25zb2xlLmxvZyhcbiAgICBgW0NhcHR1cmUgVGFibGUgJHtpbmRleCArIDF9XSBIZWFkZXJzOiAke2hlYWRlcnMuc2xpY2UoMCwgNSkuam9pbihcIiB8IFwiKX0ke2hlYWRlcnMubGVuZ3RoID4gNSA/IFwiLi4uXCIgOiBcIlwifWAsXG4gICk7XG4gIGlmIChsYXllclVybCkge1xuICAgIGNvbnNvbGUubG9nKFxuICAgICAgYFtDYXB0dXJlIFRhYmxlICR7aW5kZXggKyAxfV0gTW9kZTogUXVlcnkgRmVhdHVyZSBMYXllciBkaXNwb25pYmxlYCxcbiAgICApO1xuICB9XG5cbiAgaWYgKGhlYWRlcnMubGVuZ3RoID09PSAwICYmIHJvd3MubGVuZ3RoID09PSAwKSB7XG4gICAgY29uc29sZS5sb2coYFtDYXB0dXJlIFRhYmxlICR7aW5kZXggKyAxfV0gQXVjdW5lIGRvbm7DqWUgZXh0cmFpdGVgKTtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICAvLyBGQUxMQkFDSzogc2kgYXVjdW5lIGNvbmZpZyBkZSBjb2xvbm5lcyB0cm91dsOpZSwgdXRpbGlzZXIgXCIqXCJcbiAgLy8gTkUgUEFTIHV0aWxpc2VyIGxlcyBoZWFkZXJzIERPTSBjb21tZSBvdXRGaWVsZHMgOiBsZXMgZW4tdMOqdGVzIGFmZmljaMOpc1xuICAvLyBzb250IGRlcyBsYWJlbHMgKGV4OiBcIlLDqWdpb25cIiwgXCJBbm7DqWVcIikgZXQgbm9uIGRlcyBub21zIGRlIGNoYW1wc1xuICAvLyB0ZWNobmlxdWVzIChleDogXCJub21yZWdpb25cIiwgXCJhbm5lZVwiKS4gVXRpbGlzZXIgXCIqXCIgcmV0b3VybmUgdG91cyBsZXNcbiAgLy8gY2hhbXBzIGV0IGxhaXNzZSBsZSBzZXJ2ZXVyIGZhaXJlIGxhIHPDqWxlY3Rpb24uXG4gIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICBpZiAoIW91dEZpZWxkcykge1xuICAgIG91dEZpZWxkcyA9IFwiKlwiO1xuICAgIGNvbnNvbGUubG9nKFxuICAgICAgYFtDYXB0dXJlIFRhYmxlICR7aW5kZXggKyAxfV0gb3V0RmllbGRzIGZhbGxiYWNrIOKGkiBcIipcIiAoYXVjdW5lIGNvbmZpZyBkZSBjb2xvbm5lcyB0cm91dsOpZSlgLFxuICAgICk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIHRpdGxlLFxuICAgIGhlYWRlcnMsXG4gICAgcm93cyxcbiAgICAvLyBOb3V2ZWxsZXMgcHJvcHJpw6l0w6lzIHBvdXIgcXVlcnkgZGlyZWN0ZVxuICAgIGxheWVyVXJsLFxuICAgIHdoZXJlQ2xhdXNlLFxuICAgIG91dEZpZWxkcyxcbiAgICBkYXRhU291cmNlSWQsXG4gICAgd2lkZ2V0SWQ6IHdpZGdldElkID8/IHVuZGVmaW5lZCxcbiAgfTtcbn1cblxuLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4vLyAgQ0FQVFVSRSBJTkRJQ0FURVVSU1xuLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG5cbmZ1bmN0aW9uIGV4dHJhY3RJbmRpY2F0b3JWYWx1ZShlbDogSFRNTEVsZW1lbnQpOiBDYXB0dXJlZEluZGljYXRvciB8IG51bGwge1xuICAvLyBDaGVyY2hlciBsYSB2YWxldXIgKGdyYW5kIG5vbWJyZSBhZmZpY2jDqSlcbiAgY29uc3QgdmFsdWVFbCA9IGVsLnF1ZXJ5U2VsZWN0b3IoXG4gICAgJy5pbmRpY2F0b3ItdmFsdWUsIC5udW1iZXItdmFsdWUsIFtjbGFzcyo9XCJ2YWx1ZVwiXSwgW2NsYXNzKj1cIm51bWJlclwiXScsXG4gICk7XG4gIGlmICh2YWx1ZUVsID09IG51bGwpIHJldHVybiBudWxsO1xuXG4gIGNvbnN0IHZhbHVlID0gdmFsdWVFbC50ZXh0Q29udGVudD8udHJpbSgpID8/IFwiXCI7XG4gIGlmICh2YWx1ZSA9PT0gXCJcIikgcmV0dXJuIG51bGw7XG5cbiAgLy8gVGl0cmVcbiAgY29uc3QgdGl0bGVFbCA9IGVsLnF1ZXJ5U2VsZWN0b3IoXG4gICAgJy5pbmRpY2F0b3ItdGl0bGUsIC53aWRnZXQtaGVhZGVyLCBbY2xhc3MqPVwidGl0bGVcIl0sIFtjbGFzcyo9XCJsYWJlbFwiXScsXG4gICk7XG4gIGNvbnN0IHRpdGxlID0gdGl0bGVFbD8udGV4dENvbnRlbnQ/LnRyaW0oKSA/PyBcIkluZGljYXRldXJcIjtcblxuICAvLyBUZW5kYW5jZVxuICBjb25zdCB0cmVuZEVsID0gZWwucXVlcnlTZWxlY3RvcihcbiAgICAnLmluZGljYXRvci10cmVuZCwgW2NsYXNzKj1cInRyZW5kXCJdLCBbY2xhc3MqPVwiY2hhbmdlXCJdJyxcbiAgKTtcbiAgY29uc3QgdHJlbmQgPSB0cmVuZEVsPy50ZXh0Q29udGVudD8udHJpbSgpID8/IFwiXCI7XG5cbiAgLy8gVW5pdMOpXG4gIGNvbnN0IHVuaXRlRWwgPSBlbC5xdWVyeVNlbGVjdG9yKFxuICAgICcuaW5kaWNhdG9yLXVuaXQsIFtjbGFzcyo9XCJ1bml0XCJdLCBbY2xhc3MqPVwic3VmZml4XCJdJyxcbiAgKTtcbiAgY29uc3QgdW5pdGUgPSB1bml0ZUVsPy50ZXh0Q29udGVudD8udHJpbSgpID8/IFwiXCI7XG5cbiAgcmV0dXJuIHsgdGl0bGUsIHZhbHVlLCB1bml0ZSwgdHJlbmQgfTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gY2FwdHVyZUluZGljYXRvclNjcmVlbnNob3QoXG4gIGVsOiBIVE1MRWxlbWVudCxcbiAgb3B0aW9uczogQ2FwdHVyZU9wdGlvbnMsXG4gIGluZGV4OiBudW1iZXIsXG4pOiBQcm9taXNlPENhcHR1cmVkSW1hZ2UgfCBudWxsPiB7XG4gIHRyeSB7XG4gICAgY29uc3QgaHRtbDJjYW52YXMgPSBhd2FpdCBsb2FkSHRtbDJDYW52YXMoKTtcbiAgICBjb25zdCBjYW52YXMgPSBhd2FpdCBodG1sMmNhbnZhcyhlbCwge1xuICAgICAgc2NhbGU6IG9wdGlvbnMuc2NhbGUsXG4gICAgICB1c2VDT1JTOiB0cnVlLFxuICAgICAgbG9nZ2luZzogZmFsc2UsXG4gICAgICBiYWNrZ3JvdW5kQ29sb3I6IFwiI2ZmZmZmZlwiLFxuICAgIH0pO1xuICAgIHJldHVybiB7XG4gICAgICBkYXRhOiBjYW52YXMudG9EYXRhVVJMKFwiaW1hZ2UvcG5nXCIpLFxuICAgICAgdGl0bGU6IGBJbmRpY2F0ZXVyICR7aW5kZXggKyAxfWAsXG4gICAgICB0eXBlOiBcImluZGljYXRvclwiLFxuICAgIH07XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBudWxsO1xuICB9XG59XG5cbi8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuLy8gIENBUFRVUkUgV0lER0VUUyBHw4lOw4lSSVFVRVNcbi8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuXG5hc3luYyBmdW5jdGlvbiBjYXB0dXJlR2VuZXJpY1dpZGdldChcbiAgZWw6IEhUTUxFbGVtZW50LFxuICBvcHRpb25zOiBDYXB0dXJlT3B0aW9ucyxcbiAgaW5kZXg6IG51bWJlcixcbik6IFByb21pc2U8Q2FwdHVyZWRJbWFnZSB8IG51bGw+IHtcbiAgdHJ5IHtcbiAgICBjb25zdCBodG1sMmNhbnZhcyA9IGF3YWl0IGxvYWRIdG1sMkNhbnZhcygpO1xuICAgIGNvbnN0IGNhbnZhcyA9IGF3YWl0IGh0bWwyY2FudmFzKGVsLCB7XG4gICAgICBzY2FsZTogb3B0aW9ucy5zY2FsZSxcbiAgICAgIHVzZUNPUlM6IHRydWUsXG4gICAgICBhbGxvd1RhaW50OiB0cnVlLFxuICAgICAgbG9nZ2luZzogZmFsc2UsXG4gICAgICBiYWNrZ3JvdW5kQ29sb3I6IFwiI2ZmZmZmZlwiLFxuICAgIH0pO1xuXG4gICAgLy8gUsOpY3Vww6lyZXIgbGUgdGl0cmUgZHUgd2lkZ2V0XG4gICAgY29uc3QgdGl0bGVFbCA9IGVsLnF1ZXJ5U2VsZWN0b3IoXG4gICAgICAnLndpZGdldC1oZWFkZXIsIGgzLCBoNCwgW2NsYXNzKj1cInRpdGxlXCJdJyxcbiAgICApO1xuICAgIGNvbnN0IHRpdGxlID0gdGl0bGVFbD8udGV4dENvbnRlbnQ/LnRyaW0oKSA/PyBgV2lkZ2V0ICR7aW5kZXggKyAxfWA7XG5cbiAgICByZXR1cm4ge1xuICAgICAgZGF0YTogY2FudmFzLnRvRGF0YVVSTChcImltYWdlL3BuZ1wiKSxcbiAgICAgIHRpdGxlLFxuICAgICAgdHlwZTogXCJ3aWRnZXRcIixcbiAgICB9O1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxufVxuXG4vLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbi8vICBDQVBUVVJFIEdMT0JBTEVcbi8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuXG5leHBvcnQgdHlwZSBQcm9ncmVzc0NhbGxiYWNrID0gKHN0ZXA6IHN0cmluZywgcGN0OiBudW1iZXIpID0+IHZvaWQ7XG5cbi8qKlxuICogQ2FwdHVyZSB0b3VzIGxlcyB3aWRnZXRzIHZpc2libGVzIGRhbnMgbCdhcHBsaWNhdGlvbiBFeEJcbiAqIEBwYXJhbSBvcHRpb25zIE9wdGlvbnMgZGUgY2FwdHVyZSBpbmNsdWFudCBsYSBsaXN0ZSBkZXMgd2lkZ2V0cyBzw6lsZWN0aW9ubsOpc1xuICogQHBhcmFtIG9uUHJvZ3Jlc3MgQ2FsbGJhY2sgZGUgcHJvZ3Jlc3Npb25cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGNhcHR1cmVBbGxXaWRnZXRzKFxuICBvcHRpb25zOiBDYXB0dXJlT3B0aW9ucyxcbiAgb25Qcm9ncmVzcz86IFByb2dyZXNzQ2FsbGJhY2ssXG4pOiBQcm9taXNlPENhcHR1cmVSZXN1bHQ+IHtcbiAgY29uc29sZS5sb2coXCJbQ2FwdHVyZV0g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXCIpO1xuICBjb25zb2xlLmxvZyhcIltDYXB0dXJlXSBEw6ltYXJyYWdlIGRlIGxhIGNhcHR1cmUuLi5cIik7XG4gIGNvbnNvbGUubG9nKFxuICAgIFwiW0NhcHR1cmVdIE9wdGlvbnM6XCIsXG4gICAgSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgc2NhbGU6IG9wdGlvbnMuc2NhbGUsXG4gICAgICBtYXhXaWR0aDogb3B0aW9ucy5tYXhXaWR0aCxcbiAgICAgIHNlbGVjdGlvbk1vZGU6IG9wdGlvbnMuc2VsZWN0aW9uTW9kZSxcbiAgICAgIHNlbGVjdGVkV2lkZ2V0SWRzOiBvcHRpb25zLnNlbGVjdGVkV2lkZ2V0SWRzLFxuICAgIH0pLFxuICApO1xuXG4gIGNvbnN0IHJlc3VsdDogQ2FwdHVyZVJlc3VsdCA9IHtcbiAgICBtYXBJbWFnZXM6IFtdLFxuICAgIGNoYXJ0SW1hZ2VzOiBbXSxcbiAgICB0YWJsZURhdGE6IFtdLFxuICAgIGluZGljYXRvclZhbHVlczogW10sXG4gICAgaW5kaWNhdG9yU2NyZWVuc2hvdHM6IFtdLFxuICAgIG90aGVyV2lkZ2V0czogW10sXG4gICAgbWFwRXh0ZW50OiBudWxsLFxuICAgIC8vIE5vdXZlbGxlcyBzdHJ1Y3R1cmVzIGh5YnJpZGVzXG4gICAgY2hhcnRzOiBbXSxcbiAgICBtYXBzOiBbXSxcbiAgfTtcblxuICAvLyBEw6l0ZXJtaW5lciBsZXMgSURzIGRlIHdpZGdldHMgw6AgY2FwdHVyZXJcbiAgY29uc3Qgc2VsZWN0ZWRJZHMgPVxuICAgIG9wdGlvbnMuc2VsZWN0aW9uTW9kZSA9PT0gXCJzZWxlY3RlZFwiICYmIG9wdGlvbnMuc2VsZWN0ZWRXaWRnZXRJZHM/Lmxlbmd0aFxuICAgICAgPyBvcHRpb25zLnNlbGVjdGVkV2lkZ2V0SWRzXG4gICAgICA6IHVuZGVmaW5lZDtcblxuICBjb25zb2xlLmxvZyhcIltDYXB0dXJlXSBJRHMgc8OpbGVjdGlvbm7DqXM6XCIsIHNlbGVjdGVkSWRzKTtcblxuICAvLyBEaWFnbm9zdGljIERPTVxuICBjb25zdCBhbGxXaWRnZXRFbGVtZW50cyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoXG4gICAgXCJbZGF0YS13aWRnZXRpZF0sIC5qaW11LXdpZGdldFwiLFxuICApO1xuICBjb25zb2xlLmxvZyhcbiAgICBcIltDYXB0dXJlXSBUb3RhbCDDqWzDqW1lbnRzIHdpZGdldCBkYW5zIGxlIERPTTpcIixcbiAgICBhbGxXaWRnZXRFbGVtZW50cy5sZW5ndGgsXG4gICk7XG4gIGFsbFdpZGdldEVsZW1lbnRzLmZvckVhY2goKGVsKSA9PiB7XG4gICAgY29uc3Qgd2lkID0gZWwuZ2V0QXR0cmlidXRlKFwiZGF0YS13aWRnZXRpZFwiKTtcbiAgICBjb25zdCBjbHMgPSBlbC5jbGFzc05hbWU/LnRvU3RyaW5nKCkuc3Vic3RyaW5nKDAsIDgwKTtcbiAgICBjb25zdCByZWN0ID0gZWwuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG4gICAgY29uc29sZS5sb2coXG4gICAgICBgW0NhcHR1cmVdICAgRE9NIHdpZGdldDogaWQ9JHt3aWR9LCBjbGFzcz0ke2Nsc30sIHNpemU9JHtNYXRoLnJvdW5kKHJlY3Qud2lkdGgpfXgke01hdGgucm91bmQocmVjdC5oZWlnaHQpfWAsXG4gICAgKTtcbiAgfSk7XG5cbiAgb25Qcm9ncmVzcz8uKFwiQ2hhcmdlbWVudCBkdSBtb3RldXIgZGUgY2FwdHVyZS4uLlwiLCA1KTtcbiAgYXdhaXQgbG9hZEh0bWwyQ2FudmFzKCk7XG4gIGF3YWl0IGRlbGF5KG9wdGlvbnMuZGVsYXlNcyk7XG5cbiAgLy8g4pSA4pSA4pSAIENhcnRlcyDilIDilIDilIBcbiAgb25Qcm9ncmVzcz8uKFwiQ2FwdHVyZSBkZXMgY2FydGVzLi4uXCIsIDE1KTtcbiAgY29uc3QgbWFwRWxlbWVudHMgPSBmaW5kV2lkZ2V0RWxlbWVudHMoXCJtYXBcIiwgc2VsZWN0ZWRJZHMpO1xuICBjb25zb2xlLmxvZyhcIltDYXB0dXJlXSBDYXJ0ZXMgdHJvdXbDqWVzOlwiLCBtYXBFbGVtZW50cy5sZW5ndGgpO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IG1hcEVsZW1lbnRzLmxlbmd0aDsgaSsrKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICBgW0NhcHR1cmVdICAgQ2FydGUgJHtpICsgMX06IHRhZ05hbWU9JHttYXBFbGVtZW50c1tpXS50YWdOYW1lfSwgaWQ9JHttYXBFbGVtZW50c1tpXS5pZCB8fCBcIm5vbmVcIn1gLFxuICAgICAgKTtcblxuICAgICAgLy8g4pSA4pSAIMOJdGFwZSAxIDogZXh0cmFjdGlvbiBjb25maWcgQXJjR0lTIFBybyAocHJpb3JpdGFpcmUpIOKUgOKUgFxuICAgICAgbGV0IG1hcENvbmZpZzogTWFwQ29uZmlnIHwgbnVsbCA9IG51bGw7XG4gICAgICB0cnkge1xuICAgICAgICBtYXBDb25maWcgPSBhd2FpdCBleHRyYWN0TWFwQ29uZmlnRnJvbUV4QihtYXBFbGVtZW50c1tpXSwgaSk7XG4gICAgICB9IGNhdGNoIChjb25maWdFcnIpIHtcbiAgICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAgIGBbQ2FwdHVyZV0gICDimqAgQ2FydGUgJHtpICsgMX0gZXh0cmFjdE1hcENvbmZpZyBlcnJldXI6YCxcbiAgICAgICAgICBjb25maWdFcnIsXG4gICAgICAgICk7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGhhc1NlcnZlckNvbmZpZyA9IEJvb2xlYW4oXG4gICAgICAgIG1hcENvbmZpZz8ud2ViTWFwSWQgfHxcbiAgICAgICAgKG1hcENvbmZpZz8ubGF5ZXJzICYmIG1hcENvbmZpZy5sYXllcnMubGVuZ3RoID4gMCksXG4gICAgICApO1xuXG4gICAgICAvLyDilIDilIAgw4l0YXBlIDIgOiBjYXB0dXJlIERPTSB1bmlxdWVtZW50IHNpIHBhcyBkZSBjb25maWcgc2VydmV1ciDilIDilIBcbiAgICAgIGxldCBpbWFnZTogQ2FwdHVyZWRJbWFnZSA9IHtcbiAgICAgICAgZGF0YTogXCJcIixcbiAgICAgICAgdGl0bGU6IGBDYXJ0ZSAke2kgKyAxfWAsXG4gICAgICAgIHR5cGU6IFwibWFwXCIsXG4gICAgICB9O1xuICAgICAgbGV0IGV4dGVudDogTWFwRXh0ZW50IHwgbnVsbCA9XG4gICAgICAgIChtYXBDb25maWc/LmV4dGVudCBhcyBNYXBFeHRlbnQgfCB1bmRlZmluZWQpID8/IG51bGw7XG5cbiAgICAgIGlmICghaGFzU2VydmVyQ29uZmlnKSB7XG4gICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgIGBbQ2FwdHVyZV0gICBDYXJ0ZSAke2kgKyAxfTogYXVjdW5lIGNvbmZpZyBzZXJ2ZXVyLCBjYXB0dXJlIERPTSBlbiBmYWxsYmFja2AsXG4gICAgICAgICk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgY29uc3QgY2FwdHVyZWQgPSBhd2FpdCBjYXB0dXJlTWFwV2lkZ2V0KG1hcEVsZW1lbnRzW2ldLCBvcHRpb25zLCBpKTtcbiAgICAgICAgICBpbWFnZSA9IGNhcHR1cmVkLmltYWdlO1xuICAgICAgICAgIGlmIChjYXB0dXJlZC5leHRlbnQgIT0gbnVsbCkgZXh0ZW50ID0gY2FwdHVyZWQuZXh0ZW50O1xuICAgICAgICB9IGNhdGNoIChjYXB0dXJlRXJyKSB7XG4gICAgICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAgICAgYFtDYXB0dXJlXSAgIOKaoCBDYXJ0ZSAke2kgKyAxfSBjYXB0dXJlIERPTSDDqWNob3XDqWU6YCxcbiAgICAgICAgICAgIGNhcHR1cmVFcnIsXG4gICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gTCdleHRlbnQgZXN0IGTDqWrDoCBkaXNwb25pYmxlIHZpYSBleHRyYWN0TWFwQ29uZmlnRnJvbUV4QiAoSmltdU1hcFZpZXcpXG4gICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgIGBbQ2FwdHVyZV0gICDinJMgQ2FydGUgJHtpICsgMX06IGNvbmZpZyBzZXJ2ZXVyIGRpc3BvbmlibGUgKHdlYk1hcElkPSR7bWFwQ29uZmlnPy53ZWJNYXBJZCA/PyBcIm5vblwifSwgbGF5ZXJzPSR7bWFwQ29uZmlnPy5sYXllcnM/Lmxlbmd0aCA/PyAwfSlgLFxuICAgICAgICApO1xuICAgICAgfVxuXG4gICAgICAvLyDilIDilIAgw4l0YXBlIDMgOiBjb25zdHJ1aXJlIENhcHR1cmVkTWFwIOKUgOKUgFxuICAgICAgY29uc3QgY2FwdHVyZWRNYXA6IENhcHR1cmVkTWFwID0ge1xuICAgICAgICBpbWFnZTogaW1hZ2UuZGF0YSxcbiAgICAgICAgdGl0bGU6IGltYWdlLnRpdGxlIHx8IGBDYXJ0ZSAke2kgKyAxfWAsXG4gICAgICAgIGNvbmZpZzogbWFwQ29uZmlnIHx8IHVuZGVmaW5lZCxcbiAgICAgICAgZXh0ZW50OiAoZXh0ZW50IGFzIENhcHR1cmVkTWFwW1wiZXh0ZW50XCJdKSB8fCB1bmRlZmluZWQsXG4gICAgICAgIG1vZGU6IGhhc1NlcnZlckNvbmZpZyA/IChpbWFnZS5kYXRhID8gXCJib3RoXCIgOiBcImNvbmZpZ1wiKSA6IFwiaW1hZ2VcIixcbiAgICAgIH07XG5cbiAgICAgIC8vIEFqb3V0ZXIgw6AgbGEgbm91dmVsbGUgc3RydWN0dXJlIGh5YnJpZGVcbiAgICAgIHJlc3VsdC5tYXBzPy5wdXNoKGNhcHR1cmVkTWFwKTtcblxuICAgICAgLy8gTWFpbnRlbmlyIGNvbXBhdGliaWxpdMOpIGF2ZWMgbCdhbmNpZW5uZSBzdHJ1Y3R1cmUgbWFwSW1hZ2VzXG4gICAgICBpZiAoaW1hZ2UuZGF0YSAhPT0gXCJcIikge1xuICAgICAgICByZXN1bHQubWFwSW1hZ2VzLnB1c2goaW1hZ2UpO1xuICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICBgW0NhcHR1cmVdICAg4pyTIENhcnRlICR7aSArIDF9IGNhcHR1csOpZTogaW1hZ2U9JHtpbWFnZS5kYXRhLmxlbmd0aH0gY2hhcnMsIGNvbmZpZz0ke21hcENvbmZpZyA/IFwib3VpXCIgOiBcIm5vblwifSwgbW9kZT0ke2NhcHR1cmVkTWFwLm1vZGV9YCxcbiAgICAgICAgKTtcbiAgICAgIH0gZWxzZSBpZiAoaGFzU2VydmVyQ29uZmlnKSB7XG4gICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgIGBbQ2FwdHVyZV0gICDinJMgQ2FydGUgJHtpICsgMX06IGNvbmZpZyB1bmlxdWVtZW50IChyw6lnw6luw6lyYXRpb24gc2VydmV1ciBwb3NzaWJsZSlgLFxuICAgICAgICApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc29sZS5sb2coYFtDYXB0dXJlXSAgIOKclyBDYXJ0ZSAke2kgKyAxfSDDqWNoZWMgKG5pIGltYWdlIG5pIGNvbmZpZylgKTtcbiAgICAgIH1cblxuICAgICAgaWYgKGV4dGVudCAhPSBudWxsICYmIHJlc3VsdC5tYXBFeHRlbnQgPT0gbnVsbCkge1xuICAgICAgICByZXN1bHQubWFwRXh0ZW50ID0gZXh0ZW50O1xuICAgICAgfVxuICAgIH0gY2F0Y2ggKG1hcEVycikge1xuICAgICAgY29uc29sZS5lcnJvcihgW0NhcHR1cmVdICAg4pyXIENhcnRlICR7aSArIDF9IGVycmV1ciBmYXRhbGU6YCwgbWFwRXJyKTtcbiAgICB9XG4gIH1cblxuICAvLyDilIDilIDilIAgR3JhcGhpcXVlcyAoQVBQUk9DSEUgSFlCUklERSkg4pSA4pSA4pSAXG4gIG9uUHJvZ3Jlc3M/LihcIkNhcHR1cmUgZGVzIGdyYXBoaXF1ZXMuLi5cIiwgMzUpO1xuICBjb25zdCBjaGFydEVsZW1lbnRzID0gZmluZFdpZGdldEVsZW1lbnRzKFwiY2hhcnRcIiwgc2VsZWN0ZWRJZHMpO1xuICBjb25zb2xlLmxvZyhcIltDYXB0dXJlXSBHcmFwaGlxdWVzIHRyb3V2w6lzOlwiLCBjaGFydEVsZW1lbnRzLmxlbmd0aCk7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgY2hhcnRFbGVtZW50cy5sZW5ndGg7IGkrKykge1xuICAgIHRyeSB7XG4gICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgYFtDYXB0dXJlXSAgIEdyYXBoaXF1ZSAke2kgKyAxfTogdGFnTmFtZT0ke2NoYXJ0RWxlbWVudHNbaV0udGFnTmFtZX0sIGlkPSR7Y2hhcnRFbGVtZW50c1tpXS5pZCB8fCBcIm5vbmVcIn1gLFxuICAgICAgKTtcbiAgICAgIGNvbnN0IGNoYXJ0UmVzdWx0ID0gYXdhaXQgY2FwdHVyZUNoYXJ0V2lkZ2V0KFxuICAgICAgICBjaGFydEVsZW1lbnRzW2ldLFxuICAgICAgICBvcHRpb25zLFxuICAgICAgICBpLFxuICAgICAgKTtcblxuICAgICAgLy8gTidham91dGVyIGxlIGdyYXBoaXF1ZSBxdWUgcydpbCBhIGF1IG1vaW5zIHVuZSBpbWFnZSByw6llbGxlIG91IHVuZSBjb25maWcgYXZlYyBsYXllclVybFxuICAgICAgY29uc3QgaGFzUmVhbEltYWdlID1cbiAgICAgICAgISFjaGFydFJlc3VsdC5pbWFnZSAmJiBjaGFydFJlc3VsdC5pbWFnZS5sZW5ndGggPiAxMDAwO1xuICAgICAgY29uc3QgaGFzU2VydmVyQ29uZmlnID0gISEoXG4gICAgICAgIGNoYXJ0UmVzdWx0LmNvbmZpZz8ubGF5ZXJVcmwgJiYgY2hhcnRSZXN1bHQuY29uZmlnPy5jYXRlZ29yeUZpZWxkXG4gICAgICApO1xuICAgICAgY29uc3QgaGFzTG9jYWxEYXRhID0gKGNoYXJ0UmVzdWx0LmNvbmZpZz8uZGF0YT8ubGVuZ3RoID8/IDApID4gMDtcblxuICAgICAgaWYgKCFoYXNSZWFsSW1hZ2UgJiYgIWhhc1NlcnZlckNvbmZpZyAmJiAhaGFzTG9jYWxEYXRhKSB7XG4gICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgIGBbQ2FwdHVyZV0gICDinJcgR3JhcGhpcXVlICR7aSArIDF9IGlnbm9yw6kgKG5pIGltYWdlIHZhbGlkZSwgbmkgY29uZmlnIHNlcnZldXIsIG5pIGRvbm7DqWVzKWAsXG4gICAgICAgICk7XG4gICAgICAgIC8vIE5FIFBBUyBham91dGVyIGRhbnMgcmVzdWx0LmNoYXJ0c1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gQWpvdXRlciDDoCBsYSBub3V2ZWxsZSBzdHJ1Y3R1cmUgaHlicmlkZVxuICAgICAgICByZXN1bHQuY2hhcnRzPy5wdXNoKGNoYXJ0UmVzdWx0KTtcblxuICAgICAgICAvLyBNYWludGVuaXIgY29tcGF0aWJpbGl0w6kgYXZlYyBsJ2FuY2llbm5lIHN0cnVjdHVyZSBjaGFydEltYWdlc1xuICAgICAgICBpZiAoaGFzUmVhbEltYWdlKSB7XG4gICAgICAgICAgcmVzdWx0LmNoYXJ0SW1hZ2VzLnB1c2goe1xuICAgICAgICAgICAgZGF0YTogY2hhcnRSZXN1bHQuaW1hZ2UhLFxuICAgICAgICAgICAgdGl0bGU6IGNoYXJ0UmVzdWx0LnRpdGxlLFxuICAgICAgICAgICAgdHlwZTogXCJjaGFydFwiLFxuICAgICAgICAgIH0pO1xuICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgYFtDYXB0dXJlXSAgIOKckyBHcmFwaGlxdWUgJHtpICsgMX0gY2FwdHVyw6k6IGltYWdlPSR7Y2hhcnRSZXN1bHQuaW1hZ2UhLmxlbmd0aH0gY2hhcnMsIGNvbmZpZz0ke2NoYXJ0UmVzdWx0LmNvbmZpZyA/IFwib3VpXCIgOiBcIm5vblwifSwgbW9kZT0ke2NoYXJ0UmVzdWx0Lm1vZGV9YCxcbiAgICAgICAgICApO1xuICAgICAgICB9IGVsc2UgaWYgKGNoYXJ0UmVzdWx0LmNvbmZpZykge1xuICAgICAgICAgIHJlc3VsdC5jaGFydEltYWdlcy5wdXNoKHtcbiAgICAgICAgICAgIGRhdGE6IFwiXCIsXG4gICAgICAgICAgICB0aXRsZTogY2hhcnRSZXN1bHQudGl0bGUsXG4gICAgICAgICAgICB0eXBlOiBcImNoYXJ0XCIsXG4gICAgICAgICAgfSk7XG4gICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICBgW0NhcHR1cmVdICAg4pyTIEdyYXBoaXF1ZSAke2kgKyAxfTogY29uZmlnIHVuaXF1ZW1lbnQgKHNlcmEgcsOpZ8OpbsOpcsOpIHNlcnZldXIpLCB0eXBlPSR7Y2hhcnRSZXN1bHQuY29uZmlnLmNoYXJ0VHlwZX1gLFxuICAgICAgICAgICk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGNhdGNoIChjaGFydEVycikge1xuICAgICAgY29uc29sZS5lcnJvcihcbiAgICAgICAgYFtDYXB0dXJlXSAgIOKclyBHcmFwaGlxdWUgJHtpICsgMX0gZXJyZXVyIGZhdGFsZTpgLFxuICAgICAgICBjaGFydEVycixcbiAgICAgICk7XG4gICAgfVxuICB9XG5cbiAgLy8g4pSA4pSA4pSAIEZhbGxiYWNrIGdyYXBoaXF1ZXMgOiBBcHBDb25maWcgKHdpZGdldHMgYWJzZW50cyBkdSBET00pIOKUgOKUgOKUgFxuICAvLyBEw6ljbGVuY2hlciBzaSBhdWN1biBncmFwaGlxdWUgbidhIGRlIGNvbmZpZyBzZXJ2ZXVyIGV4cGxvaXRhYmxlIChsYXllclVybCArIGNhdGVnb3J5RmllbGQpXG4gIGNvbnN0IGhhc0NoYXJ0V2l0aFNlcnZlckNvbmZpZyA9IHJlc3VsdC5jaGFydHM/LnNvbWUoXG4gICAgKGMpID0+IGMuY29uZmlnPy5sYXllclVybCAmJiBjLmNvbmZpZz8uY2F0ZWdvcnlGaWVsZCxcbiAgKTtcbiAgaWYgKCFoYXNDaGFydFdpdGhTZXJ2ZXJDb25maWcpIHtcbiAgICAvLyBWaWRlciBsZXMgw6l2ZW50dWVsbGVzIGVudHLDqWVzIHBhcmFzaXRlcyBhY2N1bXVsw6llcyBkZXB1aXMgbGUgRE9NIENTUyBmYWxsYmFja1xuICAgIGlmIChyZXN1bHQuY2hhcnRzICYmIHJlc3VsdC5jaGFydHMubGVuZ3RoID4gMCkge1xuICAgICAgY29uc29sZS5sb2coXG4gICAgICAgIGBbQ2FwdHVyZV0gUsOpaW5pdGlhbGlzYXRpb24gZGUgcmVzdWx0LmNoYXJ0cyAoJHtyZXN1bHQuY2hhcnRzLmxlbmd0aH0gZW50csOpZXMgc2FucyBjb25maWcgc2VydmV1ciB2YWxpZGUpYCxcbiAgICAgICk7XG4gICAgICByZXN1bHQuY2hhcnRzID0gW107XG4gICAgICByZXN1bHQuY2hhcnRJbWFnZXMgPSBbXTtcbiAgICB9XG4gICAgY29uc29sZS5sb2coXCJbQ2FwdHVyZV0gQXVjdW4gZ3JhcGhpcXVlIERPTSB2YWxpZGUg4oaSIGZhbGxiYWNrIEFwcENvbmZpZ1wiKTtcbiAgICB0cnkge1xuICAgICAgY29uc3QgYXBwU3RvcmUgPVxuICAgICAgICAod2luZG93IGFzIGFueSkuX2FwcFN0b3JlIHx8XG4gICAgICAgICh3aW5kb3cgYXMgYW55KS5qaW11U3RvcmUgfHxcbiAgICAgICAgKHdpbmRvdyBhcyBhbnkpLmdldEFwcFN0b3JlPy4oKTtcbiAgICAgIGNvbnN0IGFwcFN0YXRlID0gYXBwU3RvcmU/LmdldFN0YXRlPy4oKTtcbiAgICAgIGNvbnN0IGFwcENvbmZpZyA9XG4gICAgICAgIGFwcFN0YXRlPy5hcHBTdGF0ZUluQnVpbGRlcj8uYXBwQ29uZmlnIHx8IGFwcFN0YXRlPy5hcHBDb25maWc7XG5cbiAgICAgIGlmIChhcHBDb25maWc/LndpZGdldHMpIHtcbiAgICAgICAgZm9yIChjb25zdCBbd2lkZ2V0SWQsIHdpZGdldENvbmZpZ10gb2YgT2JqZWN0LmVudHJpZXMoXG4gICAgICAgICAgYXBwQ29uZmlnLndpZGdldHMsXG4gICAgICAgICkpIHtcbiAgICAgICAgICBjb25zdCB3aWRnZXQgPSB3aWRnZXRDb25maWcgYXMgYW55O1xuICAgICAgICAgIGNvbnN0IHVyaSA9ICh3aWRnZXQ/LnVyaSB8fCBcIlwiKS50b0xvd2VyQ2FzZSgpO1xuICAgICAgICAgIGlmICghdXJpLmluY2x1ZGVzKFwiY2hhcnRcIikpIGNvbnRpbnVlO1xuXG4gICAgICAgICAgLy8gUmVzcGVjdGVyIGxhIHPDqWxlY3Rpb24gZGUgbCd1dGlsaXNhdGV1ciA6XG4gICAgICAgICAgLy8gc2kgc2VsZWN0ZWRJZHMgZXN0IGTDqWZpbmksIG4naW5jbHVyZSBxdWUgbGVzIHdpZGdldHMgc8OpbGVjdGlvbm7DqXNcbiAgICAgICAgICBpZiAoc2VsZWN0ZWRJZHMgIT0gbnVsbCAmJiAhc2VsZWN0ZWRJZHMuaW5jbHVkZXMod2lkZ2V0SWQpKSB7XG4gICAgICAgICAgICBjb25zb2xlLmxvZyhgW0NhcHR1cmVdICAgR3JhcGhpcXVlIEFwcENvbmZpZyAnJHt3aWRnZXRJZH0nIGlnbm9yw6kgKG5vbiBzw6lsZWN0aW9ubsOpIHBhciBsJ3V0aWxpc2F0ZXVyKWApO1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgY29uc3Qgd2ViQ2hhcnQgPSB3aWRnZXQ/LmNvbmZpZz8ud2ViQ2hhcnQgfHwge307XG4gICAgICAgICAgY29uc3QgZmlyc3RTZXJpZXMgPSAod2ViQ2hhcnQuc2VyaWVzIHx8IFtdKVswXSB8fCB7fTtcbiAgICAgICAgICBjb25zdCByYXdDaGFydFR5cGUgPSBmaXJzdFNlcmllcy50eXBlIHx8IHdlYkNoYXJ0LnR5cGUgfHwgXCJiYXJcIjtcbiAgICAgICAgICBjb25zdCBjYXRlZ29yeUZpZWxkID1cbiAgICAgICAgICAgIGZpcnN0U2VyaWVzLnggfHxcbiAgICAgICAgICAgIGZpcnN0U2VyaWVzLnhGaWVsZCB8fFxuICAgICAgICAgICAgZmlyc3RTZXJpZXMuY2F0ZWdvcnlGaWVsZCB8fFxuICAgICAgICAgICAgXCJcIjtcbiAgICAgICAgICBjb25zdCB2YWx1ZUZpZWxkID1cbiAgICAgICAgICAgIGZpcnN0U2VyaWVzLnkgfHwgZmlyc3RTZXJpZXMueUZpZWxkIHx8IGZpcnN0U2VyaWVzLnZhbHVlRmllbGQgfHwgXCJcIjtcblxuICAgICAgICAgIC8vIFLDqXNvdWRyZSBsYXllclVybCB2aWEgdXNlRGF0YVNvdXJjZXNcbiAgICAgICAgICAvLyBMZXMgZGF0YXNvdXJjZXMgRXhCIHV0aWxpc2VudCBkZXMgSURzIGNvbXBvc2l0ZXMgKGV4OiBcImRhdGFTb3VyY2VfMjMtMTljYjkxZGRhMjktbGF5ZXItNS1kYXRhVmlld18xXCIpXG4gICAgICAgICAgLy8gbWFpcyBhcHBDb25maWcuZGF0YVNvdXJjZXMgbidhIHF1ZSBsZXMgSURzIHJvb3QgKFwiZGF0YVNvdXJjZV8yM1wiKSBhdmVjIGNoaWxkRGF0YVNvdXJjZUpzb25zXG4gICAgICAgICAgbGV0IGxheWVyVXJsID0gXCJcIjtcbiAgICAgICAgICBsZXQgd2hlcmVDbGF1c2UgPSBcIlwiO1xuICAgICAgICAgIGNvbnN0IHVzZURTID0gd2lkZ2V0Py51c2VEYXRhU291cmNlcyB8fCBbXTtcbiAgICAgICAgICBmb3IgKGNvbnN0IHVzZWREcyBvZiB1c2VEUykge1xuICAgICAgICAgICAgY29uc3QgZHNJZCA9IHVzZWREcz8uZGF0YVNvdXJjZUlkIHx8IHVzZWREcz8uaWQ7XG4gICAgICAgICAgICBpZiAoIWRzSWQpIGNvbnRpbnVlO1xuXG4gICAgICAgICAgICAvLyBNw6l0aG9kZSAxOiBJRCBkaXJlY3QgZGFucyBkYXRhU291cmNlcyAoY2FzIHNpbXBsZSlcbiAgICAgICAgICAgIGNvbnN0IGRzQ29uZmlnID0gKGFwcENvbmZpZy5kYXRhU291cmNlcyB8fCB7fSlbZHNJZF0gYXMgYW55O1xuICAgICAgICAgICAgaWYgKGRzQ29uZmlnPy51cmwpIHtcbiAgICAgICAgICAgICAgbGF5ZXJVcmwgPSBkc0NvbmZpZy51cmw7XG4gICAgICAgICAgICAgIGlmIChkc0NvbmZpZy5sYXllcklkICE9PSB1bmRlZmluZWQgJiYgIS9cXC9cXGQrJC8udGVzdChsYXllclVybCkpIHtcbiAgICAgICAgICAgICAgICBsYXllclVybCArPSBgLyR7ZHNDb25maWcubGF5ZXJJZH1gO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAvLyBNw6l0aG9kZSAyOiBDaGVyY2hlciBkYW5zIGNoaWxkRGF0YVNvdXJjZUpzb25zIGR1IHJvb3QgZGF0YXNvdXJjZVxuICAgICAgICAgICAgLy8gSUQgY29tcG9zaXRlOiBcImRhdGFTb3VyY2VfMjMtMTljYjkxZGRhMjktbGF5ZXItNVstZGF0YVZpZXdfTl1cIlxuICAgICAgICAgICAgY29uc3Qgcm9vdERzSWQgPSB1c2VkRHM/LnJvb3REYXRhU291cmNlSWQ7XG4gICAgICAgICAgICBjb25zdCBtYWluRHNJZCA9IHVzZWREcz8ubWFpbkRhdGFTb3VyY2VJZCB8fCBkc0lkLnJlcGxhY2UoLy1kYXRhVmlld19cXHcrJC8sIFwiXCIpO1xuICAgICAgICAgICAgaWYgKHJvb3REc0lkICYmIG1haW5Ec0lkKSB7XG4gICAgICAgICAgICAgIGNvbnN0IHJvb3REc0NvbmZpZyA9IChhcHBDb25maWcuZGF0YVNvdXJjZXMgfHwge30pW3Jvb3REc0lkXSBhcyBhbnk7XG4gICAgICAgICAgICAgIGlmIChyb290RHNDb25maWc/LmNoaWxkRGF0YVNvdXJjZUpzb25zKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgY2hpbGRLZXkgPSBtYWluRHNJZC5zdGFydHNXaXRoKHJvb3REc0lkICsgXCItXCIpXG4gICAgICAgICAgICAgICAgICA/IG1haW5Ec0lkLnNsaWNlKHJvb3REc0lkLmxlbmd0aCArIDEpXG4gICAgICAgICAgICAgICAgICA6IG1haW5Ec0lkO1xuICAgICAgICAgICAgICAgIGNvbnN0IGNoaWxkQ29uZmlnID0gcm9vdERzQ29uZmlnLmNoaWxkRGF0YVNvdXJjZUpzb25zW2NoaWxkS2V5XSBhcyBhbnk7XG4gICAgICAgICAgICAgICAgaWYgKGNoaWxkQ29uZmlnPy51cmwpIHtcbiAgICAgICAgICAgICAgICAgIGxheWVyVXJsID0gY2hpbGRDb25maWcudXJsO1xuICAgICAgICAgICAgICAgICAgaWYgKGNoaWxkQ29uZmlnLmxheWVySWQgIT09IHVuZGVmaW5lZCAmJiAhL1xcL1xcZCskLy50ZXN0KGxheWVyVXJsKSkge1xuICAgICAgICAgICAgICAgICAgICBsYXllclVybCArPSBgLyR7Y2hpbGRDb25maWcubGF5ZXJJZH1gO1xuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgLy8gRXh0cmFpcmUgYXVzc2kgbGUgV0hFUkUgZHUgZGF0YVZpZXcgc2kgYXBwbGljYWJsZVxuICAgICAgICAgICAgICAgICAgY29uc3QgZHZJZCA9IHVzZWREcz8uZGF0YVZpZXdJZDtcbiAgICAgICAgICAgICAgICAgIGlmIChkdklkICYmIGNoaWxkQ29uZmlnLmRhdGFWaWV3cz8uW2R2SWRdPy53aGVyZT8uc3FsKSB7XG4gICAgICAgICAgICAgICAgICAgIHdoZXJlQ2xhdXNlID0gY2hpbGRDb25maWcuZGF0YVZpZXdzW2R2SWRdLndoZXJlLnNxbDtcbiAgICAgICAgICAgICAgICAgIH0gZWxzZSBpZiAoY2hpbGRDb25maWcucXVlcnk/LndoZXJlPy5zcWwpIHtcbiAgICAgICAgICAgICAgICAgICAgd2hlcmVDbGF1c2UgPSBjaGlsZENvbmZpZy5xdWVyeS53aGVyZS5zcWw7XG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhgW0NhcHR1cmVdICAgbGF5ZXJVcmwgcsOpc29sdSB2aWEgY2hpbGREYXRhU291cmNlSnNvbnM6ICR7bGF5ZXJVcmwuc2xpY2UoMCwgODApfWApO1xuICAgICAgICAgICAgICAgICAgaWYgKHdoZXJlQ2xhdXNlKSBjb25zb2xlLmxvZyhgW0NhcHR1cmVdICAgd2hlcmVDbGF1c2U6ICR7d2hlcmVDbGF1c2Uuc2xpY2UoMCwgODApfWApO1xuICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLy8g4pSA4pSAIFdIRVJFIHJ1bnRpbWUgdmlhIERhdGFTb3VyY2VNYW5hZ2VyIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuICAgICAgICAgIC8vIEFwcGVsIGlkZW50aXF1ZSDDoCBsYSBtw6l0aG9kZSB1dGlsaXPDqWUgcG91ciBsZXMgdGFibGVzLlxuICAgICAgICAgIC8vIGdldEZpbHRlckZyb21EYXRhU291cmNlIGxpdCBnZXRDdXJyZW50UXVlcnlQYXJhbXMoKSBzdXIgbGUgRFMgYWN0aWZcbiAgICAgICAgICAvLyDihpIgaW5jbHV0IGxlIGZpbHRyZSBkYXRhLXZpZXcgRVQgbGVzIGZpbHRyZXMgcnVudGltZSAod2lkZ2V0IGZpbHRyZSxcbiAgICAgICAgICAvLyAgIGlkaW5kaWNhdGV1ciwgbm9taW5kaWNhdGV1ciwgZXRjLikgYWN0dWVsbGVtZW50IGFwcGxpcXXDqXMgZGFucyBFeEIuXG4gICAgICAgICAgY29uc3QgY2hhcnREc0lkID0gKHVzZURTWzBdPy5kYXRhU291cmNlSWQgfHwgdXNlRFNbMF0/LmlkKSBhcyBzdHJpbmc7XG4gICAgICAgICAgbGV0IHJ1bnRpbWVXaGVyZSA9IGNoYXJ0RHNJZFxuICAgICAgICAgICAgPyBnZXRGaWx0ZXJGcm9tRGF0YVNvdXJjZShjaGFydERzSWQsIHdpZGdldElkKVxuICAgICAgICAgICAgOiBcIlwiO1xuICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgYFtDYXB0dXJlXSAgIFtDaGFydCBXSEVSRV0gZHNJZD0ke2NoYXJ0RHNJZH0gcnVudGltZVdoZXJlPSR7KHJ1bnRpbWVXaGVyZSB8fCBcIlwiKS5zbGljZSgwLCAxMDApfWAsXG4gICAgICAgICAgKTtcblxuICAgICAgICAgIC8vIFNpIGxlIHJ1bnRpbWUgcmVudm9pZSBcIjE9MVwiIChEUyBub24gZW5jb3JlIGluc3RhbmNpw6kpLCBjb25zdHJ1aXJlXG4gICAgICAgICAgLy8gbGUgV0hFUkUgZGVwdWlzIGwnYXBwQ29uZmlnIHN0YXRpcXVlIChkYXRhVmlldyArIHdpZGdldCBmaWx0cmUpLlxuICAgICAgICAgIGlmICghcnVudGltZVdoZXJlIHx8IHJ1bnRpbWVXaGVyZSA9PT0gXCIxPTFcIikge1xuICAgICAgICAgICAgcnVudGltZVdoZXJlID0gd2hlcmVDbGF1c2UgfHwgXCJcIjtcbiAgICAgICAgICAgIGlmICh3aGVyZUNsYXVzZSkge1xuICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgICAgICBgW0NhcHR1cmVdICAgW0NoYXJ0IFdIRVJFXSBmYWxsYmFjayBkYXRhVmlldzogJHt3aGVyZUNsYXVzZS5zbGljZSgwLCA4MCl9YCxcbiAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgLy8g4pSA4pSAIENoZXJjaGVyIGxlIGZpbHRyZSB3aWRnZXQgKHNxbEV4cHJPYmouc3FsKSBxdWkgY2libGUgY2UgRFMg4pSA4pSAXG4gICAgICAgICAgICAvLyBMZXMgY2hhcnRzIG5vbi1pbnN0YW5jacOpcyAocGFnZXMgbWFzcXXDqWVzKSBuJ29udCBwYXMgZ2V0Q3VycmVudFF1ZXJ5UGFyYW1zIDtcbiAgICAgICAgICAgIC8vIGxldXIgZmlsdHJlIG5vbWluZGljYXRldXIgZXN0IHN0b2Nrw6kgZGFucyBsZSB3aWRnZXQgRmlsdHJlIGRlIGwnYXBwQ29uZmlnLlxuICAgICAgICAgICAgaWYgKGNoYXJ0RHNJZCAmJiBhcHBDb25maWc/LndpZGdldHMpIHtcbiAgICAgICAgICAgICAgZm9yIChjb25zdCBbLCBmd1Jhd10gb2YgT2JqZWN0LmVudHJpZXMoYXBwQ29uZmlnLndpZGdldHMpKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgZncgPSBmd1JhdyBhcyBhbnk7XG4gICAgICAgICAgICAgICAgaWYgKCEoZnc/LnVyaSB8fCBcIlwiKS50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKFwiZmlsdGVyXCIpKSBjb250aW51ZTtcbiAgICAgICAgICAgICAgICBmb3IgKGNvbnN0IGl0ZW0gb2YgKGZ3Py5jb25maWc/LmZpbHRlckl0ZW1zIHx8IFtdKSkge1xuICAgICAgICAgICAgICAgICAgY29uc3QgbWF0Y2hEcyA9IChpdGVtPy51c2VEYXRhU291cmNlcyB8fCBbXSkuZmluZChcbiAgICAgICAgICAgICAgICAgICAgKGRzOiBhbnkpID0+IGRzPy5kYXRhU291cmNlSWQgPT09IGNoYXJ0RHNJZCxcbiAgICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgICBpZiAoIW1hdGNoRHMpIGNvbnRpbnVlO1xuICAgICAgICAgICAgICAgICAgLy8gc3FsRXhwck9iaiAoZmlsdHJlIFNJTkdMRSkgb3Ugc3FsRXhwck9iakZvckdyb3VwIChmaWx0cmUgR1JPVVApXG4gICAgICAgICAgICAgICAgICBjb25zdCBmaWx0ZXJTcWw6IHN0cmluZyA9XG4gICAgICAgICAgICAgICAgICAgIGl0ZW0/LnNxbEV4cHJPYmo/LnNxbCB8fFxuICAgICAgICAgICAgICAgICAgICAoaXRlbT8uc3FsRXhwck9iakZvckdyb3VwIHx8IFtdKS5maW5kKFxuICAgICAgICAgICAgICAgICAgICAgIChnOiBhbnkpID0+IGc/LmRhdGFTb3VyY2VJZCA9PT0gY2hhcnREc0lkICYmIGc/LmNsYXVzZSxcbiAgICAgICAgICAgICAgICAgICAgKT8uY2xhdXNlPy5zcWwgfHxcbiAgICAgICAgICAgICAgICAgICAgXCJcIjtcbiAgICAgICAgICAgICAgICAgIGlmIChmaWx0ZXJTcWwgJiYgZmlsdGVyU3FsICE9PSBcIjE9MVwiKSB7XG4gICAgICAgICAgICAgICAgICAgIHJ1bnRpbWVXaGVyZSA9IHJ1bnRpbWVXaGVyZVxuICAgICAgICAgICAgICAgICAgICAgID8gYCgke3J1bnRpbWVXaGVyZX0pIEFORCAoJHtmaWx0ZXJTcWx9KWBcbiAgICAgICAgICAgICAgICAgICAgICA6IGZpbHRlclNxbDtcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgICAgICAgICAgYFtDYXB0dXJlXSAgIFtDaGFydCBXSEVSRV0gZmlsdHJlIHdpZGdldCBzdGF0aXF1ZTogJHtmaWx0ZXJTcWwuc2xpY2UoMCwgMTAwKX1gLFxuICAgICAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgYnJlYWs7IC8vIHVuIHNldWwgZmlsdHJlIHBhciBjaGFydCBEU1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cblxuICAgICAgICAgIC8vIFdIRVJFIHByb3ByZSBhdSB3aWRnZXQgY2hhcnQgKHNxbEV4cHJlc3Npb24sIGZpbHRlciwgZXRjLilcbiAgICAgICAgICBjb25zdCBjaGFydFdoZXJlOiBzdHJpbmcgPVxuICAgICAgICAgICAgd2ViQ2hhcnQ/LmRhdGFTZXQ/LnF1ZXJ5Py53aGVyZSB8fFxuICAgICAgICAgICAgd2ViQ2hhcnQ/LnF1ZXJ5Py53aGVyZSB8fFxuICAgICAgICAgICAgKHdpZGdldD8uY29uZmlnIGFzIGFueSk/LmZpbHRlcj8ud2hlcmUgfHxcbiAgICAgICAgICAgICh3aWRnZXQ/LmNvbmZpZyBhcyBhbnkpPy5maWx0ZXI/LnNxbCB8fFxuICAgICAgICAgICAgKHdpZGdldD8uY29uZmlnIGFzIGFueSk/LnNxbEV4cHJlc3Npb24/LnNxbCB8fFxuICAgICAgICAgICAgKHdpZGdldD8uY29uZmlnIGFzIGFueSk/LnNxbEV4cHJlc3Npb24gfHxcbiAgICAgICAgICAgIFwiXCI7XG4gICAgICAgICAgaWYgKGNoYXJ0V2hlcmUpIHtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKGBbQ2FwdHVyZV0gICBbQ2hhcnQgV0hFUkVdIGNoYXJ0V2hlcmU6ICR7Y2hhcnRXaGVyZS5zbGljZSgwLCA4MCl9YCk7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLy8gQ29tYmluZXIgOiBydW50aW1lV2hlcmUgY29udGllbnQgZMOpasOgIGRhdGFWaWV3ICsgcnVudGltZSArIGZpbHRyZSBzdGF0aXF1ZS5cbiAgICAgICAgICBjb25zdCB3aGVyZVBhcnRzOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgICAgIGlmIChydW50aW1lV2hlcmUgJiYgcnVudGltZVdoZXJlICE9PSBcIjE9MVwiKSB3aGVyZVBhcnRzLnB1c2gocnVudGltZVdoZXJlKTtcbiAgICAgICAgICBpZiAoY2hhcnRXaGVyZSAmJiBjaGFydFdoZXJlICE9PSBcIjE9MVwiICYmICFydW50aW1lV2hlcmU/LmluY2x1ZGVzKGNoYXJ0V2hlcmUpKSB7XG4gICAgICAgICAgICB3aGVyZVBhcnRzLnB1c2goY2hhcnRXaGVyZSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGNvbnN0IGNvbWJpbmVkV2hlcmUgPSB3aGVyZVBhcnRzLmxlbmd0aCA+IDAgPyB3aGVyZVBhcnRzLmpvaW4oXCIgQU5EIFwiKSA6IHVuZGVmaW5lZDtcbiAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgIGBbQ2FwdHVyZV0gICBbQ2hhcnQgV0hFUkVdIEZJTkFMOiAkeyhjb21iaW5lZFdoZXJlIHx8IFwiMT0xXCIpLnNsaWNlKDAsIDEyMCl9YCxcbiAgICAgICAgICApO1xuXG4gICAgICAgICAgLy8g4pSA4pSAIFRpdHJlIGR5bmFtaXF1ZSDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbiAgICAgICAgICAvLyBFeEIgc3RvY2tlIGxlIHRpdHJlIGR1IGNoYXJ0IGRhbnMgd2ViQ2hhcnQudGl0bGUgcXVpIHBldXQgw6p0cmUgOlxuICAgICAgICAgIC8vICAgLSBzdHJpbmc6IFwibW9uIHRpdHJlXCJcbiAgICAgICAgICAvLyAgIC0gb2JqZXQgRXhCOiB7IHR5cGU6XCJjaGFydFRleHRcIiwgY29udGVudDp7IHRleHQ6XCJtb24gdGl0cmVcIiB9IH1cbiAgICAgICAgICAvLyAgIC0gb2JqZXQgc2ltcGxlOiB7IHRleHQ6XCJtb24gdGl0cmVcIiB9XG4gICAgICAgICAgLy8gUHJpb3JpdMOpOiB0aXRyZSB3ZWJDaGFydCA+IGxhYmVsIHdpZGdldCBFeEIgPiB3aWRnZXRJZFxuICAgICAgICAgIGNvbnN0IHdlYkNoYXJ0VGl0bGU6IHN0cmluZyA9XG4gICAgICAgICAgICB3ZWJDaGFydD8udGl0bGU/LmNvbnRlbnQ/LnRleHQgfHwgICAvLyBmb3JtYXQgRXhCIHYxLjE3K1xuICAgICAgICAgICAgd2ViQ2hhcnQ/LnRpdGxlPy50ZXh0IHx8ICAgICAgICAgICAgIC8vIGZvcm1hdCBzaW1wbGlmacOpXG4gICAgICAgICAgICAodHlwZW9mIHdlYkNoYXJ0Py50aXRsZSA9PT0gXCJzdHJpbmdcIiA/IHdlYkNoYXJ0LnRpdGxlIDogXCJcIikgfHxcbiAgICAgICAgICAgIFwiXCI7XG4gICAgICAgICAgLy8gUHJpb3JpdMOpOiBjdXN0b21UaXRsZSAoc2Fpc2kgZGFucyBzZXR0aW5ncykgPiB3ZWJDaGFydC50aXRsZSA+IHdpZGdldC5sYWJlbCA+IHdpZGdldElkXG4gICAgICAgICAgY29uc3QgY3VzdG9tVGl0bGVFbnRyeSA9IG9wdGlvbnMuc2VsZWN0ZWRXaWRnZXRzPy5maW5kKFxuICAgICAgICAgICAgKHN3OiBhbnkpID0+IHN3LndpZGdldElkID09PSB3aWRnZXRJZCxcbiAgICAgICAgICApO1xuICAgICAgICAgIGNvbnN0IGNoYXJ0VGl0bGUgPVxuICAgICAgICAgICAgY3VzdG9tVGl0bGVFbnRyeT8uY3VzdG9tVGl0bGU/LnRyaW0oKSB8fFxuICAgICAgICAgICAgd2ViQ2hhcnRUaXRsZS50cmltKCkgfHxcbiAgICAgICAgICAgIHdpZGdldD8ubGFiZWwgfHxcbiAgICAgICAgICAgIHdpZGdldElkO1xuICAgICAgICAgIGNvbnNvbGUubG9nKGBbQ2FwdHVyZV0gICBbQ2hhcnQgVElUUkVdIFwiJHtjaGFydFRpdGxlfVwiIChzb3VyY2U6ICR7d2ViQ2hhcnRUaXRsZSA/IFwid2ViQ2hhcnQudGl0bGVcIiA6IFwid2lkZ2V0LmxhYmVsXCJ9KWApO1xuICAgICAgICAgIGNvbnN0IGNvbmZpZzogQ2hhcnRDb25maWcgPSB7XG4gICAgICAgICAgICBjaGFydFR5cGU6IG1hcEV4QkNoYXJ0VHlwZShyYXdDaGFydFR5cGUpLFxuICAgICAgICAgICAgdGl0bGU6IGNoYXJ0VGl0bGUsXG4gICAgICAgICAgICBkYXRhOiBbXSxcbiAgICAgICAgICAgIHhBeGlzTGFiZWw6IGNhdGVnb3J5RmllbGQsXG4gICAgICAgICAgICB5QXhpc0xhYmVsOiB2YWx1ZUZpZWxkLFxuICAgICAgICAgICAgbGF5ZXJVcmwsXG4gICAgICAgICAgICBjYXRlZ29yeUZpZWxkLFxuICAgICAgICAgICAgdmFsdWVGaWVsZCxcbiAgICAgICAgICAgIHdoZXJlQ2xhdXNlOiBjb21iaW5lZFdoZXJlLFxuICAgICAgICAgIH07XG5cbiAgICAgICAgICByZXN1bHQuY2hhcnRzPy5wdXNoKHsgdGl0bGU6IGNoYXJ0VGl0bGUsIGNvbmZpZywgbW9kZTogXCJjb25maWdcIiB9KTtcbiAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgIGBbQ2FwdHVyZV0gICDinJMgQ2hhcnQgQXBwQ29uZmlnOiBcIiR7Y2hhcnRUaXRsZX1cIiB0eXBlPSR7Y29uZmlnLmNoYXJ0VHlwZX0gbGF5ZXJVcmw9JHtsYXllclVybD8uc2xpY2UoMCwgNjApfSB3aGVyZT0ke3doZXJlQ2xhdXNlPy5zbGljZSgwLCA0MCkgfHwgXCJhdWN1bmVcIn1gLFxuICAgICAgICAgICk7XG4gICAgICAgIH1cbiAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgXCJbQ2FwdHVyZV0gQ2hhcnRzIEFwcENvbmZpZyB0cm91dsOpczpcIixcbiAgICAgICAgICByZXN1bHQuY2hhcnRzPy5sZW5ndGggfHwgMCxcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIGNvbnNvbGUud2FybihcIltDYXB0dXJlXSBGYWxsYmFjayBBcHBDb25maWcgY2hhcnRzIGVycmV1cjpcIiwgZXJyKTtcbiAgICB9XG4gIH1cblxuICAvLyDilIDilIDilIAgVGFibGVhdXgg4pSA4pSA4pSAXG4gIG9uUHJvZ3Jlc3M/LihcIkV4dHJhY3Rpb24gZGVzIHRhYmxlYXV4Li4uXCIsIDU1KTtcbiAgY29uc3QgdGFibGVFbGVtZW50cyA9IGZpbmRXaWRnZXRFbGVtZW50cyhcInRhYmxlXCIsIHNlbGVjdGVkSWRzKTtcbiAgY29uc29sZS5sb2coXCJbQ2FwdHVyZV0gVGFibGVhdXggdHJvdXbDqXM6XCIsIHRhYmxlRWxlbWVudHMubGVuZ3RoKTtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCB0YWJsZUVsZW1lbnRzLmxlbmd0aDsgaSsrKSB7XG4gICAgY29uc3QgdGFibGVEYXRhID0gZXh0cmFjdFRhYmxlRGF0YSh0YWJsZUVsZW1lbnRzW2ldLCBpKTtcbiAgICBpZiAodGFibGVEYXRhICE9IG51bGwpIHtcbiAgICAgIHJlc3VsdC50YWJsZURhdGEucHVzaCh0YWJsZURhdGEpO1xuICAgICAgY29uc29sZS5sb2coXG4gICAgICAgIGBbQ2FwdHVyZV0gICDinJMgVGFibGVhdSAke2kgKyAxfTogJHt0YWJsZURhdGEuaGVhZGVycy5sZW5ndGh9IGNvbG9ubmVzLCAke3RhYmxlRGF0YS5yb3dzLmxlbmd0aH0gbGlnbmVzYCxcbiAgICAgICk7XG4gICAgfVxuICB9XG5cbiAgLy8g4pSA4pSA4pSAIEZhbGxiYWNrIHRhYmxlYXV4IDogQXBwQ29uZmlnICh3aWRnZXRzIGFic2VudHMgZHUgRE9NKSDilIDilIDilIBcbiAgLy8gRklYOiBkw6ljbGVuY2hlciBsZSBmYWxsYmFjayBzaTpcbiAgLy8gICAoYSkgYXVjdW5lIHRhYmxlIHRyb3V2w6llIGRhbnMgbGUgRE9NLCBPVVxuICAvLyAgIChiKSBjZXJ0YWluZXMgdGFibGVzIHPDqWxlY3Rpb25uw6llcyBzb250IGFic2VudGVzIGR1IERPTVxuICB7XG4gICAgLy8gQ29sbGVjdGVyIGxlcyB3aWRnZXQgSURzIGTDqWrDoCBjYXB0dXLDqXMgZGVwdWlzIGxlIERPTVxuICAgIGNvbnN0IGNhcHR1cmVkV2lkZ2V0SWRzID0gbmV3IFNldDxzdHJpbmc+KFxuICAgICAgdGFibGVFbGVtZW50c1xuICAgICAgICAubWFwKChlbCkgPT4gZ2V0V2lkZ2V0SWRGcm9tRWxlbWVudChlbCkpXG4gICAgICAgIC5maWx0ZXIoQm9vbGVhbikgYXMgc3RyaW5nW10sXG4gICAgKTtcblxuICAgIC8vIENhbGN1bGVyIGxlcyBJRHMgc8OpbGVjdGlvbm7DqXMgZGUgdHlwZSB0YWJsZSBxdWkgbWFucXVlbnRcbiAgICBsZXQgbWlzc2luZ1NlbGVjdGVkSWRzOiBzdHJpbmdbXSB8IHVuZGVmaW5lZDtcbiAgICBpZiAoc2VsZWN0ZWRJZHMgJiYgc2VsZWN0ZWRJZHMubGVuZ3RoID4gMCkge1xuICAgICAgbWlzc2luZ1NlbGVjdGVkSWRzID0gc2VsZWN0ZWRJZHMuZmlsdGVyKFxuICAgICAgICAoaWQpID0+ICFjYXB0dXJlZFdpZGdldElkcy5oYXMoaWQpLFxuICAgICAgKTtcbiAgICAgIGlmIChtaXNzaW5nU2VsZWN0ZWRJZHMubGVuZ3RoID4gMCkge1xuICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICBgW0NhcHR1cmVdICR7bWlzc2luZ1NlbGVjdGVkSWRzLmxlbmd0aH0gdGFibGUocykgc8OpbGVjdGlvbm7DqWUocykgYWJzZW50ZShzKSBkdSBET006ICR7bWlzc2luZ1NlbGVjdGVkSWRzLmpvaW4oXCIsIFwiKX1gLFxuICAgICAgICApO1xuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IG5lZWRGYWxsYmFjayA9XG4gICAgICByZXN1bHQudGFibGVEYXRhLmxlbmd0aCA9PT0gMCB8fFxuICAgICAgKG1pc3NpbmdTZWxlY3RlZElkcyAmJiBtaXNzaW5nU2VsZWN0ZWRJZHMubGVuZ3RoID4gMCk7XG5cbiAgICBpZiAobmVlZEZhbGxiYWNrKSB7XG4gICAgICBjb25zdCByZWFzb24gPVxuICAgICAgICByZXN1bHQudGFibGVEYXRhLmxlbmd0aCA9PT0gMFxuICAgICAgICAgID8gXCJBdWN1biB0YWJsZWF1IERPTVwiXG4gICAgICAgICAgOiBgJHttaXNzaW5nU2VsZWN0ZWRJZHMhLmxlbmd0aH0gdGFibGUocykgc8OpbGVjdGlvbm7DqWUocykgYWJzZW50ZShzKSBkdSBET01gO1xuICAgICAgY29uc29sZS5sb2coXG4gICAgICAgIGBbQ2FwdHVyZV0gJHtyZWFzb259IOKGkiBmYWxsYmFjayBBcHBDb25maWcgZ2V0QWxsVGFibGVEYXRhU291cmNlcygpYCxcbiAgICAgICk7XG4gICAgICB0cnkge1xuICAgICAgICAvLyBQYXNzZXIgbGVzIElEcyBtYW5xdWFudHMgcG91ciBuZSByw6ljdXDDqXJlciBxdWUgbGVzIHRhYmxlcyBjb25jZXJuw6llc1xuICAgICAgICBjb25zdCBkc0luZm9zID0gZ2V0QWxsVGFibGVEYXRhU291cmNlcyhcbiAgICAgICAgICBtaXNzaW5nU2VsZWN0ZWRJZHMgJiYgbWlzc2luZ1NlbGVjdGVkSWRzLmxlbmd0aCA+IDBcbiAgICAgICAgICAgID8gbWlzc2luZ1NlbGVjdGVkSWRzXG4gICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgKTtcbiAgICAgICAgY29uc29sZS5sb2coXCJbQ2FwdHVyZV0gQXBwQ29uZmlnIHRhYmxlcyB0cm91dsOpZXM6XCIsIGRzSW5mb3MubGVuZ3RoKTtcbiAgICAgICAgZm9yIChjb25zdCBkc0luZm8gb2YgZHNJbmZvcykge1xuICAgICAgICAgIHJlc3VsdC50YWJsZURhdGEucHVzaCh7XG4gICAgICAgICAgICB0aXRsZTogZHNJbmZvLmxheWVyVGl0bGUgfHwgXCJUYWJsZWF1XCIsXG4gICAgICAgICAgICBoZWFkZXJzOiBbXSxcbiAgICAgICAgICAgIHJvd3M6IFtdLFxuICAgICAgICAgICAgbGF5ZXJVcmw6IGRzSW5mby5sYXllclVybCxcbiAgICAgICAgICAgIHdoZXJlQ2xhdXNlOiBkc0luZm8ud2hlcmVDbGF1c2UgfHwgXCIxPTFcIixcbiAgICAgICAgICAgIGRhdGFTb3VyY2VJZDogZHNJbmZvLmRhdGFTb3VyY2VJZCxcbiAgICAgICAgICAgIHdpZGdldElkOiBkc0luZm8ud2lkZ2V0SWQsXG4gICAgICAgICAgICBvdXRGaWVsZHM6IFwiKlwiLFxuICAgICAgICAgIH0pO1xuICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgYFtDYXB0dXJlXSAgIOKckyBUYWJsZSBBcHBDb25maWc6IFwiJHtkc0luZm8ubGF5ZXJUaXRsZX1cIiDihpIgJHtkc0luZm8ubGF5ZXJVcmw/LnNsaWNlKDAsIDYwKX1gLFxuICAgICAgICAgICk7XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICBjb25zb2xlLndhcm4oXCJbQ2FwdHVyZV0gRmFsbGJhY2sgQXBwQ29uZmlnIHRhYmxlcyBlcnJldXI6XCIsIGVycik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgLy8g4pSA4pSA4pSAIEluZGljYXRldXJzIOKUgOKUgOKUgFxuICBvblByb2dyZXNzPy4oXCJDYXB0dXJlIGRlcyBpbmRpY2F0ZXVycy4uLlwiLCA3MCk7XG4gIGNvbnN0IGluZGljYXRvckVsZW1lbnRzID0gZmluZFdpZGdldEVsZW1lbnRzKFwiaW5kaWNhdG9yXCIsIHNlbGVjdGVkSWRzKTtcbiAgY29uc29sZS5sb2coXCJbQ2FwdHVyZV0gSW5kaWNhdGV1cnMgdHJvdXbDqXM6XCIsIGluZGljYXRvckVsZW1lbnRzLmxlbmd0aCk7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgaW5kaWNhdG9yRWxlbWVudHMubGVuZ3RoOyBpKyspIHtcbiAgICBjb25zdCBlbCA9IGluZGljYXRvckVsZW1lbnRzW2ldO1xuXG4gICAgLy8gRXh0cmFpcmUgbGEgdmFsZXVyXG4gICAgY29uc3QgaW5kVmFsdWUgPSBleHRyYWN0SW5kaWNhdG9yVmFsdWUoZWwpO1xuICAgIGlmIChpbmRWYWx1ZSAhPSBudWxsKSB7XG4gICAgICByZXN1bHQuaW5kaWNhdG9yVmFsdWVzLnB1c2goaW5kVmFsdWUpO1xuICAgICAgY29uc29sZS5sb2coXG4gICAgICAgIGBbQ2FwdHVyZV0gICDinJMgSW5kaWNhdGV1ciAke2kgKyAxfTogXCIke2luZFZhbHVlLnRpdGxlfVwiID0gJHtpbmRWYWx1ZS52YWx1ZX1gLFxuICAgICAgKTtcbiAgICB9XG5cbiAgICAvLyBTY3JlZW5zaG90XG4gICAgY29uc3Qgc2NyZWVuc2hvdCA9IGF3YWl0IGNhcHR1cmVJbmRpY2F0b3JTY3JlZW5zaG90KGVsLCBvcHRpb25zLCBpKTtcbiAgICBpZiAoc2NyZWVuc2hvdCAhPSBudWxsKSB7XG4gICAgICByZXN1bHQuaW5kaWNhdG9yU2NyZWVuc2hvdHMucHVzaChzY3JlZW5zaG90KTtcbiAgICB9XG4gIH1cblxuICAvLyDilIDilIDilIAgQXV0cmVzIHdpZGdldHMg4pSA4pSA4pSAXG4gIG9uUHJvZ3Jlc3M/LihcIkNhcHR1cmUgZGVzIGF1dHJlcyB3aWRnZXRzLi4uXCIsIDg1KTtcbiAgY29uc3QgYWxsS25vd24gPSBuZXcgU2V0PEhUTUxFbGVtZW50PihbXG4gICAgLi4ubWFwRWxlbWVudHMsXG4gICAgLi4uY2hhcnRFbGVtZW50cyxcbiAgICAuLi50YWJsZUVsZW1lbnRzLFxuICAgIC4uLmluZGljYXRvckVsZW1lbnRzLFxuICBdKTtcblxuICBjb25zdCBhbGxXaWRnZXRzID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oXG4gICAgXCJbZGF0YS13aWRnZXRpZF0sIC5qaW11LXdpZGdldFwiLFxuICApO1xuICBjb25zb2xlLmxvZyhcIltDYXB0dXJlXSBUb3RhbCB3aWRnZXRzIERPTTpcIiwgYWxsV2lkZ2V0cy5sZW5ndGgpO1xuICBsZXQgb3RoZXJJZHggPSAwO1xuICBmb3IgKGNvbnN0IHcgb2YgYWxsV2lkZ2V0cykge1xuICAgIGlmICghYWxsS25vd24uaGFzKHcpKSB7XG4gICAgICAvLyBTaSBtb2RlIHPDqWxlY3Rpb24sIHbDqXJpZmllciBxdWUgY2Ugd2lkZ2V0IGVzdCBkYW5zIGxhIGxpc3RlXG4gICAgICBpZiAoc2VsZWN0ZWRJZHMgIT0gbnVsbCAmJiBzZWxlY3RlZElkcy5sZW5ndGggPiAwKSB7XG4gICAgICAgIGNvbnN0IHdpZGdldElkID0gZ2V0V2lkZ2V0SWRGcm9tRWxlbWVudCh3KTtcbiAgICAgICAgaWYgKHdpZGdldElkID09IG51bGwgfHwgIXNlbGVjdGVkSWRzLmluY2x1ZGVzKHdpZGdldElkKSkge1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHJlY3QgPSB3LmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICAgICAgaWYgKHJlY3Qud2lkdGggPiA1MCAmJiByZWN0LmhlaWdodCA+IDUwKSB7XG4gICAgICAgIGNvbnN0IGltZyA9IGF3YWl0IGNhcHR1cmVHZW5lcmljV2lkZ2V0KHcsIG9wdGlvbnMsIG90aGVySWR4KTtcbiAgICAgICAgaWYgKGltZyAhPSBudWxsKSB7XG4gICAgICAgICAgcmVzdWx0Lm90aGVyV2lkZ2V0cy5wdXNoKGltZyk7XG4gICAgICAgICAgb3RoZXJJZHgrKztcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIG9uUHJvZ3Jlc3M/LihcIkNhcHR1cmUgdGVybWluw6llXCIsIDEwMCk7XG5cbiAgLy8gUsOpc3Vtw6kgZGUgbGEgY2FwdHVyZVxuICBjb25zb2xlLmxvZyhcIltDYXB0dXJlXSDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcIik7XG4gIGNvbnNvbGUubG9nKFwiW0NhcHR1cmVdIFLDiVNVTcOJIENBUFRVUkU6XCIpO1xuICBjb25zb2xlLmxvZyhcIltDYXB0dXJlXSAgIC0gbWFwSW1hZ2VzOlwiLCByZXN1bHQubWFwSW1hZ2VzLmxlbmd0aCk7XG4gIGNvbnNvbGUubG9nKFwiW0NhcHR1cmVdICAgLSBtYXBzIChhdmVjIGNvbmZpZyk6XCIsIHJlc3VsdC5tYXBzPy5sZW5ndGggfHwgMCk7XG4gIGNvbnNvbGUubG9nKFwiW0NhcHR1cmVdICAgLSBjaGFydEltYWdlczpcIiwgcmVzdWx0LmNoYXJ0SW1hZ2VzLmxlbmd0aCk7XG4gIGNvbnNvbGUubG9nKFxuICAgIFwiW0NhcHR1cmVdICAgLSBjaGFydHMgKGF2ZWMgY29uZmlnKTpcIixcbiAgICByZXN1bHQuY2hhcnRzPy5sZW5ndGggfHwgMCxcbiAgKTtcbiAgY29uc29sZS5sb2coXCJbQ2FwdHVyZV0gICAtIHRhYmxlRGF0YTpcIiwgcmVzdWx0LnRhYmxlRGF0YS5sZW5ndGgpO1xuICBjb25zb2xlLmxvZyhcIltDYXB0dXJlXSAgIC0gaW5kaWNhdG9yVmFsdWVzOlwiLCByZXN1bHQuaW5kaWNhdG9yVmFsdWVzLmxlbmd0aCk7XG4gIGNvbnNvbGUubG9nKFxuICAgIFwiW0NhcHR1cmVdICAgLSBpbmRpY2F0b3JTY3JlZW5zaG90czpcIixcbiAgICByZXN1bHQuaW5kaWNhdG9yU2NyZWVuc2hvdHMubGVuZ3RoLFxuICApO1xuICBjb25zb2xlLmxvZyhcIltDYXB0dXJlXSAgIC0gb3RoZXJXaWRnZXRzOlwiLCByZXN1bHQub3RoZXJXaWRnZXRzLmxlbmd0aCk7XG4gIGNvbnNvbGUubG9nKFxuICAgIFwiW0NhcHR1cmVdICAgLSBtYXBFeHRlbnQ6XCIsXG4gICAgcmVzdWx0Lm1hcEV4dGVudCAhPSBudWxsID8gXCJPS1wiIDogXCJudWxsXCIsXG4gICk7XG5cbiAgLy8gRMOpdGFpbHMgZGVzIGNvbmZpZ3MgZXh0cmFpdGVzXG4gIGlmIChyZXN1bHQubWFwcyAmJiByZXN1bHQubWFwcy5sZW5ndGggPiAwKSB7XG4gICAgY29uc29sZS5sb2coXCJbQ2FwdHVyZV0gICBNYXBzIGNvbmZpZ3M6XCIpO1xuICAgIHJlc3VsdC5tYXBzLmZvckVhY2goKG0sIGkpID0+IHtcbiAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICBgW0NhcHR1cmVdICAgICAke2kgKyAxfS4gJHttLnRpdGxlfTogbW9kZT0ke20ubW9kZX0sIGNvbmZpZz0ke20uY29uZmlnID8gXCJvdWlcIiA6IFwibm9uXCJ9YCxcbiAgICAgICk7XG4gICAgfSk7XG4gIH1cbiAgaWYgKHJlc3VsdC5jaGFydHMgJiYgcmVzdWx0LmNoYXJ0cy5sZW5ndGggPiAwKSB7XG4gICAgY29uc29sZS5sb2coXCJbQ2FwdHVyZV0gICBDaGFydHMgY29uZmlnczpcIik7XG4gICAgcmVzdWx0LmNoYXJ0cy5mb3JFYWNoKChjLCBpKSA9PiB7XG4gICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgYFtDYXB0dXJlXSAgICAgJHtpICsgMX0uICR7Yy50aXRsZX06IG1vZGU9JHtjLm1vZGV9LCB0eXBlPSR7Yy5jb25maWc/LmNoYXJ0VHlwZSB8fCBcInVua25vd25cIn1gLFxuICAgICAgKTtcbiAgICB9KTtcbiAgfVxuXG4gIGNvbnNvbGUubG9nKFwiW0NhcHR1cmVdIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFwiKTtcblxuICByZXR1cm4gcmVzdWx0O1xufVxuXG4vKipcbiAqIENhcHR1cmUgdW5pcXVlbWVudCB1biB3aWRnZXQgcGFyIHNvbiBJRFxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gY2FwdHVyZVNpbmdsZVdpZGdldChcbiAgd2lkZ2V0SWQ6IHN0cmluZyxcbiAgb3B0aW9uczogQ2FwdHVyZU9wdGlvbnMsXG4pOiBQcm9taXNlPENhcHR1cmVkSW1hZ2UgfCBudWxsPiB7XG4gIGNvbnN0IGVsID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcjxIVE1MRWxlbWVudD4oXG4gICAgYFtkYXRhLXdpZGdldGlkPVwiJHt3aWRnZXRJZH1cIl1gLFxuICApO1xuICBpZiAoZWwgPT0gbnVsbCkgcmV0dXJuIG51bGw7XG5cbiAgcmV0dXJuIGF3YWl0IGNhcHR1cmVHZW5lcmljV2lkZ2V0KGVsLCBvcHRpb25zLCAwKTtcbn1cbiIsIi8qKlxuICogZGF0YS1zb3VyY2UtaGVscGVyLnRzXG4gKiBWRVJTSU9OOiAyLjAgLSBTdXBwb3J0IERhdGFTb3VyY2UgY29tcG9zaXRlIGV0IGRlYnVnIGFtw6lsaW9yw6lcbiAqXG4gKiBVdGlsaXRhaXJlcyBwb3VyIGxhIGdlc3Rpb24gZHluYW1pcXVlIGRlcyBEYXRhU291cmNlcyBldCB0b2tlbnMgZGFucyBFeEIuXG4gKiBQZXJtZXQgZGUgcsOpY3Vww6lyZXIgYXV0b21hdGlxdWVtZW50OlxuICogICAtIExlcyBVUkxzIGRlcyBGZWF0dXJlIExheWVycyBkZXB1aXMgbGVzIHdpZGdldHMgVGFibGVcbiAqICAgLSBMZSB0b2tlbiBkJ2F1dGhlbnRpZmljYXRpb24gZGUgbCd1dGlsaXNhdGV1ciBjb25uZWN0w6lcbiAqXG4gKiBOb3RlOiBMZXMgaW1wb3J0cyBqaW11LWNvcmUgc29udCByw6lzb2x1cyBhdSBydW50aW1lIHBhciBFeEJcbiAqL1xuXG4vLyBAdHMtaWdub3JlIC0gTW9kdWxlIGRpc3BvbmlibGUgYXUgcnVudGltZSBFeEJcbmltcG9ydCB7IERhdGFTb3VyY2VNYW5hZ2VyLCBTZXNzaW9uTWFuYWdlciwgZ2V0QXBwU3RvcmUgfSBmcm9tIFwiamltdS1jb3JlXCI7XG5cbi8vIE1ldHRyZSDDoCB0cnVlIHVuaXF1ZW1lbnQgcG91ciBkw6lib2d1ZXIgZW4gZMOpdmVsb3BwZW1lbnRcbmNvbnN0IERFQlVHID0gdHJ1ZTtcblxuLyoqXG4gKiBJbmZvcm1hdGlvbiBleHRyYWl0ZSBkJ3VuIERhdGFTb3VyY2VcbiAqL1xuZXhwb3J0IGludGVyZmFjZSBEYXRhU291cmNlSW5mbyB7XG4gIGRhdGFTb3VyY2VJZDogc3RyaW5nO1xuICBsYXllclVybDogc3RyaW5nO1xuICBsYXllclRpdGxlPzogc3RyaW5nO1xuICB3aGVyZUNsYXVzZT86IHN0cmluZztcbiAgdG9rZW4/OiBzdHJpbmc7XG4gIHdpZGdldElkPzogc3RyaW5nOyAvLyBJRCBkdSB3aWRnZXQgRXhCIHNvdXJjZVxufVxuXG4vKipcbiAqIFLDqWN1cMOocmUgbGUgdG9rZW4gZCdhdXRoZW50aWZpY2F0aW9uIGRlIGwndXRpbGlzYXRldXIgY29ubmVjdMOpLlxuICogRXNzYWllIHBsdXNpZXVycyBtw6l0aG9kZXMgcG91ciBvYnRlbmlyIGxlIHRva2VuIHZhbGlkZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldEF1dGhUb2tlbigpOiBQcm9taXNlPHN0cmluZz4ge1xuICBsZXQgdG9rZW4gPSBcIlwiO1xuXG4gIC8vIE3DqXRob2RlIDE6IFNlc3Npb25NYW5hZ2VyIChwcmluY2lwYWwpXG4gIHRyeSB7XG4gICAgY29uc3Qgc2Vzc2lvbk1hbmFnZXIgPSBTZXNzaW9uTWFuYWdlci5nZXRJbnN0YW5jZSgpO1xuICAgIGNvbnN0IHNlc3Npb24gPSBzZXNzaW9uTWFuYWdlcj8uZ2V0TWFpblNlc3Npb24/LigpO1xuICAgIGlmIChzZXNzaW9uPy50b2tlbikge1xuICAgICAgdG9rZW4gPSBzZXNzaW9uLnRva2VuO1xuICAgICAgREVCVUcgJiZcbiAgICAgICAgY29uc29sZS5sb2coXCJbRGF0YVNvdXJjZUhlbHBlcl0gVG9rZW4gcsOpY3Vww6lyw6kgdmlhIFNlc3Npb25NYW5hZ2VyXCIpO1xuICAgICAgcmV0dXJuIHRva2VuO1xuICAgIH1cbiAgfSBjYXRjaCAoZSkge1xuICAgIERFQlVHICYmXG4gICAgICBjb25zb2xlLmxvZyhcIltEYXRhU291cmNlSGVscGVyXSBTZXNzaW9uTWFuYWdlciBub24gZGlzcG9uaWJsZTpcIiwgZSk7XG4gIH1cblxuICAvLyBNw6l0aG9kZSAyOiBQb3J0YWxVc2VyIGRlcHVpcyBsZSBzdG9yZSBSZWR1eFxuICB0cnkge1xuICAgIGNvbnN0IHN0YXRlID0gZ2V0QXBwU3RvcmUoKS5nZXRTdGF0ZSgpO1xuICAgIGNvbnN0IHBvcnRhbFVzZXIgPSBzdGF0ZT8ucG9ydGFsVXNlcjtcbiAgICBpZiAocG9ydGFsVXNlcj8udG9rZW4pIHtcbiAgICAgIHRva2VuID0gcG9ydGFsVXNlci50b2tlbjtcbiAgICAgIERFQlVHICYmIGNvbnNvbGUubG9nKFwiW0RhdGFTb3VyY2VIZWxwZXJdIFRva2VuIHLDqWN1cMOpcsOpIHZpYSBwb3J0YWxVc2VyXCIpO1xuICAgICAgcmV0dXJuIHRva2VuO1xuICAgIH1cbiAgfSBjYXRjaCAoZSkge1xuICAgIERFQlVHICYmIGNvbnNvbGUubG9nKFwiW0RhdGFTb3VyY2VIZWxwZXJdIFN0b3JlIG5vbiBkaXNwb25pYmxlOlwiLCBlKTtcbiAgfVxuXG4gIC8vIE3DqXRob2RlIDM6IENyZWRlbnRpYWwgbWFuYWdlciAoZXNyaS1sb2FkZXIpXG4gIHRyeSB7XG4gICAgY29uc3QgZXNyaUlkID0gKHdpbmRvdyBhcyBhbnkpLnJlcXVpcmU/LihcImVzcmkvaWRlbnRpdHkvSWRlbnRpdHlNYW5hZ2VyXCIpO1xuICAgIGlmIChlc3JpSWQpIHtcbiAgICAgIGNvbnN0IGNyZWRlbnRpYWxzID0gZXNyaUlkLmNyZWRlbnRpYWxzIHx8IFtdO1xuICAgICAgZm9yIChjb25zdCBjcmVkIG9mIGNyZWRlbnRpYWxzKSB7XG4gICAgICAgIGlmIChjcmVkLnRva2VuKSB7XG4gICAgICAgICAgdG9rZW4gPSBjcmVkLnRva2VuO1xuICAgICAgICAgIERFQlVHICYmXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgICAgXCJbRGF0YVNvdXJjZUhlbHBlcl0gVG9rZW4gcsOpY3Vww6lyw6kgdmlhIElkZW50aXR5TWFuYWdlclwiLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICByZXR1cm4gdG9rZW47XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICBERUJVRyAmJlxuICAgICAgY29uc29sZS5sb2coXCJbRGF0YVNvdXJjZUhlbHBlcl0gSWRlbnRpdHlNYW5hZ2VyIG5vbiBkaXNwb25pYmxlOlwiLCBlKTtcbiAgfVxuXG4gIC8vIE3DqXRob2RlIDQ6IENoZXJjaGVyIGRhbnMgbGUgRE9NICh0b2tlbiBwYXJmb2lzIHN0b2Nrw6kgZGFucyBkYXRhLWF0dHJpYnV0ZXMpXG4gIHRyeSB7XG4gICAgY29uc3QgdG9rZW5FbCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCJbZGF0YS10b2tlbl1cIik7XG4gICAgaWYgKHRva2VuRWwpIHtcbiAgICAgIHRva2VuID0gdG9rZW5FbC5nZXRBdHRyaWJ1dGUoXCJkYXRhLXRva2VuXCIpIHx8IFwiXCI7XG4gICAgICBpZiAodG9rZW4pIHtcbiAgICAgICAgREVCVUcgJiYgY29uc29sZS5sb2coXCJbRGF0YVNvdXJjZUhlbHBlcl0gVG9rZW4gcsOpY3Vww6lyw6kgdmlhIERPTVwiKTtcbiAgICAgICAgcmV0dXJuIHRva2VuO1xuICAgICAgfVxuICAgIH1cbiAgfSBjYXRjaCAoZSkge1xuICAgIC8vIElnbm9yZVxuICB9XG5cbiAgLy8gTcOpdGhvZGUgNTogd2luZG93Ll9lc3JpQ3JlZGVudGlhbCBvdSBzaW1pbGFpcmVcbiAgdHJ5IHtcbiAgICBjb25zdCB3aW4gPSB3aW5kb3cgYXMgYW55O1xuICAgIGNvbnN0IHBvc3NpYmxlVG9rZW5zID0gW1xuICAgICAgd2luLl9lc3JpVG9rZW4sXG4gICAgICB3aW4uX19BUkNHSVNfVE9LRU5fXyxcbiAgICAgIHdpbi5lc3JpVG9rZW4sXG4gICAgICB3aW4ucG9ydGFsVG9rZW4sXG4gICAgXTtcbiAgICBmb3IgKGNvbnN0IHQgb2YgcG9zc2libGVUb2tlbnMpIHtcbiAgICAgIGlmICh0ICYmIHR5cGVvZiB0ID09PSBcInN0cmluZ1wiKSB7XG4gICAgICAgIHRva2VuID0gdDtcbiAgICAgICAgREVCVUcgJiZcbiAgICAgICAgICBjb25zb2xlLmxvZyhcIltEYXRhU291cmNlSGVscGVyXSBUb2tlbiByw6ljdXDDqXLDqSB2aWEgd2luZG93IGdsb2JhbFwiKTtcbiAgICAgICAgcmV0dXJuIHRva2VuO1xuICAgICAgfVxuICAgIH1cbiAgfSBjYXRjaCAoZSkge1xuICAgIC8vIElnbm9yZVxuICB9XG5cbiAgY29uc29sZS53YXJuKFwiW0RhdGFTb3VyY2VIZWxwZXJdIEF1Y3VuIHRva2VuIHRyb3V2w6lcIik7XG4gIHJldHVybiB0b2tlbjtcbn1cblxuLyoqXG4gKiBGb25jdGlvbiBkZSBkw6lib2dhZ2U6IGFmZmljaGUgdG91dGUgbGEgY29uZmlnIGQndW4gd2lkZ2V0IFRhYmxlIGV0IHNvbiBEYXRhU291cmNlXG4gKiBVdGlsZSBwb3VyIHRyb3V2ZXIgb8O5IGxlIGZpbHRyZSBlc3Qgc3RvY2vDqVxuICovXG5leHBvcnQgZnVuY3Rpb24gZGVidWdUYWJsZVdpZGdldENvbmZpZyh3aWRnZXRJZDogc3RyaW5nKSB7XG4gIGlmICghREVCVUcpIHJldHVybjtcbiAgdHJ5IHtcbiAgICBjb25zdCBzdGF0ZSA9IGdldEFwcFN0b3JlKCkuZ2V0U3RhdGUoKTtcbiAgICBjb25zdCBhcHBDb25maWcgPSBzdGF0ZT8uYXBwU3RhdGVJbkJ1aWxkZXI/LmFwcENvbmZpZyB8fCBzdGF0ZT8uYXBwQ29uZmlnO1xuXG4gICAgaWYgKCFhcHBDb25maWcpIHtcbiAgICAgIERFQlVHICYmIGNvbnNvbGUubG9nKFwiW0RFQlVHXSBBcHBDb25maWcgbm9uIHRyb3V2w6lcIik7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3Qgd2lkZ2V0Q29uZmlnID0gYXBwQ29uZmlnLndpZGdldHM/Llt3aWRnZXRJZF07XG4gICAgaWYgKCF3aWRnZXRDb25maWcpIHtcbiAgICAgIERFQlVHICYmIGNvbnNvbGUubG9nKGBbREVCVUddIFdpZGdldCAke3dpZGdldElkfSBub24gdHJvdXbDqWApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIERFQlVHICYmXG4gICAgICBjb25zb2xlLmxvZyhcIuKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFwiKTtcbiAgICBERUJVRyAmJlxuICAgICAgY29uc29sZS5sb2coXG4gICAgICAgIGBbREVCVUcgVEFCTEVdIENvbmZpZ3VyYXRpb24gY29tcGzDqHRlIGR1IHdpZGdldDogJHt3aWRnZXRJZH1gLFxuICAgICAgKTtcbiAgICBERUJVRyAmJlxuICAgICAgY29uc29sZS5sb2coXCLilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcIik7XG5cbiAgICBjb25zdCB3Q29uZmlnID0gd2lkZ2V0Q29uZmlnIGFzIGFueTtcbiAgICBERUJVRyAmJlxuICAgICAgY29uc29sZS5sb2coXCJbREVCVUcgVEFCTEVdIFdpZGdldCBDb25maWcga2V5czpcIiwgT2JqZWN0LmtleXMod0NvbmZpZykpO1xuICAgIERFQlVHICYmXG4gICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgXCJbREVCVUcgVEFCTEVdIFdpZGdldCBDb25maWcuY29uZmlnIGtleXM6XCIsXG4gICAgICAgIE9iamVjdC5rZXlzKHdDb25maWcuY29uZmlnIHx8IHt9KSxcbiAgICAgICk7XG5cbiAgICAvLyBBZmZpY2hlciBzcMOpY2lmaXF1ZW1lbnQgbGVzIGNvbmZpZ3VyYXRpb25zIGRlIGNvbG9ubmVzXG4gICAgREVCVUcgJiYgY29uc29sZS5sb2coXCJbREVCVUcgVEFCTEVdIOKVkOKVkOKVkCBDT0xPTk5FUyDilZDilZDilZBcIik7XG5cbiAgICAvLyBNw4lUSE9ERSBQUklOQ0lQQUxFOiBsYXllcnNDb25maWcgKHN0cnVjdHVyZSByw6llbGxlIHdpZGdldCBUYWJsZSBFeEIpXG4gICAgaWYgKHdDb25maWcuY29uZmlnPy5sYXllcnNDb25maWcpIHtcbiAgICAgIERFQlVHICYmXG4gICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgIFwiW0RFQlVHIFRBQkxFXSBsYXllcnNDb25maWcgdHJvdXbDqSwgY2zDqXM6XCIsXG4gICAgICAgICAgT2JqZWN0LmtleXMod0NvbmZpZy5jb25maWcubGF5ZXJzQ29uZmlnKSxcbiAgICAgICAgKTtcbiAgICAgIGZvciAoY29uc3QgW2RzSWQsIGxheWVyQ2ZnXSBvZiBPYmplY3QuZW50cmllcyhcbiAgICAgICAgd0NvbmZpZy5jb25maWcubGF5ZXJzQ29uZmlnLFxuICAgICAgKSkge1xuICAgICAgICBERUJVRyAmJlxuICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgYFtERUJVRyBUQUJMRV0gbGF5ZXJzQ29uZmlnWyR7ZHNJZH1dOmAsXG4gICAgICAgICAgICBKU09OLnN0cmluZ2lmeShsYXllckNmZywgbnVsbCwgMiksXG4gICAgICAgICAgKTtcbiAgICAgICAgaWYgKChsYXllckNmZyBhcyBhbnkpPy50YWJsZUZpZWxkcykge1xuICAgICAgICAgIERFQlVHICYmXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgICAgYFtERUJVRyBUQUJMRV0gLT4gdGFibGVGaWVsZHM6ICR7KGxheWVyQ2ZnIGFzIGFueSkudGFibGVGaWVsZHMubGVuZ3RofSBjaGFtcHNgLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICBjb25zdCB2aXNpYmxlQ29scyA9IChsYXllckNmZyBhcyBhbnkpLnRhYmxlRmllbGRzXG4gICAgICAgICAgICAuZmlsdGVyKChmOiBhbnkpID0+IGYudmlzaWJsZSA9PT0gdHJ1ZSlcbiAgICAgICAgICAgIC5tYXAoKGY6IGFueSkgPT4gZi5qaW11TmFtZSB8fCBmLm5hbWUpO1xuICAgICAgICAgIERFQlVHICYmXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgICAgYFtERUJVRyBUQUJMRV0gLT4gQ29sb25uZXMgdmlzaWJsZXM6ICR7dmlzaWJsZUNvbHMuam9pbihcIiwgXCIpfWAsXG4gICAgICAgICAgICApO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHdDb25maWcuY29uZmlnPy50YWJsZUZpZWxkcykge1xuICAgICAgREVCVUcgJiZcbiAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgXCJbREVCVUcgVEFCTEVdIHRhYmxlRmllbGRzOlwiLFxuICAgICAgICAgIEpTT04uc3RyaW5naWZ5KHdDb25maWcuY29uZmlnLnRhYmxlRmllbGRzLCBudWxsLCAyKSxcbiAgICAgICAgKTtcbiAgICB9XG4gICAgaWYgKHdDb25maWcuY29uZmlnPy5jb2x1bW5zKSB7XG4gICAgICBERUJVRyAmJlxuICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICBcIltERUJVRyBUQUJMRV0gY29sdW1uczpcIixcbiAgICAgICAgICBKU09OLnN0cmluZ2lmeSh3Q29uZmlnLmNvbmZpZy5jb2x1bW5zLCBudWxsLCAyKSxcbiAgICAgICAgKTtcbiAgICB9XG4gICAgaWYgKHdDb25maWcuY29uZmlnPy5jb2x1bW5zQ29uZmlnKSB7XG4gICAgICBERUJVRyAmJlxuICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICBcIltERUJVRyBUQUJMRV0gY29sdW1uc0NvbmZpZzpcIixcbiAgICAgICAgICBKU09OLnN0cmluZ2lmeSh3Q29uZmlnLmNvbmZpZy5jb2x1bW5zQ29uZmlnLCBudWxsLCAyKSxcbiAgICAgICAgKTtcbiAgICB9XG4gICAgaWYgKHdDb25maWcuY29uZmlnPy52aXNpYmxlRmllbGRzKSB7XG4gICAgICBERUJVRyAmJlxuICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICBcIltERUJVRyBUQUJMRV0gdmlzaWJsZUZpZWxkczpcIixcbiAgICAgICAgICB3Q29uZmlnLmNvbmZpZy52aXNpYmxlRmllbGRzLFxuICAgICAgICApO1xuICAgIH1cbiAgICBpZiAod0NvbmZpZy5jb25maWc/LmRpc3BsYXlGaWVsZHMpIHtcbiAgICAgIERFQlVHICYmXG4gICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgIFwiW0RFQlVHIFRBQkxFXSBkaXNwbGF5RmllbGRzOlwiLFxuICAgICAgICAgIHdDb25maWcuY29uZmlnLmRpc3BsYXlGaWVsZHMsXG4gICAgICAgICk7XG4gICAgfVxuXG4gICAgREVCVUcgJiZcbiAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICBcIltERUJVRyBUQUJMRV0gV2lkZ2V0IENvbmZpZyBGVUxMOlwiLFxuICAgICAgICBKU09OLnN0cmluZ2lmeSh3aWRnZXRDb25maWcsIG51bGwsIDIpLFxuICAgICAgKTtcblxuICAgIC8vIEFmZmljaGVyIGxlcyBEYXRhU291cmNlcyB1dGlsaXPDqXNcbiAgICBjb25zdCB1c2VEYXRhU291cmNlcyA9ICh3aWRnZXRDb25maWcgYXMgYW55KS51c2VEYXRhU291cmNlcyB8fCBbXTtcbiAgICBERUJVRyAmJiBjb25zb2xlLmxvZyhcIltERUJVRyBUQUJMRV0g4pWQ4pWQ4pWQIFVTRSBEQVRBIFNPVVJDRVMg4pWQ4pWQ4pWQXCIpO1xuICAgIGZvciAoY29uc3QgdWRzIG9mIHVzZURhdGFTb3VyY2VzKSB7XG4gICAgICBjb25zdCBkc0lkID0gdWRzLmRhdGFTb3VyY2VJZCB8fCB1ZHMuaWQ7XG4gICAgICBERUJVRyAmJiBjb25zb2xlLmxvZyhgW0RFQlVHIFRBQkxFXSBEYXRhU291cmNlIHV0aWxpc8OpOiAke2RzSWR9YCk7XG4gICAgICBERUJVRyAmJlxuICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICBcIltERUJVRyBUQUJMRV0gVXNlRGF0YVNvdXJjZSBlbnRyeTpcIixcbiAgICAgICAgICBKU09OLnN0cmluZ2lmeSh1ZHMsIG51bGwsIDIpLFxuICAgICAgICApO1xuXG4gICAgICAvLyBJbXBvcnRhbnQ6IHbDqXJpZmllciBsZXMgY2hhbXBzIGNvbmZpZ3Vyw6lzXG4gICAgICBpZiAodWRzLmZpZWxkcykge1xuICAgICAgICBERUJVRyAmJlxuICAgICAgICAgIGNvbnNvbGUubG9nKFwiW0RFQlVHIFRBQkxFXSB1c2VEYXRhU291cmNlcy5maWVsZHM6XCIsIHVkcy5maWVsZHMpO1xuICAgICAgfVxuICAgICAgaWYgKHVkcy51c2VGaWVsZHNJbkRhdGFTb3VyY2UpIHtcbiAgICAgICAgREVCVUcgJiZcbiAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgIFwiW0RFQlVHIFRBQkxFXSB1c2VGaWVsZHNJbkRhdGFTb3VyY2U6XCIsXG4gICAgICAgICAgICB1ZHMudXNlRmllbGRzSW5EYXRhU291cmNlLFxuICAgICAgICAgICk7XG4gICAgICB9XG5cbiAgICAgIC8vIFBhcnNlciBsZSBEYXRhU291cmNlIElEIGNvbXBvc2l0ZVxuICAgICAgY29uc3QgZHNJZFBhcnRzID0gZHNJZC5zcGxpdChcIi1cIik7XG4gICAgICBsZXQgcGFyZW50RHNJZCA9IGRzSWQ7XG4gICAgICBsZXQgdmlld0lkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcblxuICAgICAgaWYgKGRzSWRQYXJ0cy5sZW5ndGggPj0gMiAmJiBkc0lkUGFydHNbMF0uc3RhcnRzV2l0aChcImRhdGFTb3VyY2VfXCIpKSB7XG4gICAgICAgIHBhcmVudERzSWQgPSBkc0lkUGFydHNbMF07XG4gICAgICAgIHZpZXdJZCA9IGRzSWRQYXJ0cy5zbGljZSgxKS5qb2luKFwiLVwiKTtcbiAgICAgICAgREVCVUcgJiZcbiAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgIGBbREVCVUcgVEFCTEVdIERhdGFTb3VyY2UgY29tcG9zaXRlOiBwYXJlbnQ9JHtwYXJlbnREc0lkfSwgdmlld0lkPSR7dmlld0lkfWAsXG4gICAgICAgICAgKTtcbiAgICAgIH1cblxuICAgICAgLy8gQWZmaWNoZXIgbGEgY29uZmlnIGR1IERhdGFTb3VyY2UgcGFyZW50XG4gICAgICBjb25zdCBwYXJlbnREc0NvbmZpZyA9IGFwcENvbmZpZy5kYXRhU291cmNlcz8uW3BhcmVudERzSWRdO1xuICAgICAgaWYgKHBhcmVudERzQ29uZmlnKSB7XG4gICAgICAgIERFQlVHICYmXG4gICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICBgW0RFQlVHIFRBQkxFXSBQYXJlbnQgRGF0YVNvdXJjZSAke3BhcmVudERzSWR9IGNvbmZpZzpgLFxuICAgICAgICAgICAgSlNPTi5zdHJpbmdpZnkocGFyZW50RHNDb25maWcsIG51bGwsIDIpLFxuICAgICAgICAgICk7XG5cbiAgICAgICAgLy8gQWZmaWNoZXIgbGVzIGRhdGFWaWV3cyBzaSBwcsOpc2VudGVzXG4gICAgICAgIGlmICgocGFyZW50RHNDb25maWcgYXMgYW55KS5kYXRhVmlld3MpIHtcbiAgICAgICAgICBERUJVRyAmJlxuICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgIGBbREVCVUcgVEFCTEVdIERhdGFWaWV3cyBkaXNwb25pYmxlczpgLFxuICAgICAgICAgICAgICBPYmplY3Qua2V5cygocGFyZW50RHNDb25maWcgYXMgYW55KS5kYXRhVmlld3MpLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICBpZiAodmlld0lkICYmIChwYXJlbnREc0NvbmZpZyBhcyBhbnkpLmRhdGFWaWV3c1t2aWV3SWRdKSB7XG4gICAgICAgICAgICBERUJVRyAmJlxuICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgICAgICBgW0RFQlVHIFRBQkxFXSBEYXRhVmlldyAke3ZpZXdJZH0gY29uZmlnOmAsXG4gICAgICAgICAgICAgICAgSlNPTi5zdHJpbmdpZnkoXG4gICAgICAgICAgICAgICAgICAocGFyZW50RHNDb25maWcgYXMgYW55KS5kYXRhVmlld3Nbdmlld0lkXSxcbiAgICAgICAgICAgICAgICAgIG51bGwsXG4gICAgICAgICAgICAgICAgICAyLFxuICAgICAgICAgICAgICAgICksXG4gICAgICAgICAgICAgICk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIEFmZmljaGVyIGwnw6l0YXQgcnVudGltZSBkdSBEYXRhU291cmNlXG4gICAgICBjb25zdCBkc01hbmFnZXIgPSBEYXRhU291cmNlTWFuYWdlci5nZXRJbnN0YW5jZSgpO1xuICAgICAgY29uc3QgZHMgPSBkc01hbmFnZXIuZ2V0RGF0YVNvdXJjZShkc0lkKTtcbiAgICAgIGlmIChkcykge1xuICAgICAgICBjb25zdCBkc0FueSA9IGRzIGFzIGFueTtcbiAgICAgICAgREVCVUcgJiZcbiAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgIGBbREVCVUcgVEFCTEVdIERhdGFTb3VyY2UgJHtkc0lkfSBydW50aW1lIHByb3BzOmAsXG4gICAgICAgICAgICBPYmplY3Qua2V5cyhkc0FueSksXG4gICAgICAgICAgKTtcbiAgICAgICAgREVCVUcgJiZcbiAgICAgICAgICBjb25zb2xlLmxvZyhgW0RFQlVHIFRBQkxFXSBEYXRhU291cmNlICR7ZHNJZH0gcnVudGltZSBpbmZvOmAsIHtcbiAgICAgICAgICAgIGlkOiBkc0FueS5pZCxcbiAgICAgICAgICAgIHR5cGU6IGRzQW55LnR5cGUsXG4gICAgICAgICAgICB1cmw6IGRzQW55LnVybCxcbiAgICAgICAgICAgIGN1cnJlbnRRdWVyeTogZHNBbnkuY3VycmVudFF1ZXJ5LFxuICAgICAgICAgICAgZmlsdGVyOiBkc0FueS5maWx0ZXIsXG4gICAgICAgICAgICBxdWVyeVBhcmFtczogZHNBbnkucXVlcnlQYXJhbXMsXG4gICAgICAgICAgfSk7XG5cbiAgICAgICAgLy8gVGVudGVyIGQnYXBwZWxlciBsZXMgbcOpdGhvZGVzIGRlIHF1ZXJ5XG4gICAgICAgIGlmICh0eXBlb2YgZHNBbnkuZ2V0Q3VycmVudFF1ZXJ5UGFyYW1zID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICAgICAgICBERUJVRyAmJlxuICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgIGBbREVCVUcgVEFCTEVdIGdldEN1cnJlbnRRdWVyeVBhcmFtcygpOmAsXG4gICAgICAgICAgICAgIGRzQW55LmdldEN1cnJlbnRRdWVyeVBhcmFtcygpLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAodHlwZW9mIGRzQW55LmdldFF1ZXJ5ID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICAgICAgICBERUJVRyAmJiBjb25zb2xlLmxvZyhgW0RFQlVHIFRBQkxFXSBnZXRRdWVyeSgpOmAsIGRzQW55LmdldFF1ZXJ5KCkpO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0eXBlb2YgZHNBbnkuZ2V0UnVudGltZVF1ZXJ5UGFyYW1zID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICAgICAgICBERUJVRyAmJlxuICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgIGBbREVCVUcgVEFCTEVdIGdldFJ1bnRpbWVRdWVyeVBhcmFtcygpOmAsXG4gICAgICAgICAgICAgIGRzQW55LmdldFJ1bnRpbWVRdWVyeVBhcmFtcygpLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBBZmZpY2hlciBsZSBzdGF0ZSBSZWR1eCBwb3VyIGNlIERhdGFTb3VyY2VcbiAgICAgIERFQlVHICYmIGNvbnNvbGUubG9nKFwiW0RFQlVHIFRBQkxFXSDilZDilZDilZAgUmVkdXggU3RhdGUg4pWQ4pWQ4pWQXCIpO1xuICAgICAgaWYgKHN0YXRlLmRhdGFTb3VyY2VzU3RhdGU/Lltkc0lkXSkge1xuICAgICAgICBERUJVRyAmJlxuICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgYFtERUJVRyBUQUJMRV0gZGF0YVNvdXJjZXNTdGF0ZVske2RzSWR9XTpgLFxuICAgICAgICAgICAgSlNPTi5zdHJpbmdpZnkoc3RhdGUuZGF0YVNvdXJjZXNTdGF0ZVtkc0lkXSwgbnVsbCwgMiksXG4gICAgICAgICAgKTtcbiAgICAgIH1cbiAgICAgIGlmIChzdGF0ZS5kYXRhU291cmNlc1N0YXRlPy5bcGFyZW50RHNJZF0pIHtcbiAgICAgICAgREVCVUcgJiZcbiAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgIGBbREVCVUcgVEFCTEVdIGRhdGFTb3VyY2VzU3RhdGVbJHtwYXJlbnREc0lkfV06YCxcbiAgICAgICAgICAgIEpTT04uc3RyaW5naWZ5KHN0YXRlLmRhdGFTb3VyY2VzU3RhdGVbcGFyZW50RHNJZF0sIG51bGwsIDIpLFxuICAgICAgICAgICk7XG4gICAgICB9XG4gICAgICBpZiAoc3RhdGUuZGF0YVNvdXJjZXNJbmZvPy5bZHNJZF0pIHtcbiAgICAgICAgREVCVUcgJiZcbiAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgIGBbREVCVUcgVEFCTEVdIGRhdGFTb3VyY2VzSW5mb1ske2RzSWR9XTpgLFxuICAgICAgICAgICAgSlNPTi5zdHJpbmdpZnkoc3RhdGUuZGF0YVNvdXJjZXNJbmZvW2RzSWRdLCBudWxsLCAyKSxcbiAgICAgICAgICApO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEFmZmljaGVyIHRvdXMgbGVzIHdpZGdldHMgcG91ciB2b2lyIGxlcyBmaWx0cmVzIGNvbm5lY3TDqXNcbiAgICBERUJVRyAmJiBjb25zb2xlLmxvZyhcIltERUJVRyBUQUJMRV0g4pWQ4pWQ4pWQIFdpZGdldHMgRmlsdGVyIGNvbm5lY3TDqXMg4pWQ4pWQ4pWQXCIpO1xuICAgIGNvbnN0IHdpZGdldHMgPSBhcHBDb25maWcud2lkZ2V0cyB8fCB7fTtcbiAgICBmb3IgKGNvbnN0IFt3SWQsIHdDb25maWddIG9mIE9iamVjdC5lbnRyaWVzKHdpZGdldHMpKSB7XG4gICAgICBjb25zdCB3ID0gd0NvbmZpZyBhcyBhbnk7XG4gICAgICBpZiAody51cmk/LnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMoXCJmaWx0ZXJcIikpIHtcbiAgICAgICAgREVCVUcgJiYgY29uc29sZS5sb2coYFtERUJVRyBUQUJMRV0gV2lkZ2V0IEZpbHRlciB0cm91dsOpOiAke3dJZH1gKTtcbiAgICAgICAgREVCVUcgJiZcbiAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgIGBbREVCVUcgVEFCTEVdIEZpbHRlciBjb25maWc6YCxcbiAgICAgICAgICAgIEpTT04uc3RyaW5naWZ5KHcuY29uZmlnLCBudWxsLCAyKSxcbiAgICAgICAgICApO1xuICAgICAgICBERUJVRyAmJlxuICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgYFtERUJVRyBUQUJMRV0gRmlsdGVyIHVzZURhdGFTb3VyY2VzOmAsXG4gICAgICAgICAgICBKU09OLnN0cmluZ2lmeSh3LnVzZURhdGFTb3VyY2VzLCBudWxsLCAyKSxcbiAgICAgICAgICApO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEFmZmljaGVyIGxlcyBtZXNzYWdlQ29uZmlncyAobGllbnMgZW50cmUgd2lkZ2V0cylcbiAgICBERUJVRyAmJiBjb25zb2xlLmxvZyhcIltERUJVRyBUQUJMRV0g4pWQ4pWQ4pWQIE1lc3NhZ2UgQ29uZmlncyDilZDilZDilZBcIik7XG4gICAgaWYgKGFwcENvbmZpZy5tZXNzYWdlQ29uZmlncykge1xuICAgICAgREVCVUcgJiZcbiAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgXCJbREVCVUcgVEFCTEVdIG1lc3NhZ2VDb25maWdzOlwiLFxuICAgICAgICAgIEpTT04uc3RyaW5naWZ5KGFwcENvbmZpZy5tZXNzYWdlQ29uZmlncywgbnVsbCwgMiksXG4gICAgICAgICk7XG4gICAgfVxuXG4gICAgREVCVUcgJiZcbiAgICAgIGNvbnNvbGUubG9nKFwi4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXCIpO1xuICB9IGNhdGNoIChlKSB7XG4gICAgY29uc29sZS5lcnJvcihcIltERUJVRyBUQUJMRV0gRXJyZXVyOlwiLCBlKTtcbiAgfVxufVxuXG4vKipcbiAqIFLDqWN1cMOocmUgbGUgZmlsdHJlL1dIRVJFIGNsYXVzZSBhY3R1ZWwgZGVwdWlzIHVuIERhdGFTb3VyY2UgRXhCIGF1IHJ1bnRpbWUuXG4gKiBFc3NhaWUgcGx1c2lldXJzIG3DqXRob2RlcyBwb3VyIG9idGVuaXIgbGUgZmlsdHJlIGFjdGlmOlxuICogLSBkZWZpbml0aW9uRXhwcmVzc2lvbiBkdSBsYXllciBzb3VzLWphY2VudFxuICogLSBxdWVyeSBwYXJhbXMgZHUgRGF0YVNvdXJjZVxuICogLSBjb25maWcgZHUgRGF0YVNvdXJjZVxuICogQHBhcmFtIGRhdGFTb3VyY2VJZCBJRCBkdSBEYXRhU291cmNlIGRhbnMgbGEgY29uZmlnIEV4QlxuICogQHBhcmFtIHdpZGdldElkIChvcHRpb25uZWwpIElEIGR1IHdpZGdldCBwb3VyIGNoZXJjaGVyIGxlIGZpbHRyZSBkYW5zIHNhIGNvbmZpZ1xuICovXG5leHBvcnQgZnVuY3Rpb24gZ2V0RmlsdGVyRnJvbURhdGFTb3VyY2UoXG4gIGRhdGFTb3VyY2VJZDogc3RyaW5nLFxuICB3aWRnZXRJZD86IHN0cmluZyxcbik6IHN0cmluZyB7XG4gIGlmICghZGF0YVNvdXJjZUlkKSByZXR1cm4gXCIxPTFcIjtcblxuICBERUJVRyAmJlxuICAgIGNvbnNvbGUubG9nKFxuICAgICAgYFtEYXRhU291cmNlSGVscGVyXSBSZWNoZXJjaGUgZmlsdHJlIHBvdXIgRFM6ICR7ZGF0YVNvdXJjZUlkfSwgV2lkZ2V0OiAke3dpZGdldElkIHx8IFwiTi9BXCJ9YCxcbiAgICApO1xuXG4gIHRyeSB7XG4gICAgY29uc3QgZHNNYW5hZ2VyID0gRGF0YVNvdXJjZU1hbmFnZXIuZ2V0SW5zdGFuY2UoKTtcbiAgICBjb25zdCBkcyA9IGRzTWFuYWdlci5nZXREYXRhU291cmNlKGRhdGFTb3VyY2VJZCk7XG5cbiAgICAvLyBPYnRlbmlyIGwnYXBwQ29uZmlnIHBvdXIgY2hlcmNoZXIgZGFucyBsZXMgY29uZmlncyBkZSB3aWRnZXRzXG4gICAgY29uc3Qgc3RhdGUgPSBnZXRBcHBTdG9yZSgpLmdldFN0YXRlKCk7XG4gICAgY29uc3QgYXBwQ29uZmlnID0gc3RhdGU/LmFwcFN0YXRlSW5CdWlsZGVyPy5hcHBDb25maWcgfHwgc3RhdGU/LmFwcENvbmZpZztcblxuICAgIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICAgIC8vIE3DiVRIT0RFIC0yOiBQYXJzZXIgbGUgRGF0YVNvdXJjZSBJRCBjb21wb3NpdGVcbiAgICAvLyBGb3JtYXQ6IHtyb290RHNJZH0te2NoaWxkS2V5fVste2RhdGFWaWV3SWR9XVxuICAgIC8vIEV4OiBkYXRhU291cmNlXzIzLTE5Y2I5MWRkYTJlLWxheWVyLTEzLWRhdGFWaWV3XzFcbiAgICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgICAvLyBFeHRyYWlyZSBsZSBkYXRhVmlld0lkIHMnaWwgZXN0IHByw6lzZW50IChzdWZmaXhlIC1kYXRhVmlld19OKVxuICAgIGNvbnN0IGR2U3VmZml4TWF0Y2ggPSBkYXRhU291cmNlSWQubWF0Y2goL14oLispLShkYXRhVmlld19cXHcrKSQvKTtcbiAgICBjb25zdCBtYWluRHNJZCA9IGR2U3VmZml4TWF0Y2ggPyBkdlN1ZmZpeE1hdGNoWzFdIDogZGF0YVNvdXJjZUlkO1xuICAgIGNvbnN0IGV4dHJhY3RlZERhdGFWaWV3SWQgPSBkdlN1ZmZpeE1hdGNoID8gZHZTdWZmaXhNYXRjaFsyXSA6IG51bGw7XG4gICAgLy8gRXh0cmFpcmUgcm9vdERzSWQgZXQgY2hpbGRLZXlcbiAgICBjb25zdCByb290RHNNYXRjaCA9IG1haW5Ec0lkLm1hdGNoKC9eKGRhdGFTb3VyY2VfXFxkKyktKC4rKSQvKTtcbiAgICBsZXQgcGFyZW50RHNJZCA9IHJvb3REc01hdGNoID8gcm9vdERzTWF0Y2hbMV0gOiBkYXRhU291cmNlSWQ7XG4gICAgbGV0IGNoaWxkS2V5OiBzdHJpbmcgfCBudWxsID0gcm9vdERzTWF0Y2ggPyByb290RHNNYXRjaFsyXSA6IG51bGw7XG4gICAgLy8gUG91ciBjb21wYXRpYmlsaXTDqSBhdmVjIGxlIGNvZGUgcGx1cyBiYXMgKE3DiVRIT0RFIDgpXG4gICAgbGV0IGVtYmVkZGVkVmlld0lkOiBzdHJpbmcgfCBudWxsID0gZHZTdWZmaXhNYXRjaFxuICAgICAgPyBkdlN1ZmZpeE1hdGNoWzFdLnJlcGxhY2UoL15kYXRhU291cmNlX1xcZCstLywgXCJcIikgK1xuICAgICAgICBcIi1cIiArXG4gICAgICAgIGR2U3VmZml4TWF0Y2hbMl1cbiAgICAgIDogcm9vdERzTWF0Y2hcbiAgICAgICAgPyByb290RHNNYXRjaFsyXVxuICAgICAgICA6IG51bGw7XG5cbiAgICBERUJVRyAmJlxuICAgICAgY29uc29sZS5sb2coXG4gICAgICAgIGBbRGF0YVNvdXJjZUhlbHBlcl0gRGF0YVNvdXJjZSBjb21wb3NpdGU6IHBhcmVudD0ke3BhcmVudERzSWR9LCBjaGlsZEtleT0ke2NoaWxkS2V5fSwgZGF0YVZpZXdJZD0ke2V4dHJhY3RlZERhdGFWaWV3SWR9YCxcbiAgICAgICk7XG5cbiAgICAvLyBXSEVSRSBzdGF0aXF1ZSAoZGF0YVZpZXcgY29uZmlnKSDigJQgc2F1dmVnYXJkw6kgY29tbWUgZmFsbGJhY2sgc2kgYXVjdW4gZmlsdHJlIHJ1bnRpbWUgdHJvdXbDqVxuICAgIGxldCBzdGF0aWNXaGVyZSA9IFwiXCI7XG5cbiAgICAvLyBDaGVyY2hlciBsZSBmaWx0cmUgZGFucyBsZSBjaGlsZERhdGFTb3VyY2VKc29ucyBzaSBvbiBhIHJvb3REc0lkICsgY2hpbGRLZXlcbiAgICBpZiAoY2hpbGRLZXkgJiYgYXBwQ29uZmlnPy5kYXRhU291cmNlcz8uW3BhcmVudERzSWRdKSB7XG4gICAgICBjb25zdCByb290RHNDb25maWcgPSBhcHBDb25maWcuZGF0YVNvdXJjZXNbcGFyZW50RHNJZF0gYXMgYW55O1xuICAgICAgREVCVUcgJiZcbiAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgYFtEYXRhU291cmNlSGVscGVyXSBQYXJlbnQgRFMgY29uZmlnIGtleXM6YCxcbiAgICAgICAgICBPYmplY3Qua2V5cyhyb290RHNDb25maWcpLFxuICAgICAgICApO1xuXG4gICAgICBjb25zdCBjaGlsZERzQ29uZmlnID0gcm9vdERzQ29uZmlnPy5jaGlsZERhdGFTb3VyY2VKc29ucz8uW2NoaWxkS2V5XTtcbiAgICAgIGlmIChjaGlsZERzQ29uZmlnKSB7XG4gICAgICAgIC8vIENoZXJjaGVyIGxlIGZpbHRyZSBkYW5zIGxhIGRhdGFWaWV3IHNww6ljaWZpcXVlXG4gICAgICAgIGlmIChcbiAgICAgICAgICBleHRyYWN0ZWREYXRhVmlld0lkICYmXG4gICAgICAgICAgY2hpbGREc0NvbmZpZy5kYXRhVmlld3M/LltleHRyYWN0ZWREYXRhVmlld0lkXVxuICAgICAgICApIHtcbiAgICAgICAgICBjb25zdCB2aWV3Q29uZmlnID0gY2hpbGREc0NvbmZpZy5kYXRhVmlld3NbZXh0cmFjdGVkRGF0YVZpZXdJZF07XG4gICAgICAgICAgY29uc3Qgdmlld1doZXJlID0gdmlld0NvbmZpZz8ud2hlcmU/LnNxbCB8fCB2aWV3Q29uZmlnPy53aGVyZTtcbiAgICAgICAgICBpZiAoXG4gICAgICAgICAgICB2aWV3V2hlcmUgJiZcbiAgICAgICAgICAgIHR5cGVvZiB2aWV3V2hlcmUgPT09IFwic3RyaW5nXCIgJiZcbiAgICAgICAgICAgIHZpZXdXaGVyZSAhPT0gXCIxPTFcIlxuICAgICAgICAgICkge1xuICAgICAgICAgICAgREVCVUcgJiZcbiAgICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgICAgYFtEYXRhU291cmNlSGVscGVyXSBXSEVSRSBzdGF0aWMgKGRhdGFWaWV3KSBkZXB1aXMgY2hpbGREYXRhU291cmNlSnNvbnNbJHtjaGlsZEtleX1dLmRhdGFWaWV3c1ske2V4dHJhY3RlZERhdGFWaWV3SWR9XTogJHt2aWV3V2hlcmV9YCxcbiAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIC8vIE5lIHBhcyByZXRvdXJuZXIgaWNpIOKAlCBjb250aW51ZXIgcG91ciBjb21iaW5lciBhdmVjIGxlcyBmaWx0cmVzIHJ1bnRpbWVcbiAgICAgICAgICAgIC8vIChpZGluZGljYXRldXIsIGFubmVlLCBldGMuKSB2aWEgZ2V0Q3VycmVudFF1ZXJ5UGFyYW1zIChNw6l0aG9kZSAyKVxuICAgICAgICAgICAgc3RhdGljV2hlcmUgPSBzdGF0aWNXaGVyZSB8fCB2aWV3V2hlcmU7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIC8vIEZhbGxiYWNrOiBxdWVyeS53aGVyZSBkdSBjaGlsZERhdGFTb3VyY2VKc29uIChmaWx0cmUgcGFyIGTDqWZhdXQgZHUgbGF5ZXIpXG4gICAgICAgIGlmIChjaGlsZERzQ29uZmlnLnF1ZXJ5Py53aGVyZSAmJiBjaGlsZERzQ29uZmlnLnF1ZXJ5LndoZXJlICE9PSBcIjE9MVwiKSB7XG4gICAgICAgICAgREVCVUcgJiZcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgICBgW0RhdGFTb3VyY2VIZWxwZXJdIFdIRVJFIGRlcHVpcyBjaGlsZERhdGFTb3VyY2VKc29uc1ske2NoaWxkS2V5fV0ucXVlcnk6ICR7Y2hpbGREc0NvbmZpZy5xdWVyeS53aGVyZX1gLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICAvLyBOZSBwYXMgcmV0b3VybmVyIGljaSDigJQgYydlc3QgbGEgY29uZmlnIHN0YXRpcXVlLCBwYXMgbGUgcnVudGltZSBmaWx0ZXJcbiAgICAgICAgICAvLyBPbiBjb250aW51ZSBwb3VyIGNoZXJjaGVyIGxlIHJ1bnRpbWUgZmlsdGVyIHZpYSBnZXRDdXJyZW50UXVlcnlQYXJhbXNcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICAgIC8vIE3DiVRIT0RFIC0xOiBDaGVyY2hlciBsZSBkYXRhVmlld0lkIHV0aWxpc8OpIHBhciBsZSB3aWRnZXRcbiAgICAvLyBldCByw6ljdXDDqXJlciBsZSBmaWx0cmUgZGUgY2V0dGUgZGF0YSB2aWV3XG4gICAgLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gICAgaWYgKHdpZGdldElkICYmIGFwcENvbmZpZz8ud2lkZ2V0cz8uW3dpZGdldElkXSkge1xuICAgICAgY29uc3Qgd2lkZ2V0Q29uZmlnID0gYXBwQ29uZmlnLndpZGdldHNbd2lkZ2V0SWRdIGFzIGFueTtcbiAgICAgIGNvbnN0IHVzZURhdGFTb3VyY2VzID0gd2lkZ2V0Q29uZmlnLnVzZURhdGFTb3VyY2VzIHx8IFtdO1xuXG4gICAgICBmb3IgKGNvbnN0IHVkcyBvZiB1c2VEYXRhU291cmNlcykge1xuICAgICAgICBpZiAoKHVkcy5kYXRhU291cmNlSWQgfHwgdWRzLmlkKSA9PT0gZGF0YVNvdXJjZUlkKSB7XG4gICAgICAgICAgLy8gVsOpcmlmaWVyIHNpIHVuIGRhdGFWaWV3SWQgZXN0IHNww6ljaWZpw6lcbiAgICAgICAgICBjb25zdCBkYXRhVmlld0lkID0gdWRzLmRhdGFWaWV3SWQ7XG4gICAgICAgICAgREVCVUcgJiZcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgICBgW0RhdGFTb3VyY2VIZWxwZXJdIGRhdGFWaWV3SWQ6ICR7ZGF0YVZpZXdJZCB8fCBcImF1Y3VuXCJ9YCxcbiAgICAgICAgICAgICk7XG5cbiAgICAgICAgICBpZiAoXG4gICAgICAgICAgICBkYXRhVmlld0lkICYmXG4gICAgICAgICAgICBkYXRhVmlld0lkICE9PSBcIm91dHB1dFwiICYmXG4gICAgICAgICAgICBkYXRhVmlld0lkICE9PSBcInNlbGVjdGlvblwiXG4gICAgICAgICAgKSB7XG4gICAgICAgICAgICAvLyBDaGVyY2hlciBsYSBkYXRhVmlldyBkYW5zIGxhIGNvbmZpZyBkdSBEYXRhU291cmNlXG4gICAgICAgICAgICBjb25zdCBkc0NvbmZpZyA9IGFwcENvbmZpZy5kYXRhU291cmNlcz8uW2RhdGFTb3VyY2VJZF07XG4gICAgICAgICAgICBpZiAoZHNDb25maWc/LmRhdGFWaWV3cz8uW2RhdGFWaWV3SWRdKSB7XG4gICAgICAgICAgICAgIGNvbnN0IHZpZXdDb25maWcgPSBkc0NvbmZpZy5kYXRhVmlld3NbZGF0YVZpZXdJZF07XG4gICAgICAgICAgICAgIERFQlVHICYmXG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgICAgICBgW0RhdGFTb3VyY2VIZWxwZXJdIERhdGFWaWV3ICR7ZGF0YVZpZXdJZH0gY29uZmlnOmAsXG4gICAgICAgICAgICAgICAgICB2aWV3Q29uZmlnLFxuICAgICAgICAgICAgICAgICk7XG5cbiAgICAgICAgICAgICAgaWYgKHZpZXdDb25maWcud2hlcmUgJiYgdmlld0NvbmZpZy53aGVyZSAhPT0gXCIxPTFcIikge1xuICAgICAgICAgICAgICAgIERFQlVHICYmXG4gICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgICAgICAgICAgYFtEYXRhU291cmNlSGVscGVyXSBXSEVSRSBzdGF0aWMgKGRhdGFWaWV3KSBkZXB1aXMgZGF0YVZpZXcgJHtkYXRhVmlld0lkfTogJHt2aWV3Q29uZmlnLndoZXJlfWAsXG4gICAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgIC8vIE5lIHBhcyByZXRvdXJuZXIgaWNpIOKAlCBjb250aW51ZXIgcG91ciBjb21iaW5lciBhdmVjIGxlcyBmaWx0cmVzIHJ1bnRpbWVcbiAgICAgICAgICAgICAgICBzdGF0aWNXaGVyZSA9IHN0YXRpY1doZXJlIHx8IHZpZXdDb25maWcud2hlcmU7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgICAvLyBNw4lUSE9ERSAwOiBDaGVyY2hlciBkYW5zIGxhIGNvbmZpZyBkdSB3aWRnZXQgKFBSSU9SSVRBSVJFIHBvdXIgVGFibGUpXG4gICAgLy8gTGUgd2lkZ2V0IFRhYmxlIHN0b2NrZSBzb3V2ZW50IHNvbiBmaWx0cmUgZGFucyBjb25maWcuc3FsRXhwcmVzc2lvblxuICAgIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICAgIGlmICh3aWRnZXRJZCAmJiBhcHBDb25maWc/LndpZGdldHM/Llt3aWRnZXRJZF0pIHtcbiAgICAgIGNvbnN0IHdpZGdldENvbmZpZyA9IGFwcENvbmZpZy53aWRnZXRzW3dpZGdldElkXSBhcyBhbnk7XG4gICAgICBERUJVRyAmJlxuICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICBgW0RhdGFTb3VyY2VIZWxwZXJdIFdpZGdldCBjb25maWcgdHJvdXbDqWU6YCxcbiAgICAgICAgICBPYmplY3Qua2V5cyh3aWRnZXRDb25maWcuY29uZmlnIHx8IHt9KSxcbiAgICAgICAgKTtcblxuICAgICAgLy8gQ2hlcmNoZXIgc3FsRXhwcmVzc2lvbiAoZm9ybWF0IEV4QiBUYWJsZSB3aWRnZXQpXG4gICAgICBjb25zdCBzcWxFeHByID0gd2lkZ2V0Q29uZmlnLmNvbmZpZz8uc3FsRXhwcmVzc2lvbjtcbiAgICAgIGlmIChzcWxFeHByKSB7XG4gICAgICAgIC8vIHNxbEV4cHJlc3Npb24gcGV1dCDDqnRyZSB1biBvYmpldCB7c3FsOiBcIi4uLlwiLCBkaXNwbGF5U1FMOiBcIi4uLlwifVxuICAgICAgICBjb25zdCBzcWwgPVxuICAgICAgICAgIHR5cGVvZiBzcWxFeHByID09PSBcInN0cmluZ1wiID8gc3FsRXhwciA6IHNxbEV4cHIuc3FsIHx8IHNxbEV4cHIud2hlcmU7XG4gICAgICAgIGlmIChzcWwgJiYgc3FsICE9PSBcIjE9MVwiKSB7XG4gICAgICAgICAgREVCVUcgJiZcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgICBgW0RhdGFTb3VyY2VIZWxwZXJdIFdIRVJFIGRlcHVpcyB3aWRnZXQuY29uZmlnLnNxbEV4cHJlc3Npb246ICR7c3FsfWAsXG4gICAgICAgICAgICApO1xuICAgICAgICAgIHJldHVybiBzcWw7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gQ2hlcmNoZXIgZmlsdGVyLmNsYXVzZSBvdSBmaWx0ZXIud2hlcmVcbiAgICAgIGNvbnN0IGZpbHRlckNvbmZpZyA9IHdpZGdldENvbmZpZy5jb25maWc/LmZpbHRlcjtcbiAgICAgIGlmIChmaWx0ZXJDb25maWcpIHtcbiAgICAgICAgY29uc3QgZmlsdGVyV2hlcmUgPVxuICAgICAgICAgIGZpbHRlckNvbmZpZy53aGVyZSB8fCBmaWx0ZXJDb25maWcuY2xhdXNlIHx8IGZpbHRlckNvbmZpZy5zcWw7XG4gICAgICAgIGlmIChmaWx0ZXJXaGVyZSAmJiBmaWx0ZXJXaGVyZSAhPT0gXCIxPTFcIikge1xuICAgICAgICAgIERFQlVHICYmXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgICAgYFtEYXRhU291cmNlSGVscGVyXSBXSEVSRSBkZXB1aXMgd2lkZ2V0LmNvbmZpZy5maWx0ZXI6ICR7ZmlsdGVyV2hlcmV9YCxcbiAgICAgICAgICAgICk7XG4gICAgICAgICAgcmV0dXJuIGZpbHRlcldoZXJlO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIENoZXJjaGVyIGRhbnMgZW5hYmxlRGF0YUFjdGlvbiBhdmVjIHNxbEV4cHJlc3Npb25cbiAgICAgIGlmICh3aWRnZXRDb25maWcuY29uZmlnPy5lbmFibGVEYXRhQWN0aW9uPy5zcWxFeHByZXNzaW9uKSB7XG4gICAgICAgIGNvbnN0IHNxbCA9IHdpZGdldENvbmZpZy5jb25maWcuZW5hYmxlRGF0YUFjdGlvbi5zcWxFeHByZXNzaW9uO1xuICAgICAgICBpZiAoc3FsICYmIHNxbCAhPT0gXCIxPTFcIikge1xuICAgICAgICAgIERFQlVHICYmXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgICAgYFtEYXRhU291cmNlSGVscGVyXSBXSEVSRSBkZXB1aXMgZW5hYmxlRGF0YUFjdGlvbjogJHtzcWx9YCxcbiAgICAgICAgICAgICk7XG4gICAgICAgICAgcmV0dXJuIHNxbDtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBDaGVyY2hlciBmaWx0ZXJDb25maWcgY29tbWUgb2JqZXQgY29tcGxleGUgYXZlYyBzcWxcbiAgICAgIGlmICh3aWRnZXRDb25maWcuY29uZmlnPy5maWx0ZXJDb25maWcpIHtcbiAgICAgICAgY29uc3QgZmMgPSB3aWRnZXRDb25maWcuY29uZmlnLmZpbHRlckNvbmZpZztcbiAgICAgICAgY29uc3Qgc3FsID0gZmMuc3FsIHx8IGZjLndoZXJlIHx8IGZjLmNsYXVzZTtcbiAgICAgICAgaWYgKHNxbCAmJiBzcWwgIT09IFwiMT0xXCIpIHtcbiAgICAgICAgICBERUJVRyAmJlxuICAgICAgICAgICAgY29uc29sZS5sb2coYFtEYXRhU291cmNlSGVscGVyXSBXSEVSRSBkZXB1aXMgZmlsdGVyQ29uZmlnOiAke3NxbH1gKTtcbiAgICAgICAgICByZXR1cm4gc3FsO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gICAgLy8gTcOJVEhPREUgMGI6IENoZXJjaGVyIGRhbnMgVE9VUyBsZXMgd2lkZ2V0cyBxdWkgdXRpbGlzZW50IGNlIERhdGFTb3VyY2VcbiAgICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgICBpZiAoIXdpZGdldElkICYmIGFwcENvbmZpZz8ud2lkZ2V0cykge1xuICAgICAgZm9yIChjb25zdCBbd0lkLCB3Q29uZmlnXSBvZiBPYmplY3QuZW50cmllcyhhcHBDb25maWcud2lkZ2V0cykpIHtcbiAgICAgICAgY29uc3Qgd2lkZ2V0ID0gd0NvbmZpZyBhcyBhbnk7XG4gICAgICAgIGNvbnN0IHVzZURhdGFTb3VyY2VzID0gd2lkZ2V0LnVzZURhdGFTb3VyY2VzIHx8IFtdO1xuXG4gICAgICAgIC8vIFbDqXJpZmllciBzaSBjZSB3aWRnZXQgdXRpbGlzZSBub3RyZSBEYXRhU291cmNlXG4gICAgICAgIGNvbnN0IHVzZXNPdXJEcyA9IHVzZURhdGFTb3VyY2VzLnNvbWUoXG4gICAgICAgICAgKHVkczogYW55KSA9PiAodWRzLmRhdGFTb3VyY2VJZCB8fCB1ZHMuaWQpID09PSBkYXRhU291cmNlSWQsXG4gICAgICAgICk7XG5cbiAgICAgICAgaWYgKHVzZXNPdXJEcykge1xuICAgICAgICAgIC8vIENoZXJjaGVyIGxlIGZpbHRyZSBkYW5zIGNlIHdpZGdldFxuICAgICAgICAgIGNvbnN0IHNxbEV4cHIgPSB3aWRnZXQuY29uZmlnPy5zcWxFeHByZXNzaW9uO1xuICAgICAgICAgIGlmIChzcWxFeHByKSB7XG4gICAgICAgICAgICBjb25zdCBzcWwgPVxuICAgICAgICAgICAgICB0eXBlb2Ygc3FsRXhwciA9PT0gXCJzdHJpbmdcIlxuICAgICAgICAgICAgICAgID8gc3FsRXhwclxuICAgICAgICAgICAgICAgIDogc3FsRXhwci5zcWwgfHwgc3FsRXhwci53aGVyZTtcbiAgICAgICAgICAgIGlmIChzcWwgJiYgc3FsICE9PSBcIjE9MVwiKSB7XG4gICAgICAgICAgICAgIERFQlVHICYmXG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgICAgICBgW0RhdGFTb3VyY2VIZWxwZXJdIFdIRVJFIGRlcHVpcyB3aWRnZXQgJHt3SWR9LmNvbmZpZy5zcWxFeHByZXNzaW9uOiAke3NxbH1gLFxuICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgIHJldHVybiBzcWw7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgY29uc3QgZmlsdGVyQ29uZmlnID0gd2lkZ2V0LmNvbmZpZz8uZmlsdGVyO1xuICAgICAgICAgIGlmIChmaWx0ZXJDb25maWcpIHtcbiAgICAgICAgICAgIGNvbnN0IGZpbHRlcldoZXJlID1cbiAgICAgICAgICAgICAgZmlsdGVyQ29uZmlnLndoZXJlIHx8IGZpbHRlckNvbmZpZy5jbGF1c2UgfHwgZmlsdGVyQ29uZmlnLnNxbDtcbiAgICAgICAgICAgIGlmIChmaWx0ZXJXaGVyZSAmJiBmaWx0ZXJXaGVyZSAhPT0gXCIxPTFcIikge1xuICAgICAgICAgICAgICBERUJVRyAmJlxuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgICAgICAgYFtEYXRhU291cmNlSGVscGVyXSBXSEVSRSBkZXB1aXMgd2lkZ2V0ICR7d0lkfS5jb25maWcuZmlsdGVyOiAke2ZpbHRlcldoZXJlfWAsXG4gICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgcmV0dXJuIGZpbHRlcldoZXJlO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICAgIC8vIE3DiVRIT0RFIDE6IENoZXJjaGVyIGRhbnMgbGEgY29uZmlnIGR1IERhdGFTb3VyY2UgbHVpLW3Dqm1lXG4gICAgLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gICAgaWYgKGFwcENvbmZpZz8uZGF0YVNvdXJjZXM/LltkYXRhU291cmNlSWRdKSB7XG4gICAgICBjb25zdCBkc0NvbmZpZyA9IGFwcENvbmZpZy5kYXRhU291cmNlc1tkYXRhU291cmNlSWRdIGFzIGFueTtcbiAgICAgIERFQlVHICYmXG4gICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgIGBbRGF0YVNvdXJjZUhlbHBlcl0gRFMgY29uZmlnIGtleXM6YCxcbiAgICAgICAgICBPYmplY3Qua2V5cyhkc0NvbmZpZyksXG4gICAgICAgICk7XG5cbiAgICAgIC8vIENoZXJjaGVyIHF1ZXJ5LndoZXJlIGRhbnMgbGEgY29uZmlnXG4gICAgICBpZiAoZHNDb25maWcucXVlcnk/LndoZXJlICYmIGRzQ29uZmlnLnF1ZXJ5LndoZXJlICE9PSBcIjE9MVwiKSB7XG4gICAgICAgIERFQlVHICYmXG4gICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICBgW0RhdGFTb3VyY2VIZWxwZXJdIFdIRVJFIGRlcHVpcyBkc0NvbmZpZy5xdWVyeTogJHtkc0NvbmZpZy5xdWVyeS53aGVyZX1gLFxuICAgICAgICAgICk7XG4gICAgICAgIHJldHVybiBkc0NvbmZpZy5xdWVyeS53aGVyZTtcbiAgICAgIH1cblxuICAgICAgLy8gQ2hlcmNoZXIgZmlsdGVyIGRhbnMgbGEgY29uZmlnXG4gICAgICBpZiAoZHNDb25maWcuZmlsdGVyPy53aGVyZSAmJiBkc0NvbmZpZy5maWx0ZXIud2hlcmUgIT09IFwiMT0xXCIpIHtcbiAgICAgICAgREVCVUcgJiZcbiAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgIGBbRGF0YVNvdXJjZUhlbHBlcl0gV0hFUkUgZGVwdWlzIGRzQ29uZmlnLmZpbHRlcjogJHtkc0NvbmZpZy5maWx0ZXIud2hlcmV9YCxcbiAgICAgICAgICApO1xuICAgICAgICByZXR1cm4gZHNDb25maWcuZmlsdGVyLndoZXJlO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmICghZHMpIHtcbiAgICAgIERFQlVHICYmXG4gICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgIGBbRGF0YVNvdXJjZUhlbHBlcl0gRGF0YVNvdXJjZSAke2RhdGFTb3VyY2VJZH0gbm9uIGluc3RhbmNpw6lgLFxuICAgICAgICApO1xuICAgICAgLy8gRklYOiByZXRvdXJuZXIgbGUgV0hFUkUgc3RhdGlxdWUgZGUgbGEgZGF0YVZpZXcgc2kgZGlzcG9uaWJsZSxcbiAgICAgIC8vIHBsdXTDtHQgcXVlIFwiMT0xXCIgcXVpIGVmZmFjZSBsZSBmaWx0cmUgY29uZmlndXLDqVxuICAgICAgcmV0dXJuIHN0YXRpY1doZXJlIHx8IFwiMT0xXCI7XG4gICAgfVxuXG4gICAgY29uc3QgZHNBbnkgPSBkcyBhcyBhbnk7XG4gICAgREVCVUcgJiZcbiAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICBgW0RhdGFTb3VyY2VIZWxwZXJdIERTIHJ1bnRpbWUgcHJvcHM6YCxcbiAgICAgICAgT2JqZWN0LmtleXMoZHNBbnkpLnNsaWNlKDAsIDIwKSxcbiAgICAgICk7XG5cbiAgICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgICAvLyBNw4lUSE9ERSAyOiBnZXRDdXJyZW50UXVlcnlQYXJhbXMgKEV4QiBEYXRhU291cmNlIEFQSSlcbiAgICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgICBpZiAodHlwZW9mIGRzQW55LmdldEN1cnJlbnRRdWVyeVBhcmFtcyA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgICBjb25zdCBxdWVyeVBhcmFtcyA9IGRzQW55LmdldEN1cnJlbnRRdWVyeVBhcmFtcygpO1xuICAgICAgREVCVUcgJiZcbiAgICAgICAgY29uc29sZS5sb2coYFtEYXRhU291cmNlSGVscGVyXSBnZXRDdXJyZW50UXVlcnlQYXJhbXM6YCwgcXVlcnlQYXJhbXMpO1xuICAgICAgaWYgKHF1ZXJ5UGFyYW1zPy53aGVyZSAmJiBxdWVyeVBhcmFtcy53aGVyZSAhPT0gXCIxPTFcIikge1xuICAgICAgICBERUJVRyAmJlxuICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgYFtEYXRhU291cmNlSGVscGVyXSBXSEVSRSBkZXB1aXMgZ2V0Q3VycmVudFF1ZXJ5UGFyYW1zOiAke3F1ZXJ5UGFyYW1zLndoZXJlfWAsXG4gICAgICAgICAgKTtcbiAgICAgICAgcmV0dXJuIHF1ZXJ5UGFyYW1zLndoZXJlO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICAgIC8vIE3DiVRIT0RFIDM6IGdldFF1ZXJ5IChhbHRlcm5hdGl2ZSBBUEkpXG4gICAgLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gICAgaWYgKHR5cGVvZiBkc0FueS5nZXRRdWVyeSA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgICBjb25zdCBxdWVyeSA9IGRzQW55LmdldFF1ZXJ5KCk7XG4gICAgICBERUJVRyAmJiBjb25zb2xlLmxvZyhgW0RhdGFTb3VyY2VIZWxwZXJdIGdldFF1ZXJ5OmAsIHF1ZXJ5KTtcbiAgICAgIGlmIChxdWVyeT8ud2hlcmUgJiYgcXVlcnkud2hlcmUgIT09IFwiMT0xXCIpIHtcbiAgICAgICAgREVCVUcgJiZcbiAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgIGBbRGF0YVNvdXJjZUhlbHBlcl0gV0hFUkUgZGVwdWlzIGdldFF1ZXJ5OiAke3F1ZXJ5LndoZXJlfWAsXG4gICAgICAgICAgKTtcbiAgICAgICAgcmV0dXJuIHF1ZXJ5LndoZXJlO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICAgIC8vIE3DiVRIT0RFIDQ6IGdldFJ1bnRpbWVRdWVyeVBhcmFtcyBvdSBnZXRDb25maWdRdWVyeVBhcmFtc1xuICAgIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICAgIGlmICh0eXBlb2YgZHNBbnkuZ2V0UnVudGltZVF1ZXJ5UGFyYW1zID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICAgIGNvbnN0IHJ1bnRpbWVRdWVyeSA9IGRzQW55LmdldFJ1bnRpbWVRdWVyeVBhcmFtcygpO1xuICAgICAgREVCVUcgJiZcbiAgICAgICAgY29uc29sZS5sb2coYFtEYXRhU291cmNlSGVscGVyXSBnZXRSdW50aW1lUXVlcnlQYXJhbXM6YCwgcnVudGltZVF1ZXJ5KTtcbiAgICAgIGlmIChydW50aW1lUXVlcnk/LndoZXJlICYmIHJ1bnRpbWVRdWVyeS53aGVyZSAhPT0gXCIxPTFcIikge1xuICAgICAgICBERUJVRyAmJlxuICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgYFtEYXRhU291cmNlSGVscGVyXSBXSEVSRSBkZXB1aXMgZ2V0UnVudGltZVF1ZXJ5UGFyYW1zOiAke3J1bnRpbWVRdWVyeS53aGVyZX1gLFxuICAgICAgICAgICk7XG4gICAgICAgIHJldHVybiBydW50aW1lUXVlcnkud2hlcmU7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHR5cGVvZiBkc0FueS5nZXRDb25maWdRdWVyeVBhcmFtcyA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgICBjb25zdCBjb25maWdRdWVyeSA9IGRzQW55LmdldENvbmZpZ1F1ZXJ5UGFyYW1zKCk7XG4gICAgICBERUJVRyAmJlxuICAgICAgICBjb25zb2xlLmxvZyhgW0RhdGFTb3VyY2VIZWxwZXJdIGdldENvbmZpZ1F1ZXJ5UGFyYW1zOmAsIGNvbmZpZ1F1ZXJ5KTtcbiAgICAgIGlmIChjb25maWdRdWVyeT8ud2hlcmUgJiYgY29uZmlnUXVlcnkud2hlcmUgIT09IFwiMT0xXCIpIHtcbiAgICAgICAgREVCVUcgJiZcbiAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgIGBbRGF0YVNvdXJjZUhlbHBlcl0gV0hFUkUgZGVwdWlzIGdldENvbmZpZ1F1ZXJ5UGFyYW1zOiAke2NvbmZpZ1F1ZXJ5LndoZXJlfWAsXG4gICAgICAgICAgKTtcbiAgICAgICAgcmV0dXJuIGNvbmZpZ1F1ZXJ5LndoZXJlO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICAgIC8vIE3DiVRIT0RFIDU6IGRlZmluaXRpb25FeHByZXNzaW9uIGR1IGxheWVyIEFyY0dJU1xuICAgIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICAgIGNvbnN0IGxheWVyID0gZHNBbnkubGF5ZXIgfHwgZHNBbnkuZmVhdHVyZUxheWVyIHx8IGRzQW55Ll9sYXllcjtcbiAgICBpZiAobGF5ZXI/LmRlZmluaXRpb25FeHByZXNzaW9uKSB7XG4gICAgICBERUJVRyAmJlxuICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICBgW0RhdGFTb3VyY2VIZWxwZXJdIFdIRVJFIGRlcHVpcyBkZWZpbml0aW9uRXhwcmVzc2lvbjogJHtsYXllci5kZWZpbml0aW9uRXhwcmVzc2lvbn1gLFxuICAgICAgICApO1xuICAgICAgcmV0dXJuIGxheWVyLmRlZmluaXRpb25FeHByZXNzaW9uO1xuICAgIH1cblxuICAgIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICAgIC8vIE3DiVRIT0RFIDY6IGN1cnJlbnRRdWVyeSBvdSBmaWx0ZXIgZGFucyBsJ8OpdGF0IGR1IERhdGFTb3VyY2VcbiAgICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgICBpZiAoZHNBbnkuY3VycmVudFF1ZXJ5Py53aGVyZSkge1xuICAgICAgREVCVUcgJiZcbiAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgYFtEYXRhU291cmNlSGVscGVyXSBXSEVSRSBkZXB1aXMgY3VycmVudFF1ZXJ5OiAke2RzQW55LmN1cnJlbnRRdWVyeS53aGVyZX1gLFxuICAgICAgICApO1xuICAgICAgcmV0dXJuIGRzQW55LmN1cnJlbnRRdWVyeS53aGVyZTtcbiAgICB9XG5cbiAgICBpZiAoZHNBbnkuZmlsdGVyPy53aGVyZSkge1xuICAgICAgREVCVUcgJiZcbiAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgYFtEYXRhU291cmNlSGVscGVyXSBXSEVSRSBkZXB1aXMgZmlsdGVyOiAke2RzQW55LmZpbHRlci53aGVyZX1gLFxuICAgICAgICApO1xuICAgICAgcmV0dXJuIGRzQW55LmZpbHRlci53aGVyZTtcbiAgICB9XG5cbiAgICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgICAvLyBNw4lUSE9ERSA3OiBBY2PDqWRlciBhdSB3aWRnZXRzUnVudGltZUluZm8gcG91ciBsZXMgZmlsdHJlcyBhY3RpZnNcbiAgICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgICB0cnkge1xuICAgICAgY29uc3Qgd2lkZ2V0c1J1bnRpbWVJbmZvID0gc3RhdGU/LndpZGdldHNSdW50aW1lSW5mbyBhcyBhbnk7XG4gICAgICBpZiAod2lkZ2V0c1J1bnRpbWVJbmZvKSB7XG4gICAgICAgIGZvciAoY29uc3QgW3dJZCwgd0luZm9dIG9mIE9iamVjdC5lbnRyaWVzKHdpZGdldHNSdW50aW1lSW5mbykpIHtcbiAgICAgICAgICBjb25zdCB3SW5mb0FueSA9IHdJbmZvIGFzIGFueTtcbiAgICAgICAgICAvLyBDaGVyY2hlciBzaSBjZSB3aWRnZXQgYSB1biBmaWx0cmUgYXBwbGlxdcOpIGF1IERhdGFTb3VyY2VcbiAgICAgICAgICBpZiAod0luZm9Bbnk/LnF1ZXJ5UGFyYW1zPy5bZGF0YVNvdXJjZUlkXT8ud2hlcmUpIHtcbiAgICAgICAgICAgIGNvbnN0IHdoZXJlID0gd0luZm9BbnkucXVlcnlQYXJhbXNbZGF0YVNvdXJjZUlkXS53aGVyZTtcbiAgICAgICAgICAgIGlmICh3aGVyZSAhPT0gXCIxPTFcIikge1xuICAgICAgICAgICAgICBERUJVRyAmJlxuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgICAgICAgYFtEYXRhU291cmNlSGVscGVyXSBXSEVSRSBkZXB1aXMgd2lkZ2V0c1J1bnRpbWVJbmZvWyR7d0lkfV06ICR7d2hlcmV9YCxcbiAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICByZXR1cm4gd2hlcmU7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgLy8gSWdub3JlXG4gICAgfVxuXG4gICAgLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gICAgLy8gTcOJVEhPREUgODogQWNjw6lkZXIgYXUgcnVudGltZSBzdGF0ZSBkdSBEYXRhU291cmNlXG4gICAgLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGFTb3VyY2VzU3RhdGUgPSBzdGF0ZT8uZGF0YVNvdXJjZXNTdGF0ZTtcbiAgICAgIGlmIChkYXRhU291cmNlc1N0YXRlPy5bZGF0YVNvdXJjZUlkXSkge1xuICAgICAgICBjb25zdCBkc1N0YXRlID0gZGF0YVNvdXJjZXNTdGF0ZVtkYXRhU291cmNlSWRdO1xuICAgICAgICBERUJVRyAmJlxuICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgYFtEYXRhU291cmNlSGVscGVyXSBkYXRhU291cmNlc1N0YXRlIGtleXM6YCxcbiAgICAgICAgICAgIE9iamVjdC5rZXlzKGRzU3RhdGUpLFxuICAgICAgICAgICk7XG5cbiAgICAgICAgaWYgKGRzU3RhdGUucXVlcnlQYXJhbXM/LndoZXJlICYmIGRzU3RhdGUucXVlcnlQYXJhbXMud2hlcmUgIT09IFwiMT0xXCIpIHtcbiAgICAgICAgICBERUJVRyAmJlxuICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgIGBbRGF0YVNvdXJjZUhlbHBlcl0gV0hFUkUgZGVwdWlzIGRhdGFTb3VyY2VzU3RhdGU6ICR7ZHNTdGF0ZS5xdWVyeVBhcmFtcy53aGVyZX1gLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICByZXR1cm4gZHNTdGF0ZS5xdWVyeVBhcmFtcy53aGVyZTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBDaGVyY2hlciBhdXNzaSBkYW5zIGxlIHBhcmVudCBEYXRhU291cmNlIHN0YXRlIHNpIGMnZXN0IHVuIERTIGNvbXBvc2l0ZVxuICAgICAgaWYgKHBhcmVudERzSWQgIT09IGRhdGFTb3VyY2VJZCAmJiBkYXRhU291cmNlc1N0YXRlPy5bcGFyZW50RHNJZF0pIHtcbiAgICAgICAgY29uc3QgcGFyZW50RHNTdGF0ZSA9IGRhdGFTb3VyY2VzU3RhdGVbcGFyZW50RHNJZF07XG4gICAgICAgIERFQlVHICYmXG4gICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICBgW0RhdGFTb3VyY2VIZWxwZXJdIFBhcmVudCBkYXRhU291cmNlc1N0YXRlIGtleXM6YCxcbiAgICAgICAgICAgIE9iamVjdC5rZXlzKHBhcmVudERzU3RhdGUpLFxuICAgICAgICAgICk7XG5cbiAgICAgICAgLy8gQ2hlcmNoZXIgbGUgZmlsdHJlIGRhbnMgbGVzIGRhdGFWaWV3cyBkdSBzdGF0ZVxuICAgICAgICBpZiAocGFyZW50RHNTdGF0ZS5kYXRhVmlld0luZm9zPy5bZW1iZWRkZWRWaWV3SWRdPy53aGVyZSkge1xuICAgICAgICAgIGNvbnN0IHdoZXJlID0gcGFyZW50RHNTdGF0ZS5kYXRhVmlld0luZm9zW2VtYmVkZGVkVmlld0lkXS53aGVyZTtcbiAgICAgICAgICBpZiAod2hlcmUgIT09IFwiMT0xXCIpIHtcbiAgICAgICAgICAgIERFQlVHICYmXG4gICAgICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgICAgIGBbRGF0YVNvdXJjZUhlbHBlcl0gV0hFUkUgZGVwdWlzIHBhcmVudCBkYXRhVmlld0luZm9zOiAke3doZXJlfWAsXG4gICAgICAgICAgICAgICk7XG4gICAgICAgICAgICByZXR1cm4gd2hlcmU7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgLy8gSWdub3JlXG4gICAgfVxuXG4gICAgLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gICAgLy8gTcOJVEhPREUgOGI6IENoZXJjaGVyIGRhbnMgZGF0YVNvdXJjZXNJbmZvIChzdHJ1Y3R1cmUgZ2xvYmFsZSlcbiAgICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YVNvdXJjZXNJbmZvID0gc3RhdGU/LmRhdGFTb3VyY2VzSW5mbztcbiAgICAgIGlmIChkYXRhU291cmNlc0luZm8pIHtcbiAgICAgICAgREVCVUcgJiZcbiAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgIGBbRGF0YVNvdXJjZUhlbHBlcl0gZGF0YVNvdXJjZXNJbmZvIGtleXM6YCxcbiAgICAgICAgICAgIE9iamVjdC5rZXlzKGRhdGFTb3VyY2VzSW5mbyksXG4gICAgICAgICAgKTtcblxuICAgICAgICAvLyBDaGVyY2hlciBkYW5zIGxlIERhdGFTb3VyY2UgY29tcG9zaXRlXG4gICAgICAgIGlmIChkYXRhU291cmNlc0luZm9bZGF0YVNvdXJjZUlkXT8ucXVlcnlQYXJhbXM/LndoZXJlKSB7XG4gICAgICAgICAgY29uc3Qgd2hlcmUgPSBkYXRhU291cmNlc0luZm9bZGF0YVNvdXJjZUlkXS5xdWVyeVBhcmFtcy53aGVyZTtcbiAgICAgICAgICBpZiAod2hlcmUgIT09IFwiMT0xXCIpIHtcbiAgICAgICAgICAgIERFQlVHICYmXG4gICAgICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgICAgIGBbRGF0YVNvdXJjZUhlbHBlcl0gV0hFUkUgZGVwdWlzIGRhdGFTb3VyY2VzSW5mbzogJHt3aGVyZX1gLFxuICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgcmV0dXJuIHdoZXJlO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIC8vIENoZXJjaGVyIGRhbnMgbGUgcGFyZW50IERhdGFTb3VyY2VcbiAgICAgICAgaWYgKHBhcmVudERzSWQgIT09IGRhdGFTb3VyY2VJZCAmJiBkYXRhU291cmNlc0luZm9bcGFyZW50RHNJZF0pIHtcbiAgICAgICAgICBjb25zdCBwYXJlbnRJbmZvID0gZGF0YVNvdXJjZXNJbmZvW3BhcmVudERzSWRdO1xuICAgICAgICAgIERFQlVHICYmXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgICAgYFtEYXRhU291cmNlSGVscGVyXSBQYXJlbnQgZGF0YVNvdXJjZXNJbmZvOmAsXG4gICAgICAgICAgICAgIEpTT04uc3RyaW5naWZ5KHBhcmVudEluZm8pLnNsaWNlKDAsIDUwMCksXG4gICAgICAgICAgICApO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgLy8gSWdub3JlXG4gICAgfVxuXG4gICAgLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gICAgLy8gTcOJVEhPREUgOTogRXhhbWluZXIgbGVzIHNlbGVjdGVkSWRzIHBvdXIgY29uc3RydWlyZSB1bmUgY2xhdXNlIElOXG4gICAgLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gICAgaWYgKFxuICAgICAgZHNBbnkuZ2V0U2VsZWN0ZWRSZWNvcmRJZHMgJiZcbiAgICAgIHR5cGVvZiBkc0FueS5nZXRTZWxlY3RlZFJlY29yZElkcyA9PT0gXCJmdW5jdGlvblwiXG4gICAgKSB7XG4gICAgICBjb25zdCBzZWxlY3RlZElkcyA9IGRzQW55LmdldFNlbGVjdGVkUmVjb3JkSWRzKCk7XG4gICAgICBpZiAoc2VsZWN0ZWRJZHMgJiYgc2VsZWN0ZWRJZHMubGVuZ3RoID4gMCkge1xuICAgICAgICBjb25zdCBvYmplY3RJZEZpZWxkID1cbiAgICAgICAgICBkc0FueS5nZXRJZEZpZWxkPy4oKSB8fCBsYXllcj8ub2JqZWN0SWRGaWVsZCB8fCBcIk9CSkVDVElEXCI7XG4gICAgICAgIGNvbnN0IHdoZXJlQ2xhdXNlID0gYCR7b2JqZWN0SWRGaWVsZH0gSU4gKCR7c2VsZWN0ZWRJZHMuam9pbihcIixcIil9KWA7XG4gICAgICAgIERFQlVHICYmXG4gICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICBgW0RhdGFTb3VyY2VIZWxwZXJdIFdIRVJFIGRlcHVpcyBzw6lsZWN0aW9uOiAke3doZXJlQ2xhdXNlfWAsXG4gICAgICAgICAgKTtcbiAgICAgICAgcmV0dXJuIHdoZXJlQ2xhdXNlO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEZhbGxiYWNrOiB1dGlsaXNlciBsZSBXSEVSRSBzdGF0aXF1ZSBkZSBsYSBkYXRhVmlldyBzaSBhdWN1biBmaWx0cmUgcnVudGltZSB0cm91dsOpXG4gICAgaWYgKHN0YXRpY1doZXJlKSB7XG4gICAgICBERUJVRyAmJlxuICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICBgW0RhdGFTb3VyY2VIZWxwZXJdIFdIRVJFIGZhbGxiYWNrIHN0YXRpYzogJHtzdGF0aWNXaGVyZX1gLFxuICAgICAgICApO1xuICAgICAgcmV0dXJuIHN0YXRpY1doZXJlO1xuICAgIH1cblxuICAgIERFQlVHICYmXG4gICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgYFtEYXRhU291cmNlSGVscGVyXSBBdWN1biBmaWx0cmUgdHJvdXbDqSBwb3VyICR7ZGF0YVNvdXJjZUlkfSwgdXRpbGlzYW50IDE9MWAsXG4gICAgICApO1xuICB9IGNhdGNoIChlKSB7XG4gICAgY29uc29sZS5lcnJvcihgW0RhdGFTb3VyY2VIZWxwZXJdIEVycmV1ciBleHRyYWN0aW9uIGZpbHRyZTpgLCBlKTtcbiAgfVxuXG4gIHJldHVybiBcIjE9MVwiO1xufVxuXG4vKipcbiAqIFLDqWN1cMOocmUgbCdVUkwgZHUgRmVhdHVyZSBMYXllciBkZXB1aXMgdW4gRGF0YVNvdXJjZSBFeEIuXG4gKiBAcGFyYW0gZGF0YVNvdXJjZUlkIElEIGR1IERhdGFTb3VyY2UgZGFucyBsYSBjb25maWcgRXhCXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBnZXRMYXllclVybEZyb21EYXRhU291cmNlKGRhdGFTb3VyY2VJZDogc3RyaW5nKTogc3RyaW5nIHwgbnVsbCB7XG4gIGlmICghZGF0YVNvdXJjZUlkKSByZXR1cm4gbnVsbDtcblxuICB0cnkge1xuICAgIGNvbnN0IGRzTWFuYWdlciA9IERhdGFTb3VyY2VNYW5hZ2VyLmdldEluc3RhbmNlKCk7XG4gICAgY29uc3QgZHMgPSBkc01hbmFnZXIuZ2V0RGF0YVNvdXJjZShkYXRhU291cmNlSWQpO1xuXG4gICAgaWYgKCFkcykge1xuICAgICAgLy8gRmFsbGJhY2s6IGNvbnN0cnVpcmUgbCdVUkwgZGVwdWlzIEFwcENvbmZpZy5jaGlsZERhdGFTb3VyY2VKc29uc1xuICAgICAgLy8gRm9ybWF0IElEIGNvbXBvc2l0ZToge3Jvb3REc0lkfS17Y2hpbGRLZXl9Wy17ZGF0YVZpZXdJZH1dXG4gICAgICAvLyBFeDogZGF0YVNvdXJjZV8yMy0xOWNiOTFkZGEyZS1sYXllci0xMy1kYXRhVmlld18yXG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBzdGF0ZTIgPSBnZXRBcHBTdG9yZSgpLmdldFN0YXRlKCk7XG4gICAgICAgIGNvbnN0IGFwcENvbmZpZzIgPVxuICAgICAgICAgIHN0YXRlMj8uYXBwU3RhdGVJbkJ1aWxkZXI/LmFwcENvbmZpZyB8fCBzdGF0ZTI/LmFwcENvbmZpZztcbiAgICAgICAgaWYgKGFwcENvbmZpZzIpIHtcbiAgICAgICAgICAvLyBTdXBwcmltZXIgbGUgc3VmZml4ZSAtZGF0YVZpZXdfTiBzaSBwcsOpc2VudFxuICAgICAgICAgIGNvbnN0IGR2TWF0Y2ggPSBkYXRhU291cmNlSWQubWF0Y2goL14oLispLShkYXRhVmlld19cXHcrKSQvKTtcbiAgICAgICAgICBjb25zdCBtYWluRHNJZDIgPSBkdk1hdGNoID8gZHZNYXRjaFsxXSA6IGRhdGFTb3VyY2VJZDtcbiAgICAgICAgICAvLyBFeHRyYWlyZSByb290RHNJZCBldCBjaGlsZEtleTogcm9vdERzSWQgPSBcImRhdGFTb3VyY2VfTlwiLCBjaGlsZEtleSA9IHRvdXQgbGUgcmVzdGVcbiAgICAgICAgICBjb25zdCByb290TWF0Y2ggPSBtYWluRHNJZDIubWF0Y2goL14oZGF0YVNvdXJjZV9cXGQrKS0oLispJC8pO1xuICAgICAgICAgIGlmIChyb290TWF0Y2gpIHtcbiAgICAgICAgICAgIGNvbnN0IHJvb3REc0lkID0gcm9vdE1hdGNoWzFdO1xuICAgICAgICAgICAgY29uc3QgY2hpbGRLZXkgPSByb290TWF0Y2hbMl07XG4gICAgICAgICAgICBjb25zdCByb290RHNDb25maWcgPSBhcHBDb25maWcyLmRhdGFTb3VyY2VzPy5bcm9vdERzSWRdIGFzIGFueTtcbiAgICAgICAgICAgIGNvbnN0IGNoaWxkQ29uZmlnID0gcm9vdERzQ29uZmlnPy5jaGlsZERhdGFTb3VyY2VKc29ucz8uW2NoaWxkS2V5XTtcbiAgICAgICAgICAgIGlmIChjaGlsZENvbmZpZz8udXJsKSB7XG4gICAgICAgICAgICAgIERFQlVHICYmXG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgICAgICBgW0RhdGFTb3VyY2VIZWxwZXJdIFVSTCBkZXB1aXMgQXBwQ29uZmlnIGNoaWxkRGF0YVNvdXJjZUpzb25zWyR7Y2hpbGRLZXl9XTogJHtjaGlsZENvbmZpZy51cmx9YCxcbiAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICByZXR1cm4gY2hpbGRDb25maWcudXJsO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCAoX2UyKSB7fVxuICAgICAgREVCVUcgJiZcbiAgICAgICAgY29uc29sZS5sb2coYFtEYXRhU291cmNlSGVscGVyXSBEYXRhU291cmNlICR7ZGF0YVNvdXJjZUlkfSBub24gdHJvdXbDqWApO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuXG4gICAgLy8gRXNzYXllciBkZSByw6ljdXDDqXJlciBsJ1VSTCBkZXB1aXMgZGlmZsOpcmVudGVzIHByb3ByacOpdMOpc1xuICAgIGNvbnN0IGRzQW55ID0gZHMgYXMgYW55O1xuXG4gICAgLy8gUG91ciBGZWF0dXJlTGF5ZXJEYXRhU291cmNlXG4gICAgaWYgKGRzQW55LnVybCkge1xuICAgICAgREVCVUcgJiYgY29uc29sZS5sb2coYFtEYXRhU291cmNlSGVscGVyXSBVUkwgdHJvdXbDqWU6ICR7ZHNBbnkudXJsfWApO1xuICAgICAgcmV0dXJuIGRzQW55LnVybDtcbiAgICB9XG5cbiAgICAvLyBQb3VyIGxlcyBzb3VzLWNvdWNoZXMgKGl0ZW1JZCArIGxheWVySWQpXG4gICAgaWYgKGRzQW55Lml0ZW1JZCAmJiBkc0FueS5sYXllcklkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIC8vIENvbnN0cnVpcmUgbCdVUkwgZGVwdWlzIGxlIHBvcnRhbFVybFxuICAgICAgY29uc3QgcG9ydGFsVXJsID0gZHNBbnkucG9ydGFsVXJsIHx8IFwiaHR0cHM6Ly93d3cuYXJjZ2lzLmNvbVwiO1xuICAgICAgY29uc3Qgc2VydmljZVVybCA9IGAke3BvcnRhbFVybH0vc2hhcmluZy9yZXN0L2NvbnRlbnQvaXRlbXMvJHtkc0FueS5pdGVtSWR9L2RhdGFgO1xuICAgICAgREVCVUcgJiZcbiAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgYFtEYXRhU291cmNlSGVscGVyXSBVUkwgY29uc3RydWl0ZTogJHtzZXJ2aWNlVXJsfS8ke2RzQW55LmxheWVySWR9YCxcbiAgICAgICAgKTtcbiAgICAgIHJldHVybiBgJHtzZXJ2aWNlVXJsfS8ke2RzQW55LmxheWVySWR9YDtcbiAgICB9XG5cbiAgICAvLyBBY2PDqWRlciBhdSBsYXllciBzb3VzLWphY2VudFxuICAgIGNvbnN0IGxheWVyID0gZHNBbnkubGF5ZXIgfHwgZHNBbnkuZmVhdHVyZUxheWVyIHx8IGRzQW55Ll9sYXllcjtcbiAgICBpZiAobGF5ZXI/LnVybCkge1xuICAgICAgREVCVUcgJiYgY29uc29sZS5sb2coYFtEYXRhU291cmNlSGVscGVyXSBVUkwgZGVwdWlzIGxheWVyOiAke2xheWVyLnVybH1gKTtcbiAgICAgIHJldHVybiBsYXllci51cmw7XG4gICAgfVxuXG4gICAgLy8gQWNjw6lkZXIgw6AgbGEgY29uZmlnIGR1IERhdGFTb3VyY2VcbiAgICBjb25zdCBkc0NvbmZpZyA9IGRzQW55LmRhdGFTb3VyY2VKc29uIHx8IGRzQW55LmRzSnNvbjtcbiAgICBpZiAoZHNDb25maWc/LnVybCkge1xuICAgICAgREVCVUcgJiZcbiAgICAgICAgY29uc29sZS5sb2coYFtEYXRhU291cmNlSGVscGVyXSBVUkwgZGVwdWlzIGNvbmZpZzogJHtkc0NvbmZpZy51cmx9YCk7XG4gICAgICByZXR1cm4gZHNDb25maWcudXJsO1xuICAgIH1cblxuICAgIERFQlVHICYmXG4gICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgYFtEYXRhU291cmNlSGVscGVyXSBJbXBvc3NpYmxlIGQnZXh0cmFpcmUgbCdVUkwgZGUgJHtkYXRhU291cmNlSWR9YCxcbiAgICAgICk7XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICBjb25zb2xlLmVycm9yKGBbRGF0YVNvdXJjZUhlbHBlcl0gRXJyZXVyIGV4dHJhY3Rpb24gVVJMOmAsIGUpO1xuICB9XG5cbiAgcmV0dXJuIG51bGw7XG59XG5cbi8qKlxuICogUsOpY3Vww6hyZSB0b3V0ZXMgbGVzIGluZm9ybWF0aW9ucyBkZXMgRGF0YVNvdXJjZXMgdXRpbGlzw6lzIHBhciBsZXMgd2lkZ2V0cyBUYWJsZS5cbiAqIFBhcmNvdXJ0IGxhIGNvbmZpZ3VyYXRpb24gZGUgbCdhcHAgcG91ciB0cm91dmVyIHRvdXMgbGVzIHdpZGdldHMgZGUgdHlwZSBUYWJsZVxuICogZXQgZXh0cmFpdCBsZXVycyBEYXRhU291cmNlcyBhdmVjIGxlcyBVUkxzIGNvcnJlc3BvbmRhbnRlcy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldEFsbFRhYmxlRGF0YVNvdXJjZXMod2lkZ2V0SWRzPzogc3RyaW5nW10pOiBEYXRhU291cmNlSW5mb1tdIHtcbiAgY29uc3QgcmVzdWx0czogRGF0YVNvdXJjZUluZm9bXSA9IFtdO1xuXG4gIHRyeSB7XG4gICAgLy8gT2J0ZW5pciBsYSBjb25maWcgZGUgbCdhcHBcbiAgICBjb25zdCBzdGF0ZSA9IGdldEFwcFN0b3JlKCkuZ2V0U3RhdGUoKTtcbiAgICBjb25zdCBhcHBDb25maWcgPSBzdGF0ZT8uYXBwU3RhdGVJbkJ1aWxkZXI/LmFwcENvbmZpZyB8fCBzdGF0ZT8uYXBwQ29uZmlnO1xuXG4gICAgaWYgKCFhcHBDb25maWc/LndpZGdldHMpIHtcbiAgICAgIERFQlVHICYmXG4gICAgICAgIGNvbnNvbGUubG9nKFwiW0RhdGFTb3VyY2VIZWxwZXJdIEF1Y3VuZSBjb25maWcgZGUgd2lkZ2V0cyB0cm91dsOpZVwiKTtcbiAgICAgIHJldHVybiByZXN1bHRzO1xuICAgIH1cblxuICAgIGNvbnN0IHdpZGdldHMgPSBhcHBDb25maWcud2lkZ2V0cztcbiAgICBjb25zdCBkYXRhU291cmNlcyA9IGFwcENvbmZpZy5kYXRhU291cmNlcyB8fCB7fTtcblxuICAgIC8vIFBhcmNvdXJpciB0b3VzIGxlcyB3aWRnZXRzXG4gICAgZm9yIChjb25zdCBbd2lkZ2V0SWQsIHdpZGdldENvbmZpZ10gb2YgT2JqZWN0LmVudHJpZXMod2lkZ2V0cykpIHtcbiAgICAgIC8vIEZJWDogc2kgdW5lIGxpc3RlIGQnSURzIGVzdCBmb3VybmllLCBuZSB0cmFpdGVyIHF1ZSBjZXV4LWzDoFxuICAgICAgaWYgKHdpZGdldElkcyAmJiB3aWRnZXRJZHMubGVuZ3RoID4gMCAmJiAhd2lkZ2V0SWRzLmluY2x1ZGVzKHdpZGdldElkKSkge1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgY29uc3Qgd2lkZ2V0ID0gd2lkZ2V0Q29uZmlnIGFzIGFueTtcbiAgICAgIGNvbnN0IHVyaSA9IHdpZGdldD8udXJpPy50b0xvd2VyQ2FzZSgpIHx8IFwiXCI7XG4gICAgICBjb25zdCBsYWJlbCA9IHdpZGdldD8ubGFiZWw/LnRvTG93ZXJDYXNlKCkgfHwgXCJcIjtcblxuICAgICAgLy8gRMOpdGVjdGVyIGxlcyB3aWRnZXRzIGRlIHR5cGUgVGFibGVcbiAgICAgIGNvbnN0IGlzVGFibGUgPVxuICAgICAgICB1cmkuaW5jbHVkZXMoXCJ0YWJsZVwiKSB8fFxuICAgICAgICB1cmkuaW5jbHVkZXMoXCJsaXN0XCIpIHx8XG4gICAgICAgIHVyaS5pbmNsdWRlcyhcImZlYXR1cmUtaW5mb1wiKSB8fFxuICAgICAgICBsYWJlbC5pbmNsdWRlcyhcInRhYmxlXCIpIHx8XG4gICAgICAgIGxhYmVsLmluY2x1ZGVzKFwidGFibGVhdVwiKTtcblxuICAgICAgaWYgKCFpc1RhYmxlKSBjb250aW51ZTtcblxuICAgICAgLy8gRXh0cmFpcmUgbGVzIERhdGFTb3VyY2VzIHV0aWxpc8Opc1xuICAgICAgY29uc3QgdXNlRGF0YVNvdXJjZXMgPSB3aWRnZXQ/LnVzZURhdGFTb3VyY2VzIHx8IFtdO1xuXG4gICAgICBmb3IgKGNvbnN0IHVzZWREcyBvZiB1c2VEYXRhU291cmNlcykge1xuICAgICAgICBjb25zdCBkc0lkID0gdXNlZERzPy5kYXRhU291cmNlSWQgfHwgdXNlZERzPy5pZDtcbiAgICAgICAgaWYgKCFkc0lkKSBjb250aW51ZTtcblxuICAgICAgICAvLyBSw6ljdXDDqXJlciBsJ1VSTCBkdSBEYXRhU291cmNlXG4gICAgICAgIGxldCBsYXllclVybCA9IGdldExheWVyVXJsRnJvbURhdGFTb3VyY2UoZHNJZCk7XG5cbiAgICAgICAgLy8gRmFsbGJhY2s6IGNoZXJjaGVyIGRhbnMgbGEgY29uZmlnXG4gICAgICAgIGlmICghbGF5ZXJVcmwgJiYgZGF0YVNvdXJjZXNbZHNJZF0pIHtcbiAgICAgICAgICBjb25zdCBkc0NvbmZpZyA9IGRhdGFTb3VyY2VzW2RzSWRdIGFzIGFueTtcbiAgICAgICAgICBsYXllclVybCA9IGRzQ29uZmlnPy51cmw7XG4gICAgICAgICAgaWYgKGRzQ29uZmlnPy5sYXllcklkICE9PSB1bmRlZmluZWQgJiYgbGF5ZXJVcmwpIHtcbiAgICAgICAgICAgIGxheWVyVXJsID0gYCR7bGF5ZXJVcmx9LyR7ZHNDb25maWcubGF5ZXJJZH1gO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChsYXllclVybCkge1xuICAgICAgICAgIC8vIE9idGVuaXIgbGUgZmlsdHJlIHJ1bnRpbWUgZHUgRGF0YVNvdXJjZSAocGFzIGp1c3RlIGxhIGNvbmZpZyBzdGF0aXF1ZSlcbiAgICAgICAgICAvLyBPbiBwYXNzZSB3aWRnZXRJZCBwb3VyIGNoZXJjaGVyIGF1c3NpIGRhbnMgbGEgY29uZmlnIGR1IHdpZGdldCBUYWJsZVxuICAgICAgICAgIGNvbnN0IHdoZXJlQ2xhdXNlID0gZ2V0RmlsdGVyRnJvbURhdGFTb3VyY2UoZHNJZCwgd2lkZ2V0SWQpO1xuXG4gICAgICAgICAgcmVzdWx0cy5wdXNoKHtcbiAgICAgICAgICAgIGRhdGFTb3VyY2VJZDogZHNJZCxcbiAgICAgICAgICAgIGxheWVyVXJsLFxuICAgICAgICAgICAgbGF5ZXJUaXRsZTogd2lkZ2V0Py5sYWJlbCB8fCB3aWRnZXRJZCxcbiAgICAgICAgICAgIHdoZXJlQ2xhdXNlLFxuICAgICAgICAgICAgd2lkZ2V0SWQsXG4gICAgICAgICAgfSk7XG5cbiAgICAgICAgICBERUJVRyAmJlxuICAgICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICAgIGBbRGF0YVNvdXJjZUhlbHBlcl0gVGFibGUgZMOpdGVjdMOpZTogJHt3aWRnZXQ/LmxhYmVsIHx8IHdpZGdldElkfWAsXG4gICAgICAgICAgICApO1xuICAgICAgICAgIERFQlVHICYmIGNvbnNvbGUubG9nKGBbRGF0YVNvdXJjZUhlbHBlcl0gICBEYXRhU291cmNlOiAke2RzSWR9YCk7XG4gICAgICAgICAgREVCVUcgJiYgY29uc29sZS5sb2coYFtEYXRhU291cmNlSGVscGVyXSAgIFVSTDogJHtsYXllclVybH1gKTtcbiAgICAgICAgICBERUJVRyAmJiBjb25zb2xlLmxvZyhgW0RhdGFTb3VyY2VIZWxwZXJdICAgV0hFUkU6ICR7d2hlcmVDbGF1c2V9YCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICBjb25zb2xlLmVycm9yKFwiW0RhdGFTb3VyY2VIZWxwZXJdIEVycmV1ciBnZXRBbGxUYWJsZURhdGFTb3VyY2VzOlwiLCBlKTtcbiAgfVxuXG4gIHJldHVybiByZXN1bHRzO1xufVxuXG4vKipcbiAqIEfDqW7DqHJlIHVuIHRva2VuIHBvdXIgdW5lIFVSTCBzcMOpY2lmaXF1ZSBlbiB1dGlsaXNhbnQgbGVzIGNyZWRlbnRpYWxzIGV4aXN0YW50cy5cbiAqIFV0aWxlIHF1YW5kIGxlIHNlcnZpY2UgY2libGUgbsOpY2Vzc2l0ZSB1biB0b2tlbiBkaWZmw6lyZW50LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZ2V0VG9rZW5Gb3JVcmwoc2VydmljZVVybDogc3RyaW5nKTogUHJvbWlzZTxzdHJpbmc+IHtcbiAgLy8gRCdhYm9yZCBlc3NheWVyIGxlIHRva2VuIGfDqW7DqXJhbFxuICBjb25zdCBtYWluVG9rZW4gPSBhd2FpdCBnZXRBdXRoVG9rZW4oKTtcbiAgaWYgKG1haW5Ub2tlbikgcmV0dXJuIG1haW5Ub2tlbjtcblxuICAvLyBTaW5vbiBlc3NheWVyIHZpYSBJZGVudGl0eU1hbmFnZXIgcG91ciBjZXR0ZSBVUkwgc3DDqWNpZmlxdWVcbiAgdHJ5IHtcbiAgICBjb25zdCBlc3JpSWQgPSAod2luZG93IGFzIGFueSkucmVxdWlyZT8uKFwiZXNyaS9pZGVudGl0eS9JZGVudGl0eU1hbmFnZXJcIik7XG4gICAgaWYgKGVzcmlJZD8uZ2V0Q3JlZGVudGlhbCkge1xuICAgICAgY29uc3QgY3JlZGVudGlhbCA9IGF3YWl0IGVzcmlJZC5nZXRDcmVkZW50aWFsKHNlcnZpY2VVcmwpO1xuICAgICAgaWYgKGNyZWRlbnRpYWw/LnRva2VuKSB7XG4gICAgICAgIHJldHVybiBjcmVkZW50aWFsLnRva2VuO1xuICAgICAgfVxuICAgIH1cbiAgfSBjYXRjaCAoZSkge1xuICAgIERFQlVHICYmXG4gICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgYFtEYXRhU291cmNlSGVscGVyXSBQYXMgZGUgY3JlZGVudGlhbCBwb3VyICR7c2VydmljZVVybH06YCxcbiAgICAgICAgZSxcbiAgICAgICk7XG4gIH1cblxuICByZXR1cm4gXCJcIjtcbn1cbiIsIi8qKlxuICogZ3Atc2VydmljZS1jbGllbnQudHNcbiAqIENsaWVudCBwb3VyIGxlIEdQIFNlcnZpY2UgQXJjR0lTIFNlcnZlciAobW9kZSBhc3luY2hyb25lKS5cbiAqXG4gKiBXb3JrZmxvdyA6XG4gKiAgIDEuIHN1Ym1pdEpvYiAg4oaSIFBPU1QgcGF5bG9hZCBKU09OIOKGkiByZcOnb2l0IGpvYklkXG4gKiAgIDIuIHBvbGxKb2IgICAg4oaSIEdFVCBqb2JJZC9zdGF0dXMgIOKGkiBhdHRlbmQgZXNyaUpvYlN1Y2NlZWRlZFxuICogICAzLiBnZXRSZXN1bHQgIOKGkiBHRVQgam9iSWQvcmVzdWx0cyDihpIgcsOpY3Vww6hyZSBsJ1VSTCBkdSBQREZcbiAqICAgNC4gZG93bmxvYWRQZGYg4oaSIGZldGNoIGJsb2IgICAgICAg4oaSIGTDqWNsZW5jaGUgbGUgdMOpbMOpY2hhcmdlbWVudFxuICpcbiAqIEF1dGhlbnRpZmljYXRpb24gOiB1dGlsaXNlIGVzcmkvaWRlbnRpdHkvSWRlbnRpdHlNYW5hZ2VyIChvZmZpY2llbCBFc3JpKVxuICovXG5cbmltcG9ydCB7IGxvYWRBcmNHSVNKU0FQSU1vZHVsZXMsIGdldEFwcFN0b3JlIH0gZnJvbSBcImppbXUtY29yZVwiO1xuaW1wb3J0IHsgdHlwZSBDYXB0dXJlUmVzdWx0IH0gZnJvbSBcIi4vY2FwdHVyZS1lbmdpbmVcIjtcblxuLy8gTWV0dHJlIMOgIHRydWUgdW5pcXVlbWVudCBwb3VyIGTDqWJvZ3VlciBlbiBkw6l2ZWxvcHBlbWVudFxuY29uc3QgREVCVUcgPSB0cnVlO1xuXG4vLyBDYWNoZSBwb3VyIElkZW50aXR5TWFuYWdlclxubGV0IGVzcmlJZGVudGl0eU1hbmFnZXI6IGFueSA9IG51bGw7XG5cbmV4cG9ydCBpbnRlcmZhY2UgR1BKb2JTdGF0dXMge1xuICBqb2JJZDogc3RyaW5nO1xuICBqb2JTdGF0dXM6IHN0cmluZztcbiAgcHJvZ3Jlc3M6IG51bWJlcjtcbiAgbWVzc2FnZXM6IHN0cmluZ1tdO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIEdQUmVzdWx0IHtcbiAgcGRmVXJsOiBzdHJpbmc7XG4gIHBkZlBhdGg6IHN0cmluZztcbiAgcmVzdWx0SnNvbjogYW55O1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIEdQU2VydmljZU9wdGlvbnMge1xuICBncFNlcnZpY2VVcmw6IHN0cmluZztcbiAgcG9sbGluZ0ludGVydmFsTXM6IG51bWJlcjtcbiAgam9iVGltZW91dE1zOiBudW1iZXI7XG59XG5cbi8qKlxuICogw4lsw6ltZW50IGR1IHJhcHBvcnQgdGVsIHF1ZSBkw6lmaW5pIGRhbnMgbGUgc2V0dGluZyBkdSB3aWRnZXQuXG4gKiBEb2l0IHJlc3RlciBhbGlnbsOpIGF2ZWMgUmVwb3J0RWxlbWVudCBkZSBjb25maWcudHMuXG4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgUmVwb3J0RWxlbWVudFBheWxvYWQge1xuICBpZDogc3RyaW5nO1xuICB0aXRsZTogc3RyaW5nO1xuICB0eXBlOiBcIm1hcFwiIHwgXCJjaGFydFwiIHwgXCJ0YWJsZVwiO1xuICB3aWRnZXRJZD86IHN0cmluZztcbiAgd2lkZ2V0TGFiZWw/OiBzdHJpbmc7XG4gIGRlc2NyaXB0aW9uPzogc3RyaW5nO1xufVxuXG4vKipcbiAqIENvbnN0cnVpdCBsZSBwYXlsb2FkIEpTT04gw6AgZW52b3llciBhdSBHUCBTZXJ2aWNlXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBidWlsZFBheWxvYWQoXG4gIGNhcHR1cmVSZXN1bHQ6IENhcHR1cmVSZXN1bHQsXG4gIHRpdGxlOiBzdHJpbmcsXG4gIG9yZ2FuaXNtZTogc3RyaW5nLFxuICBxdWFsaXR5OiBzdHJpbmcsXG4gIGluY2x1ZGVTdGF0czogYm9vbGVhbixcbiAgYXV0aFRva2VuPzogc3RyaW5nLFxuICByZXBvcnRFbGVtZW50cz86IFJlcG9ydEVsZW1lbnRQYXlsb2FkW10sXG4gIGdlbmVyYXRlUGRmPzogYm9vbGVhbixcbik6IGFueSB7XG4gIGNvbnN0IHBheWxvYWQgPSB7XG4gICAgcmVwb3J0X3RpdGxlOiB0aXRsZSxcbiAgICBvcmdhbmlzbWUsXG4gICAgcXVhbGl0eSxcbiAgICBpbmNsdWRlX3N0YXRzOiBpbmNsdWRlU3RhdHMsXG4gICAgLy8g4pSA4pSAIE5vdXZlYXV4IGNoYW1wcyBkZXB1aXMgbGEgcmVmb250ZSBVSSDilIDilIBcbiAgICAvLyBMaXN0ZSBvcmRvbm7DqWUgZCfDqWzDqW1lbnRzIHRlbHMgcXVlIGTDqWZpbmlzIGRhbnMgbGUgc2V0dGluZ1xuICAgIC8vICh0aXRyZSwgdHlwZSwgZGVzY3JpcHRpb24pLiBMZSB0b29sYm94IHV0aWxpc2UgY2V0IG9yZHJlIHBvdXJcbiAgICAvLyBzdHJ1Y3R1cmVyIGxlIHJhcHBvcnQgYXUgbGlldSBkZSBsJ29yZHJlIGRlcyBjYXB0dXJlcyBET00uXG4gICAgcmVwb3J0X2VsZW1lbnRzOiAocmVwb3J0RWxlbWVudHMgPz8gW10pLm1hcCgoZWwpID0+ICh7XG4gICAgICBpZDogZWwuaWQsXG4gICAgICB0aXRsZTogZWwudGl0bGUgfHwgXCJcIixcbiAgICAgIHR5cGU6IGVsLnR5cGUsXG4gICAgICB3aWRnZXRfaWQ6IGVsLndpZGdldElkIHx8IFwiXCIsXG4gICAgICB3aWRnZXRfbGFiZWw6IGVsLndpZGdldExhYmVsIHx8IFwiXCIsXG4gICAgICBkZXNjcmlwdGlvbjogZWwuZGVzY3JpcHRpb24gfHwgXCJcIixcbiAgICB9KSksXG4gICAgLy8gU2kgdHJ1ZSwgbGUgdG9vbGJveCBwcm9kdWl0IGF1c3NpIHVuIFBERiBlbiBwbHVzIGR1IERPQ1hcbiAgICBnZW5lcmF0ZV9wZGY6ICEhZ2VuZXJhdGVQZGYsXG4gICAgYXV0aF90b2tlbjogYXV0aFRva2VuIHx8IFwiXCIsIC8vIFRva2VuIHBvdXIgRmVhdHVyZSBMYXllcnMgc8OpY3VyaXPDqXNcbiAgICAvLyBTaSBoeWJyaWQgbWFwcy9jaGFydHMgZXhpc3RlbnQsIHZpZGVyIGxlcyBhbmNpZW5zIHRhYmxlYXV4IHBvdXIgw6l2aXRlciBkdXBsaWNhdGlvblxuICAgIC8vIExlIHNlcnZldXIgdXRpbGlzZSBoeWJyaWRfbWFwcy9oeWJyaWRfY2hhcnRzIGVuIHByaW9yaXTDqVxuICAgIG1hcF9pbWFnZXM6XG4gICAgICBjYXB0dXJlUmVzdWx0Lm1hcHMgJiYgY2FwdHVyZVJlc3VsdC5tYXBzLmxlbmd0aCA+IDBcbiAgICAgICAgPyBbXVxuICAgICAgICA6IGNhcHR1cmVSZXN1bHQubWFwSW1hZ2VzLm1hcCgoaW1nKSA9PiAoe1xuICAgICAgICAgICAgZGF0YTogaW1nLmRhdGEsXG4gICAgICAgICAgICB0aXRsZTogaW1nLnRpdGxlLFxuICAgICAgICAgIH0pKSxcbiAgICBjaGFydF9pbWFnZXM6XG4gICAgICBjYXB0dXJlUmVzdWx0LmNoYXJ0cyAmJiBjYXB0dXJlUmVzdWx0LmNoYXJ0cy5sZW5ndGggPiAwXG4gICAgICAgID8gW11cbiAgICAgICAgOiBjYXB0dXJlUmVzdWx0LmNoYXJ0SW1hZ2VzLm1hcCgoaW1nKSA9PiAoe1xuICAgICAgICAgICAgZGF0YTogaW1nLmRhdGEsXG4gICAgICAgICAgICB0aXRsZTogaW1nLnRpdGxlLFxuICAgICAgICAgIH0pKSxcbiAgICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgICAvLyAgTk9VVkVMTEUgU1RSVUNUVVJFIEhZQlJJREU6IGNoYXJ0cyBhdmVjIGNvbmZpZ1xuICAgIC8vICBQZXJtZXQgcsOpZ8OpbsOpcmF0aW9uIHNlcnZldXIgc2kgaW1hZ2Ugbm9uIGRpc3BvbmlibGVcbiAgICAvLyAgbGF5ZXJVcmwgKyBmaWVsZHMgcGVybWV0dGVudCBxdWVyeSBjw7R0w6kgQXJjR0lTIFByb1xuICAgIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICAgIGNoYXJ0czogKGNhcHR1cmVSZXN1bHQuY2hhcnRzIHx8IFtdKS5tYXAoKGNoYXJ0KSA9PiAoe1xuICAgICAgdGl0bGU6IGNoYXJ0LnRpdGxlLFxuICAgICAgaW1hZ2U6IGNoYXJ0LmltYWdlIHx8IG51bGwsXG4gICAgICBtb2RlOiBjaGFydC5tb2RlLFxuICAgICAgY29uZmlnOiBjaGFydC5jb25maWdcbiAgICAgICAgPyB7XG4gICAgICAgICAgICBjaGFydF90eXBlOiBjaGFydC5jb25maWcuY2hhcnRUeXBlLFxuICAgICAgICAgICAgdGl0bGU6IGNoYXJ0LmNvbmZpZy50aXRsZSxcbiAgICAgICAgICAgIGRhdGE6IGNoYXJ0LmNvbmZpZy5kYXRhLFxuICAgICAgICAgICAgc2VyaWVzOiBjaGFydC5jb25maWcuc2VyaWVzIHx8IFtdLFxuICAgICAgICAgICAgY2F0ZWdvcmllczogY2hhcnQuY29uZmlnLmNhdGVnb3JpZXMgfHwgW10sXG4gICAgICAgICAgICBjb2xvcnM6IGNoYXJ0LmNvbmZpZy5jb2xvcnMgfHwgW10sXG4gICAgICAgICAgICB4X2F4aXNfbGFiZWw6IGNoYXJ0LmNvbmZpZy54QXhpc0xhYmVsIHx8IFwiXCIsXG4gICAgICAgICAgICB5X2F4aXNfbGFiZWw6IGNoYXJ0LmNvbmZpZy55QXhpc0xhYmVsIHx8IFwiXCIsXG4gICAgICAgICAgICAvLyBQb3VyIHF1ZXJ5IGPDtHTDqSBzZXJ2ZXVyIHNhbnMgc2NyZWVuc2hvdFxuICAgICAgICAgICAgbGF5ZXJfdXJsOiBjaGFydC5jb25maWcubGF5ZXJVcmwgfHwgXCJcIixcbiAgICAgICAgICAgIGNhdGVnb3J5X2ZpZWxkOiBjaGFydC5jb25maWcuY2F0ZWdvcnlGaWVsZCB8fCBcIlwiLFxuICAgICAgICAgICAgdmFsdWVfZmllbGQ6IGNoYXJ0LmNvbmZpZy52YWx1ZUZpZWxkIHx8IFwiXCIsXG4gICAgICAgICAgICB3aGVyZV9jbGF1c2U6IGNoYXJ0LmNvbmZpZy53aGVyZUNsYXVzZSB8fCBcIlwiLFxuICAgICAgICAgIH1cbiAgICAgICAgOiBudWxsLFxuICAgIH0pKSxcbiAgICBpbmRpY2F0b3Jfc2NyZWVuc2hvdHM6IGNhcHR1cmVSZXN1bHQuaW5kaWNhdG9yU2NyZWVuc2hvdHMubWFwKChpbWcpID0+ICh7XG4gICAgICBkYXRhOiBpbWcuZGF0YSxcbiAgICAgIHRpdGxlOiBpbWcudGl0bGUsXG4gICAgfSkpLFxuICAgIG90aGVyX3dpZGdldHM6IGNhcHR1cmVSZXN1bHQub3RoZXJXaWRnZXRzLm1hcCgoaW1nKSA9PiAoe1xuICAgICAgZGF0YTogaW1nLmRhdGEsXG4gICAgICB0aXRsZTogaW1nLnRpdGxlLFxuICAgIH0pKSxcbiAgICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgICAvLyAgQ0FSVEVTIEhZQlJJREVTOiBjb25maWcgKyBpbWFnZSBwb3VyIGV4cG9ydCBBcmNHSVMgUHJvXG4gICAgLy8gIFBlcm1ldCByw6lnw6luw6lyYXRpb24gaGF1dGUgcXVhbGl0w6kgdmlhIGFyY3B5Lm1wXG4gICAgLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gICAgbWFwczogKGNhcHR1cmVSZXN1bHQubWFwcyB8fCBbXSkubWFwKChtKSA9PiAoe1xuICAgICAgdGl0bGU6IG0udGl0bGUgfHwgXCJDYXJ0ZVwiLFxuICAgICAgaW1hZ2U6IG0uaW1hZ2UgfHwgbnVsbCxcbiAgICAgIG1vZGU6IG0ubW9kZSB8fCBcImltYWdlXCIsXG4gICAgICBjb25maWc6IG0uY29uZmlnXG4gICAgICAgID8ge1xuICAgICAgICAgICAgd2ViTWFwSWQ6IG0uY29uZmlnLndlYk1hcElkIHx8IFwiXCIsXG4gICAgICAgICAgICBiYXNlbWFwOiBtLmNvbmZpZy5iYXNlbWFwIHx8IFwiXCIsXG4gICAgICAgICAgICBsYXllcnM6IG0uY29uZmlnLmxheWVycyB8fCBbXSxcbiAgICAgICAgICAgIGV4dGVudDogbS5leHRlbnQgfHwgbS5jb25maWcuZXh0ZW50IHx8IG51bGwsXG4gICAgICAgICAgICB3ZWJNYXBBc0pTT046IG0uY29uZmlnLndlYk1hcEFzSlNPTiB8fCBcIlwiLFxuICAgICAgICAgIH1cbiAgICAgICAgOiBudWxsLFxuICAgICAgZXh0ZW50OiBtLmV4dGVudCB8fCBudWxsLFxuICAgIH0pKSxcbiAgICB0YWJsZV9kYXRhOiBjYXB0dXJlUmVzdWx0LnRhYmxlRGF0YSxcbiAgICBpbmRpY2F0b3JfdmFsdWVzOiBjYXB0dXJlUmVzdWx0LmluZGljYXRvclZhbHVlcyxcbiAgICBtYXBfZXh0ZW50OiBjYXB0dXJlUmVzdWx0Lm1hcEV4dGVudCxcbiAgfTtcblxuICBpZiAoREVCVUcpIHtcbiAgICBjb25zb2xlLmxvZyhcIltFeHBvcnQgUERGXSDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcIik7XG4gICAgY29uc29sZS5sb2coXCJbRXhwb3J0IFBERl0gUEFZTE9BRCBERUJVRzpcIik7XG4gICAgY29uc29sZS5sb2coXCJbRXhwb3J0IFBERl0gICAtIHJlcG9ydF90aXRsZTpcIiwgcGF5bG9hZC5yZXBvcnRfdGl0bGUpO1xuICAgIGNvbnNvbGUubG9nKFwiW0V4cG9ydCBQREZdICAgLSBvcmdhbmlzbWU6XCIsIHBheWxvYWQub3JnYW5pc21lKTtcbiAgICBjb25zb2xlLmxvZyhcIltFeHBvcnQgUERGXSAgIC0gcXVhbGl0eTpcIiwgcGF5bG9hZC5xdWFsaXR5KTtcbiAgICBjb25zb2xlLmxvZyhcbiAgICAgIFwiW0V4cG9ydCBQREZdICAgLSBtYXBfaW1hZ2VzOlwiLFxuICAgICAgcGF5bG9hZC5tYXBfaW1hZ2VzLmxlbmd0aCxcbiAgICAgIFwiaW1hZ2VzXCIsXG4gICAgKTtcbiAgICBwYXlsb2FkLm1hcF9pbWFnZXMuZm9yRWFjaCgoaW1nLCBpKSA9PiB7XG4gICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgYFtFeHBvcnQgUERGXSAgICAgWyR7aX1dIHRpdGxlPVwiJHtpbWcudGl0bGV9XCIsIGRhdGEubGVuZ3RoPSR7aW1nLmRhdGE/Lmxlbmd0aCB8fCAwfWAsXG4gICAgICApO1xuICAgIH0pO1xuICAgIGNvbnNvbGUubG9nKFxuICAgICAgXCJbRXhwb3J0IFBERl0gICAtIGNoYXJ0X2ltYWdlczpcIixcbiAgICAgIHBheWxvYWQuY2hhcnRfaW1hZ2VzLmxlbmd0aCxcbiAgICAgIFwiaW1hZ2VzXCIsXG4gICAgKTtcbiAgICBwYXlsb2FkLmNoYXJ0X2ltYWdlcy5mb3JFYWNoKChpbWcsIGkpID0+IHtcbiAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICBgW0V4cG9ydCBQREZdICAgICBbJHtpfV0gdGl0bGU9XCIke2ltZy50aXRsZX1cIiwgZGF0YS5sZW5ndGg9JHtpbWcuZGF0YT8ubGVuZ3RoIHx8IDB9YCxcbiAgICAgICk7XG4gICAgfSk7XG4gICAgY29uc29sZS5sb2coXG4gICAgICBcIltFeHBvcnQgUERGXSAgIC0gY2hhcnRzIChoeWJyaWRlKTpcIixcbiAgICAgIHBheWxvYWQuY2hhcnRzLmxlbmd0aCxcbiAgICAgIFwiZ3JhcGhpcXVlc1wiLFxuICAgICk7XG4gICAgcGF5bG9hZC5jaGFydHMuZm9yRWFjaCgoY2hhcnQ6IGFueSwgaTogbnVtYmVyKSA9PiB7XG4gICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgYFtFeHBvcnQgUERGXSAgICAgWyR7aX1dIHRpdGxlPVwiJHtjaGFydC50aXRsZX1cIiwgbW9kZT0ke2NoYXJ0Lm1vZGV9LCBjb25maWc9JHtjaGFydC5jb25maWcgPyBjaGFydC5jb25maWcuY2hhcnRfdHlwZSA6IFwibm9uXCJ9YCxcbiAgICAgICk7XG4gICAgICBpZiAoY2hhcnQuY29uZmlnPy5sYXllcl91cmwpIHtcbiAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgYFtFeHBvcnQgUERGXSAgICAgICAtPiBsYXllcl91cmw6ICR7Y2hhcnQuY29uZmlnLmxheWVyX3VybH1gLFxuICAgICAgICApO1xuICAgICAgfVxuICAgIH0pO1xuICAgIGNvbnNvbGUubG9nKFxuICAgICAgXCJbRXhwb3J0IFBERl0gICAtIGluZGljYXRvcl9zY3JlZW5zaG90czpcIixcbiAgICAgIHBheWxvYWQuaW5kaWNhdG9yX3NjcmVlbnNob3RzLmxlbmd0aCxcbiAgICAgIFwiaW1hZ2VzXCIsXG4gICAgKTtcbiAgICBjb25zb2xlLmxvZyhcbiAgICAgIFwiW0V4cG9ydCBQREZdICAgLSBvdGhlcl93aWRnZXRzOlwiLFxuICAgICAgcGF5bG9hZC5vdGhlcl93aWRnZXRzLmxlbmd0aCxcbiAgICAgIFwiaW1hZ2VzXCIsXG4gICAgKTtcbiAgICBjb25zb2xlLmxvZyhcbiAgICAgIFwiW0V4cG9ydCBQREZdICAgLSB0YWJsZV9kYXRhOlwiLFxuICAgICAgcGF5bG9hZC50YWJsZV9kYXRhLmxlbmd0aCxcbiAgICAgIFwidGFibGVzXCIsXG4gICAgKTtcbiAgICBwYXlsb2FkLnRhYmxlX2RhdGEuZm9yRWFjaCgodGFibGUsIGkpID0+IHtcbiAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICBgW0V4cG9ydCBQREZdICAgICBbJHtpfV0gdGl0bGU9XCIke3RhYmxlLnRpdGxlfVwiLCByb3dzPSR7dGFibGUucm93cz8ubGVuZ3RoIHx8IDB9YCxcbiAgICAgICk7XG4gICAgfSk7XG4gICAgY29uc29sZS5sb2coXG4gICAgICBcIltFeHBvcnQgUERGXSAgIC0gaW5kaWNhdG9yX3ZhbHVlczpcIixcbiAgICAgIHBheWxvYWQuaW5kaWNhdG9yX3ZhbHVlcy5sZW5ndGgsXG4gICAgKTtcbiAgICBjb25zb2xlLmxvZyhcbiAgICAgIFwiW0V4cG9ydCBQREZdIFBheWxvYWQgc2l6ZTpcIixcbiAgICAgIEpTT04uc3RyaW5naWZ5KHBheWxvYWQpLmxlbmd0aCxcbiAgICAgIFwiY2hhcnNcIixcbiAgICApO1xuICAgIGNvbnNvbGUubG9nKFwiW0V4cG9ydCBQREZdIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFwiKTtcbiAgfVxuXG4gIHJldHVybiBwYXlsb2FkO1xufVxuXG4vKipcbiAqIENoYXJnZSBsJ0lkZW50aXR5TWFuYWdlciBkZSBsJ0FQSSBBcmNHSVMgSlNcbiAqL1xuYXN5bmMgZnVuY3Rpb24gbG9hZElkZW50aXR5TWFuYWdlcigpOiBQcm9taXNlPGFueT4ge1xuICBpZiAoZXNyaUlkZW50aXR5TWFuYWdlciAhPSBudWxsKSB7XG4gICAgcmV0dXJuIGVzcmlJZGVudGl0eU1hbmFnZXI7XG4gIH1cbiAgdHJ5IHtcbiAgICBjb25zdCBtb2R1bGVzID0gYXdhaXQgbG9hZEFyY0dJU0pTQVBJTW9kdWxlcyhbXG4gICAgICBcImVzcmkvaWRlbnRpdHkvSWRlbnRpdHlNYW5hZ2VyXCIsXG4gICAgXSk7XG4gICAgZXNyaUlkZW50aXR5TWFuYWdlciA9IG1vZHVsZXNbMF07XG4gICAgcmV0dXJuIGVzcmlJZGVudGl0eU1hbmFnZXI7XG4gIH0gY2F0Y2ggKGVycikge1xuICAgIGNvbnNvbGUud2FybihcIkltcG9zc2libGUgZGUgY2hhcmdlciBJZGVudGl0eU1hbmFnZXI6XCIsIGVycik7XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cbn1cblxuLyoqXG4gKiBSw6ljdXDDqHJlIGxlIHRva2VuIGQnYXV0aGVudGlmaWNhdGlvbiB2aWEgSWRlbnRpdHlNYW5hZ2VyIChtw6l0aG9kZSBvZmZpY2llbGxlIEVzcmkpXG4gKlxuICogQXBwcm9jaGVzIGRhbnMgbCdvcmRyZSA6XG4gKiAxLiBJZGVudGl0eU1hbmFnZXIuZ2V0Q3JlZGVudGlhbCgpIC0gcG91ciBzZXJ2aWNlcyBzw6ljdXJpc8Opc1xuICogMi4gQ3JlZGVudGlhbHMgZXhpc3RhbnRlcyBkYW5zIElkZW50aXR5TWFuYWdlclxuICogMy4gVG9rZW4gZHUgcG9ydGFpbCBkZXB1aXMgZ2V0QXBwU3RvcmUoKVxuICovXG5hc3luYyBmdW5jdGlvbiBnZXRUb2tlbihzZXJ2aWNlVXJsOiBzdHJpbmcpOiBQcm9taXNlPHN0cmluZyB8IG51bGw+IHtcbiAgdHJ5IHtcbiAgICAvLyBNw6l0aG9kZSAxOiBVdGlsaXNlciBJZGVudGl0eU1hbmFnZXIuZ2V0Q3JlZGVudGlhbCAob2ZmaWNpZWwgRXNyaSlcbiAgICBjb25zdCBpZGVudGl0eU1hbmFnZXIgPSBhd2FpdCBsb2FkSWRlbnRpdHlNYW5hZ2VyKCk7XG4gICAgaWYgKGlkZW50aXR5TWFuYWdlciAhPSBudWxsKSB7XG4gICAgICB0cnkge1xuICAgICAgICAvLyBDaGVyY2hlciBkYW5zIGxlcyBjcmVkZW50aWFscyBleGlzdGFudGVzIChwYXIgVVJMIGR1IHNlcnZldXIgUkVTVClcbiAgICAgICAgY29uc3Qgc2VydmVyVXJsID0gc2VydmljZVVybC5zcGxpdChcIi9yZXN0L1wiKVswXSArIFwiL3Jlc3Qvc2VydmljZXNcIjtcbiAgICAgICAgY29uc3Qgc2VydmVyQ3JlZGVudGlhbCA9IGlkZW50aXR5TWFuYWdlci5maW5kQ3JlZGVudGlhbChzZXJ2ZXJVcmwpO1xuICAgICAgICBpZiAoc2VydmVyQ3JlZGVudGlhbD8udG9rZW4pIHtcbiAgICAgICAgICByZXR1cm4gc2VydmVyQ3JlZGVudGlhbC50b2tlbjtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCAoZmluZEVycikge1xuICAgICAgICBjb25zb2xlLmRlYnVnKFwiSWRlbnRpdHlNYW5hZ2VyLmZpbmRDcmVkZW50aWFsOlwiLCBmaW5kRXJyKTtcbiAgICAgIH1cblxuICAgICAgdHJ5IHtcbiAgICAgICAgLy8gRXNzYXllciBkJ29idGVuaXIgdW4gY3JlZGVudGlhbCAoc2FucyBwb3B1cClcbiAgICAgICAgY29uc3Qgc2VydmVyVXJsID0gc2VydmljZVVybC5zcGxpdChcIi9yZXN0L1wiKVswXSArIFwiL3Jlc3Qvc2VydmljZXNcIjtcbiAgICAgICAgY29uc3QgbmV3Q3JlZGVudGlhbCA9IGF3YWl0IGlkZW50aXR5TWFuYWdlci5nZXRDcmVkZW50aWFsKHNlcnZlclVybCwge1xuICAgICAgICAgIHByb21wdDogZmFsc2UsXG4gICAgICAgIH0pO1xuICAgICAgICBpZiAobmV3Q3JlZGVudGlhbD8udG9rZW4pIHtcbiAgICAgICAgICByZXR1cm4gbmV3Q3JlZGVudGlhbC50b2tlbjtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCAoY3JlZEVycikge1xuICAgICAgICAvLyBnZXRDcmVkZW50aWFsIHBldXQgw6ljaG91ZXIgc2kgcGFzIGF1dGhlbnRpZmnDqVxuICAgICAgICBjb25zb2xlLmRlYnVnKFwiSWRlbnRpdHlNYW5hZ2VyLmdldENyZWRlbnRpYWw6XCIsIGNyZWRFcnIpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIE3DqXRob2RlIDI6IFLDqWN1cMOpcmVyIGxlIHRva2VuIGRlcHVpcyBsJ8OpdGF0IGRlIGwnYXBwIEV4QlxuICAgIGNvbnN0IGFwcFN0YXRlID0gZ2V0QXBwU3RvcmUoKT8uZ2V0U3RhdGUoKTtcbiAgICBpZiAoYXBwU3RhdGU/LnVzZXI/LnRva2VuKSB7XG4gICAgICByZXR1cm4gYXBwU3RhdGUudXNlci50b2tlbjtcbiAgICB9XG5cbiAgICAvLyBNw6l0aG9kZSAzOiBUb2tlbiBkdSBwb3J0YWlsXG4gICAgaWYgKGFwcFN0YXRlPy5wb3J0YWxTZWxmPy50b2tlbikge1xuICAgICAgcmV0dXJuIGFwcFN0YXRlLnBvcnRhbFNlbGYudG9rZW47XG4gICAgfVxuICB9IGNhdGNoIChlcnIpIHtcbiAgICBjb25zb2xlLndhcm4oXCJFcnJldXIgcsOpY3Vww6lyYXRpb24gdG9rZW46XCIsIGVycik7XG4gIH1cbiAgcmV0dXJuIG51bGw7XG59XG5cbi8qKlxuICogU291bWV0IHVuIGpvYiBhc3luY2hyb25lIGF1IEdQIFNlcnZpY2VcbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHN1Ym1pdEpvYihcbiAgc2VydmljZVVybDogc3RyaW5nLFxuICBwYXlsb2FkOiBhbnksXG4pOiBQcm9taXNlPHN0cmluZz4ge1xuICBjb25zdCBzdWJtaXRVcmwgPSBgJHtzZXJ2aWNlVXJsfS9zdWJtaXRKb2JgO1xuICBjb25zb2xlLmxvZyhcIltHUCBTZXJ2aWNlXSBzdWJtaXRKb2IgVVJMOlwiLCBzdWJtaXRVcmwpO1xuXG4gIC8vIE9idGVuaXIgbGUgdG9rZW4gZCdhdXRoZW50aWZpY2F0aW9uXG4gIGxldCB0b2tlbjogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIHRyeSB7XG4gICAgdG9rZW4gPSBhd2FpdCBnZXRUb2tlbihzZXJ2aWNlVXJsKTtcbiAgfSBjYXRjaCAodG9rZW5FcnIpIHtcbiAgICBjb25zb2xlLndhcm4oXCJbR1AgU2VydmljZV0gRXJyZXVyIGdldFRva2VuIChpZ25vcsOpZSk6XCIsIHRva2VuRXJyKTtcbiAgfVxuXG4gIGNvbnN0IGZvcm1EYXRhID0gbmV3IEZvcm1EYXRhKCk7XG4gIGZvcm1EYXRhLmFwcGVuZChcInBheWxvYWRfanNvblwiLCBKU09OLnN0cmluZ2lmeShwYXlsb2FkKSk7XG4gIGZvcm1EYXRhLmFwcGVuZChcImZcIiwgXCJqc29uXCIpO1xuICBpZiAodG9rZW4gIT0gbnVsbCkge1xuICAgIGZvcm1EYXRhLmFwcGVuZChcInRva2VuXCIsIHRva2VuKTtcbiAgfVxuXG4gIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2goc3VibWl0VXJsLCB7XG4gICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICBib2R5OiBmb3JtRGF0YSxcbiAgICBjcmVkZW50aWFsczogXCJpbmNsdWRlXCIsXG4gIH0pO1xuXG4gIGlmICghcmVzcG9uc2Uub2spIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoXG4gICAgICBgRXJyZXVyIEhUVFAgJHtyZXNwb25zZS5zdGF0dXN9IGxvcnMgZGUgbGEgc291bWlzc2lvbiBkdSBqb2JgLFxuICAgICk7XG4gIH1cblxuICBjb25zdCBkYXRhID0gYXdhaXQgcmVzcG9uc2UuanNvbigpO1xuXG4gIGlmIChkYXRhLmVycm9yICE9IG51bGwpIHtcbiAgICBjb25zdCBlcnJNc2cgPVxuICAgICAgZGF0YS5lcnJvci5tZXNzYWdlID8/IGRhdGEuZXJyb3IuZGVzY3JpcHRpb24gPz8gXCJFcnJldXIgR1AgU2VydmljZVwiO1xuICAgIHRocm93IG5ldyBFcnJvcihlcnJNc2cpO1xuICB9XG5cbiAgaWYgKGRhdGEuam9iSWQgPT0gbnVsbCkge1xuICAgIHRocm93IG5ldyBFcnJvcihcIlBhcyBkZSBqb2JJZCBkYW5zIGxhIHLDqXBvbnNlIGR1IHNlcnZldXJcIik7XG4gIH1cblxuICByZXR1cm4gZGF0YS5qb2JJZCBhcyBzdHJpbmc7XG59XG5cbi8qKlxuICogSW50ZXJyb2dlIGxlIHN0YXR1dCBkJ3VuIGpvYlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gY2hlY2tKb2JTdGF0dXMoXG4gIHNlcnZpY2VVcmw6IHN0cmluZyxcbiAgam9iSWQ6IHN0cmluZyxcbiAgdG9rZW4/OiBzdHJpbmcgfCBudWxsLFxuKTogUHJvbWlzZTxHUEpvYlN0YXR1cz4ge1xuICBjb25zdCB0b2tlblBhcmFtID0gdG9rZW4gIT0gbnVsbCA/IGAmdG9rZW49JHtlbmNvZGVVUklDb21wb25lbnQodG9rZW4pfWAgOiBcIlwiO1xuICBjb25zdCBzdGF0dXNVcmwgPSBgJHtzZXJ2aWNlVXJsfS9qb2JzLyR7am9iSWR9P2Y9anNvbiR7dG9rZW5QYXJhbX1gO1xuXG4gIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2goc3RhdHVzVXJsLCB7IGNyZWRlbnRpYWxzOiBcImluY2x1ZGVcIiB9KTtcbiAgaWYgKCFyZXNwb25zZS5vaykge1xuICAgIHRocm93IG5ldyBFcnJvcihcbiAgICAgIGBFcnJldXIgSFRUUCAke3Jlc3BvbnNlLnN0YXR1c30gbG9ycyBkZSBsYSB2w6lyaWZpY2F0aW9uIGR1IGpvYmAsXG4gICAgKTtcbiAgfVxuXG4gIGNvbnN0IGRhdGEgPSBhd2FpdCByZXNwb25zZS5qc29uKCk7XG5cbiAgLy8gRXh0cmFpcmUgbGVzIG1lc3NhZ2VzXG4gIGNvbnN0IG1lc3NhZ2VzOiBzdHJpbmdbXSA9IFtdO1xuICBpZiAoQXJyYXkuaXNBcnJheShkYXRhLm1lc3NhZ2VzKSkge1xuICAgIGZvciAoY29uc3QgbXNnIG9mIGRhdGEubWVzc2FnZXMpIHtcbiAgICAgIGlmICh0eXBlb2YgbXNnID09PSBcInN0cmluZ1wiKSB7XG4gICAgICAgIG1lc3NhZ2VzLnB1c2gobXNnKTtcbiAgICAgIH0gZWxzZSBpZiAobXNnLmRlc2NyaXB0aW9uICE9IG51bGwpIHtcbiAgICAgICAgbWVzc2FnZXMucHVzaChtc2cuZGVzY3JpcHRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIC8vIENhbGN1bGVyIGxhIHByb2dyZXNzaW9uIGFwcHJveGltYXRpdmVcbiAgbGV0IHByb2dyZXNzID0gMDtcbiAgY29uc3Qgc3RhdHVzID0gZGF0YS5qb2JTdGF0dXMgYXMgc3RyaW5nO1xuICBzd2l0Y2ggKHN0YXR1cykge1xuICAgIGNhc2UgXCJlc3JpSm9iU3VibWl0dGVkXCI6XG4gICAgICBwcm9ncmVzcyA9IDEwO1xuICAgICAgYnJlYWs7XG4gICAgY2FzZSBcImVzcmlKb2JXYWl0aW5nXCI6XG4gICAgICBwcm9ncmVzcyA9IDE1O1xuICAgICAgYnJlYWs7XG4gICAgY2FzZSBcImVzcmlKb2JFeGVjdXRpbmdcIjpcbiAgICAgIHByb2dyZXNzID0gNTA7XG4gICAgICBicmVhaztcbiAgICBjYXNlIFwiZXNyaUpvYlN1Y2NlZWRlZFwiOlxuICAgICAgcHJvZ3Jlc3MgPSAxMDA7XG4gICAgICBicmVhaztcbiAgICBjYXNlIFwiZXNyaUpvYkZhaWxlZFwiOlxuICAgIGNhc2UgXCJlc3JpSm9iVGltZWRPdXRcIjpcbiAgICBjYXNlIFwiZXNyaUpvYkNhbmNlbGxpbmdcIjpcbiAgICBjYXNlIFwiZXNyaUpvYkNhbmNlbGxlZFwiOlxuICAgICAgcHJvZ3Jlc3MgPSAxMDA7XG4gICAgICBicmVhaztcbiAgICBkZWZhdWx0OlxuICAgICAgcHJvZ3Jlc3MgPSAyMDtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgam9iSWQsXG4gICAgam9iU3RhdHVzOiBzdGF0dXMsXG4gICAgcHJvZ3Jlc3MsXG4gICAgbWVzc2FnZXMsXG4gIH07XG59XG5cbi8qKlxuICogUG9sbCBsZSBqb2IganVzcXUnw6AgbGEgZmluIChzdWNjw6hzIG91IMOpY2hlYylcbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHBvbGxKb2IoXG4gIHNlcnZpY2VVcmw6IHN0cmluZyxcbiAgam9iSWQ6IHN0cmluZyxcbiAgb3B0aW9uczogR1BTZXJ2aWNlT3B0aW9ucyxcbiAgb25Qcm9ncmVzcz86IChzdGF0dXM6IEdQSm9iU3RhdHVzKSA9PiB2b2lkLFxuICBzaWduYWw/OiBBYm9ydFNpZ25hbCxcbik6IFByb21pc2U8R1BKb2JTdGF0dXM+IHtcbiAgLy8gUsOpY3Vww6lyZXIgbGUgdG9rZW4gdW5lIHNldWxlIGZvaXMgcG91ciB0b3V0IGxlIGN5Y2xlIGRlIHBvbGxpbmdcbiAgbGV0IHRva2VuOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgdHJ5IHtcbiAgICB0b2tlbiA9IGF3YWl0IGdldFRva2VuKHNlcnZpY2VVcmwpO1xuICB9IGNhdGNoIHtcbiAgICAvKiBpZ25vcmUgKi9cbiAgfVxuXG4gIGNvbnN0IHN0YXJ0VGltZSA9IERhdGUubm93KCk7XG5cbiAgcmV0dXJuIGF3YWl0IG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICAvLyBQcm9wYWdlciBsJ2FubnVsYXRpb24gaW1tw6lkaWF0ZW1lbnQgc2kgZMOpasOgIGFubnVsw6lcbiAgICBpZiAoc2lnbmFsPy5hYm9ydGVkKSB7XG4gICAgICByZWplY3QobmV3IEVycm9yKFwiT3DDqXJhdGlvbiBhbm51bMOpZVwiKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHNpZ25hbD8uYWRkRXZlbnRMaXN0ZW5lcihcImFib3J0XCIsICgpID0+IHtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoXCJPcMOpcmF0aW9uIGFubnVsw6llXCIpKTtcbiAgICB9KTtcblxuICAgIGNvbnN0IGNoZWNrID0gYXN5bmMgKCk6IFByb21pc2U8dm9pZD4gPT4ge1xuICAgICAgaWYgKHNpZ25hbD8uYWJvcnRlZCkgcmV0dXJuO1xuXG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBlbGFwc2VkID0gRGF0ZS5ub3coKSAtIHN0YXJ0VGltZTtcbiAgICAgICAgaWYgKGVsYXBzZWQgPiBvcHRpb25zLmpvYlRpbWVvdXRNcykge1xuICAgICAgICAgIHJlamVjdChuZXcgRXJyb3IoXCJUaW1lb3V0IDogbGUgam9iIGEgZMOpcGFzc8OpIGxhIGR1csOpZSBtYXhpbWFsZVwiKSk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3Qgc3RhdHVzID0gYXdhaXQgY2hlY2tKb2JTdGF0dXMoc2VydmljZVVybCwgam9iSWQsIHRva2VuKTtcbiAgICAgICAgaWYgKHNpZ25hbD8uYWJvcnRlZCkgcmV0dXJuO1xuXG4gICAgICAgIG9uUHJvZ3Jlc3M/LihzdGF0dXMpO1xuXG4gICAgICAgIGlmIChzdGF0dXMuam9iU3RhdHVzID09PSBcImVzcmlKb2JTdWNjZWVkZWRcIikge1xuICAgICAgICAgIHJlc29sdmUoc3RhdHVzKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXG4gICAgICAgICAgc3RhdHVzLmpvYlN0YXR1cyA9PT0gXCJlc3JpSm9iRmFpbGVkXCIgfHxcbiAgICAgICAgICBzdGF0dXMuam9iU3RhdHVzID09PSBcImVzcmlKb2JDYW5jZWxsZWRcIiB8fFxuICAgICAgICAgIHN0YXR1cy5qb2JTdGF0dXMgPT09IFwiZXNyaUpvYlRpbWVkT3V0XCJcbiAgICAgICAgKSB7XG4gICAgICAgICAgY29uc3QgbGFzdE1zZyA9XG4gICAgICAgICAgICBzdGF0dXMubWVzc2FnZXMubGVuZ3RoID4gMFxuICAgICAgICAgICAgICA/IHN0YXR1cy5tZXNzYWdlc1tzdGF0dXMubWVzc2FnZXMubGVuZ3RoIC0gMV1cbiAgICAgICAgICAgICAgOiBcIkpvYiBlY2hvdWVcIjtcbiAgICAgICAgICByZWplY3QobmV3IEVycm9yKGBHUCBTZXJ2aWNlOiAke3N0YXR1cy5qb2JTdGF0dXN9IC0gJHtsYXN0TXNnfWApKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICAvLyBDb250aW51ZXIgbGUgcG9sbGluZ1xuICAgICAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgICB2b2lkIGNoZWNrKCk7XG4gICAgICAgIH0sIG9wdGlvbnMucG9sbGluZ0ludGVydmFsTXMpO1xuICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgIGlmICghc2lnbmFsPy5hYm9ydGVkKSByZWplY3QoZXJyKTtcbiAgICAgIH1cbiAgICB9O1xuXG4gICAgdm9pZCBjaGVjaygpO1xuICB9KTtcbn1cblxuLyoqXG4gKiBSw6ljdXDDqHJlIGxlIHLDqXN1bHRhdCBkJ3VuIGpvYiB0ZXJtaW7DqSAoVVJMIGR1IFBERilcbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldEpvYlJlc3VsdChcbiAgc2VydmljZVVybDogc3RyaW5nLFxuICBqb2JJZDogc3RyaW5nLFxuKTogUHJvbWlzZTxHUFJlc3VsdD4ge1xuICAvLyBPYnRlbmlyIGxlIHRva2VuXG4gIGxldCB0b2tlbjogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIHRyeSB7XG4gICAgdG9rZW4gPSBhd2FpdCBnZXRUb2tlbihzZXJ2aWNlVXJsKTtcbiAgfSBjYXRjaCB7XG4gICAgLyogaWdub3JlICovXG4gIH1cbiAgY29uc3QgdG9rZW5QYXJhbSA9IHRva2VuICE9IG51bGwgPyBgJnRva2VuPSR7ZW5jb2RlVVJJQ29tcG9uZW50KHRva2VuKX1gIDogXCJcIjtcblxuICAvLyBMZSBub20gZHUgcGFyYW3DqHRyZSBkZSBzb3J0aWUgZGlmZsOocmUgc2Vsb24gbGUgdG9vbGJveCBwdWJsacOpIDpcbiAgLy8gICDigKIgUmFwcG9ydEV4QldvcmQucHl0IOKGkiBcIm91dHB1dF9kb2N4XCJcbiAgLy8gICDigKIgUmFwcG9ydEh5YnJpZGUucHl0IOKGkiBcIm91dHB1dF9wZGZcIlxuICAvLyBPbiBlc3NheWUgbGVzIGRldXggZGFucyBsJ29yZHJlIHBvdXIgY29tcGF0aWJpbGl0w6kuXG4gIGNvbnN0IG91dHB1dFBhcmFtTmFtZXMgPSBbXCJvdXRwdXRfZG9jeFwiLCBcIm91dHB1dF9wZGZcIl07XG4gIGxldCBkYXRhOiBhbnkgPSBudWxsO1xuICBsZXQgdXNlZFBhcmFtTmFtZSA9IFwiXCI7XG4gIGxldCBsYXN0RXJyOiBhbnkgPSBudWxsO1xuICBmb3IgKGNvbnN0IHBhcmFtTmFtZSBvZiBvdXRwdXRQYXJhbU5hbWVzKSB7XG4gICAgY29uc3QgcmVzdWx0VXJsID0gYCR7c2VydmljZVVybH0vam9icy8ke2pvYklkfS9yZXN1bHRzLyR7cGFyYW1OYW1lfT9mPWpzb24ke3Rva2VuUGFyYW19YDtcbiAgICBjb25zb2xlLmxvZyhgW0V4cG9ydCBQREZdIEVzc2FpIHLDqXN1bHRhdCAoJHtwYXJhbU5hbWV9KTpgLCByZXN1bHRVcmwpO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGZldGNoKHJlc3VsdFVybCwgeyBjcmVkZW50aWFsczogXCJpbmNsdWRlXCIgfSk7XG4gICAgICBpZiAoIXJlc3BvbnNlLm9rKSB7XG4gICAgICAgIGxhc3RFcnIgPSBgSFRUUCAke3Jlc3BvbnNlLnN0YXR1c31gO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGpzb24gPSBhd2FpdCByZXNwb25zZS5qc29uKCk7XG4gICAgICBpZiAoanNvbi5lcnJvciAhPSBudWxsKSB7XG4gICAgICAgIC8vIFBhcmFtIHByb2JhYmxlbWVudCBpbmV4aXN0YW50IGPDtHTDqSB0b29sYm94IOKAlCBvbiB0ZW50ZSBsZSBzdWl2YW50XG4gICAgICAgIGxhc3RFcnIgPSBqc29uLmVycm9yLm1lc3NhZ2UgPz8gXCJwYXJhbSBpbnRyb3V2YWJsZVwiO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGRhdGEgPSBqc29uO1xuICAgICAgdXNlZFBhcmFtTmFtZSA9IHBhcmFtTmFtZTtcbiAgICAgIGJyZWFrO1xuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgIGxhc3RFcnIgPSBlO1xuICAgIH1cbiAgfVxuXG4gIGlmIChkYXRhID09PSBudWxsKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKFxuICAgICAgYEltcG9zc2libGUgZGUgcsOpY3Vww6lyZXIgbGUgcsOpc3VsdGF0IChvdXRwdXRfZG9jeC9vdXRwdXRfcGRmKSA6ICR7U3RyaW5nKGxhc3RFcnIpfWAsXG4gICAgKTtcbiAgfVxuICBjb25zb2xlLmxvZyhgW0V4cG9ydCBQREZdIERvbm7DqWVzIHLDqXN1bHRhdCAke3VzZWRQYXJhbU5hbWV9OmAsIGRhdGEpO1xuXG4gIGlmIChkYXRhLmVycm9yICE9IG51bGwpIHtcbiAgICBjb25zb2xlLmVycm9yKFwiW0V4cG9ydCBQREZdIEVycmV1ciBHUDpcIiwgZGF0YS5lcnJvcik7XG4gICAgdGhyb3cgbmV3IEVycm9yKGRhdGEuZXJyb3IubWVzc2FnZSA/PyBcIkVycmV1ciByw6ljdXDDqXJhdGlvbiByw6lzdWx0YXRcIik7XG4gIH1cblxuICAvLyBMJ1VSTCBkdSBmaWNoaWVyIFBERlxuICBsZXQgcGRmVXJsID0gXCJcIjtcbiAgaWYgKGRhdGEudmFsdWU/LnVybCAhPSBudWxsKSB7XG4gICAgcGRmVXJsID0gZGF0YS52YWx1ZS51cmw7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEudmFsdWUgPT09IFwic3RyaW5nXCIpIHtcbiAgICBwZGZVcmwgPSBkYXRhLnZhbHVlO1xuICB9XG4gIGNvbnNvbGUubG9nKFwiW0V4cG9ydCBQREZdIFVSTCBQREYgZXh0cmFpdGU6XCIsIHBkZlVybCk7XG5cbiAgLy8gQXVzc2kgcsOpY3Vww6lyZXIgbGUgcmVzdWx0X2pzb24gc2kgZGlzcG9uaWJsZVxuICBsZXQgcmVzdWx0SnNvbjogYW55ID0gbnVsbDtcbiAgdHJ5IHtcbiAgICBjb25zdCBqc29uVXJsID0gYCR7c2VydmljZVVybH0vam9icy8ke2pvYklkfS9yZXN1bHRzL3Jlc3VsdF9qc29uP2Y9anNvbiR7dG9rZW5QYXJhbX1gO1xuICAgIGNvbnN0IGpzb25SZXNwID0gYXdhaXQgZmV0Y2goanNvblVybCwgeyBjcmVkZW50aWFsczogXCJpbmNsdWRlXCIgfSk7XG4gICAgaWYgKGpzb25SZXNwLm9rKSB7XG4gICAgICBjb25zdCBqc29uRGF0YSA9IGF3YWl0IGpzb25SZXNwLmpzb24oKTtcbiAgICAgIGlmICh0eXBlb2YganNvbkRhdGEudmFsdWUgPT09IFwic3RyaW5nXCIpIHtcbiAgICAgICAgcmVzdWx0SnNvbiA9IEpTT04ucGFyc2UoanNvbkRhdGEudmFsdWUpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcmVzdWx0SnNvbiA9IGpzb25EYXRhLnZhbHVlO1xuICAgICAgfVxuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gcmVzdWx0X2pzb24gb3B0aW9ubmVsXG4gIH1cblxuICByZXR1cm4ge1xuICAgIHBkZlVybCxcbiAgICBwZGZQYXRoOiBwZGZVcmwsXG4gICAgcmVzdWx0SnNvbixcbiAgfTtcbn1cblxuLyoqXG4gKiBUw6lsw6ljaGFyZ2UgbGUgUERGIGV0IGTDqWNsZW5jaGUgbGUgdMOpbMOpY2hhcmdlbWVudCBkYW5zIGxlIG5hdmlnYXRldXJcbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRvd25sb2FkUGRmKFxuICBwZGZVcmw6IHN0cmluZyxcbiAgZmlsZU5hbWU/OiBzdHJpbmcsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc29sZS5sb2coXCJbRXhwb3J0IFBERl0gVVJMIGR1IFBERiDDoCB0w6lsw6ljaGFyZ2VyOlwiLCBwZGZVcmwpO1xuXG4gIC8vIFbDqXJpZmllciBxdWUgbCdVUkwgZXN0IHZhbGlkZVxuICBpZiAoIXBkZlVybCB8fCBwZGZVcmwudHJpbSgpID09PSBcIlwiKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKFxuICAgICAgXCJVUkwgZHUgUERGIHZpZGUgb3UgaW52YWxpZGUgLSBsZSBzZXJ2ZXVyIG4nYSBwYXMgZ8OpbsOpcsOpIGRlIGZpY2hpZXJcIixcbiAgICApO1xuICB9XG5cbiAgLy8gQWpvdXRlciBsZSB0b2tlbiBlbiBwYXJhbcOodHJlIGRlIHJlcXXDqnRlIChjb21wYXRpYmxlIHRvdXRlcyB2ZXJzaW9ucyBFbnRlcnByaXNlKVxuICBjb25zdCBkbFRva2VuID0gYXdhaXQgZ2V0VG9rZW4ocGRmVXJsKTtcbiAgbGV0IGRsVXJsID0gcGRmVXJsO1xuICBpZiAoZGxUb2tlbiAhPSBudWxsKSB7XG4gICAgY29uc3Qgc2VwID0gcGRmVXJsLmluY2x1ZGVzKFwiP1wiKSA/IFwiJlwiIDogXCI/XCI7XG4gICAgZGxVcmwgPSBgJHtwZGZVcmx9JHtzZXB9dG9rZW49JHtlbmNvZGVVUklDb21wb25lbnQoZGxUb2tlbil9YDtcbiAgfVxuXG4gIGNvbnNvbGUubG9nKFwiW0V4cG9ydCBQREZdIFRlbnRhdGl2ZSBkZSB0w6lsw6ljaGFyZ2VtZW50Li4uXCIpO1xuXG4gIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2goZGxVcmwsIHsgY3JlZGVudGlhbHM6IFwiaW5jbHVkZVwiIH0pO1xuICBpZiAoIXJlc3BvbnNlLm9rKSB7XG4gICAgLy8gRXNzYXllciBkZSBsaXJlIGxlIGNvcnBzIGRlIGwnZXJyZXVyIHBvdXIgcGx1cyBkZSBkw6l0YWlsc1xuICAgIGxldCBlcnJvckRldGFpbHMgPSBcIlwiO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBlcnJvclRleHQgPSBhd2FpdCByZXNwb25zZS50ZXh0KCk7XG4gICAgICBlcnJvckRldGFpbHMgPSBlcnJvclRleHQuc3Vic3RyaW5nKDAsIDUwMCk7XG4gICAgICBjb25zb2xlLmVycm9yKFwiW0V4cG9ydCBQREZdIETDqXRhaWxzIGVycmV1ciBzZXJ2ZXVyOlwiLCBlcnJvckRldGFpbHMpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICAgIHRocm93IG5ldyBFcnJvcihcbiAgICAgIGBFcnJldXIgSFRUUCAke3Jlc3BvbnNlLnN0YXR1c30gbG9ycyBkdSB0w6lsw6ljaGFyZ2VtZW50IGR1IFBERi4gJHtlcnJvckRldGFpbHMgPyBcIkTDqXRhaWxzOiBcIiArIGVycm9yRGV0YWlscyA6IFwiXCJ9YCxcbiAgICApO1xuICB9XG5cbiAgY29uc3QgYmxvYiA9IGF3YWl0IHJlc3BvbnNlLmJsb2IoKTtcblxuICBjb25zdCBuYW1lID1cbiAgICBmaWxlTmFtZSA/PyBgUmFwcG9ydF8ke25ldyBEYXRlKCkudG9JU09TdHJpbmcoKS5zbGljZSgwLCAxMCl9LnBkZmA7XG5cbiAgLy8gQ3LDqWVyIHVuIGxpZW4gZGUgdMOpbMOpY2hhcmdlbWVudFxuICBjb25zdCB1cmwgPSBVUkwuY3JlYXRlT2JqZWN0VVJMKGJsb2IpO1xuICBjb25zdCBhID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImFcIik7XG4gIGEuaHJlZiA9IHVybDtcbiAgYS5kb3dubG9hZCA9IG5hbWU7XG4gIGEuc3R5bGUuZGlzcGxheSA9IFwibm9uZVwiO1xuICBkb2N1bWVudC5ib2R5LmFwcGVuZENoaWxkKGEpO1xuICBhLmNsaWNrKCk7XG5cbiAgLy8gTmV0dG95YWdlXG4gIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgIFVSTC5yZXZva2VPYmplY3RVUkwodXJsKTtcbiAgICBhLnJlbW92ZSgpO1xuICB9LCA1MDAwKTtcbn1cblxuLyoqXG4gKiBXb3JrZmxvdyBjb21wbGV0IDogc3VibWl0IOKGkiBwb2xsIOKGkiByZXN1bHQg4oaSIGRvd25sb2FkXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBleGVjdXRlR1BXb3JrZmxvdyhcbiAgY2FwdHVyZVJlc3VsdDogQ2FwdHVyZVJlc3VsdCxcbiAgY29uZmlnOiB7XG4gICAgZ3BTZXJ2aWNlVXJsOiBzdHJpbmc7XG4gICAgdGl0bGU6IHN0cmluZztcbiAgICBvcmdhbmlzbWU6IHN0cmluZztcbiAgICBxdWFsaXR5OiBzdHJpbmc7XG4gICAgaW5jbHVkZVN0YXRzOiBib29sZWFuO1xuICAgIGF1dGhUb2tlbj86IHN0cmluZzsgLy8gVG9rZW4gcG91ciBGZWF0dXJlIExheWVycyBzw6ljdXJpc8Opc1xuICAgIHBvbGxpbmdJbnRlcnZhbE1zOiBudW1iZXI7XG4gICAgam9iVGltZW91dE1zOiBudW1iZXI7XG4gICAgLyoqIExpc3RlIGRlcyDDqWzDqW1lbnRzIGNvbmZpZ3Vyw6lzIGRhbnMgbGUgc2V0dGluZyBkdSB3aWRnZXQgKi9cbiAgICByZXBvcnRFbGVtZW50cz86IFJlcG9ydEVsZW1lbnRQYXlsb2FkW107XG4gICAgLyoqIFNpIHRydWUsIGxlIHRvb2xib3ggZ8OpbsOocmUgYXVzc2kgdW4gUERGIGVuIHBsdXMgZHUgRE9DWCAqL1xuICAgIGdlbmVyYXRlUGRmPzogYm9vbGVhbjtcbiAgfSxcbiAgb25Qcm9ncmVzcz86IChzdGVwOiBzdHJpbmcsIHBjdDogbnVtYmVyKSA9PiB2b2lkLFxuICBzaWduYWw/OiBBYm9ydFNpZ25hbCxcbik6IFByb21pc2U8R1BSZXN1bHQ+IHtcbiAgLy8gMS4gQ29uc3RydWlyZSBsZSBwYXlsb2FkXG4gIG9uUHJvZ3Jlc3M/LihcIlByw6lwYXJhdGlvbiBkdSBwYXlsb2FkLi4uXCIsIDUpO1xuICBjb25zdCBwYXlsb2FkID0gYnVpbGRQYXlsb2FkKFxuICAgIGNhcHR1cmVSZXN1bHQsXG4gICAgY29uZmlnLnRpdGxlLFxuICAgIGNvbmZpZy5vcmdhbmlzbWUsXG4gICAgY29uZmlnLnF1YWxpdHksXG4gICAgY29uZmlnLmluY2x1ZGVTdGF0cyxcbiAgICBjb25maWcuYXV0aFRva2VuLCAvLyBQYXNzZXIgbGUgdG9rZW5cbiAgICBjb25maWcucmVwb3J0RWxlbWVudHMsXG4gICAgY29uZmlnLmdlbmVyYXRlUGRmLFxuICApO1xuXG4gIC8vIDIuIFNvdW1ldHRyZSBsZSBqb2JcbiAgb25Qcm9ncmVzcz8uKFwiRW52b2kgYXUgc2VydmV1ci4uLlwiLCAxNSk7XG4gIGNvbnN0IHBheWxvYWRTaXplID0gSlNPTi5zdHJpbmdpZnkocGF5bG9hZCkubGVuZ3RoO1xuICBjb25zb2xlLmxvZyhcbiAgICBgW0V4cG9ydCBQREZdIFRhaWxsZSBwYXlsb2FkOiAkeyhwYXlsb2FkU2l6ZSAvIDEwMjQgLyAxMDI0KS50b0ZpeGVkKDIpfSBNQmAsXG4gICk7XG4gIGNvbnN0IGpvYklkID0gYXdhaXQgc3VibWl0Sm9iKGNvbmZpZy5ncFNlcnZpY2VVcmwsIHBheWxvYWQpO1xuICBjb25zb2xlLmxvZyhgW0V4cG9ydCBQREZdIEpvYiBzb3VtaXMgYXZlYyBzdWNjw6hzOiAke2pvYklkfWApO1xuICBvblByb2dyZXNzPy4oYEpvYiBzb3VtaXMgOiAke2pvYklkfWAsIDIwKTtcblxuICAvLyAzLiBQb2xsaW5nXG4gIGF3YWl0IHBvbGxKb2IoXG4gICAgY29uZmlnLmdwU2VydmljZVVybCxcbiAgICBqb2JJZCxcbiAgICB7XG4gICAgICBncFNlcnZpY2VVcmw6IGNvbmZpZy5ncFNlcnZpY2VVcmwsXG4gICAgICBwb2xsaW5nSW50ZXJ2YWxNczogY29uZmlnLnBvbGxpbmdJbnRlcnZhbE1zLFxuICAgICAgam9iVGltZW91dE1zOiBjb25maWcuam9iVGltZW91dE1zLFxuICAgIH0sXG4gICAgKHN0YXR1cykgPT4ge1xuICAgICAgY29uc3QgcGN0ID0gMjAgKyBNYXRoLnJvdW5kKHN0YXR1cy5wcm9ncmVzcyAqIDAuNik7IC8vIDIwLTgwJVxuICAgICAgY29uc3QgbGFzdE1zZyA9XG4gICAgICAgIHN0YXR1cy5tZXNzYWdlcy5sZW5ndGggPiAwXG4gICAgICAgICAgPyBzdGF0dXMubWVzc2FnZXNbc3RhdHVzLm1lc3NhZ2VzLmxlbmd0aCAtIDFdXG4gICAgICAgICAgOiBzdGF0dXMuam9iU3RhdHVzO1xuICAgICAgb25Qcm9ncmVzcz8uKGxhc3RNc2csIHBjdCk7XG4gICAgfSxcbiAgICBzaWduYWwsXG4gICk7XG5cbiAgLy8gNC4gUsOpY3Vww6lyZXIgbGUgcsOpc3VsdGF0XG4gIG9uUHJvZ3Jlc3M/LihcIlLDqWN1cMOpcmF0aW9uIGR1IFBERi4uLlwiLCA4NSk7XG4gIGNvbnN0IHJlc3VsdCA9IGF3YWl0IGdldEpvYlJlc3VsdChjb25maWcuZ3BTZXJ2aWNlVXJsLCBqb2JJZCk7XG4gIGNvbnNvbGUubG9nKFwiW0V4cG9ydCBQREZdIFLDqXN1bHRhdCBHUCBTZXJ2aWNlOlwiLCByZXN1bHQpO1xuXG4gIC8vIDUuIFTDqWzDqWNoYXJnZXJcbiAgaWYgKCFyZXN1bHQucGRmVXJsIHx8IHJlc3VsdC5wZGZVcmwudHJpbSgpID09PSBcIlwiKSB7XG4gICAgY29uc29sZS5lcnJvcihcIltFeHBvcnQgUERGXSBQYXMgZCdVUkwgUERGIGRhbnMgbGUgcsOpc3VsdGF0OlwiLCByZXN1bHQpO1xuICAgIHRocm93IG5ldyBFcnJvcihcbiAgICAgIFwiTGUgc2VydmV1ciBuJ2EgcGFzIHJldG91cm7DqSBkJ1VSTCBwb3VyIGxlIFBERi4gVsOpcmlmaWV6IGxlcyBsb2dzIGR1IEdQIFNlcnZpY2UuXCIsXG4gICAgKTtcbiAgfVxuXG4gIG9uUHJvZ3Jlc3M/LihcIlTDqWzDqWNoYXJnZW1lbnQuLi5cIiwgOTUpO1xuICBhd2FpdCBkb3dubG9hZFBkZihyZXN1bHQucGRmVXJsKTtcblxuICBvblByb2dyZXNzPy4oXCJUZXJtaW7DqSAhXCIsIDEwMCk7XG4gIHJldHVybiByZXN1bHQ7XG59XG4iLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfamltdV9hcmNnaXNfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfamltdV9jb3JlX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2ppbXVfdWlfXzsiLCIvLyBUaGUgbW9kdWxlIGNhY2hlXG52YXIgX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fID0ge307XG5cbi8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG5mdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuXHR2YXIgY2FjaGVkTW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXTtcblx0aWYgKGNhY2hlZE1vZHVsZSAhPT0gdW5kZWZpbmVkKSB7XG5cdFx0cmV0dXJuIGNhY2hlZE1vZHVsZS5leHBvcnRzO1xuXHR9XG5cdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG5cdHZhciBtb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdID0ge1xuXHRcdC8vIG5vIG1vZHVsZS5pZCBuZWVkZWRcblx0XHQvLyBubyBtb2R1bGUubG9hZGVkIG5lZWRlZFxuXHRcdGV4cG9ydHM6IHt9XG5cdH07XG5cblx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG5cdF9fd2VicGFja19tb2R1bGVzX19bbW9kdWxlSWRdKG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG5cdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG5cdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbn1cblxuLy8gZXhwb3NlIHRoZSBtb2R1bGVzIG9iamVjdCAoX193ZWJwYWNrX21vZHVsZXNfXylcbl9fd2VicGFja19yZXF1aXJlX18ubSA9IF9fd2VicGFja19tb2R1bGVzX187XG5cbiIsIi8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb25zIGZvciBoYXJtb255IGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uZCA9IChleHBvcnRzLCBkZWZpbml0aW9uKSA9PiB7XG5cdGZvcih2YXIga2V5IGluIGRlZmluaXRpb24pIHtcblx0XHRpZihfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZGVmaW5pdGlvbiwga2V5KSAmJiAhX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIGtleSkpIHtcblx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBrZXksIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBkZWZpbml0aW9uW2tleV0gfSk7XG5cdFx0fVxuXHR9XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18uZiA9IHt9O1xuLy8gVGhpcyBmaWxlIGNvbnRhaW5zIG9ubHkgdGhlIGVudHJ5IGNodW5rLlxuLy8gVGhlIGNodW5rIGxvYWRpbmcgZnVuY3Rpb24gZm9yIGFkZGl0aW9uYWwgY2h1bmtzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLmUgPSAoY2h1bmtJZCkgPT4ge1xuXHRyZXR1cm4gUHJvbWlzZS5hbGwoT2JqZWN0LmtleXMoX193ZWJwYWNrX3JlcXVpcmVfXy5mKS5yZWR1Y2UoKHByb21pc2VzLCBrZXkpID0+IHtcblx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLmZba2V5XShjaHVua0lkLCBwcm9taXNlcyk7XG5cdFx0cmV0dXJuIHByb21pc2VzO1xuXHR9LCBbXSkpO1xufTsiLCIvLyBUaGlzIGZ1bmN0aW9uIGFsbG93IHRvIHJlZmVyZW5jZSBhc3luYyBjaHVua3Ncbl9fd2VicGFja19yZXF1aXJlX18udSA9IChjaHVua0lkKSA9PiB7XG5cdC8vIHJldHVybiB1cmwgZm9yIGZpbGVuYW1lcyBub3QgYmFzZWQgb24gdGVtcGxhdGVcblx0aWYgKGNodW5rSWQgPT09IFwidmVuZG9ycy1ub2RlX21vZHVsZXNfaHRtbDJjYW52YXNfZGlzdF9odG1sMmNhbnZhc19lc21fanNcIikgcmV0dXJuIFwid2lkZ2V0cy9jaHVua3MvdmVuZG9ycy1ub2RlX21vZHVsZXNfaHRtbDJjYW52YXNfZGlzdF9odG1sMmNhbnZhc19lc21fanMuanNcIjtcblx0Ly8gcmV0dXJuIHVybCBmb3IgZmlsZW5hbWVzIGJhc2VkIG9uIHRlbXBsYXRlXG5cdHJldHVybiB1bmRlZmluZWQ7XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ubyA9IChvYmosIHByb3ApID0+IChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqLCBwcm9wKSkiLCJ2YXIgaW5Qcm9ncmVzcyA9IHt9O1xudmFyIGRhdGFXZWJwYWNrUHJlZml4ID0gXCJleGItY2xpZW50OlwiO1xuLy8gbG9hZFNjcmlwdCBmdW5jdGlvbiB0byBsb2FkIGEgc2NyaXB0IHZpYSBzY3JpcHQgdGFnXG5fX3dlYnBhY2tfcmVxdWlyZV9fLmwgPSAodXJsLCBkb25lLCBrZXksIGNodW5rSWQpID0+IHtcblx0aWYoaW5Qcm9ncmVzc1t1cmxdKSB7IGluUHJvZ3Jlc3NbdXJsXS5wdXNoKGRvbmUpOyByZXR1cm47IH1cblx0dmFyIHNjcmlwdCwgbmVlZEF0dGFjaDtcblx0aWYoa2V5ICE9PSB1bmRlZmluZWQpIHtcblx0XHR2YXIgc2NyaXB0cyA9IGRvY3VtZW50LmdldEVsZW1lbnRzQnlUYWdOYW1lKFwic2NyaXB0XCIpO1xuXHRcdGZvcih2YXIgaSA9IDA7IGkgPCBzY3JpcHRzLmxlbmd0aDsgaSsrKSB7XG5cdFx0XHR2YXIgcyA9IHNjcmlwdHNbaV07XG5cdFx0XHRpZihzLmdldEF0dHJpYnV0ZShcInNyY1wiKSA9PSB1cmwgfHwgcy5nZXRBdHRyaWJ1dGUoXCJkYXRhLXdlYnBhY2tcIikgPT0gZGF0YVdlYnBhY2tQcmVmaXggKyBrZXkpIHsgc2NyaXB0ID0gczsgYnJlYWs7IH1cblx0XHR9XG5cdH1cblx0aWYoIXNjcmlwdCkge1xuXHRcdG5lZWRBdHRhY2ggPSB0cnVlO1xuXHRcdHNjcmlwdCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NjcmlwdCcpO1xuXG5cdFx0c2NyaXB0LmNoYXJzZXQgPSAndXRmLTgnO1xuXHRcdHNjcmlwdC50aW1lb3V0ID0gMTIwO1xuXHRcdGlmIChfX3dlYnBhY2tfcmVxdWlyZV9fLm5jKSB7XG5cdFx0XHRzY3JpcHQuc2V0QXR0cmlidXRlKFwibm9uY2VcIiwgX193ZWJwYWNrX3JlcXVpcmVfXy5uYyk7XG5cdFx0fVxuXHRcdHNjcmlwdC5zZXRBdHRyaWJ1dGUoXCJkYXRhLXdlYnBhY2tcIiwgZGF0YVdlYnBhY2tQcmVmaXggKyBrZXkpO1xuXG5cdFx0c2NyaXB0LnNyYyA9IHVybDtcblx0fVxuXHRpblByb2dyZXNzW3VybF0gPSBbZG9uZV07XG5cdHZhciBvblNjcmlwdENvbXBsZXRlID0gKHByZXYsIGV2ZW50KSA9PiB7XG5cdFx0Ly8gYXZvaWQgbWVtIGxlYWtzIGluIElFLlxuXHRcdHNjcmlwdC5vbmVycm9yID0gc2NyaXB0Lm9ubG9hZCA9IG51bGw7XG5cdFx0Y2xlYXJUaW1lb3V0KHRpbWVvdXQpO1xuXHRcdHZhciBkb25lRm5zID0gaW5Qcm9ncmVzc1t1cmxdO1xuXHRcdGRlbGV0ZSBpblByb2dyZXNzW3VybF07XG5cdFx0c2NyaXB0LnBhcmVudE5vZGUgJiYgc2NyaXB0LnBhcmVudE5vZGUucmVtb3ZlQ2hpbGQoc2NyaXB0KTtcblx0XHRkb25lRm5zICYmIGRvbmVGbnMuZm9yRWFjaCgoZm4pID0+IChmbihldmVudCkpKTtcblx0XHRpZihwcmV2KSByZXR1cm4gcHJldihldmVudCk7XG5cdH1cblx0dmFyIHRpbWVvdXQgPSBzZXRUaW1lb3V0KG9uU2NyaXB0Q29tcGxldGUuYmluZChudWxsLCB1bmRlZmluZWQsIHsgdHlwZTogJ3RpbWVvdXQnLCB0YXJnZXQ6IHNjcmlwdCB9KSwgMTIwMDAwKTtcblx0c2NyaXB0Lm9uZXJyb3IgPSBvblNjcmlwdENvbXBsZXRlLmJpbmQobnVsbCwgc2NyaXB0Lm9uZXJyb3IpO1xuXHRzY3JpcHQub25sb2FkID0gb25TY3JpcHRDb21wbGV0ZS5iaW5kKG51bGwsIHNjcmlwdC5vbmxvYWQpO1xuXHRuZWVkQXR0YWNoICYmIGRvY3VtZW50LmhlYWQuYXBwZW5kQ2hpbGQoc2NyaXB0KTtcbn07IiwiLy8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5yID0gKGV4cG9ydHMpID0+IHtcblx0aWYodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG5cdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFN5bWJvbC50b1N0cmluZ1RhZywgeyB2YWx1ZTogJ01vZHVsZScgfSk7XG5cdH1cblx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsICdfX2VzTW9kdWxlJywgeyB2YWx1ZTogdHJ1ZSB9KTtcbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5wID0gXCJcIjsiLCIvLyBubyBiYXNlVVJJXG5cbi8vIG9iamVjdCB0byBzdG9yZSBsb2FkZWQgYW5kIGxvYWRpbmcgY2h1bmtzXG4vLyB1bmRlZmluZWQgPSBjaHVuayBub3QgbG9hZGVkLCBudWxsID0gY2h1bmsgcHJlbG9hZGVkL3ByZWZldGNoZWRcbi8vIFtyZXNvbHZlLCByZWplY3QsIFByb21pc2VdID0gY2h1bmsgbG9hZGluZywgMCA9IGNodW5rIGxvYWRlZFxudmFyIGluc3RhbGxlZENodW5rcyA9IHtcblx0XCJ3aWRnZXRzL2V4cG9ydC1wZGYtd2lkZ2V0L2Rpc3QvcnVudGltZS93aWRnZXRcIjogMFxufTtcblxuX193ZWJwYWNrX3JlcXVpcmVfXy5mLmogPSAoY2h1bmtJZCwgcHJvbWlzZXMpID0+IHtcblx0XHQvLyBKU09OUCBjaHVuayBsb2FkaW5nIGZvciBqYXZhc2NyaXB0XG5cdFx0dmFyIGluc3RhbGxlZENodW5rRGF0YSA9IF9fd2VicGFja19yZXF1aXJlX18ubyhpbnN0YWxsZWRDaHVua3MsIGNodW5rSWQpID8gaW5zdGFsbGVkQ2h1bmtzW2NodW5rSWRdIDogdW5kZWZpbmVkO1xuXHRcdGlmKGluc3RhbGxlZENodW5rRGF0YSAhPT0gMCkgeyAvLyAwIG1lYW5zIFwiYWxyZWFkeSBpbnN0YWxsZWRcIi5cblxuXHRcdFx0Ly8gYSBQcm9taXNlIG1lYW5zIFwiY3VycmVudGx5IGxvYWRpbmdcIi5cblx0XHRcdGlmKGluc3RhbGxlZENodW5rRGF0YSkge1xuXHRcdFx0XHRwcm9taXNlcy5wdXNoKGluc3RhbGxlZENodW5rRGF0YVsyXSk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRpZih0cnVlKSB7IC8vIGFsbCBjaHVua3MgaGF2ZSBKU1xuXHRcdFx0XHRcdC8vIHNldHVwIFByb21pc2UgaW4gY2h1bmsgY2FjaGVcblx0XHRcdFx0XHR2YXIgcHJvbWlzZSA9IG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IChpbnN0YWxsZWRDaHVua0RhdGEgPSBpbnN0YWxsZWRDaHVua3NbY2h1bmtJZF0gPSBbcmVzb2x2ZSwgcmVqZWN0XSkpO1xuXHRcdFx0XHRcdHByb21pc2VzLnB1c2goaW5zdGFsbGVkQ2h1bmtEYXRhWzJdID0gcHJvbWlzZSk7XG5cblx0XHRcdFx0XHQvLyBzdGFydCBjaHVuayBsb2FkaW5nXG5cdFx0XHRcdFx0dmFyIHVybCA9IF9fd2VicGFja19yZXF1aXJlX18ucCArIF9fd2VicGFja19yZXF1aXJlX18udShjaHVua0lkKTtcblx0XHRcdFx0XHQvLyBjcmVhdGUgZXJyb3IgYmVmb3JlIHN0YWNrIHVud291bmQgdG8gZ2V0IHVzZWZ1bCBzdGFja3RyYWNlIGxhdGVyXG5cdFx0XHRcdFx0dmFyIGVycm9yID0gbmV3IEVycm9yKCk7XG5cdFx0XHRcdFx0dmFyIGxvYWRpbmdFbmRlZCA9IChldmVudCkgPT4ge1xuXHRcdFx0XHRcdFx0aWYoX193ZWJwYWNrX3JlcXVpcmVfXy5vKGluc3RhbGxlZENodW5rcywgY2h1bmtJZCkpIHtcblx0XHRcdFx0XHRcdFx0aW5zdGFsbGVkQ2h1bmtEYXRhID0gaW5zdGFsbGVkQ2h1bmtzW2NodW5rSWRdO1xuXHRcdFx0XHRcdFx0XHRpZihpbnN0YWxsZWRDaHVua0RhdGEgIT09IDApIGluc3RhbGxlZENodW5rc1tjaHVua0lkXSA9IHVuZGVmaW5lZDtcblx0XHRcdFx0XHRcdFx0aWYoaW5zdGFsbGVkQ2h1bmtEYXRhKSB7XG5cdFx0XHRcdFx0XHRcdFx0dmFyIGVycm9yVHlwZSA9IGV2ZW50ICYmIChldmVudC50eXBlID09PSAnbG9hZCcgPyAnbWlzc2luZycgOiBldmVudC50eXBlKTtcblx0XHRcdFx0XHRcdFx0XHR2YXIgcmVhbFNyYyA9IGV2ZW50ICYmIGV2ZW50LnRhcmdldCAmJiBldmVudC50YXJnZXQuc3JjO1xuXHRcdFx0XHRcdFx0XHRcdGVycm9yLm1lc3NhZ2UgPSAnTG9hZGluZyBjaHVuayAnICsgY2h1bmtJZCArICcgZmFpbGVkLlxcbignICsgZXJyb3JUeXBlICsgJzogJyArIHJlYWxTcmMgKyAnKSc7XG5cdFx0XHRcdFx0XHRcdFx0ZXJyb3IubmFtZSA9ICdDaHVua0xvYWRFcnJvcic7XG5cdFx0XHRcdFx0XHRcdFx0ZXJyb3IudHlwZSA9IGVycm9yVHlwZTtcblx0XHRcdFx0XHRcdFx0XHRlcnJvci5yZXF1ZXN0ID0gcmVhbFNyYztcblx0XHRcdFx0XHRcdFx0XHRpbnN0YWxsZWRDaHVua0RhdGFbMV0oZXJyb3IpO1xuXHRcdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0fTtcblx0XHRcdFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLmwodXJsLCBsb2FkaW5nRW5kZWQsIFwiY2h1bmstXCIgKyBjaHVua0lkLCBjaHVua0lkKTtcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdH1cbn07XG5cbi8vIG5vIHByZWZldGNoaW5nXG5cbi8vIG5vIHByZWxvYWRlZFxuXG4vLyBubyBITVJcblxuLy8gbm8gSE1SIG1hbmlmZXN0XG5cbi8vIG5vIG9uIGNodW5rcyBsb2FkZWRcblxuLy8gaW5zdGFsbCBhIEpTT05QIGNhbGxiYWNrIGZvciBjaHVuayBsb2FkaW5nXG52YXIgd2VicGFja0pzb25wQ2FsbGJhY2sgPSAocGFyZW50Q2h1bmtMb2FkaW5nRnVuY3Rpb24sIGRhdGEpID0+IHtcblx0dmFyIFtjaHVua0lkcywgbW9yZU1vZHVsZXMsIHJ1bnRpbWVdID0gZGF0YTtcblx0Ly8gYWRkIFwibW9yZU1vZHVsZXNcIiB0byB0aGUgbW9kdWxlcyBvYmplY3QsXG5cdC8vIHRoZW4gZmxhZyBhbGwgXCJjaHVua0lkc1wiIGFzIGxvYWRlZCBhbmQgZmlyZSBjYWxsYmFja1xuXHR2YXIgbW9kdWxlSWQsIGNodW5rSWQsIGkgPSAwO1xuXHRpZihjaHVua0lkcy5zb21lKChpZCkgPT4gKGluc3RhbGxlZENodW5rc1tpZF0gIT09IDApKSkge1xuXHRcdGZvcihtb2R1bGVJZCBpbiBtb3JlTW9kdWxlcykge1xuXHRcdFx0aWYoX193ZWJwYWNrX3JlcXVpcmVfXy5vKG1vcmVNb2R1bGVzLCBtb2R1bGVJZCkpIHtcblx0XHRcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5tW21vZHVsZUlkXSA9IG1vcmVNb2R1bGVzW21vZHVsZUlkXTtcblx0XHRcdH1cblx0XHR9XG5cdFx0aWYocnVudGltZSkgdmFyIHJlc3VsdCA9IHJ1bnRpbWUoX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cdH1cblx0aWYocGFyZW50Q2h1bmtMb2FkaW5nRnVuY3Rpb24pIHBhcmVudENodW5rTG9hZGluZ0Z1bmN0aW9uKGRhdGEpO1xuXHRmb3IoO2kgPCBjaHVua0lkcy5sZW5ndGg7IGkrKykge1xuXHRcdGNodW5rSWQgPSBjaHVua0lkc1tpXTtcblx0XHRpZihfX3dlYnBhY2tfcmVxdWlyZV9fLm8oaW5zdGFsbGVkQ2h1bmtzLCBjaHVua0lkKSAmJiBpbnN0YWxsZWRDaHVua3NbY2h1bmtJZF0pIHtcblx0XHRcdGluc3RhbGxlZENodW5rc1tjaHVua0lkXVswXSgpO1xuXHRcdH1cblx0XHRpbnN0YWxsZWRDaHVua3NbY2h1bmtJZF0gPSAwO1xuXHR9XG5cbn1cblxudmFyIGNodW5rTG9hZGluZ0dsb2JhbCA9IHNlbGZbXCJ3ZWJwYWNrQ2h1bmtleGJfY2xpZW50XCJdID0gc2VsZltcIndlYnBhY2tDaHVua2V4Yl9jbGllbnRcIl0gfHwgW107XG5jaHVua0xvYWRpbmdHbG9iYWwuZm9yRWFjaCh3ZWJwYWNrSnNvbnBDYWxsYmFjay5iaW5kKG51bGwsIDApKTtcbmNodW5rTG9hZGluZ0dsb2JhbC5wdXNoID0gd2VicGFja0pzb25wQ2FsbGJhY2suYmluZChudWxsLCBjaHVua0xvYWRpbmdHbG9iYWwucHVzaC5iaW5kKGNodW5rTG9hZGluZ0dsb2JhbCkpOyIsIi8qKlxyXG4gKiBXZWJwYWNrIHdpbGwgcmVwbGFjZSBfX3dlYnBhY2tfcHVibGljX3BhdGhfXyB3aXRoIF9fd2VicGFja19yZXF1aXJlX18ucCB0byBzZXQgdGhlIHB1YmxpYyBwYXRoIGR5bmFtaWNhbGx5LlxyXG4gKiBUaGUgcmVhc29uIHdoeSB3ZSBjYW4ndCBzZXQgdGhlIHB1YmxpY1BhdGggaW4gd2VicGFjayBjb25maWcgaXM6IHdlIGNoYW5nZSB0aGUgcHVibGljUGF0aCB3aGVuIGRvd25sb2FkLlxyXG4gKiAqL1xyXG5fX3dlYnBhY2tfcHVibGljX3BhdGhfXyA9IHdpbmRvdy5qaW11Q29uZmlnLmJhc2VVcmxcclxuIiwiLyoqIEBqc3gganN4ICovXG4vKipcbiAqIHdpZGdldC50c3gg4oCUIENvbXBvc2FudCBwcmluY2lwYWwgZHUgd2lkZ2V0IEV4cG9ydCBQREYgSHlicmlkZVxuICpcbiAqIEludGVyZmFjZSB1dGlsaXNhdGV1ciA6XG4gKiAgIC0gVGl0cmUgZHUgcmFwcG9ydCAow6lkaXRhYmxlKVxuICogICAtIFPDqWxlY3Rpb24gZGUgcXVhbGl0w6lcbiAqICAgLSBCb3V0b24gwqsgR8OpbsOpcmVyIGxlIFBERiDCu1xuICogICAtIEJhcnJlIGRlIHByb2dyZXNzaW9uIGF2ZWMgbWVzc2FnZXMgZCfDqXRhdFxuICogICAtIFLDqXN1bcOpIGR1IHLDqXN1bHRhdFxuICovXG5cbmltcG9ydCB7XG4gIFJlYWN0LFxuICBqc3gsXG4gIHR5cGUgQWxsV2lkZ2V0UHJvcHMsXG4gIGNzcyxcbiAgU2Vzc2lvbk1hbmFnZXIsXG4gIGdldEFwcFN0b3JlLFxufSBmcm9tIFwiamltdS1jb3JlXCI7XG5pbXBvcnQgeyBMb2FkaW5nIH0gZnJvbSBcImppbXUtdWlcIjtcbmltcG9ydCB7XG4gIHR5cGUgSU1Db25maWcsXG4gIHR5cGUgUmVwb3J0RWxlbWVudCxcbiAgdHlwZSBSZXBvcnRFbGVtZW50VHlwZSxcbn0gZnJvbSBcIi4uL2NvbmZpZ1wiO1xuXG5pbXBvcnQge1xuICBjYXB0dXJlQWxsV2lkZ2V0cyxcbiAgdHlwZSBDYXB0dXJlUmVzdWx0LFxuICB0eXBlIENhcHR1cmVPcHRpb25zLFxufSBmcm9tIFwiLi91dGlscy9jYXB0dXJlLWVuZ2luZVwiO1xuaW1wb3J0IHsgZXhlY3V0ZUdQV29ya2Zsb3csIHR5cGUgR1BSZXN1bHQgfSBmcm9tIFwiLi91dGlscy9ncC1zZXJ2aWNlLWNsaWVudFwiO1xuaW1wb3J0IHtcbiAgZ2V0QXV0aFRva2VuLFxuICBnZXRBbGxUYWJsZURhdGFTb3VyY2VzLFxufSBmcm9tIFwiLi91dGlscy9kYXRhLXNvdXJjZS1oZWxwZXJcIjtcblxuLy8g4pSA4pSA4pSAIFR5cGVzIGQnw6l0YXQg4pSA4pSA4pSAXG50eXBlIFdpZGdldFBoYXNlID1cbiAgfCBcImlkbGVcIlxuICB8IFwiY2FwdHVyaW5nXCJcbiAgfCBcInN1Ym1pdHRpbmdcIlxuICB8IFwicHJvY2Vzc2luZ1wiXG4gIHwgXCJkb3dubG9hZGluZ1wiXG4gIHwgXCJzdWNjZXNzXCJcbiAgfCBcImVycm9yXCI7XG5cbmludGVyZmFjZSBXaWRnZXRTdGF0ZSB7XG4gIHBoYXNlOiBXaWRnZXRQaGFzZTtcbiAgcmVwb3J0VGl0bGU6IHN0cmluZztcbiAgcXVhbGl0eTogc3RyaW5nO1xuICBpbmNsdWRlU3RhdHM6IGJvb2xlYW47XG4gIHByb2dyZXNzUGN0OiBudW1iZXI7XG4gIHByb2dyZXNzTXNnOiBzdHJpbmc7XG4gIGVycm9yTXNnOiBzdHJpbmc7XG4gIGNhcHR1cmVSZXN1bHQ6IENhcHR1cmVSZXN1bHQgfCBudWxsO1xuICBncFJlc3VsdDogR1BSZXN1bHQgfCBudWxsO1xuICBzdW1tYXJ5VmlzaWJsZTogYm9vbGVhbjtcbiAgLyoqIExpc3RlIGRlcyDDqWzDqW1lbnRzIGNvbXBvc8OpcyBwYXIgbCd1dGlsaXNhdGV1ciBmaW5hbCBkYW5zIGxlIHdpZGdldCAqL1xuICByZXBvcnRFbGVtZW50czogUmVwb3J0RWxlbWVudFtdO1xuICAvKiogQ2FjaGUgZGVzIHdpZGdldHMgZGlzcG9uaWJsZXMgZGFucyBsJ2FwcCAocmFmcmHDrmNoaSDDoCBsYSBkZW1hbmRlKSAqL1xuICBhdmFpbGFibGVXaWRnZXRzOiBBdmFpbGFibGVXaWRnZXRbXTtcbiAgLyoqIFRydWUgcXVhbmQgbGUgcGFubmVhdSBkJ2Fqb3V0L8OpZGl0aW9uIGVzdCBvdXZlcnQgKi9cbiAgaXNBZGRQYW5lbE9wZW46IGJvb2xlYW47XG4gIC8qKiBCcm91aWxsb24gZW4gY291cnMgZGUgc2Fpc2llIGRhbnMgbGUgcGFubmVhdSAobnVsbCA9IHBhcyBlbiDDqWRpdGlvbikgKi9cbiAgZHJhZnRFbGVtZW50OiBSZXBvcnRFbGVtZW50IHwgbnVsbDtcbiAgLyoqIFRydWUgcXVhbmQgbGUgd2lkZ2V0IGVzdCByZXBsacOpIChzZXVsZSBsYSBiYXJyZSBkJ2VuLXTDqnRlIHZpc2libGUpICovXG4gIGlzQ29sbGFwc2VkOiBib29sZWFuO1xufVxuXG4vKiogUmVwcsOpc2VudGUgdW4gd2lkZ2V0IGTDqXRlY3TDqSBkYW5zIGwnYXBwLCBjYW5kaWRhdCDDoCDDqnRyZSBsacOpIMOgIHVuIMOpbMOpbWVudCBkdSByYXBwb3J0ICovXG5pbnRlcmZhY2UgQXZhaWxhYmxlV2lkZ2V0IHtcbiAgaWQ6IHN0cmluZztcbiAgbGFiZWw6IHN0cmluZztcbiAgdHlwZTogXCJtYXBcIiB8IFwiY2hhcnRcIiB8IFwidGFibGVcIiB8IFwiaW5kaWNhdG9yXCIgfCBcIm90aGVyXCI7XG59XG5cbi8vIOKUgOKUgOKUgCBTdHlsZXMg4pSA4pSA4pSAIChpbnNwaXLDqSBkdSBkZXNpZ24gTm90aW9uL01hdGVyaWFsIOKAlCB0cmFpdHMgZmlucywgc29icmUpXG5jb25zdCB3aWRnZXRTdHlsZXMgPSBjc3NgXG4gIC8qIFBhbGV0dGUgKi9cbiAgLS1iZzogI2ZhZmFmYTtcbiAgLS1zdXJmYWNlOiAjZmZmZmZmO1xuICAtLWluazogIzExMTQxODtcbiAgLS1pbmstMjogIzQyNDg1MDtcbiAgLS1tdXRlZDogIzdhODE4YjtcbiAgLS1saW5lOiAjZTdlOGVjO1xuICAtLWxpbmUtMjogI2VlZjBmMztcbiAgLS1ob3ZlcjogI2Y0ZjVmNztcbiAgLS1zaGFkb3ctc206IDAgMXB4IDJweCByZ2JhKDE2LCAxOCwgMjIsIDAuMDQpO1xuICAtLXNoYWRvdy1tZDpcbiAgICAwIDZweCAyNHB4IC04cHggcmdiYSgxNiwgMTgsIDIyLCAwLjEpLCAwIDJweCA2cHggcmdiYSgxNiwgMTgsIDIyLCAwLjA0KTtcbiAgLS1zaGFkb3ctbGc6IC0xNnB4IDAgNDhweCAtMjRweCByZ2JhKDE2LCAxOCwgMjIsIDAuMTgpO1xuICAtLXItc206IDZweDtcbiAgLS1yLW1kOiAxMHB4O1xuICAtLXItbGc6IDE0cHg7XG4gIC0tZWFzZTogY3ViaWMtYmV6aWVyKDAuMjIsIDAuNjEsIDAuMzYsIDEpO1xuXG4gIGZvbnQtZmFtaWx5OlxuICAgIFwiSW50ZXJcIixcbiAgICBzeXN0ZW0tdWksXG4gICAgLWFwcGxlLXN5c3RlbSxcbiAgICBcIlNlZ29lIFVJXCIsXG4gICAgc2Fucy1zZXJpZjtcbiAgZm9udC1zaXplOiAxNHB4O1xuICBsaW5lLWhlaWdodDogMS41O1xuICBjb2xvcjogdmFyKC0taW5rKTtcbiAgLXdlYmtpdC1mb250LXNtb290aGluZzogYW50aWFsaWFzZWQ7XG4gIHRleHQtcmVuZGVyaW5nOiBvcHRpbWl6ZUxlZ2liaWxpdHk7XG5cbiAgLyog4pSA4pSAIFdpZGdldCBzaGVsbCDilIDilIBcbiAgICAgUGFzIGRlIGhhdXRldXIgZml4ZSA6IGxlIHdpZGdldCByZW1wbGl0IGxlIGNvbnRlbmV1ciBFeEIuXG4gICAgIEhhdXRldXIgbWluIHBvdXIgY29uc2VydmVyIHVuZSBhcHBhcmVuY2UgcXVhbmQgbCdhcHAgbGUgcsOpZHVpdC5cbiAgKi9cbiAgLmVwdy13aWRnZXQge1xuICAgIHdpZHRoOiAxMDAlO1xuICAgIG1heC13aWR0aDogNzIwcHg7XG4gICAgaGVpZ2h0OiAxMDAlO1xuICAgIG1pbi1oZWlnaHQ6IDczcHg7XG4gICAgbWFyZ2luOiAwIGF1dG87XG4gICAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZSk7XG4gICAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tbGluZSk7XG4gICAgYm9yZGVyLXJhZGl1czogdmFyKC0tci1sZyk7XG4gICAgYm94LXNoYWRvdzogdmFyKC0tc2hhZG93LXNtKTtcbiAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIH1cbiAgLyogw4l0YXQgcmVwbGnDqSA6IG9uIGdhcmRlIGxlIHdpZGdldCBkYW5zIGxlIGZsdXggbm9ybWFsLFxuICAgICBoYXV0ZXVyIGF1dG8gcG91ciBzJ2FqdXN0ZXIgw6AgbGEgdGFpbGxlIGRlIGwnZW4tdMOqdGUuICovXG4gIC5lcHctd2lkZ2V0LmlzLWNvbGxhcHNlZCB7XG4gICAgaGVpZ2h0OiBhdXRvO1xuICAgIG1pbi1oZWlnaHQ6IDA7XG4gIH1cbiAgLmVwdy13aWRnZXQuaXMtY29sbGFwc2VkIC5lcHctaGVhZGVyIHtcbiAgICBib3JkZXItYm90dG9tLWNvbG9yOiB0cmFuc3BhcmVudDtcbiAgfVxuICAuZXB3LXdpZGdldC1tYWluIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgZmxleDogMTtcbiAgICBtaW4taGVpZ2h0OiAwO1xuICB9XG4gIC5lcHctd2lkZ2V0LmlzLWNvbGxhcHNlZCAuZXB3LXdpZGdldC1tYWluIHtcbiAgICBkaXNwbGF5OiBub25lO1xuICB9XG4gIC8qIEJvdXRvbiBjaGV2cm9uIHRvZ2dsZSBkYW5zIGwnZW4tdMOqdGUgKi9cbiAgLmVwdy13aWRnZXQtdG9nZ2xlIHtcbiAgICB3aWR0aDogMjhweDtcbiAgICBoZWlnaHQ6IDI4cHg7XG4gICAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tbGluZSk7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZSk7XG4gICAgYm9yZGVyLXJhZGl1czogOHB4O1xuICAgIGNvbG9yOiB2YXIoLS1pbmstMik7XG4gICAgZGlzcGxheTogZ3JpZDtcbiAgICBwbGFjZS1pdGVtczogY2VudGVyO1xuICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICBwYWRkaW5nOiAwO1xuICAgIHRyYW5zaXRpb246IGFsbCAwLjE1cyB2YXIoLS1lYXNlKTtcbiAgfVxuICAuZXB3LXdpZGdldC10b2dnbGU6aG92ZXIge1xuICAgIGJhY2tncm91bmQ6IHZhcigtLWhvdmVyKTtcbiAgICBjb2xvcjogdmFyKC0taW5rKTtcbiAgICBib3JkZXItY29sb3I6ICNkMmQ1ZGI7XG4gIH1cbiAgLmVwdy13aWRnZXQtdG9nZ2xlIC5jaGV2IHtcbiAgICB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gMC4yNXMgdmFyKC0tZWFzZSk7XG4gIH1cblxuICAvKiDilIDilIAgSGVhZGVyIOKUgOKUgCAqL1xuICAuZXB3LWhlYWRlciB7XG4gICAgcGFkZGluZzogMjJweCAyNHB4IDE4cHg7XG4gICAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkIHZhcigtLWxpbmUtMik7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgICBnYXA6IDE2cHg7XG4gIH1cbiAgLmVwdy1oZWFkZXItbGVmdCB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGdhcDogMTBweDtcbiAgfVxuICAuZXB3LWhlYWRlci1pY29uIHtcbiAgICB3aWR0aDogMjhweDtcbiAgICBoZWlnaHQ6IDI4cHg7XG4gICAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tbGluZSk7XG4gICAgYm9yZGVyLXJhZGl1czogOHB4O1xuICAgIGRpc3BsYXk6IGdyaWQ7XG4gICAgcGxhY2UtaXRlbXM6IGNlbnRlcjtcbiAgICBjb2xvcjogdmFyKC0taW5rLTIpO1xuICAgIGJhY2tncm91bmQ6ICNmYmZiZmM7XG4gIH1cbiAgLmVwdy1leWVicm93IHtcbiAgICBmb250LXNpemU6IDExcHg7XG4gICAgbGV0dGVyLXNwYWNpbmc6IDAuMDhlbTtcbiAgICB0ZXh0LXRyYW5zZm9ybTogdXBwZXJjYXNlO1xuICAgIGNvbG9yOiB2YXIoLS1tdXRlZCk7XG4gICAgZm9udC13ZWlnaHQ6IDUwMDtcbiAgfVxuICAuZXB3LXN0YXR1cyB7XG4gICAgZm9udC1zaXplOiAxMnB4O1xuICAgIGNvbG9yOiB2YXIoLS1tdXRlZCk7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGdhcDogNnB4O1xuICAgIG1hcmdpbi10b3A6IDJweDtcbiAgfVxuICAuZXB3LXN0YXR1cy1kb3Qge1xuICAgIHdpZHRoOiA2cHg7XG4gICAgaGVpZ2h0OiA2cHg7XG4gICAgYm9yZGVyLXJhZGl1czogNTAlO1xuICAgIGJhY2tncm91bmQ6ICMxMGI5ODE7XG4gICAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xuICB9XG4gIC5lcHctc3RhdHVzLWRvdC53YXJuIHtcbiAgICBiYWNrZ3JvdW5kOiAjZjU5ZTBiO1xuICB9XG4gIC5lcHctc3RhdHVzLWRvdC5lcnIge1xuICAgIGJhY2tncm91bmQ6ICNlZjQ0NDQ7XG4gIH1cbiAgLmVwdy1jb3VudCB7XG4gICAgZGlzcGxheTogaW5saW5lLWZsZXg7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBnYXA6IDZweDtcbiAgICBmb250LWZhbWlseTogXCJKZXRCcmFpbnMgTW9ub1wiLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZTtcbiAgICBmb250LXNpemU6IDExcHg7XG4gICAgY29sb3I6IHZhcigtLW11dGVkKTtcbiAgICBwYWRkaW5nOiA0cHggOHB4O1xuICAgIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWxpbmUpO1xuICAgIGJvcmRlci1yYWRpdXM6IDk5OXB4O1xuICAgIGJhY2tncm91bmQ6IHZhcigtLXN1cmZhY2UpO1xuICB9XG4gIC5lcHctY291bnQgYiB7XG4gICAgY29sb3I6IHZhcigtLWluayk7XG4gICAgZm9udC13ZWlnaHQ6IDUwMDtcbiAgfVxuXG4gIC8qIOKUgOKUgCBUaXRsZSBmaWVsZCDilIDilIAgKi9cbiAgLmVwdy10aXRsZS1maWVsZCB7XG4gICAgcGFkZGluZzogMThweCAyNHB4IDIwcHg7XG4gICAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkIHZhcigtLWxpbmUtMik7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIGdhcDogNnB4O1xuICB9XG4gIC5lcHctbGFiZWwge1xuICAgIGZvbnQtc2l6ZTogMTJweDtcbiAgICBjb2xvcjogdmFyKC0tbXV0ZWQpO1xuICAgIGZvbnQtd2VpZ2h0OiA1MDA7XG4gIH1cbiAgLmVwdy10aXRsZS1pbnB1dCB7XG4gICAgYm9yZGVyOiBub25lO1xuICAgIG91dGxpbmU6IG5vbmU7XG4gICAgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XG4gICAgZm9udDpcbiAgICAgIDYwMCAyMnB4LzEuMyBcIkludGVyXCIsXG4gICAgICBzYW5zLXNlcmlmO1xuICAgIGNvbG9yOiB2YXIoLS1pbmspO1xuICAgIHBhZGRpbmc6IDRweCAwO1xuICAgIHdpZHRoOiAxMDAlO1xuICB9XG4gIC5lcHctdGl0bGUtaW5wdXQ6OnBsYWNlaG9sZGVyIHtcbiAgICBjb2xvcjogI2I5YmRjNDtcbiAgICBmb250LXdlaWdodDogNTAwO1xuICB9XG5cbiAgLyog4pSA4pSAIE9wdGlvbnMgaW5saW5lIChxdWFsaXTDqSArIHN0YXRzKSDilIDilIAgKi9cbiAgLmVwdy1vcHRpb25zIHtcbiAgICBwYWRkaW5nOiAxMnB4IDI0cHggMTRweDtcbiAgICBib3JkZXItYm90dG9tOiAxcHggc29saWQgdmFyKC0tbGluZS0yKTtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgZ2FwOiAxNnB4O1xuICAgIGZsZXgtd3JhcDogd3JhcDtcbiAgfVxuICAuZXB3LW9wdGlvbiB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGdhcDogOHB4O1xuICAgIGZvbnQtc2l6ZTogMTJweDtcbiAgICBjb2xvcjogdmFyKC0taW5rLTIpO1xuICB9XG4gIC5lcHctb3B0aW9uIHNlbGVjdCB7XG4gICAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tbGluZSk7XG4gICAgYm9yZGVyLXJhZGl1czogNnB4O1xuICAgIHBhZGRpbmc6IDVweCA4cHg7XG4gICAgZm9udDpcbiAgICAgIDQwMCAxMnB4IFwiSW50ZXJcIixcbiAgICAgIHNhbnMtc2VyaWY7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZSk7XG4gICAgY29sb3I6IHZhcigtLWluayk7XG4gICAgb3V0bGluZTogbm9uZTtcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgdHJhbnNpdGlvbjogYm9yZGVyLWNvbG9yIDAuMTVzIHZhcigtLWVhc2UpO1xuICB9XG4gIC5lcHctb3B0aW9uIHNlbGVjdDpob3ZlciB7XG4gICAgYm9yZGVyLWNvbG9yOiAjZDJkNWRiO1xuICB9XG4gIC5lcHctb3B0aW9uIHNlbGVjdDpmb2N1cyB7XG4gICAgYm9yZGVyLWNvbG9yOiB2YXIoLS1pbmspO1xuICAgIGJveC1zaGFkb3c6IDAgMCAwIDNweCByZ2JhKDE3LCAyMCwgMjQsIDAuMDYpO1xuICB9XG5cbiAgLyog4pSA4pSAIExpc3Qg4pSA4pSAICovXG4gIC5lcHctbGlzdC13cmFwIHtcbiAgICBwYWRkaW5nOiAxNnB4IDE2cHggMTJweDtcbiAgICBtaW4taGVpZ2h0OiAyMDBweDtcbiAgICBmbGV4OiAxO1xuICAgIG92ZXJmbG93LXk6IGF1dG87XG4gICAgb3ZlcnNjcm9sbC1iZWhhdmlvcjogY29udGFpbjtcbiAgICBzY3JvbGwtYmVoYXZpb3I6IHNtb290aDtcbiAgICAvKiBmYWRlIGhhdXQgZXQgYmFzIHBlbmRhbnQgbGUgc2Nyb2xsICovXG4gICAgLXdlYmtpdC1tYXNrLWltYWdlOiBsaW5lYXItZ3JhZGllbnQoXG4gICAgICAxODBkZWcsXG4gICAgICB0cmFuc3BhcmVudCAwLFxuICAgICAgIzAwMCAxNHB4LFxuICAgICAgIzAwMCBjYWxjKDEwMCUgLSAxNHB4KSxcbiAgICAgIHRyYW5zcGFyZW50IDEwMCVcbiAgICApO1xuICAgIG1hc2staW1hZ2U6IGxpbmVhci1ncmFkaWVudChcbiAgICAgIDE4MGRlZyxcbiAgICAgIHRyYW5zcGFyZW50IDAsXG4gICAgICAjMDAwIDE0cHgsXG4gICAgICAjMDAwIGNhbGMoMTAwJSAtIDE0cHgpLFxuICAgICAgdHJhbnNwYXJlbnQgMTAwJVxuICAgICk7XG4gICAgc2Nyb2xsYmFyLXdpZHRoOiB0aGluO1xuICAgIHNjcm9sbGJhci1jb2xvcjogI2Q4ZGFkZSB0cmFuc3BhcmVudDtcbiAgfVxuICAuZXB3LWxpc3Qtd3JhcDo6LXdlYmtpdC1zY3JvbGxiYXIge1xuICAgIHdpZHRoOiA4cHg7XG4gIH1cbiAgLmVwdy1saXN0LXdyYXA6Oi13ZWJraXQtc2Nyb2xsYmFyLXRyYWNrIHtcbiAgICBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcbiAgfVxuICAuZXB3LWxpc3Qtd3JhcDo6LXdlYmtpdC1zY3JvbGxiYXItdGh1bWIge1xuICAgIGJhY2tncm91bmQ6ICNkOGRhZGU7XG4gICAgYm9yZGVyOiAycHggc29saWQgdmFyKC0tc3VyZmFjZSk7XG4gICAgYm9yZGVyLXJhZGl1czogOTk5cHg7XG4gIH1cbiAgLmVwdy1saXN0LXdyYXA6Oi13ZWJraXQtc2Nyb2xsYmFyLXRodW1iOmhvdmVyIHtcbiAgICBiYWNrZ3JvdW5kOiAjYjliZGM0O1xuICB9XG4gIC5lcHctbGlzdCB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIGdhcDogOHB4O1xuICB9XG4gIC5lcHctY2FyZCB7XG4gICAgZGlzcGxheTogZ3JpZDtcbiAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDM2cHggMWZyIGF1dG87XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBnYXA6IDE0cHg7XG4gICAgcGFkZGluZzogMTRweDtcbiAgICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1saW5lKTtcbiAgICBib3JkZXItcmFkaXVzOiB2YXIoLS1yLW1kKTtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlKTtcbiAgICB0cmFuc2l0aW9uOlxuICAgICAgYm9yZGVyLWNvbG9yIDAuMThzIHZhcigtLWVhc2UpLFxuICAgICAgYmFja2dyb3VuZCAwLjE4cyB2YXIoLS1lYXNlKTtcbiAgICBhbmltYXRpb246IGVwd0NhcmRJbiAwLjM1cyB2YXIoLS1lYXNlKSBib3RoO1xuICB9XG4gIC5lcHctY2FyZDpob3ZlciB7XG4gICAgYm9yZGVyLWNvbG9yOiAjZDhkYWRlO1xuICAgIGJhY2tncm91bmQ6ICNmY2ZjZmQ7XG4gIH1cbiAgQGtleWZyYW1lcyBlcHdDYXJkSW4ge1xuICAgIGZyb20ge1xuICAgICAgb3BhY2l0eTogMDtcbiAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSg2cHgpO1xuICAgIH1cbiAgICB0byB7XG4gICAgICBvcGFjaXR5OiAxO1xuICAgICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDApO1xuICAgIH1cbiAgfVxuICAuZXB3LWNhcmQtaWNvbiB7XG4gICAgd2lkdGg6IDM2cHg7XG4gICAgaGVpZ2h0OiAzNnB4O1xuICAgIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWxpbmUpO1xuICAgIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgICBkaXNwbGF5OiBncmlkO1xuICAgIHBsYWNlLWl0ZW1zOiBjZW50ZXI7XG4gICAgY29sb3I6IHZhcigtLWluay0yKTtcbiAgICBiYWNrZ3JvdW5kOiAjZmJmYmZjO1xuICB9XG4gIC5lcHctY2FyZC1ib2R5IHtcbiAgICBtaW4td2lkdGg6IDA7XG4gIH1cbiAgLmVwdy1jYXJkLXRpdGxlIHtcbiAgICBmb250LXdlaWdodDogNTAwO1xuICAgIGZvbnQtc2l6ZTogMTRweDtcbiAgICBjb2xvcjogdmFyKC0taW5rKTtcbiAgICB3aGl0ZS1zcGFjZTogbm93cmFwO1xuICAgIG92ZXJmbG93OiBoaWRkZW47XG4gICAgdGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7XG4gIH1cbiAgLmVwdy1jYXJkLW1ldGEge1xuICAgIG1hcmdpbi10b3A6IDJweDtcbiAgICBmb250LXNpemU6IDEycHg7XG4gICAgY29sb3I6IHZhcigtLW11dGVkKTtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgZ2FwOiA4cHg7XG4gICAgbWluLXdpZHRoOiAwO1xuICB9XG4gIC5lcHctY2FyZC10eXBlIHtcbiAgICBkaXNwbGF5OiBpbmxpbmUtZmxleDtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGdhcDogNXB4O1xuICAgIGZvbnQtZmFtaWx5OiBcIkpldEJyYWlucyBNb25vXCIsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlO1xuICAgIGZvbnQtc2l6ZTogMTFweDtcbiAgICBjb2xvcjogdmFyKC0taW5rLTIpO1xuICB9XG4gIC5lcHctY2FyZC10eXBlOjpiZWZvcmUge1xuICAgIGNvbnRlbnQ6IFwiXCI7XG4gICAgd2lkdGg6IDRweDtcbiAgICBoZWlnaHQ6IDRweDtcbiAgICBib3JkZXItcmFkaXVzOiA1MCU7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tbXV0ZWQpO1xuICAgIGRpc3BsYXk6IGlubGluZS1ibG9jaztcbiAgfVxuICAuZXB3LWNhcmQtZGVzYyB7XG4gICAgZm9udC1zaXplOiAxMnB4O1xuICAgIGNvbG9yOiB2YXIoLS1tdXRlZCk7XG4gICAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbiAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgIHRleHQtb3ZlcmZsb3c6IGVsbGlwc2lzO1xuICAgIG1heC13aWR0aDogMzIwcHg7XG4gIH1cbiAgLmVwdy1jYXJkLWFjdGlvbnMge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZ2FwOiAycHg7XG4gICAgb3BhY2l0eTogMDtcbiAgICB0cmFuc2l0aW9uOiBvcGFjaXR5IDAuMTVzIHZhcigtLWVhc2UpO1xuICB9XG4gIC5lcHctY2FyZDpob3ZlciAuZXB3LWNhcmQtYWN0aW9ucyB7XG4gICAgb3BhY2l0eTogMTtcbiAgfVxuICAuZXB3LWljb24tYnRuIHtcbiAgICB3aWR0aDogMjhweDtcbiAgICBoZWlnaHQ6IDI4cHg7XG4gICAgYm9yZGVyLXJhZGl1czogNnB4O1xuICAgIGJvcmRlcjogMXB4IHNvbGlkIHRyYW5zcGFyZW50O1xuICAgIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xuICAgIGNvbG9yOiB2YXIoLS1tdXRlZCk7XG4gICAgZGlzcGxheTogZ3JpZDtcbiAgICBwbGFjZS1pdGVtczogY2VudGVyO1xuICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICB0cmFuc2l0aW9uOiBhbGwgMC4xNXMgdmFyKC0tZWFzZSk7XG4gICAgcGFkZGluZzogMDtcbiAgfVxuICAuZXB3LWljb24tYnRuOmhvdmVyIHtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1ob3Zlcik7XG4gICAgY29sb3I6IHZhcigtLWluayk7XG4gIH1cbiAgLmVwdy1pY29uLWJ0bjpkaXNhYmxlZCB7XG4gICAgb3BhY2l0eTogMC4zNTtcbiAgICBjdXJzb3I6IG5vdC1hbGxvd2VkO1xuICB9XG5cbiAgLyog4pSA4pSAIEVtcHR5IHN0YXRlIOKUgOKUgCAqL1xuICAuZXB3LWVtcHR5IHtcbiAgICBwYWRkaW5nOiA0OHB4IDI0cHg7XG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgIGNvbG9yOiB2YXIoLS1tdXRlZCk7XG4gICAgYm9yZGVyOiAxcHggZGFzaGVkIHZhcigtLWxpbmUpO1xuICAgIGJvcmRlci1yYWRpdXM6IHZhcigtLXItbWQpO1xuICAgIGJhY2tncm91bmQ6ICNmY2ZjZmQ7XG4gIH1cbiAgLmVwdy1lbXB0eS1pY29uIHtcbiAgICB3aWR0aDogNDBweDtcbiAgICBoZWlnaHQ6IDQwcHg7XG4gICAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tbGluZSk7XG4gICAgYm9yZGVyLXJhZGl1czogMTBweDtcbiAgICBtYXJnaW46IDAgYXV0byAxNHB4O1xuICAgIGRpc3BsYXk6IGdyaWQ7XG4gICAgcGxhY2UtaXRlbXM6IGNlbnRlcjtcbiAgICBjb2xvcjogdmFyKC0taW5rLTIpO1xuICAgIGJhY2tncm91bmQ6IHZhcigtLXN1cmZhY2UpO1xuICB9XG4gIC5lcHctZW1wdHktdGl0bGUge1xuICAgIGNvbG9yOiB2YXIoLS1pbmstMik7XG4gICAgZm9udC13ZWlnaHQ6IDUwMDtcbiAgICBmb250LXNpemU6IDEzcHg7XG4gICAgbWFyZ2luLWJvdHRvbTogNHB4O1xuICB9XG4gIC5lcHctZW1wdHktc3ViIHtcbiAgICBmb250LXNpemU6IDEycHg7XG4gICAgY29sb3I6IHZhcigtLW11dGVkKTtcbiAgfVxuXG4gIC8qIOKUgOKUgCBGb290ZXIg4pSA4pSAICovXG4gIC5lcHctZm9vdGVyIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICAgIHBhZGRpbmc6IDE0cHggMThweDtcbiAgICBib3JkZXItdG9wOiAxcHggc29saWQgdmFyKC0tbGluZS0yKTtcbiAgICBiYWNrZ3JvdW5kOiAjZmJmYmZjO1xuICB9XG4gIC5lcHctZm9vdGVyLWhpbnQge1xuICAgIGZvbnQtc2l6ZTogMTJweDtcbiAgICBjb2xvcjogdmFyKC0tbXV0ZWQpO1xuICAgIGRpc3BsYXk6IGlubGluZS1mbGV4O1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgZ2FwOiA4cHg7XG4gIH1cbiAgLmVwdy1rYmQge1xuICAgIGZvbnQtZmFtaWx5OiBcIkpldEJyYWlucyBNb25vXCIsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlO1xuICAgIGZvbnQtc2l6ZTogMTFweDtcbiAgICBwYWRkaW5nOiAycHggNnB4O1xuICAgIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWxpbmUpO1xuICAgIGJvcmRlci1ib3R0b20td2lkdGg6IDJweDtcbiAgICBib3JkZXItcmFkaXVzOiA0cHg7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZSk7XG4gICAgY29sb3I6IHZhcigtLWluay0yKTtcbiAgfVxuXG4gIC8qIOKUgOKUgCBCdXR0b25zIOKUgOKUgCAqL1xuICAuZXB3LWJ0biB7XG4gICAgZGlzcGxheTogaW5saW5lLWZsZXg7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBnYXA6IDhweDtcbiAgICBoZWlnaHQ6IDM0cHg7XG4gICAgcGFkZGluZzogMCAxNHB4O1xuICAgIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1saW5lKTtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlKTtcbiAgICBjb2xvcjogdmFyKC0taW5rKTtcbiAgICBmb250OlxuICAgICAgNTAwIDEzcHgvMSBcIkludGVyXCIsXG4gICAgICBzYW5zLXNlcmlmO1xuICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICB0cmFuc2l0aW9uOiBhbGwgMC4xNXMgdmFyKC0tZWFzZSk7XG4gICAgYm94LXNoYWRvdzogdmFyKC0tc2hhZG93LXNtKTtcbiAgfVxuICAuZXB3LWJ0bjpob3Zlcjpub3QoOmRpc2FibGVkKSB7XG4gICAgYm9yZGVyLWNvbG9yOiAjYzljY2QyO1xuICAgIGJhY2tncm91bmQ6ICNmY2ZjZmQ7XG4gIH1cbiAgLmVwdy1idG46YWN0aXZlOm5vdCg6ZGlzYWJsZWQpIHtcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMC41cHgpO1xuICB9XG4gIC5lcHctYnRuOmRpc2FibGVkIHtcbiAgICBvcGFjaXR5OiAwLjU7XG4gICAgY3Vyc29yOiBub3QtYWxsb3dlZDtcbiAgfVxuICAuZXB3LWJ0bi0tcHJpbWFyeSB7XG4gICAgYmFja2dyb3VuZDogdmFyKC0taW5rKTtcbiAgICBjb2xvcjogI2ZmZjtcbiAgICBib3JkZXItY29sb3I6IHZhcigtLWluayk7XG4gIH1cbiAgLmVwdy1idG4tLXByaW1hcnk6aG92ZXI6bm90KDpkaXNhYmxlZCkge1xuICAgIGJhY2tncm91bmQ6ICMwMDA7XG4gICAgYm9yZGVyLWNvbG9yOiAjMDAwO1xuICB9XG4gIC5lcHctYnRuLS1naG9zdCB7XG4gICAgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XG4gICAgYm9yZGVyLWNvbG9yOiB0cmFuc3BhcmVudDtcbiAgICBib3gtc2hhZG93OiBub25lO1xuICAgIGNvbG9yOiB2YXIoLS1pbmstMik7XG4gIH1cbiAgLmVwdy1idG4tLWdob3N0OmhvdmVyOm5vdCg6ZGlzYWJsZWQpIHtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1ob3Zlcik7XG4gICAgY29sb3I6IHZhcigtLWluayk7XG4gIH1cbiAgLmVwdy1idG4tLWRhbmdlciB7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZSk7XG4gICAgY29sb3I6ICNiOTFjMWM7XG4gICAgYm9yZGVyLWNvbG9yOiB2YXIoLS1saW5lKTtcbiAgfVxuICAuZXB3LWJ0bi0tZGFuZ2VyOmhvdmVyOm5vdCg6ZGlzYWJsZWQpIHtcbiAgICBiYWNrZ3JvdW5kOiAjZmVmMmYyO1xuICAgIGJvcmRlci1jb2xvcjogI2VmNDQ0NDtcbiAgfVxuXG4gIC8qIOKUgOKUgCBHZW5lcmF0ZSAoQ1RBIHByaW5jaXBhbCkg4pSA4pSAICovXG4gIC5lcHctZ2VuZXJhdGUtcm93IHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICAgIHBhZGRpbmc6IDEycHggMThweCAxOHB4O1xuICB9XG4gIC5lcHctYnRuLWdlbmVyYXRlIHtcbiAgICBkaXNwbGF5OiBpbmxpbmUtZmxleDtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGdhcDogOHB4O1xuICAgIGhlaWdodDogNDBweDtcbiAgICBwYWRkaW5nOiAwIDIwcHg7XG4gICAgYm9yZGVyLXJhZGl1czogOHB4O1xuICAgIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWluayk7XG4gICAgYmFja2dyb3VuZDogdmFyKC0taW5rKTtcbiAgICBjb2xvcjogI2ZmZjtcbiAgICBmb250OlxuICAgICAgNjAwIDEzcHgvMSBcIkludGVyXCIsXG4gICAgICBzYW5zLXNlcmlmO1xuICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICB0cmFuc2l0aW9uOiBhbGwgMC4xNXMgdmFyKC0tZWFzZSk7XG4gICAgYm94LXNoYWRvdzogdmFyKC0tc2hhZG93LXNtKTtcbiAgfVxuICAuZXB3LWJ0bi1nZW5lcmF0ZTpob3Zlcjpub3QoOmRpc2FibGVkKSB7XG4gICAgYmFja2dyb3VuZDogIzAwMDtcbiAgICBib3JkZXItY29sb3I6ICMwMDA7XG4gIH1cbiAgLmVwdy1idG4tZ2VuZXJhdGU6ZGlzYWJsZWQge1xuICAgIG9wYWNpdHk6IDAuNTtcbiAgICBjdXJzb3I6IG5vdC1hbGxvd2VkO1xuICB9XG4gIC5lcHctYnRuLWdlbmVyYXRlLmlzLXdvcmtpbmcge1xuICAgIGJhY2tncm91bmQ6ICNkOTc3MDY7XG4gICAgYm9yZGVyLWNvbG9yOiAjZDk3NzA2O1xuICB9XG4gIC5lcHctYnRuLWdlbmVyYXRlLmlzLXN1Y2Nlc3Mge1xuICAgIGJhY2tncm91bmQ6ICMxNTgwM2Q7XG4gICAgYm9yZGVyLWNvbG9yOiAjMTU4MDNkO1xuICB9XG4gIC5lcHctYnRuLWdlbmVyYXRlLmlzLWVycm9yIHtcbiAgICBiYWNrZ3JvdW5kOiAjYjkxYzFjO1xuICAgIGJvcmRlci1jb2xvcjogI2I5MWMxYztcbiAgfVxuXG4gIC8qIOKUgOKUgCBQcm9ncmVzcyDilIDilIAgKi9cbiAgLmVwdy1wcm9ncmVzcyB7XG4gICAgbWFyZ2luOiAwIDE4cHggMTRweDtcbiAgICBwYWRkaW5nOiAxMHB4IDEycHg7XG4gICAgYmFja2dyb3VuZDogdmFyKC0taG92ZXIpO1xuICAgIGJvcmRlci1yYWRpdXM6IHZhcigtLXItc20pO1xuICB9XG4gIC5lcHctcHJvZ3Jlc3MtYmFyLWJnIHtcbiAgICB3aWR0aDogMTAwJTtcbiAgICBoZWlnaHQ6IDRweDtcbiAgICBiYWNrZ3JvdW5kOiAjZDVkOGRjO1xuICAgIGJvcmRlci1yYWRpdXM6IDJweDtcbiAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgIG1hcmdpbi1ib3R0b206IDZweDtcbiAgfVxuICAuZXB3LXByb2dyZXNzLWJhciB7XG4gICAgaGVpZ2h0OiAxMDAlO1xuICAgIGJvcmRlci1yYWRpdXM6IDJweDtcbiAgICB0cmFuc2l0aW9uOiB3aWR0aCAwLjRzIHZhcigtLWVhc2UpO1xuICAgIGJhY2tncm91bmQ6IHZhcigtLWluayk7XG4gIH1cbiAgLmVwdy1wcm9ncmVzcy1iYXIuZXJyb3Ige1xuICAgIGJhY2tncm91bmQ6ICNlZjQ0NDQ7XG4gIH1cbiAgLmVwdy1wcm9ncmVzcy1iYXIuc3VjY2VzcyB7XG4gICAgYmFja2dyb3VuZDogIzEwYjk4MTtcbiAgfVxuICAuZXB3LXByb2dyZXNzLW1zZy1yb3cge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICAgIGZvbnQtc2l6ZTogMTFweDtcbiAgICBjb2xvcjogdmFyKC0tbXV0ZWQpO1xuICB9XG4gIC5lcHctcHJvZ3Jlc3MtcGN0IHtcbiAgICBmb250LWZhbWlseTogXCJKZXRCcmFpbnMgTW9ub1wiLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZTtcbiAgICBjb2xvcjogdmFyKC0taW5rLTIpO1xuICAgIGZvbnQtd2VpZ2h0OiA1MDA7XG4gIH1cblxuICAvKiDilIDilIAgRXJyb3IgKyBTdW1tYXJ5IOKUgOKUgCAqL1xuICAuZXB3LWVycm9yIHtcbiAgICBtYXJnaW46IDAgMThweCAxNHB4O1xuICAgIHBhZGRpbmc6IDEwcHggMTJweDtcbiAgICBiYWNrZ3JvdW5kOiAjZmVmMmYyO1xuICAgIGJvcmRlci1sZWZ0OiAzcHggc29saWQgI2VmNDQ0NDtcbiAgICBib3JkZXItcmFkaXVzOiAwIHZhcigtLXItc20pIHZhcigtLXItc20pIDA7XG4gICAgZm9udC1zaXplOiAxMnB4O1xuICAgIGNvbG9yOiAjYjkxYzFjO1xuICB9XG4gIC5lcHctc3VtbWFyeSB7XG4gICAgbWFyZ2luOiAwIDE4cHggMTRweDtcbiAgICBwYWRkaW5nOiAxMnB4O1xuICAgIGJhY2tncm91bmQ6ICNmMGZkZjQ7XG4gICAgYm9yZGVyLWxlZnQ6IDNweCBzb2xpZCAjMTBiOTgxO1xuICAgIGJvcmRlci1yYWRpdXM6IDAgdmFyKC0tci1zbSkgdmFyKC0tci1zbSkgMDtcbiAgICBmb250LXNpemU6IDEycHg7XG4gICAgY29sb3I6IHZhcigtLWluay0yKTtcbiAgfVxuICAuZXB3LXN1bW1hcnkgaDQge1xuICAgIG1hcmdpbjogMCAwIDhweDtcbiAgICBmb250LXNpemU6IDEycHg7XG4gICAgY29sb3I6ICMxNTgwM2Q7XG4gICAgZm9udC13ZWlnaHQ6IDYwMDtcbiAgfVxuICAuZXB3LXN1bW1hcnktcm93IHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgICBwYWRkaW5nOiAycHggMDtcbiAgfVxuICAuZXB3LXN1bW1hcnktbGFiZWwge1xuICAgIGNvbG9yOiB2YXIoLS1tdXRlZCk7XG4gIH1cbiAgLmVwdy1zdW1tYXJ5LXZhbHVlIHtcbiAgICBmb250LWZhbWlseTogXCJKZXRCcmFpbnMgTW9ub1wiLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZTtcbiAgICBmb250LXdlaWdodDogNTAwO1xuICAgIGNvbG9yOiB2YXIoLS1pbmspO1xuICB9XG5cbiAgLyog4pSA4pSAIFNWRyBpY8O0bmVzIG91dGxpbmUg4pSA4pSAICovXG4gIC5lcHctaWNvIHtcbiAgICBzdHJva2U6IGN1cnJlbnRDb2xvcjtcbiAgICBzdHJva2Utd2lkdGg6IDEuNTtcbiAgICBmaWxsOiBub25lO1xuICAgIHN0cm9rZS1saW5lY2FwOiByb3VuZDtcbiAgICBzdHJva2UtbGluZWpvaW46IHJvdW5kO1xuICB9XG5cbiAgLyog4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gICAgIERyYXdlciA6IHBhbm5lYXUgbGF0w6lyYWwgw6AgbCdpbnTDqXJpZXVyIGR1IHdpZGdldCAoYWJzb2x1dGUpXG4gICAgIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkCAqL1xuICAuZXB3LXNjcmltIHtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgaW5zZXQ6IDA7XG4gICAgYmFja2dyb3VuZDogcmdiYSgxNywgMjAsIDI0LCAwLjE0KTtcbiAgICBvcGFjaXR5OiAwO1xuICAgIHBvaW50ZXItZXZlbnRzOiBub25lO1xuICAgIHRyYW5zaXRpb246IG9wYWNpdHkgMC4yNXMgdmFyKC0tZWFzZSk7XG4gICAgei1pbmRleDogNDA7XG4gICAgYmFja2Ryb3AtZmlsdGVyOiBibHVyKDEuNXB4KTtcbiAgfVxuICAuZXB3LXNjcmltLmlzLW9wZW4ge1xuICAgIG9wYWNpdHk6IDE7XG4gICAgcG9pbnRlci1ldmVudHM6IGF1dG87XG4gIH1cbiAgLmVwdy1kcmF3ZXIge1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICB0b3A6IDA7XG4gICAgcmlnaHQ6IDA7XG4gICAgYm90dG9tOiAwO1xuICAgIHdpZHRoOiAzODBweDtcbiAgICBtYXgtd2lkdGg6IDEwMCU7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZSk7XG4gICAgYm9yZGVyLWxlZnQ6IDFweCBzb2xpZCB2YXIoLS1saW5lKTtcbiAgICBib3gtc2hhZG93OiB2YXIoLS1zaGFkb3ctbGcpO1xuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWCgxMDAlKTtcbiAgICB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gMC4zNXMgdmFyKC0tZWFzZSk7XG4gICAgei1pbmRleDogNTA7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICB9XG4gIC5lcHctZHJhd2VyLmlzLW9wZW4ge1xuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWCgwKTtcbiAgfVxuICBAbWVkaWEgKG1heC13aWR0aDogNDgwcHgpIHtcbiAgICAuZXB3LWRyYXdlciB7XG4gICAgICB3aWR0aDogMTAwJTtcbiAgICB9XG4gIH1cblxuICAuZXB3LWRyYXdlci1oZWFkZXIge1xuICAgIHBhZGRpbmc6IDE4cHggMjJweCAxNnB4O1xuICAgIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCB2YXIoLS1saW5lLTIpO1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG4gIH1cbiAgLmVwdy1kcmF3ZXItdGl0bGUge1xuICAgIGZvbnQtc2l6ZTogMTVweDtcbiAgICBmb250LXdlaWdodDogNjAwO1xuICAgIGNvbG9yOiB2YXIoLS1pbmspO1xuICB9XG4gIC5lcHctZHJhd2VyLXN1YiB7XG4gICAgZm9udC1zaXplOiAxMnB4O1xuICAgIGNvbG9yOiB2YXIoLS1tdXRlZCk7XG4gICAgbWFyZ2luLXRvcDogMnB4O1xuICB9XG4gIC5lcHctZHJhd2VyLWNsb3NlIHtcbiAgICB3aWR0aDogMjhweDtcbiAgICBoZWlnaHQ6IDI4cHg7XG4gICAgYm9yZGVyLXJhZGl1czogNnB4O1xuICAgIGJvcmRlcjogMXB4IHNvbGlkIHRyYW5zcGFyZW50O1xuICAgIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xuICAgIGNvbG9yOiB2YXIoLS1tdXRlZCk7XG4gICAgZGlzcGxheTogZ3JpZDtcbiAgICBwbGFjZS1pdGVtczogY2VudGVyO1xuICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICB0cmFuc2l0aW9uOiBhbGwgMC4xNXMgdmFyKC0tZWFzZSk7XG4gICAgcGFkZGluZzogMDtcbiAgfVxuICAuZXB3LWRyYXdlci1jbG9zZTpob3ZlciB7XG4gICAgYmFja2dyb3VuZDogdmFyKC0taG92ZXIpO1xuICAgIGNvbG9yOiB2YXIoLS1pbmspO1xuICB9XG4gIC5lcHctZHJhd2VyLWJvZHkge1xuICAgIGZsZXg6IDE7XG4gICAgb3ZlcmZsb3cteTogYXV0bztcbiAgICBwYWRkaW5nOiAyMHB4IDIycHg7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIGdhcDogMThweDtcbiAgICBzY3JvbGxiYXItd2lkdGg6IHRoaW47XG4gICAgc2Nyb2xsYmFyLWNvbG9yOiAjZDhkYWRlIHRyYW5zcGFyZW50O1xuICB9XG4gIC5lcHctZHJhd2VyLWJvZHk6Oi13ZWJraXQtc2Nyb2xsYmFyIHtcbiAgICB3aWR0aDogOHB4O1xuICB9XG4gIC5lcHctZHJhd2VyLWJvZHk6Oi13ZWJraXQtc2Nyb2xsYmFyLXRyYWNrIHtcbiAgICBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcbiAgfVxuICAuZXB3LWRyYXdlci1ib2R5Ojotd2Via2l0LXNjcm9sbGJhci10aHVtYiB7XG4gICAgYmFja2dyb3VuZDogI2Q4ZGFkZTtcbiAgICBib3JkZXI6IDJweCBzb2xpZCB2YXIoLS1zdXJmYWNlKTtcbiAgICBib3JkZXItcmFkaXVzOiA5OTlweDtcbiAgfVxuICAuZXB3LWRyYXdlci1ib2R5Ojotd2Via2l0LXNjcm9sbGJhci10aHVtYjpob3ZlciB7XG4gICAgYmFja2dyb3VuZDogI2I5YmRjNDtcbiAgfVxuICAuZXB3LWZpZWxkIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgZ2FwOiA4cHg7XG4gIH1cbiAgLmVwdy1maWVsZC1sYWJlbCB7XG4gICAgZm9udC1zaXplOiAxMnB4O1xuICAgIGNvbG9yOiB2YXIoLS1pbmstMik7XG4gICAgZm9udC13ZWlnaHQ6IDUwMDtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICB9XG4gIC5lcHctZmllbGQtbGFiZWwgLm9wdGlvbmFsIHtcbiAgICBjb2xvcjogdmFyKC0tbXV0ZWQpO1xuICAgIGZvbnQtd2VpZ2h0OiA0MDA7XG4gICAgZm9udC1zaXplOiAxMXB4O1xuICB9XG4gIC5lcHctaW5wdXQsXG4gIC5lcHctdGV4dGFyZWEsXG4gIC5lcHctc2VsZWN0IHtcbiAgICB3aWR0aDogMTAwJTtcbiAgICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1saW5lKTtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlKTtcbiAgICBib3JkZXItcmFkaXVzOiA4cHg7XG4gICAgcGFkZGluZzogMTBweCAxMnB4O1xuICAgIGZvbnQ6XG4gICAgICA0MDAgMTNweC8xLjQgXCJJbnRlclwiLFxuICAgICAgc2Fucy1zZXJpZjtcbiAgICBjb2xvcjogdmFyKC0taW5rKTtcbiAgICBvdXRsaW5lOiBub25lO1xuICAgIHRyYW5zaXRpb246XG4gICAgICBib3JkZXItY29sb3IgMC4xNXMgdmFyKC0tZWFzZSksXG4gICAgICBib3gtc2hhZG93IDAuMTVzIHZhcigtLWVhc2UpO1xuICB9XG4gIC5lcHctaW5wdXQ6aG92ZXIsXG4gIC5lcHctdGV4dGFyZWE6aG92ZXIsXG4gIC5lcHctc2VsZWN0OmhvdmVyIHtcbiAgICBib3JkZXItY29sb3I6ICNkMmQ1ZGI7XG4gIH1cbiAgLmVwdy1pbnB1dDpmb2N1cyxcbiAgLmVwdy10ZXh0YXJlYTpmb2N1cyxcbiAgLmVwdy1zZWxlY3Q6Zm9jdXMge1xuICAgIGJvcmRlci1jb2xvcjogdmFyKC0taW5rKTtcbiAgICBib3gtc2hhZG93OiAwIDAgMCAzcHggcmdiYSgxNywgMjAsIDI0LCAwLjA2KTtcbiAgfVxuICAuZXB3LXRleHRhcmVhIHtcbiAgICBtaW4taGVpZ2h0OiA5NnB4O1xuICAgIHJlc2l6ZTogdmVydGljYWw7XG4gICAgZm9udC1mYW1pbHk6IGluaGVyaXQ7XG4gIH1cblxuICAuZXB3LXR5cGUtZ3JpZCB7XG4gICAgZGlzcGxheTogZ3JpZDtcbiAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IHJlcGVhdCgzLCAxZnIpO1xuICAgIGdhcDogOHB4O1xuICB9XG4gIC5lcHctdHlwZS1jYXJkIHtcbiAgICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1saW5lKTtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlKTtcbiAgICBib3JkZXItcmFkaXVzOiAxMHB4O1xuICAgIHBhZGRpbmc6IDE0cHggMTBweCAxMnB4O1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGdhcDogOHB4O1xuICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICB0cmFuc2l0aW9uOiBhbGwgMC4xOHMgdmFyKC0tZWFzZSk7XG4gICAgY29sb3I6IHZhcigtLWluay0yKTtcbiAgfVxuICAuZXB3LXR5cGUtY2FyZDpob3ZlciB7XG4gICAgYm9yZGVyLWNvbG9yOiAjYzljY2QyO1xuICAgIGJhY2tncm91bmQ6ICNmY2ZjZmQ7XG4gIH1cbiAgLmVwdy10eXBlLWNhcmQuaXMtYWN0aXZlIHtcbiAgICBib3JkZXItY29sb3I6IHZhcigtLWluayk7XG4gICAgY29sb3I6IHZhcigtLWluayk7XG4gICAgYm94LXNoYWRvdzogMCAwIDAgM3B4IHJnYmEoMTcsIDIwLCAyNCwgMC4wNSk7XG4gIH1cbiAgLmVwdy10eXBlLWNhcmQtaWNvbiB7XG4gICAgd2lkdGg6IDMycHg7XG4gICAgaGVpZ2h0OiAzMnB4O1xuICAgIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgICBkaXNwbGF5OiBncmlkO1xuICAgIHBsYWNlLWl0ZW1zOiBjZW50ZXI7XG4gICAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tbGluZS0yKTtcbiAgICBiYWNrZ3JvdW5kOiAjZmJmYmZjO1xuICB9XG4gIC5lcHctdHlwZS1jYXJkLmlzLWFjdGl2ZSAuZXB3LXR5cGUtY2FyZC1pY29uIHtcbiAgICBib3JkZXItY29sb3I6IHZhcigtLWxpbmUpO1xuICAgIGJhY2tncm91bmQ6ICNmZmY7XG4gIH1cbiAgLmVwdy10eXBlLWNhcmQtbGFiZWwge1xuICAgIGZvbnQtc2l6ZTogMTJweDtcbiAgICBmb250LXdlaWdodDogNTAwO1xuICB9XG4gIC5lcHctZHJhd2VyLWZvb3RlciB7XG4gICAgcGFkZGluZzogMTRweCAxOHB4O1xuICAgIGJvcmRlci10b3A6IDFweCBzb2xpZCB2YXIoLS1saW5lLTIpO1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGZsZXgtZW5kO1xuICAgIGdhcDogOHB4O1xuICAgIGJhY2tncm91bmQ6ICNmYmZiZmM7XG4gIH1cbmA7XG5cbi8qIOKUgOKUgCBJY8O0bmVzIFNWRyBvdXRsaW5lIOKUgOKUgCAqL1xuY29uc3QgSWNvbnMgPSB7XG4gIFBsdXM6ICgpID0+IChcbiAgICA8c3ZnIGNsYXNzTmFtZT1cImVwdy1pY29cIiB3aWR0aD1cIjE0XCIgaGVpZ2h0PVwiMTRcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCI+XG4gICAgICA8cGF0aCBkPVwiTTEyIDV2MTRNNSAxMmgxNFwiIC8+XG4gICAgPC9zdmc+XG4gICksXG4gIENsb3NlOiAoKSA9PiAoXG4gICAgPHN2ZyBjbGFzc05hbWU9XCJlcHctaWNvXCIgd2lkdGg9XCIxNFwiIGhlaWdodD1cIjE0XCIgdmlld0JveD1cIjAgMCAyNCAyNFwiPlxuICAgICAgPHBhdGggZD1cIk02IDZsMTIgMTJNMTggNkw2IDE4XCIgLz5cbiAgICA8L3N2Zz5cbiAgKSxcbiAgQ2hhcnQ6IChwOiB7IHNpemU/OiBudW1iZXIgfSkgPT4gKFxuICAgIDxzdmdcbiAgICAgIGNsYXNzTmFtZT1cImVwdy1pY29cIlxuICAgICAgd2lkdGg9e3Auc2l6ZSA/PyAxOH1cbiAgICAgIGhlaWdodD17cC5zaXplID8/IDE4fVxuICAgICAgdmlld0JveD1cIjAgMCAyNCAyNFwiXG4gICAgPlxuICAgICAgPHBhdGggZD1cIk00IDIwaDE2XCIgLz5cbiAgICAgIDxwYXRoIGQ9XCJNNyAxNlYxMVwiIC8+XG4gICAgICA8cGF0aCBkPVwiTTEyIDE2VjdcIiAvPlxuICAgICAgPHBhdGggZD1cIk0xNyAxNnYtNlwiIC8+XG4gICAgPC9zdmc+XG4gICksXG4gIFRhYmxlOiAocDogeyBzaXplPzogbnVtYmVyIH0pID0+IChcbiAgICA8c3ZnXG4gICAgICBjbGFzc05hbWU9XCJlcHctaWNvXCJcbiAgICAgIHdpZHRoPXtwLnNpemUgPz8gMTh9XG4gICAgICBoZWlnaHQ9e3Auc2l6ZSA/PyAxOH1cbiAgICAgIHZpZXdCb3g9XCIwIDAgMjQgMjRcIlxuICAgID5cbiAgICAgIDxyZWN0IHg9XCI0XCIgeT1cIjVcIiB3aWR0aD1cIjE2XCIgaGVpZ2h0PVwiMTRcIiByeD1cIjEuNVwiIC8+XG4gICAgICA8cGF0aCBkPVwiTTQgMTBoMTZcIiAvPlxuICAgICAgPHBhdGggZD1cIk0xMCAxMHY5XCIgLz5cbiAgICA8L3N2Zz5cbiAgKSxcbiAgTWFwOiAocDogeyBzaXplPzogbnVtYmVyIH0pID0+IChcbiAgICA8c3ZnXG4gICAgICBjbGFzc05hbWU9XCJlcHctaWNvXCJcbiAgICAgIHdpZHRoPXtwLnNpemUgPz8gMTh9XG4gICAgICBoZWlnaHQ9e3Auc2l6ZSA/PyAxOH1cbiAgICAgIHZpZXdCb3g9XCIwIDAgMjQgMjRcIlxuICAgID5cbiAgICAgIDxwYXRoIGQ9XCJNOSA0IDQgNnYxNGw1LTIgNiAyIDUtMlY0bC01IDItNi0yelwiIC8+XG4gICAgICA8cGF0aCBkPVwiTTkgNHYxNFwiIC8+XG4gICAgICA8cGF0aCBkPVwiTTE1IDZ2MTRcIiAvPlxuICAgIDwvc3ZnPlxuICApLFxuICBEb2M6IChwOiB7IHNpemU/OiBudW1iZXIgfSkgPT4gKFxuICAgIDxzdmdcbiAgICAgIGNsYXNzTmFtZT1cImVwdy1pY29cIlxuICAgICAgd2lkdGg9e3Auc2l6ZSA/PyAxNX1cbiAgICAgIGhlaWdodD17cC5zaXplID8/IDE1fVxuICAgICAgdmlld0JveD1cIjAgMCAyNCAyNFwiXG4gICAgPlxuICAgICAgPHBhdGggZD1cIk0xNCA0SDdhMiAyIDAgMDAtMiAydjEyYTIgMiAwIDAwMiAyaDEwYTIgMiAwIDAwMi0yVjl6XCIgLz5cbiAgICAgIDxwYXRoIGQ9XCJNMTQgNHY1aDVcIiAvPlxuICAgIDwvc3ZnPlxuICApLFxuICBFZGl0OiAoKSA9PiAoXG4gICAgPHN2ZyBjbGFzc05hbWU9XCJlcHctaWNvXCIgd2lkdGg9XCIxNFwiIGhlaWdodD1cIjE0XCIgdmlld0JveD1cIjAgMCAyNCAyNFwiPlxuICAgICAgPHBhdGggZD1cIk00IDIwaDRsMTAtMTAtNC00TDQgMTZ2NHpcIiAvPlxuICAgICAgPHBhdGggZD1cIk0xNCA2bDQgNFwiIC8+XG4gICAgPC9zdmc+XG4gICksXG4gIFRyYXNoOiAoKSA9PiAoXG4gICAgPHN2ZyBjbGFzc05hbWU9XCJlcHctaWNvXCIgd2lkdGg9XCIxNFwiIGhlaWdodD1cIjE0XCIgdmlld0JveD1cIjAgMCAyNCAyNFwiPlxuICAgICAgPHBhdGggZD1cIk00IDdoMTZcIiAvPlxuICAgICAgPHBhdGggZD1cIk05IDdWNWExIDEgMCAwMTEtMWg0YTEgMSAwIDAxMSAxdjJcIiAvPlxuICAgICAgPHBhdGggZD1cIk02IDdsMSAxMmEyIDIgMCAwMDIgMmg2YTIgMiAwIDAwMi0ybDEtMTJcIiAvPlxuICAgIDwvc3ZnPlxuICApLFxuICBBcnJvd1VwOiAoKSA9PiAoXG4gICAgPHN2ZyBjbGFzc05hbWU9XCJlcHctaWNvXCIgd2lkdGg9XCIxMlwiIGhlaWdodD1cIjEyXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiPlxuICAgICAgPHBhdGggZD1cIk0xMiAxOVY1TTUgMTJsNy03IDcgN1wiIC8+XG4gICAgPC9zdmc+XG4gICksXG4gIEFycm93RG93bjogKCkgPT4gKFxuICAgIDxzdmcgY2xhc3NOYW1lPVwiZXB3LWljb1wiIHdpZHRoPVwiMTJcIiBoZWlnaHQ9XCIxMlwiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIj5cbiAgICAgIDxwYXRoIGQ9XCJNMTIgNXYxNE01IDEybDcgNyA3LTdcIiAvPlxuICAgIDwvc3ZnPlxuICApLFxuICBSZWZyZXNoOiAoKSA9PiAoXG4gICAgPHN2ZyBjbGFzc05hbWU9XCJlcHctaWNvXCIgd2lkdGg9XCIxNFwiIGhlaWdodD1cIjE0XCIgdmlld0JveD1cIjAgMCAyNCAyNFwiPlxuICAgICAgPHBhdGggZD1cIk0zIDEyYTkgOSAwIDAxMTUtNi43TDIxIDhcIiAvPlxuICAgICAgPHBhdGggZD1cIk0yMSAzdjVoLTVcIiAvPlxuICAgICAgPHBhdGggZD1cIk0yMSAxMmE5IDkgMCAwMS0xNSA2LjdMMyAxNlwiIC8+XG4gICAgICA8cGF0aCBkPVwiTTMgMjF2LTVoNVwiIC8+XG4gICAgPC9zdmc+XG4gICksXG59O1xuXG5jb25zdCBUWVBFX01FVEE6IFJlY29yZDxcbiAgUmVwb3J0RWxlbWVudFR5cGUsXG4gIHsgbGFiZWw6IHN0cmluZzsgSWNvbjogKHA6IHsgc2l6ZT86IG51bWJlciB9KSA9PiBKU1guRWxlbWVudCB9XG4+ID0ge1xuICBjaGFydDogeyBsYWJlbDogXCJDaGFydFwiLCBJY29uOiBJY29ucy5DaGFydCB9LFxuICB0YWJsZTogeyBsYWJlbDogXCJUYWJsZVwiLCBJY29uOiBJY29ucy5UYWJsZSB9LFxuICBtYXA6IHsgbGFiZWw6IFwiQ2FydGVcIiwgSWNvbjogSWNvbnMuTWFwIH0sXG59O1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBFeHBvcnRQZGZXaWRnZXQgZXh0ZW5kcyBSZWFjdC5QdXJlQ29tcG9uZW50PFxuICBBbGxXaWRnZXRQcm9wczxJTUNvbmZpZz4sXG4gIFdpZGdldFN0YXRlXG4+IHtcbiAgcHJpdmF0ZSBhYm9ydENvbnRyb2xsZXI6IEFib3J0Q29udHJvbGxlciB8IG51bGwgPSBudWxsO1xuXG4gIGNvbnN0cnVjdG9yKHByb3BzOiBBbGxXaWRnZXRQcm9wczxJTUNvbmZpZz4pIHtcbiAgICBzdXBlcihwcm9wcyk7XG5cbiAgICAvLyBJbml0aWFsaXNhdGlvbiBkZXB1aXMgbGEgY29uZmlnIOKAlCBsJ2FkbWluIHBldXQgcHLDqS1yZW1wbGlyIHVuZSBsaXN0ZVxuICAgIC8vIGQnw6lsw6ltZW50cyBwYXIgZMOpZmF1dCB2aWEgbGUgc2V0dGluZywgbWFpcyBsJ3V0aWxpc2F0ZXVyIGZpbmFsIGwnw6lkaXRlIGljaS5cbiAgICBjb25zdCByYXdFbGVtZW50czogYW55ID0gKHByb3BzLmNvbmZpZyBhcyBhbnkpPy5yZXBvcnRFbGVtZW50cztcbiAgICBjb25zdCBpbml0aWFsRWxlbWVudHM6IFJlcG9ydEVsZW1lbnRbXSA9IHJhd0VsZW1lbnRzXG4gICAgICA/IHR5cGVvZiByYXdFbGVtZW50cy50b0pTID09PSBcImZ1bmN0aW9uXCJcbiAgICAgICAgPyByYXdFbGVtZW50cy50b0pTKClcbiAgICAgICAgOiBBcnJheS5pc0FycmF5KHJhd0VsZW1lbnRzKVxuICAgICAgICAgID8gcmF3RWxlbWVudHMubWFwKChlOiBhbnkpID0+XG4gICAgICAgICAgICAgIHR5cGVvZiBlPy50b0pTID09PSBcImZ1bmN0aW9uXCIgPyBlLnRvSlMoKSA6IHsgLi4uZSB9LFxuICAgICAgICAgICAgKVxuICAgICAgICAgIDogW11cbiAgICAgIDogW107XG5cbiAgICB0aGlzLnN0YXRlID0ge1xuICAgICAgcGhhc2U6IFwiaWRsZVwiLFxuICAgICAgcmVwb3J0VGl0bGU6IHByb3BzLmNvbmZpZz8uZGVmYXVsdFRpdGxlID8/IFwiUmFwcG9ydCBkZXMgSW5kaWNhdGV1cnNcIixcbiAgICAgIHF1YWxpdHk6IHByb3BzLmNvbmZpZz8ucXVhbGl0eSA/PyBcInN0YW5kYXJkXCIsXG4gICAgICBpbmNsdWRlU3RhdHM6IHByb3BzLmNvbmZpZz8uaW5jbHVkZVN0YXRzID8/IHRydWUsXG4gICAgICBwcm9ncmVzc1BjdDogMCxcbiAgICAgIHByb2dyZXNzTXNnOiBcIlwiLFxuICAgICAgZXJyb3JNc2c6IFwiXCIsXG4gICAgICBjYXB0dXJlUmVzdWx0OiBudWxsLFxuICAgICAgZ3BSZXN1bHQ6IG51bGwsXG4gICAgICBzdW1tYXJ5VmlzaWJsZTogZmFsc2UsXG4gICAgICByZXBvcnRFbGVtZW50czogaW5pdGlhbEVsZW1lbnRzLFxuICAgICAgYXZhaWxhYmxlV2lkZ2V0czogW10sXG4gICAgICBpc0FkZFBhbmVsT3BlbjogZmFsc2UsXG4gICAgICBkcmFmdEVsZW1lbnQ6IG51bGwsXG4gICAgICBpc0NvbGxhcHNlZDogZmFsc2UsXG4gICAgfTtcbiAgfVxuXG4gIC8qKiBCYXNjdWxlIGwnw6l0YXQgcmVwbGnDqSAvIGTDqXBsacOpIGR1IHdpZGdldCAqL1xuICB0b2dnbGVDb2xsYXBzZWQgPSAoKTogdm9pZCA9PiB7XG4gICAgdGhpcy5zZXRTdGF0ZSgocHJldikgPT4ge1xuICAgICAgY29uc3QgbmV4dCA9ICFwcmV2LmlzQ29sbGFwc2VkO1xuICAgICAgcmV0dXJuIHsgaXNDb2xsYXBzZWQ6IG5leHQgfTtcbiAgICB9KTtcbiAgfTtcblxuICBjb21wb25lbnREaWRNb3VudCgpOiB2b2lkIHtcbiAgICAvLyBEw6l0ZWN0aW9uIGluaXRpYWxlIGRlcyB3aWRnZXRzIGRpc3BvbmlibGVzXG4gICAgdGhpcy5yZWZyZXNoQXZhaWxhYmxlV2lkZ2V0cygpO1xuICAgIC8vIFJhY2NvdXJjaXMgY2xhdmllciA6IOKMmEsgKG91dnJpciksIEVzYyAoZmVybWVyKSwg4oyYK0VudGVyICh2YWxpZGVyKVxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKFwia2V5ZG93blwiLCB0aGlzLmhhbmRsZUtleURvd24pO1xuICB9XG5cbiAgY29tcG9uZW50V2lsbFVubW91bnQoKTogdm9pZCB7XG4gICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJrZXlkb3duXCIsIHRoaXMuaGFuZGxlS2V5RG93bik7XG4gICAgdGhpcy5hYm9ydENvbnRyb2xsZXI/LmFib3J0KCk7XG4gIH1cblxuICAvLyDilIDilIDilIAgTWlzZSDDoCBqb3VyIHF1YW5kIGxhIGNvbmZpZyBjaGFuZ2Ug4pSA4pSA4pSAXG4gIGNvbXBvbmVudERpZFVwZGF0ZShwcmV2UHJvcHM6IEFsbFdpZGdldFByb3BzPElNQ29uZmlnPik6IHZvaWQge1xuICAgIGlmIChwcmV2UHJvcHMuY29uZmlnICE9PSB0aGlzLnByb3BzLmNvbmZpZykge1xuICAgICAgY29uc3QgY2ZnID0gdGhpcy5wcm9wcy5jb25maWc7XG4gICAgICBpZiAoY2ZnICE9IG51bGwpIHtcbiAgICAgICAgdGhpcy5zZXRTdGF0ZSh7XG4gICAgICAgICAgcXVhbGl0eTogY2ZnLnF1YWxpdHkgPz8gXCJzdGFuZGFyZFwiLFxuICAgICAgICAgIGluY2x1ZGVTdGF0czogY2ZnLmluY2x1ZGVTdGF0cyA/PyB0cnVlLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICAvLyDilIDilIDilIAgR2VzdGlvbiBkZSBsYSBwcm9ncmVzc2lvbiDilIDilIDilIBcbiAgdXBkYXRlUHJvZ3Jlc3MgPSAobXNnOiBzdHJpbmcsIHBjdDogbnVtYmVyKTogdm9pZCA9PiB7XG4gICAgdGhpcy5zZXRTdGF0ZSh7IHByb2dyZXNzTXNnOiBtc2csIHByb2dyZXNzUGN0OiBwY3QgfSk7XG4gIH07XG5cbiAgLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gIC8vICBEw6l0ZWN0aW9uIGRlcyB3aWRnZXRzIGRpc3BvbmlibGVzIGRhbnMgbCdhcHAgKHJ1bnRpbWUpXG4gIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuXG4gIC8qKiBEw6l0ZXJtaW5lIGxlIHR5cGUgZCd1biB3aWRnZXQgw6AgcGFydGlyIGRlIHNvbiB1cmkvbGFiZWwgKi9cbiAgcHJpdmF0ZSBjbGFzc2lmeVdpZGdldCA9IChcbiAgICB1cmk6IHN0cmluZyxcbiAgICBsYWJlbDogc3RyaW5nLFxuICApOiBBdmFpbGFibGVXaWRnZXRbXCJ0eXBlXCJdID0+IHtcbiAgICBjb25zdCB1ID0gKHVyaSB8fCBcIlwiKS50b0xvd2VyQ2FzZSgpO1xuICAgIGNvbnN0IGwgPSAobGFiZWwgfHwgXCJcIikudG9Mb3dlckNhc2UoKTtcbiAgICBpZiAoXG4gICAgICB1LmluY2x1ZGVzKFwiY2hhcnRcIikgfHxcbiAgICAgIGwuaW5jbHVkZXMoXCJjaGFydFwiKSB8fFxuICAgICAgbC5pbmNsdWRlcyhcImdyYXBoaXF1ZVwiKSB8fFxuICAgICAgbC5pbmNsdWRlcyhcImRpYWdyYW1tZVwiKVxuICAgIClcbiAgICAgIHJldHVybiBcImNoYXJ0XCI7XG4gICAgaWYgKFxuICAgICAgdS5pbmNsdWRlcyhcImFyY2dpcy1tYXBcIikgfHxcbiAgICAgIHUuaW5jbHVkZXMoXCJ3ZWJtYXBcIikgfHxcbiAgICAgIHUuaW5jbHVkZXMoXCJtYXB2aWV3XCIpIHx8XG4gICAgICAodS5pbmNsdWRlcyhcIm1hcFwiKSAmJiAhdS5pbmNsdWRlcyhcImJpdG1hcFwiKSAmJiAhdS5pbmNsdWRlcyhcImhlYXRtYXBcIikpIHx8XG4gICAgICBsLmluY2x1ZGVzKFwiY2FydGVcIikgfHxcbiAgICAgIChsLmluY2x1ZGVzKFwibWFwXCIpICYmICFsLmluY2x1ZGVzKFwiYml0bWFwXCIpKVxuICAgIClcbiAgICAgIHJldHVybiBcIm1hcFwiO1xuICAgIGlmIChcbiAgICAgIHUuaW5jbHVkZXMoXCJ0YWJsZVwiKSB8fFxuICAgICAgdS5pbmNsdWRlcyhcImZlYXR1cmUtaW5mb1wiKSB8fFxuICAgICAgdS5pbmNsdWRlcyhcImF0dHJpYnV0ZS10YWJsZVwiKSB8fFxuICAgICAgbC5pbmNsdWRlcyhcInRhYmxlXCIpIHx8XG4gICAgICBsLmluY2x1ZGVzKFwidGFibGVhdVwiKSB8fFxuICAgICAgbC5pbmNsdWRlcyhcImRvbm7DqWVzXCIpXG4gICAgKVxuICAgICAgcmV0dXJuIFwidGFibGVcIjtcbiAgICBpZiAoXG4gICAgICB1LmluY2x1ZGVzKFwiaW5kaWNhdG9yXCIpIHx8XG4gICAgICB1LmluY2x1ZGVzKFwiZ2F1Z2VcIikgfHxcbiAgICAgIHUuaW5jbHVkZXMoXCJudW1iZXJcIikgfHxcbiAgICAgIHUuaW5jbHVkZXMoXCJrcGlcIikgfHxcbiAgICAgIGwuaW5jbHVkZXMoXCJpbmRpY2F0b3JcIikgfHxcbiAgICAgIGwuaW5jbHVkZXMoXCJpbmRpY2F0ZXVyXCIpIHx8XG4gICAgICBsLmluY2x1ZGVzKFwia3BpXCIpXG4gICAgKVxuICAgICAgcmV0dXJuIFwiaW5kaWNhdG9yXCI7XG4gICAgcmV0dXJuIFwib3RoZXJcIjtcbiAgfTtcblxuICAvKiogTGl0IGxhIGxpc3RlIGRlcyB3aWRnZXRzIGRlIGwnYXBwIGRlcHVpcyBsZSBzdG9yZSBFeEIgKi9cbiAgcmVmcmVzaEF2YWlsYWJsZVdpZGdldHMgPSAoKTogdm9pZCA9PiB7XG4gICAgY29uc3Qgd2lkZ2V0czogQXZhaWxhYmxlV2lkZ2V0W10gPSBbXTtcbiAgICB0cnkge1xuICAgICAgY29uc3Qgc3RhdGU6IGFueSA9IGdldEFwcFN0b3JlKCkuZ2V0U3RhdGUoKTtcbiAgICAgIGNvbnN0IGFwcENvbmZpZzogYW55ID1cbiAgICAgICAgc3RhdGU/LmFwcFN0YXRlSW5CdWlsZGVyPy5hcHBDb25maWcgfHwgc3RhdGU/LmFwcENvbmZpZztcbiAgICAgIGNvbnN0IHdpZGdldHNPYmo6IFJlY29yZDxzdHJpbmcsIGFueT4gPSBhcHBDb25maWc/LndpZGdldHNcbiAgICAgICAgPyB0eXBlb2YgYXBwQ29uZmlnLndpZGdldHMudG9KUyA9PT0gXCJmdW5jdGlvblwiXG4gICAgICAgICAgPyBhcHBDb25maWcud2lkZ2V0cy50b0pTKClcbiAgICAgICAgICA6IGFwcENvbmZpZy53aWRnZXRzXG4gICAgICAgIDoge307XG5cbiAgICAgIGNvbnN0IHN5c3RlbVBhdHRlcm5zID0gW1xuICAgICAgICBcImxheW91dC1cIixcbiAgICAgICAgXCJjb250cm9sbGVyXCIsXG4gICAgICAgIFwicGxhY2Vob2xkZXJcIixcbiAgICAgICAgXCJoZWFkZXJcIixcbiAgICAgICAgXCJmb290ZXJcIixcbiAgICAgICAgXCJtZW51XCIsXG4gICAgICAgIFwic2hhcmVcIixcbiAgICAgICAgXCJwcmludFwiLFxuICAgICAgICBcImZ1bGxzY3JlZW5cIixcbiAgICAgICAgXCJ6b29tXCIsXG4gICAgICAgIFwiaG9tZVwiLFxuICAgICAgICBcImNvbXBhc3NcIixcbiAgICAgICAgXCJzY2FsZS1iYXJcIixcbiAgICAgICAgXCJiYXNlbWFwXCIsXG4gICAgICAgIFwibGF5ZXItbGlzdFwiLFxuICAgICAgICBcImxlZ2VuZFwiLFxuICAgICAgICBcInNlYXJjaFwiLFxuICAgICAgICBcImNvb3JkaW5hdGVcIixcbiAgICAgICAgXCJtZWFzdXJlbWVudFwiLFxuICAgICAgICBcImRyYXdcIixcbiAgICAgICAgXCJlZGl0XCIsXG4gICAgICAgIFwic2VsZWN0aW9uXCIsXG4gICAgICAgIFwiZmlsdGVyXCIsXG4gICAgICAgIFwicXVlcnlcIixcbiAgICAgICAgXCJib29rbWFya1wiLFxuICAgICAgXTtcblxuICAgICAgT2JqZWN0LmtleXMod2lkZ2V0c09iaikuZm9yRWFjaCgod2lkKSA9PiB7XG4gICAgICAgIGlmICh3aWQgPT09IHRoaXMucHJvcHMuaWQpIHJldHVybjtcbiAgICAgICAgY29uc3QgdyA9IHdpZGdldHNPYmpbd2lkXTtcbiAgICAgICAgaWYgKCF3KSByZXR1cm47XG4gICAgICAgIGNvbnN0IHVyaSA9ICh3LnVyaSB8fCB3Lm1hbmlmZXN0Py51cmkgfHwgXCJcIikudG9Mb3dlckNhc2UoKTtcbiAgICAgICAgaWYgKCF1cmkpIHJldHVybjtcbiAgICAgICAgY29uc3QgbGFiZWwgPSB3LmxhYmVsIHx8IHcubWFuaWZlc3Q/LmxhYmVsIHx8IHdpZDtcbiAgICAgICAgY29uc3QgbG93ZXJBbGwgPSBgJHt1cml9ICR7bGFiZWwudG9Mb3dlckNhc2UoKX0gJHt3aWQudG9Mb3dlckNhc2UoKX1gO1xuICAgICAgICBpZiAoc3lzdGVtUGF0dGVybnMuc29tZSgocCkgPT4gbG93ZXJBbGwuaW5jbHVkZXMocCkpKSByZXR1cm47XG5cbiAgICAgICAgd2lkZ2V0cy5wdXNoKHtcbiAgICAgICAgICBpZDogd2lkLFxuICAgICAgICAgIGxhYmVsLFxuICAgICAgICAgIHR5cGU6IHRoaXMuY2xhc3NpZnlXaWRnZXQodXJpLCBsYWJlbCksXG4gICAgICAgIH0pO1xuICAgICAgfSk7XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgY29uc29sZS53YXJuKFwiW0V4cG9ydCBQREZdIEVycmV1ciBkw6l0ZWN0aW9uIHdpZGdldHM6XCIsIGUpO1xuICAgIH1cblxuICAgIHdpZGdldHMuc29ydCgoYSwgYikgPT4ge1xuICAgICAgY29uc3Qgb3JkZXIgPSB7IG1hcDogMCwgY2hhcnQ6IDEsIGluZGljYXRvcjogMiwgdGFibGU6IDMsIG90aGVyOiA0IH07XG4gICAgICBjb25zdCB0ID0gb3JkZXJbYS50eXBlXSAtIG9yZGVyW2IudHlwZV07XG4gICAgICByZXR1cm4gdCAhPT0gMCA/IHQgOiBhLmxhYmVsLmxvY2FsZUNvbXBhcmUoYi5sYWJlbCk7XG4gICAgfSk7XG4gICAgdGhpcy5zZXRTdGF0ZSh7IGF2YWlsYWJsZVdpZGdldHM6IHdpZGdldHMgfSk7XG4gIH07XG5cbiAgLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gIC8vICBHZXN0aW9uIGRlcyDDqWzDqW1lbnRzIGR1IHJhcHBvcnQgKMOpZGl0w6lzIHBhciBsJ3V0aWxpc2F0ZXVyIGZpbmFsKVxuICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcblxuICBwcml2YXRlIGdlbmVyYXRlRWxlbWVudElkID0gKCk6IHN0cmluZyA9PlxuICAgIGBlbF8ke0RhdGUubm93KCl9XyR7TWF0aC5yYW5kb20oKS50b1N0cmluZygzNikuc2xpY2UoMiwgOCl9YDtcblxuICAvKiogT3V2cmUgbGUgcGFubmVhdSBkJ2Fqb3V0IGF2ZWMgdW4gYnJvdWlsbG9uIHZpZGUgKHR5cGUgQ2FydGUgcGFyIGTDqWZhdXQpICovXG4gIG9wZW5BZGRQYW5lbCA9ICgpOiB2b2lkID0+IHtcbiAgICB0aGlzLnNldFN0YXRlKHtcbiAgICAgIGlzQWRkUGFuZWxPcGVuOiB0cnVlLFxuICAgICAgZHJhZnRFbGVtZW50OiB7XG4gICAgICAgIGlkOiB0aGlzLmdlbmVyYXRlRWxlbWVudElkKCksXG4gICAgICAgIHRpdGxlOiBcIlwiLFxuICAgICAgICB0eXBlOiBcIm1hcFwiLFxuICAgICAgICB3aWRnZXRJZDogXCJcIixcbiAgICAgICAgd2lkZ2V0TGFiZWw6IFwiXCIsXG4gICAgICAgIGRlc2NyaXB0aW9uOiBcIlwiLFxuICAgICAgfSxcbiAgICB9KTtcbiAgfTtcblxuICAvKiogRmVybWUgbGUgcGFubmVhdSBzYW5zIGVucmVnaXN0cmVyICovXG4gIGNsb3NlQWRkUGFuZWwgPSAoKTogdm9pZCA9PiB7XG4gICAgdGhpcy5zZXRTdGF0ZSh7IGlzQWRkUGFuZWxPcGVuOiBmYWxzZSwgZHJhZnRFbGVtZW50OiBudWxsIH0pO1xuICB9O1xuXG4gIC8qKiBNZXQgw6Agam91ciB1biBjaGFtcCBkdSBicm91aWxsb24gZW4gY291cnMgZGUgc2Fpc2llICovXG4gIHVwZGF0ZURyYWZ0ID0gKGZpZWxkOiBrZXlvZiBSZXBvcnRFbGVtZW50LCB2YWx1ZTogc3RyaW5nKTogdm9pZCA9PiB7XG4gICAgdGhpcy5zZXRTdGF0ZSgocHJldikgPT4ge1xuICAgICAgaWYgKCFwcmV2LmRyYWZ0RWxlbWVudCkgcmV0dXJuIHByZXY7XG4gICAgICBjb25zdCBkcmFmdDogUmVwb3J0RWxlbWVudCA9IHsgLi4ucHJldi5kcmFmdEVsZW1lbnQsIFtmaWVsZF06IHZhbHVlIH07XG4gICAgICAvLyBSZXN5bmMgd2lkZ2V0TGFiZWwgYXV0b21hdGlxdWUgcXVhbmQgb24gY2hhbmdlIGxlIHdpZGdldFxuICAgICAgaWYgKGZpZWxkID09PSBcIndpZGdldElkXCIgJiYgdmFsdWUpIHtcbiAgICAgICAgY29uc3QgdyA9IHByZXYuYXZhaWxhYmxlV2lkZ2V0cy5maW5kKCh4KSA9PiB4LmlkID09PSB2YWx1ZSk7XG4gICAgICAgIGlmICh3KSB7XG4gICAgICAgICAgZHJhZnQud2lkZ2V0TGFiZWwgPSB3LmxhYmVsO1xuICAgICAgICAgIGlmICghZHJhZnQudGl0bGU/LnRyaW0oKSkgZHJhZnQudGl0bGUgPSB3LmxhYmVsO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICAvLyBSZXNldCB3aWRnZXRJZCBzaSBvbiBjaGFuZ2UgZGUgdHlwZSAoaW5jb21wYXRpYmxlKVxuICAgICAgaWYgKGZpZWxkID09PSBcInR5cGVcIikge1xuICAgICAgICBkcmFmdC53aWRnZXRJZCA9IFwiXCI7XG4gICAgICAgIGRyYWZ0LndpZGdldExhYmVsID0gXCJcIjtcbiAgICAgIH1cbiAgICAgIHJldHVybiB7IGRyYWZ0RWxlbWVudDogZHJhZnQgfTtcbiAgICB9KTtcbiAgfTtcblxuICAvKiogVmFsaWRlIGxlIGJyb3VpbGxvbiBldCBsJ2Fqb3V0ZSDDoCBsYSBsaXN0ZSwgcHVpcyBmZXJtZSBsZSBwYW5uZWF1ICovXG4gIGNvbmZpcm1EcmFmdCA9ICgpOiB2b2lkID0+IHtcbiAgICB0aGlzLnNldFN0YXRlKChwcmV2KSA9PiB7XG4gICAgICBpZiAoIXByZXYuZHJhZnRFbGVtZW50KSByZXR1cm4gcHJldjtcbiAgICAgIC8vIFZhbGlkYXRpb24gbWluaW1hbGUgOiB1biB0aXRyZSBPVSB1biB3aWRnZXQgbGnDqVxuICAgICAgY29uc3QgZCA9IHByZXYuZHJhZnRFbGVtZW50O1xuICAgICAgaWYgKCFkLnRpdGxlPy50cmltKCkgJiYgIWQud2lkZ2V0SWQ/LnRyaW0oKSkge1xuICAgICAgICAvLyBSaWVuIMOgIGVucmVnaXN0cmVyIOKAlCBvbiBmZXJtZSBzaWxlbmNpZXVzZW1lbnRcbiAgICAgICAgcmV0dXJuIHsgaXNBZGRQYW5lbE9wZW46IGZhbHNlLCBkcmFmdEVsZW1lbnQ6IG51bGwgfTtcbiAgICAgIH1cbiAgICAgIHJldHVybiB7XG4gICAgICAgIHJlcG9ydEVsZW1lbnRzOiBbLi4ucHJldi5yZXBvcnRFbGVtZW50cywgZF0sXG4gICAgICAgIGlzQWRkUGFuZWxPcGVuOiBmYWxzZSxcbiAgICAgICAgZHJhZnRFbGVtZW50OiBudWxsLFxuICAgICAgfTtcbiAgICB9KTtcbiAgfTtcblxuICAvKiogU3VwcHJpbWUgdW4gw6lsw6ltZW50ICovXG4gIHJlbW92ZUVsZW1lbnQgPSAoaWQ6IHN0cmluZyk6IHZvaWQgPT4ge1xuICAgIHRoaXMuc2V0U3RhdGUoKHByZXYpID0+ICh7XG4gICAgICByZXBvcnRFbGVtZW50czogcHJldi5yZXBvcnRFbGVtZW50cy5maWx0ZXIoKGUpID0+IGUuaWQgIT09IGlkKSxcbiAgICB9KSk7XG4gIH07XG5cbiAgLyoqIE1ldCDDoCBqb3VyIHVuIGNoYW1wIGQndW4gw6lsw6ltZW50ICovXG4gIHVwZGF0ZUVsZW1lbnQgPSAoXG4gICAgaWQ6IHN0cmluZyxcbiAgICBmaWVsZDoga2V5b2YgUmVwb3J0RWxlbWVudCxcbiAgICB2YWx1ZTogc3RyaW5nLFxuICApOiB2b2lkID0+IHtcbiAgICB0aGlzLnNldFN0YXRlKChwcmV2KSA9PiB7XG4gICAgICBjb25zdCBuZXh0ID0gcHJldi5yZXBvcnRFbGVtZW50cy5tYXAoKGVsKSA9PiB7XG4gICAgICAgIGlmIChlbC5pZCAhPT0gaWQpIHJldHVybiBlbDtcbiAgICAgICAgY29uc3QgdXBkYXRlZDogUmVwb3J0RWxlbWVudCA9IHsgLi4uZWwsIFtmaWVsZF06IHZhbHVlIH07XG4gICAgICAgIC8vIFJlc3luYyB3aWRnZXRMYWJlbCBxdWFuZCBvbiBjaGFuZ2Ugd2lkZ2V0SWRcbiAgICAgICAgaWYgKGZpZWxkID09PSBcIndpZGdldElkXCIgJiYgdmFsdWUpIHtcbiAgICAgICAgICBjb25zdCB3ID0gcHJldi5hdmFpbGFibGVXaWRnZXRzLmZpbmQoKHgpID0+IHguaWQgPT09IHZhbHVlKTtcbiAgICAgICAgICBpZiAodykge1xuICAgICAgICAgICAgdXBkYXRlZC53aWRnZXRMYWJlbCA9IHcubGFiZWw7XG4gICAgICAgICAgICBpZiAoIXVwZGF0ZWQudGl0bGU/LnRyaW0oKSkge1xuICAgICAgICAgICAgICB1cGRhdGVkLnRpdGxlID0gdy5sYWJlbDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHVwZGF0ZWQ7XG4gICAgICB9KTtcbiAgICAgIHJldHVybiB7IHJlcG9ydEVsZW1lbnRzOiBuZXh0IH07XG4gICAgfSk7XG4gIH07XG5cbiAgLyoqIETDqXBsYWNlIHVuIMOpbMOpbWVudCBoYXV0L2JhcyAqL1xuICBtb3ZlRWxlbWVudCA9IChpZDogc3RyaW5nLCBkaXJlY3Rpb246IC0xIHwgMSk6IHZvaWQgPT4ge1xuICAgIHRoaXMuc2V0U3RhdGUoKHByZXYpID0+IHtcbiAgICAgIGNvbnN0IGlkeCA9IHByZXYucmVwb3J0RWxlbWVudHMuZmluZEluZGV4KChlKSA9PiBlLmlkID09PSBpZCk7XG4gICAgICBpZiAoaWR4IDwgMCkgcmV0dXJuIHByZXY7XG4gICAgICBjb25zdCB0YXJnZXQgPSBpZHggKyBkaXJlY3Rpb247XG4gICAgICBpZiAodGFyZ2V0IDwgMCB8fCB0YXJnZXQgPj0gcHJldi5yZXBvcnRFbGVtZW50cy5sZW5ndGgpIHJldHVybiBwcmV2O1xuICAgICAgY29uc3QgbmV4dCA9IFsuLi5wcmV2LnJlcG9ydEVsZW1lbnRzXTtcbiAgICAgIFtuZXh0W2lkeF0sIG5leHRbdGFyZ2V0XV0gPSBbbmV4dFt0YXJnZXRdLCBuZXh0W2lkeF1dO1xuICAgICAgcmV0dXJuIHsgcmVwb3J0RWxlbWVudHM6IG5leHQgfTtcbiAgICB9KTtcbiAgfTtcblxuICAvLyDilIDilIDilIAgV29ya2Zsb3cgcHJpbmNpcGFsIOKUgOKUgOKUgFxuICBoYW5kbGVHZW5lcmF0ZSA9IGFzeW5jICgpOiBQcm9taXNlPHZvaWQ+ID0+IHtcbiAgICBjb25zdCB7IGNvbmZpZyB9ID0gdGhpcy5wcm9wcztcbiAgICBjb25zdCB7IHJlcG9ydFRpdGxlLCBxdWFsaXR5LCBpbmNsdWRlU3RhdHMgfSA9IHRoaXMuc3RhdGU7XG5cbiAgICAvLyBWw6lyaWZpZXIgbGEgY29uZmlndXJhdGlvblxuICAgIGNvbnN0IGdwU2VydmljZVVybCA9IGNvbmZpZz8uZ3BTZXJ2aWNlVXJsPy50cmltKCkgPz8gXCJcIjtcbiAgICBpZiAoIWdwU2VydmljZVVybCkge1xuICAgICAgdGhpcy5zZXRTdGF0ZSh7XG4gICAgICAgIHBoYXNlOiBcImVycm9yXCIsXG4gICAgICAgIGVycm9yTXNnOlxuICAgICAgICAgIFwiVVJMIGR1IEdQIFNlcnZpY2Ugbm9uIGNvbmZpZ3Vyw6llLiBPdXZyZXogbGVzIHBhcmFtw6h0cmVzIGR1IHdpZGdldC5cIixcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIENyw6llciB1biBBYm9ydENvbnRyb2xsZXIgcG91ciBwZXJtZXR0cmUgbCdhbm51bGF0aW9uXG4gICAgdGhpcy5hYm9ydENvbnRyb2xsZXIgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gICAgY29uc3QgeyBzaWduYWwgfSA9IHRoaXMuYWJvcnRDb250cm9sbGVyO1xuXG4gICAgdHJ5IHtcbiAgICAgIC8vIOKUgOKUgCBQaGFzZSAxIDogQ2FwdHVyZSDilIDilIBcbiAgICAgIHRoaXMuc2V0U3RhdGUoe1xuICAgICAgICBwaGFzZTogXCJjYXB0dXJpbmdcIixcbiAgICAgICAgcHJvZ3Jlc3NQY3Q6IDAsXG4gICAgICAgIHByb2dyZXNzTXNnOiBcIkTDqW1hcnJhZ2UgZGUgbGEgY2FwdHVyZS4uLlwiLFxuICAgICAgICBlcnJvck1zZzogXCJcIixcbiAgICAgICAgZ3BSZXN1bHQ6IG51bGwsXG4gICAgICAgIHN1bW1hcnlWaXNpYmxlOiBmYWxzZSxcbiAgICAgIH0pO1xuXG4gICAgICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgICAgIC8vICBTT1VSQ0UgREUgVsOJUklUw4kgOiB0aGlzLnN0YXRlLnJlcG9ydEVsZW1lbnRzXG4gICAgICAvLyAgTCd1dGlsaXNhdGV1ciBmaW5hbCBjb21wb3NlIGxhIGxpc3RlIGRhbnMgbGUgd2lkZ2V0IHJ1bnRpbWUuXG4gICAgICAvLyAgTGVzIMOpbMOpbWVudHMgYXZlYyB3aWRnZXRJZCB2aWRlIHNvbnQgaWdub3LDqXMgcG91ciBsYSBjYXB0dXJlXG4gICAgICAvLyAgbWFpcyBjb25zZXJ2w6lzIGRhbnMgbGUgcGF5bG9hZCAocG91ciBsZXMgc2VjdGlvbnMgc2FucyBjYXB0dXJlXG4gICAgICAvLyAgY29tbWUgdW5lIGRlc2NyaXB0aW9uIHNldWxlKS5cbiAgICAgIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICAgICAgY29uc3QgcmVwb3J0RWxlbWVudHNKUzogUmVwb3J0RWxlbWVudFtdID0gdGhpcy5zdGF0ZS5yZXBvcnRFbGVtZW50cztcblxuICAgICAgLy8gQ29udmVyc2lvbiByZXBvcnRFbGVtZW50cyDihpIgc2VsZWN0ZWRXaWRnZXRzIHBvdXIgbGUgY2FwdHVyZS1lbmdpbmVcbiAgICAgIC8vIFVuIMOpbMOpbWVudCBhdmVjIHdpZGdldElkIHZpZGUgPSBpZ25vcsOpIHBvdXIgbGEgY2FwdHVyZSBtYWlzIHJlc3TDqVxuICAgICAgLy8gZGFucyByZXBvcnRFbGVtZW50c0pTIHBvdXIgcXUnaWwgYXBwYXJhaXNzZSBkYW5zIGxlIHBheWxvYWQgZmluYWwuXG4gICAgICBjb25zdCBkZXJpdmVkU2VsZWN0ZWRXaWRnZXRzID0gcmVwb3J0RWxlbWVudHNKU1xuICAgICAgICAuZmlsdGVyKChlbCkgPT4gZWwud2lkZ2V0SWQgJiYgZWwud2lkZ2V0SWQudHJpbSgpICE9PSBcIlwiKVxuICAgICAgICAubWFwKChlbCkgPT4gKHtcbiAgICAgICAgICB3aWRnZXRJZDogZWwud2lkZ2V0SWQsXG4gICAgICAgICAgd2lkZ2V0TGFiZWw6IGVsLndpZGdldExhYmVsIHx8IGVsLnRpdGxlIHx8IGVsLndpZGdldElkLFxuICAgICAgICAgIHdpZGdldFR5cGU6IGVsLnR5cGUgYXMgXCJtYXBcIiB8IFwiY2hhcnRcIiB8IFwidGFibGVcIixcbiAgICAgICAgICBlbmFibGVkOiB0cnVlLFxuICAgICAgICAgIGN1c3RvbVRpdGxlOiBlbC50aXRsZSB8fCB1bmRlZmluZWQsXG4gICAgICAgIH0pKTtcblxuICAgICAgLy8gQ29udmVydGlyIGxhIGNvbmZpZyBkZXMgd2lkZ2V0cyBzw6lsZWN0aW9ubsOpcyBlbiBwbGFpbiBKUyAoSW1tdXRhYmxlIOKGkiBBcnJheSlcbiAgICAgIGNvbnN0IHJhd0NvbmZpZyA9IGNvbmZpZy5zZWxlY3RlZFdpZGdldHM7XG4gICAgICBjb25zdCBsZWdhY3lTZWxlY3RlZFdpZGdldHNKUzogYW55W10gPSByYXdDb25maWdcbiAgICAgICAgPyB0eXBlb2YgKHJhd0NvbmZpZyBhcyBhbnkpLnRvSlMgPT09IFwiZnVuY3Rpb25cIlxuICAgICAgICAgID8gKHJhd0NvbmZpZyBhcyBhbnkpLnRvSlMoKVxuICAgICAgICAgIDogQXJyYXkuaXNBcnJheShyYXdDb25maWcpXG4gICAgICAgICAgICA/IHJhd0NvbmZpZy5tYXAoKHc6IGFueSkgPT5cbiAgICAgICAgICAgICAgICB0eXBlb2Ygdz8udG9KUyA9PT0gXCJmdW5jdGlvblwiID8gdy50b0pTKCkgOiB7IC4uLncgfSxcbiAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgOiBbXVxuICAgICAgICA6IFtdO1xuXG4gICAgICAvLyBQcmlvcml0w6kgw6AgcmVwb3J0RWxlbWVudHMgc2kgbm9uLXZpZGUsIHNpbm9uIGZhbGxiYWNrIGxlZ2FjeVxuICAgICAgY29uc3Qgc2VsZWN0ZWRXaWRnZXRzSlMgPVxuICAgICAgICBkZXJpdmVkU2VsZWN0ZWRXaWRnZXRzLmxlbmd0aCA+IDBcbiAgICAgICAgICA/IGRlcml2ZWRTZWxlY3RlZFdpZGdldHNcbiAgICAgICAgICA6IGxlZ2FjeVNlbGVjdGVkV2lkZ2V0c0pTO1xuICAgICAgY29uc3QgZW5hYmxlZFdpZGdldHNKUyA9IHNlbGVjdGVkV2lkZ2V0c0pTLmZpbHRlcigodykgPT4gdy5lbmFibGVkKTtcblxuICAgICAgY29uc29sZS5sb2coXG4gICAgICAgIGBbRXhwb3J0IFBERl0gcmVwb3J0RWxlbWVudHM6ICR7cmVwb3J0RWxlbWVudHNKUy5sZW5ndGh9LCBgICtcbiAgICAgICAgICBgZGVyaXZlZFNlbGVjdGVkV2lkZ2V0czogJHtkZXJpdmVkU2VsZWN0ZWRXaWRnZXRzLmxlbmd0aH0sIGAgK1xuICAgICAgICAgIGBsZWdhY3k6ICR7bGVnYWN5U2VsZWN0ZWRXaWRnZXRzSlMubGVuZ3RofSwgYCArXG4gICAgICAgICAgYGZpbmFsOiAke2VuYWJsZWRXaWRnZXRzSlMubGVuZ3RofWAsXG4gICAgICApO1xuXG4gICAgICBjb25zdCBjYXB0dXJlT3B0aW9uczogQ2FwdHVyZU9wdGlvbnMgPSB7XG4gICAgICAgIHNjYWxlOiBjb25maWcuY2FwdHVyZVNjYWxlID8/IDIsXG4gICAgICAgIG1heFdpZHRoOiBjb25maWcubWF4SW1hZ2VXaWR0aCA/PyAyNDAwLFxuICAgICAgICBkZWxheU1zOiBjb25maWcuY2FwdHVyZURlbGF5TXMgPz8gNTAwLFxuICAgICAgICAvLyBTw6lsZWN0aW9uIGRlcyB3aWRnZXRzIMOgIGNhcHR1cmVyIOKAlCBmYWxsYmFjayBcImFsbFwiIHNpIGxpc3RlIHZpZGVcbiAgICAgICAgc2VsZWN0aW9uTW9kZTpcbiAgICAgICAgICBjb25maWcud2lkZ2V0U2VsZWN0aW9uTW9kZSA9PT0gXCJzZWxlY3RlZFwiICYmXG4gICAgICAgICAgZW5hYmxlZFdpZGdldHNKUy5sZW5ndGggPiAwXG4gICAgICAgICAgICA/IFwic2VsZWN0ZWRcIlxuICAgICAgICAgICAgOiBcImFsbFwiLFxuICAgICAgICBzZWxlY3RlZFdpZGdldElkczogZW5hYmxlZFdpZGdldHNKUy5tYXAoKHcpID0+IHcud2lkZ2V0SWQpLFxuICAgICAgICAvLyBDb25maWcgY29tcGzDqHRlIGRlcyB3aWRnZXRzIHPDqWxlY3Rpb25uw6lzIChwb3VyIGN1c3RvbVRpdGxlIGRhbnMgY2FwdHVyZS1lbmdpbmUpXG4gICAgICAgIHNlbGVjdGVkV2lkZ2V0czogZW5hYmxlZFdpZGdldHNKUyxcbiAgICAgIH07XG5cbiAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICBcIltFeHBvcnQgUERGXSBjYXB0dXJlT3B0aW9uczpcIixcbiAgICAgICAgSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgIHNlbGVjdGlvbk1vZGU6IGNhcHR1cmVPcHRpb25zLnNlbGVjdGlvbk1vZGUsXG4gICAgICAgICAgc2VsZWN0ZWRXaWRnZXRJZHM6IGNhcHR1cmVPcHRpb25zLnNlbGVjdGVkV2lkZ2V0SWRzLFxuICAgICAgICB9KSxcbiAgICAgICk7XG5cbiAgICAgIGNvbnN0IGNhcHR1cmVSZXN1bHQgPSBhd2FpdCBjYXB0dXJlQWxsV2lkZ2V0cyhcbiAgICAgICAgY2FwdHVyZU9wdGlvbnMsXG4gICAgICAgIChzdGVwLCBwY3QpID0+IHtcbiAgICAgICAgICAvLyBQaGFzZSBjYXB0dXJlID0gMC00MCUgZGUgbGEgYmFycmVcbiAgICAgICAgICB0aGlzLnVwZGF0ZVByb2dyZXNzKHN0ZXAsIE1hdGgucm91bmQocGN0ICogMC40KSk7XG4gICAgICAgIH0sXG4gICAgICApO1xuXG4gICAgICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgICAgIC8vICBFTlJJQ0hJU1NFTUVOVCBEWU5BTUlRVUUgREVTIFRBQkxFU1xuICAgICAgLy8gIDEuIEZpbHRyYWdlIHBhciB3aWRnZXRzIHPDqWxlY3Rpb25uw6lzIChzaSBtb2RlIFwic2VsZWN0ZWRcIilcbiAgICAgIC8vICAyLiBQcmlvcml0w6kgw6AgbGEgY29uZmlnIG1hbnVlbGxlIChzZWxlY3RlZFdpZGdldHMpXG4gICAgICAvLyAgMy4gU2lub24sIGF1dG8tZMOpdGVjdGlvbiB2aWEgRGF0YVNvdXJjZU1hbmFnZXJcbiAgICAgIC8vICA0LiBTaW5vbiwgdXRpbGlzZXIgY2UgcXVpIGEgw6l0w6kgY2FwdHVyw6kgZHUgRE9NXG4gICAgICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgICAgIC8vIENvbnZlcnRpciBJbW11dGFibGUgTGlzdCDihpIgcGxhaW4gSlMgcG91ciDDqXZpdGVyIGxlcyBidWdzIGRlIGxlY3R1cmVcbiAgICAgIC8vICh3LmVuYWJsZWQgcmV0b3VybmUgdG91am91cnMgdW5kZWZpbmVkIHN1ciBJbW11dGFibGUgTWFwIHNhbnMgY29udmVyc2lvbilcbiAgICAgIC8vIFLDqXV0aWxpc2Ugc2VsZWN0ZWRXaWRnZXRzSlMgZMOpcml2w6kgcGx1cyBoYXV0IChxdWkgY29tYmluZSByZXBvcnRFbGVtZW50cyArIGxlZ2FjeSkuXG4gICAgICBjb25zdCBzZWxlY3RlZFdpZGdldHNDb25maWdKUzogYW55W10gPSBzZWxlY3RlZFdpZGdldHNKUztcblxuICAgICAgLy8gV2lkZ2V0cyBkZSB0eXBlIHRhYmxlIHByw6lzZW50cyBkYW5zIGxlcyBzZXR0aW5ncyAoY29jaMOpcyBPVSBkw6ljb2Now6lzKVxuICAgICAgY29uc3QgY29uZmlndXJlZFRhYmxlV2lkZ2V0cyA9IHNlbGVjdGVkV2lkZ2V0c0NvbmZpZ0pTLmZpbHRlcihcbiAgICAgICAgKHcpID0+IHcud2lkZ2V0VHlwZSA9PT0gXCJ0YWJsZVwiLFxuICAgICAgKTtcbiAgICAgIC8vIFdpZGdldHMgZGUgdHlwZSB0YWJsZSBjb2Now6lzIHVuaXF1ZW1lbnRcbiAgICAgIGNvbnN0IGVuYWJsZWRUYWJsZVdpZGdldHMgPSBjb25maWd1cmVkVGFibGVXaWRnZXRzLmZpbHRlcihcbiAgICAgICAgKHcpID0+IHcuZW5hYmxlZCxcbiAgICAgICk7XG5cbiAgICAgIC8vIFLDqGdsZSA6IHNpIGRlcyB0YWJsZXMgc29udCBjb25maWd1csOpZXMgRVQgYXUgbW9pbnMgdW5lIGVzdCBjb2Now6llXG4gICAgICAvLyAgIOKGkiBuJ2luY2x1cmUgUVVFIGxlcyB0YWJsZXMgY29jaMOpZXMgKGVuYWJsZWQpXG4gICAgICAvLyBTaW5vbiAoYXVjdW5lIGNvbmZpZ3Vyw6llLCBvdSB0b3V0ZXMgZMOpY29jaMOpZXMpIOKGkiBnYXJkZXIgdG91dGVzIGxlcyB0YWJsZXMgY2FwdHVyw6llc1xuICAgICAgLy8gTm90ZTogc2kgZW5hYmxlZFRhYmxlV2lkZ2V0cy5sZW5ndGggPT09IDAgKGJ1ZyBjb25maWcgb3UgYXVjdW5lIGNvY2jDqWUpLFxuICAgICAgLy8gICBvbiBuZSBmaWx0cmUgUEFTIHBvdXIgw6l2aXRlciBcIkF1Y3VuIHdpZGdldCBjYXB0dXLDqVwiIMOgIHRvcnQuXG4gICAgICBjb25zdCBmaWx0ZXJlZFRhYmxlRGF0YSA9XG4gICAgICAgIGNvbmZpZ3VyZWRUYWJsZVdpZGdldHMubGVuZ3RoID4gMCAmJiBlbmFibGVkVGFibGVXaWRnZXRzLmxlbmd0aCA+IDBcbiAgICAgICAgICA/IGNhcHR1cmVSZXN1bHQudGFibGVEYXRhLmZpbHRlcigodGFibGUpID0+XG4gICAgICAgICAgICAgIGVuYWJsZWRUYWJsZVdpZGdldHMuc29tZShcbiAgICAgICAgICAgICAgICAodzogYW55KSA9PlxuICAgICAgICAgICAgICAgICAgLy8gQ29ycmVzcG9uZGFuY2UgcGFyIHdpZGdldElkIChmaWFibGUsIHByaW9yaXRhaXJlKVxuICAgICAgICAgICAgICAgICAgKHcud2lkZ2V0SWQgJiYgdy53aWRnZXRJZCA9PT0gdGFibGUud2lkZ2V0SWQpIHx8XG4gICAgICAgICAgICAgICAgICAody53aWRnZXRJZCAmJiB3LndpZGdldElkID09PSB0YWJsZS5kYXRhU291cmNlSWQpIHx8XG4gICAgICAgICAgICAgICAgICAvLyBDb3JyZXNwb25kYW5jZSBwYXIgbGFiZWwgKGZhbGxiYWNrKVxuICAgICAgICAgICAgICAgICAgKHcud2lkZ2V0TGFiZWwgJiZcbiAgICAgICAgICAgICAgICAgICAgdGFibGUudGl0bGUgJiZcbiAgICAgICAgICAgICAgICAgICAgKHRhYmxlLnRpdGxlXG4gICAgICAgICAgICAgICAgICAgICAgLnRvTG93ZXJDYXNlKClcbiAgICAgICAgICAgICAgICAgICAgICAuaW5jbHVkZXMody53aWRnZXRMYWJlbC50b0xvd2VyQ2FzZSgpKSB8fFxuICAgICAgICAgICAgICAgICAgICAgIHcud2lkZ2V0TGFiZWxcbiAgICAgICAgICAgICAgICAgICAgICAgIC50b0xvd2VyQ2FzZSgpXG4gICAgICAgICAgICAgICAgICAgICAgICAuaW5jbHVkZXModGFibGUudGl0bGUudG9Mb3dlckNhc2UoKSkpKSxcbiAgICAgICAgICAgICAgKSxcbiAgICAgICAgICAgIClcbiAgICAgICAgICA6IGNhcHR1cmVSZXN1bHQudGFibGVEYXRhO1xuXG4gICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgYFtFeHBvcnQgUERGXSBUYWJsZXM6ICR7Y2FwdHVyZVJlc3VsdC50YWJsZURhdGEubGVuZ3RofSBjYXB0dXLDqWVzIOKGkiAke2ZpbHRlcmVkVGFibGVEYXRhLmxlbmd0aH0gYWZmaWNow6llc2AgK1xuICAgICAgICAgIGAgKCR7Y29uZmlndXJlZFRhYmxlV2lkZ2V0cy5sZW5ndGh9IGNvbmZpZ3Vyw6llcywgJHtlbmFibGVkVGFibGVXaWRnZXRzLmxlbmd0aH0gY29jaMOpZXMpYCxcbiAgICAgICk7XG5cbiAgICAgIC8vIFLDqWN1cMOpcmVyIHRvdXRlcyBsZXMgc291cmNlcyBkZSBkb25uw6llcyBkZXMgdGFibGVzIChhdXRvLWTDqXRlY3Rpb24pXG4gICAgICBsZXQgYXV0b0RldGVjdGVkU291cmNlczogQXJyYXk8e1xuICAgICAgICBkYXRhU291cmNlSWQ6IHN0cmluZztcbiAgICAgICAgbGF5ZXJVcmw6IHN0cmluZztcbiAgICAgICAgbGF5ZXJUaXRsZT86IHN0cmluZztcbiAgICAgICAgd2hlcmVDbGF1c2U/OiBzdHJpbmc7XG4gICAgICB9PiA9IFtdO1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXV0b0RldGVjdGVkU291cmNlcyA9IGdldEFsbFRhYmxlRGF0YVNvdXJjZXMoKTtcbiAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgYFtFeHBvcnQgUERGXSBBdXRvLWTDqXRlY3Rpb246ICR7YXV0b0RldGVjdGVkU291cmNlcy5sZW5ndGh9IHNvdXJjZXMgZGUgdGFibGVzIHRyb3V2w6llc2AsXG4gICAgICAgICk7XG4gICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgIGNvbnNvbGUud2FybihcIltFeHBvcnQgUERGXSBFcnJldXIgYXV0by1kw6l0ZWN0aW9uOlwiLCBlKTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgZW5yaWNoZWRUYWJsZURhdGEgPSBmaWx0ZXJlZFRhYmxlRGF0YS5tYXAoKHRhYmxlKSA9PiB7XG4gICAgICAgIC8vIOKUgOKUgCBNw6l0aG9kZSAxOiBDb25maWcgbWFudWVsbGUgKHByaW9yaXRhaXJlKSDilIDilIBcbiAgICAgICAgLy8gQ29ycmVzcG9uZGFuY2UgcGFyIHdpZGdldElkIChmaWFibGUpIG91IHBhciBsYWJlbCBlbiBmYWxsYmFja1xuICAgICAgICBjb25zdCB3aWRnZXRDb25maWcgPSBzZWxlY3RlZFdpZGdldHNDb25maWdKUy5maW5kKFxuICAgICAgICAgICh3OiBhbnkpID0+XG4gICAgICAgICAgICB3LndpZGdldFR5cGUgPT09IFwidGFibGVcIiAmJlxuICAgICAgICAgICAgdy5lbmFibGVkICYmXG4gICAgICAgICAgICAody53aWRnZXRJZCA9PT0gdGFibGUud2lkZ2V0SWQgfHxcbiAgICAgICAgICAgICAgdy53aWRnZXRJZCA9PT0gdGFibGUuZGF0YVNvdXJjZUlkIHx8XG4gICAgICAgICAgICAgICh3LndpZGdldExhYmVsICYmXG4gICAgICAgICAgICAgICAgdGFibGUudGl0bGUgJiZcbiAgICAgICAgICAgICAgICAodGFibGUudGl0bGVcbiAgICAgICAgICAgICAgICAgIC50b0xvd2VyQ2FzZSgpXG4gICAgICAgICAgICAgICAgICAuaW5jbHVkZXMody53aWRnZXRMYWJlbC50b0xvd2VyQ2FzZSgpKSB8fFxuICAgICAgICAgICAgICAgICAgdy53aWRnZXRMYWJlbFxuICAgICAgICAgICAgICAgICAgICAudG9Mb3dlckNhc2UoKVxuICAgICAgICAgICAgICAgICAgICAuaW5jbHVkZXModGFibGUudGl0bGUudG9Mb3dlckNhc2UoKSkpKSksXG4gICAgICAgICk7XG5cbiAgICAgICAgLy8gQXBwbGlxdWVyIGN1c3RvbVRpdGxlIHNpIHNhaXNpIGRhbnMgbGVzIHNldHRpbmdzICh0b3V0ZXMgbcOpdGhvZGVzKVxuICAgICAgICBjb25zdCByZXNvbHZlVGl0bGUgPSAoYmFzZTogYW55KSA9PlxuICAgICAgICAgIHdpZGdldENvbmZpZz8uY3VzdG9tVGl0bGU/LnRyaW0oKSB8fCBiYXNlO1xuXG4gICAgICAgIGlmICh3aWRnZXRDb25maWc/LmxheWVyVXJsKSB7XG4gICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICBgW0V4cG9ydCBQREZdIFRhYmxlIFwiJHt0YWJsZS50aXRsZX1cIiDihpIgQ29uZmlnIG1hbnVlbGxlOiAke3dpZGdldENvbmZpZy5sYXllclVybH1gLFxuICAgICAgICAgICk7XG4gICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIC4uLnRhYmxlLFxuICAgICAgICAgICAgdGl0bGU6IHJlc29sdmVUaXRsZSh0YWJsZS50aXRsZSksXG4gICAgICAgICAgICBsYXllclVybDogd2lkZ2V0Q29uZmlnLmxheWVyVXJsLFxuICAgICAgICAgICAgd2hlcmVDbGF1c2U6IHdpZGdldENvbmZpZy53aGVyZUNsYXVzZSB8fCB0YWJsZS53aGVyZUNsYXVzZSB8fCBcIjE9MVwiLFxuICAgICAgICAgICAgb3V0RmllbGRzOiB3aWRnZXRDb25maWcub3V0RmllbGRzIHx8IHRhYmxlLm91dEZpZWxkcyB8fCBcIipcIixcbiAgICAgICAgICB9O1xuICAgICAgICB9XG5cbiAgICAgICAgLy8g4pSA4pSAIE3DqXRob2RlIDI6IExheWVyVXJsIGTDqWrDoCBjYXB0dXLDqSAodmlhIGNhcHR1cmUtZW5naW5lKSDilIDilIBcbiAgICAgICAgaWYgKHRhYmxlLmxheWVyVXJsKSB7XG4gICAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgICBgW0V4cG9ydCBQREZdIFRhYmxlIFwiJHt0YWJsZS50aXRsZX1cIiDihpIgRMOpasOgIGNhcHR1csOpOiAke3RhYmxlLmxheWVyVXJsfWAsXG4gICAgICAgICAgKTtcbiAgICAgICAgICByZXR1cm4geyAuLi50YWJsZSwgdGl0bGU6IHJlc29sdmVUaXRsZSh0YWJsZS50aXRsZSkgfTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIOKUgOKUgCBNw6l0aG9kZSAzOiBBdXRvLWTDqXRlY3Rpb24gdmlhIERhdGFTb3VyY2VNYW5hZ2VyIOKUgOKUgFxuICAgICAgICBpZiAodGFibGUuZGF0YVNvdXJjZUlkKSB7XG4gICAgICAgICAgY29uc3QgYXV0b1NvdXJjZSA9IGF1dG9EZXRlY3RlZFNvdXJjZXMuZmluZChcbiAgICAgICAgICAgIChzKSA9PiBzLmRhdGFTb3VyY2VJZCA9PT0gdGFibGUuZGF0YVNvdXJjZUlkLFxuICAgICAgICAgICk7XG4gICAgICAgICAgaWYgKGF1dG9Tb3VyY2U/LmxheWVyVXJsKSB7XG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcbiAgICAgICAgICAgICAgYFtFeHBvcnQgUERGXSBUYWJsZSBcIiR7dGFibGUudGl0bGV9XCIg4oaSIEF1dG8tZMOpdGVjdMOpOiAke2F1dG9Tb3VyY2UubGF5ZXJVcmx9YCxcbiAgICAgICAgICAgICk7XG4gICAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgICAuLi50YWJsZSxcbiAgICAgICAgICAgICAgdGl0bGU6IHJlc29sdmVUaXRsZSh0YWJsZS50aXRsZSksXG4gICAgICAgICAgICAgIGxheWVyVXJsOiBhdXRvU291cmNlLmxheWVyVXJsLFxuICAgICAgICAgICAgICB3aGVyZUNsYXVzZTogYXV0b1NvdXJjZS53aGVyZUNsYXVzZSB8fCB0YWJsZS53aGVyZUNsYXVzZSB8fCBcIjE9MVwiLFxuICAgICAgICAgICAgfTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICAvLyDilIDilIAgTcOpdGhvZGUgNDogQ29ycmVzcG9uZGFuY2UgcGFyIHRpdHJlIOKUgOKUgFxuICAgICAgICBjb25zdCBtYXRjaEJ5VGl0bGUgPSBhdXRvRGV0ZWN0ZWRTb3VyY2VzLmZpbmQoXG4gICAgICAgICAgKHMpID0+XG4gICAgICAgICAgICBzLmxheWVyVGl0bGUgJiZcbiAgICAgICAgICAgIHRhYmxlLnRpdGxlICYmXG4gICAgICAgICAgICAocy5sYXllclRpdGxlLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXModGFibGUudGl0bGUudG9Mb3dlckNhc2UoKSkgfHxcbiAgICAgICAgICAgICAgdGFibGUudGl0bGUudG9Mb3dlckNhc2UoKS5pbmNsdWRlcyhzLmxheWVyVGl0bGUudG9Mb3dlckNhc2UoKSkpLFxuICAgICAgICApO1xuICAgICAgICBpZiAobWF0Y2hCeVRpdGxlPy5sYXllclVybCkge1xuICAgICAgICAgIGNvbnNvbGUubG9nKFxuICAgICAgICAgICAgYFtFeHBvcnQgUERGXSBUYWJsZSBcIiR7dGFibGUudGl0bGV9XCIg4oaSIE1hdGNoIHBhciB0aXRyZTogJHttYXRjaEJ5VGl0bGUubGF5ZXJVcmx9YCxcbiAgICAgICAgICApO1xuICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAuLi50YWJsZSxcbiAgICAgICAgICAgIHRpdGxlOiByZXNvbHZlVGl0bGUodGFibGUudGl0bGUpLFxuICAgICAgICAgICAgbGF5ZXJVcmw6IG1hdGNoQnlUaXRsZS5sYXllclVybCxcbiAgICAgICAgICAgIHdoZXJlQ2xhdXNlOiBtYXRjaEJ5VGl0bGUud2hlcmVDbGF1c2UgfHwgdGFibGUud2hlcmVDbGF1c2UgfHwgXCIxPTFcIixcbiAgICAgICAgICB9O1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgYFtFeHBvcnQgUERGXSBUYWJsZSBcIiR7dGFibGUudGl0bGV9XCIg4oaSIFBhcyBkZSBsYXllclVybCAoZG9ubsOpZXMgRE9NIHVuaXF1ZW1lbnQpYCxcbiAgICAgICAgKTtcbiAgICAgICAgcmV0dXJuIHsgLi4udGFibGUsIHRpdGxlOiByZXNvbHZlVGl0bGUodGFibGUudGl0bGUpIH07XG4gICAgICB9KTtcblxuICAgICAgLy8gTWV0dHJlIMOgIGpvdXIgbGUgY2FwdHVyZVJlc3VsdCBhdmVjIGxlcyB0YWJsZURhdGEgZW5yaWNoaWVzXG4gICAgICBjb25zdCBlbnJpY2hlZENhcHR1cmVSZXN1bHQgPSB7XG4gICAgICAgIC4uLmNhcHR1cmVSZXN1bHQsXG4gICAgICAgIHRhYmxlRGF0YTogZW5yaWNoZWRUYWJsZURhdGEsXG4gICAgICB9O1xuXG4gICAgICB0aGlzLnNldFN0YXRlKHsgY2FwdHVyZVJlc3VsdDogZW5yaWNoZWRDYXB0dXJlUmVzdWx0IH0pO1xuXG4gICAgICAvLyBWw6lyaWZpZXIgcXUnb24gYSBjYXB0dXLDqSBxdWVscXVlIGNob3NlXG4gICAgICBjb25zdCB0b3RhbENhcHR1cmVzID1cbiAgICAgICAgZW5yaWNoZWRDYXB0dXJlUmVzdWx0Lm1hcEltYWdlcy5sZW5ndGggK1xuICAgICAgICBlbnJpY2hlZENhcHR1cmVSZXN1bHQuY2hhcnRJbWFnZXMubGVuZ3RoICtcbiAgICAgICAgZW5yaWNoZWRDYXB0dXJlUmVzdWx0LnRhYmxlRGF0YS5sZW5ndGggK1xuICAgICAgICBlbnJpY2hlZENhcHR1cmVSZXN1bHQuaW5kaWNhdG9yVmFsdWVzLmxlbmd0aCArXG4gICAgICAgIGVucmljaGVkQ2FwdHVyZVJlc3VsdC5vdGhlcldpZGdldHMubGVuZ3RoICtcbiAgICAgICAgKGVucmljaGVkQ2FwdHVyZVJlc3VsdC5tYXBzPy5sZW5ndGggfHwgMCkgK1xuICAgICAgICAoZW5yaWNoZWRDYXB0dXJlUmVzdWx0LmNoYXJ0cz8ubGVuZ3RoIHx8IDApO1xuXG4gICAgICBpZiAodG90YWxDYXB0dXJlcyA9PT0gMCkge1xuICAgICAgICB0aGlzLnNldFN0YXRlKHtcbiAgICAgICAgICBwaGFzZTogXCJlcnJvclwiLFxuICAgICAgICAgIGVycm9yTXNnOlxuICAgICAgICAgICAgXCJBdWN1biB3aWRnZXQgY2FwdHVyw6kuIFbDqXJpZmlleiBxdWUgbGVzIHdpZGdldHMgc29udCB2aXNpYmxlcy5cIixcbiAgICAgICAgfSk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgLy8g4pSA4pSAIFBoYXNlIDIgOiBFbnZvaSBhdSBHUCBTZXJ2aWNlIOKUgOKUgFxuICAgICAgdGhpcy5zZXRTdGF0ZSh7IHBoYXNlOiBcInN1Ym1pdHRpbmdcIiB9KTtcblxuICAgICAgLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gICAgICAvLyBSw4lDVVDDiVJBVElPTiBEVSBUT0tFTiAoZHluYW1pcXVlIHVuaXF1ZW1lbnQpXG4gICAgICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgICAgIGxldCBhdXRoVG9rZW4gPSBcIlwiO1xuXG4gICAgICB0cnkge1xuICAgICAgICBhdXRoVG9rZW4gPSBhd2FpdCBnZXRBdXRoVG9rZW4oKTtcbiAgICAgICAgY29uc29sZS5sb2coXG4gICAgICAgICAgXCJbRXhwb3J0IFBERl0gVG9rZW4gZHluYW1pcXVlOlwiLFxuICAgICAgICAgIGF1dGhUb2tlblxuICAgICAgICAgICAgPyBcIk91aSAoXCIgKyBhdXRoVG9rZW4uc3Vic3RyaW5nKDAsIDIwKSArIFwiLi4uKVwiXG4gICAgICAgICAgICA6IFwiTm9uIC8gU2VydmljZSBwdWJsaWNcIixcbiAgICAgICAgKTtcbiAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgY29uc29sZS53YXJuKFwiW0V4cG9ydCBQREZdIEVycmV1ciByw6ljdXDDqXJhdGlvbiB0b2tlbiBkeW5hbWlxdWU6XCIsIGUpO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBncFJlc3VsdCA9IGF3YWl0IGV4ZWN1dGVHUFdvcmtmbG93KFxuICAgICAgICBlbnJpY2hlZENhcHR1cmVSZXN1bHQsXG4gICAgICAgIHtcbiAgICAgICAgICBncFNlcnZpY2VVcmwsXG4gICAgICAgICAgdGl0bGU6IHJlcG9ydFRpdGxlLFxuICAgICAgICAgIG9yZ2FuaXNtZTogY29uZmlnLm9yZ2FuaXNtZSA/PyBcIlwiLFxuICAgICAgICAgIHF1YWxpdHksXG4gICAgICAgICAgaW5jbHVkZVN0YXRzLFxuICAgICAgICAgIGF1dGhUb2tlbiwgLy8gVG9rZW4gcG91ciBsZXMgRmVhdHVyZSBMYXllcnMgc8OpY3VyaXPDqXNcbiAgICAgICAgICBwb2xsaW5nSW50ZXJ2YWxNczogY29uZmlnLnBvbGxpbmdJbnRlcnZhbE1zID8/IDIwMDAsXG4gICAgICAgICAgam9iVGltZW91dE1zOiBjb25maWcuam9iVGltZW91dE1zID8/IDMwMDAwMCxcbiAgICAgICAgICAvLyDilIDilIAgTm91dmVhdXggY2hhbXBzIGRlcHVpcyBsYSByZWZvbnRlIFVJIOKUgOKUgFxuICAgICAgICAgIHJlcG9ydEVsZW1lbnRzOiByZXBvcnRFbGVtZW50c0pTLFxuICAgICAgICAgIGdlbmVyYXRlUGRmOiAoY29uZmlnIGFzIGFueSk/LmdlbmVyYXRlUGRmID8/IGZhbHNlLFxuICAgICAgICB9LFxuICAgICAgICAoc3RlcCwgcGN0KSA9PiB7XG4gICAgICAgICAgLy8gUGhhc2UgR1AgPSA0MC0xMDAlIGRlIGxhIGJhcnJlXG4gICAgICAgICAgY29uc3QgcGhhc2U6IFdpZGdldFBoYXNlID1cbiAgICAgICAgICAgIHBjdCA8IDUwID8gXCJzdWJtaXR0aW5nXCIgOiBwY3QgPCA5NSA/IFwicHJvY2Vzc2luZ1wiIDogXCJkb3dubG9hZGluZ1wiO1xuICAgICAgICAgIHRoaXMuc2V0U3RhdGUoe1xuICAgICAgICAgICAgcGhhc2UsXG4gICAgICAgICAgICBwcm9ncmVzc1BjdDogNDAgKyBNYXRoLnJvdW5kKHBjdCAqIDAuNiksXG4gICAgICAgICAgICBwcm9ncmVzc01zZzogc3RlcCxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfSxcbiAgICAgICAgc2lnbmFsLFxuICAgICAgKTtcblxuICAgICAgdGhpcy5hYm9ydENvbnRyb2xsZXIgPSBudWxsO1xuXG4gICAgICAvLyDilIDilIAgU3VjY8OocyDilIDilIBcbiAgICAgIHRoaXMuc2V0U3RhdGUoe1xuICAgICAgICBwaGFzZTogXCJzdWNjZXNzXCIsXG4gICAgICAgIHByb2dyZXNzUGN0OiAxMDAsXG4gICAgICAgIHByb2dyZXNzTXNnOiBcIlJhcHBvcnQgUERGIGfDqW7DqXLDqSBhdmVjIHN1Y2PDqHMgIVwiLFxuICAgICAgICBncFJlc3VsdCxcbiAgICAgICAgc3VtbWFyeVZpc2libGU6IHRydWUsXG4gICAgICB9KTtcbiAgICB9IGNhdGNoIChlcnI6IGFueSkge1xuICAgICAgLy8gU2kgYW5udWxhdGlvbiB2b2xvbnRhaXJlLCBuZSBwYXMgYWZmaWNoZXIgZCdlcnJldXJcbiAgICAgIGlmIChzaWduYWwuYWJvcnRlZCkgcmV0dXJuO1xuICAgICAgdGhpcy5hYm9ydENvbnRyb2xsZXIgPSBudWxsO1xuICAgICAgdGhpcy5zZXRTdGF0ZSh7XG4gICAgICAgIHBoYXNlOiBcImVycm9yXCIsXG4gICAgICAgIGVycm9yTXNnOiBlcnIubWVzc2FnZSA/PyBcIkVycmV1ciBpbmNvbm51ZVwiLFxuICAgICAgICBwcm9ncmVzc1BjdDogMCxcbiAgICAgIH0pO1xuICAgIH1cbiAgfTtcblxuICAvLyDilIDilIDilIAgQW5udWxlciBsYSBnw6luw6lyYXRpb24gZW4gY291cnMg4pSA4pSA4pSAXG4gIGhhbmRsZUNhbmNlbCA9ICgpOiB2b2lkID0+IHtcbiAgICB0aGlzLmFib3J0Q29udHJvbGxlcj8uYWJvcnQoKTtcbiAgICB0aGlzLmFib3J0Q29udHJvbGxlciA9IG51bGw7XG4gICAgdGhpcy5zZXRTdGF0ZSh7XG4gICAgICBwaGFzZTogXCJpZGxlXCIsXG4gICAgICBwcm9ncmVzc1BjdDogMCxcbiAgICAgIHByb2dyZXNzTXNnOiBcIlwiLFxuICAgICAgZXJyb3JNc2c6IFwiXCIsXG4gICAgfSk7XG4gIH07XG5cbiAgLy8g4pSA4pSA4pSAIFLDqWluaXRpYWxpc2VyIOKUgOKUgOKUgFxuICBoYW5kbGVSZXNldCA9ICgpOiB2b2lkID0+IHtcbiAgICB0aGlzLnNldFN0YXRlKHtcbiAgICAgIHBoYXNlOiBcImlkbGVcIixcbiAgICAgIHByb2dyZXNzUGN0OiAwLFxuICAgICAgcHJvZ3Jlc3NNc2c6IFwiXCIsXG4gICAgICBlcnJvck1zZzogXCJcIixcbiAgICAgIGNhcHR1cmVSZXN1bHQ6IG51bGwsXG4gICAgICBncFJlc3VsdDogbnVsbCxcbiAgICAgIHN1bW1hcnlWaXNpYmxlOiBmYWxzZSxcbiAgICB9KTtcbiAgfTtcblxuICAvLyDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZBcbiAgLy8gIFJhY2NvdXJjaXMgY2xhdmllciBnbG9iYXV4IDog4oyYSyAob3V2cmlyKSwgRXNjIChmZXJtZXIpLCDijJgrRW50ZXIgKHZhbGlkZXIpXG4gIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICBwcml2YXRlIGhhbmRsZUtleURvd24gPSAoZTogS2V5Ym9hcmRFdmVudCk6IHZvaWQgPT4ge1xuICAgIGNvbnN0IHsgaXNBZGRQYW5lbE9wZW4gfSA9IHRoaXMuc3RhdGU7XG4gICAgLy8g4oyYSyAvIEN0cmwrSyDihpIgb3V2cmlyIGxlIGRyYXdlclxuICAgIGlmICgoZS5tZXRhS2V5IHx8IGUuY3RybEtleSkgJiYgZS5rZXkudG9Mb3dlckNhc2UoKSA9PT0gXCJrXCIpIHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIGlmICghaXNBZGRQYW5lbE9wZW4pIHRoaXMub3BlbkFkZFBhbmVsKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIC8vIFNpIGRyYXdlciBvdXZlcnQgOiBFc2MgZmVybWUsIOKMmCtFbnRlciB2YWxpZGVcbiAgICBpZiAoaXNBZGRQYW5lbE9wZW4pIHtcbiAgICAgIGlmIChlLmtleSA9PT0gXCJFc2NhcGVcIikgdGhpcy5jbG9zZUFkZFBhbmVsKCk7XG4gICAgICBlbHNlIGlmICgoZS5tZXRhS2V5IHx8IGUuY3RybEtleSkgJiYgZS5rZXkgPT09IFwiRW50ZXJcIilcbiAgICAgICAgdGhpcy5jb25maXJtRHJhZnQoKTtcbiAgICB9XG4gIH07XG5cbiAgLy8g4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQXG4gIC8vICBSZW5kdSBkJ3VuZSBjYXJ0ZSDDqWzDqW1lbnQgKHV0aWxpc8OpIGRhbnMgbGEgbGlzdGUpXG4gIC8vIOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkFxuICBwcml2YXRlIHJlbmRlckNhcmQgPSAoXG4gICAgZWw6IFJlcG9ydEVsZW1lbnQsXG4gICAgaWR4OiBudW1iZXIsXG4gICAgdG90YWw6IG51bWJlcixcbiAgICBpc1dvcmtpbmc6IGJvb2xlYW4sXG4gICk6IEpTWC5FbGVtZW50ID0+IHtcbiAgICBjb25zdCBtZXRhID0gVFlQRV9NRVRBW2VsLnR5cGVdO1xuICAgIGNvbnN0IEkgPSBtZXRhLkljb247XG4gICAgcmV0dXJuIChcbiAgICAgIDxkaXYga2V5PXtlbC5pZH0gY2xhc3NOYW1lPVwiZXB3LWNhcmRcIj5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJlcHctY2FyZC1pY29uXCI+XG4gICAgICAgICAgPEkgc2l6ZT17MTZ9IC8+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImVwdy1jYXJkLWJvZHlcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImVwdy1jYXJkLXRpdGxlXCI+XG4gICAgICAgICAgICB7ZWwudGl0bGUgfHwgPGVtIHN0eWxlPXt7IGNvbG9yOiBcIiNiOWJkYzRcIiB9fT5TYW5zIHRpdHJlPC9lbT59XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJlcHctY2FyZC1tZXRhXCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJlcHctY2FyZC10eXBlXCI+e21ldGEubGFiZWx9PC9zcGFuPlxuICAgICAgICAgICAge2VsLndpZGdldExhYmVsICYmIChcbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiZXB3LWNhcmQtZGVzY1wiPntlbC53aWRnZXRMYWJlbH08L3NwYW4+XG4gICAgICAgICAgICApfVxuICAgICAgICAgICAge2VsLmRlc2NyaXB0aW9uICYmIChcbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiZXB3LWNhcmQtZGVzY1wiPuKAlCB7ZWwuZGVzY3JpcHRpb259PC9zcGFuPlxuICAgICAgICAgICAgKX1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZXB3LWNhcmQtYWN0aW9uc1wiPlxuICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgICAgY2xhc3NOYW1lPVwiZXB3LWljb24tYnRuXCJcbiAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHtcbiAgICAgICAgICAgICAgdGhpcy5tb3ZlRWxlbWVudChlbC5pZCwgLTEpO1xuICAgICAgICAgICAgfX1cbiAgICAgICAgICAgIGRpc2FibGVkPXtpZHggPT09IDAgfHwgaXNXb3JraW5nfVxuICAgICAgICAgICAgdGl0bGU9XCJNb250ZXJcIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIDxJY29ucy5BcnJvd1VwIC8+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICBjbGFzc05hbWU9XCJlcHctaWNvbi1idG5cIlxuICAgICAgICAgICAgb25DbGljaz17KCkgPT4ge1xuICAgICAgICAgICAgICB0aGlzLm1vdmVFbGVtZW50KGVsLmlkLCAxKTtcbiAgICAgICAgICAgIH19XG4gICAgICAgICAgICBkaXNhYmxlZD17aWR4ID09PSB0b3RhbCAtIDEgfHwgaXNXb3JraW5nfVxuICAgICAgICAgICAgdGl0bGU9XCJEZXNjZW5kcmVcIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIDxJY29ucy5BcnJvd0Rvd24gLz5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgIGNsYXNzTmFtZT1cImVwdy1pY29uLWJ0blwiXG4gICAgICAgICAgICBvbkNsaWNrPXsoKSA9PiB7XG4gICAgICAgICAgICAgIHRoaXMucmVtb3ZlRWxlbWVudChlbC5pZCk7XG4gICAgICAgICAgICB9fVxuICAgICAgICAgICAgZGlzYWJsZWQ9e2lzV29ya2luZ31cbiAgICAgICAgICAgIHRpdGxlPVwiU3VwcHJpbWVyXCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICA8SWNvbnMuVHJhc2ggLz5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICApO1xuICB9O1xuXG4gIC8vIOKUgOKUgOKUgCBSZW5kdSBwcmluY2lwYWwg4pSA4pSA4pSAXG4gIHJlbmRlcigpOiBSZWFjdC5SZWFjdE5vZGUge1xuICAgIGNvbnN0IHtcbiAgICAgIHBoYXNlLFxuICAgICAgcmVwb3J0VGl0bGUsXG4gICAgICBxdWFsaXR5LFxuICAgICAgcHJvZ3Jlc3NQY3QsXG4gICAgICBwcm9ncmVzc01zZyxcbiAgICAgIGVycm9yTXNnLFxuICAgICAgY2FwdHVyZVJlc3VsdCxcbiAgICAgIGdwUmVzdWx0LFxuICAgICAgc3VtbWFyeVZpc2libGUsXG4gICAgICByZXBvcnRFbGVtZW50cyxcbiAgICAgIGF2YWlsYWJsZVdpZGdldHMsXG4gICAgICBpc0FkZFBhbmVsT3BlbixcbiAgICAgIGRyYWZ0RWxlbWVudCxcbiAgICAgIGlzQ29sbGFwc2VkLFxuICAgIH0gPSB0aGlzLnN0YXRlO1xuXG4gICAgY29uc3Qgd2lkZ2V0c0J5VHlwZTogUmVjb3JkPFJlcG9ydEVsZW1lbnRUeXBlLCBBdmFpbGFibGVXaWRnZXRbXT4gPSB7XG4gICAgICBtYXA6IGF2YWlsYWJsZVdpZGdldHMuZmlsdGVyKCh3KSA9PiB3LnR5cGUgPT09IFwibWFwXCIpLFxuICAgICAgY2hhcnQ6IGF2YWlsYWJsZVdpZGdldHMuZmlsdGVyKCh3KSA9PiB3LnR5cGUgPT09IFwiY2hhcnRcIiksXG4gICAgICB0YWJsZTogYXZhaWxhYmxlV2lkZ2V0cy5maWx0ZXIoXG4gICAgICAgICh3KSA9PiB3LnR5cGUgPT09IFwidGFibGVcIiB8fCB3LnR5cGUgPT09IFwiaW5kaWNhdG9yXCIsXG4gICAgICApLFxuICAgIH07XG4gICAgY29uc3QgZHJhZnRNYXRjaGluZ1dpZGdldHMgPSBkcmFmdEVsZW1lbnRcbiAgICAgID8gd2lkZ2V0c0J5VHlwZVtkcmFmdEVsZW1lbnQudHlwZV0gfHwgW11cbiAgICAgIDogW107XG5cbiAgICBjb25zdCBpc1dvcmtpbmcgPVxuICAgICAgcGhhc2UgIT09IFwiaWRsZVwiICYmIHBoYXNlICE9PSBcInN1Y2Nlc3NcIiAmJiBwaGFzZSAhPT0gXCJlcnJvclwiO1xuXG4gICAgLy8gU3RhdHV0IGFmZmljaMOpIGRhbnMgbGUgaGVhZGVyICjDoCBjw7R0w6kgZHUgZG90IHZlcnQpXG4gICAgY29uc3Qgc3RhdHVzSW5mbyA9ICgoKSA9PiB7XG4gICAgICBpZiAocGhhc2UgPT09IFwiZXJyb3JcIilcbiAgICAgICAgcmV0dXJuIHsgdGV4dDogXCJFcnJldXIg4oCUIHZvaXIgZMOpdGFpbHNcIiwgY2xzOiBcImVyclwiIH07XG4gICAgICBpZiAocGhhc2UgPT09IFwic3VjY2Vzc1wiKSByZXR1cm4geyB0ZXh0OiBcIlJhcHBvcnQgZ8OpbsOpcsOpXCIsIGNsczogXCJcIiB9O1xuICAgICAgaWYgKGlzV29ya2luZylcbiAgICAgICAgcmV0dXJuIHsgdGV4dDogcHJvZ3Jlc3NNc2cgfHwgXCJUcmF2YWlsIGVuIGNvdXJz4oCmXCIsIGNsczogXCJ3YXJuXCIgfTtcbiAgICAgIHJldHVybiB7IHRleHQ6IFwiUHLDqnRcIiwgY2xzOiBcIlwiIH07XG4gICAgfSkoKTtcblxuICAgIGNvbnN0IGdlbmVyYXRlQnRuTGFiZWwgPVxuICAgICAgcGhhc2UgPT09IFwiZXJyb3JcIlxuICAgICAgICA/IFwiUsOpZXNzYXllclwiXG4gICAgICAgIDogcGhhc2UgPT09IFwic3VjY2Vzc1wiXG4gICAgICAgICAgPyBcIk5vdXZlYXUgcmFwcG9ydFwiXG4gICAgICAgICAgOiBpc1dvcmtpbmdcbiAgICAgICAgICAgID8gXCJBbm51bGVyXCJcbiAgICAgICAgICAgIDogXCJHw6luw6lyZXIgbGUgUERGXCI7XG5cbiAgICBjb25zdCBnZW5lcmF0ZUJ0bkNsYXNzID1cbiAgICAgIHBoYXNlID09PSBcImVycm9yXCJcbiAgICAgICAgPyBcImVwdy1idG4tZ2VuZXJhdGUgaXMtZXJyb3JcIlxuICAgICAgICA6IHBoYXNlID09PSBcInN1Y2Nlc3NcIlxuICAgICAgICAgID8gXCJlcHctYnRuLWdlbmVyYXRlIGlzLXN1Y2Nlc3NcIlxuICAgICAgICAgIDogaXNXb3JraW5nXG4gICAgICAgICAgICA/IFwiZXB3LWJ0bi1nZW5lcmF0ZSBpcy13b3JraW5nXCJcbiAgICAgICAgICAgIDogXCJlcHctYnRuLWdlbmVyYXRlXCI7XG5cbiAgICBjb25zdCBnZW5lcmF0ZUJ0bkFjdGlvbiA9ICgpOiB2b2lkID0+IHtcbiAgICAgIGlmIChwaGFzZSA9PT0gXCJlcnJvclwiIHx8IHBoYXNlID09PSBcInN1Y2Nlc3NcIikgdGhpcy5oYW5kbGVSZXNldCgpO1xuICAgICAgZWxzZSBpZiAoaXNXb3JraW5nKSB0aGlzLmhhbmRsZUNhbmNlbCgpO1xuICAgICAgZWxzZSB2b2lkIHRoaXMuaGFuZGxlR2VuZXJhdGUoKTtcbiAgICB9O1xuXG4gICAgcmV0dXJuIChcbiAgICAgIDxkaXYgY2xhc3NOYW1lPVwiamltdS13aWRnZXRcIiBjc3M9e3dpZGdldFN0eWxlc30+XG4gICAgICAgIHsvKiDilIDilIAgV2lkZ2V0IHNoZWxsIOKUgOKUgCAqL31cbiAgICAgICAgPHNlY3Rpb25cbiAgICAgICAgICBjbGFzc05hbWU9e2BlcHctd2lkZ2V0JHtpc0NvbGxhcHNlZCA/IFwiIGlzLWNvbGxhcHNlZFwiIDogXCJcIn1gfVxuICAgICAgICAgIGFyaWEtbGFiZWw9XCJHw6luw6lyYXRldXIgZGUgcmFwcG9ydFwiXG4gICAgICAgID5cbiAgICAgICAgICB7LyogSGVhZGVyIOKAlCBUT1VKT1VSUyB2aXNpYmxlIChlbiBkZWhvcnMgZGUgZXB3LXdpZGdldC1tYWluKSAqL31cbiAgICAgICAgICA8aGVhZGVyIGNsYXNzTmFtZT1cImVwdy1oZWFkZXJcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZXB3LWhlYWRlci1sZWZ0XCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImVwdy1oZWFkZXItaWNvblwiPlxuICAgICAgICAgICAgICAgIDxJY29ucy5Eb2MgLz5cbiAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZXB3LWV5ZWJyb3dcIj5Hw6luw6lyYXRldXIgZGUgcmFwcG9ydDwvZGl2PlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZXB3LXN0YXR1c1wiPlxuICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPXtgZXB3LXN0YXR1cy1kb3QgJHtzdGF0dXNJbmZvLmNsc31gfSAvPlxuICAgICAgICAgICAgICAgICAge3N0YXR1c0luZm8udGV4dH1cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogXCJmbGV4XCIsIGFsaWduSXRlbXM6IFwiY2VudGVyXCIsIGdhcDogMTAgfX0+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImVwdy1jb3VudFwiPlxuICAgICAgICAgICAgICAgIDxiPntyZXBvcnRFbGVtZW50cy5sZW5ndGh9PC9iPiDDqWzDqW1lbnRcbiAgICAgICAgICAgICAgICB7cmVwb3J0RWxlbWVudHMubGVuZ3RoID4gMSA/IFwic1wiIDogXCJcIn1cbiAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiZXB3LXdpZGdldC10b2dnbGVcIlxuICAgICAgICAgICAgICAgIG9uQ2xpY2s9e3RoaXMudG9nZ2xlQ29sbGFwc2VkfVxuICAgICAgICAgICAgICAgIHRpdGxlPXtpc0NvbGxhcHNlZCA/IFwiT3V2cmlyXCIgOiBcIkZlcm1lclwifVxuICAgICAgICAgICAgICAgIGFyaWEtbGFiZWw9e1xuICAgICAgICAgICAgICAgICAgaXNDb2xsYXBzZWQgPyBcIk91dnJpciBsZSB3aWRnZXRcIiA6IFwiRmVybWVyIGxlIHdpZGdldFwiXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGFyaWEtZXhwYW5kZWQ9eyFpc0NvbGxhcHNlZH1cbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIDxzdmdcbiAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImVwdy1pY28gY2hldlwiXG4gICAgICAgICAgICAgICAgICB3aWR0aD1cIjE0XCJcbiAgICAgICAgICAgICAgICAgIGhlaWdodD1cIjE0XCJcbiAgICAgICAgICAgICAgICAgIHZpZXdCb3g9XCIwIDAgMjQgMjRcIlxuICAgICAgICAgICAgICAgICAgc3R5bGU9e3tcbiAgICAgICAgICAgICAgICAgICAgdHJhbnNmb3JtOiBpc0NvbGxhcHNlZCA/IFwicm90YXRlKC0xODBkZWcpXCIgOiBcInJvdGF0ZSgwKVwiLFxuICAgICAgICAgICAgICAgICAgfX1cbiAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICA8cGF0aCBkPVwiTTYgOWw2IDYgNi02XCIgLz5cbiAgICAgICAgICAgICAgICA8L3N2Zz5cbiAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2hlYWRlcj5cblxuICAgICAgICAgIHsvKiBDb250ZW51IHByaW5jaXBhbCAodGl0cmUgKyBvcHRpb25zICsgbGlzdGUgKyBmb290ZXIpIOKAlFxuICAgICAgICAgICAgICBtYXNxdcOpIHZpYSBkaXNwbGF5Om5vbmUgcXVhbmQgbGUgd2lkZ2V0IGVzdCByZXBsacOpICovfVxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZXB3LXdpZGdldC1tYWluXCI+XG4gICAgICAgICAgICB7LyogVGl0cmUgZHUgcmFwcG9ydCAqL31cbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZXB3LXRpdGxlLWZpZWxkXCI+XG4gICAgICAgICAgICAgIDxsYWJlbCBjbGFzc05hbWU9XCJlcHctbGFiZWxcIiBodG1sRm9yPVwiZXB3LXJlcC10aXRsZVwiPlxuICAgICAgICAgICAgICAgIFRpdHJlIGR1IHJhcHBvcnRcbiAgICAgICAgICAgICAgPC9sYWJlbD5cbiAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgaWQ9XCJlcHctcmVwLXRpdGxlXCJcbiAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJlcHctdGl0bGUtaW5wdXRcIlxuICAgICAgICAgICAgICAgIHZhbHVlPXtyZXBvcnRUaXRsZX1cbiAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHtcbiAgICAgICAgICAgICAgICAgIHRoaXMuc2V0U3RhdGUoeyByZXBvcnRUaXRsZTogZS50YXJnZXQudmFsdWUgfSk7XG4gICAgICAgICAgICAgICAgfX1cbiAgICAgICAgICAgICAgICBkaXNhYmxlZD17aXNXb3JraW5nfVxuICAgICAgICAgICAgICAgIHBsYWNlaG9sZGVyPVwiU2FucyB0aXRyZVwiXG4gICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgey8qIExpc3RlIGRlcyDDqWzDqW1lbnRzICovfVxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJlcHctbGlzdC13cmFwXCI+XG4gICAgICAgICAgICAgIHtyZXBvcnRFbGVtZW50cy5sZW5ndGggPT09IDAgPyAoXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJlcHctZW1wdHlcIj5cbiAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZXB3LWVtcHR5LWljb25cIj5cbiAgICAgICAgICAgICAgICAgICAgPEljb25zLlBsdXMgLz5cbiAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJlcHctZW1wdHktdGl0bGVcIj5cbiAgICAgICAgICAgICAgICAgICAgQXVjdW4gw6lsw6ltZW50IHBvdXIgbCZyc3F1bztpbnN0YW50XG4gICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZXB3LWVtcHR5LXN1YlwiPlxuICAgICAgICAgICAgICAgICAgICBBam91dGV6IHVuIGdyYXBoaXF1ZSwgdW4gdGFibGVhdSBvdSB1bmUgY2FydGUuXG4gICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgKSA6IChcbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImVwdy1saXN0XCI+XG4gICAgICAgICAgICAgICAgICB7cmVwb3J0RWxlbWVudHMubWFwKChlbCwgaWR4KSA9PlxuICAgICAgICAgICAgICAgICAgICB0aGlzLnJlbmRlckNhcmQoZWwsIGlkeCwgcmVwb3J0RWxlbWVudHMubGVuZ3RoLCBpc1dvcmtpbmcpLFxuICAgICAgICAgICAgICAgICAgKX1cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgKX1cbiAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICB7LyogUHJvZ3Jlc3Npb24gKi99XG4gICAgICAgICAgICB7KGlzV29ya2luZyB8fCBwaGFzZSA9PT0gXCJzdWNjZXNzXCIgfHwgcGhhc2UgPT09IFwiZXJyb3JcIikgJiYgKFxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImVwdy1wcm9ncmVzc1wiPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZXB3LXByb2dyZXNzLWJhci1iZ1wiPlxuICAgICAgICAgICAgICAgICAgPGRpdlxuICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9e2BlcHctcHJvZ3Jlc3MtYmFyJHtcbiAgICAgICAgICAgICAgICAgICAgICBwaGFzZSA9PT0gXCJlcnJvclwiXG4gICAgICAgICAgICAgICAgICAgICAgICA/IFwiIGVycm9yXCJcbiAgICAgICAgICAgICAgICAgICAgICAgIDogcGhhc2UgPT09IFwic3VjY2Vzc1wiXG4gICAgICAgICAgICAgICAgICAgICAgICAgID8gXCIgc3VjY2Vzc1wiXG4gICAgICAgICAgICAgICAgICAgICAgICAgIDogXCJcIlxuICAgICAgICAgICAgICAgICAgICB9YH1cbiAgICAgICAgICAgICAgICAgICAgc3R5bGU9e3sgd2lkdGg6IGAke3Byb2dyZXNzUGN0fSVgIH19XG4gICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZXB3LXByb2dyZXNzLW1zZy1yb3dcIj5cbiAgICAgICAgICAgICAgICAgIDxzcGFuPntwcm9ncmVzc01zZ308L3NwYW4+XG4gICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJlcHctcHJvZ3Jlc3MtcGN0XCI+e3Byb2dyZXNzUGN0fSU8L3NwYW4+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgKX1cblxuICAgICAgICAgICAgey8qIEVycmV1ciAqL31cbiAgICAgICAgICAgIHtwaGFzZSA9PT0gXCJlcnJvclwiICYmIGVycm9yTXNnICE9PSBcIlwiICYmIChcbiAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJlcHctZXJyb3JcIj5cbiAgICAgICAgICAgICAgICA8c3Ryb25nPkVycmV1ciA6PC9zdHJvbmc+IHtlcnJvck1zZ31cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICApfVxuXG4gICAgICAgICAgICB7LyogUsOpc3Vtw6kgZHUgc3VjY8OocyAqL31cbiAgICAgICAgICAgIHtwaGFzZSA9PT0gXCJzdWNjZXNzXCIgJiYgc3VtbWFyeVZpc2libGUgJiYgY2FwdHVyZVJlc3VsdCAhPSBudWxsICYmIChcbiAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJlcHctc3VtbWFyeVwiPlxuICAgICAgICAgICAgICAgIDxoND5SYXBwb3J0IGfDqW7DqXLDqSBhdmVjIHN1Y2PDqHM8L2g0PlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZXB3LXN1bW1hcnktcm93XCI+XG4gICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJlcHctc3VtbWFyeS1sYWJlbFwiPkNhcnRlczwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImVwdy1zdW1tYXJ5LXZhbHVlXCI+XG4gICAgICAgICAgICAgICAgICAgIHtjYXB0dXJlUmVzdWx0Lm1hcEltYWdlcy5sZW5ndGh9XG4gICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJlcHctc3VtbWFyeS1yb3dcIj5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImVwdy1zdW1tYXJ5LWxhYmVsXCI+R3JhcGhpcXVlczwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImVwdy1zdW1tYXJ5LXZhbHVlXCI+XG4gICAgICAgICAgICAgICAgICAgIHtjYXB0dXJlUmVzdWx0LmNoYXJ0SW1hZ2VzLmxlbmd0aH1cbiAgICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImVwdy1zdW1tYXJ5LXJvd1wiPlxuICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiZXB3LXN1bW1hcnktbGFiZWxcIj5UYWJsZWF1eDwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImVwdy1zdW1tYXJ5LXZhbHVlXCI+XG4gICAgICAgICAgICAgICAgICAgIHtjYXB0dXJlUmVzdWx0LnRhYmxlRGF0YS5sZW5ndGh9XG4gICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAge2dwUmVzdWx0Py5yZXN1bHRKc29uICE9IG51bGwgJiYgKFxuICAgICAgICAgICAgICAgICAgPFJlYWN0LkZyYWdtZW50PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImVwdy1zdW1tYXJ5LXJvd1wiPlxuICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImVwdy1zdW1tYXJ5LWxhYmVsXCI+UGFnZXM8L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiZXB3LXN1bW1hcnktdmFsdWVcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgIHtncFJlc3VsdC5yZXN1bHRKc29uLnBhZ2VzID8/IFwi4oCUXCJ9XG4gICAgICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJlcHctc3VtbWFyeS1yb3dcIj5cbiAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJlcHctc3VtbWFyeS1sYWJlbFwiPlRhaWxsZTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJlcHctc3VtbWFyeS12YWx1ZVwiPlxuICAgICAgICAgICAgICAgICAgICAgICAge2dwUmVzdWx0LnJlc3VsdEpzb24ucGRmX3NpemVfa2IgIT0gbnVsbFxuICAgICAgICAgICAgICAgICAgICAgICAgICA/IGAke2dwUmVzdWx0LnJlc3VsdEpzb24ucGRmX3NpemVfa2J9IEtvYFxuICAgICAgICAgICAgICAgICAgICAgICAgICA6IFwi4oCUXCJ9XG4gICAgICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJlcHctc3VtbWFyeS1yb3dcIj5cbiAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJlcHctc3VtbWFyeS1sYWJlbFwiPkR1csOpZTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJlcHctc3VtbWFyeS12YWx1ZVwiPlxuICAgICAgICAgICAgICAgICAgICAgICAge2dwUmVzdWx0LnJlc3VsdEpzb24uZWxhcHNlZF9zZWNvbmRzICE9IG51bGxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgPyBgJHtncFJlc3VsdC5yZXN1bHRKc29uLmVsYXBzZWRfc2Vjb25kc31zYFxuICAgICAgICAgICAgICAgICAgICAgICAgICA6IFwi4oCUXCJ9XG4gICAgICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgIDwvUmVhY3QuRnJhZ21lbnQ+XG4gICAgICAgICAgICAgICAgKX1cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICApfVxuXG4gICAgICAgICAgICB7LyogQ1RBIEfDqW7DqXJlciAqL31cbiAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZXB3LWdlbmVyYXRlLXJvd1wiPlxuICAgICAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICAgICAgY2xhc3NOYW1lPXtnZW5lcmF0ZUJ0bkNsYXNzfVxuICAgICAgICAgICAgICAgIG9uQ2xpY2s9e2dlbmVyYXRlQnRuQWN0aW9ufVxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAge2lzV29ya2luZyAmJiA8TG9hZGluZyB0eXBlPVwiU0VDT05EQVJZXCIgLz59XG4gICAgICAgICAgICAgICAge2dlbmVyYXRlQnRuTGFiZWx9XG4gICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgIHsvKiBGb290ZXIgKi99XG4gICAgICAgICAgICA8Zm9vdGVyIGNsYXNzTmFtZT1cImVwdy1mb290ZXJcIj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJlcHctZm9vdGVyLWhpbnRcIj5cbiAgICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJlcHcta2JkXCI+4oyYPC9zcGFuPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImVwdy1rYmRcIj5LPC9zcGFuPlxuICAgICAgICAgICAgICAgIDxzcGFuPnBvdXIgYWpvdXRlciByYXBpZGVtZW50PC9zcGFuPlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiBcImZsZXhcIiwgZ2FwOiA2IH19PlxuICAgICAgICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiZXB3LWJ0biBlcHctYnRuLS1naG9zdFwiXG4gICAgICAgICAgICAgICAgICBvbkNsaWNrPXt0aGlzLnJlZnJlc2hBdmFpbGFibGVXaWRnZXRzfVxuICAgICAgICAgICAgICAgICAgZGlzYWJsZWQ9e2lzV29ya2luZ31cbiAgICAgICAgICAgICAgICAgIHRpdGxlPVwiUmFmcmHDrmNoaXIgbGEgbGlzdGUgZGVzIHdpZGdldHMgZGUgbCdhcHBcIlxuICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgIDxJY29ucy5SZWZyZXNoIC8+XG4gICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJlcHctYnRuXCJcbiAgICAgICAgICAgICAgICAgIG9uQ2xpY2s9e3RoaXMub3BlbkFkZFBhbmVsfVxuICAgICAgICAgICAgICAgICAgZGlzYWJsZWQ9e2lzV29ya2luZyB8fCBpc0FkZFBhbmVsT3Blbn1cbiAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICA8SWNvbnMuUGx1cyAvPlxuICAgICAgICAgICAgICAgICAgQWpvdXRlclxuICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDwvZm9vdGVyPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIHsvKiDilIDilIAgRHJhd2VyIChwYW5uZWF1IGxhdMOpcmFsIGRyb2l0LCBjb250ZW51IERBTlMgbGUgd2lkZ2V0KSDilIDilIAgKi99XG4gICAgICAgICAgPGRpdlxuICAgICAgICAgICAgY2xhc3NOYW1lPXtgZXB3LXNjcmltJHtpc0FkZFBhbmVsT3BlbiA/IFwiIGlzLW9wZW5cIiA6IFwiXCJ9YH1cbiAgICAgICAgICAgIG9uQ2xpY2s9e3RoaXMuY2xvc2VBZGRQYW5lbH1cbiAgICAgICAgICAgIGFyaWEtaGlkZGVuPXshaXNBZGRQYW5lbE9wZW59XG4gICAgICAgICAgLz5cbiAgICAgICAgICA8YXNpZGVcbiAgICAgICAgICAgIGNsYXNzTmFtZT17YGVwdy1kcmF3ZXIke2lzQWRkUGFuZWxPcGVuID8gXCIgaXMtb3BlblwiIDogXCJcIn1gfVxuICAgICAgICAgICAgcm9sZT1cImRpYWxvZ1wiXG4gICAgICAgICAgICBhcmlhLWxhYmVsPVwiQWpvdXRlciB1biDDqWzDqW1lbnRcIlxuICAgICAgICAgICAgYXJpYS1oaWRkZW49eyFpc0FkZFBhbmVsT3Blbn1cbiAgICAgICAgICA+XG4gICAgICAgICAgICB7ZHJhZnRFbGVtZW50ICE9PSBudWxsICYmIChcbiAgICAgICAgICAgICAgPFJlYWN0LkZyYWdtZW50PlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZXB3LWRyYXdlci1oZWFkZXJcIj5cbiAgICAgICAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZXB3LWRyYXdlci10aXRsZVwiPk5vdXZlbCDDqWzDqW1lbnQ8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJlcHctZHJhd2VyLXN1YlwiPlxuICAgICAgICAgICAgICAgICAgICAgIENvbXBvc2V6IHVuIGJsb2MgcG91ciB2b3RyZSByYXBwb3J0XG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJlcHctZHJhd2VyLWNsb3NlXCJcbiAgICAgICAgICAgICAgICAgICAgb25DbGljaz17dGhpcy5jbG9zZUFkZFBhbmVsfVxuICAgICAgICAgICAgICAgICAgICBhcmlhLWxhYmVsPVwiRmVybWVyXCJcbiAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgPEljb25zLkNsb3NlIC8+XG4gICAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZXB3LWRyYXdlci1ib2R5XCI+XG4gICAgICAgICAgICAgICAgICB7LyogVHlwZSBkJ8OpbMOpbWVudCAqL31cbiAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZXB3LWZpZWxkXCI+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZXB3LWZpZWxkLWxhYmVsXCI+VHlwZSBkJnJzcXVvO8OpbMOpbWVudDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImVwdy10eXBlLWdyaWRcIj5cbiAgICAgICAgICAgICAgICAgICAgICB7KFtcImNoYXJ0XCIsIFwidGFibGVcIiwgXCJtYXBcIl0gYXMgUmVwb3J0RWxlbWVudFR5cGVbXSkubWFwKFxuICAgICAgICAgICAgICAgICAgICAgICAgKHQpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgbWV0YSA9IFRZUEVfTUVUQVt0XTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgSSA9IG1ldGEuSWNvbjtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgYWN0aXZlID0gZHJhZnRFbGVtZW50LnR5cGUgPT09IHQ7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiAoXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAga2V5PXt0fVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9e2BlcHctdHlwZS1jYXJkJHthY3RpdmUgPyBcIiBpcy1hY3RpdmVcIiA6IFwiXCJ9YH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy51cGRhdGVEcmFmdChcInR5cGVcIiwgdCk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9fVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImVwdy10eXBlLWNhcmQtaWNvblwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8SSBzaXplPXsxNn0gLz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImVwdy10eXBlLWNhcmQtbGFiZWxcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge21ldGEubGFiZWx9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgICl9XG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgICAgICAgIHsvKiBXaWRnZXQgbGnDqSAqL31cbiAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZXB3LWZpZWxkXCI+XG4gICAgICAgICAgICAgICAgICAgIDxsYWJlbFxuICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImVwdy1maWVsZC1sYWJlbFwiXG4gICAgICAgICAgICAgICAgICAgICAgaHRtbEZvcj1cImVwdy1kcmFmdC13aWRnZXRcIlxuICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgV2lkZ2V0IGxpw6lcbiAgICAgICAgICAgICAgICAgICAgICB7ZHJhZnRNYXRjaGluZ1dpZGdldHMubGVuZ3RoID09PSAwICYmIChcbiAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cIm9wdGlvbmFsXCI+YXVjdW4gZGUgY2UgdHlwZTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICApfVxuICAgICAgICAgICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgICAgICAgICAgICA8c2VsZWN0XG4gICAgICAgICAgICAgICAgICAgICAgaWQ9XCJlcHctZHJhZnQtd2lkZ2V0XCJcbiAgICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJlcHctc2VsZWN0XCJcbiAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17ZHJhZnRFbGVtZW50LndpZGdldElkID8/IFwiXCJ9XG4gICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnVwZGF0ZURyYWZ0KFwid2lkZ2V0SWRcIiwgZS50YXJnZXQudmFsdWUpO1xuICAgICAgICAgICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiXCI+4oCUIFPDqWxlY3Rpb25uZXIg4oCUPC9vcHRpb24+XG4gICAgICAgICAgICAgICAgICAgICAge2RyYWZ0TWF0Y2hpbmdXaWRnZXRzLm1hcCgodykgPT4gKFxuICAgICAgICAgICAgICAgICAgICAgICAgPG9wdGlvbiBrZXk9e3cuaWR9IHZhbHVlPXt3LmlkfT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAge3cubGFiZWx9XG4gICAgICAgICAgICAgICAgICAgICAgICA8L29wdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgICApKX1cbiAgICAgICAgICAgICAgICAgICAgPC9zZWxlY3Q+XG4gICAgICAgICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgICAgICAgey8qIFRpdHJlICovfVxuICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJlcHctZmllbGRcIj5cbiAgICAgICAgICAgICAgICAgICAgPGxhYmVsXG4gICAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiZXB3LWZpZWxkLWxhYmVsXCJcbiAgICAgICAgICAgICAgICAgICAgICBodG1sRm9yPVwiZXB3LWRyYWZ0LXRpdGxlXCJcbiAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgIFRpdHJlIGRlIGwmcnNxdW87w6lsw6ltZW50XG4gICAgICAgICAgICAgICAgICAgIDwvbGFiZWw+XG4gICAgICAgICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgICAgICAgIGlkPVwiZXB3LWRyYWZ0LXRpdGxlXCJcbiAgICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJlcHctaW5wdXRcIlxuICAgICAgICAgICAgICAgICAgICAgIHR5cGU9XCJ0ZXh0XCJcbiAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17ZHJhZnRFbGVtZW50LnRpdGxlID8/IFwiXCJ9XG4gICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnVwZGF0ZURyYWZ0KFwidGl0bGVcIiwgZS50YXJnZXQudmFsdWUpO1xuICAgICAgICAgICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAgICAgICAgICAgcGxhY2Vob2xkZXI9XCJFeC4gw4l2b2x1dGlvbiBkZXMgdmVudGVzIDIwMjVcIlxuICAgICAgICAgICAgICAgICAgICAgIGF1dG9Db21wbGV0ZT1cIm9mZlwiXG4gICAgICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgICAgICAgey8qIERlc2NyaXB0aW9uICovfVxuICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJlcHctZmllbGRcIj5cbiAgICAgICAgICAgICAgICAgICAgPGxhYmVsIGNsYXNzTmFtZT1cImVwdy1maWVsZC1sYWJlbFwiIGh0bWxGb3I9XCJlcHctZHJhZnQtZGVzY1wiPlxuICAgICAgICAgICAgICAgICAgICAgIERlc2NyaXB0aW9uIDxzcGFuIGNsYXNzTmFtZT1cIm9wdGlvbmFsXCI+ZmFjdWx0YXRpZjwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgPC9sYWJlbD5cbiAgICAgICAgICAgICAgICAgICAgPHRleHRhcmVhXG4gICAgICAgICAgICAgICAgICAgICAgaWQ9XCJlcHctZHJhZnQtZGVzY1wiXG4gICAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiZXB3LXRleHRhcmVhXCJcbiAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17ZHJhZnRFbGVtZW50LmRlc2NyaXB0aW9uID8/IFwiXCJ9XG4gICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnVwZGF0ZURyYWZ0KFwiZGVzY3JpcHRpb25cIiwgZS50YXJnZXQudmFsdWUpO1xuICAgICAgICAgICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAgICAgICAgICAgcGxhY2Vob2xkZXI9XCJBam91dGV6IGR1IGNvbnRleHRlLCB1bmUgc291cmNlIG91IHVuZSBub3RlIGludGVybmXigKZcIlxuICAgICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImVwdy1kcmF3ZXItZm9vdGVyXCI+XG4gICAgICAgICAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJlcHctZHJhd2VyLWJ0biBlcHctZHJhd2VyLWJ0bi0tZ2hvc3RcIlxuICAgICAgICAgICAgICAgICAgICBvbkNsaWNrPXt0aGlzLmNsb3NlQWRkUGFuZWx9XG4gICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgIEFubnVsZXJcbiAgICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiZXB3LWRyYXdlci1idG4gZXB3LWRyYXdlci1idG4tLXByaW1hcnlcIlxuICAgICAgICAgICAgICAgICAgICBvbkNsaWNrPXt0aGlzLmNvbmZpcm1EcmFmdH1cbiAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgVmFsaWRlclxuICAgICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDwvUmVhY3QuRnJhZ21lbnQ+XG4gICAgICAgICAgICApfVxuICAgICAgICAgIDwvYXNpZGU+XG4gICAgICAgIDwvc2VjdGlvbj5cbiAgICAgIDwvZGl2PlxuICAgICk7XG4gIH1cbn1cblxuIGV4cG9ydCBmdW5jdGlvbiBfX3NldF93ZWJwYWNrX3B1YmxpY19wYXRoX18odXJsKSB7IF9fd2VicGFja19wdWJsaWNfcGF0aF9fID0gdXJsIH0iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=