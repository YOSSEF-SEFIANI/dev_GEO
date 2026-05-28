# Règles de Style CSS pour setting.tsx - FilterCustomiz Widget

## 📋 Vue d'ensemble

Ce guide définit les conventions de style CSS utilisées dans `setting.tsx` pour le widget **filterCustomiz** d'ArcGIS Experience Builder 1.17.

---

## 🎨 Principes Généraux

### 1. Approche de Styling

**ArcGIS Experience Builder utilise 3 méthodes de styling** :

1. **Classes CSS Jimu** (préférées) : Classes du framework Jimu
2. **Classes Bootstrap** : Utilitaires Bootstrap 4.x intégrés
3. **Styles inline `style={}`** : Pour styles dynamiques uniquement
4. **CSS-in-JS avec `css=`** : Uniquement pour composants complexes

### 2. Hiérarchie de Priorité

```typescript
// ✅ PRIORITÉ 1 - Classes Jimu/Bootstrap (préféré)
<SettingRow className='w-100 d-flex justify-content-between'>

// ✅ PRIORITÉ 2 - Styles inline pour valeurs dynamiques
<div style={{ fontSize: '12px', color: this.props.theme?.ref?.palette?.neutral?.[800] }}>

// ✅ PRIORITÉ 3 - CSS-in-JS pour composants réutilisables
<div css={getStyleForWidget(this.props.theme)}>
```

---

## 📦 Classes Bootstrap Utilisées

### Layout & Flexbox

```typescript
// Largeur
'w-100'      // width: 100%
'w-75'       // width: 75%
'max-width-50' // max-width: 50%

// Display & Flex
'd-flex'                    // display: flex
'flex-column'               // flex-direction: column
'flex-grow-1'               // flex-grow: 1
'flex-shrink-0'             // flex-shrink: 0
'align-items-center'        // align-items: center
'justify-content-between'   // justify-content: space-between
'justify-content-start'     // justify-content: flex-start

// Hauteur
'h-100'      // height: 100%
```

### Spacing (Margin & Padding)

```typescript
// Margin
'mt-1'    // margin-top: 0.25rem
'mt-2'    // margin-top: 0.5rem
'mt-4'    // margin-top: 1.5rem
'ml-1'    // margin-left: 0.25rem
'ml-2'    // margin-left: 0.5rem
'mr-2'    // margin-right: 0.5rem
'm-0'     // margin: 0
'm-1'     // margin: 0.25rem

// Padding
'p-0'     // padding: 0
'p-2'     // padding: 0.5rem
'p-3'     // padding: 1rem
```

### Position & Overflow

```typescript
'overflow-auto'    // overflow: auto
```

---

## 🎯 Classes Personnalisées (style.ts)

### Container Classes

```typescript
'filter-item'                  // Conteneur principal d'un item de filtre
'filter-items-container'       // Conteneur de liste des filtres
'arrange-style-container'      // Conteneur pour options d'arrangement
'empty-placeholder'            // Placeholder quand aucun filtre
```

### Component Classes

```typescript
'filter-item-icon'             // Icône d'un item de filtre
'filter-item-name'             // Nom d'un item de filtre
'arrange_container'            // Conteneur boutons arrangement
'trigger_container'            // Conteneur boutons trigger
'omit-label'                   // Label pour option "omit"
'setting-ui-unit-list'         // Liste drag-and-drop
```

### Jimu Tree Classes

```typescript
'jimu-tree-item__body'         // Corps d'un item de l'arbre
'add-filter-btn'               // Bouton "Add Filter"
```

---

## 🧩 Patterns de Style Courants

### 1. SettingSection avec Label & Switch

```typescript
<SettingRow>
  <Label className='w-100 d-flex justify-content-between align-items-center'>
    <div>
      <div>Enable Advanced Query Engine</div>
      <div style={{ fontSize: '12px', color: this.props.theme?.ref?.palette?.neutral?.[800] }}>
        Multi-source filtering with cache & performance optimization
      </div>
    </div>
    <Switch
      checked={advancedEnabled}
      onChange={(evt) => this.handleToggle(evt.target.checked)}
    />
  </Label>
</SettingRow>
```

**Règles** :

- Label avec `w-100 d-flex justify-content-between align-items-center`
- Sous-titre avec `fontSize: '12px'` et couleur `neutral[800]`
- Switch aligné à droite via flexbox

### 2. Bouton avec Icône et Marges

```typescript
<Button
  icon
  type='tertiary'
  size='sm'
  className='p-0 ml-2 mr-2 flex-shrink-0'
  onClick={this.handleClick}
>
  <Icon icon={iconSvg} size={16} />
</Button>
```

**Règles** :

- `p-0` : Pas de padding interne
- `ml-2 mr-2` : Marges horizontales consistantes
- `flex-shrink-0` : Ne pas rétrécir dans flexbox

