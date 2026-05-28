# Filter Customize Widget - Advanced Multi-Source Filters

**Version** : 1.18.0  
**ArcGIS Experience Builder** : 1.17.0+  
**Date** : 29 janvier 2026

Widget de filtrage avancé pour ArcGIS Experience Builder avec support multi-sources, requêtes complexes, et optimisation performance.

---

## 📋 TABLE DES MATIÈRES

1. [Vue d'ensemble](#vue-densemble)
2. [Fonctionnalités](#fonctionnalités)
3. [Installation](#installation)
4. [Guide d'utilisation](#guide-dutilisation)
5. [Architecture](#architecture)
6. [API Reference](#api-reference)
7. [Migration & Compatibilité](#migration--compatibilité)
8. [Performance](#performance)
9. [Analyse Architecture Détaillée](PHASE1-ARCHITECTURE-ANALYSIS.md)

---

## 1. ANALYSE DE L'EXISTANT

### 1.1 Structure des Fichiers

```
filterCustomiz/
├── manifest.json                    # Métadonnées widget (v1.17.0)
├── config.json                      # Configuration par défaut
├── src/
│   ├── config.ts                    # Interfaces TypeScript (IMConfig)
│   ├── version-manager.ts           # Gestion versions
│   │
│   ├── runtime/                     # Composants d'exécution
│   │   ├── widget.tsx              # Widget principal (447 lignes) ★
│   │   ├── filter-item.tsx         # Item de filtre individuel (543 lignes) ★
│   │   ├── filter-item-ds.tsx      # Wrapper DataSource (41 lignes)
│   │   ├── style.ts                # Styles JSS
│   │   ├── utils.ts                # Utilitaires
│   │   └── translations/           # I18n (38 langues)
│   │
│   ├── setting/                     # Panneau de configuration
│   │   ├── setting.tsx             # Settings principal (994 lignes) ★
│   │   ├── filter-item-ds.tsx      # Wrapper DataSource settings
│   │   ├── filter-item.tsx         # Item de filtre settings
│   │   ├── utils.ts                # Utilitaires settings (247 lignes)
│   │   ├── style.ts                # Styles settings
│   │   └── translations/           # I18n settings
│   │
│   └── tools/
│       └── app-config-operations.ts # Extension copie widget (46 lignes)
│
└── tests/                           # Tests unitaires
    ├── utils.test.tsx
    └── widget.test.tsx
```

**★ Fichiers critiques** pour l'évolution

---

## 2. ARCHITECTURE ACTUELLE

### 2.1 Modèle de Données (config.ts)

#### Types de Filtres Supportés

```typescript
export enum FilterItemType {
  Single = 'SINGLE',    // ✅ Filtre simple 1 DataSource
  Group = 'GROUP',      // ✅ Filtre groupé multi-DataSource (MÊME champ)
  Custom = 'CUSTOM'     // ✅ Filtre custom multi-DataSource (CHAMPS différents)
}
```

#### Configuration du Widget

```typescript
export interface filterConfig {
  id: string
  arrangeType: FilterArrangeType        // BLOCK | INLINE | POPPER
  triggerType: FilterTriggerType        // TOGGLE | BUTTON
  wrap?: boolean                        // Pour INLINE seulement
  omitInternalStyle: boolean            // Masquer UI par défaut
  filterItems?: ImmutableArray<filterItemConfig>
  logicalOperator: ClauseLogic          // AND | OR (entre filtres)
  resetAll: boolean                     // Bouton "Reset All"
  turnOffAll: boolean                   // Bouton "Turn Off All"
}
```

#### Configuration d'un Item de Filtre

```typescript
export interface filterItemConfig {
  icon?: IMIconResult
  name: string
  type: FilterItemType
  useDataSources: IMUseDataSource[]     // 1+ DataSources
  
  // Pour FilterItemType.Single ou Custom
  sqlExprObj?: IMSqlExpression
  
  // Pour FilterItemType.Group
  sqlExprObjForGroup?: IMGroupSqlExpression
  
  exprInvert?: boolean                  // NOT (inversion)
  autoApplyWhenWidgetOpen?: boolean     // Auto-appliquer au chargement
  collapseFilterExprs?: boolean         // Replier les expressions
}
```

**Points clés** :

- ✅ Support multi-DataSource déjà présent (Group, Custom)
- ✅ Expressions SQL immutables (IMSqlExpression)
- ✅ Opérateurs logiques configurables (AND/OR)
- ❌ Pas de filtres imbriqués (nested groups)
- ❌ Pas de requêtes spatiales natives

---

### 2.2 Flux de Données Principal (runtime/widget.tsx)

#### Architecture Composant Principal

```typescript
export default class Widget extends React.PureComponent<AllWidgetProps<IMConfig>, State> {
  static versionManager = versionManager

  state = {
    popperVersion: number              // Version pour forcer re-render Popper
    isOpen: boolean                    // État Popper ouvert/fermé
    filterItems: ImmutableArray<filterItemConfig>
    dataSources: { [dsId: string]: DataSource }
    outputDataSourceIsNotReady: { [dsId: string]: boolean }
  }
}
```

#### Cycle de Vie et Gestion des Filtres

**1. Initialisation**

```typescript
componentDidMount() {
  // 1. Chargement des DataSources via DataSourceComponent
  // 2. Callback: onCreateDataSourceCreatedOrFailed()
  // 3. Stockage dans state.dataSources
}
```

**2. Application des Filtres**

```typescript
// FLUX : User Change → onFilterItemChange → setSqlToAllDs → publishFilterMessage

onFilterItemChange(index, dataSource, sqlExprObj, applied) {
  // 1. Mise à jour state.filterItems[index]
  // 2. Recalcul SQL pour toutes les DataSources
  // 3. Si nécessaire, appel setSqlToAllDs()
}

setSqlToAllDs(dss = this.state.dataSources, filterItems = this.props.config.filterItems) {
  Object.keys(dss).forEach(dsId => {
    const ds = dss[dsId]
    const sqlResult = this.getQuerySqlFromDs(ds, filterItems) // ★ Méthode critique
    this.setSqlToDs(ds, sqlResult)
    if (SQL a changé) {
      dsIds.push(ds.id)
    }
  })
  this.publishFilterMessage(dsIds) // ★ Broadcast message
}
```

**3. Construction de la Requête SQL**

```typescript
getQuerySqlFromDs(dataSource, filterItems): { sql: string, sqlExpression } {
  const sqlExprs = []
  
  filterItems.forEach(item => {
    // Collecter SQLs si autoApplied ou omitInternalStyle avec 1 clause
    if (item.autoApplyWhenWidgetOpen || (omit && shownClauses === 1)) {
      
      // Type Group : extraction depuis GroupSQLExpression
      if (item.type === FilterItemType.Group) {
        sqlExprObj = dataSourceUtils.getSQLExpressionFromGroupSQLExpression(
          item.sqlExprObjForGroup, 
          dataSource
        )
      }
      // Type Single/Custom : utilisation directe
      else if (item.useDataSources.includes(dataSource.id)) {
        sqlExprObj = item.sqlExprObj
      }
      
      if (sqlExprObj) {
        const sqlResult = dataSourceUtils.getArcGISSQL(sqlExprObj, dataSource)
        if (sqlResult.sql) {
          sqlExprs.push(sqlResult.sqlExpression)
        }
      }
    }
  })
  
  // Fusion avec opérateur logique (AND/OR)
  if (sqlExprs.length > 1) {
    sqlExpression = dataSourceUtils.getMergedSQLExpressions(
      sqlExprs, 
      dataSource, 
      this.props.config.logicalOperator  // ClauseLogic.And ou .Or
    )
  }
  
  return { sql: sqlExpression?.sql || '', sqlExpression }
}
```

**4. Application à la DataSource**

```typescript
setSqlToDs(dataSource, sqlResult) {
  if (dataSource) {
    const queryParams = { 
      where: sqlResult.sql, 
      sqlExpression: sqlResult.sqlExpression 
    }
    (dataSource as QueriableDataSource).updateQueryParams(queryParams, this.props.id)
  }
}
```

**5. Broadcasting**

```typescript
publishFilterMessage(dataSourceIds: string[]) {
  MessageManager.getInstance().publishMessage(
    new DataSourceFilterChangeMessage(this.props.id, dataSourceIds)
  )
}
```

---

### 2.3 Architecture Filter Item (runtime/filter-item.tsx)

#### Composant Filter Item

```typescript
export default class FilterItem extends React.PureComponent<Props, State> {
  state = {
    isOpen: boolean                    // Popper ouvert
    applied: boolean                   // Filtre actif
    collapsed: boolean                 // Expressions repliées
    sqlExprObj: IMSqlExpression
    sqlChanged: boolean                // Pour état bouton Apply
    outputWidgetLabel: string
    popperVersion: number
    SqlExpressionBuilder: any          // Lazy-loaded pour Custom
  }
}
```

#### Modes de Rendu

**1. FilterItemType.Single**

```typescript
// Utilise SqlExpressionRuntime (jimu-ui/basic/sql-expression-runtime)
<SqlExpressionRuntime
  widgetId={this.props.widgetId}
  dataSource={this.props.selectedDs}
  expression={this.state.sqlExprObj}
  onChange={this.onSqlExpressionChange}
/>
```

**2. FilterItemType.Custom**

```typescript
// Charge dynamiquement SqlExpressionBuilder
loadSqlExpressionBuilder() {
  moduleLoader.loadModule('jimu-ui/advanced/sql-expression-builder')
    .then(modules => {
      this.setState({ SqlExpressionBuilder: modules?.SqlExpressionBuilder })
    })
}

// Affiche sélecteur de DataSource + Builder
<Select onChange={changement DataSource}>
  {config.useDataSources.map(ds => <Option>{ds.label}</Option>)}
</Select>

<this.state.SqlExpressionBuilder
  mode={SqlExpressionMode.Simple}
  dataSource={selectedDs}
  expression={this.state.sqlExprObj}
  onChange={this.onSqlExpressionChange}
/>
```

**3. FilterItemType.Group**

```typescript
getSqlExprObjFromItem() {
  if (config.type === FilterItemType.Group) {
    // Extraction d'affichage depuis GroupSQLExpression
    return dataSourceUtils.getDisplayedSQLExpressionFromGroupSQLExpression(
      config.sqlExprObjForGroup, 
      selectedDs, 
      this.formatMessage
    )
  }
  return config.sqlExprObj
}
```

---

### 2.4 Gestion des DataSources

#### Wrapper DataSource (runtime/filter-item-ds.tsx)

```typescript
export default class FilterItemDataSource extends React.PureComponent {
  onDataSourceCreated = (ds) => {
    this.props.onCreateDataSourceCreatedOrFailed(useDataSource.dataSourceId, ds)
  }

  onDataSourceInfoChange = (info) => {
    this.props.onIsDataSourceNotReady(useDataSource.dataSourceId, info?.status)
  }

  componentWillUnmount() {
    // Nettoyage : notifier que la DataSource n'est plus disponible
    this.props.onCreateDataSourceCreatedOrFailed(dataSourceId, null)
    this.props.onIsDataSourceNotReady(dataSourceId, DataSourceStatus.NotReady)
  }
}
```

#### Tracking des DataSources dans Widget Principal

```typescript
// Callback depuis FilterItemDataSource
onCreateDataSourceCreatedOrFailed(dataSourceId, dataSource) {
  this.setState(state => {
    const newDataSources = Object.assign({}, state.dataSources)
    newDataSources[dataSourceId] = dataSource  // null si failed
    return { dataSources: newDataSources }
  })
}

// Déclenchement auto-apply après chargement complet
applyAutoFiltersAtStart() {
  if (this._autoApplyInit) {
    const dsLength = Object.keys(this.state.dataSources).length
    if (dsLength === this.props.useDataSources?.length) {
      setTimeout(() => {
        this.setSqlToAllDs()
        this._autoApplyInit = false
      }, 0)
    }
  }
}
```

---

## 3. POINTS D'EXTENSION IDENTIFIÉS

### 3.1 Extension Critique : Query Builder Avancé

#### Situation Actuelle

```typescript
// runtime/filter-item.tsx - Ligne ~380
<SqlExpressionRuntime
  widgetId={this.props.widgetId}
  dataSource={this.props.selectedDs}
  expression={this.state.sqlExprObj}
  onChange={this.onSqlExpressionChange}
/>
```

**Limitations** :

- ❌ Interface utilisateur basique
- ❌ Pas de filtres imbriqués (nested groups)
- ❌ Opérateurs limités (LIKE, =, >, <, BETWEEN, IN)
- ❌ Pas de fonctions SQL (UPPER, DATE_PART, etc.)
- ❌ Pas de requêtes spatiales natives

#### Point d'Extension Proposé

```typescript
// NOUVEAU : Advanced Query Builder Component
import { AdvancedQueryBuilder } from './advanced-query-builder'

// Toggle mode Simple ↔ Advanced
const [queryMode, setQueryMode] = useState<'simple' | 'advanced'>('simple')

{queryMode === 'simple' ? (
  <SqlExpressionRuntime {...existingProps} />
) : (
  <AdvancedQueryBuilder
    widgetId={this.props.widgetId}
    dataSource={this.props.selectedDs}
    expression={this.state.sqlExprObj}
    onChange={this.onSqlExpressionChange}
    features={{
      nestedGroups: true,           // Groupes imbriqués
      sqlFunctions: true,           // UPPER, LOWER, DATE_PART, etc.
      spatialQueries: true,         // ST_Intersects, ST_Within, etc.
      customOperators: ['REGEX', 'STARTS_WITH', 'ENDS_WITH'],
      subqueries: true              // Support sous-requêtes
    }}
  />
)}
```

**Compatibilité** :

- ✅ Mode Simple par défaut (existant)
- ✅ Mode Advanced optionnel (nouveau)
- ✅ Migration transparente (IMSqlExpression étendu)

---

### 3.2 Extension : Multi-Source Manager

#### Situation Actuelle

```typescript
// runtime/widget.tsx - Ligne ~165
getQuerySqlFromDs(dataSource, filterItems) {
  // Boucle sur filterItems
  // Collecte SQL pour UNE DataSource à la fois
  // Fusion avec logicalOperator
}
```

**Limitations** :

- ❌ Pas de requêtes cross-DataSource natives
- ❌ Pas de jointures entre sources
- ❌ Performance : N requêtes pour N DataSources

#### Point d'Extension Proposé

```typescript
// NOUVEAU : Multi-Source Query Engine
export class MultiSourceQueryEngine {
  constructor(dataSources: DataSource[], filterItems: filterItemConfig[]) {}
  
  // Optimisation : batch queries
  async executeBatchQuery(): Promise<Map<string, QueryResult>> {
    // 1. Regrouper filtres par DataSource
    // 2. Paralléliser requêtes (Promise.all)
    // 3. Retourner résultats indexés
  }
  
  // Requêtes cross-source (si même backend)
  async executeCrossSourceQuery(
    joins: Array<{source1: string, field1: string, source2: string, field2: string}>
  ): Promise<QueryResult> {
    // Support jointures si DataSources partagent même FeatureService
  }
  
  // Fusion résultats (union, intersection)
  mergeResults(
    results: QueryResult[], 
    operation: 'union' | 'intersect' | 'difference'
  ): QueryResult {}
}
```

**Usage dans Widget** :

```typescript
// runtime/widget.tsx - Nouvelle méthode
async executeAdvancedQuery() {
  const engine = new MultiSourceQueryEngine(
    this.state.dataSources, 
    this.state.filterItems
  )
  
  const results = await engine.executeBatchQuery()
  
  // Application des résultats
  results.forEach((result, dsId) => {
    this.setSqlToDs(this.state.dataSources[dsId], result.sql)
  })
  
  this.publishFilterMessage(Array.from(results.keys()))
}
```

---

### 3.3 Extension : Advanced Filter Engine

#### Situation Actuelle

```typescript
// config.ts
export interface filterItemConfig {
  sqlExprObj?: IMSqlExpression           // Simple expression
  sqlExprObjForGroup?: IMGroupSqlExpression  // Groupe
}
```

**Limitations** :

- ❌ Pas de filtres imbriqués (nested)
- ❌ Pas de filtres conditionnels (IF-THEN)
- ❌ Pas de templates réutilisables

#### Point d'Extension Proposé

```typescript
// NOUVEAU : config-advanced.ts
export interface AdvancedFilterItemConfig extends filterItemConfig {
  // Filtres imbriqués
  nestedFilters?: {
    operator: ClauseLogic          // AND | OR
    filters: AdvancedFilterItemConfig[]
  }
  
  // Filtres conditionnels
  conditionalFilters?: {
    condition: IMSqlExpression     // IF condition
    thenFilters: AdvancedFilterItemConfig[]
    elseFilters?: AdvancedFilterItemConfig[]
  }
  
  // Templates
  templateId?: string              // Référence à un template sauvegardé
  templateParams?: { [key: string]: any }
  
  // Requêtes spatiales
  spatialQuery?: {
    type: 'intersects' | 'within' | 'contains' | 'distance'
    geometry: __esri.Geometry
    distance?: number
    unit?: 'meters' | 'kilometers' | 'miles'
  }
  
  // Mode avancé activé
  advancedMode?: boolean
}

// Rétrocompatibilité
export type IMAdvancedConfig = ImmutableObject<{
  ...filterConfig,
  filterItems?: ImmutableArray<AdvancedFilterItemConfig>
  advancedFeaturesEnabled?: boolean
}>
```

**Migration automatique** :

```typescript
// version-manager.ts - Nouvelle version
export class VersionManager {
  async upgradeFrom_1_17_to_1_18(oldConfig: IMConfig): Promise<IMAdvancedConfig> {
    return oldConfig.set('advancedFeaturesEnabled', false) as IMAdvancedConfig
    // Pas de breaking change : advancedMode par défaut à false
  }
}
```

---

### 3.4 Extension : Enhanced Config Panel

#### Situation Actuelle

```typescript
// setting/setting.tsx - Ligne ~90
<FilterItem
  type={this.state.typeForItemPanel}
  useDataSource={...}
  onSqlExpressionChange={this.sqlExprBuilderChange}
/>
```

**Limitations** :

- ❌ UI complexe pour configuration avancée
- ❌ Pas de prévisualisation résultats
- ❌ Pas de validation expressions SQL
- ❌ Pas de templates prédéfinis

#### Point d'Extension Proposé

```typescript
// NOUVEAU : setting/advanced-config-panel.tsx
export const AdvancedConfigPanel = (props: AdvancedConfigPanelProps) => {
  return (
    <div className="advanced-config-panel">
      {/* Toggle Simple/Advanced */}
      <SettingRow label="Mode">
        <Switch 
          checked={isAdvancedMode} 
          onChange={toggleAdvancedMode}
        />
        <span>{isAdvancedMode ? 'Advanced' : 'Simple'}</span>
      </SettingRow>
      
      {isAdvancedMode && (
        <>
          {/* Visual Query Builder */}
          <SettingSection title="Query Builder">
            <VisualQueryBuilder
              dataSources={props.dataSources}
              onQueryChange={handleQueryChange}
            />
          </SettingSection>
          
          {/* Prévisualisation */}
          <SettingSection title="Preview">
            <QueryPreview
              dataSource={selectedDs}
              query={currentQuery}
              maxResults={10}
            />
          </SettingSection>
          
          {/* Templates */}
          <SettingSection title="Templates">
            <TemplateSelector
              templates={savedTemplates}
              onTemplateSelect={applyTemplate}
              onTemplateSave={saveAsTemplate}
            />
          </SettingSection>
          
          {/* Validation SQL */}
          <SettingSection title="Validation">
            <SqlValidator
              expression={currentExpression}
              dataSource={selectedDs}
            />
          </SettingSection>
        </>
      )}
    </div>
  )
}
```

---

## 4. DÉPENDANCES & API

### 4.1 Dépendances Jimu Core

**Actuellement utilisées** :

```typescript
// jimu-core
import {
  React,                          // ✅ React 18.x (fourni par ExB)
  classNames,                     // ✅ Gestion classes CSS
  jsx,                            // ✅ Emotion JSS
  AllWidgetProps,                 // ✅ Props widget typées
  DataSource,                     // ✅ Interface DataSource
  QueriableDataSource,            // ✅ DataSource avec query()
  DataSourceManager,              // ✅ Singleton gestion DataSources
  dataSourceUtils,                // ✅ Utilitaires SQL ★
  MessageManager,                 // ✅ Pub/Sub messages ★
  DataSourceFilterChangeMessage,  // ✅ Message broadcast ★
  ImmutableObject,                // ✅ Immutabilité
  Immutable,                      // ✅ Helpers immutables
  IMSqlExpression,                // ✅ Interface expression SQL ★
  IMGroupSqlExpression,           // ✅ Interface groupe SQL ★
  ClauseLogic,                    // ✅ AND | OR
  SqlQueryParams,                 // ✅ Params requête
  DataSourceStatus                // ✅ NotReady | LoadError | Loaded
}
```

**Méthodes critiques dataSourceUtils** :

```typescript
// dataSourceUtils - API complète
dataSourceUtils.getSQLExpressionFromGroupSQLExpression(
  groupExpr: IMGroupSqlExpression,
  dataSource: DataSource
): IMSqlExpression

dataSourceUtils.getDisplayedSQLExpressionFromGroupSQLExpression(
  groupExpr: IMGroupSqlExpression,
  dataSource: DataSource,
  formatMessage: Function
): IMSqlExpression

dataSourceUtils.getArcGISSQL(
  sqlExpr: IMSqlExpression,
  dataSource: DataSource
): { sql: string, sqlExpression: IMSqlExpression }

dataSourceUtils.getMergedSQLExpressions(
  sqlExprs: IMSqlExpression[],
  dataSource: DataSource,
  logicalOperator: ClauseLogic
): IMSqlExpression

dataSourceUtils.areDerivedFromSameMain(
  dsId1: string,
  dsId2: string
): boolean
```

---

### 4.2 Dépendances jimu-ui

**Runtime** :

```typescript
// jimu-ui
import { 
  WidgetPlaceholder,              // ✅ Placeholder si pas de filtres
  Button, Icon, Popper,           // ✅ Composants UI
  Badge, Switch, Card,            // ✅ UI controls
  Alert, Select, Option, Label    // ✅ UI inputs
}

// jimu-ui/basic/sql-expression-runtime
import { 
  SqlExpressionRuntime,           // ✅ Composant affichage/édition SQL ★
  getShownClauseNumberByExpression,
  getTotalClauseNumberByExpression
}
```

**Settings** :

```typescript
// jimu-ui/advanced/setting-components
import { 
  SettingSection, SettingRow,     // ✅ Layout settings
  SidePopper                      // ✅ Popper settings
}

// jimu-ui/basic/sql-expression-runtime
import { 
  getJimuFieldNamesBySqlExpression,
  getUpdatedGroupExpression
}

// jimu-ui/advanced/sql-expression-builder (lazy)
moduleLoader.loadModule('jimu-ui/advanced/sql-expression-builder')
  .then(modules => {
    this.setState({ SqlExpressionBuilder: modules?.SqlExpressionBuilder })
  })
```

---

### 4.3 API ArcGIS Maps SDK (Potentielle)

**Pour requêtes spatiales avancées** :

```typescript
// esri/rest/query
import Query from 'esri/rest/query'
import * as query from 'esri/rest/query'

// esri/geometry
import Polygon from 'esri/geometry/Polygon'
import Point from 'esri/geometry/Point'
import * as geometryEngine from 'esri/geometry/geometryEngine'

// Exemple : Requête spatiale
const spatialQuery = new Query({
  geometry: userDrawnPolygon,
  spatialRelationship: 'intersects',
  where: 'category = "residential"',
  returnGeometry: false,
  outFields: ['*']
})

const results = await queryFeatures(featureLayerUrl, spatialQuery)
```

**Support dans AdvancedFilterItemConfig** :

```typescript
export interface AdvancedFilterItemConfig {
  spatialQuery?: {
    geometry: __esri.Geometry
    spatialRelationship: 'intersects' | 'within' | 'contains' | 'touches' | 'crosses'
    distance?: number
    unit?: __esri.LinearUnits
  }
}
```

---

## 5. PATTERNS DE CONFIGURATION

### 5.1 Pattern Immutable Configuration

**Principe ESRI** :

```typescript
// ✅ CORRECT : Utilisation set() pour mutation
const newConfig = oldConfig.set('filterItems', updatedItems)

// ❌ INCORRECT : Mutation directe
oldConfig.filterItems = updatedItems  // INTERDIT
```

**Nested updates** :

```typescript
// Mise à jour imbriquée avec setIn()
const newConfig = oldConfig.setIn(
  ['filterItems', 0, 'sqlExprObj'], 
  newSqlExpression
)

// Pour arrays
const updatedItems = oldConfig.filterItems.set(index, newItem)
const newConfig = oldConfig.set('filterItems', updatedItems)
```

---

### 5.2 Pattern DataSource Management

**Tracking des DataSources** :

```typescript
// Pattern actuel (widget.tsx)
state = {
  dataSources: { [dsId: string]: DataSource }
}

// Callback pour chaque DataSource
onCreateDataSourceCreatedOrFailed(dataSourceId, dataSource) {
  this.setState(state => ({
    dataSources: {
      ...state.dataSources,
      [dataSourceId]: dataSource  // null si failed
    }
  }))
}

// Utilisation
Object.keys(this.state.dataSources).forEach(dsId => {
  const ds = this.state.dataSources[dsId]
  if (ds) {
    // Traiter DataSource
  }
})
```

**Extension proposée** :

```typescript
// NOUVEAU : DataSource Registry avec métadonnées
interface DataSourceMetadata {
  dataSource: DataSource
  status: DataSourceStatus
  lastQuery?: string
  lastQueryTime?: number
  errorMessage?: string
}

state = {
  dataSourceRegistry: Map<string, DataSourceMetadata>
}

// Méthodes helpers
getHealthyDataSources(): DataSource[] {
  return Array.from(this.state.dataSourceRegistry.values())
    .filter(meta => meta.status === DataSourceStatus.Loaded && meta.dataSource)
    .map(meta => meta.dataSource)
}
```

---

### 5.3 Pattern Message Broadcasting

**Pattern actuel** :

```typescript
publishFilterMessage(dataSourceIds: string[]) {
  MessageManager.getInstance().publishMessage(
    new DataSourceFilterChangeMessage(this.props.id, dataSourceIds)
  )
}
```

**Extension pour feedback utilisateur** :

```typescript
// NOUVEAU : Enrichir messages avec métadonnées
class EnhancedDataSourceFilterChangeMessage extends DataSourceFilterChangeMessage {
  constructor(
    widgetId: string,
    dataSourceIds: string[],
    public metadata: {
      appliedFiltersCount: number
      queryExecutionTime: number
      resultCount?: number
      errors?: string[]
    }
  ) {
    super(widgetId, dataSourceIds)
  }
}

// Usage
publishFilterMessage(dataSourceIds, metadata) {
  MessageManager.getInstance().publishMessage(
    new EnhancedDataSourceFilterChangeMessage(
      this.props.id, 
      dataSourceIds,
      {
        appliedFiltersCount: this.state.filterItems.filter(f => f.autoApplyWhenWidgetOpen).length,
        queryExecutionTime: Date.now() - startTime,
        resultCount: totalResults
      }
    )
  )
}
```

---

## 6. PLAN DE COMPATIBILITÉ

### 6.1 Migration Automatique

#### Version Manager Pattern

```typescript
// src/version-manager.ts - Extension
import { BaseVersionManager } from 'jimu-core'

class FilterVersionManager extends BaseVersionManager {
  versions = [
    {
      version: '1.17.0',
      description: 'Version initiale',
      upgrader: (oldConfig) => oldConfig
    },
    {
      version: '1.18.0',
      description: 'Support filtres avancés',
      upgrader: (oldConfig: IMConfig): IMAdvancedConfig => {
        return oldConfig.set('advancedFeaturesEnabled', false)
          .set('filterItems', oldConfig.filterItems.map(item => ({
            ...item,
            advancedMode: false  // Mode simple par défaut
          })))
      }
    },
    {
      version: '1.19.0',
      description: 'Support requêtes spatiales',
      upgrader: (oldConfig: IMAdvancedConfig) => {
        return oldConfig.set('spatialQueriesEnabled', false)
      }
    }
  ]
}

export const versionManager = new FilterVersionManager()
```

---

### 6.2 Toggle Mode Simple ↔ Advanced

#### UI Settings Toggle

```typescript
// setting/setting.tsx - Nouvelle section
<SettingSection title={this.i18nMessage('filterMode')}>
  <SettingRow label={this.i18nMessage('enableAdvancedMode')}>
    <Switch
      checked={this.props.config.advancedFeaturesEnabled}
      onChange={(evt) => {
        this.updateConfigForOptions(
          'advancedFeaturesEnabled', 
          evt.target.checked,
          true
        )
      }}
    />
  </SettingRow>
  
  {this.props.config.advancedFeaturesEnabled && (
    <Alert type="info" size="small" className="mt-2">
      {this.i18nMessage('advancedModeWarning')}
      {/* "Advanced mode enables nested groups, SQL functions, and spatial queries. 
          Filters created in advanced mode may not be editable in simple mode." */}
    </Alert>
  )}
</SettingSection>
```

#### Runtime Toggle (par Filter Item)

```typescript
// runtime/filter-item.tsx - Extension
<div className="filter-mode-toggle mb-2">
  <Button
    size="sm"
    type={this.state.advancedMode ? 'default' : 'primary'}
    onClick={() => this.toggleFilterMode('simple')}
  >
    Simple
  </Button>
  <Button
    size="sm"
    type={this.state.advancedMode ? 'primary' : 'default'}
    onClick={() => this.toggleFilterMode('advanced')}
  >
    Advanced
  </Button>
</div>

{this.state.advancedMode ? (
  <AdvancedQueryBuilder {...props} />
) : (
  <SqlExpressionRuntime {...props} />
)}
```

---

### 6.3 Validation de Compatibilité

```typescript
// NOUVEAU : utils/compatibility-checker.ts
export class CompatibilityChecker {
  
  // Vérifier si un filtre avancé peut être converti en simple
  static canConvertToSimpleMode(
    filterItem: AdvancedFilterItemConfig
  ): { canConvert: boolean, reason?: string } {
    
    if (filterItem.nestedFilters) {
      return { 
        canConvert: false, 
        reason: 'Nested groups are not supported in simple mode' 
      }
    }
    
    if (filterItem.spatialQuery) {
      return { 
        canConvert: false, 
        reason: 'Spatial queries are not supported in simple mode' 
      }
    }
    
    if (filterItem.conditionalFilters) {
      return { 
        canConvert: false, 
        reason: 'Conditional filters are not supported in simple mode' 
      }
    }
    
    // Vérifier opérateurs SQL supportés
    const unsupportedOps = this.findUnsupportedOperators(filterItem.sqlExprObj)
    if (unsupportedOps.length > 0) {
      return { 
        canConvert: false, 
        reason: `Unsupported operators: ${unsupportedOps.join(', ')}` 
      }
    }
    
    return { canConvert: true }
  }
  
  // Convertir filtre avancé → simple (si possible)
  static convertToSimpleMode(
    filterItem: AdvancedFilterItemConfig
  ): filterItemConfig | null {
    const { canConvert, reason } = this.canConvertToSimpleMode(filterItem)
    
    if (!canConvert) {
      console.warn(`Cannot convert filter to simple mode: ${reason}`)
      return null
    }
    
    // Extraire uniquement les propriétés compatibles
    const { nestedFilters, conditionalFilters, spatialQuery, advancedMode, ...simpleProps } = filterItem
    return simpleProps as filterItemConfig
  }
}
```

**Usage dans Settings** :

```typescript
// setting/setting.tsx
onAdvancedModeToggle = (filterIndex: number, enabled: boolean) => {
  const currentItem = this.props.config.filterItems[filterIndex]
  
  if (!enabled) {
    // Conversion Advanced → Simple
    const checker = new CompatibilityChecker()
    const { canConvert, reason } = checker.canConvertToSimpleMode(currentItem)
    
    if (!canConvert) {
      // Afficher alerte
      this.setState({
        showCompatibilityWarning: true,
        compatibilityWarningMessage: reason
      })
      return
    }
    
    const simpleItem = checker.convertToSimpleMode(currentItem)
    this.updateFilterItem(filterIndex, simpleItem)
  } else {
    // Conversion Simple → Advanced (toujours possible)
    this.updateFilterItem(filterIndex, {
      ...currentItem,
      advancedMode: true
    })
  }
}
```

---

## 7. RECOMMANDATIONS D'ARCHITECTURE

### 7.1 Architecture Modulaire Proposée

```
filterCustomiz/
├── src/
│   ├── config.ts                        # Config de base (✅ existant)
│   ├── config-advanced.ts               # 🆕 Extension config avancée
│   │
│   ├── runtime/
│   │   ├── widget.tsx                   # Widget principal (✅ existant)
│   │   ├── filter-item.tsx              # Filter item (✅ existant)
│   │   │
│   │   ├── advanced/                    # 🆕 Composants avancés
│   │   │   ├── advanced-query-builder.tsx
│   │   │   ├── nested-group-builder.tsx
│   │   │   ├── spatial-query-builder.tsx
│   │   │   └── conditional-filter-builder.tsx
│   │   │
│   │   ├── engines/                     # 🆕 Moteurs de requête
│   │   │   ├── multi-source-query-engine.ts
│   │   │   ├── sql-optimizer.ts
│   │   │   └── query-cache.ts
│   │   │
│   │   └── utils/                       # ✅ existant + extensions
│   │       ├── compatibility-checker.ts  # 🆕 Vérification compatibilité
│   │       ├── query-builder-utils.ts    # 🆕 Helpers query builder
│   │       └── performance-monitor.ts    # 🆕 Monitoring performance
│   │
│   ├── setting/
│   │   ├── setting.tsx                  # Settings principal (✅ existant)
│   │   │
│   │   ├── advanced/                    # 🆕 Panels config avancée
│   │   │   ├── advanced-config-panel.tsx
│   │   │   ├── query-preview.tsx
│   │   │   ├── template-manager.tsx
│   │   │   └── sql-validator.tsx
│   │   │
│   │   └── utils.ts                     # ✅ existant
│   │
│   ├── templates/                       # 🆕 Templates prédéfinis
│   │   ├── common-filters.json
│   │   ├── spatial-queries.json
│   │   └── complex-queries.json
│   │
│   └── version-manager.ts               # ✅ Extension avec migrations
```

---

### 7.2 Principes de Design

#### 1. **Separation of Concerns**

```typescript
// ✅ BON : Responsabilités séparées
class QueryEngine {
  buildQuery() { /* ... */ }
}

class QueryExecutor {
  executeQuery() { /* ... */ }
}

class QueryOptimizer {
  optimizeQuery() { /* ... */ }
}

// ❌ MAUVAIS : Tout dans un composant
class FilterItem {
  buildQuery() { /* ... */ }
  executeQuery() { /* ... */ }
  optimizeQuery() { /* ... */ }
  render() { /* ... */ }
}
```

---

#### 2. **Lazy Loading des Modules Lourds**

```typescript
// Pattern actuel (filter-item.tsx)
loadSqlExpressionBuilder() {
  moduleLoader.loadModule('jimu-ui/advanced/sql-expression-builder')
    .then(modules => this.setState({ SqlExpressionBuilder: modules }))
}

// Extension : Lazy load tous les modules avancés
class ModuleRegistry {
  private loadedModules = new Map()
  
  async loadAdvancedModule(name: string) {
    if (this.loadedModules.has(name)) {
      return this.loadedModules.get(name)
    }
    
    const module = await moduleLoader.loadModule(`advanced/${name}`)
    this.loadedModules.set(name, module)
    return module
  }
}
```

---

#### 3. **Caching & Performance**

```typescript
// NOUVEAU : Query Cache
class QueryCache {
  private cache = new Map<string, { result: any, timestamp: number }>()
  private maxAge = 60000  // 1 minute
  
  getCachedResult(queryKey: string): any | null {
    const cached = this.cache.get(queryKey)
    if (!cached) return null
    
    if (Date.now() - cached.timestamp > this.maxAge) {
      this.cache.delete(queryKey)
      return null
    }
    
    return cached.result
  }
  
  setCachedResult(queryKey: string, result: any) {
    this.cache.set(queryKey, { result, timestamp: Date.now() })
  }
  
  // Générer clé de cache depuis SQL + DataSource
  static generateKey(sql: string, dataSourceId: string): string {
    return `${dataSourceId}:${btoa(sql)}`
  }
}
```

**Usage** :

```typescript
// runtime/widget.tsx - Extension setSqlToDs
setSqlToDs(dataSource, sqlResult) {
  const cacheKey = QueryCache.generateKey(sqlResult.sql, dataSource.id)
  const cached = this.queryCache.getCachedResult(cacheKey)
  
  if (cached) {
    console.log('[QueryCache] Cache hit for', dataSource.getLabel())
    return  // Pas de requête si résultat en cache
  }
  
  const queryParams = { where: sqlResult.sql, sqlExpression: sqlResult.sqlExpression }
  (dataSource as QueriableDataSource).updateQueryParams(queryParams, this.props.id)
  
  // Sauvegarder en cache après exécution
  this.queryCache.setCachedResult(cacheKey, sqlResult)
}
```

---

#### 4. **Error Handling & User Feedback**

```typescript
// NOUVEAU : Error Handler centralisé
class FilterErrorHandler {
  static handleDataSourceError(error: Error, dataSourceId: string) {
    console.error(`[DataSource Error] ${dataSourceId}:`, error)
    
    return {
      type: 'error' as const,
      message: this.getUserFriendlyMessage(error),
      dataSourceId,
      timestamp: Date.now()
    }
  }
  
  static handleQueryError(error: Error, sql: string) {
    console.error('[Query Error]:', error, '\nSQL:', sql)
    
    return {
      type: 'error' as const,
      message: this.getUserFriendlyMessage(error),
      sql,
      timestamp: Date.now()
    }
  }
  
  private static getUserFriendlyMessage(error: Error): string {
    // Mapping erreurs techniques → messages utilisateur
    const errorPatterns = [
      { pattern: /network/i, message: 'Network error. Please check your connection.' },
      { pattern: /timeout/i, message: 'Request timeout. Please try again.' },
      { pattern: /syntax/i, message: 'Invalid query syntax.' },
      { pattern: /permission/i, message: 'Access denied. Check your permissions.' }
    ]
    
    for (const { pattern, message } of errorPatterns) {
      if (pattern.test(error.message)) {
        return message
      }
    }
    
    return 'An error occurred. Please try again.'
  }
}
```

**Usage dans Widget** :

```typescript
state = {
  errors: Array<{ type: 'error', message: string, timestamp: number }>
}

async setSqlToDs(dataSource, sqlResult) {
  try {
    const queryParams = { where: sqlResult.sql, sqlExpression: sqlResult.sqlExpression }
    await (dataSource as QueriableDataSource).updateQueryParams(queryParams, this.props.id)
  } catch (error) {
    const errorInfo = FilterErrorHandler.handleQueryError(error, sqlResult.sql)
    this.setState(state => ({
      errors: [...state.errors, errorInfo]
    }))
  }
}
```

## 📊 MÉTRIQUES DE RÉUSSITE

### Critères de Validation

| Critère | Cible | Mesure |
|---------|-------|--------|
| **Compatibilité** | 100% filtres existants fonctionnent | Tests automatisés |
| **Performance** | <500ms latence requête | Monitoring runtime |
| **UX** | Toggle Simple ↔ Advanced sans perte données | Tests utilisateurs |
| **Couverture Tests** | >80% code coverage | Jest + coverage |
| **Bundle Size** | <+50KB vs version actuelle | Webpack bundle analyzer |

### KPIs Performance

```typescript
// NOUVEAU : Performance Monitor
class PerformanceMonitor {
  private metrics = new Map<string, number[]>()
  
  recordQueryTime(dataSourceId: string, duration: number) {
    if (!this.metrics.has(dataSourceId)) {
      this.metrics.set(dataSourceId, [])
    }
    this.metrics.get(dataSourceId).push(duration)
  }
  
  getAverageQueryTime(dataSourceId: string): number {
    const times = this.metrics.get(dataSourceId) || []
    return times.reduce((a, b) => a + b, 0) / times.length
  }
  
  getSlowQueries(threshold = 1000): Array<{ dsId: string, avgTime: number }> {
    return Array.from(this.metrics.entries())
      .map(([dsId, times]) => ({ 
        dsId, 
        avgTime: times.reduce((a, b) => a + b, 0) / times.length 
      }))
      .filter(({ avgTime }) => avgTime > threshold)
  }
}
```

---

## 🚀 NEXT STEPS

### Questions Ouvertes

1. **Requêtes Spatiales** : Intégrer drawing tools ou utiliser geometry existante uniquement ?
2. **Templates** : Stockage local (localStorage) ou serveur (portal items) ?
3. **Performance** : Limite max de filtres/sources simultanées ?
4. **Backwards Compat** : Support ExB < 1.17 nécessaire ?

---

## 📚 RÉFÉRENCES

### Documentation ESRI

- [ArcGIS Experience Builder SDK](https://developers.arcgis.com/experience-builder/)
- [Widget Development Guide](https://developers.arcgis.com/experience-builder/guide/widget-development/)
- [DataSource API](https://developers.arcgis.com/experience-builder/api-reference/jimu-core/DataSource)
- [SQL Expression Utilities](https://developers.arcgis.com/experience-builder/api-reference/jimu-core/dataSourceUtils)

### Code Source Officiel

- [Filter Widget (ESRI)](https://github.com/Esri/arcgis-experience-builder-sdk-resources/tree/master/widgets/filter)
- [Query Widget (ESRI)](https://github.com/Esri/arcgis-experience-builder-sdk-resources/tree/master/widgets/query)

### Patterns de Développement

- [Copilot Instructions](../.github/copilot-instructions.md)
- [Architecture Patterns](../.github/copilot-instructions.md#-patterns-spécifiques-au-projet)

---

**Document créé le** : 29 janvier 2026  
**Dernière mise à jour** : 29 janvier 2026  
**Auteur** : GitHub Copilot (Assistant IA)  
**Statut** : ✅ Phase 1 - Analyse Complète
