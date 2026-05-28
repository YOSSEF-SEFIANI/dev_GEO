/** @jsx jsx */
import { React, jsx, DataSourceManager, Immutable, type ImmutableObject, type DataSource, type JimuFieldType, type FieldSchema, getAppStore } from 'jimu-core'
import { SettingSection, SettingRow } from 'jimu-ui/advanced/setting-components'
import { Button, TextInput, Select, Option, Collapse, Icon, Label, Alert } from 'jimu-ui'
import { type GlobalFilterItem, type GlobalFilterMapping } from '../config'
import { PlusOutlined } from 'jimu-icons/outlined/editor/plus'
import { CloseOutlined } from 'jimu-icons/outlined/editor/close'
import { DownOutlined } from 'jimu-icons/outlined/directional/down'
import { RightOutlined } from 'jimu-icons/outlined/directional/right'

interface GlobalFilterSectionProps {
  id: string
  globalFilters: GlobalFilterItem[]
  onGlobalFiltersChange: (filters: GlobalFilterItem[]) => void
}

interface State {
  openItems: { [id: string]: boolean }
}

export default class GlobalFilterSection extends React.PureComponent<GlobalFilterSectionProps, State> {
  constructor (props) {
    super(props)
    this.state = {
      openItems: {}
    }
  }

  toggleItem = (id: string) => {
    this.setState(prevState => ({
      openItems: {
        ...prevState.openItems,
        [id]: !prevState.openItems[id]
      }
    }))
  }

  addGlobalFilter = () => {
    const newFilter: GlobalFilterItem = {
      id: `gf_${Date.now()}`,
      name: 'New Global Filter',
      fieldType: 'esriFieldTypeString',
      mappings: []
    }
    const newFilters = [...(this.props.globalFilters || []), newFilter]
    this.props.onGlobalFiltersChange(newFilters)
    this.toggleItem(newFilter.id)
  }

  removeGlobalFilter = (index: number) => {
    const newFilters = [...this.props.globalFilters]
    newFilters.splice(index, 1)
    this.props.onGlobalFiltersChange(newFilters)
  }

  updateFilterProperty = (index: number, prop: keyof GlobalFilterItem, value: any) => {
    const newFilters = [...this.props.globalFilters]
    newFilters[index] = { ...newFilters[index], [prop]: value }
    // If type changes, clear mappings as they might be invalid
    if (prop === 'fieldType') {
      newFilters[index].mappings = []
    }
    this.props.onGlobalFiltersChange(newFilters)
  }

  updateMapping = (filterIndex: number, dataSourceId: string, fieldName: string) => {
    const newFilters = [...this.props.globalFilters]
    const filter = newFilters[filterIndex]
    const existingMappingIndex = filter.mappings.findIndex(m => m.dataSourceId === dataSourceId)

    const newMappings = [...filter.mappings]
    if (existingMappingIndex >= 0) {
      if (fieldName) {
        newMappings[existingMappingIndex] = { dataSourceId, fieldName }
      } else {
        // Remove mapping if no field selected
        newMappings.splice(existingMappingIndex, 1)
      }
    } else if (fieldName) {
      newMappings.push({ dataSourceId, fieldName })
    }

    newFilters[filterIndex] = { ...filter, mappings: newMappings }
    this.props.onGlobalFiltersChange(newFilters)
  }

  getAllDataSources = (): DataSource[] => {
    const dsManager = DataSourceManager.getInstance()
    const dataSources = dsManager.getDataSources()
    return Object.values(dataSources).filter(ds => ds && ds.getDataSourceJson().isDataInDataSource)
  }

  getFieldsByType = (dataSource: DataSource, type: string): FieldSchema[] => {
    const schema = dataSource.getSchema()
    if (!schema || !schema.fields) return []
    
    // Simple type matching logic
    return Object.values(schema.fields).filter(field => {
        if (type === 'esriFieldTypeString') {
            return field.type === 'esriFieldTypeString'
        } else if (type === 'esriFieldTypeDate') {
            return field.type === 'esriFieldTypeDate'
        } else if (type === 'esriFieldTypeNumber') {
            return ['esriFieldTypeInteger', 'esriFieldTypeSmallInteger', 'esriFieldTypeDouble', 'esriFieldTypeSingle'].includes(field.type)
        }
        return field.type === type
    })
  }

  render () {
    const { globalFilters } = this.props
    const dataSources = this.getAllDataSources()

    return (
      <SettingSection title="Global Filters Configuration" role='group' aria-label="Global Filters Configuration">
        <SettingRow>
            <div className="w-100">
                <p className="text-secondary" style={{fontSize: '0.85rem'}}>
                    Define global filters that apply across all data sources based on field type.
                </p>
            </div>
        </SettingRow>
        <SettingRow>
          <Button className="w-100" type="primary" onClick={this.addGlobalFilter}>
            <PlusOutlined className="mr-1"/> Add Global Filter
          </Button>
        </SettingRow>

        {globalFilters && globalFilters.map((filter, index) => (
          <div key={filter.id} className="border p-2 mb-2 rounded">
            <div className="d-flex justify-content-between align-items-center mb-2">
                <Button type="tertiary" size="sm" onClick={() => this.toggleItem(filter.id)}>
                    {this.state.openItems[filter.id] ? <DownOutlined/> : <RightOutlined/>}
                </Button>
                <TextInput 
                    size="sm" 
                    value={filter.name} 
                    onChange={e => this.updateFilterProperty(index, 'name', e.target.value)} 
                    className="flex-grow-1 mx-2"
                />
                <Button type="tertiary" icon size="sm" onClick={() => this.removeGlobalFilter(index)}>
                    <CloseOutlined/>
                </Button>
            </div>
            
            <Collapse isOpen={this.state.openItems[filter.id]}>
                <SettingRow label="Field Type">
                    <Select 
                        size="sm" 
                        value={filter.fieldType} 
                        onChange={e => this.updateFilterProperty(index, 'fieldType', e.target.value)}
                    >
                        <Option value="esriFieldTypeString">String</Option>
                        <Option value="esriFieldTypeDate">Date</Option>
                        <Option value="esriFieldTypeNumber">Number</Option>
                    </Select>
                </SettingRow>

                <div className="mt-3">
                    <Label className="mb-2 font-weight-bold">Map Fields to Data Sources:</Label>
                    {dataSources.length === 0 && <Alert type="warning" size="small">No Data Sources found.</Alert>}
                    {dataSources.map(ds => {
                        const compatibleFields = this.getFieldsByType(ds, filter.fieldType)
                        const currentMapping = filter.mappings.find(m => m.dataSourceId === ds.id)
                        const selectedValue = currentMapping ? currentMapping.fieldName : ''

                        if (compatibleFields.length === 0) return null

                        return (
                            <SettingRow key={ds.id} label={ds.getLabel()} flow="wrap">
                                <Select 
                                    size="sm" 
                                    value={selectedValue}
                                    onChange={e => this.updateMapping(index, ds.id, e.target.value)}
                                    placeholder="Select a field"
                                >
                                    <Option value="">-- None --</Option>
                                    {compatibleFields.map(f => (
                                        <Option key={f.name} value={f.name}>{f.alias || f.name}</Option>
                                    ))}
                                </Select>
                            </SettingRow>
                        )
                    })}
                </div>
            </Collapse>
          </div>
        ))}
      </SettingSection>
    )
  }
}
