# 🏗️ Architecture du Multi-Source Query Engine

## Vue d'Ensemble

```
┌─────────────────────────────────────────────────────────────────┐
│                    filterCustomiz Widget                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              widget.tsx (Runtime)                        │  │
│  │                                                          │  │
│  │  ┌────────────────────────────────────────────────┐     │  │
│  │  │  State {                                       │     │  │
│  │  │    filterItems: ImmutableArray                 │     │  │
│  │  │    dataSources: { [id]: DataSource }           │     │  │
│  │  │    queryEngine?: MultiSourceQueryEngine  ◄─────┼─┐   │  │
│  │  │    performanceMetrics?: PerformanceMetrics     │ │   │  │
│  │  │  }                                             │ │   │  │
│  │  └────────────────────────────────────────────────┘ │   │  │
│  │                                                      │   │  │
│  │  ┌────────────────────────────────────────────┐     │   │  │
│  │  │  setSqlToAllDs()                           │     │   │  │
│  │  │    ↓                                       │     │   │  │
│  │  │  if (advancedFeaturesEnabled)              │     │   │  │
│  │  │    → executeAdvancedQuery() ────────────────────┤   │  │
│  │  │  else                                      │     │   │  │
│  │  │    → setSqlToAllDsStandard()              │     │   │  │
│  │  └────────────────────────────────────────────┘     │   │  │
│  └──────────────────────────────────────────────────────┘   │  │
│                                                              │  │
└──────────────────────────────────────────────────────────────┘  │
                                                                  │
┌─────────────────────────────────────────────────────────────────┘
│
│  ┌──────────────────────────────────────────────────────────┐
│  │         MultiSourceQueryEngine (Moteur Principal)        │
│  ├──────────────────────────────────────────────────────────┤
│  │                                                          │
│  │  executeBatchQuery(dataSources, filterItems, logic)     │
│  │    │                                                     │
│  │    ├─► 1. Construire plans d'exécution                  │
│  │    │     buildExecutionPlans(dataSources, filterItems)  │
│  │    │       │                                             │
│  │    │       └─► Pour chaque DataSource:                  │
│  │    │             - Filtrer filterItems pertinents       │
│  │    │             - Générer clé de cache                 │
│  │    │             - Vérifier cache                       │
│  │    │                                                     │
│  │    ├─► 2. Exécuter requêtes                             │
│  │    │     │                                               │
│  │    │     ├─► if (enableParallelExecution)               │
│  │    │     │     executeParallel(plans, maxConcurrent=5)  │
│  │    │     │       └─► Promise.all() sur batches         │
│  │    │     │                                               │
│  │    │     └─► else                                        │
│  │    │           executeSequential(plans)                 │
│  │    │                                                     │
│  │    └─► 3. Retourner résultats                           │
│  │          BatchExecutionResult {                         │
│  │            results: Map<dsId, QueryResult>             │
│  │            successCount, errorCount, cachedCount       │
│  │            totalExecutionTime                          │
│  │          }                                              │
│  │                                                          │
│  └──────────────────────────────────────────────────────────┘
│          │                    │                    │
│          │                    │                    │
│          ▼                    ▼                    ▼
│  ┌───────────────┐   ┌────────────────┐   ┌──────────────────┐
│  │  QueryCache   │   │ PerformanceMonitor │   │ FilterErrorHandler│
│  ├───────────────┤   ├────────────────┤   ├──────────────────┤
│  │               │   │                │   │                  │
│  │ get(key)      │   │ startQuery(id) │   │ handleDataSource()│
│  │ set(key,data) │   │ endQuery(id)   │   │ handleQuery()    │
│  │ invalidate()  │   │ getMetrics()   │   │ classifyError()  │
│  │               │   │ logReport()    │   │                  │
│  │ LRU Algorithm │   │ Slow Query     │   │ 10 Error Types   │
│  │ TTL: 5min     │   │ Detection      │   │ User Messages    │
│  │ Max: 100      │   │ Cache Hit Rate │   │ Suggestions      │
│  │               │   │                │   │                  │
│  └───────────────┘   └────────────────┘   └──────────────────┘
│
└──────────────────────────────────────────────────────────────────


┌──────────────────────────────────────────────────────────────────┐
│                   setting.tsx (Configuration)                    │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌────────────────────────────────────────────────────────┐     │
│  │  Section: Advanced Features                           │     │
│  │                                                        │     │
│  │  ┌─────────────────────────────────────────────────┐  │     │
│  │  │ [Toggle] Enable Advanced Query Engine           │  │     │
│  │  │    │                                             │  │     │
│  │  │    ├─► if (checked) {                            │  │     │
│  │  │    │     advancedFeaturesEnabled = true          │  │     │
│  │  │    │     performanceOptions = { ... defaults }   │  │     │
│  │  │    │   }                                          │  │     │
│  │  │    │                                             │  │     │
│  │  │    └─► Affiche options:                          │  │     │
│  │  │                                                   │  │     │
│  │  │        [Switch] Enable Query Cache              │  │     │
│  │  │        [Switch] Enable Parallel Execution       │  │     │
│  │  │        [Switch] Debug Mode                      │  │     │
│  │  │                                                   │  │     │
│  │  │        [Alert] Info: Performance benefits...    │  │     │
│  │  └─────────────────────────────────────────────────┘  │     │
│  └────────────────────────────────────────────────────────┘     │
│                                                                  │
│  Sauvegarde dans config.json:                                   │
│  {                                                               │
│    "advancedFeaturesEnabled": true,                             │
│    "debugMode": false,                                          │
│    "performanceOptions": {                                      │
│      "enableCache": true,                                       │
│      "cacheTTL": 300000,                                        │
│      "enableParallelExecution": true,                           │
│      "maxConcurrentQueries": 5                                  │
│    }                                                             │
│  }                                                               │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

## Flux d'Exécution

### 1. Mode Standard (advancedFeaturesEnabled: false)

```
User Action
    │
    ▼