### 3. Conteneur Flex avec Espacement

```typescript
<div className={`filter-items-container ${filterItems.length > 1 ? 'mt-2' : 'mt-4'}`}>
  <List className='setting-ui-unit-list' />
</div>
```

**Règles** :

- Classes conditionnelles avec template literals
- Espacement adaptatif selon le contexte

### 4. Select avec Style Inline

```typescript
<select
  className='form-control'
  value={masterDataSourceId}
  onChange={(evt) => this.handleChange(evt.target.value)}
  style={{ width: '100%' }}
>
  <option value=''>-- Select Master --</option>
  {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
</select>
```

**Règles** :

- `form-control` : Classe Bootstrap pour inputs
- `width: '100%'` inline pour override si nécessaire

---

## 🌈 Thème & Couleurs

### Accès au Thème Jimu

```typescript
// Props
this.props.theme

// Palette de couleurs
this.props.theme?.ref?.palette?.neutral?.[200]   // Gris très clair
this.props.theme?.ref?.palette?.neutral?.[400]   // Gris clair
this.props.theme?.ref?.palette?.neutral?.[800]   // Gris foncé
this.props.theme?.ref?.palette?.neutral?.[1000]  // Noir

this.props.theme?.sys?.color?.primary?.light     // Couleur primaire claire
```

### Couleurs Courantes

```typescript
// Texte principal
color: theme.ref.palette.neutral[1000]

// Texte secondaire/sous-titres
color: theme.ref.palette.neutral[800]

// Fond gris clair
backgroundColor: theme.ref.palette.neutral[200]

// Bordure
borderTop: `1px solid ${theme.ref.palette.neutral[400]}`

// Bordure active (focus)
border: `2px solid ${theme.sys.color.primary.light}`
```

---

## 📏 Tailles & Spacing

### Font Sizes

```typescript
fontSize: '11px'   // Texte très petit (métriques, debug)
fontSize: '12px'   // Texte petit (sous-titres, descriptions)
fontSize: '13px'   // Texte normal
fontSize: '14px'   // Texte standard
fontSize: '16px'   // Titre de section
```

### Polished rem()

**Pour les styles CSS-in-JS** :

```typescript
import { polished } from 'jimu-core'

padding: ${polished.rem(10)} ${polished.rem(16)}
// Équivalent: padding: 0.625rem 1rem
```

### Margins Standards

```typescript
marginTop: '2px'    // Micro-ajustement
marginTop: '4px'    // Très petit
marginTop: '8px'    // Petit
marginTop: '16px'   // Standard
```

---

## 🔧 Styles Inline vs Classes

### ✅ Quand utiliser `style={}`

```typescript
// 1. Valeurs dynamiques du thème
<div style={{ color: this.props.theme?.ref?.palette?.neutral?.[800] }}>

// 2. Calculs ou conditions
<div style={{ width: `${percentage}%` }}>

// 3. Propriétés non couvertes par Bootstrap
<div style={{ cursor: 'pointer', marginTop: '2px' }}>
```

### ✅ Quand utiliser `className`

```typescript
// 1. Layouts standard
<div className='w-100 d-flex justify-content-between'>

// 2. Spacing Bootstrap
<div className='mt-2 ml-1 p-3'>

// 3. Classes personnalisées
<div className='filter-item align-items-center'>
```

### ❌ À éviter

```typescript
// ❌ NE PAS utiliser style={} pour ce qui existe en classe
<div style={{ display: 'flex', width: '100%' }}>  // Utiliser className='d-flex w-100'

// ❌ NE PAS mélanger inutilement
<div className='d-flex' style={{ display: 'block' }}>  // Conflit

// ❌ NE PAS créer des classes inline répétitives
<div style={{ fontSize: '12px', color: '#666' }}>  // Créer une classe CSS
```

---

## 🎭 CSS-in-JS avec Emotion

### Pattern getStyleForWidget()

**Fichier** : `setting/style.ts`

```typescript
import { type IMThemeVariables, css, type SerializedStyles } from 'jimu-core'

export function getStyleForWidget(theme: IMThemeVariables): SerializedStyles {
  return css`
    .custom-container {
      padding: ${polished.rem(16)};
      background-color: ${theme.ref.palette.neutral[200]};
      
      .custom-title {
        font-size: ${polished.rem(16)};
        color: ${theme.ref.palette.neutral[1000]};
      }
    }
  `
}
```

### Usage dans setting.tsx

```typescript
import { getStyleForWidget } from './style'

export default class Setting extends React.PureComponent<...> {
  render() {
    return (
      <div className='jimu-widget-setting widget-setting-filter h-100' css={getStyleForWidget(this.props.theme)}>
        {/* Contenu */}
      </div>
    )
  }
}
```

---

## 📱 Responsive & Accessibility

### Largeurs Responsives

