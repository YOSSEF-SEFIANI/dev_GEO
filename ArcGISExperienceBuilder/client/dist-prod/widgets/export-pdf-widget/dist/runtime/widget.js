System.register(["jimu-core","jimu-ui","jimu-arcgis"],(function(e,t){var o={},l={},r={};return Object.defineProperty(r,"__esModule",{value:!0}),{setters:[function(e){o.DataSourceManager=e.DataSourceManager,o.React=e.React,o.SessionManager=e.SessionManager,o.css=e.css,o.getAppStore=e.getAppStore,o.jsx=e.jsx,o.loadArcGISJSAPIModules=e.loadArcGISJSAPIModules},function(e){l.Loading=e.Loading},function(e){Object.keys(e).forEach((function(t){r[t]=e[t]}))}],execute:function(){e((()=>{var e,t,a={2686:e=>{"use strict";e.exports=r},9244:e=>{"use strict";e.exports=o},4321:e=>{"use strict";e.exports=l}},n={};function i(e){var t=n[e];if(void 0!==t)return t.exports;var o=n[e]={exports:{}};return a[e](o,o.exports,i),o.exports}i.m=a,i.d=(e,t)=>{for(var o in t)i.o(t,o)&&!i.o(e,o)&&Object.defineProperty(e,o,{enumerable:!0,get:t[o]})},i.f={},i.e=e=>Promise.all(Object.keys(i.f).reduce(((t,o)=>(i.f[o](e,t),t)),[])),i.u=e=>{if("vendors-node_modules_html2canvas_dist_html2canvas_esm_js"===e)return"widgets/chunks/vendors-node_modules_html2canvas_dist_html2canvas_esm_js.js"},i.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),e={},t="exb-client:",i.l=(o,l,r,a)=>{if(e[o])e[o].push(l);else{var n,s;if(void 0!==r)for(var d=document.getElementsByTagName("script"),c=0;c<d.length;c++){var u=d[c];if(u.getAttribute("src")==o||u.getAttribute("data-webpack")==t+r){n=u;break}}n||(s=!0,(n=document.createElement("script")).charset="utf-8",n.timeout=120,i.nc&&n.setAttribute("nonce",i.nc),n.setAttribute("data-webpack",t+r),n.src=o),e[o]=[l];var p=(t,l)=>{n.onerror=n.onload=null,clearTimeout(g);var r=e[o];if(delete e[o],n.parentNode&&n.parentNode.removeChild(n),r&&r.forEach((e=>e(l))),t)return t(l)},g=setTimeout(p.bind(null,void 0,{type:"timeout",target:n}),12e4);n.onerror=p.bind(null,n.onerror),n.onload=p.bind(null,n.onload),s&&document.head.appendChild(n)}},i.r=e=>{"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},i.p="",(()=>{var e={"widgets/export-pdf-widget/dist/runtime/widget":0};i.f.j=(t,o)=>{var l=i.o(e,t)?e[t]:void 0;if(0!==l)if(l)o.push(l[2]);else{var r=new Promise(((o,r)=>l=e[t]=[o,r]));o.push(l[2]=r);var a=i.p+i.u(t),n=new Error;i.l(a,(o=>{if(i.o(e,t)&&(0!==(l=e[t])&&(e[t]=void 0),l)){var r=o&&("load"===o.type?"missing":o.type),a=o&&o.target&&o.target.src;n.message="Loading chunk "+t+" failed.\n("+r+": "+a+")",n.name="ChunkLoadError",n.type=r,n.request=a,l[1](n)}}),"chunk-"+t,t)}};var t=(t,o)=>{var l,r,[a,n,s]=o,d=0;if(a.some((t=>0!==e[t]))){for(l in n)i.o(n,l)&&(i.m[l]=n[l]);if(s)s(i)}for(t&&t(o);d<a.length;d++)r=a[d],i.o(e,r)&&e[r]&&e[r][0](),e[r]=0},o=self.webpackChunkexb_client=self.webpackChunkexb_client||[];o.forEach(t.bind(null,0)),o.push=t.bind(null,o.push.bind(o))})();var s={};return i.p=window.jimuConfig.baseUrl,(()=>{"use strict";i.r(s),i.d(s,{__set_webpack_public_path__:()=>F,default:()=>P});var e=i(9244),t=i(4321),o=function(e,t,o,l){return new(o||(o=Promise))((function(r,a){function n(e){try{s(l.next(e))}catch(e){a(e)}}function i(e){try{s(l.throw(e))}catch(e){a(e)}}function s(e){var t;e.done?r(e.value):(t=e.value,t instanceof o?t:new o((function(e){e(t)}))).then(n,i)}s((l=l.apply(e,t||[])).next())}))};function l(){return o(this,void 0,void 0,(function*(){var t,o,l;let r="";try{const o=e.SessionManager.getInstance(),l=null===(t=null==o?void 0:o.getMainSession)||void 0===t?void 0:t.call(o);if(null==l?void 0:l.token)return r=l.token,console.log("[DataSourceHelper] Token r\xe9cup\xe9r\xe9 via SessionManager"),r}catch(e){console.log("[DataSourceHelper] SessionManager non disponible:",e)}try{const t=(0,e.getAppStore)().getState(),o=null==t?void 0:t.portalUser;if(null==o?void 0:o.token)return r=o.token,console.log("[DataSourceHelper] Token r\xe9cup\xe9r\xe9 via portalUser"),r}catch(e){console.log("[DataSourceHelper] Store non disponible:",e)}try{const e=null===(l=(o=window).require)||void 0===l?void 0:l.call(o,"esri/identity/IdentityManager");if(e){const t=e.credentials||[];for(const e of t)if(e.token)return r=e.token,console.log("[DataSourceHelper] Token r\xe9cup\xe9r\xe9 via IdentityManager"),r}}catch(e){console.log("[DataSourceHelper] IdentityManager non disponible:",e)}try{const e=document.querySelector("[data-token]");if(e&&(r=e.getAttribute("data-token")||"",r))return console.log("[DataSourceHelper] Token r\xe9cup\xe9r\xe9 via DOM"),r}catch(e){}try{const e=window,t=[e._esriToken,e.__ARCGIS_TOKEN__,e.esriToken,e.portalToken];for(const e of t)if(e&&"string"==typeof e)return r=e,console.log("[DataSourceHelper] Token r\xe9cup\xe9r\xe9 via window global"),r}catch(e){}return console.warn("[DataSourceHelper] Aucun token trouv\xe9"),r}))}function r(t,o){var l,r,a,n,i,s,d,c,u,p,g,h,v,f,m,w,b,y,x,S,C,$,E,j,D,k,A,B,I,M;if(!t)return"1=1";console.log(`[DataSourceHelper] Recherche filtre pour DS: ${t}, Widget: ${o||"N/A"}`);try{const T=e.DataSourceManager.getInstance().getDataSource(t),_=(0,e.getAppStore)().getState(),N=(null===(l=null==_?void 0:_.appStateInBuilder)||void 0===l?void 0:l.appConfig)||(null==_?void 0:_.appConfig),L=t.match(/^(.+)-(dataView_\w+)$/),q=L?L[1]:t,P=L?L[2]:null,F=q.match(/^(dataSource_\d+)-(.+)$/);let R=F?F[1]:t,U=F?F[2]:null,O=L?L[1].replace(/^dataSource_\d+-/,"")+"-"+L[2]:F?F[2]:null;console.log(`[DataSourceHelper] DataSource composite: parent=${R}, childKey=${U}, dataViewId=${P}`);let G="";if(U&&(null===(r=null==N?void 0:N.dataSources)||void 0===r?void 0:r[R])){const e=N.dataSources[R];console.log("[DataSourceHelper] Parent DS config keys:",Object.keys(e));const t=null===(a=null==e?void 0:e.childDataSourceJsons)||void 0===a?void 0:a[U];if(t){if(P&&(null===(n=t.dataViews)||void 0===n?void 0:n[P])){const e=t.dataViews[P],o=(null===(i=null==e?void 0:e.where)||void 0===i?void 0:i.sql)||(null==e?void 0:e.where);o&&"string"==typeof o&&"1=1"!==o&&(console.log(`[DataSourceHelper] WHERE static (dataView) depuis childDataSourceJsons[${U}].dataViews[${P}]: ${o}`),G=G||o)}(null===(s=t.query)||void 0===s?void 0:s.where)&&"1=1"!==t.query.where&&console.log(`[DataSourceHelper] WHERE depuis childDataSourceJsons[${U}].query: ${t.query.where}`)}}if(o&&(null===(d=null==N?void 0:N.widgets)||void 0===d?void 0:d[o])){const e=N.widgets[o].useDataSources||[];for(const o of e)if((o.dataSourceId||o.id)===t){const e=o.dataViewId;if(console.log(`[DataSourceHelper] dataViewId: ${e||"aucun"}`),e&&"output"!==e&&"selection"!==e){const o=null===(c=N.dataSources)||void 0===c?void 0:c[t];if(null===(u=null==o?void 0:o.dataViews)||void 0===u?void 0:u[e]){const t=o.dataViews[e];console.log(`[DataSourceHelper] DataView ${e} config:`,t),t.where&&"1=1"!==t.where&&(console.log(`[DataSourceHelper] WHERE static (dataView) depuis dataView ${e}: ${t.where}`),G=G||t.where)}}}}if(o&&(null===(p=null==N?void 0:N.widgets)||void 0===p?void 0:p[o])){const e=N.widgets[o];console.log("[DataSourceHelper] Widget config trouv\xe9e:",Object.keys(e.config||{}));const t=null===(g=e.config)||void 0===g?void 0:g.sqlExpression;if(t){const e="string"==typeof t?t:t.sql||t.where;if(e&&"1=1"!==e)return console.log(`[DataSourceHelper] WHERE depuis widget.config.sqlExpression: ${e}`),e}const l=null===(h=e.config)||void 0===h?void 0:h.filter;if(l){const e=l.where||l.clause||l.sql;if(e&&"1=1"!==e)return console.log(`[DataSourceHelper] WHERE depuis widget.config.filter: ${e}`),e}if(null===(f=null===(v=e.config)||void 0===v?void 0:v.enableDataAction)||void 0===f?void 0:f.sqlExpression){const t=e.config.enableDataAction.sqlExpression;if(t&&"1=1"!==t)return console.log(`[DataSourceHelper] WHERE depuis enableDataAction: ${t}`),t}if(null===(m=e.config)||void 0===m?void 0:m.filterConfig){const t=e.config.filterConfig,o=t.sql||t.where||t.clause;if(o&&"1=1"!==o)return console.log(`[DataSourceHelper] WHERE depuis filterConfig: ${o}`),o}}if(!o&&(null==N?void 0:N.widgets))for(const[e,o]of Object.entries(N.widgets)){const l=o,r=l.useDataSources||[];if(r.some((e=>(e.dataSourceId||e.id)===t))){const t=null===(w=l.config)||void 0===w?void 0:w.sqlExpression;if(t){const o="string"==typeof t?t:t.sql||t.where;if(o&&"1=1"!==o)return console.log(`[DataSourceHelper] WHERE depuis widget ${e}.config.sqlExpression: ${o}`),o}const o=null===(b=l.config)||void 0===b?void 0:b.filter;if(o){const t=o.where||o.clause||o.sql;if(t&&"1=1"!==t)return console.log(`[DataSourceHelper] WHERE depuis widget ${e}.config.filter: ${t}`),t}}}if(null===(y=null==N?void 0:N.dataSources)||void 0===y?void 0:y[t]){const e=N.dataSources[t];if(console.log("[DataSourceHelper] DS config keys:",Object.keys(e)),(null===(x=e.query)||void 0===x?void 0:x.where)&&"1=1"!==e.query.where)return console.log(`[DataSourceHelper] WHERE depuis dsConfig.query: ${e.query.where}`),e.query.where;if((null===(S=e.filter)||void 0===S?void 0:S.where)&&"1=1"!==e.filter.where)return console.log(`[DataSourceHelper] WHERE depuis dsConfig.filter: ${e.filter.where}`),e.filter.where}if(!T)return console.log(`[DataSourceHelper] DataSource ${t} non instanci\xe9`),G||"1=1";const H=T;if(console.log("[DataSourceHelper] DS runtime props:",Object.keys(H).slice(0,20)),"function"==typeof H.getCurrentQueryParams){const e=H.getCurrentQueryParams();if(console.log("[DataSourceHelper] getCurrentQueryParams:",e),(null==e?void 0:e.where)&&"1=1"!==e.where)return console.log(`[DataSourceHelper] WHERE depuis getCurrentQueryParams: ${e.where}`),e.where}if("function"==typeof H.getQuery){const e=H.getQuery();if(console.log("[DataSourceHelper] getQuery:",e),(null==e?void 0:e.where)&&"1=1"!==e.where)return console.log(`[DataSourceHelper] WHERE depuis getQuery: ${e.where}`),e.where}if("function"==typeof H.getRuntimeQueryParams){const e=H.getRuntimeQueryParams();if(console.log("[DataSourceHelper] getRuntimeQueryParams:",e),(null==e?void 0:e.where)&&"1=1"!==e.where)return console.log(`[DataSourceHelper] WHERE depuis getRuntimeQueryParams: ${e.where}`),e.where}if("function"==typeof H.getConfigQueryParams){const e=H.getConfigQueryParams();if(console.log("[DataSourceHelper] getConfigQueryParams:",e),(null==e?void 0:e.where)&&"1=1"!==e.where)return console.log(`[DataSourceHelper] WHERE depuis getConfigQueryParams: ${e.where}`),e.where}const W=H.layer||H.featureLayer||H._layer;if(null==W?void 0:W.definitionExpression)return console.log(`[DataSourceHelper] WHERE depuis definitionExpression: ${W.definitionExpression}`),W.definitionExpression;if(null===(C=H.currentQuery)||void 0===C?void 0:C.where)return console.log(`[DataSourceHelper] WHERE depuis currentQuery: ${H.currentQuery.where}`),H.currentQuery.where;if(null===($=H.filter)||void 0===$?void 0:$.where)return console.log(`[DataSourceHelper] WHERE depuis filter: ${H.filter.where}`),H.filter.where;try{const e=null==_?void 0:_.widgetsRuntimeInfo;if(e)for(const[o,l]of Object.entries(e)){const e=l;if(null===(j=null===(E=null==e?void 0:e.queryParams)||void 0===E?void 0:E[t])||void 0===j?void 0:j.where){const l=e.queryParams[t].where;if("1=1"!==l)return console.log(`[DataSourceHelper] WHERE depuis widgetsRuntimeInfo[${o}]: ${l}`),l}}}catch(e){}try{const e=null==_?void 0:_.dataSourcesState;if(null==e?void 0:e[t]){const o=e[t];if(console.log("[DataSourceHelper] dataSourcesState keys:",Object.keys(o)),(null===(D=o.queryParams)||void 0===D?void 0:D.where)&&"1=1"!==o.queryParams.where)return console.log(`[DataSourceHelper] WHERE depuis dataSourcesState: ${o.queryParams.where}`),o.queryParams.where}if(R!==t&&(null==e?void 0:e[R])){const t=e[R];if(console.log("[DataSourceHelper] Parent dataSourcesState keys:",Object.keys(t)),null===(A=null===(k=t.dataViewInfos)||void 0===k?void 0:k[O])||void 0===A?void 0:A.where){const e=t.dataViewInfos[O].where;if("1=1"!==e)return console.log(`[DataSourceHelper] WHERE depuis parent dataViewInfos: ${e}`),e}}}catch(e){}try{const e=null==_?void 0:_.dataSourcesInfo;if(e){if(console.log("[DataSourceHelper] dataSourcesInfo keys:",Object.keys(e)),null===(I=null===(B=e[t])||void 0===B?void 0:B.queryParams)||void 0===I?void 0:I.where){const o=e[t].queryParams.where;if("1=1"!==o)return console.log(`[DataSourceHelper] WHERE depuis dataSourcesInfo: ${o}`),o}if(R!==t&&e[R]){const t=e[R];console.log("[DataSourceHelper] Parent dataSourcesInfo:",JSON.stringify(t).slice(0,500))}}}catch(e){}if(H.getSelectedRecordIds&&"function"==typeof H.getSelectedRecordIds){const e=H.getSelectedRecordIds();if(e&&e.length>0){const t=`${(null===(M=H.getIdField)||void 0===M?void 0:M.call(H))||(null==W?void 0:W.objectIdField)||"OBJECTID"} IN (${e.join(",")})`;return console.log(`[DataSourceHelper] WHERE depuis s\xe9lection: ${t}`),t}}if(G)return console.log(`[DataSourceHelper] WHERE fallback static: ${G}`),G;console.log(`[DataSourceHelper] Aucun filtre trouv\xe9 pour ${t}, utilisant 1=1`)}catch(e){console.error("[DataSourceHelper] Erreur extraction filtre:",e)}return"1=1"}function a(t){var o,l,r;if(!t)return null;try{const a=e.DataSourceManager.getInstance().getDataSource(t);if(!a){try{const a=(0,e.getAppStore)().getState(),n=(null===(o=null==a?void 0:a.appStateInBuilder)||void 0===o?void 0:o.appConfig)||(null==a?void 0:a.appConfig);if(n){const e=t.match(/^(.+)-(dataView_\w+)$/),o=(e?e[1]:t).match(/^(dataSource_\d+)-(.+)$/);if(o){const e=o[1],t=o[2],a=null===(l=n.dataSources)||void 0===l?void 0:l[e],i=null===(r=null==a?void 0:a.childDataSourceJsons)||void 0===r?void 0:r[t];if(null==i?void 0:i.url)return console.log(`[DataSourceHelper] URL depuis AppConfig childDataSourceJsons[${t}]: ${i.url}`),i.url}}}catch(e){}return console.log(`[DataSourceHelper] DataSource ${t} non trouv\xe9`),null}const n=a;if(n.url)return console.log(`[DataSourceHelper] URL trouv\xe9e: ${n.url}`),n.url;if(n.itemId&&void 0!==n.layerId){const e=`${n.portalUrl||"https://www.arcgis.com"}/sharing/rest/content/items/${n.itemId}/data`;return console.log(`[DataSourceHelper] URL construite: ${e}/${n.layerId}`),`${e}/${n.layerId}`}const i=n.layer||n.featureLayer||n._layer;if(null==i?void 0:i.url)return console.log(`[DataSourceHelper] URL depuis layer: ${i.url}`),i.url;const s=n.dataSourceJson||n.dsJson;if(null==s?void 0:s.url)return console.log(`[DataSourceHelper] URL depuis config: ${s.url}`),s.url;console.log(`[DataSourceHelper] Impossible d'extraire l'URL de ${t}`)}catch(e){console.error("[DataSourceHelper] Erreur extraction URL:",e)}return null}function n(t){var o,l,n;const i=[];try{const s=(0,e.getAppStore)().getState(),d=(null===(o=null==s?void 0:s.appStateInBuilder)||void 0===o?void 0:o.appConfig)||(null==s?void 0:s.appConfig);if(!(null==d?void 0:d.widgets))return console.log("[DataSourceHelper] Aucune config de widgets trouv\xe9e"),i;const c=d.widgets,u=d.dataSources||{};for(const[e,o]of Object.entries(c)){if(t&&t.length>0&&!t.includes(e))continue;const s=o,d=(null===(l=null==s?void 0:s.uri)||void 0===l?void 0:l.toLowerCase())||"",c=(null===(n=null==s?void 0:s.label)||void 0===n?void 0:n.toLowerCase())||"";if(!(d.includes("table")||d.includes("list")||d.includes("feature-info")||c.includes("table")||c.includes("tableau")))continue;const p=(null==s?void 0:s.useDataSources)||[];for(const t of p){const o=(null==t?void 0:t.dataSourceId)||(null==t?void 0:t.id);if(!o)continue;let l=a(o);if(!l&&u[o]){const e=u[o];l=null==e?void 0:e.url,void 0!==(null==e?void 0:e.layerId)&&l&&(l=`${l}/${e.layerId}`)}if(l){const t=r(o,e);i.push({dataSourceId:o,layerUrl:l,layerTitle:(null==s?void 0:s.label)||e,whereClause:t,widgetId:e}),console.log(`[DataSourceHelper] Table d\xe9tect\xe9e: ${(null==s?void 0:s.label)||e}`),console.log(`[DataSourceHelper]   DataSource: ${o}`),console.log(`[DataSourceHelper]   URL: ${l}`),console.log(`[DataSourceHelper]   WHERE: ${t}`)}}}}catch(e){console.error("[DataSourceHelper] Erreur getAllTableDataSources:",e)}return i}var d=function(e,t,o,l){return new(o||(o=Promise))((function(r,a){function n(e){try{s(l.next(e))}catch(e){a(e)}}function i(e){try{s(l.throw(e))}catch(e){a(e)}}function s(e){var t;e.done?r(e.value):(t=e.value,t instanceof o?t:new o((function(e){e(t)}))).then(n,i)}s((l=l.apply(e,t||[])).next())}))};let c=null;new Map;function u(){return d(this,void 0,void 0,(function*(){var e;if(c)return c;try{const e=yield Promise.resolve().then(i.bind(i,2686));if(null==e?void 0:e.MapViewManager)return c=e.MapViewManager.getInstance(),console.log("[Capture] MapViewManager charg\xe9 via import"),c}catch(e){console.log("[Capture] Import jimu-arcgis \xe9chou\xe9:",e)}try{if(null===(e=window.jimuArcgis)||void 0===e?void 0:e.MapViewManager)return c=window.jimuArcgis.MapViewManager.getInstance(),console.log("[Capture] MapViewManager trouv\xe9 via window.jimuArcgis"),c}catch(e){}try{if(window._mapViewManager)return c=window._mapViewManager,console.log("[Capture] MapViewManager trouv\xe9 via _mapViewManager"),c}catch(e){}return null}))}const p={map:[".jimu-widget--map",'[data-widgetid*="map"]',".esri-view:not(.esri-view-root)",".widget-map",'[class*="map-widget"]','[data-widgetid][class*="map"]',".jimu-widget-map"],chart:[".jimu-widget--chart",'[data-widgetid*="chart"]',".widget-chart",".jimu-widget--chartwidget",'[class*="chart-widget"]',".recharts-wrapper",".echarts-wrapper",'[data-widgetid][class*="chart"]',".jimu-widget-chart"],table:[".jimu-widget--table",'[data-widgetid*="table"]',".widget-table",".jimu-widget--featureinfo",'[class*="table-widget"]',".ag-root-wrapper",".ag-theme-alpine",'[role="grid"]','[data-widgetid][class*="table"]',".jimu-widget-table",".feature-info",".jimu-widget--list",'[data-widgetid*="list"]'],indicator:[".jimu-widget--indicator",'[data-widgetid*="indicator"]',".widget-indicator",".jimu-widget--number",'[class*="indicator-widget"]','[data-widgetid][class*="indicator"]','[data-widgetid*="number"]',".jimu-widget-number"]};let g=null;function h(){return d(this,void 0,void 0,(function*(){var e;if(null!=g)return g;try{const t=yield i.e("vendors-node_modules_html2canvas_dist_html2canvas_esm_js").then(i.bind(i,2968));return g=null!==(e=t.default)&&void 0!==e?e:t,g}catch(e){return yield new Promise(((e,t)=>{if(null!=window.html2canvas)return g=window.html2canvas,void e(g);const o=document.createElement("script");o.src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",o.onload=()=>{g=window.html2canvas,e(g)},o.onerror=()=>{t(new Error("html2canvas non disponible"))},document.head.appendChild(o)}))}}))}const v={map:["arcgis-map","/map/","arcgismap"],chart:["chart","arcgis-charts"],table:["table","feature-info","featureinfo","list"],indicator:["number","indicator","counter"]};function f(e,t){var o;const l=new Set,r=function(e){var t,o,l,r,a,n,i;try{const s=window._appStore||window.jimuStore||(null===(o=(t=window).getAppStore)||void 0===o?void 0:o.call(t));if(!(null==s?void 0:s.getState))return[];const d=s.getState(),c=(null===(l=null==d?void 0:d.appStateInBuilder)||void 0===l?void 0:l.appConfig)||(null==d?void 0:d.appConfig);if(!(null==c?void 0:c.widgets))return[];const u=v[e]||[],p=[];for(const[e,t]of Object.entries(c.widgets)){const o=(t.uri||"").toLowerCase()+" "+((null===(r=t.manifest)||void 0===r?void 0:r.name)||"").toLowerCase();u.some((e=>o.includes(e)))&&p.push(e)}console.log(`[findWidget AppConfig] type=${e}, patterns=${u.join("|")}, matched IDs:`,p);const g=document.querySelectorAll("[data-widgetid]"),h=document.querySelectorAll('[id^="widget_"]');console.log(`[findWidget AppConfig] DOM: ${g.length} [data-widgetid], ${h.length} [id^=widget_]`);const f=[];for(const e of p){const t=null!==(i=null!==(n=null!==(a=document.querySelector(`[data-widgetid="${e}"]`))&&void 0!==a?a:document.querySelector(`#${e}`))&&void 0!==n?n:document.querySelector(`[widgetid="${e}"]`))&&void 0!==i?i:document.querySelector(`[class~="${e}"]`);if(t){const o=t.getBoundingClientRect();if(o.width>10&&o.height>10)f.push(t),console.log(`[findWidget AppConfig]   \u2713 ${e} \u2192 size ${Math.round(o.width)}x${Math.round(o.height)}`);else{let o=t.parentElement;for(;o;){const t=o.getBoundingClientRect();if(t.width>10&&t.height>10){f.push(o),console.log(`[findWidget AppConfig]   \u2713 ${e} (via parent) \u2192 size ${Math.round(t.width)}x${Math.round(t.height)}`);break}o=o.parentElement}o||console.log(`[findWidget AppConfig]   \u2717 ${e} \u2192 hors \xe9cran/invisible`)}}else console.log(`[findWidget AppConfig]   \u2717 ${e} \u2192 absent du DOM (data-widgetid, id, widgetid, class)`)}return f}catch(e){return console.warn("[findWidget AppConfig] Erreur:",e),[]}}(e);for(const e of r)l.add(e);if(0===l.size){console.log(`[findWidget] AppConfig vide pour type=${e}, fallback CSS selectors`);const t=[...p[e]];for(const e of t)document.querySelectorAll(e).forEach((e=>{const t=e.getBoundingClientRect();if(t.width>10&&t.height>10){let t=!1;for(const o of l)if(o.contains(e)||e.contains(o)){t=!0,e.contains(o)&&(l.delete(o),t=!1);break}t||l.add(e)}}))}if(null!=t&&t.length>0)for(const e of[...l]){let r=m(e);if(null==r){const t=e.querySelector("[data-widgetid]");r=null!==(o=null==t?void 0:t.getAttribute("data-widgetid"))&&void 0!==o?o:null}null!=r&&t.includes(r)||l.delete(e)}return Array.from(l)}function m(e){let t=e;for(;null!=t;){const e=t.getAttribute("data-widgetid");if(null!=e)return e;const o=t.classList;for(const e of o)if(e.startsWith("widget_"))return e.replace("widget_","");t=t.parentElement}return null}function w(e){return d(this,void 0,void 0,(function*(){var t,o,l;console.log("[findArcGISView] Recherche de la view ArcGIS...");const r=[e,e.querySelector(".esri-view"),e.querySelector(".esri-view-root"),e.querySelector(".esri-view-surface"),e.querySelector('[class*="map-view"]'),...Array.from(e.querySelectorAll("*")).slice(0,100)].filter(Boolean);for(const e of r){const t=e.__view||e._view||e.view||e.mapView||e._mapView;if(null==t?void 0:t.takeScreenshot)return console.log("[findArcGISView] View trouv\xe9e sur \xe9l\xe9ment:",e),t}const a=[window.__esriView,window.esriView,window.__arcgisView,window.arcgisView,window.__mapView,window.mapView].filter(Boolean);for(const e of a)if(null==e?void 0:e.takeScreenshot)return console.log("[findArcGISView] View trouv\xe9e via window global"),e;try{const e=yield u();if(e){const r=(null===(t=e.getAllJimuMapViewIds)||void 0===t?void 0:t.call(e))||[];for(const t of r){const r=null===(o=e.getJimuMapViewById)||void 0===o?void 0:o.call(e,t);if(null===(l=null==r?void 0:r.view)||void 0===l?void 0:l.takeScreenshot)return console.log("[findArcGISView] View trouv\xe9e via MapViewManager:",t),r.view}}}catch(e){console.log("[findArcGISView] Erreur MapViewManager:",e)}return null}))}function b(e,t,o){return d(this,void 0,void 0,(function*(){var l,r;let a="",n=null,i="none";const s=e.getBoundingClientRect();console.log(`[Capture Map ${o+1}] \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550`),console.log(`[Capture Map ${o+1}] \xc9l\xe9ment: ${e.tagName}.${e.className}`),console.log(`[Capture Map ${o+1}] Dimensions CSS: ${Math.round(s.width)}x${Math.round(s.height)} px`);const d=window.getComputedStyle(e);if("none"===d.display||"hidden"===d.visibility||s.width<10)return console.log(`[Capture Map ${o+1}] \xc9l\xe9ment non visible, skip`),{image:{data:"",title:`Carte ${o+1}`,type:"map"},extent:null};try{console.log(`[Capture Map ${o+1}] M\xe9thode 1: Recherche ArcGIS View...`);const s=yield w(e);if(null==s?void 0:s.takeScreenshot){console.log(`[Capture Map ${o+1}] View ArcGIS trouv\xe9e, takeScreenshot disponible`),!1===s.ready&&(yield new Promise((e=>{s.when((()=>e())),setTimeout(e,3e3)})));const e=yield s.takeScreenshot({format:"png",quality:100,width:t.maxWidth||2400});(null==e?void 0:e.dataUrl)&&e.dataUrl.length>1e3&&(a=e.dataUrl,i="takeScreenshot",console.log(`[Capture Map ${o+1}] \u2713 takeScreenshot: ${a.length} caract\xe8res`),s.extent&&(n={xmin:s.extent.xmin,ymin:s.extent.ymin,xmax:s.extent.xmax,ymax:s.extent.ymax,spatialReference:{wkid:null!==(r=null===(l=s.extent.spatialReference)||void 0===l?void 0:l.wkid)&&void 0!==r?r:4326}}))}}catch(e){console.log(`[Capture Map ${o+1}] Erreur m\xe9thode 1:`,e)}if(!a||a.length<1e3){console.log(`[Capture Map ${o+1}] M\xe9thode 2: Capture canvas...`);const t=function(e){const t=Array.from(e.querySelectorAll("canvas"));if(0===t.length)return null;console.log(`[captureAllCanvases] ${t.length} canvas trouv\xe9s`);let o=null,l=0;for(const e of t){const t=e.width*e.height;console.log(`[captureAllCanvases] Canvas ${e.width}x${e.height} = ${t}px\xb2`),t>l&&e.width>50&&e.height>50&&(l=t,o=e)}if(null===o)return null;const r=o;try{const e=r.toDataURL("image/png");return console.log(`[captureAllCanvases] Canvas captur\xe9: ${e.length} caract\xe8res`),e.length>1e3?e:null}catch(e){console.log("[captureAllCanvases] Erreur toDataURL (CORS/WebGL):",e);try{const e=document.createElement("canvas");e.width=r.width,e.height=r.height;const t=e.getContext("2d");if(t)return t.drawImage(r,0,0),e.toDataURL("image/png")}catch(e){console.log("[captureAllCanvases] Fallback canvas aussi \xe9chou\xe9:",e)}}return null}(e);t&&t.length>1e3&&(a=t,i="canvas-direct",console.log(`[Capture Map ${o+1}] \u2713 Canvas direct: ${a.length} caract\xe8res`))}if(!a||a.length<1e3)try{console.log(`[Capture Map ${o+1}] M\xe9thode 3: html2canvas...`);const l=Math.max(s.width,800),r=Math.max(s.height,600),n=yield h();a=(yield n(e,{scale:Math.max(t.scale||2,3),width:l,height:r,useCORS:!0,allowTaint:!0,logging:!1,backgroundColor:"#f5f5f5",imageTimeout:15e3,removeContainer:!0,foreignObjectRendering:!1,onclone:(e,t)=>{t.style.width=`${l}px`,t.style.height=`${r}px`,t.style.overflow="hidden",t.querySelectorAll("canvas").forEach((e=>{e.style.visibility="visible",e.style.opacity="1"}))}})).toDataURL("image/png"),a.length>1e3&&(i="html2canvas",console.log(`[Capture Map ${o+1}] \u2713 html2canvas: ${a.length} caract\xe8res`))}catch(e){console.log(`[Capture Map ${o+1}] Erreur m\xe9thode 3:`,e)}return console.log(`[Capture Map ${o+1}] R\xe9sultat: m\xe9thode=${i}, taille=${a.length} caract\xe8res`),{image:{data:a,title:`Carte ${o+1}`,type:"map",width:s.width,height:s.height},extent:n}}))}function y(e,t){return d(this,void 0,void 0,(function*(){var o,l,r,n,i,s,d,c,u,p,g,h,v,f,b;let y,x;console.log(`[ExB Map ${t+1}] Extraction config depuis ExB state...`);let S,C=[];const $=m(e);console.log(`[ExB Map ${t+1}] Widget ID: ${$}`);let E=null;try{const e=window._appStore||window.jimuStore||(null===(l=(o=window).getAppStore)||void 0===l?void 0:l.call(o));if(null==e?void 0:e.getState){const t=e.getState();E=(null===(r=null==t?void 0:t.appStateInBuilder)||void 0===r?void 0:r.appConfig)||(null==t?void 0:t.appConfig)}E||(E=window.__appState||(null===(n=window.jimuConfig)||void 0===n?void 0:n.appConfig)||(null===(i=window._builderState)||void 0===i?void 0:i.appConfig))}catch(e){console.warn(`[ExB Map ${t+1}] Erreur acc\xe8s AppConfig:`,e)}if(!E)return console.log(`[ExB Map ${t+1}] AppConfig non trouv\xe9`),null;if($){const e=null===(s=null==E?void 0:E.widgets)||void 0===s?void 0:s[$];if(console.log(`[ExB Map ${t+1}] WidgetJson trouv\xe9: ${!!e}`),e){const o=e.useDataSources||[],l=e.config||{};if(console.log(`[ExB Map ${t+1}] UseDataSources: ${o.length}`),console.log(`[ExB Map ${t+1}] MapConfig keys: ${Object.keys(l).join(", ")}`),(l.webmapId||l.itemId)&&(y=l.webmapId||l.itemId,console.log(`[ExB Map ${t+1}] WebMap ID: ${y}`)),l.basemap&&(x=l.basemap,console.log(`[ExB Map ${t+1}] Basemap: ${x}`)),null===(d=l.initialMapState)||void 0===d?void 0:d.extent){const e=l.initialMapState.extent;S={xmin:e.xmin,ymin:e.ymin,xmax:e.xmax,ymax:e.ymax,spatialReference:{wkid:(null===(c=e.spatialReference)||void 0===c?void 0:c.wkid)||4326}},console.log(`[ExB Map ${t+1}] Initial extent configur\xe9`)}for(const e of o){const o=e.dataSourceId||e.id;if(o){const e=a(o);if(e){const l=null===(u=null==E?void 0:E.dataSources)||void 0===u?void 0:u[o],r=(null==l?void 0:l.label)||(null==l?void 0:l.sourceLabel)||o;C.push({url:e,title:r,visible:!0}),console.log(`[ExB Map ${t+1}] Layer ajout\xe9: ${r} -> ${e}`)}}}}}try{const o=yield w(e);if(null==o?void 0:o.extent){if(S={xmin:o.extent.xmin,ymin:o.extent.ymin,xmax:o.extent.xmax,ymax:o.extent.ymax,spatialReference:{wkid:(null===(p=o.extent.spatialReference)||void 0===p?void 0:p.wkid)||4326}},console.log(`[ExB Map ${t+1}] Extent actuel r\xe9cup\xe9r\xe9 depuis la vue`),null===(g=o.map)||void 0===g?void 0:g.allLayers){const e=(null===(v=(h=o.map.allLayers).toArray)||void 0===v?void 0:v.call(h))||[];for(const o of e)if(o.url&&!1!==o.visible){C.some((e=>e.url===o.url))||(C.push({url:o.url,title:o.title||o.id||"Layer",visible:!1!==o.visible}),console.log(`[ExB Map ${t+1}] Layer depuis vue: ${o.title} -> ${o.url}`))}}!x&&(null===(b=null===(f=o.map)||void 0===f?void 0:f.basemap)||void 0===b?void 0:b.title)&&(x=o.map.basemap.title)}}catch(e){console.warn(`[ExB Map ${t+1}] Erreur r\xe9cup\xe9ration vue:`,e)}if(!y&&0===C.length&&!S)return console.log(`[ExB Map ${t+1}] Aucune config extractible`),null;let j="";try{const e={"topo-vector":"https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer",Topographic:"https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer",streets:"https://services.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer",satellite:"https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer",hybrid:"https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer","dark-gray-vector":"https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer","gray-vector":"https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer"},o={operationalLayers:C.map((e=>({url:e.url,title:e.title,opacity:1,visibility:e.visible}))),baseMap:{baseMapLayers:[{url:e[x||"topo-vector"]||e["topo-vector"],opacity:1,visibility:!0}],title:x||"Topographic"},exportOptions:{dpi:300,outputSize:[2481,1754]}};S&&(o.mapOptions={extent:S}),j=JSON.stringify(o),console.log(`[ExB Map ${t+1}] webMapAsJSON construit (${j.length} chars)`)}catch(e){console.warn(`[ExB Map ${t+1}] Erreur construction webMapAsJSON:`,e)}return console.log(`[ExB Map ${t+1}] \u2713 Config extraite: webMapId=${y||"none"}, layers=${C.length}, basemap=${x||"none"}`),{webMapId:y,webMapAsJSON:j,layers:C,extent:S,basemap:x}}))}function x(e,t){return d(this,void 0,void 0,(function*(){var o,l,r,n,i,s,c,u,p,g;console.log(`[ExB Chart ${t+1}] Extraction donn\xe9es depuis ExB state...`);let h="unknown",v=[],f="",w="",b=[],y=[],x=[],C="",$="",E="";const j=m(e);console.log(`[ExB Chart ${t+1}] Widget ID: ${j}`);let D=null,k=null;try{const e=window._appStore||window.jimuStore||(null===(l=(o=window).getAppStore)||void 0===l?void 0:l.call(o));(null==e?void 0:e.getState)&&(k=e.getState(),D=(null===(r=null==k?void 0:k.appStateInBuilder)||void 0===r?void 0:r.appConfig)||(null==k?void 0:k.appConfig)),D||(D=window.__appState||(null===(n=window.jimuConfig)||void 0===n?void 0:n.appConfig))}catch(e){console.log(`[ExB Chart ${t+1}] Erreur acc\xe8s AppConfig:`,e)}if(D&&j){const e=null===(i=null==D?void 0:D.widgets)||void 0===i?void 0:i[j];if(console.log(`[ExB Chart ${t+1}] Widget config trouv\xe9e:`,!!e),e){const o=e.config||{};console.log(`[ExB Chart ${t+1}] Chart config keys:`,Object.keys(o));const l=o.webChart||{};console.log(`[ExB Chart ${t+1}] webChart keys:`,Object.keys(l)),console.log(`[ExB Chart ${t+1}] webChart.series:`,l.series);let r=l.title||o.title||e.label||e.name;f=r&&"object"==typeof r?r.content&&r.content.text?r.content.text:r.text?r.text:`Graphique ${t+1}`:r||`Graphique ${t+1}`,console.log(`[ExB Chart ${t+1}] Titre extrait: "${f}"`);let n=l.description||o.description||"";n&&"object"==typeof n?n.content&&n.content.text?w=n.content.text:n.text&&(w=n.text):w=n||"",w&&console.log(`[ExB Chart ${t+1}] Description extraite: "${w}"`);const i=l.series||[],m=i.length>1;if(i.length>0){const e=i[0];console.log(`[ExB Chart ${t+1}] firstSeries:`,JSON.stringify(e,null,2)),console.log(`[ExB Chart ${t+1}] Nombre de s\xe9ries: ${i.length} (multi=${m})`),e.type&&(h=S(e.type)),$=e.x||e.categoryField||e.labelField||"",E=e.y||e.valueField||e.numericField||"",console.log(`[ExB Chart ${t+1}] Series fields: x=${$}, y=${E}`),m&&(console.log(`[ExB Chart ${t+1}] Chart multi-s\xe9ries d\xe9tect\xe9 - extraction infos s\xe9ries...`),b=i.map(((e,t)=>{var o,l,r,a;return{name:e.name||e.id||`Serie ${t+1}`,data:[],color:(null===(o=e.lineSymbol)||void 0===o?void 0:o.color)||(null===(l=e.fillSymbol)||void 0===l?void 0:l.color)||(null===(r=e.markerSymbol)||void 0===r?void 0:r.color)||"",where:(null===(a=e.query)||void 0===a?void 0:a.where)||""}})),console.log(`[ExB Chart ${t+1}] S\xe9ries extraites:`,b.map((e=>({name:e.name,where:e.where})))))}$||($=o.categoryField||o.xField||o.labelField||""),E||(E=o.valueField||o.yField||o.numericField||""),"unknown"===h&&(o.type&&(h=S(o.type)),o.chartType&&(h=S(o.chartType))),(o.colors||o.seriesColors)&&(x=o.colors||o.seriesColors),(null===(u=null===(c=null===(s=l.series)||void 0===s?void 0:s[0])||void 0===c?void 0:c.fillSymbol)||void 0===u?void 0:u.color)&&(x=[l.series[0].fillSymbol.color]);const D=e.useDataSources||[];if(D.length>0){const e=D[0].dataSourceId||D[0].id;if(console.log(`[ExB Chart ${t+1}] DataSource ID: ${e}`),C=a(e)||"",console.log(`[ExB Chart ${t+1}] Layer URL: ${C||"non trouv\xe9"}`),console.log(`[ExB Chart ${t+1}] Fields FINAL: category=${$}, value=${E}`),e&&$&&E)try{const o=yield function(e){return d(this,void 0,void 0,(function*(){var t,o,l,r,a,n,i;try{const s=(null===(l=null===(o=null===(t=window.jimu)||void 0===t?void 0:t.DataSourceManager)||void 0===o?void 0:o.getInstance)||void 0===l?void 0:l.call(o))||(null===(a=null===(r=window.DataSourceManager)||void 0===r?void 0:r.getInstance)||void 0===a?void 0:a.call(r));if(null==s?void 0:s.getDataSource){const t=s.getDataSource(e);if(t){const e=(null===(n=t.getRecords)||void 0===n?void 0:n.call(t))||t.records;if(e&&e.length>0)return e;if(t.loadRecords)return yield t.loadRecords(),(null===(i=t.getRecords)||void 0===i?void 0:i.call(t))||[];if(t.query){const e=yield t.query({where:"1=1",returnGeometry:!1});return(null==e?void 0:e.records)||[]}}}}catch(e){console.log("[QueryDS] Erreur:",e)}return[]}))}(e);o&&o.length>0&&(console.log(`[ExB Chart ${t+1}] DataSource records: ${o.length}`),v=o.map(((e,t)=>{const o=e.attributes||e;return{label:String(o[$]||`Item ${t+1}`),value:parseFloat(o[E])||0,color:x[t%x.length]||void 0}})),y=v.map((e=>e.label)),console.log(`[ExB Chart ${t+1}] Donn\xe9es extraites: ${v.length} points`))}catch(e){console.log(`[ExB Chart ${t+1}] Erreur query DataSource:`,e)}if(0===v.length&&(null===(p=null==k?void 0:k.widgetsState)||void 0===p?void 0:p[j])){const e=k.widgetsState[j];console.log(`[ExB Chart ${t+1}] Widget state keys:`,Object.keys(e));const o=e.outputDataSources||e.data;o&&console.log(`[ExB Chart ${t+1}] Output data trouv\xe9:`,typeof o)}}if(0===v.length&&o.series){console.log(`[ExB Chart ${t+1}] Extraction depuis config.series...`);(Array.isArray(o.series)?o.series:[o.series]).forEach(((e,t)=>{e.data&&Array.isArray(e.data)&&(b.push({name:e.name||e.label||`Serie ${t+1}`,data:e.data.map((e=>"number"==typeof e?e:(null==e?void 0:e.value)||0))}),0===t&&(v=e.data.map(((e,t)=>({label:e.label||e.name||y[t]||`Item ${t+1}`,value:"number"==typeof e?e:(null==e?void 0:e.value)||0,color:e.color||x[t%x.length]})))))}))}0===y.length&&o.categories&&(y=o.categories),0===y.length&&(null===(g=o.xAxis)||void 0===g?void 0:g.data)&&(y=o.xAxis.data)}}const A=v.length>0||b.length>0,B=C&&$&&E;return A||B?(!A&&B&&(console.log(`[ExB Chart ${t+1}] \u2713 Pas de donn\xe9es locales, mais layer_url disponible pour query serveur`),console.log(`[ExB Chart ${t+1}]   \u2192 layerUrl: ${C}`),console.log(`[ExB Chart ${t+1}]   \u2192 categoryField: ${$}`),console.log(`[ExB Chart ${t+1}]   \u2192 valueField: ${E}`)),console.log(`[ExB Chart ${t+1}] \u2713 Extraction r\xe9ussie: type=${h}, data=${v.length}, series=${b.length}, canQueryServer=${B}`),{chartType:h,title:f,description:w,data:v,series:b,categories:y,colors:x,xAxisLabel:"",yAxisLabel:"",layerUrl:C,categoryField:$,valueField:E}):(console.log(`[ExB Chart ${t+1}] Aucune donn\xe9e ET pas de layer_url/champs pour query serveur`),null)}))}function S(e){if(!e)return"unknown";const t={bar:"bar",column:"bar",barSeries:"bar",line:"line",lineSeries:"line",pie:"pie",pieSeries:"pie",donut:"donut",doughnut:"donut",area:"area",scatter:"scatter",histogram:"bar",serial:"bar"};return t[e.toLowerCase()]||t[e]||"unknown"}function C(e,t,o){return d(this,void 0,void 0,(function*(){var l;let r="",a="none";console.log(`[Capture Chart ${o+1}] D\xe9but de la capture...`),console.log(`[Capture Chart ${o+1}] Element: ${e.tagName}, classes: ${e.className}`);let n=e,i=e.parentElement;for(;i&&!i.hasAttribute("data-widgetid");)i=i.parentElement;i&&i.hasAttribute("data-widgetid")&&(n=i,console.log(`[Capture Chart ${o+1}] Remont\xe9e au parent: ${n.tagName}`));let s=null;s=yield x(n,o);const c=s&&s.layerUrl&&s.categoryField&&s.valueField;s&&0!==s.data.length||c||(s=function(e,t){var o,l,r,a,n,i,s,d,c,u;console.log(`[Chart Config ${t+1}] Extraction de la configuration...`);let p="unknown",g=[],h="",v=[],f=[],m=[];const w=e.querySelector('.chart-title, .widget-header, h3, h4, [class*="title"]');h=null!==(l=null===(o=null==w?void 0:w.textContent)||void 0===o?void 0:o.trim())&&void 0!==l?l:`Graphique ${t+1}`;try{const o=e.querySelector("canvas");if(o){o.__bindbindBindBindBindBindbind__bindBindBindBindBindbindBindbindBindbindBindbindBindbind||o._bindBindBindbind__bindBindBindBindBindBindbindBindbindBindbindBindbindBindbindBindbindBindbind||o.__bindBindBindBindBindBindbindBindbindBindbindBindbindBindbindBindbindBindbindBindbindBind||o.__bindBindBindBindBindBindbindBindbindBindbindBindbindBindbindBindbindBindbindBchBindBindbindBindbindBindbindBindbindbindBindbindBindbindBind_bindBindBind;const e=window.echarts;if(null==e?void 0:e.getInstanceByDom){const l=e.getInstanceByDom(o);if(null==l?void 0:l.getOption){const e=l.getOption();if(console.log(`[Chart Config ${t+1}] ECharts option trouv\xe9e:`,Object.keys(e)),null===(a=null===(r=e.series)||void 0===r?void 0:r[0])||void 0===a?void 0:a.type){p={bar:"bar",line:"line",pie:"pie",scatter:"scatter",area:"area",radar:"unknown",gauge:"unknown",funnel:"unknown"}[e.series[0].type]||"unknown"}(null===(i=null===(n=e.xAxis)||void 0===n?void 0:n[0])||void 0===i?void 0:i.data)&&(f=e.xAxis[0].data),e.series&&(v=e.series.map((e=>({name:e.name||"",data:e.data||[]}))),f.length>0&&v.length>0&&(g=f.map(((e,t)=>({label:String(e),value:Number(v[0].data[t])||0}))))),(null===(d=null===(s=e.series)||void 0===s?void 0:s[0])||void 0===d?void 0:d.data)&&"pie"===p&&(g=e.series[0].data.map((e=>({label:e.name||"",value:Number(e.value)||0})))),e.color&&(m=e.color),console.log(`[Chart Config ${t+1}] ECharts: type=${p}, data=${g.length} points`)}}}}catch(e){console.log(`[Chart Config ${t+1}] Erreur ECharts:`,e)}if(0===g.length)try{const o=e.querySelector("canvas");if(o){const e=o.$chartjs||o.chart;if(null==e?void 0:e.config){const o=e.config;console.log(`[Chart Config ${t+1}] Chart.js config trouv\xe9e`),p={bar:"bar",horizontalBar:"bar",line:"line",pie:"pie",doughnut:"donut",scatter:"scatter",bubble:"scatter",polarArea:"pie",radar:"unknown"}[o.type]||"unknown",(null===(c=o.data)||void 0===c?void 0:c.labels)&&(f=o.data.labels),(null===(u=o.data)||void 0===u?void 0:u.datasets)&&(v=o.data.datasets.map((e=>({name:e.label||"",data:e.data||[]}))),f.length>0&&v.length>0&&(g=f.map(((e,t)=>{var l,r;return{label:String(e),value:Number(v[0].data[t])||0,color:null===(r=null===(l=o.data.datasets[0])||void 0===l?void 0:l.backgroundColor)||void 0===r?void 0:r[t]}})))),console.log(`[Chart Config ${t+1}] Chart.js: type=${p}, data=${g.length} points`)}}}catch(e){console.log(`[Chart Config ${t+1}] Erreur Chart.js:`,e)}if(0===g.length)try{const o=e.querySelector("svg");if(o){console.log(`[Chart Config ${t+1}] Extraction depuis SVG...`);const e=o.querySelectorAll('rect[class*="bar"], rect[height]'),l=o.querySelectorAll('path[class*="line"], path[d*="L"]'),r=o.querySelectorAll('path[class*="slice"], path[class*="arc"]'),a=o.querySelectorAll('circle[class*="point"], circle[r]');r.length>2?(p="pie",o.querySelectorAll('text[class*="label"], tspan').forEach(((e,t)=>{var o;const l=(null===(o=e.textContent)||void 0===o?void 0:o.trim())||"",r=l.match(/[\d.,]+/);r&&g.length>0?g[g.length-1].value=parseFloat(r[0].replace(",",".")):l&&!l.match(/^[\d.,]+$/)&&g.push({label:l,value:0})}))):e.length>2?(p="bar",e.forEach(((e,t)=>{const o=parseFloat(e.getAttribute("height")||"0");o>0&&g.push({label:`Item ${t+1}`,value:o})}))):l.length>0&&a.length>2?p="scatter":l.length>0&&(p="line");const n=o.querySelectorAll('.x-axis text, [class*="axis"] text, .tick text');n.length>0&&(f=Array.from(n).map((e=>{var t;return(null===(t=e.textContent)||void 0===t?void 0:t.trim())||""})),f.length===g.length&&(g=g.map(((e,t)=>Object.assign(Object.assign({},e),{label:f[t]}))))),console.log(`[Chart Config ${t+1}] SVG: type=${p}, data=${g.length} points`)}}catch(e){console.log(`[Chart Config ${t+1}] Erreur SVG:`,e)}if(0===g.length)try{e.querySelectorAll('.legend-item, [class*="legend"] span, [class*="label"]').forEach((e=>{var t;const o=(null===(t=e.textContent)||void 0===t?void 0:t.trim())||"",l=o.match(/([\d.,]+)/);if(l){const e=o.replace(l[0],"").trim();g.push({label:e||"Valeur",value:parseFloat(l[0].replace(",","."))})}})),g.length>0&&(p="bar",console.log(`[Chart Config ${t+1}] DOM fallback: ${g.length} points`))}catch(e){console.log(`[Chart Config ${t+1}] Erreur DOM fallback:`,e)}return 0===g.length&&0===v.length?(console.log(`[Chart Config ${t+1}] Aucune donn\xe9e extractible`),null):{chartType:p,title:h,data:g,series:v,categories:f,colors:m,xAxisLabel:"",yAxisLabel:""}}(n,o));const u=!0===t.skipChartScreenshots||Boolean(c),p=s&&(s.data.length>0||c);if(c&&s&&0===s.data.length&&console.log(`[Capture Chart ${o+1}] \u2713 Mode query-serveur (layer_url: ${s.layerUrl})`),u&&p)console.log(`[Capture Chart ${o+1}] \u2713 Mode config-only (screenshot skip)`);else{try{const e=n.querySelector("canvas");null!=e&&(console.log(`[Capture Chart ${o+1}] Canvas trouv\xe9: ${e.width}x${e.height}`),r=e.toDataURL("image/png"),a="canvas",console.log(`[Capture Chart ${o+1}] \u2713 canvas.toDataURL: ${r.length} caract\xe8res`))}catch(e){console.log(`[Capture Chart ${o+1}] Erreur canvas:`,e)}if(""===r||r.length<5e3)try{const e=n.querySelector("svg");if(null!=e){const l=e.getBoundingClientRect();console.log(`[Capture Chart ${o+1}] SVG trouv\xe9: ${l.width}x${l.height}`),l.width>=100&&l.height>=100?(r=yield function(e,t){return d(this,void 0,void 0,(function*(){return yield new Promise(((o,l)=>{const r=(new XMLSerializer).serializeToString(e),a=new Blob([r],{type:"image/svg+xml;charset=utf-8"}),n=URL.createObjectURL(a),i=new Image;i.onload=()=>{const e=document.createElement("canvas"),l=Math.min(i.width*t.scale,t.maxWidth),r=i.height*(l/i.width);e.width=l,e.height=r;const a=e.getContext("2d");null!=a&&(a.fillStyle="#ffffff",a.fillRect(0,0,l,r),a.drawImage(i,0,0,l,r)),URL.revokeObjectURL(n),o(e.toDataURL("image/png"))},i.onerror=()=>{URL.revokeObjectURL(n),l(new Error("SVG conversion \xe9chou\xe9e"))},i.src=n}))}))}(e,t),a="svg",console.log(`[Capture Chart ${o+1}] \u2713 SVG converti: ${r.length} caract\xe8res`)):console.log(`[Capture Chart ${o+1}] \u26a0\ufe0f SVG trop petit (ic\xf4ne), ignor\xe9`)}}catch(e){console.log(`[Capture Chart ${o+1}] Erreur SVG:`,e)}if((""===r||r.length<5e3)&&!p)try{console.log(`[Capture Chart ${o+1}] html2canvas sur ${n.tagName}...`);const e=n.getBoundingClientRect(),l=Math.max(e.width,300),i=Math.max(e.height,200),s=yield h();r=(yield s(n,{scale:t.scale,width:l,height:i,useCORS:!0,allowTaint:!0,logging:!1,backgroundColor:"#ffffff"})).toDataURL("image/png"),a="html2canvas",console.log(`[Capture Chart ${o+1}] \u2713 html2canvas: ${r.length} caract\xe8res`)}catch(e){console.log(`[Capture Chart ${o+1}] Erreur html2canvas:`,e)}}const g=n.querySelector('.chart-title, .widget-header, h3, h4, [class*="title"]'),v=(null==s?void 0:s.title)||(null===(l=null==g?void 0:g.textContent)||void 0===l?void 0:l.trim())||`Graphique ${o+1}`;let f="image";return p&&(f=r?"both":"config"),console.log(`[Capture Chart ${o+1}] \u2550\u2550\u2550 R\xc9SULTAT \u2550\u2550\u2550`),console.log(`[Capture Chart ${o+1}]   Titre: "${v}"`),console.log(`[Capture Chart ${o+1}]   Mode: ${f}`),console.log(`[Capture Chart ${o+1}]   Config: ${p?`type=${null==s?void 0:s.chartType}, ${null==s?void 0:s.data.length} points`:"non"}`),(null==s?void 0:s.layerUrl)&&(console.log(`[Capture Chart ${o+1}]   LayerUrl: ${s.layerUrl}`),console.log(`[Capture Chart ${o+1}]   CategoryField: ${s.categoryField}`),console.log(`[Capture Chart ${o+1}]   ValueField: ${s.valueField}`)),console.log(`[Capture Chart ${o+1}]   Image: ${r?`${r.length} chars (${a})`:"non"}`),{image:r||void 0,title:v,config:s||void 0,mode:f}}))}function $(t,o){var l,n,i,s,d,c,u,p,g,h,v,f,m,w,b,y,x,S,C,$,E,j,D;console.log(`[Capture Table ${o+1}] Extraction des donn\xe9es...`),console.log(`[Capture Table ${o+1}] Element: ${t.tagName}, classes: ${t.className}`);let k=[],A=[],B=`Tableau ${o+1}`;const I=t.querySelector("table");if(I){console.log(`[Capture Table ${o+1}] Table HTML trouv\xe9e`);const e=I.querySelectorAll("thead th, thead td");if(e.length>0)e.forEach((e=>{var t,o;k.push(null!==(o=null===(t=e.textContent)||void 0===t?void 0:t.trim())&&void 0!==o?o:"")}));else{const e=I.querySelector("tr");e&&e.querySelectorAll("th, td").forEach((e=>{var t,o;k.push(null!==(o=null===(t=e.textContent)||void 0===t?void 0:t.trim())&&void 0!==o?o:"")}))}const t=I.querySelectorAll("tbody tr");(t.length>0?t:I.querySelectorAll("tr")).forEach(((t,o)=>{if(0===e.length&&0===o)return;const l=[];t.querySelectorAll("td, th").forEach((e=>{var t,o;l.push(null!==(o=null===(t=e.textContent)||void 0===t?void 0:t.trim())&&void 0!==o?o:"")})),l.length>0&&A.push(l)}))}const M=["afficher la s\xe9lection","effacer la s\xe9lection","actualiser","afficher/masquer les colonnes","tri croissant","tri d\xe9croissant","show selection","clear selection","refresh","show/hide columns","sort ascending","sort descending","filter","zoom to","more","options","menu","fermer","close","annuler","cancel","ok","s\xe9lectionner tout","select all","d\xe9s\xe9lectionner","deselect"];function T(e){if(!e)return!0;const t=e.toLowerCase().trim();return!!M.some((e=>t===e||t.includes(e)))||(!!/tri (croissant|d\xe9croissant)/i.test(t)||(!!/sort (asc|desc)/i.test(t)||!!(t.length<=2||/^[\xd7x\-+]+$/.test(t))))}if(0===k.length||0===A.length){const e=t.querySelector('.esri-feature-table, .esri-table, [class*="feature-table"], [class*="esri-table"]'),l=(t.querySelector('.esri-feature-table__header, [class*="table-header"], thead')||t).querySelectorAll('th[data-field], th[data-column-id], [class*="column-header"]:not(button), [data-column-id]:not(button), [role="columnheader"], th[scope="col"]');if(l.length>0||e){console.log(`[Capture Table ${o+1}] Esri Feature Table d\xe9tect\xe9`),l.length>0&&(k=[],l.forEach((e=>{var t,o;let l=e.getAttribute("data-field")||e.getAttribute("data-column-id")||e.getAttribute("data-column-name")||e.getAttribute("aria-label");l||(l=(null===(t=e.querySelector(".header-text, .column-name"))||void 0===t?void 0:t.textContent)||e.textContent,l=null==l?void 0:l.replace(/Tri (croissant|d\xe9croissant)/gi,"").trim()),l=null!==(o=null==l?void 0:l.trim())&&void 0!==o?o:"",l&&l.length<50&&!k.includes(l)&&!T(l)&&k.push(l)})),console.log(`[Capture Table ${o+1}] Esri Table headers: ${k.join(", ")}`));const e=t.querySelectorAll('.esri-feature-table__body tr, .table-body-row, [class*="table-row"]:not([class*="header"]), tr[data-objectid], tr[data-row-index]');e.length>0&&(A=[],e.forEach((e=>{const t=[];e.querySelectorAll('td, [class*="table-cell"], [class*="cell-content"]').forEach((e=>{var o,l;const r=null!==(l=null===(o=e.textContent)||void 0===o?void 0:o.trim())&&void 0!==l?l:"";r.length<200&&t.push(r)})),t.length>0&&t.some((e=>""!==e))&&A.push(t)})),console.log(`[Capture Table ${o+1}] Esri Table rows: ${A.length}`))}}if(0===k.length||0===A.length){const e=t.querySelector(".ag-root, .ag-root-wrapper, [class*='ag-theme']");if(e){console.log(`[Capture Table ${o+1}] AG-Grid d\xe9tect\xe9`);const t=e.querySelectorAll(".ag-header-cell, .ag-header-cell-label");t.length>0&&(k=[],t.forEach((e=>{var t,o;const l=null!==(o=null===(t=e.textContent)||void 0===t?void 0:t.trim())&&void 0!==o?o:"";l&&!k.includes(l)&&k.push(l)})),console.log(`[Capture Table ${o+1}] AG-Grid headers: ${k.join(", ")}`));const l=e.querySelectorAll(".ag-row, [role='row']");A=[],l.forEach((e=>{if(e.classList.contains("ag-header-row"))return;const t=[];e.querySelectorAll(".ag-cell, [role='gridcell'], [role='cell']").forEach((e=>{var o,l;const r=null!==(l=null===(o=e.textContent)||void 0===o?void 0:o.trim())&&void 0!==l?l:"";t.push(r)})),t.length>0&&t.some((e=>""!==e))&&A.push(t)})),console.log(`[Capture Table ${o+1}] AG-Grid rows: ${A.length}`)}}if(0===k.length||0===A.length){const e=t.querySelector('[role="grid"], [role="table"]');if(e){console.log(`[Capture Table ${o+1}] Grille ARIA d\xe9tect\xe9e`);const t=e.querySelectorAll('[role="columnheader"]');t.length>0&&(k=[],t.forEach((e=>{var t,o;k.push(null!==(o=null===(t=e.textContent)||void 0===t?void 0:t.trim())&&void 0!==o?o:"")})));const l=e.querySelectorAll('[role="row"]');A=[],l.forEach(((e,o)=>{if(0===o&&t.length>0)return;const l=[];e.querySelectorAll('[role="gridcell"], [role="cell"]').forEach((e=>{var t,o;l.push(null!==(o=null===(t=e.textContent)||void 0===t?void 0:t.trim())&&void 0!==o?o:"")})),l.length>0&&A.push(l)}))}}if(0===k.length||0===A.length){console.log(`[Capture Table ${o+1}] Scan intelligent du DOM...`);const e=t.querySelectorAll("[data-field], [data-column], [data-column-id], [data-column-name]"),l=[];if(e.forEach((e=>{const t=e.getAttribute("data-field")||e.getAttribute("data-column")||e.getAttribute("data-column-id")||e.getAttribute("data-column-name");t&&t.length>0&&t.length<50&&(l.includes(t)||T(t)||l.push(t))})),l.length<2){t.querySelectorAll('[role="columnheader"], th, [class*="column-header"]:not(button)').forEach((e=>{var t;let o=(null===(t=e.textContent)||void 0===t?void 0:t.trim())||"";o=o.replace(/Tri (croissant|d\xe9croissant)/gi,"").trim(),o&&o.length>2&&o.length<50&&!l.includes(o)&&!T(o)&&l.push(o)}))}l.length>=2&&(k=l,console.log(`[Capture Table ${o+1}] Headers trouv\xe9s via scan: ${k.join(", ")}`));const r=t.querySelectorAll('tr, [class*="row"]:not([class*="header"]), [class*="record"], [class*="item"]');if(r.length>1&&0===A.length&&(A=[],r.forEach(((e,t)=>{if(e.classList.toString().includes("header"))return;const o=[];e.querySelectorAll('td, [class*="cell"], [class*="value"], span:not(:empty)').forEach((e=>{var t,l;const r=null!==(l=null===(t=e.textContent)||void 0===t?void 0:t.trim())&&void 0!==l?l:"";r&&r.length<150&&r.length>0&&(0!==o.length&&o[o.length-1]===r||o.push(r))})),o.length>=2&&A.push(o)}))),0===A.length){const e=t.querySelectorAll('[class*="row"], [class*="item"], [class*="record"]');e.length>2&&(console.log(`[Capture Table ${o+1}] Structure div r\xe9p\xe9titive: ${e.length} \xe9l\xe9ments`),A=[],e.forEach((e=>{const t=[];e.querySelectorAll("span, div, p, label").forEach((e=>{var o,l;const r=null!==(l=null===(o=e.textContent)||void 0===o?void 0:o.trim())&&void 0!==l?l:"";r&&r.length<100&&r.length>0&&(0!==t.length&&t[t.length-1]===r||t.push(r))})),t.length>0&&A.push(t)})))}if(A.length>0&&0===k.length){const e=Math.max(...A.map((e=>e.length)));k=Array.from({length:e},((e,t)=>`Colonne ${t+1}`)),console.log(`[Capture Table ${o+1}] Headers g\xe9n\xe9riques g\xe9n\xe9r\xe9s`)}}const _=t.querySelector('.widget-header, .widget-title, h3, h4, [class*="title"], [class*="header-text"]');let N,L,q,P;_&&(B=(null===(l=_.textContent)||void 0===l?void 0:l.trim())||B);const F=t.getAttribute("data-widgetid")||(null===(n=t.closest("[data-widgetid]"))||void 0===n?void 0:n.getAttribute("data-widgetid"));if(F){console.log(`[Capture Table ${o+1}] Widget ID: ${F}`),function(t){var o,l,r,a,n,i,s,d,c,u,p,g,h;try{const v=(0,e.getAppStore)().getState(),f=(null===(o=null==v?void 0:v.appStateInBuilder)||void 0===o?void 0:o.appConfig)||(null==v?void 0:v.appConfig);if(!f)return void console.log("[DEBUG] AppConfig non trouv\xe9");const m=null===(l=f.widgets)||void 0===l?void 0:l[t];if(!m)return void console.log(`[DEBUG] Widget ${t} non trouv\xe9`);console.log("\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550"),console.log(`[DEBUG TABLE] Configuration compl\xe8te du widget: ${t}`),console.log("\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550");const w=m;if(console.log("[DEBUG TABLE] Widget Config keys:",Object.keys(w)),console.log("[DEBUG TABLE] Widget Config.config keys:",Object.keys(w.config||{})),console.log("[DEBUG TABLE] \u2550\u2550\u2550 COLONNES \u2550\u2550\u2550"),null===(r=w.config)||void 0===r?void 0:r.layersConfig){console.log("[DEBUG TABLE] layersConfig trouv\xe9, cl\xe9s:",Object.keys(w.config.layersConfig));for(const[e,t]of Object.entries(w.config.layersConfig))if(console.log(`[DEBUG TABLE] layersConfig[${e}]:`,JSON.stringify(t,null,2)),null==t?void 0:t.tableFields){console.log(`[DEBUG TABLE] -> tableFields: ${t.tableFields.length} champs`);const e=t.tableFields.filter((e=>!0===e.visible)).map((e=>e.jimuName||e.name));console.log(`[DEBUG TABLE] -> Colonnes visibles: ${e.join(", ")}`)}}(null===(a=w.config)||void 0===a?void 0:a.tableFields)&&console.log("[DEBUG TABLE] tableFields:",JSON.stringify(w.config.tableFields,null,2)),(null===(n=w.config)||void 0===n?void 0:n.columns)&&console.log("[DEBUG TABLE] columns:",JSON.stringify(w.config.columns,null,2)),(null===(i=w.config)||void 0===i?void 0:i.columnsConfig)&&console.log("[DEBUG TABLE] columnsConfig:",JSON.stringify(w.config.columnsConfig,null,2)),(null===(s=w.config)||void 0===s?void 0:s.visibleFields)&&console.log("[DEBUG TABLE] visibleFields:",w.config.visibleFields),(null===(d=w.config)||void 0===d?void 0:d.displayFields)&&console.log("[DEBUG TABLE] displayFields:",w.config.displayFields),console.log("[DEBUG TABLE] Widget Config FULL:",JSON.stringify(m,null,2));const b=m.useDataSources||[];console.log("[DEBUG TABLE] \u2550\u2550\u2550 USE DATA SOURCES \u2550\u2550\u2550");for(const t of b){const o=t.dataSourceId||t.id;console.log(`[DEBUG TABLE] DataSource utilis\xe9: ${o}`),console.log("[DEBUG TABLE] UseDataSource entry:",JSON.stringify(t,null,2)),t.fields&&console.log("[DEBUG TABLE] useDataSources.fields:",t.fields),t.useFieldsInDataSource&&console.log("[DEBUG TABLE] useFieldsInDataSource:",t.useFieldsInDataSource);const l=o.split("-");let r=o,a=null;l.length>=2&&l[0].startsWith("dataSource_")&&(r=l[0],a=l.slice(1).join("-"),console.log(`[DEBUG TABLE] DataSource composite: parent=${r}, viewId=${a}`));const n=null===(c=f.dataSources)||void 0===c?void 0:c[r];n&&(console.log(`[DEBUG TABLE] Parent DataSource ${r} config:`,JSON.stringify(n,null,2)),n.dataViews&&(console.log("[DEBUG TABLE] DataViews disponibles:",Object.keys(n.dataViews)),a&&n.dataViews[a]&&console.log(`[DEBUG TABLE] DataView ${a} config:`,JSON.stringify(n.dataViews[a],null,2))));const i=e.DataSourceManager.getInstance().getDataSource(o);if(i){const e=i;console.log(`[DEBUG TABLE] DataSource ${o} runtime props:`,Object.keys(e)),console.log(`[DEBUG TABLE] DataSource ${o} runtime info:`,{id:e.id,type:e.type,url:e.url,currentQuery:e.currentQuery,filter:e.filter,queryParams:e.queryParams}),"function"==typeof e.getCurrentQueryParams&&console.log("[DEBUG TABLE] getCurrentQueryParams():",e.getCurrentQueryParams()),"function"==typeof e.getQuery&&console.log("[DEBUG TABLE] getQuery():",e.getQuery()),"function"==typeof e.getRuntimeQueryParams&&console.log("[DEBUG TABLE] getRuntimeQueryParams():",e.getRuntimeQueryParams())}console.log("[DEBUG TABLE] \u2550\u2550\u2550 Redux State \u2550\u2550\u2550"),(null===(u=v.dataSourcesState)||void 0===u?void 0:u[o])&&console.log(`[DEBUG TABLE] dataSourcesState[${o}]:`,JSON.stringify(v.dataSourcesState[o],null,2)),(null===(p=v.dataSourcesState)||void 0===p?void 0:p[r])&&console.log(`[DEBUG TABLE] dataSourcesState[${r}]:`,JSON.stringify(v.dataSourcesState[r],null,2)),(null===(g=v.dataSourcesInfo)||void 0===g?void 0:g[o])&&console.log(`[DEBUG TABLE] dataSourcesInfo[${o}]:`,JSON.stringify(v.dataSourcesInfo[o],null,2))}console.log("[DEBUG TABLE] \u2550\u2550\u2550 Widgets Filter connect\xe9s \u2550\u2550\u2550");const y=f.widgets||{};for(const[e,t]of Object.entries(y)){const o=t;(null===(h=o.uri)||void 0===h?void 0:h.toLowerCase().includes("filter"))&&(console.log(`[DEBUG TABLE] Widget Filter trouv\xe9: ${e}`),console.log("[DEBUG TABLE] Filter config:",JSON.stringify(o.config,null,2)),console.log("[DEBUG TABLE] Filter useDataSources:",JSON.stringify(o.useDataSources,null,2)))}console.log("[DEBUG TABLE] \u2550\u2550\u2550 Message Configs \u2550\u2550\u2550"),f.messageConfigs&&console.log("[DEBUG TABLE] messageConfigs:",JSON.stringify(f.messageConfigs,null,2)),console.log("\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550")}catch(e){console.error("[DEBUG TABLE] Erreur:",e)}}(F);try{let e=null;const t=window._appStore||window.jimuStore||(null===(s=(i=window).getAppStore)||void 0===s?void 0:s.call(i));if(null==t?void 0:t.getState){const o=t.getState();e=(null===(d=null==o?void 0:o.appStateInBuilder)||void 0===d?void 0:d.appConfig)||(null==o?void 0:o.appConfig)}if(e||(e=window.__appState||(null===(c=window.jimuConfig)||void 0===c?void 0:c.appConfig)||(null===(u=window._builderState)||void 0===u?void 0:u.appConfig)),console.log(`[Capture Table ${o+1}] AppConfig trouv\xe9: ${!!e}`),e){const t=null===(p=null==e?void 0:e.widgets)||void 0===p?void 0:p[F];if(t){const l=t.useDataSources||[];if(console.log(`[Capture Table ${o+1}] UseDataSources: ${l.length}`),l.length>0){const t=l[0];if(P=t.dataSourceId||t.id,console.log(`[Capture Table ${o+1}] DataSource ID: ${P}`),P){const e=a(P);e&&(N=e,console.log(`[Capture Table ${o+1}] URL via DataSourceManager: ${N}`));const t=r(P,F);t&&"1=1"!==t&&(L=t,console.log(`[Capture Table ${o+1}] WHERE via DataSourceManager: ${L}`))}if(!N){const t=null==e?void 0:e.dataSources;if(t&&P){const e=t[P];e&&(N=e.url||e.portalUrl,void 0!==e.layerId&&N&&(N.match(/\/\d+$/)||(N=`${N}/${e.layerId}`)),console.log(`[Capture Table ${o+1}] URL via config: ${N}`))}}}if(!L){const e=(null===(g=t.config)||void 0===g?void 0:g.sqlExpression)||(null===(v=null===(h=t.config)||void 0===h?void 0:h.filter)||void 0===v?void 0:v.where)||(null===(m=null===(f=t.config)||void 0===f?void 0:f.filter)||void 0===m?void 0:m.sql);e&&(L="string"==typeof e?e:e.sql||e.clause,console.log(`[Capture Table ${o+1}] Where clause (from config): ${L}`))}console.log(`[Capture Table ${o+1}] Config keys:`,Object.keys(t.config||{}));let n=[];const i=new Set(["objectid","globalid","created_user","created_date","last_edited_user","last_edited_date","last_edited_date_","shape","shape_length","shape_area"]);if(P&&(null===(w=t.config)||void 0===w?void 0:w.layersConfig)){const e=t.config.layersConfig,r=null===(b=l[0])||void 0===b?void 0:b.mainDataSourceId;let a=[];Array.isArray(e)?(a=e,console.log(`[Capture Table ${o+1}] layersConfig est un tableau: ${a.length} \xe9l\xe9ments`)):"object"==typeof e&&(a=Object.values(e),console.log(`[Capture Table ${o+1}] layersConfig est un objet: ${a.length} entr\xe9es`));let s=null;for(const e of a){const t=(null===(y=null==e?void 0:e.useDataSource)||void 0===y?void 0:y.dataSourceId)||(null==e?void 0:e.id)||"",l=(null===(x=null==e?void 0:e.useDataSource)||void 0===x?void 0:x.mainDataSourceId)||"";if(t===P||l===r||t===P.replace(/-dataView_\w+$/,"")||l===P.replace(/-dataView_\w+$/,"")){s=e,console.log(`[Capture Table ${o+1}] \xc9l\xe9ment layersConfig trouv\xe9 via useDataSource.dataSourceId: ${t}`);break}}if(s||1!==a.length||(s=a[0],console.log(`[Capture Table ${o+1}] Utilisation du premier \xe9l\xe9ment layersConfig (seul disponible)`)),s){if(s.tableFields&&Array.isArray(s.tableFields)){const e=s.tableFields;n=e.filter((e=>!1!==e.visible)).map((e=>e.jimuName||e.name||e.fieldName)).filter((e=>e&&!i.has(e.toLowerCase()))),console.log(`[Capture Table ${o+1}] Colonnes via tableFields (${e.length}\u2192${n.length} visibles): ${n.join(", ")}`)}if(0===n.length&&s.allFields&&Array.isArray(s.allFields)){const e=s.allFields;n=e.filter((e=>!1!==e.visible)).map((e=>e.jimuName||e.name||e.fieldName)).filter((e=>e&&!i.has(e.toLowerCase()))),console.log(`[Capture Table ${o+1}] Colonnes via allFields (${e.length}\u2192${n.length} apr\xe8s filtre syst\xe8me): ${n.join(", ")}`)}}}if(0===n.length&&(null===(S=t.config)||void 0===S?void 0:S.tableFields)&&Array.isArray(t.config.tableFields)){const e=t.config.tableFields;console.log(`[Capture Table ${o+1}] config.tableFields trouv\xe9s: ${e.length}`),n=e.filter((e=>!0===e.visible)).map((e=>e.jimuName||e.name||e.fieldName)).filter(Boolean),console.log(`[Capture Table ${o+1}] Colonnes visibles (config.tableFields): ${n.join(", ")}`)}if(0===n.length&&(null===(C=t.config)||void 0===C?void 0:C.columnsConfig)){const e=t.config.columnsConfig;console.log(`[Capture Table ${o+1}] columnsConfig:`,JSON.stringify(e)),n=Object.entries(e).filter((([e,t])=>!1!==t.visible)).map((([e,t])=>e))}if(0===n.length&&(null===($=t.config)||void 0===$?void 0:$.columns)&&Array.isArray(t.config.columns)&&(n=t.config.columns.filter((e=>!1!==e.visible)).map((e=>e.name||e.fieldName||e.jimuName)).filter(Boolean)),0===n.length&&(n=(null===(E=t.config)||void 0===E?void 0:E.visibleFields)||(null===(j=t.config)||void 0===j?void 0:j.displayFields)||[]),0===n.length&&l.length>0){const e=l[0].fields;e&&Array.isArray(e)&&(n=e,console.log(`[Capture Table ${o+1}] Champs depuis useDataSources.fields: ${n.join(", ")}`))}n.length>0?(q=n.join(","),console.log(`[Capture Table ${o+1}] Out fields FINAL: ${q}`)):console.log(`[Capture Table ${o+1}] \u26a0\ufe0f Aucune config de colonnes trouv\xe9e`)}}}catch(e){console.warn(`[Capture Table ${o+1}] Erreur extraction DataSource:`,e)}}if(!N){const e=t.getAttribute("data-layer-url")||t.getAttribute("data-service-url")||(null===(D=t.querySelector("[data-layer-url]"))||void 0===D?void 0:D.getAttribute("data-layer-url"));e&&(N=e,console.log(`[Capture Table ${o+1}] Layer URL (from DOM): ${N}`))}return console.log(`[Capture Table ${o+1}] R\xe9sultat: ${k.length} colonnes, ${A.length} lignes`),console.log(`[Capture Table ${o+1}] Headers: ${k.slice(0,5).join(" | ")}${k.length>5?"...":""}`),N&&console.log(`[Capture Table ${o+1}] Mode: Query Feature Layer disponible`),0===k.length&&0===A.length?(console.log(`[Capture Table ${o+1}] Aucune donn\xe9e extraite`),null):(q||(q="*",console.log(`[Capture Table ${o+1}] outFields fallback \u2192 "*" (aucune config de colonnes trouv\xe9e)`)),{title:B,headers:k,rows:A,layerUrl:N,whereClause:L,outFields:q,dataSourceId:P,widgetId:null!=F?F:void 0})}function E(e){var t,o,l,r,a,n,i,s;const d=e.querySelector('.indicator-value, .number-value, [class*="value"], [class*="number"]');if(null==d)return null;const c=null!==(o=null===(t=d.textContent)||void 0===t?void 0:t.trim())&&void 0!==o?o:"";if(""===c)return null;const u=e.querySelector('.indicator-title, .widget-header, [class*="title"], [class*="label"]'),p=null!==(r=null===(l=null==u?void 0:u.textContent)||void 0===l?void 0:l.trim())&&void 0!==r?r:"Indicateur",g=e.querySelector('.indicator-trend, [class*="trend"], [class*="change"]'),h=null!==(n=null===(a=null==g?void 0:g.textContent)||void 0===a?void 0:a.trim())&&void 0!==n?n:"",v=e.querySelector('.indicator-unit, [class*="unit"], [class*="suffix"]');return{title:p,value:c,unite:null!==(s=null===(i=null==v?void 0:v.textContent)||void 0===i?void 0:i.trim())&&void 0!==s?s:"",trend:h}}function j(e,t,o){return d(this,void 0,void 0,(function*(){try{const l=yield h();return{data:(yield l(e,{scale:t.scale,useCORS:!0,logging:!1,backgroundColor:"#ffffff"})).toDataURL("image/png"),title:`Indicateur ${o+1}`,type:"indicator"}}catch(e){return null}}))}function D(e,t,o){return d(this,void 0,void 0,(function*(){var l,r;try{const a=yield h(),n=yield a(e,{scale:t.scale,useCORS:!0,allowTaint:!0,logging:!1,backgroundColor:"#ffffff"}),i=e.querySelector('.widget-header, h3, h4, [class*="title"]'),s=null!==(r=null===(l=null==i?void 0:i.textContent)||void 0===l?void 0:l.trim())&&void 0!==r?r:`Widget ${o+1}`;return{data:n.toDataURL("image/png"),title:s,type:"widget"}}catch(e){return null}}))}function k(e,t){return d(this,void 0,void 0,(function*(){var o,l,a,i,s,d,c,u,p,g,v,w,x,k,A,B,I,M,T,_,N,L,q,P,F,R,U,O,G,H,W,V,J,z,Q,K,Y,X,Z,ee,te,oe,le,re,ae,ne,ie,se,de;console.log("[Capture] \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550"),console.log("[Capture] D\xe9marrage de la capture..."),console.log("[Capture] Options:",JSON.stringify({scale:e.scale,maxWidth:e.maxWidth,selectionMode:e.selectionMode,selectedWidgetIds:e.selectedWidgetIds}));const ce={mapImages:[],chartImages:[],tableData:[],indicatorValues:[],indicatorScreenshots:[],otherWidgets:[],mapExtent:null,charts:[],maps:[]},ue="selected"===e.selectionMode&&(null===(o=e.selectedWidgetIds)||void 0===o?void 0:o.length)?e.selectedWidgetIds:void 0;console.log("[Capture] IDs s\xe9lectionn\xe9s:",ue);const pe=document.querySelectorAll("[data-widgetid], .jimu-widget");var ge;console.log("[Capture] Total \xe9l\xe9ments widget dans le DOM:",pe.length),pe.forEach((e=>{var t;const o=e.getAttribute("data-widgetid"),l=null===(t=e.className)||void 0===t?void 0:t.toString().substring(0,80),r=e.getBoundingClientRect();console.log(`[Capture]   DOM widget: id=${o}, class=${l}, size=${Math.round(r.width)}x${Math.round(r.height)}`)})),null==t||t("Chargement du moteur de capture...",5),yield h(),yield(ge=e.delayMs,new Promise((e=>setTimeout(e,ge)))),null==t||t("Capture des cartes...",15);const he=f("map",ue);console.log("[Capture] Cartes trouv\xe9es:",he.length);for(let t=0;t<he.length;t++)try{console.log(`[Capture]   Carte ${t+1}: tagName=${he[t].tagName}, id=${he[t].id||"none"}`);let o=null;try{o=yield y(he[t],t)}catch(e){console.warn(`[Capture]   \u26a0 Carte ${t+1} extractMapConfig erreur:`,e)}const r=Boolean((null==o?void 0:o.webMapId)||(null==o?void 0:o.layers)&&o.layers.length>0);let n={data:"",title:`Carte ${t+1}`,type:"map"},c=null!==(l=null==o?void 0:o.extent)&&void 0!==l?l:null;if(r)console.log(`[Capture]   \u2713 Carte ${t+1}: config serveur disponible (webMapId=${null!==(a=null==o?void 0:o.webMapId)&&void 0!==a?a:"non"}, layers=${null!==(s=null===(i=null==o?void 0:o.layers)||void 0===i?void 0:i.length)&&void 0!==s?s:0})`);else{console.log(`[Capture]   Carte ${t+1}: aucune config serveur, capture DOM en fallback`);try{const o=yield b(he[t],e,t);n=o.image,null!=o.extent&&(c=o.extent)}catch(e){console.warn(`[Capture]   \u26a0 Carte ${t+1} capture DOM \xe9chou\xe9e:`,e)}}const u={image:n.data,title:n.title||`Carte ${t+1}`,config:o||void 0,extent:c||void 0,mode:r?n.data?"both":"config":"image"};null===(d=ce.maps)||void 0===d||d.push(u),""!==n.data?(ce.mapImages.push(n),console.log(`[Capture]   \u2713 Carte ${t+1} captur\xe9e: image=${n.data.length} chars, config=${o?"oui":"non"}, mode=${u.mode}`)):r?console.log(`[Capture]   \u2713 Carte ${t+1}: config uniquement (r\xe9g\xe9n\xe9ration serveur possible)`):console.log(`[Capture]   \u2717 Carte ${t+1} \xe9chec (ni image ni config)`),null!=c&&null==ce.mapExtent&&(ce.mapExtent=c)}catch(e){console.error(`[Capture]   \u2717 Carte ${t+1} erreur fatale:`,e)}null==t||t("Capture des graphiques...",35);const ve=f("chart",ue);console.log("[Capture] Graphiques trouv\xe9s:",ve.length);for(let t=0;t<ve.length;t++)try{console.log(`[Capture]   Graphique ${t+1}: tagName=${ve[t].tagName}, id=${ve[t].id||"none"}`);const o=yield C(ve[t],e,t),l=!!o.image&&o.image.length>1e3,r=!(!(null===(c=o.config)||void 0===c?void 0:c.layerUrl)||!(null===(u=o.config)||void 0===u?void 0:u.categoryField)),a=(null!==(v=null===(g=null===(p=o.config)||void 0===p?void 0:p.data)||void 0===g?void 0:g.length)&&void 0!==v?v:0)>0;l||r||a?(null===(w=ce.charts)||void 0===w||w.push(o),l?(ce.chartImages.push({data:o.image,title:o.title,type:"chart"}),console.log(`[Capture]   \u2713 Graphique ${t+1} captur\xe9: image=${o.image.length} chars, config=${o.config?"oui":"non"}, mode=${o.mode}`)):o.config&&(ce.chartImages.push({data:"",title:o.title,type:"chart"}),console.log(`[Capture]   \u2713 Graphique ${t+1}: config uniquement (sera r\xe9g\xe9n\xe9r\xe9 serveur), type=${o.config.chartType}`))):console.log(`[Capture]   \u2717 Graphique ${t+1} ignor\xe9 (ni image valide, ni config serveur, ni donn\xe9es)`)}catch(e){console.error(`[Capture]   \u2717 Graphique ${t+1} erreur fatale:`,e)}const fe=null===(x=ce.charts)||void 0===x?void 0:x.some((e=>{var t,o;return(null===(t=e.config)||void 0===t?void 0:t.layerUrl)&&(null===(o=e.config)||void 0===o?void 0:o.categoryField)}));if(!fe){ce.charts&&ce.charts.length>0&&(console.log(`[Capture] R\xe9initialisation de result.charts (${ce.charts.length} entr\xe9es sans config serveur valide)`),ce.charts=[],ce.chartImages=[]),console.log("[Capture] Aucun graphique DOM valide \u2192 fallback AppConfig");try{const t=window._appStore||window.jimuStore||(null===(A=(k=window).getAppStore)||void 0===A?void 0:A.call(k)),o=null===(B=null==t?void 0:t.getState)||void 0===B?void 0:B.call(t),l=(null===(I=null==o?void 0:o.appStateInBuilder)||void 0===I?void 0:I.appConfig)||(null==o?void 0:o.appConfig);if(null==l?void 0:l.widgets){for(const[t,o]of Object.entries(l.widgets)){const a=o;if(!((null==a?void 0:a.uri)||"").toLowerCase().includes("chart"))continue;if(null!=ue&&!ue.includes(t)){console.log(`[Capture]   Graphique AppConfig '${t}' ignor\xe9 (non s\xe9lectionn\xe9 par l'utilisateur)`);continue}const n=(null===(M=null==a?void 0:a.config)||void 0===M?void 0:M.webChart)||{},i=(n.series||[])[0]||{},s=i.type||n.type||"bar",d=i.x||i.xField||i.categoryField||"",c=i.y||i.yField||i.valueField||"";let u="",p="";const g=(null==a?void 0:a.useDataSources)||[];for(const e of g){const t=(null==e?void 0:e.dataSourceId)||(null==e?void 0:e.id);if(!t)continue;const o=(l.dataSources||{})[t];if(null==o?void 0:o.url){u=o.url,void 0===o.layerId||/\/\d+$/.test(u)||(u+=`/${o.layerId}`);break}const r=null==e?void 0:e.rootDataSourceId,a=(null==e?void 0:e.mainDataSourceId)||t.replace(/-dataView_\w+$/,"");if(r&&a){const t=(l.dataSources||{})[r];if(null==t?void 0:t.childDataSourceJsons){const o=a.startsWith(r+"-")?a.slice(r.length+1):a,l=t.childDataSourceJsons[o];if(null==l?void 0:l.url){u=l.url,void 0===l.layerId||/\/\d+$/.test(u)||(u+=`/${l.layerId}`);const t=null==e?void 0:e.dataViewId;t&&(null===(N=null===(_=null===(T=l.dataViews)||void 0===T?void 0:T[t])||void 0===_?void 0:_.where)||void 0===N?void 0:N.sql)?p=l.dataViews[t].where.sql:(null===(q=null===(L=l.query)||void 0===L?void 0:L.where)||void 0===q?void 0:q.sql)&&(p=l.query.where.sql),console.log(`[Capture]   layerUrl r\xe9solu via childDataSourceJsons: ${u.slice(0,80)}`),p&&console.log(`[Capture]   whereClause: ${p.slice(0,80)}`);break}}}}const h=(null===(P=g[0])||void 0===P?void 0:P.dataSourceId)||(null===(F=g[0])||void 0===F?void 0:F.id);let v=h?r(h,t):"";if(console.log(`[Capture]   [Chart WHERE] dsId=${h} runtimeWhere=${(v||"").slice(0,100)}`),(!v||"1=1"===v)&&(v=p||"",p&&console.log(`[Capture]   [Chart WHERE] fallback dataView: ${p.slice(0,80)}`),h&&(null==l?void 0:l.widgets)))for(const[,e]of Object.entries(l.widgets)){const t=e;if(((null==t?void 0:t.uri)||"").toLowerCase().includes("filter"))for(const e of(null===(R=null==t?void 0:t.config)||void 0===R?void 0:R.filterItems)||[]){if(!((null==e?void 0:e.useDataSources)||[]).find((e=>(null==e?void 0:e.dataSourceId)===h)))continue;const t=(null===(U=null==e?void 0:e.sqlExprObj)||void 0===U?void 0:U.sql)||(null===(G=null===(O=((null==e?void 0:e.sqlExprObjForGroup)||[]).find((e=>(null==e?void 0:e.dataSourceId)===h&&(null==e?void 0:e.clause))))||void 0===O?void 0:O.clause)||void 0===G?void 0:G.sql)||"";t&&"1=1"!==t&&(v=v?`(${v}) AND (${t})`:t,console.log(`[Capture]   [Chart WHERE] filtre widget statique: ${t.slice(0,100)}`));break}}const f=(null===(W=null===(H=null==n?void 0:n.dataSet)||void 0===H?void 0:H.query)||void 0===W?void 0:W.where)||(null===(V=null==n?void 0:n.query)||void 0===V?void 0:V.where)||(null===(z=null===(J=null==a?void 0:a.config)||void 0===J?void 0:J.filter)||void 0===z?void 0:z.where)||(null===(K=null===(Q=null==a?void 0:a.config)||void 0===Q?void 0:Q.filter)||void 0===K?void 0:K.sql)||(null===(X=null===(Y=null==a?void 0:a.config)||void 0===Y?void 0:Y.sqlExpression)||void 0===X?void 0:X.sql)||(null===(Z=null==a?void 0:a.config)||void 0===Z?void 0:Z.sqlExpression)||"";f&&console.log(`[Capture]   [Chart WHERE] chartWhere: ${f.slice(0,80)}`);const m=[];v&&"1=1"!==v&&m.push(v),f&&"1=1"!==f&&!(null==v?void 0:v.includes(f))&&m.push(f);const w=m.length>0?m.join(" AND "):void 0;console.log(`[Capture]   [Chart WHERE] FINAL: ${(w||"1=1").slice(0,120)}`);const b=(null===(te=null===(ee=null==n?void 0:n.title)||void 0===ee?void 0:ee.content)||void 0===te?void 0:te.text)||(null===(oe=null==n?void 0:n.title)||void 0===oe?void 0:oe.text)||("string"==typeof(null==n?void 0:n.title)?n.title:"")||"",y=null===(le=e.selectedWidgets)||void 0===le?void 0:le.find((e=>e.widgetId===t)),x=(null===(re=null==y?void 0:y.customTitle)||void 0===re?void 0:re.trim())||b.trim()||(null==a?void 0:a.label)||t;console.log(`[Capture]   [Chart TITRE] "${x}" (source: ${b?"webChart.title":"widget.label"})`);const C={chartType:S(s),title:x,data:[],xAxisLabel:d,yAxisLabel:c,layerUrl:u,categoryField:d,valueField:c,whereClause:w};null===(ae=ce.charts)||void 0===ae||ae.push({title:x,config:C,mode:"config"}),console.log(`[Capture]   \u2713 Chart AppConfig: "${x}" type=${C.chartType} layerUrl=${null==u?void 0:u.slice(0,60)} where=${(null==p?void 0:p.slice(0,40))||"aucune"}`)}console.log("[Capture] Charts AppConfig trouv\xe9s:",(null===(ne=ce.charts)||void 0===ne?void 0:ne.length)||0)}}catch(e){console.warn("[Capture] Fallback AppConfig charts erreur:",e)}}null==t||t("Extraction des tableaux...",55);const me=f("table",ue);console.log("[Capture] Tableaux trouv\xe9s:",me.length);for(let e=0;e<me.length;e++){const t=$(me[e],e);null!=t&&(ce.tableData.push(t),console.log(`[Capture]   \u2713 Tableau ${e+1}: ${t.headers.length} colonnes, ${t.rows.length} lignes`))}{const e=new Set(me.map((e=>m(e))).filter(Boolean));let t;ue&&ue.length>0&&(t=ue.filter((t=>!e.has(t))),t.length>0&&console.log(`[Capture] ${t.length} table(s) s\xe9lectionn\xe9e(s) absente(s) du DOM: ${t.join(", ")}`));if(0===ce.tableData.length||t&&t.length>0){const e=0===ce.tableData.length?"Aucun tableau DOM":`${t.length} table(s) s\xe9lectionn\xe9e(s) absente(s) du DOM`;console.log(`[Capture] ${e} \u2192 fallback AppConfig getAllTableDataSources()`);try{const e=n(t&&t.length>0?t:void 0);console.log("[Capture] AppConfig tables trouv\xe9es:",e.length);for(const t of e)ce.tableData.push({title:t.layerTitle||"Tableau",headers:[],rows:[],layerUrl:t.layerUrl,whereClause:t.whereClause||"1=1",dataSourceId:t.dataSourceId,widgetId:t.widgetId,outFields:"*"}),console.log(`[Capture]   \u2713 Table AppConfig: "${t.layerTitle}" \u2192 ${null===(ie=t.layerUrl)||void 0===ie?void 0:ie.slice(0,60)}`)}catch(e){console.warn("[Capture] Fallback AppConfig tables erreur:",e)}}}null==t||t("Capture des indicateurs...",70);const we=f("indicator",ue);console.log("[Capture] Indicateurs trouv\xe9s:",we.length);for(let t=0;t<we.length;t++){const o=we[t],l=E(o);null!=l&&(ce.indicatorValues.push(l),console.log(`[Capture]   \u2713 Indicateur ${t+1}: "${l.title}" = ${l.value}`));const r=yield j(o,e,t);null!=r&&ce.indicatorScreenshots.push(r)}null==t||t("Capture des autres widgets...",85);const be=new Set([...he,...ve,...me,...we]),ye=document.querySelectorAll("[data-widgetid], .jimu-widget");console.log("[Capture] Total widgets DOM:",ye.length);let xe=0;for(const t of ye)if(!be.has(t)){if(null!=ue&&ue.length>0){const e=m(t);if(null==e||!ue.includes(e))continue}const o=t.getBoundingClientRect();if(o.width>50&&o.height>50){const o=yield D(t,e,xe);null!=o&&(ce.otherWidgets.push(o),xe++)}}return null==t||t("Capture termin\xe9e",100),console.log("[Capture] \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550"),console.log("[Capture] R\xc9SUM\xc9 CAPTURE:"),console.log("[Capture]   - mapImages:",ce.mapImages.length),console.log("[Capture]   - maps (avec config):",(null===(se=ce.maps)||void 0===se?void 0:se.length)||0),console.log("[Capture]   - chartImages:",ce.chartImages.length),console.log("[Capture]   - charts (avec config):",(null===(de=ce.charts)||void 0===de?void 0:de.length)||0),console.log("[Capture]   - tableData:",ce.tableData.length),console.log("[Capture]   - indicatorValues:",ce.indicatorValues.length),console.log("[Capture]   - indicatorScreenshots:",ce.indicatorScreenshots.length),console.log("[Capture]   - otherWidgets:",ce.otherWidgets.length),console.log("[Capture]   - mapExtent:",null!=ce.mapExtent?"OK":"null"),ce.maps&&ce.maps.length>0&&(console.log("[Capture]   Maps configs:"),ce.maps.forEach(((e,t)=>{console.log(`[Capture]     ${t+1}. ${e.title}: mode=${e.mode}, config=${e.config?"oui":"non"}`)}))),ce.charts&&ce.charts.length>0&&(console.log("[Capture]   Charts configs:"),ce.charts.forEach(((e,t)=>{var o;console.log(`[Capture]     ${t+1}. ${e.title}: mode=${e.mode}, type=${(null===(o=e.config)||void 0===o?void 0:o.chartType)||"unknown"}`)}))),console.log("[Capture] \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550"),ce}))}var A=function(e,t,o,l){return new(o||(o=Promise))((function(r,a){function n(e){try{s(l.next(e))}catch(e){a(e)}}function i(e){try{s(l.throw(e))}catch(e){a(e)}}function s(e){var t;e.done?r(e.value):(t=e.value,t instanceof o?t:new o((function(e){e(t)}))).then(n,i)}s((l=l.apply(e,t||[])).next())}))};let B=null;function I(t){return A(this,void 0,void 0,(function*(){var o,l,r;try{const a=yield function(){return A(this,void 0,void 0,(function*(){if(null!=B)return B;try{const t=yield(0,e.loadArcGISJSAPIModules)(["esri/identity/IdentityManager"]);return B=t[0],B}catch(e){return console.warn("Impossible de charger IdentityManager:",e),null}}))}();if(null!=a){try{const e=t.split("/rest/")[0]+"/rest/services",o=a.findCredential(e);if(null==o?void 0:o.token)return o.token}catch(e){console.debug("IdentityManager.findCredential:",e)}try{const e=t.split("/rest/")[0]+"/rest/services",o=yield a.getCredential(e,{prompt:!1});if(null==o?void 0:o.token)return o.token}catch(e){console.debug("IdentityManager.getCredential:",e)}}const n=null===(o=(0,e.getAppStore)())||void 0===o?void 0:o.getState();if(null===(l=null==n?void 0:n.user)||void 0===l?void 0:l.token)return n.user.token;if(null===(r=null==n?void 0:n.portalSelf)||void 0===r?void 0:r.token)return n.portalSelf.token}catch(e){console.warn("Erreur r\xe9cup\xe9ration token:",e)}return null}))}function M(e,t,o,l,r){return A(this,void 0,void 0,(function*(){let a=null;try{a=yield I(e)}catch(e){}const n=Date.now();return yield new Promise(((i,s)=>{if(null==r?void 0:r.aborted)return void s(new Error("Op\xe9ration annul\xe9e"));null==r||r.addEventListener("abort",(()=>{s(new Error("Op\xe9ration annul\xe9e"))}));const d=()=>A(this,void 0,void 0,(function*(){if(!(null==r?void 0:r.aborted))try{if(Date.now()-n>o.jobTimeoutMs)return void s(new Error("Timeout : le job a d\xe9pass\xe9 la dur\xe9e maximale"));const c=yield function(e,t,o){return A(this,void 0,void 0,(function*(){const l=null!=o?`&token=${encodeURIComponent(o)}`:"",r=`${e}/jobs/${t}?f=json${l}`,a=yield fetch(r,{credentials:"include"});if(!a.ok)throw new Error(`Erreur HTTP ${a.status} lors de la v\xe9rification du job`);const n=yield a.json(),i=[];if(Array.isArray(n.messages))for(const e of n.messages)"string"==typeof e?i.push(e):null!=e.description&&i.push(e.description);let s=0;const d=n.jobStatus;switch(d){case"esriJobSubmitted":s=10;break;case"esriJobWaiting":s=15;break;case"esriJobExecuting":s=50;break;case"esriJobSucceeded":case"esriJobFailed":case"esriJobTimedOut":case"esriJobCancelling":case"esriJobCancelled":s=100;break;default:s=20}return{jobId:t,jobStatus:d,progress:s,messages:i}}))}(e,t,a);if(null==r?void 0:r.aborted)return;if(null==l||l(c),"esriJobSucceeded"===c.jobStatus)return void i(c);if("esriJobFailed"===c.jobStatus||"esriJobCancelled"===c.jobStatus||"esriJobTimedOut"===c.jobStatus){const e=c.messages.length>0?c.messages[c.messages.length-1]:"Job echoue";return void s(new Error(`GP Service: ${c.jobStatus} - ${e}`))}setTimeout((()=>{d()}),o.pollingIntervalMs)}catch(e){(null==r?void 0:r.aborted)||s(e)}}));d()}))}))}function T(e,t,o,l){return A(this,void 0,void 0,(function*(){null==o||o("Pr\xe9paration du payload...",5);const r=function(e,t,o,l,r,a,n,i){const s={report_title:t,organisme:o,quality:l,include_stats:r,report_elements:(null!=n?n:[]).map((e=>({id:e.id,title:e.title||"",type:e.type,widget_id:e.widgetId||"",widget_label:e.widgetLabel||"",description:e.description||""}))),generate_pdf:!!i,auth_token:a||"",map_images:e.maps&&e.maps.length>0?[]:e.mapImages.map((e=>({data:e.data,title:e.title}))),chart_images:e.charts&&e.charts.length>0?[]:e.chartImages.map((e=>({data:e.data,title:e.title}))),charts:(e.charts||[]).map((e=>({title:e.title,image:e.image||null,mode:e.mode,config:e.config?{chart_type:e.config.chartType,title:e.config.title,data:e.config.data,series:e.config.series||[],categories:e.config.categories||[],colors:e.config.colors||[],x_axis_label:e.config.xAxisLabel||"",y_axis_label:e.config.yAxisLabel||"",layer_url:e.config.layerUrl||"",category_field:e.config.categoryField||"",value_field:e.config.valueField||"",where_clause:e.config.whereClause||""}:null}))),indicator_screenshots:e.indicatorScreenshots.map((e=>({data:e.data,title:e.title}))),other_widgets:e.otherWidgets.map((e=>({data:e.data,title:e.title}))),maps:(e.maps||[]).map((e=>({title:e.title||"Carte",image:e.image||null,mode:e.mode||"image",config:e.config?{webMapId:e.config.webMapId||"",basemap:e.config.basemap||"",layers:e.config.layers||[],extent:e.extent||e.config.extent||null,webMapAsJSON:e.config.webMapAsJSON||""}:null,extent:e.extent||null}))),table_data:e.tableData,indicator_values:e.indicatorValues,map_extent:e.mapExtent};return console.log("[Export PDF] \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550"),console.log("[Export PDF] PAYLOAD DEBUG:"),console.log("[Export PDF]   - report_title:",s.report_title),console.log("[Export PDF]   - organisme:",s.organisme),console.log("[Export PDF]   - quality:",s.quality),console.log("[Export PDF]   - map_images:",s.map_images.length,"images"),s.map_images.forEach(((e,t)=>{var o;console.log(`[Export PDF]     [${t}] title="${e.title}", data.length=${(null===(o=e.data)||void 0===o?void 0:o.length)||0}`)})),console.log("[Export PDF]   - chart_images:",s.chart_images.length,"images"),s.chart_images.forEach(((e,t)=>{var o;console.log(`[Export PDF]     [${t}] title="${e.title}", data.length=${(null===(o=e.data)||void 0===o?void 0:o.length)||0}`)})),console.log("[Export PDF]   - charts (hybride):",s.charts.length,"graphiques"),s.charts.forEach(((e,t)=>{var o;console.log(`[Export PDF]     [${t}] title="${e.title}", mode=${e.mode}, config=${e.config?e.config.chart_type:"non"}`),(null===(o=e.config)||void 0===o?void 0:o.layer_url)&&console.log(`[Export PDF]       -> layer_url: ${e.config.layer_url}`)})),console.log("[Export PDF]   - indicator_screenshots:",s.indicator_screenshots.length,"images"),console.log("[Export PDF]   - other_widgets:",s.other_widgets.length,"images"),console.log("[Export PDF]   - table_data:",s.table_data.length,"tables"),s.table_data.forEach(((e,t)=>{var o;console.log(`[Export PDF]     [${t}] title="${e.title}", rows=${(null===(o=e.rows)||void 0===o?void 0:o.length)||0}`)})),console.log("[Export PDF]   - indicator_values:",s.indicator_values.length),console.log("[Export PDF] Payload size:",JSON.stringify(s).length,"chars"),console.log("[Export PDF] \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550"),s}(e,t.title,t.organisme,t.quality,t.includeStats,t.authToken,t.reportElements,t.generatePdf);null==o||o("Envoi au serveur...",15);const a=JSON.stringify(r).length;console.log(`[Export PDF] Taille payload: ${(a/1024/1024).toFixed(2)} MB`);const n=yield function(e,t){return A(this,void 0,void 0,(function*(){var o,l;const r=`${e}/submitJob`;console.log("[GP Service] submitJob URL:",r);let a=null;try{a=yield I(e)}catch(e){console.warn("[GP Service] Erreur getToken (ignor\xe9e):",e)}const n=new FormData;n.append("payload_json",JSON.stringify(t)),n.append("f","json"),null!=a&&n.append("token",a);const i=yield fetch(r,{method:"POST",body:n,credentials:"include"});if(!i.ok)throw new Error(`Erreur HTTP ${i.status} lors de la soumission du job`);const s=yield i.json();if(null!=s.error){const e=null!==(l=null!==(o=s.error.message)&&void 0!==o?o:s.error.description)&&void 0!==l?l:"Erreur GP Service";throw new Error(e)}if(null==s.jobId)throw new Error("Pas de jobId dans la r\xe9ponse du serveur");return s.jobId}))}(t.gpServiceUrl,r);console.log(`[Export PDF] Job soumis avec succ\xe8s: ${n}`),null==o||o(`Job soumis : ${n}`,20),yield M(t.gpServiceUrl,n,{gpServiceUrl:t.gpServiceUrl,pollingIntervalMs:t.pollingIntervalMs,jobTimeoutMs:t.jobTimeoutMs},(e=>{const t=20+Math.round(.6*e.progress),l=e.messages.length>0?e.messages[e.messages.length-1]:e.jobStatus;null==o||o(l,t)}),l),null==o||o("R\xe9cup\xe9ration du PDF...",85);const i=yield function(e,t){return A(this,void 0,void 0,(function*(){var o,l,r;let a=null;try{a=yield I(e)}catch(e){}const n=null!=a?`&token=${encodeURIComponent(a)}`:"",i=["output_docx","output_pdf"];let s=null,d="",c=null;for(const l of i){const r=`${e}/jobs/${t}/results/${l}?f=json${n}`;console.log(`[Export PDF] Essai r\xe9sultat (${l}):`,r);try{const e=yield fetch(r,{credentials:"include"});if(!e.ok){c=`HTTP ${e.status}`;continue}const t=yield e.json();if(null!=t.error){c=null!==(o=t.error.message)&&void 0!==o?o:"param introuvable";continue}s=t,d=l;break}catch(e){c=e}}if(null===s)throw new Error(`Impossible de r\xe9cup\xe9rer le r\xe9sultat (output_docx/output_pdf) : ${String(c)}`);if(console.log(`[Export PDF] Donn\xe9es r\xe9sultat ${d}:`,s),null!=s.error)throw console.error("[Export PDF] Erreur GP:",s.error),new Error(null!==(l=s.error.message)&&void 0!==l?l:"Erreur r\xe9cup\xe9ration r\xe9sultat");let u="";null!=(null===(r=s.value)||void 0===r?void 0:r.url)?u=s.value.url:"string"==typeof s.value&&(u=s.value),console.log("[Export PDF] URL PDF extraite:",u);let p=null;try{const o=`${e}/jobs/${t}/results/result_json?f=json${n}`,l=yield fetch(o,{credentials:"include"});if(l.ok){const e=yield l.json();p="string"==typeof e.value?JSON.parse(e.value):e.value}}catch(e){}return{pdfUrl:u,pdfPath:u,resultJson:p}}))}(t.gpServiceUrl,n);if(console.log("[Export PDF] R\xe9sultat GP Service:",i),!i.pdfUrl||""===i.pdfUrl.trim())throw console.error("[Export PDF] Pas d'URL PDF dans le r\xe9sultat:",i),new Error("Le serveur n'a pas retourn\xe9 d'URL pour le PDF. V\xe9rifiez les logs du GP Service.");return null==o||o("T\xe9l\xe9chargement...",95),yield function(e,t){return A(this,void 0,void 0,(function*(){if(console.log("[Export PDF] URL du PDF \xe0 t\xe9l\xe9charger:",e),!e||""===e.trim())throw new Error("URL du PDF vide ou invalide - le serveur n'a pas g\xe9n\xe9r\xe9 de fichier");const o=yield I(e);let l=e;if(null!=o){const t=e.includes("?")?"&":"?";l=`${e}${t}token=${encodeURIComponent(o)}`}console.log("[Export PDF] Tentative de t\xe9l\xe9chargement...");const r=yield fetch(l,{credentials:"include"});if(!r.ok){let e="";try{e=(yield r.text()).substring(0,500),console.error("[Export PDF] D\xe9tails erreur serveur:",e)}catch(e){}throw new Error(`Erreur HTTP ${r.status} lors du t\xe9l\xe9chargement du PDF. ${e?"D\xe9tails: "+e:""}`)}const a=yield r.blob(),n=null!=t?t:`Rapport_${(new Date).toISOString().slice(0,10)}.pdf`,i=URL.createObjectURL(a),s=document.createElement("a");s.href=i,s.download=n,s.style.display="none",document.body.appendChild(s),s.click(),setTimeout((()=>{URL.revokeObjectURL(i),s.remove()}),5e3)}))}(i.pdfUrl),null==o||o("Termin\xe9 !",100),i}))}var _=function(e,t,o,l){return new(o||(o=Promise))((function(r,a){function n(e){try{s(l.next(e))}catch(e){a(e)}}function i(e){try{s(l.throw(e))}catch(e){a(e)}}function s(e){var t;e.done?r(e.value):(t=e.value,t instanceof o?t:new o((function(e){e(t)}))).then(n,i)}s((l=l.apply(e,t||[])).next())}))};const N=e.css`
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
`,L={Plus:()=>(0,e.jsx)("svg",{className:"epw-ico",width:"14",height:"14",viewBox:"0 0 24 24"},(0,e.jsx)("path",{d:"M12 5v14M5 12h14"})),Close:()=>(0,e.jsx)("svg",{className:"epw-ico",width:"14",height:"14",viewBox:"0 0 24 24"},(0,e.jsx)("path",{d:"M6 6l12 12M18 6L6 18"})),Chart:t=>{var o,l;return(0,e.jsx)("svg",{className:"epw-ico",width:null!==(o=t.size)&&void 0!==o?o:18,height:null!==(l=t.size)&&void 0!==l?l:18,viewBox:"0 0 24 24"},(0,e.jsx)("path",{d:"M4 20h16"}),(0,e.jsx)("path",{d:"M7 16V11"}),(0,e.jsx)("path",{d:"M12 16V7"}),(0,e.jsx)("path",{d:"M17 16v-6"}))},Table:t=>{var o,l;return(0,e.jsx)("svg",{className:"epw-ico",width:null!==(o=t.size)&&void 0!==o?o:18,height:null!==(l=t.size)&&void 0!==l?l:18,viewBox:"0 0 24 24"},(0,e.jsx)("rect",{x:"4",y:"5",width:"16",height:"14",rx:"1.5"}),(0,e.jsx)("path",{d:"M4 10h16"}),(0,e.jsx)("path",{d:"M10 10v9"}))},Map:t=>{var o,l;return(0,e.jsx)("svg",{className:"epw-ico",width:null!==(o=t.size)&&void 0!==o?o:18,height:null!==(l=t.size)&&void 0!==l?l:18,viewBox:"0 0 24 24"},(0,e.jsx)("path",{d:"M9 4 4 6v14l5-2 6 2 5-2V4l-5 2-6-2z"}),(0,e.jsx)("path",{d:"M9 4v14"}),(0,e.jsx)("path",{d:"M15 6v14"}))},Doc:t=>{var o,l;return(0,e.jsx)("svg",{className:"epw-ico",width:null!==(o=t.size)&&void 0!==o?o:15,height:null!==(l=t.size)&&void 0!==l?l:15,viewBox:"0 0 24 24"},(0,e.jsx)("path",{d:"M14 4H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V9z"}),(0,e.jsx)("path",{d:"M14 4v5h5"}))},Edit:()=>(0,e.jsx)("svg",{className:"epw-ico",width:"14",height:"14",viewBox:"0 0 24 24"},(0,e.jsx)("path",{d:"M4 20h4l10-10-4-4L4 16v4z"}),(0,e.jsx)("path",{d:"M14 6l4 4"})),Trash:()=>(0,e.jsx)("svg",{className:"epw-ico",width:"14",height:"14",viewBox:"0 0 24 24"},(0,e.jsx)("path",{d:"M4 7h16"}),(0,e.jsx)("path",{d:"M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2"}),(0,e.jsx)("path",{d:"M6 7l1 12a2 2 0 002 2h6a2 2 0 002-2l1-12"})),ArrowUp:()=>(0,e.jsx)("svg",{className:"epw-ico",width:"12",height:"12",viewBox:"0 0 24 24"},(0,e.jsx)("path",{d:"M12 19V5M5 12l7-7 7 7"})),ArrowDown:()=>(0,e.jsx)("svg",{className:"epw-ico",width:"12",height:"12",viewBox:"0 0 24 24"},(0,e.jsx)("path",{d:"M12 5v14M5 12l7 7 7-7"})),Refresh:()=>(0,e.jsx)("svg",{className:"epw-ico",width:"14",height:"14",viewBox:"0 0 24 24"},(0,e.jsx)("path",{d:"M3 12a9 9 0 0115-6.7L21 8"}),(0,e.jsx)("path",{d:"M21 3v5h-5"}),(0,e.jsx)("path",{d:"M21 12a9 9 0 01-15 6.7L3 16"}),(0,e.jsx)("path",{d:"M3 21v-5h5"}))},q={chart:{label:"Chart",Icon:L.Chart},table:{label:"Table",Icon:L.Table},map:{label:"Carte",Icon:L.Map}};class P extends e.React.PureComponent{constructor(t){var o,r,a,i,s,d,c;super(t),this.abortController=null,this.toggleCollapsed=()=>{this.setState((e=>({isCollapsed:!e.isCollapsed})))},this.updateProgress=(e,t)=>{this.setState({progressMsg:e,progressPct:t})},this.classifyWidget=(e,t)=>{const o=(e||"").toLowerCase(),l=(t||"").toLowerCase();return o.includes("chart")||l.includes("chart")||l.includes("graphique")||l.includes("diagramme")?"chart":o.includes("arcgis-map")||o.includes("webmap")||o.includes("mapview")||o.includes("map")&&!o.includes("bitmap")&&!o.includes("heatmap")||l.includes("carte")||l.includes("map")&&!l.includes("bitmap")?"map":o.includes("table")||o.includes("feature-info")||o.includes("attribute-table")||l.includes("table")||l.includes("tableau")||l.includes("donn\xe9es")?"table":o.includes("indicator")||o.includes("gauge")||o.includes("number")||o.includes("kpi")||l.includes("indicator")||l.includes("indicateur")||l.includes("kpi")?"indicator":"other"},this.refreshAvailableWidgets=()=>{var t;const o=[];try{const l=(0,e.getAppStore)().getState(),r=(null===(t=null==l?void 0:l.appStateInBuilder)||void 0===t?void 0:t.appConfig)||(null==l?void 0:l.appConfig),a=(null==r?void 0:r.widgets)?"function"==typeof r.widgets.toJS?r.widgets.toJS():r.widgets:{},n=["layout-","controller","placeholder","header","footer","menu","share","print","fullscreen","zoom","home","compass","scale-bar","basemap","layer-list","legend","search","coordinate","measurement","draw","edit","selection","filter","query","bookmark"];Object.keys(a).forEach((e=>{var t,l;if(e===this.props.id)return;const r=a[e];if(!r)return;const i=(r.uri||(null===(t=r.manifest)||void 0===t?void 0:t.uri)||"").toLowerCase();if(!i)return;const s=r.label||(null===(l=r.manifest)||void 0===l?void 0:l.label)||e,d=`${i} ${s.toLowerCase()} ${e.toLowerCase()}`;n.some((e=>d.includes(e)))||o.push({id:e,label:s,type:this.classifyWidget(i,s)})}))}catch(e){console.warn("[Export PDF] Erreur d\xe9tection widgets:",e)}o.sort(((e,t)=>{const o={map:0,chart:1,indicator:2,table:3,other:4},l=o[e.type]-o[t.type];return 0!==l?l:e.label.localeCompare(t.label)})),this.setState({availableWidgets:o})},this.generateElementId=()=>`el_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,this.openAddPanel=()=>{this.setState({isAddPanelOpen:!0,draftElement:{id:this.generateElementId(),title:"",type:"map",widgetId:"",widgetLabel:"",description:""}})},this.closeAddPanel=()=>{this.setState({isAddPanelOpen:!1,draftElement:null})},this.updateDraft=(e,t)=>{this.setState((o=>{var l;if(!o.draftElement)return o;const r=Object.assign(Object.assign({},o.draftElement),{[e]:t});if("widgetId"===e&&t){const e=o.availableWidgets.find((e=>e.id===t));e&&(r.widgetLabel=e.label,(null===(l=r.title)||void 0===l?void 0:l.trim())||(r.title=e.label))}return"type"===e&&(r.widgetId="",r.widgetLabel=""),{draftElement:r}}))},this.confirmDraft=()=>{this.setState((e=>{var t,o;if(!e.draftElement)return e;const l=e.draftElement;return(null===(t=l.title)||void 0===t?void 0:t.trim())||(null===(o=l.widgetId)||void 0===o?void 0:o.trim())?{reportElements:[...e.reportElements,l],isAddPanelOpen:!1,draftElement:null}:{isAddPanelOpen:!1,draftElement:null}}))},this.removeElement=e=>{this.setState((t=>({reportElements:t.reportElements.filter((t=>t.id!==e))})))},this.updateElement=(e,t,o)=>{this.setState((l=>{const r=l.reportElements.map((r=>{var a;if(r.id!==e)return r;const n=Object.assign(Object.assign({},r),{[t]:o});if("widgetId"===t&&o){const e=l.availableWidgets.find((e=>e.id===o));e&&(n.widgetLabel=e.label,(null===(a=n.title)||void 0===a?void 0:a.trim())||(n.title=e.label))}return n}));return{reportElements:r}}))},this.moveElement=(e,t)=>{this.setState((o=>{const l=o.reportElements.findIndex((t=>t.id===e));if(l<0)return o;const r=l+t;if(r<0||r>=o.reportElements.length)return o;const a=[...o.reportElements];return[a[l],a[r]]=[a[r],a[l]],{reportElements:a}}))},this.handleGenerate=()=>_(this,void 0,void 0,(function*(){var e,t,o,r,a,i,s,d,c,u,p,g;const{config:h}=this.props,{reportTitle:v,quality:f,includeStats:m}=this.state,w=null!==(t=null===(e=null==h?void 0:h.gpServiceUrl)||void 0===e?void 0:e.trim())&&void 0!==t?t:"";if(!w)return void this.setState({phase:"error",errorMsg:"URL du GP Service non configur\xe9e. Ouvrez les param\xe8tres du widget."});this.abortController=new AbortController;const{signal:b}=this.abortController;try{this.setState({phase:"capturing",progressPct:0,progressMsg:"D\xe9marrage de la capture...",errorMsg:"",gpResult:null,summaryVisible:!1});const e=this.state.reportElements,t=e.filter((e=>e.widgetId&&""!==e.widgetId.trim())).map((e=>({widgetId:e.widgetId,widgetLabel:e.widgetLabel||e.title||e.widgetId,widgetType:e.type,enabled:!0,customTitle:e.title||void 0}))),g=h.selectedWidgets,y=g?"function"==typeof g.toJS?g.toJS():Array.isArray(g)?g.map((e=>"function"==typeof(null==e?void 0:e.toJS)?e.toJS():Object.assign({},e))):[]:[],x=t.length>0?t:y,S=x.filter((e=>e.enabled));console.log(`[Export PDF] reportElements: ${e.length}, derivedSelectedWidgets: ${t.length}, legacy: ${y.length}, final: ${S.length}`);const C={scale:null!==(o=h.captureScale)&&void 0!==o?o:2,maxWidth:null!==(r=h.maxImageWidth)&&void 0!==r?r:2400,delayMs:null!==(a=h.captureDelayMs)&&void 0!==a?a:500,selectionMode:"selected"===h.widgetSelectionMode&&S.length>0?"selected":"all",selectedWidgetIds:S.map((e=>e.widgetId)),selectedWidgets:S};console.log("[Export PDF] captureOptions:",JSON.stringify({selectionMode:C.selectionMode,selectedWidgetIds:C.selectedWidgetIds}));const $=yield k(C,((e,t)=>{this.updateProgress(e,Math.round(.4*t))})),E=x,j=E.filter((e=>"table"===e.widgetType)),D=j.filter((e=>e.enabled)),A=j.length>0&&D.length>0?$.tableData.filter((e=>D.some((t=>t.widgetId&&t.widgetId===e.widgetId||t.widgetId&&t.widgetId===e.dataSourceId||t.widgetLabel&&e.title&&(e.title.toLowerCase().includes(t.widgetLabel.toLowerCase())||t.widgetLabel.toLowerCase().includes(e.title.toLowerCase())))))):$.tableData;console.log(`[Export PDF] Tables: ${$.tableData.length} captur\xe9es \u2192 ${A.length} affich\xe9es (${j.length} configur\xe9es, ${D.length} coch\xe9es)`);let B=[];try{B=n(),console.log(`[Export PDF] Auto-d\xe9tection: ${B.length} sources de tables trouv\xe9es`)}catch(e){console.warn("[Export PDF] Erreur auto-d\xe9tection:",e)}const I=A.map((e=>{const t=E.find((t=>"table"===t.widgetType&&t.enabled&&(t.widgetId===e.widgetId||t.widgetId===e.dataSourceId||t.widgetLabel&&e.title&&(e.title.toLowerCase().includes(t.widgetLabel.toLowerCase())||t.widgetLabel.toLowerCase().includes(e.title.toLowerCase()))))),o=e=>{var o;return(null===(o=null==t?void 0:t.customTitle)||void 0===o?void 0:o.trim())||e};if(null==t?void 0:t.layerUrl)return console.log(`[Export PDF] Table "${e.title}" \u2192 Config manuelle: ${t.layerUrl}`),Object.assign(Object.assign({},e),{title:o(e.title),layerUrl:t.layerUrl,whereClause:t.whereClause||e.whereClause||"1=1",outFields:t.outFields||e.outFields||"*"});if(e.layerUrl)return console.log(`[Export PDF] Table "${e.title}" \u2192 D\xe9j\xe0 captur\xe9: ${e.layerUrl}`),Object.assign(Object.assign({},e),{title:o(e.title)});if(e.dataSourceId){const t=B.find((t=>t.dataSourceId===e.dataSourceId));if(null==t?void 0:t.layerUrl)return console.log(`[Export PDF] Table "${e.title}" \u2192 Auto-d\xe9tect\xe9: ${t.layerUrl}`),Object.assign(Object.assign({},e),{title:o(e.title),layerUrl:t.layerUrl,whereClause:t.whereClause||e.whereClause||"1=1"})}const l=B.find((t=>t.layerTitle&&e.title&&(t.layerTitle.toLowerCase().includes(e.title.toLowerCase())||e.title.toLowerCase().includes(t.layerTitle.toLowerCase()))));return(null==l?void 0:l.layerUrl)?(console.log(`[Export PDF] Table "${e.title}" \u2192 Match par titre: ${l.layerUrl}`),Object.assign(Object.assign({},e),{title:o(e.title),layerUrl:l.layerUrl,whereClause:l.whereClause||e.whereClause||"1=1"})):(console.log(`[Export PDF] Table "${e.title}" \u2192 Pas de layerUrl (donn\xe9es DOM uniquement)`),Object.assign(Object.assign({},e),{title:o(e.title)}))})),M=Object.assign(Object.assign({},$),{tableData:I});this.setState({captureResult:M});if(0===M.mapImages.length+M.chartImages.length+M.tableData.length+M.indicatorValues.length+M.otherWidgets.length+((null===(i=M.maps)||void 0===i?void 0:i.length)||0)+((null===(s=M.charts)||void 0===s?void 0:s.length)||0))return void this.setState({phase:"error",errorMsg:"Aucun widget captur\xe9. V\xe9rifiez que les widgets sont visibles."});this.setState({phase:"submitting"});let _="";try{_=yield l(),console.log("[Export PDF] Token dynamique:",_?"Oui ("+_.substring(0,20)+"...)":"Non / Service public")}catch(e){console.warn("[Export PDF] Erreur r\xe9cup\xe9ration token dynamique:",e)}const N=yield T(M,{gpServiceUrl:w,title:v,organisme:null!==(d=h.organisme)&&void 0!==d?d:"",quality:f,includeStats:m,authToken:_,pollingIntervalMs:null!==(c=h.pollingIntervalMs)&&void 0!==c?c:2e3,jobTimeoutMs:null!==(u=h.jobTimeoutMs)&&void 0!==u?u:3e5,reportElements:e,generatePdf:null!==(p=null==h?void 0:h.generatePdf)&&void 0!==p&&p},((e,t)=>{const o=t<50?"submitting":t<95?"processing":"downloading";this.setState({phase:o,progressPct:40+Math.round(.6*t),progressMsg:e})}),b);this.abortController=null,this.setState({phase:"success",progressPct:100,progressMsg:"Rapport PDF g\xe9n\xe9r\xe9 avec succ\xe8s !",gpResult:N,summaryVisible:!0})}catch(e){if(b.aborted)return;this.abortController=null,this.setState({phase:"error",errorMsg:null!==(g=e.message)&&void 0!==g?g:"Erreur inconnue",progressPct:0})}})),this.handleCancel=()=>{var e;null===(e=this.abortController)||void 0===e||e.abort(),this.abortController=null,this.setState({phase:"idle",progressPct:0,progressMsg:"",errorMsg:""})},this.handleReset=()=>{this.setState({phase:"idle",progressPct:0,progressMsg:"",errorMsg:"",captureResult:null,gpResult:null,summaryVisible:!1})},this.handleKeyDown=e=>{const{isAddPanelOpen:t}=this.state;if((e.metaKey||e.ctrlKey)&&"k"===e.key.toLowerCase())return e.preventDefault(),void(t||this.openAddPanel());t&&("Escape"===e.key?this.closeAddPanel():(e.metaKey||e.ctrlKey)&&"Enter"===e.key&&this.confirmDraft())},this.renderCard=(t,o,l,r)=>{const a=q[t.type],n=a.Icon;return(0,e.jsx)("div",{key:t.id,className:"epw-card"},(0,e.jsx)("div",{className:"epw-card-icon"},(0,e.jsx)(n,{size:16})),(0,e.jsx)("div",{className:"epw-card-body"},(0,e.jsx)("div",{className:"epw-card-title"},t.title||(0,e.jsx)("em",{style:{color:"#b9bdc4"}},"Sans titre")),(0,e.jsx)("div",{className:"epw-card-meta"},(0,e.jsx)("span",{className:"epw-card-type"},a.label),t.widgetLabel&&(0,e.jsx)("span",{className:"epw-card-desc"},t.widgetLabel),t.description&&(0,e.jsx)("span",{className:"epw-card-desc"},"\u2014 ",t.description))),(0,e.jsx)("div",{className:"epw-card-actions"},(0,e.jsx)("button",{type:"button",className:"epw-icon-btn",onClick:()=>{this.moveElement(t.id,-1)},disabled:0===o||r,title:"Monter"},(0,e.jsx)(L.ArrowUp,null)),(0,e.jsx)("button",{type:"button",className:"epw-icon-btn",onClick:()=>{this.moveElement(t.id,1)},disabled:o===l-1||r,title:"Descendre"},(0,e.jsx)(L.ArrowDown,null)),(0,e.jsx)("button",{type:"button",className:"epw-icon-btn",onClick:()=>{this.removeElement(t.id)},disabled:r,title:"Supprimer"},(0,e.jsx)(L.Trash,null))))};const u=null===(o=t.config)||void 0===o?void 0:o.reportElements,p=u?"function"==typeof u.toJS?u.toJS():Array.isArray(u)?u.map((e=>"function"==typeof(null==e?void 0:e.toJS)?e.toJS():Object.assign({},e))):[]:[];this.state={phase:"idle",reportTitle:null!==(a=null===(r=t.config)||void 0===r?void 0:r.defaultTitle)&&void 0!==a?a:"Rapport des Indicateurs",quality:null!==(s=null===(i=t.config)||void 0===i?void 0:i.quality)&&void 0!==s?s:"standard",includeStats:null===(c=null===(d=t.config)||void 0===d?void 0:d.includeStats)||void 0===c||c,progressPct:0,progressMsg:"",errorMsg:"",captureResult:null,gpResult:null,summaryVisible:!1,reportElements:p,availableWidgets:[],isAddPanelOpen:!1,draftElement:null,isCollapsed:!1}}componentDidMount(){this.refreshAvailableWidgets(),window.addEventListener("keydown",this.handleKeyDown)}componentWillUnmount(){var e;window.removeEventListener("keydown",this.handleKeyDown),null===(e=this.abortController)||void 0===e||e.abort()}componentDidUpdate(e){var t,o;if(e.config!==this.props.config){const e=this.props.config;null!=e&&this.setState({quality:null!==(t=e.quality)&&void 0!==t?t:"standard",includeStats:null===(o=e.includeStats)||void 0===o||o})}}render(){var o,l,r,a;const{phase:n,reportTitle:i,quality:s,progressPct:d,progressMsg:c,errorMsg:u,captureResult:p,gpResult:g,summaryVisible:h,reportElements:v,availableWidgets:f,isAddPanelOpen:m,draftElement:w,isCollapsed:b}=this.state,y={map:f.filter((e=>"map"===e.type)),chart:f.filter((e=>"chart"===e.type)),table:f.filter((e=>"table"===e.type||"indicator"===e.type))},x=w&&y[w.type]||[],S="idle"!==n&&"success"!==n&&"error"!==n,C="error"===n?{text:"Erreur \u2014 voir d\xe9tails",cls:"err"}:"success"===n?{text:"Rapport g\xe9n\xe9r\xe9",cls:""}:S?{text:c||"Travail en cours\u2026",cls:"warn"}:{text:"Pr\xeat",cls:""},$="error"===n?"R\xe9essayer":"success"===n?"Nouveau rapport":S?"Annuler":"G\xe9n\xe9rer le PDF",E="error"===n?"epw-btn-generate is-error":"success"===n?"epw-btn-generate is-success":S?"epw-btn-generate is-working":"epw-btn-generate";return(0,e.jsx)("div",{className:"jimu-widget",css:N},(0,e.jsx)("section",{className:"epw-widget"+(b?" is-collapsed":""),"aria-label":"G\xe9n\xe9rateur de rapport"},(0,e.jsx)("header",{className:"epw-header"},(0,e.jsx)("div",{className:"epw-header-left"},(0,e.jsx)("span",{className:"epw-header-icon"},(0,e.jsx)(L.Doc,null)),(0,e.jsx)("div",null,(0,e.jsx)("div",{className:"epw-eyebrow"},"G\xe9n\xe9rateur de rapport"),(0,e.jsx)("div",{className:"epw-status"},(0,e.jsx)("span",{className:`epw-status-dot ${C.cls}`}),C.text))),(0,e.jsx)("div",{style:{display:"flex",alignItems:"center",gap:10}},(0,e.jsx)("span",{className:"epw-count"},(0,e.jsx)("b",null,v.length)," \xe9l\xe9ment",v.length>1?"s":""),(0,e.jsx)("button",{type:"button",className:"epw-widget-toggle",onClick:this.toggleCollapsed,title:b?"Ouvrir":"Fermer","aria-label":b?"Ouvrir le widget":"Fermer le widget","aria-expanded":!b},(0,e.jsx)("svg",{className:"epw-ico chev",width:"14",height:"14",viewBox:"0 0 24 24",style:{transform:b?"rotate(-180deg)":"rotate(0)"}},(0,e.jsx)("path",{d:"M6 9l6 6 6-6"}))))),(0,e.jsx)("div",{className:"epw-widget-main"},(0,e.jsx)("div",{className:"epw-title-field"},(0,e.jsx)("label",{className:"epw-label",htmlFor:"epw-rep-title"},"Titre du rapport"),(0,e.jsx)("input",{id:"epw-rep-title",className:"epw-title-input",value:i,onChange:e=>{this.setState({reportTitle:e.target.value})},disabled:S,placeholder:"Sans titre"})),(0,e.jsx)("div",{className:"epw-list-wrap"},0===v.length?(0,e.jsx)("div",{className:"epw-empty"},(0,e.jsx)("div",{className:"epw-empty-icon"},(0,e.jsx)(L.Plus,null)),(0,e.jsx)("div",{className:"epw-empty-title"},"Aucun \xe9l\xe9ment pour l\u2019instant"),(0,e.jsx)("div",{className:"epw-empty-sub"},"Ajoutez un graphique, un tableau ou une carte.")):(0,e.jsx)("div",{className:"epw-list"},v.map(((e,t)=>this.renderCard(e,t,v.length,S))))),(S||"success"===n||"error"===n)&&(0,e.jsx)("div",{className:"epw-progress"},(0,e.jsx)("div",{className:"epw-progress-bar-bg"},(0,e.jsx)("div",{className:"epw-progress-bar"+("error"===n?" error":"success"===n?" success":""),style:{width:`${d}%`}})),(0,e.jsx)("div",{className:"epw-progress-msg-row"},(0,e.jsx)("span",null,c),(0,e.jsx)("span",{className:"epw-progress-pct"},d,"%"))),"error"===n&&""!==u&&(0,e.jsx)("div",{className:"epw-error"},(0,e.jsx)("strong",null,"Erreur :")," ",u),"success"===n&&h&&null!=p&&(0,e.jsx)("div",{className:"epw-summary"},(0,e.jsx)("h4",null,"Rapport g\xe9n\xe9r\xe9 avec succ\xe8s"),(0,e.jsx)("div",{className:"epw-summary-row"},(0,e.jsx)("span",{className:"epw-summary-label"},"Cartes"),(0,e.jsx)("span",{className:"epw-summary-value"},p.mapImages.length)),(0,e.jsx)("div",{className:"epw-summary-row"},(0,e.jsx)("span",{className:"epw-summary-label"},"Graphiques"),(0,e.jsx)("span",{className:"epw-summary-value"},p.chartImages.length)),(0,e.jsx)("div",{className:"epw-summary-row"},(0,e.jsx)("span",{className:"epw-summary-label"},"Tableaux"),(0,e.jsx)("span",{className:"epw-summary-value"},p.tableData.length)),null!=(null==g?void 0:g.resultJson)&&(0,e.jsx)(e.React.Fragment,null,(0,e.jsx)("div",{className:"epw-summary-row"},(0,e.jsx)("span",{className:"epw-summary-label"},"Pages"),(0,e.jsx)("span",{className:"epw-summary-value"},null!==(o=g.resultJson.pages)&&void 0!==o?o:"\u2014")),(0,e.jsx)("div",{className:"epw-summary-row"},(0,e.jsx)("span",{className:"epw-summary-label"},"Taille"),(0,e.jsx)("span",{className:"epw-summary-value"},null!=g.resultJson.pdf_size_kb?`${g.resultJson.pdf_size_kb} Ko`:"\u2014")),(0,e.jsx)("div",{className:"epw-summary-row"},(0,e.jsx)("span",{className:"epw-summary-label"},"Dur\xe9e"),(0,e.jsx)("span",{className:"epw-summary-value"},null!=g.resultJson.elapsed_seconds?`${g.resultJson.elapsed_seconds}s`:"\u2014")))),(0,e.jsx)("div",{className:"epw-generate-row"},(0,e.jsx)("button",{type:"button",className:E,onClick:()=>{"error"===n||"success"===n?this.handleReset():S?this.handleCancel():this.handleGenerate()}},S&&(0,e.jsx)(t.Loading,{type:"SECONDARY"}),$)),(0,e.jsx)("footer",{className:"epw-footer"},(0,e.jsx)("div",{className:"epw-footer-hint"},(0,e.jsx)("span",{className:"epw-kbd"},"\u2318"),(0,e.jsx)("span",{className:"epw-kbd"},"K"),(0,e.jsx)("span",null,"pour ajouter rapidement")),(0,e.jsx)("div",{style:{display:"flex",gap:6}},(0,e.jsx)("button",{type:"button",className:"epw-btn epw-btn--ghost",onClick:this.refreshAvailableWidgets,disabled:S,title:"Rafra\xeechir la liste des widgets de l'app"},(0,e.jsx)(L.Refresh,null)),(0,e.jsx)("button",{type:"button",className:"epw-btn",onClick:this.openAddPanel,disabled:S||m},(0,e.jsx)(L.Plus,null),"Ajouter")))),(0,e.jsx)("div",{className:"epw-scrim"+(m?" is-open":""),onClick:this.closeAddPanel,"aria-hidden":!m}),(0,e.jsx)("aside",{className:"epw-drawer"+(m?" is-open":""),role:"dialog","aria-label":"Ajouter un \xe9l\xe9ment","aria-hidden":!m},null!==w&&(0,e.jsx)(e.React.Fragment,null,(0,e.jsx)("div",{className:"epw-drawer-header"},(0,e.jsx)("div",null,(0,e.jsx)("div",{className:"epw-drawer-title"},"Nouvel \xe9l\xe9ment"),(0,e.jsx)("div",{className:"epw-drawer-sub"},"Composez un bloc pour votre rapport")),(0,e.jsx)("button",{type:"button",className:"epw-drawer-close",onClick:this.closeAddPanel,"aria-label":"Fermer"},(0,e.jsx)(L.Close,null))),(0,e.jsx)("div",{className:"epw-drawer-body"},(0,e.jsx)("div",{className:"epw-field"},(0,e.jsx)("div",{className:"epw-field-label"},"Type d\u2019\xe9l\xe9ment"),(0,e.jsx)("div",{className:"epw-type-grid"},["chart","table","map"].map((t=>{const o=q[t],l=o.Icon,r=w.type===t;return(0,e.jsx)("button",{key:t,type:"button",className:"epw-type-card"+(r?" is-active":""),onClick:()=>{this.updateDraft("type",t)}},(0,e.jsx)("span",{className:"epw-type-card-icon"},(0,e.jsx)(l,{size:16})),(0,e.jsx)("span",{className:"epw-type-card-label"},o.label))})))),(0,e.jsx)("div",{className:"epw-field"},(0,e.jsx)("label",{className:"epw-field-label",htmlFor:"epw-draft-widget"},"Widget li\xe9",0===x.length&&(0,e.jsx)("span",{className:"optional"},"aucun de ce type")),(0,e.jsx)("select",{id:"epw-draft-widget",className:"epw-select",value:null!==(l=w.widgetId)&&void 0!==l?l:"",onChange:e=>{this.updateDraft("widgetId",e.target.value)}},(0,e.jsx)("option",{value:""},"\u2014 S\xe9lectionner \u2014"),x.map((t=>(0,e.jsx)("option",{key:t.id,value:t.id},t.label))))),(0,e.jsx)("div",{className:"epw-field"},(0,e.jsx)("label",{className:"epw-field-label",htmlFor:"epw-draft-title"},"Titre de l\u2019\xe9l\xe9ment"),(0,e.jsx)("input",{id:"epw-draft-title",className:"epw-input",type:"text",value:null!==(r=w.title)&&void 0!==r?r:"",onChange:e=>{this.updateDraft("title",e.target.value)},placeholder:"Ex. \xc9volution des ventes 2025",autoComplete:"off"})),(0,e.jsx)("div",{className:"epw-field"},(0,e.jsx)("label",{className:"epw-field-label",htmlFor:"epw-draft-desc"},"Description ",(0,e.jsx)("span",{className:"optional"},"facultatif")),(0,e.jsx)("textarea",{id:"epw-draft-desc",className:"epw-textarea",value:null!==(a=w.description)&&void 0!==a?a:"",onChange:e=>{this.updateDraft("description",e.target.value)},placeholder:"Ajoutez du contexte, une source ou une note interne\u2026"}))),(0,e.jsx)("div",{className:"epw-drawer-footer"},(0,e.jsx)("button",{type:"button",className:"epw-drawer-btn epw-drawer-btn--ghost",onClick:this.closeAddPanel},"Annuler"),(0,e.jsx)("button",{type:"button",className:"epw-drawer-btn epw-drawer-btn--primary",onClick:this.confirmDraft},"Valider"))))))}}function F(e){i.p=e}})(),s})())}}}));