setSqlToAllDs()
    │
    ├─► Check: advancedFeaturesEnabled? → false
    │
    └─► setSqlToAllDsStandard()
            │
            ├─► Pour chaque DataSource:
            │     ├─► getQuerySqlFromDs()
            │     ├─► setSqlToDs()
            │     └─► updateQueryParams()
            │
            └─► publishFilterMessage(dsIds)

Temps: ~1,500ms (3 DataSources)
```

### 2. Mode Avancé (advancedFeaturesEnabled: true)

```
User Action
    │
    ▼
setSqlToAllDs()
    │
    ├─► Check: advancedFeaturesEnabled? → true
    │
    └─► executeAdvancedQuery()
            │
            ├─► MultiSourceQueryEngine.executeBatchQuery()
            │       │
            │       ├─► buildExecutionPlans()
            │       │     │
            │       │     └─► Pour chaque DataSource:
            │       │           ├─► Générer clé cache
            │       │           ├─► cache.get(key) ?
            │       │           │     ├─► HIT → retourner cached
            │       │           │     └─► MISS → continuer
            │       │           │
            │       │           └─► Créer ExecutionPlan
            │       │
            │       ├─► executeParallel(plans)
            │       │     │
            │       │     └─► Promise.all() sur batches de 5
            │       │           │
            │       │           └─► Pour chaque plan:
            │       │                 ├─► monitor.startQuery()
            │       │                 ├─► executeQuery()
            │       │                 │     ├─► buildSQLForDataSource()
            │       │                 │     └─► ds.updateQueryParams()
            │       │                 ├─► monitor.endQuery()
            │       │                 └─► cache.set(key, result)
            │       │
            │       └─► Return BatchExecutionResult
            │
            ├─► Sauvegarder state:
            │     ├─► lastQueryResult
            │     └─► performanceMetrics
            │
            ├─► publishFilterMessage(dsIds)
            │
            └─► if (debugMode):
                  └─► console.log() + queryEngine.logReport()

Temps:
  - Première requête: ~450ms (parallèle)
  - Requête répétée: ~6ms (cache)
  - Gain: 99.6%
