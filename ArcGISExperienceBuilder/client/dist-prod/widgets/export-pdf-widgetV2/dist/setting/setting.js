System.register(["jimu-core","jimu-ui","jimu-ui/advanced/setting-components"],(function(e,t){var i={},l={},s={};return{setters:[function(e){i.Immutable=e.Immutable,i.React=e.React,i.css=e.css,i.getAppStore=e.getAppStore,i.jsx=e.jsx},function(e){l.Button=e.Button,l.Checkbox=e.Checkbox,l.Collapse=e.Collapse,l.NumericInput=e.NumericInput,l.Select=e.Select,l.Switch=e.Switch,l.TextInput=e.TextInput},function(e){s.SettingRow=e.SettingRow,s.SettingSection=e.SettingSection}],execute:function(){e((()=>{var e={9244:e=>{"use strict";e.exports=i},4321:e=>{"use strict";e.exports=l},9298:e=>{"use strict";e.exports=s}},t={};function o(i){var l=t[i];if(void 0!==l)return l.exports;var s=t[i]={exports:{}};return e[i](s,s.exports,o),s.exports}o.d=(e,t)=>{for(var i in t)o.o(t,i)&&!o.o(e,i)&&Object.defineProperty(e,i,{enumerable:!0,get:t[i]})},o.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),o.r=e=>{"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},o.p="";var a={};return o.p=window.jimuConfig.baseUrl,(()=>{"use strict";o.r(a),o.d(a,{__set_webpack_public_path__:()=>n,default:()=>s});var e=o(9244),t=o(4321),i=o(9298);const l=e.css`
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
`;class s extends e.React.PureComponent{constructor(t){super(t),this.refreshWidgetList=()=>{this.setState((e=>({refreshKey:e.refreshKey+1})))},this.updateConfig=(e,t)=>{this.props.onSettingChange({id:this.props.id,config:this.props.config.set(e,t)})},this.getAvailableWidgets=()=>{var t,i,l,s,o,a,n,d,r,c,p,u,g;const{id:h}=this.props,w=[];let m,f=this.props.appConfig;if(console.log("[Export PDF] appConfig depuis props:",!!f,(null==f?void 0:f.widgets)?Object.keys(f.widgets):"pas de widgets"),!f||!f.widgets)try{const s=(0,e.getAppStore)().getState();console.log("[Export PDF] State keys:",Object.keys(s||{})),(null===(i=null===(t=null==s?void 0:s.appStateInBuilder)||void 0===t?void 0:t.appConfig)||void 0===i?void 0:i.widgets)?(f=s.appStateInBuilder.appConfig,console.log("[Export PDF] Utilisation de appStateInBuilder.appConfig")):(null===(l=null==s?void 0:s.appConfig)||void 0===l?void 0:l.widgets)&&(f=s.appConfig,console.log("[Export PDF] Utilisation de state.appConfig"))}catch(e){console.log("[Export PDF] Erreur lors de l'acc\xe8s au store:",e)}if(!f||!f.widgets)try{const e=window,t=[null===(s=e._appState)||void 0===s?void 0:s.appConfig,null===(o=e.jimuConfig)||void 0===o?void 0:o.appConfig,e._appConfig,null===(n=null===(a=e.parent)||void 0===a?void 0:a._appState)||void 0===n?void 0:n.appConfig,null===(r=null===(d=e.parent)||void 0===d?void 0:d.jimuConfig)||void 0===r?void 0:r.appConfig];for(const e of t)if((null==e?void 0:e.widgets)&&Object.keys(e.widgets).length>0){const t=Object.keys(e.widgets);if(!t.some((e=>["header","status-bar","app-loader","builder-entry"].includes(e)))){f=e,console.log("[Export PDF] Utilisation de window config:",t);break}}}catch(e){console.log("[Export PDF] Erreur fallback window:",e)}if(!f||!f.widgets)try{const e=document.querySelector('iframe[id*="preview"], iframe[class*="preview"], iframe[src*="preview"]');if(null==e?void 0:e.contentWindow){const t=e.contentWindow,i=null===(u=null===(p=null===(c=t.getAppStore)||void 0===c?void 0:c.call(t))||void 0===p?void 0:p.getState)||void 0===u?void 0:u.call(p);(null===(g=null==i?void 0:i.appConfig)||void 0===g?void 0:g.widgets)&&(f=i.appConfig,console.log("[Export PDF] Utilisation de iframe preview appConfig"))}}catch(e){console.log("[Export PDF] Erreur acc\xe8s iframe:",e)}if(!f||!f.widgets)return console.log("[Export PDF] appConfig.widgets non disponible - tentative de d\xe9tection DOM"),this.getWidgetsFromDOM(h);try{m="function"==typeof f.widgets.toJS?f.widgets.toJS():"function"==typeof f.widgets.asMutable?f.widgets.asMutable({deep:!0}):f.widgets}catch(e){console.log("[Export PDF] Erreur conversion Immutable:",e),m=f.widgets}const x=Object.keys(m||{});return console.log("[Export PDF] Widgets trouv\xe9s dans appConfig:",x.length,x),x.forEach((e=>{var t,i;const l=m[e];if(!l)return;if(e===h)return;const s=(l.uri||(null===(t=l.manifest)||void 0===t?void 0:t.uri)||"").toLowerCase(),o=["layout-","controller","window-","placeholder","app-loader","app-setting","builder","sidebar","menu","header","footer","navigation","toolbar","theme","splash","loading","share","print","fullscreen","zoom","home","compass","scale-bar","basemap","layer-list","legend","search","coordinate","measurement","draw","edit","selection","filter","query","bookmark","extent-navigate","fly"],a=o.some((e=>s.includes(e))),n=l.label||(null===(i=l.manifest)||void 0===i?void 0:i.label)||l.id||e,d=n.toLowerCase(),r=e.toLowerCase(),c=o.some((e=>d.includes(e)||r.includes(e)))||d.includes("barre")||d.includes("cr\xe9er")||d.includes("nouvelle");if(a||c)return void console.log(`[Export PDF] Widget syst\xe8me exclu: ${e} (${n})`);if(!s)return;const p=function(e,t){var i,l;const s=null!==(i=null==e?void 0:e.toLowerCase())&&void 0!==i?i:"",o=null!==(l=null==t?void 0:t.toLowerCase())&&void 0!==l?l:"";return s.includes("chart")||s.includes("serial-chart")||s.includes("pie-chart")||s.includes("bar-chart")||s.includes("line-chart")||s.includes("area-chart")||s.includes("scatter-chart")||s.includes("histogram")||o.includes("chart")||o.includes("graphique")||o.includes("diagramme")||o.includes("total par")||o.includes("evolution")||o.includes("\xe9volution")||o.includes("r\xe9partition")||o.includes("distribution")?"chart":s.includes("arcgis-map")||s.includes("webmap")||s.includes("mapview")||s.includes("/map/")||s.includes("-map")||s.includes("map")&&!s.includes("bitmap")&&!s.includes("heatmap")||o.includes("carte")||o.includes("map")&&!o.includes("bitmap")?"map":s.includes("table")||s.includes("feature-info")||s.includes("featureinfo")||s.includes("attribute-table")||s.includes("data-table")||s.includes("grid")||o.includes("table")||o.includes("tableau")||o.includes("donn\xe9es")||o.includes("attributs")||s.includes("list")||s.includes("feature-list")||o.includes("liste")||o.includes("list")?"table":s.includes("indicator")||s.includes("gauge")||s.includes("number")||s.includes("kpi")||s.includes("stat")||o.includes("indicator")||o.includes("indicateur")||o.includes("kpi")||o.includes("valeur")||o.includes("total")||o.includes("count")||o.includes("moyenne")||o.includes("somme")?"indicator":"other"}(s,n);console.log(`[Export PDF] Widget utilisateur ajout\xe9: ${e} (${n}) - type: ${p} - uri: ${s}`),w.push({id:e,label:n,type:p,uri:s})})),w.sort(((e,t)=>{var i,l;const s={map:0,chart:1,indicator:2,table:3,other:4},o=(null!==(i=s[e.type])&&void 0!==i?i:5)-(null!==(l=s[t.type])&&void 0!==l?l:5);return 0!==o?o:e.label.localeCompare(t.label)}))},this.getWidgetsFromDOM=e=>{const t=[],i=new Set,l=(l,s)=>{try{const o=l.querySelectorAll("[data-widgetid]");console.log(`[Export PDF] ${s}: ${o.length} \xe9l\xe9ments avec data-widgetid`),o.forEach((l=>{const o=l.getAttribute("data-widgetid");if(!o||o===e||i.has(o))return;if(this.isSystemWidget(o,""))return void console.log(`[Export PDF] ${s}: Widget syst\xe8me exclu:`,o);i.add(o);const{type:a,label:n}=this.detectWidgetTypeFromDOM(l,o);console.log(`[Export PDF] ${s}: Widget trouv\xe9: ${o} (${n}) - type: ${a}`),t.push({id:o,label:n,type:a,uri:"dom-detected"})}));const a=l.querySelectorAll('[class*="jimu-widget"], [class*="widget-"]');console.log(`[Export PDF] ${s}: ${a.length} \xe9l\xe9ments avec classes jimu-widget`),a.forEach((l=>{const o=Array.from(l.classList);let a=l.getAttribute("data-widgetid");if(!a)for(const e of o){const t=e.match(/widget[_-](\w+)/i);if(t&&!["header","footer","sidebar","content"].includes(t[1])){a=t[1];break}}if(!a||a===e||i.has(a))return;if(this.isSystemWidget(a,o.join(" ")))return;i.add(a);const{type:n,label:d}=this.detectWidgetTypeFromDOM(l,a);console.log(`[Export PDF] ${s}: Widget jimu trouv\xe9: ${a} (${d}) - type: ${n}`),t.push({id:a,label:d,type:n,uri:"dom-detected"})}))}catch(e){console.log(`[Export PDF] Erreur scan ${s}:`,e)}};l(document,"Document principal");try{const e=document.querySelectorAll("iframe");console.log("[Export PDF] Nombre d'iframes:",e.length),e.forEach(((e,t)=>{var i;try{const s=e.contentDocument||(null===(i=e.contentWindow)||void 0===i?void 0:i.document);s&&l(s,`iframe[${t}]`)}catch(e){console.log(`[Export PDF] Impossible d'acc\xe9der \xe0 iframe[${t}]`)}}))}catch(e){console.log("[Export PDF] Erreur scan iframes:",e)}if(0===t.length){console.log("[Export PDF] Recherche d'\xe9l\xe9ments visuels (canvas, svg)...");try{document.querySelectorAll("canvas").forEach(((e,l)=>{const s=e.closest("[data-widgetid], [class*='widget']");if(s&&!i.has(`canvas_${l}`)){i.add(`canvas_${l}`);const e=s.getAttribute("data-widgetid")||`chart_${l}`;t.push({id:e,label:`Graphique ${l+1}`,type:"chart",uri:"canvas-detected"}),console.log(`[Export PDF] Canvas d\xe9tect\xe9 comme chart: ${e}`)}}));document.querySelectorAll("svg").forEach(((e,l)=>{const s=e.getBoundingClientRect();if(s.width<100||s.height<100)return;const o=e.closest("[data-widgetid], [class*='widget'], [class*='chart']");if(o&&!i.has(`svg_${l}`)){i.add(`svg_${l}`);const e=o.getAttribute("data-widgetid")||`chart_svg_${l}`;t.push({id:e,label:`Graphique ${l+1}`,type:"chart",uri:"svg-detected"}),console.log(`[Export PDF] SVG d\xe9tect\xe9 comme chart: ${e} (${s.width}x${s.height})`)}}));document.querySelectorAll(".esri-view, .esri-map-view, [class*='arcgis-map']").forEach(((e,l)=>{const s=e.closest("[data-widgetid], [class*='widget']");if(s&&!i.has(`map_${l}`)){i.add(`map_${l}`);const e=s.getAttribute("data-widgetid")||`map_${l}`;t.push({id:e,label:`Carte ${l+1}`,type:"map",uri:"esri-detected"}),console.log(`[Export PDF] MapView ESRI d\xe9tect\xe9e: ${e}`)}}))}catch(e){console.log("[Export PDF] Erreur recherche \xe9l\xe9ments visuels:",e)}}return console.log(`[Export PDF] Total widgets d\xe9tect\xe9s par DOM: ${t.length}`),t},this.isSystemWidget=(e,t)=>{const i=e.toLowerCase(),l=t.toLowerCase();return["header","footer","sidebar","status-bar","toc","app-loader","builder","setting","choose-template","data-source","utility","element-selector","theme","dynamic-setting","navigator","controller","layout"].some((e=>i.includes(e)||l.includes(e)))},this.detectWidgetTypeFromDOM=(e,t)=>{var i;const l=Array.from(e.classList).join(" ").toLowerCase();let s="other",o=t;e.querySelector(".esri-view, .esri-map-view")||l.includes("map")?(s="map",o="Carte"):e.querySelector("canvas")||e.querySelector("svg path")||l.includes("chart")?(s="chart",o="Graphique"):e.querySelector("table, .ag-grid, [class*='table']")||l.includes("table")?(s="table",o="Tableau"):(l.includes("indicator")||l.includes("number")||l.includes("gauge"))&&(s="indicator",o="Indicateur");const a=e.querySelector('.widget-header, h3, h4, [class*="title"], .chart-title');return(null===(i=null==a?void 0:a.textContent)||void 0===i?void 0:i.trim())&&(o=a.textContent.trim()),{type:s,label:o}},this.getSelectedWidgetsJS=()=>{var e;const t=null===(e=this.props.config)||void 0===e?void 0:e.selectedWidgets;if(!t)return[];if("function"==typeof t.toJS)return t.toJS();const i=t;return Array.isArray(i)?i.map((e=>"function"==typeof(null==e?void 0:e.toJS)?e.toJS():Object.assign({},e))):[]},this.isWidgetSelected=e=>this.getSelectedWidgetsJS().some((t=>t.widgetId===e&&t.enabled)),this.toggleWidgetSelection=(t,i,l)=>{const s=this.getSelectedWidgetsJS(),o=s.findIndex((e=>e.widgetId===t));let a;o>=0?(a=[...s],a[o]=Object.assign(Object.assign({},a[o]),{enabled:!a[o].enabled})):a=[...s,{widgetId:t,widgetLabel:i,widgetType:l,enabled:!0}],this.updateConfig("selectedWidgets",(0,e.Immutable)(a))},this.selectAllWidgets=()=>{const t=this.getAvailableWidgets().map((e=>({widgetId:e.id,widgetLabel:e.label,widgetType:e.type,enabled:!0})));this.updateConfig("selectedWidgets",(0,e.Immutable)(t))},this.deselectAllWidgets=()=>{this.updateConfig("selectedWidgets",(0,e.Immutable)([]))},this.selectByType=t=>{var i,l,s,o;const a=this.getAvailableWidgets(),n=null!==(o=null===(s=null===(l=null===(i=this.props.config)||void 0===i?void 0:i.selectedWidgets)||void 0===l?void 0:l.asMutable)||void 0===s?void 0:s.call(l))&&void 0!==o?o:[],d=a.filter((e=>e.type===t)),r=[...n];d.forEach((e=>{const t=r.findIndex((t=>t.widgetId===e.id));t>=0?r[t]=Object.assign(Object.assign({},r[t]),{enabled:!0}):r.push({widgetId:e.id,widgetLabel:e.label,widgetType:e.type,enabled:!0})})),this.updateConfig("selectedWidgets",(0,e.Immutable)(r))},this.updateTableWidgetConfig=(t,i,l)=>{const s=this.getSelectedWidgetsJS(),o=s.findIndex((e=>e.widgetId===t));if(o>=0){const t=[...s];t[o]=Object.assign(Object.assign({},t[o]),{[i]:l}),this.updateConfig("selectedWidgets",(0,e.Immutable)(t))}},this.getSelectedWidgetConfig=e=>this.getSelectedWidgetsJS().find((t=>t.widgetId===e)),this.state={advancedOpen:!1,widgetSelectorOpen:!0,refreshKey:0}}render(){var s,o,a,n,d,r,c,p,u,g,h,w,m,f;const{config:x}=this.props,{advancedOpen:v,widgetSelectorOpen:b,refreshKey:y}=this.state;console.log("[Export PDF] Render setting - refreshKey:",y);const S=this.props;console.log("[Export PDF] appConfig disponible:",!!S.appConfig),console.log("[Export PDF] appConfig.widgets:",(null===(s=S.appConfig)||void 0===s?void 0:s.widgets)?"pr\xe9sent":"absent");const j=this.getAvailableWidgets(),C=null!==(o=null==x?void 0:x.widgetSelectionMode)&&void 0!==o?o:"all";return console.log("[Export PDF] Widgets disponibles:",j.length,j),(0,e.jsx)("div",{className:"jimu-widget-setting",css:l},(0,e.jsx)("div",{className:"epw-setting"},(0,e.jsx)(i.SettingSection,{title:"\u{1f517} Service GP ArcGIS"},(0,e.jsx)(i.SettingRow,{flow:"wrap",label:"URL du service"},(0,e.jsx)(t.TextInput,{value:null!==(a=null==x?void 0:x.gpServiceUrl)&&void 0!==a?a:"",onChange:e=>{this.updateConfig("gpServiceUrl",e.target.value.trim())},placeholder:"https://serveur/rest/services/.../GPServer/Nom%20Outil",style:{width:"100%",fontSize:11}})),(0,e.jsx)("p",{className:"epw-setting-help"},"URL compl\xe8te du GP Service ArcGIS Server (outil Geoprocessing). Ex : .../GenerateCarteHybridReport/GPServer/Generer%20Rapport%20PDF%20Hybride")),(0,e.jsx)(i.SettingSection,{title:"Widgets \xe0 exporter"},(0,e.jsx)(i.SettingRow,{flow:"wrap",label:"Mode de s\xe9lection"},(0,e.jsx)(t.Select,{value:C,onChange:e=>{this.updateConfig("widgetSelectionMode",e.target.value)},style:{width:"100%"}},(0,e.jsx)("option",{value:"all"},"Tous les widgets visibles"),(0,e.jsx)("option",{value:"selected"},"Widgets s\xe9lectionn\xe9s uniquement"))),(0,e.jsx)("p",{className:"epw-setting-help"},"all"===C?"Tous les widgets visibles de l'application seront captur\xe9s.":"Seuls les widgets coch\xe9s ci-dessous seront inclus dans le PDF."),"selected"===C&&(0,e.jsx)(e.React.Fragment,null,(0,e.jsx)("div",{className:"epw-collapsible-header",onClick:()=>{this.setState({widgetSelectorOpen:!b})}},(0,e.jsx)("span",null,"S\xe9lectionner les widgets (",j.length," ","disponibles)"),(0,e.jsx)("span",{style:{display:"flex",alignItems:"center",gap:"8px"}},(0,e.jsx)(t.Button,{type:"tertiary",size:"sm",onClick:e=>{e.stopPropagation(),this.refreshWidgetList()},title:"Actualiser la liste"},"\u{1f504}"),b?"\u25bc":"\u25b6")),(0,e.jsx)(t.Collapse,{isOpen:b},(0,e.jsx)("div",{className:"epw-selection-actions"},(0,e.jsx)(t.Button,{type:"secondary",size:"sm",onClick:this.selectAllWidgets},"Tout s\xe9lectionner"),(0,e.jsx)(t.Button,{type:"secondary",size:"sm",onClick:this.deselectAllWidgets},"Tout d\xe9s\xe9lectionner")),(0,e.jsx)("div",{className:"epw-selection-actions"},(0,e.jsx)(t.Button,{type:"tertiary",size:"sm",onClick:()=>{this.selectByType("map")}},"\u{1f5fa}\ufe0f Cartes"),(0,e.jsx)(t.Button,{type:"tertiary",size:"sm",onClick:()=>{this.selectByType("chart")}},"\u{1f4ca} Graphiques"),(0,e.jsx)(t.Button,{type:"tertiary",size:"sm",onClick:()=>{this.selectByType("table")}},"\u{1f4cb} Tableaux"),(0,e.jsx)(t.Button,{type:"tertiary",size:"sm",onClick:()=>{this.selectByType("indicator")}},"\u{1f4c8} Indicateurs")),(0,e.jsx)("div",{className:"epw-widget-list"},0===j.length?(0,e.jsx)("div",{className:"epw-no-widgets"},"Aucun widget exportable disponible dans l'application.",(0,e.jsx)("br",null),"Ajoutez une carte, un graphique, un tableau ou un indicateur."):j.map((i=>{var l;const s=this.getSelectedWidgetConfig(i.id),o=this.isWidgetSelected(i.id);i.type;return(0,e.jsx)("div",{key:i.id,className:"epw-widget-item"+(o?" is-selected":"")},(0,e.jsx)("div",{className:"epw-widget-item-header"},(0,e.jsx)(t.Checkbox,{checked:o,onChange:()=>{this.toggleWidgetSelection(i.id,i.label,i.type)}}),(0,e.jsx)("div",{className:"epw-widget-item-info"},(0,e.jsx)("span",{className:"epw-widget-item-label"},function(e){switch(e){case"map":return"\u{1f5fa}\ufe0f";case"chart":return"\u{1f4ca}";case"table":return"\u{1f4cb}";case"indicator":return"\u{1f4c8}";default:return"\u{1f532}"}}(i.type)," ",i.label),(0,e.jsx)("span",{className:`epw-widget-type-badge ${i.type}`},i.type))),o&&(0,e.jsx)("div",{className:"epw-widget-item-sub"},(0,e.jsx)("div",{className:"epw-widget-title-row"},(0,e.jsx)("span",{className:"epw-widget-title-label"},"\u270f\ufe0f Titre :"),(0,e.jsx)(t.TextInput,{size:"sm",placeholder:i.label,value:null!==(l=null==s?void 0:s.customTitle)&&void 0!==l?l:"",onChange:e=>this.updateTableWidgetConfig(i.id,"customTitle",e.target.value),style:{flex:1,minWidth:0,fontSize:"11px"}}))))})))))),(0,e.jsx)(i.SettingSection,{title:"\u{1f4c4} Rapport"},(0,e.jsx)(i.SettingRow,{flow:"wrap",label:"Titre par d\xe9faut"},(0,e.jsx)(t.TextInput,{value:null!==(n=null==x?void 0:x.defaultTitle)&&void 0!==n?n:"Rapport des Indicateurs",onChange:e=>{this.updateConfig("defaultTitle",e.target.value)},style:{width:"100%"}})),(0,e.jsx)(i.SettingRow,{flow:"wrap",label:"Organisme"},(0,e.jsx)(t.TextInput,{value:null!==(d=null==x?void 0:x.organisme)&&void 0!==d?d:"",onChange:e=>{this.updateConfig("organisme",e.target.value)},placeholder:"Nom de l'organisme",style:{width:"100%"}})),(0,e.jsx)(i.SettingRow,{flow:"wrap",label:"Auteur du rapport"},(0,e.jsx)(t.TextInput,{value:null!==(r=null==x?void 0:x.author)&&void 0!==r?r:"",onChange:e=>{this.updateConfig("author",e.target.value)},placeholder:"Ex: AMEE / Direction des Syst\xe8mes d'Information",style:{width:"100%"}})),(0,e.jsx)(i.SettingRow,{flow:"wrap",label:"Qualit\xe9 par d\xe9faut"},(0,e.jsx)(t.Select,{value:null!==(c=null==x?void 0:x.quality)&&void 0!==c?c:"standard",onChange:e=>{this.updateConfig("quality",e.target.value)},style:{width:"100%"}},(0,e.jsx)("option",{value:"screen"},"\xc9cran (72 DPI)"),(0,e.jsx)("option",{value:"standard"},"Standard (150 DPI)"),(0,e.jsx)("option",{value:"high"},"Haute qualit\xe9 (300 DPI)"))),(0,e.jsx)(i.SettingRow,{label:"Inclure les statistiques"},(0,e.jsx)(t.Switch,{checked:null===(p=null==x?void 0:x.includeStats)||void 0===p||p,onChange:(e,t)=>{this.updateConfig("includeStats",t)}})),(0,e.jsx)(i.SettingRow,{label:"Inclure les graphiques"},(0,e.jsx)(t.Switch,{checked:null===(u=null==x?void 0:x.includeCharts)||void 0===u||u,onChange:(e,t)=>{this.updateConfig("includeCharts",t)}}))),(0,e.jsx)(i.SettingSection,{title:"\u2699\ufe0f Options avanc\xe9es"},(0,e.jsx)("div",{className:"epw-collapsible-header",onClick:()=>{this.setState({advancedOpen:!v})}},(0,e.jsx)("span",null,"Param\xe8tres de capture et polling"),(0,e.jsx)("span",null,v?"\u25bc":"\u25b6")),(0,e.jsx)(t.Collapse,{isOpen:v},(0,e.jsx)(i.SettingRow,{flow:"wrap",label:"\xc9chelle de capture"},(0,e.jsx)(t.NumericInput,{value:null!==(g=null==x?void 0:x.captureScale)&&void 0!==g?g:2,min:1,max:4,step:1,onChange:e=>{this.updateConfig("captureScale",e)},style:{width:80}})),(0,e.jsx)("p",{className:"epw-setting-help"},"1 = r\xe9solution normale, 2 = double (recommand\xe9), 3 = triple"),(0,e.jsx)(i.SettingRow,{flow:"wrap",label:"Largeur max des images (px)"},(0,e.jsx)(t.NumericInput,{value:null!==(h=null==x?void 0:x.maxImageWidth)&&void 0!==h?h:2400,min:800,max:6e3,step:200,onChange:e=>{this.updateConfig("maxImageWidth",e)},style:{width:100}})),(0,e.jsx)(i.SettingRow,{flow:"wrap",label:"D\xe9lai avant capture (ms)"},(0,e.jsx)(t.NumericInput,{value:null!==(w=null==x?void 0:x.captureDelayMs)&&void 0!==w?w:500,min:100,max:3e3,step:100,onChange:e=>{this.updateConfig("captureDelayMs",e)},style:{width:100}})),(0,e.jsx)(i.SettingRow,{flow:"wrap",label:"Intervalle polling (ms)"},(0,e.jsx)(t.NumericInput,{value:null!==(m=null==x?void 0:x.pollingIntervalMs)&&void 0!==m?m:2e3,min:500,max:1e4,step:500,onChange:e=>{this.updateConfig("pollingIntervalMs",e)},style:{width:100}})),(0,e.jsx)(i.SettingRow,{flow:"wrap",label:"Timeout du job (ms)"},(0,e.jsx)(t.NumericInput,{value:null!==(f=null==x?void 0:x.jobTimeoutMs)&&void 0!==f?f:3e5,min:3e4,max:6e5,step:3e4,onChange:e=>{this.updateConfig("jobTimeoutMs",e)},style:{width:120}})),(0,e.jsx)("p",{className:"epw-setting-help"},"Dur\xe9e maximale d'attente pour la g\xe9n\xe9ration du PDF (300000 ms = 5 min)")))))}}function n(e){o.p=e}})(),a})())}}}));