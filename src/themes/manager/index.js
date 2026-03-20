import { reactive, computed } from 'vue'
import pyqt5Theme from '../pyqt5/index.js'
import elementPlusTheme from '../element-plus/index.js'

const themes = {
  pyqt5: pyqt5Theme,
  'element-plus': elementPlusTheme
}

const state = reactive({
  currentTheme: 'element-plus',
  appliedStyles: ''
})

export function useTheme() {
  const currentTheme = computed(() => themes[state.currentTheme])
  
  const availableThemes = computed(() => 
    Object.values(themes).map(t => ({
      name: t.name,
      label: t.label
    }))
  )

  const applyTheme = (themeName) => {
    if (!themes[themeName]) {
      console.warn(`Theme ${themeName} not found, using default pyqt5`)
      themeName = 'pyqt5'
    }
    
    state.currentTheme = themeName
    const theme = themes[themeName]
    
    const styleEl = document.getElementById('pyqt-theme-styles')
    if (styleEl) {
      styleEl.textContent = theme.styles
    } else {
      const newStyleEl = document.createElement('style')
      newStyleEl.id = 'pyqt-theme-styles'
      newStyleEl.textContent = theme.styles
      document.head.appendChild(newStyleEl)
    }
    
    Object.entries(theme.variables).forEach(([key, value]) => {
      document.documentElement.style.setProperty(key, value)
    })
    
    return theme
  }

  const registerTheme = (themeName, theme) => {
    themes[themeName] = theme
  }

  const getTheme = (themeName) => {
    return themes[themeName]
  }

  const initTheme = () => {
    applyTheme(state.currentTheme)
  }

  return {
    currentTheme,
    availableThemes,
    applyTheme,
    registerTheme,
    getTheme,
    initTheme
  }
}