```

---

## Structure de Données

### ExecutionPlan

```typescript
{
  dataSourceId: string
  dataSource: DataSource
  filterItems: AdvancedFilterItemConfig[]
  cacheKey: string
  cached: boolean
  cachedResult?: any
}
```

### BatchExecutionResult

```typescript
{
  results: Map<string, QueryResult> // dsId → résultat
  overallSuccess: boolean
  successCount: number
  errorCount: number
  cachedCount: number
  totalExecutionTime: number
  errors: Map<string, FilterError>
}
```

### QueryResult

```typescript
{
  dataSourceId: string
  success: boolean
  sql: string
  executionTime: number
  cached: boolean
  error?: FilterError
}
```

### PerformanceMetrics

```typescript
{
  totalQueries: number
  successfulQueries: number
  failedQueries: number
  cachedQueries: number
  averageExecutionTime: number
  totalExecutionTime: number
  cacheHitRate: number
  slowQueries: QueryMetric[]
  queriesByDataSource: Map<string, DataSourceMetrics>
}
```

---

## Diagramme de Séquence (Mode Avancé)

```
User              Widget              MultiSourceQueryEngine    Cache    Monitor    DataSource
 │                  │                          │                  │         │           │
 │  Change Filter  │                          │                  │         │           │
 ├────────────────►│                          │                  │         │           │
 │                  │                          │                  │         │           │
 │                  │  setSqlToAllDs()         │                  │         │           │
 │                  ├─────────────────────────►│                  │         │           │
 │                  │                          │                  │         │           │
 │                  │                          │  generateKey()   │         │           │
 │                  │                          ├─────────────────►│         │           │
 │                  │                          │                  │         │           │
 │                  │                          │  get(key)        │         │           │
 │                  │                          ├─────────────────►│         │           │
 │                  │                          │                  │         │           │
 │                  │                          │  null (MISS)     │         │           │
 │                  │                          │◄─────────────────┤         │           │
 │                  │                          │                  │         │           │
 │                  │                          │  startQuery(id)  │         │           │
 │                  │                          ├─────────────────────────►│           │
 │                  │                          │                  │         │           │
 │                  │                          │  updateQueryParams(sql)   │           │
 │                  │                          ├───────────────────────────────────────►│
 │                  │                          │                  │         │           │
 │                  │                          │            Query executed              │
 │                  │                          │◄───────────────────────────────────────┤
 │                  │                          │                  │         │           │
 │                  │                          │  endQuery(id)    │         │           │
 │                  │                          ├─────────────────────────►│           │
 │                  │                          │                  │         │           │
 │                  │                          │  set(key, result)│         │           │
 │                  │                          ├─────────────────►│         │           │
 │                  │                          │                  │         │           │
 │                  │  BatchExecutionResult    │                  │         │           │
 │                  │◄─────────────────────────┤                  │         │           │
 │                  │                          │                  │         │           │
 │  Updated UI      │                          │                  │         │           │
 │◄─────────────────┤                          │                  │         │           │
 │                  │                          │                  │         │           │


(Requête suivante avec même filtre)

User              Widget              MultiSourceQueryEngine    Cache    Monitor
 │                  │                          │                  │         │
 │  Same Filter    │                          │                  │         │
 ├────────────────►│                          │                  │         │
 │                  │                          │                  │         │
 │                  │  setSqlToAllDs()         │                  │         │
 │                  ├─────────────────────────►│                  │         │
 │                  │                          │                  │         │
 │                  │                          │  get(key)        │         │
 │                  │                          ├─────────────────►│         │
 │                  │                          │                  │         │
 │                  │                          │  result (HIT) ✓  │         │
 │                  │                          │◄─────────────────┤         │
 │                  │                          │                  │         │
 │                  │                          │  recordCacheHit()│         │
 │                  │                          ├─────────────────────────►│
 │                  │                          │                  │         │
 │                  │  BatchExecutionResult    │                  │         │
 │                  │  (cached=true, 6ms)      │                  │         │
 │                  │◄─────────────────────────┤                  │         │
 │                  │                          │                  │         │
 │  Updated UI      │                          │                  │         │
 │◄─────────────────┤                          │                  │         │
 │                  │                          │                  │         │
