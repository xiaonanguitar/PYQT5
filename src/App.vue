<template>
  <div class="app-container">
    <div class="app-window">
      <div class="app-header">
        <h1>PyQt5 风格应用</h1>
        <div class="header-right">
          <el-select 
            v-model="currentThemeName" 
            placeholder="选择主题"
            size="small"
            style="width: 120px"
            @change="handleThemeChange"
          >
            <el-option
              v-for="theme in availableThemes"
              :key="theme.name"
              :label="theme.label"
              :value="theme.name"
            />
          </el-select>
        </div>
      </div>
      
      <div class="app-content">
        <PyQtForm />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useTheme } from './themes/manager'
import PyQtForm from './components/PyQtForm.vue'

const { initTheme, availableThemes, applyTheme } = useTheme()
const currentThemeName = ref('element-plus')

onMounted(() => {
  initTheme()
})

const handleThemeChange = (themeName) => {
  applyTheme(themeName)
}
</script>

<style>
* {
  box-sizing: border-box;
}

html, body {
  margin: 0;
  padding: 0;
  min-height: 100vh;
}

#app {
  min-height: 100vh;
}

.app-container {
  min-height: 100vh;
  padding: 20px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
}

.app-window {
  width: 100%;
  max-width: 800px;
}

.app-header {
  background: linear-gradient(180deg, #0078d4 0%, #005a9e 100%);
  color: #ffffff;
  padding: 12px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
}

.app-header h1 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.app-content {
  padding: 20px;
  background: #e5e5e5;
  min-height: 500px;
}
</style>
