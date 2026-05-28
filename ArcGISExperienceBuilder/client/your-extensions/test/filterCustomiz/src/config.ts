import type {
  ImmutableObject, ImmutableArray, IMSqlExpression, IMGroupSqlExpression,
  IMUseDataSource, IMIconResult, ClauseLogic
} from 'jimu-core'

export enum FilterArrangeType {
  Block = 'BLOCK',
  Inline = 'INLINE',
  Popper = 'POPPER',
}

export enum FilterTriggerType {
  Toggle = 'TOGGLE',
  Button = 'BUTTON'
}

export enum FilterItemType {
  Single = 'SINGLE',
  Group = 'GROUP',
  Custom = 'CUSTOM'
}

export interface filterItemConfig {
  icon?: IMIconResult
  name: string
  type: FilterItemType
  useDataSources: IMUseDataSource[]
  sqlExprObj?: IMSqlExpression
  sqlExprObjForGroup?: IMGroupSqlExpression
  exprInvert?: boolean
  autoApplyWhenWidgetOpen?: boolean
  collapseFilterExprs?: boolean
}

export interface GlobalFilterMapping {
  dataSourceId: string
  fieldName: string
}

export interface GlobalFilterItem {
  id: string
  name: string
  fieldType: string // e.g., 'esriFieldTypeString', 'esriFieldTypeDate', 'esriFieldTypeInteger', 'esriFieldTypeDouble'
  mappings: GlobalFilterMapping[]
}

export interface filterConfig {
  id: string
  arrangeType: FilterArrangeType
  triggerType: FilterTriggerType
  wrap?: boolean // only for inline arrangement
  omitInternalStyle: boolean
  filterItems?: ImmutableArray<filterItemConfig>
  globalFilters?: GlobalFilterItem[]
  logicalOperator: ClauseLogic
  resetAll: boolean
  turnOffAll: boolean
}

export type IMConfig = ImmutableObject<filterConfig>