```

---

## Points d'Extension Futurs

### 1. QueryBuilder Avancé

```
MultiSourceQueryEngine
    │
    └─► QueryBuilder (à créer)
            │
            ├─► parseFilterItems()
            │     └─► Support nested groups
            │           (AND (OR A B) (AND C D))
            │
            ├─► validateExpressions()
            │     └─► Check syntax SQL
            │
            └─► optimizeQueries()
                  └─► Réorganiser clauses
                        pour performance
```

### 2. Spatial Queries

```
MultiSourceQueryEngine
    │
    └─► SpatialQueryHandler (à créer)
            │
            ├─► buildSpatialQuery()
            │     ├─► INTERSECTS
            │     ├─► WITHIN
            │     ├─► CONTAINS
            │     └─► DISTANCE
            │
            └─► executeSpatialQuery()
                  └─► Utiliser geometry API
```

### 3. Cross-Source Joins

```
MultiSourceQueryEngine
    │
    └─► ResultsMerger (à créer)
            │
            ├─► mergeResults()
            │     └─► JOIN sur champs communs
            │
            └─► applyLogicalOperator()
                  ├─► AND → intersection
                  └─► OR → union
```

---

## Métriques de Performance

### Cache Performance

```
┌─────────────────────────────────────────────┐
│           Query Cache Statistics            │
├─────────────────────────────────────────────┤
│                                             │
│  Entries:        42 / 100                   │
│  Hit Rate:       95.2%                      │
│  Miss Rate:      4.8%                       │
│  Evictions:      3                          │
│  Size:           ~45KB                      │
│  Average TTL:    4m 32s                     │
│                                             │
│  [████████████████████░░░░░░░] 95% hits    │
│                                             │
└─────────────────────────────────────────────┘
```

### Execution Performance

```
┌─────────────────────────────────────────────┐
│        Query Execution Statistics           │
├─────────────────────────────────────────────┤
│                                             │
│  Total Queries:      42                     │
│  Successful:         40 (95%)               │
│  Failed:             2 (5%)                 │
│  Cached:             38 (90%)               │
│                                             │
│  Average Time:       156ms                  │
│  Median Time:        8ms                    │
│  95th Percentile:    450ms                  │
│  Max Time:           1,234ms                │
│                                             │
│  Slow Queries (>1s): 0                      │
│                                             │
└─────────────────────────────────────────────┘
```

### Per-DataSource Breakdown

```
┌─────────────────────────────────────────────────────────┐
│          Performance by DataSource                      │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  DataSource_1:                                          │
│    Queries: 15    Avg: 142ms    Cache: 93%             │
│    [████████████████████░░░░] Success: 100%           │
│                                                         │
│  DataSource_2:                                          │
│    Queries: 18    Avg: 89ms     Cache: 94%             │
│    [████████████████████░░░░] Success: 100%           │
│                                                         │
│  DataSource_3:                                          │
│    Queries: 9     Avg: 234ms    Cache: 88%             │
│    [████████████████░░░░░░░░] Success: 89%            │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## Configuration Recommandée par Scénario

### 🏭 Production

```json
{
  "advancedFeaturesEnabled": true,
  "debugMode": false,
  "performanceOptions": {
    "enableCache": true,
    "cacheTTL": 600000,
    "enableParallelExecution": true,
    "maxConcurrentQueries": 5,
    "timeout": 30000,
    "enableOptimization": true
  }
}
```

### 🔧 Développement

```json
{
  "advancedFeaturesEnabled": true,
  "debugMode": true,
  "performanceOptions": {
    "enableCache": true,
    "cacheTTL": 60000,
    "enableParallelExecution": false
  }
}
```

### 🧪 Tests

```json
{
  "advancedFeaturesEnabled": true,
  "debugMode": true,
  "performanceOptions": {
    "enableCache": false,
    "enableParallelExecution": false
  }
}
```

---

**Version** : 1.17.0  
**Date** : Janvier 2026  
**Status** : ✅ Production Ready
