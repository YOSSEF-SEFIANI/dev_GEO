System.register(["jimu-core","jimu-ui","jimu-ui/advanced/setting-components"],(function(e,t){var i={},o={},l={};return{setters:[function(e){i.Immutable=e.Immutable,i.React=e.React,i.css=e.css,i.getAppStore=e.getAppStore,i.jsx=e.jsx},function(e){o.Collapse=e.Collapse,o.NumericInput=e.NumericInput,o.Select=e.Select,o.Switch=e.Switch,o.TextInput=e.TextInput},function(e){l.SettingRow=e.SettingRow,l.SettingSection=e.SettingSection}],execute:function(){e((()=>{var e={9244:e=>{"use strict";e.exports=i},4321:e=>{"use strict";e.exports=o},9298:e=>{"use strict";e.exports=l}},t={};function n(i){var o=t[i];if(void 0!==o)return o.exports;var l=t[i]={exports:{}};return e[i](l,l.exports,n),l.exports}n.d=(e,t)=>{for(var i in t)n.o(t,i)&&!n.o(e,i)&&Object.defineProperty(e,i,{enumerable:!0,get:t[i]})},n.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),n.r=e=>{"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},n.p="";var s={};return n.p=window.jimuConfig.baseUrl,(()=>{"use strict";n.r(s),n.d(s,{__set_webpack_public_path__:()=>a,default:()=>l});var e=n(9244),t=n(4321),i=n(9298);const o=e.css`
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
`;class l extends e.React.PureComponent{constructor(t){super(t),this.refreshWidgetList=()=>{this.setState((e=>({refreshKey:e.refreshKey+1})))},this.updateConfig=(e,t)=>{this.props.onSettingChange({id:this.props.id,config:this.props.config.set(e,t)})},this.getAvailableWidgets=()=>{var t,i,o,l,n,s,a,r,d,c,p,u,g;const{id:m}=this.props,f=[];let h,w=this.props.appConfig;if(console.log("[Export PDF] appConfig depuis props:",!!w,(null==w?void 0:w.widgets)?Object.keys(w.widgets):"pas de widgets"),!w||!w.widgets)try{const l=(0,e.getAppStore)().getState();console.log("[Export PDF] State keys:",Object.keys(l||{})),(null===(i=null===(t=null==l?void 0:l.appStateInBuilder)||void 0===t?void 0:t.appConfig)||void 0===i?void 0:i.widgets)?(w=l.appStateInBuilder.appConfig,console.log("[Export PDF] Utilisation de appStateInBuilder.appConfig")):(null===(o=null==l?void 0:l.appConfig)||void 0===o?void 0:o.widgets)&&(w=l.appConfig,console.log("[Export PDF] Utilisation de state.appConfig"))}catch(e){console.log("[Export PDF] Erreur lors de l'acc\xe8s au store:",e)}if(!w||!w.widgets)try{const e=window,t=[null===(l=e._appState)||void 0===l?void 0:l.appConfig,null===(n=e.jimuConfig)||void 0===n?void 0:n.appConfig,e._appConfig,null===(a=null===(s=e.parent)||void 0===s?void 0:s._appState)||void 0===a?void 0:a.appConfig,null===(d=null===(r=e.parent)||void 0===r?void 0:r.jimuConfig)||void 0===d?void 0:d.appConfig];for(const e of t)if((null==e?void 0:e.widgets)&&Object.keys(e.widgets).length>0){const t=Object.keys(e.widgets);if(!t.some((e=>["header","status-bar","app-loader","builder-entry"].includes(e)))){w=e,console.log("[Export PDF] Utilisation de window config:",t);break}}}catch(e){console.log("[Export PDF] Erreur fallback window:",e)}if(!w||!w.widgets)try{const e=document.querySelector('iframe[id*="preview"], iframe[class*="preview"], iframe[src*="preview"]');if(null==e?void 0:e.contentWindow){const t=e.contentWindow,i=null===(u=null===(p=null===(c=t.getAppStore)||void 0===c?void 0:c.call(t))||void 0===p?void 0:p.getState)||void 0===u?void 0:u.call(p);(null===(g=null==i?void 0:i.appConfig)||void 0===g?void 0:g.widgets)&&(w=i.appConfig,console.log("[Export PDF] Utilisation de iframe preview appConfig"))}}catch(e){console.log("[Export PDF] Erreur acc\xe8s iframe:",e)}if(!w||!w.widgets)return console.log("[Export PDF] appConfig.widgets non disponible - tentative de d\xe9tection DOM"),this.getWidgetsFromDOM(m);try{h="function"==typeof w.widgets.toJS?w.widgets.toJS():"function"==typeof w.widgets.asMutable?w.widgets.asMutable({deep:!0}):w.widgets}catch(e){console.log("[Export PDF] Erreur conversion Immutable:",e),h=w.widgets}const b=Object.keys(h||{});return console.log("[Export PDF] Widgets trouv\xe9s dans appConfig:",b.length,b),b.forEach((e=>{var t,i;const o=h[e];if(!o)return;if(e===m)return;const l=(o.uri||(null===(t=o.manifest)||void 0===t?void 0:t.uri)||"").toLowerCase(),n=["layout-","controller","window-","placeholder","app-loader","app-setting","builder","sidebar","menu","header","footer","navigation","toolbar","theme","splash","loading","share","print","fullscreen","zoom","home","compass","scale-bar","basemap","layer-list","legend","search","coordinate","measurement","draw","edit","selection","filter","query","bookmark","extent-navigate","fly"],s=n.some((e=>l.includes(e))),a=o.label||(null===(i=o.manifest)||void 0===i?void 0:i.label)||o.id||e,r=a.toLowerCase(),d=e.toLowerCase(),c=n.some((e=>r.includes(e)||d.includes(e)))||r.includes("barre")||r.includes("cr\xe9er")||r.includes("nouvelle");if(s||c)return void console.log(`[Export PDF] Widget syst\xe8me exclu: ${e} (${a})`);if(!l)return;const p=function(e,t){var i,o;const l=null!==(i=null==e?void 0:e.toLowerCase())&&void 0!==i?i:"",n=null!==(o=null==t?void 0:t.toLowerCase())&&void 0!==o?o:"";return l.includes("chart")||l.includes("serial-chart")||l.includes("pie-chart")||l.includes("bar-chart")||l.includes("line-chart")||l.includes("area-chart")||l.includes("scatter-chart")||l.includes("histogram")||n.includes("chart")||n.includes("graphique")||n.includes("diagramme")||n.includes("total par")||n.includes("evolution")||n.includes("\xe9volution")||n.includes("r\xe9partition")||n.includes("distribution")?"chart":l.includes("arcgis-map")||l.includes("webmap")||l.includes("mapview")||l.includes("/map/")||l.includes("-map")||l.includes("map")&&!l.includes("bitmap")&&!l.includes("heatmap")||n.includes("carte")||n.includes("map")&&!n.includes("bitmap")?"map":l.includes("table")||l.includes("feature-info")||l.includes("featureinfo")||l.includes("attribute-table")||l.includes("data-table")||l.includes("grid")||n.includes("table")||n.includes("tableau")||n.includes("donn\xe9es")||n.includes("attributs")||l.includes("list")||l.includes("feature-list")||n.includes("liste")||n.includes("list")?"table":l.includes("indicator")||l.includes("gauge")||l.includes("number")||l.includes("kpi")||l.includes("stat")||n.includes("indicator")||n.includes("indicateur")||n.includes("kpi")||n.includes("valeur")||n.includes("total")||n.includes("count")||n.includes("moyenne")||n.includes("somme")?"indicator":"other"}(l,a);console.log(`[Export PDF] Widget utilisateur ajout\xe9: ${e} (${a}) - type: ${p} - uri: ${l}`),f.push({id:e,label:a,type:p,uri:l})})),f.sort(((e,t)=>{var i,o;const l={map:0,chart:1,indicator:2,table:3,other:4},n=(null!==(i=l[e.type])&&void 0!==i?i:5)-(null!==(o=l[t.type])&&void 0!==o?o:5);return 0!==n?n:e.label.localeCompare(t.label)}))},this.getWidgetsFromDOM=e=>{const t=[],i=new Set,o=(o,l)=>{try{const n=o.querySelectorAll("[data-widgetid]");console.log(`[Export PDF] ${l}: ${n.length} \xe9l\xe9ments avec data-widgetid`),n.forEach((o=>{const n=o.getAttribute("data-widgetid");if(!n||n===e||i.has(n))return;if(this.isSystemWidget(n,""))return void console.log(`[Export PDF] ${l}: Widget syst\xe8me exclu:`,n);i.add(n);const{type:s,label:a}=this.detectWidgetTypeFromDOM(o,n);console.log(`[Export PDF] ${l}: Widget trouv\xe9: ${n} (${a}) - type: ${s}`),t.push({id:n,label:a,type:s,uri:"dom-detected"})}));const s=o.querySelectorAll('[class*="jimu-widget"], [class*="widget-"]');console.log(`[Export PDF] ${l}: ${s.length} \xe9l\xe9ments avec classes jimu-widget`),s.forEach((o=>{const n=Array.from(o.classList);let s=o.getAttribute("data-widgetid");if(!s)for(const e of n){const t=e.match(/widget[_-](\w+)/i);if(t&&!["header","footer","sidebar","content"].includes(t[1])){s=t[1];break}}if(!s||s===e||i.has(s))return;if(this.isSystemWidget(s,n.join(" ")))return;i.add(s);const{type:a,label:r}=this.detectWidgetTypeFromDOM(o,s);console.log(`[Export PDF] ${l}: Widget jimu trouv\xe9: ${s} (${r}) - type: ${a}`),t.push({id:s,label:r,type:a,uri:"dom-detected"})}))}catch(e){console.log(`[Export PDF] Erreur scan ${l}:`,e)}};o(document,"Document principal");try{const e=document.querySelectorAll("iframe");console.log("[Export PDF] Nombre d'iframes:",e.length),e.forEach(((e,t)=>{var i;try{const l=e.contentDocument||(null===(i=e.contentWindow)||void 0===i?void 0:i.document);l&&o(l,`iframe[${t}]`)}catch(e){console.log(`[Export PDF] Impossible d'acc\xe9der \xe0 iframe[${t}]`)}}))}catch(e){console.log("[Export PDF] Erreur scan iframes:",e)}if(0===t.length){console.log("[Export PDF] Recherche d'\xe9l\xe9ments visuels (canvas, svg)...");try{document.querySelectorAll("canvas").forEach(((e,o)=>{const l=e.closest("[data-widgetid], [class*='widget']");if(l&&!i.has(`canvas_${o}`)){i.add(`canvas_${o}`);const e=l.getAttribute("data-widgetid")||`chart_${o}`;t.push({id:e,label:`Graphique ${o+1}`,type:"chart",uri:"canvas-detected"}),console.log(`[Export PDF] Canvas d\xe9tect\xe9 comme chart: ${e}`)}}));document.querySelectorAll("svg").forEach(((e,o)=>{const l=e.getBoundingClientRect();if(l.width<100||l.height<100)return;const n=e.closest("[data-widgetid], [class*='widget'], [class*='chart']");if(n&&!i.has(`svg_${o}`)){i.add(`svg_${o}`);const e=n.getAttribute("data-widgetid")||`chart_svg_${o}`;t.push({id:e,label:`Graphique ${o+1}`,type:"chart",uri:"svg-detected"}),console.log(`[Export PDF] SVG d\xe9tect\xe9 comme chart: ${e} (${l.width}x${l.height})`)}}));document.querySelectorAll(".esri-view, .esri-map-view, [class*='arcgis-map']").forEach(((e,o)=>{const l=e.closest("[data-widgetid], [class*='widget']");if(l&&!i.has(`map_${o}`)){i.add(`map_${o}`);const e=l.getAttribute("data-widgetid")||`map_${o}`;t.push({id:e,label:`Carte ${o+1}`,type:"map",uri:"esri-detected"}),console.log(`[Export PDF] MapView ESRI d\xe9tect\xe9e: ${e}`)}}))}catch(e){console.log("[Export PDF] Erreur recherche \xe9l\xe9ments visuels:",e)}}return console.log(`[Export PDF] Total widgets d\xe9tect\xe9s par DOM: ${t.length}`),t},this.isSystemWidget=(e,t)=>{const i=e.toLowerCase(),o=t.toLowerCase();return["header","footer","sidebar","status-bar","toc","app-loader","builder","setting","choose-template","data-source","utility","element-selector","theme","dynamic-setting","navigator","controller","layout"].some((e=>i.includes(e)||o.includes(e)))},this.detectWidgetTypeFromDOM=(e,t)=>{var i;const o=Array.from(e.classList).join(" ").toLowerCase();let l="other",n=t;e.querySelector(".esri-view, .esri-map-view")||o.includes("map")?(l="map",n="Carte"):e.querySelector("canvas")||e.querySelector("svg path")||o.includes("chart")?(l="chart",n="Graphique"):e.querySelector("table, .ag-grid, [class*='table']")||o.includes("table")?(l="table",n="Tableau"):(o.includes("indicator")||o.includes("number")||o.includes("gauge"))&&(l="indicator",n="Indicateur");const s=e.querySelector('.widget-header, h3, h4, [class*="title"], .chart-title');return(null===(i=null==s?void 0:s.textContent)||void 0===i?void 0:i.trim())&&(n=s.textContent.trim()),{type:l,label:n}},this.getSelectedWidgetsJS=()=>{var e;const t=null===(e=this.props.config)||void 0===e?void 0:e.selectedWidgets;return t?"function"==typeof t.toJS?t.toJS():Array.isArray(t)?t.map((e=>"function"==typeof(null==e?void 0:e.toJS)?e.toJS():Object.assign({},e))):[]:[]},this.isWidgetSelected=e=>this.getSelectedWidgetsJS().some((t=>t.widgetId===e&&t.enabled)),this.toggleWidgetSelection=(t,i,o)=>{const l=this.getSelectedWidgetsJS(),n=l.findIndex((e=>e.widgetId===t));let s;n>=0?(s=[...l],s[n]=Object.assign(Object.assign({},s[n]),{enabled:!s[n].enabled})):s=[...l,{widgetId:t,widgetLabel:i,widgetType:o,enabled:!0}],this.updateConfig("selectedWidgets",(0,e.Immutable)(s))},this.selectAllWidgets=()=>{const t=this.getAvailableWidgets().map((e=>({widgetId:e.id,widgetLabel:e.label,widgetType:e.type,enabled:!0})));this.updateConfig("selectedWidgets",(0,e.Immutable)(t))},this.deselectAllWidgets=()=>{this.updateConfig("selectedWidgets",(0,e.Immutable)([]))},this.selectByType=t=>{var i,o,l,n;const s=this.getAvailableWidgets(),a=null!==(n=null===(l=null===(o=null===(i=this.props.config)||void 0===i?void 0:i.selectedWidgets)||void 0===o?void 0:o.asMutable)||void 0===l?void 0:l.call(o))&&void 0!==n?n:[],r=s.filter((e=>e.type===t)),d=[...a];r.forEach((e=>{const t=d.findIndex((t=>t.widgetId===e.id));t>=0?d[t]=Object.assign(Object.assign({},d[t]),{enabled:!0}):d.push({widgetId:e.id,widgetLabel:e.label,widgetType:e.type,enabled:!0})})),this.updateConfig("selectedWidgets",(0,e.Immutable)(d))},this.updateTableWidgetConfig=(t,i,o)=>{const l=this.getSelectedWidgetsJS(),n=l.findIndex((e=>e.widgetId===t));if(n>=0){const t=[...l];t[n]=Object.assign(Object.assign({},t[n]),{[i]:o}),this.updateConfig("selectedWidgets",(0,e.Immutable)(t))}},this.getSelectedWidgetConfig=e=>this.getSelectedWidgetsJS().find((t=>t.widgetId===e)),this.generateId=()=>`el_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,this.getReportElementsJS=()=>{var e;const t=null===(e=this.props.config)||void 0===e?void 0:e.reportElements;return t?"function"==typeof t.toJS?t.toJS():Array.isArray(t)?t.map((e=>"function"==typeof(null==e?void 0:e.toJS)?e.toJS():Object.assign({},e))):[]:[]},this.addReportElement=(t="map")=>{const i=this.getReportElementsJS(),o={id:this.generateId(),title:"",type:t,widgetId:"",widgetLabel:"",description:""};this.updateConfig("reportElements",(0,e.Immutable)([...i,o]))},this.removeReportElement=t=>{const i=this.getReportElementsJS().filter((e=>e.id!==t));this.updateConfig("reportElements",(0,e.Immutable)(i))},this.updateReportElement=(t,i,o)=>{var l;const n=this.getReportElementsJS(),s=n.findIndex((e=>e.id===t));if(s<0)return;const a=[...n],r=Object.assign(Object.assign({},a[s]),{[i]:o});if("widgetId"===i&&o){const e=this.getAvailableWidgets().find((e=>e.id===o));e&&(r.widgetLabel=e.label,(null===(l=r.title)||void 0===l?void 0:l.trim())||(r.title=e.label))}a[s]=r,this.updateConfig("reportElements",(0,e.Immutable)(a))},this.moveReportElement=(t,i)=>{const o=this.getReportElementsJS(),l=o.findIndex((e=>e.id===t));if(l<0)return;const n=l+i;if(n<0||n>=o.length)return;const s=[...o];[s[l],s[n]]=[s[n],s[l]],this.updateConfig("reportElements",(0,e.Immutable)(s))},this.state={advancedOpen:!1,widgetSelectorOpen:!0,refreshKey:0}}render(){var l,n,s,a,r,d,c,p,u,g,m,f,h,w;const{config:b}=this.props,{advancedOpen:x,widgetSelectorOpen:v,refreshKey:y}=this.state;console.log("[Export PDF] Render setting - refreshKey:",y),console.log("[Export PDF] appConfig disponible:",!!this.props.appConfig),console.log("[Export PDF] appConfig.widgets:",(null===(l=this.props.appConfig)||void 0===l?void 0:l.widgets)?"pr\xe9sent":"absent");const S=this.getAvailableWidgets();n=null==b?void 0:b.widgetSelectionMode;return console.log("[Export PDF] Widgets disponibles:",S.length,S),(0,e.jsx)("div",{className:"jimu-widget-setting",css:o},(0,e.jsx)("div",{className:"epw-setting"},(0,e.jsx)(i.SettingSection,{title:"\u{1f517} Connexion serveur"},(0,e.jsx)(i.SettingRow,{flow:"wrap",label:"URL du GP Service"},(0,e.jsx)(t.TextInput,{value:null!==(s=null==b?void 0:b.gpServiceUrl)&&void 0!==s?s:"",onChange:e=>{this.updateConfig("gpServiceUrl",e.target.value)},placeholder:"https://<serveur>/arcgis/rest/services/<Service>/GPServer/<Task>",style:{width:"100%"}})),(0,e.jsx)("p",{className:"epw-setting-help"},"URL compl\xe8te du Geoprocessing Service publi\xe9 sur ArcGIS Server (toolbox ",(0,e.jsx)("code",null,"RapportExBWord.pyt")," ou ",(0,e.jsx)("code",null,"RapportHybride.pyt"),"). Exemple :",(0,e.jsx)("br",null),(0,e.jsx)("code",{style:{wordBreak:"break-all",fontSize:"10px"}},"https://si-mr-recette.amee.ma/server/rest/services/GenererRapportExB/GPServer/G\xe9n\xe9rer Rapport ExB Word"))),(0,e.jsx)(i.SettingSection,{title:"\u{1f4c4} Rapport"},(0,e.jsx)(i.SettingRow,{flow:"wrap",label:"Titre par d\xe9faut"},(0,e.jsx)(t.TextInput,{value:null!==(a=null==b?void 0:b.defaultTitle)&&void 0!==a?a:"Rapport des Indicateurs",onChange:e=>{this.updateConfig("defaultTitle",e.target.value)},style:{width:"100%"}})),(0,e.jsx)(i.SettingRow,{flow:"wrap",label:"Organisme"},(0,e.jsx)(t.TextInput,{value:null!==(r=null==b?void 0:b.organisme)&&void 0!==r?r:"",onChange:e=>{this.updateConfig("organisme",e.target.value)},placeholder:"Nom de l'organisme",style:{width:"100%"}})),(0,e.jsx)(i.SettingRow,{flow:"wrap",label:"Qualit\xe9 par d\xe9faut"},(0,e.jsx)(t.Select,{value:null!==(d=null==b?void 0:b.quality)&&void 0!==d?d:"standard",onChange:e=>{this.updateConfig("quality",e.target.value)},style:{width:"100%"}},(0,e.jsx)("option",{value:"screen"},"\xc9cran (72 DPI)"),(0,e.jsx)("option",{value:"standard"},"Standard (150 DPI)"),(0,e.jsx)("option",{value:"high"},"Haute qualit\xe9 (300 DPI)"))),(0,e.jsx)(i.SettingRow,{label:"Inclure les statistiques"},(0,e.jsx)(t.Switch,{checked:null===(c=null==b?void 0:b.includeStats)||void 0===c||c,onChange:(e,t)=>{this.updateConfig("includeStats",t)}})),(0,e.jsx)(i.SettingRow,{label:"Inclure les graphiques serveur"},(0,e.jsx)(t.Switch,{checked:null===(p=null==b?void 0:b.includeCharts)||void 0===p||p,onChange:(e,t)=>{this.updateConfig("includeCharts",t)}})),(0,e.jsx)(i.SettingRow,{label:"Aussi g\xe9n\xe9rer le PDF (Word + PDF)"},(0,e.jsx)(t.Switch,{checked:null!==(u=null==b?void 0:b.generatePdf)&&void 0!==u&&u,onChange:(e,t)=>{this.updateConfig("generatePdf",t)}})),(0,e.jsx)("p",{className:"epw-setting-help"},"N\xe9cessite Microsoft Word et docx2pdf install\xe9s c\xf4t\xe9 serveur ArcGIS. Si d\xe9coch\xe9, seul le DOCX est produit.")),(0,e.jsx)(i.SettingSection,{title:"\u2699\ufe0f Options avanc\xe9es"},(0,e.jsx)("div",{className:"epw-collapsible-header",onClick:()=>{this.setState({advancedOpen:!x})}},(0,e.jsx)("span",null,"Param\xe8tres de capture et polling"),(0,e.jsx)("span",null,x?"\u25bc":"\u25b6")),(0,e.jsx)(t.Collapse,{isOpen:x},(0,e.jsx)(i.SettingRow,{flow:"wrap",label:"\xc9chelle de capture"},(0,e.jsx)(t.NumericInput,{value:null!==(g=null==b?void 0:b.captureScale)&&void 0!==g?g:2,min:1,max:4,step:1,onChange:e=>{this.updateConfig("captureScale",e)},style:{width:80}})),(0,e.jsx)("p",{className:"epw-setting-help"},"1 = r\xe9solution normale, 2 = double (recommand\xe9), 3 = triple"),(0,e.jsx)(i.SettingRow,{flow:"wrap",label:"Largeur max des images (px)"},(0,e.jsx)(t.NumericInput,{value:null!==(m=null==b?void 0:b.maxImageWidth)&&void 0!==m?m:2400,min:800,max:6e3,step:200,onChange:e=>{this.updateConfig("maxImageWidth",e)},style:{width:100}})),(0,e.jsx)(i.SettingRow,{flow:"wrap",label:"D\xe9lai avant capture (ms)"},(0,e.jsx)(t.NumericInput,{value:null!==(f=null==b?void 0:b.captureDelayMs)&&void 0!==f?f:500,min:100,max:3e3,step:100,onChange:e=>{this.updateConfig("captureDelayMs",e)},style:{width:100}})),(0,e.jsx)(i.SettingRow,{flow:"wrap",label:"Intervalle polling (ms)"},(0,e.jsx)(t.NumericInput,{value:null!==(h=null==b?void 0:b.pollingIntervalMs)&&void 0!==h?h:2e3,min:500,max:1e4,step:500,onChange:e=>{this.updateConfig("pollingIntervalMs",e)},style:{width:100}})),(0,e.jsx)(i.SettingRow,{flow:"wrap",label:"Timeout du job (ms)"},(0,e.jsx)(t.NumericInput,{value:null!==(w=null==b?void 0:b.jobTimeoutMs)&&void 0!==w?w:3e5,min:3e4,max:6e5,step:3e4,onChange:e=>{this.updateConfig("jobTimeoutMs",e)},style:{width:120}})),(0,e.jsx)("p",{className:"epw-setting-help"},"Dur\xe9e maximale d'attente pour la g\xe9n\xe9ration du PDF (300000 ms = 5 min)")))))}}function a(e){n.p=e}})(),s})())}}}));