```typescript
// Utiliser Bootstrap responsive classes
<div className='w-100 w-md-75 w-lg-50'>

// OU pourcentages
<div className='max-width-50'>
```

### ARIA Attributes

```typescript
<SettingSection
  title='Advanced Features'
  role='group'
  aria-label='Advanced Features'
>
```

**Note** : Dans ExB 1.17, `role` et `aria-label` peuvent causer des warnings TypeScript mais sont valides en HTML.

---

## 🚀 Exemples Complets

### Section Smart Group (Pattern Recommandé)

```typescript
getSmartGroupSection = () => {
  const advancedConfig = this.props.config as IMAdvancedConfig
  const smartGroupConfig = advancedConfig.smartGroupConfig || {}
  const smartGroupEnabled = smartGroupConfig.enabled || false
  const mappingsCount = this.state.smartGroupMappings.length

  return (
    <SettingSection
      title='Smart Group Filter (Phase 3)'
      role='group'
      aria-label='Smart Group Filter'
    >
      {/* Toggle Principal */}
      <SettingRow>
        <Label className='w-100 d-flex justify-content-between align-items-center'>
          <div>
            <div>Enable Smart Group Filter</div>
            <div style={{ fontSize: '12px', color: this.props.theme?.ref?.palette?.neutral?.[800] }}>
              Cross-DataSource filtering with intelligent field mapping
            </div>
          </div>
          <Switch
            checked={smartGroupEnabled}
            onChange={(evt) => this.handleToggleSmartGroup(evt.target.checked)}
          />
        </Label>
      </SettingRow>

      {/* Contenu conditionnel */}
      {smartGroupEnabled && (
        <>
          <SettingRow>
            <Alert
              form='basic'
              size='small'
              type='warning'
              text='Smart Group requires Advanced Query Engine to be enabled.'
            />
          </SettingRow>

          <SettingRow tag='label' label='Master DataSource'>
            <select
              className='form-control'
              value={masterDataSourceId}
              onChange={(evt) => this.handleChangeMasterDataSource(evt.target.value)}
              style={{ width: '100%' }}
            >
              <option value=''>-- Select Master --</option>
              {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>
          </SettingRow>

          <SettingRow>
            <Label className='w-100'>
              <div>Configure Field Mappings</div>
              <div style={{ fontSize: '12px', color: this.props.theme?.ref?.palette?.neutral?.[800], marginTop: '4px' }}>
                {mappingsCount > 0 
                  ? `✅ ${mappingsCount} mappings configured` 
                  : '⚠️ No mappings configured yet'}
              </div>
            </Label>
            <Button
              type='primary'
              className='w-100 mt-2'
              onClick={this.handleOpenSmartGroupPanel}
              disabled={!masterDataSourceId}
            >
              <PlusOutlined className='mr-1' />
              Open Field Mapper
            </Button>
          </SettingRow>
        </>
      )}
    </SettingSection>
  )
}
```

---

## ✅ Checklist de Style

Avant de commiter des modifications à `setting.tsx` :

- [ ] Utiliser `className` pour layouts Bootstrap (flex, width, spacing)
- [ ] Utiliser `style={}` uniquement pour valeurs dynamiques/thème
- [ ] Accéder au thème via `this.props.theme?.ref?.palette?.neutral?.[...]`
- [ ] Classes conditionnelles avec template literals : `` `${baseClass} ${condition ? 'extra' : ''}` ``
- [ ] Font sizes en pixels ('12px', '14px', etc.)
- [ ] Espacement cohérent : `mt-2`, `ml-2`, `p-0` pour petits, `mt-4`, `p-3` pour standards
- [ ] ARIA attributes pour accessibilité (`role`, `aria-label`)
- [ ] Classes sémantiques (`filter-item`, `arrange-style-container`)
- [ ] Pas de styles inline répétitifs (créer classe CSS-in-JS si nécessaire)
- [ ] Pas de `!important` (utiliser spécificité CSS ou `css={}`)

---

## 📚 Références

- **Bootstrap 4.x Utilities** : <https://getbootstrap.com/docs/4.6/utilities/>
- **Jimu UI Components** : `/jimu-ui` package
- **Emotion CSS-in-JS** : <https://emotion.sh/docs/introduction>
- **ArcGIS Experience Builder API** : Developer docs

---

## 🎓 Résumé en 5 Points

1. **Classes Bootstrap** pour layouts (`d-flex`, `w-100`, `mt-2`)
2. **Styles inline** pour thème dynamique et valeurs calculées
3. **CSS-in-JS** (`style.ts`) pour composants réutilisables complexes
4. **Thème Jimu** via `this.props.theme?.ref?.palette?.neutral?.[...]`
5. **Consistance** : Suivre les patterns existants dans le widget

---

**Dernière mise à jour** : 29 janvier 2026  
**Version** : ArcGIS Experience Builder 1.17.0  
**Widget** : filterCustomiz (Phase 3C intégration complète)
