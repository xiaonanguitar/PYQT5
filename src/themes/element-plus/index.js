const elementPlusTheme = {
  name: 'element-plus',
  label: 'Element Plus 默认',
  variables: {
    '--el-color-primary': '#409eff',
    '--el-color-primary-light-3': '#79bbff',
    '--el-color-primary-light-5': '#a0cfff',
    '--el-color-primary-light-7': '#c6e2ff',
    '--el-color-primary-light-8': '#d9ecff',
    '--el-color-primary-light-9': '#ecf5ff',
    '--el-color-primary-dark-2': '#337ecc',
    '--el-bg-color': '#ffffff',
    '--el-bg-color-overlay': '#ffffff',
    '--el-bg-color-page': '#f2f3f5',
    '--el-text-color-primary': '#303133',
    '--el-text-color-regular': '#606266',
    '--el-text-color-secondary': '#909399',
    '--el-text-color-placeholder': '#a8abb2',
    '--el-border-color': '#dcdfe6',
    '--el-border-color-light': '#e4e7ed',
    '--el-border-color-lighter': '#ebeef5',
    '--el-fill-color': '#f5f7fa',
    '--el-fill-color-light': '#fafafa',
    '--el-fill-color-blank': '#ffffff',
    '--el-box-shadow': '0 12px 32px 4px rgba(0, 0, 0, 0.04), 0 8px 20px rgba(0, 0, 0, 0.08)',
    '--el-box-shadow-light': '0 6px 16px 0 rgba(0, 0, 0, 0.08)',
    '--el-box-shadow-lighter': '0 4px 12px 0 rgba(0, 0, 0, 0.04)',
    '--el-border-radius-base': '4px',
    '--el-border-radius-small': '2px',
    '--el-font-size-base': '14px',
  },
  styles: `
    /* Element Plus 默认风格样式 */
    * {
      font-family: "Helvetica Neue", Helvetica, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", Arial, sans-serif;
    }
    
    body {
      background: #f2f3f5;
      margin: 0;
      padding: 0;
    }
    
    .el-input__wrapper {
      background-color: #ffffff;
      border: 1px solid #dcdfe6;
      border-radius: 4px;
      box-shadow: none;
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    
    .el-input__wrapper:hover {
      border-color: #c0c4cc;
    }
    
    .el-input__wrapper.is-focus {
      border-color: #409eff;
      box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.1);
    }
    
    .el-input__inner {
      color: #303133;
      font-size: 14px;
    }
    
    .el-input__inner::placeholder {
      color: #a8abb2;
    }
    
    .el-button {
      border-radius: 4px;
      font-weight: 500;
      font-size: 14px;
      transition: all 0.2s;
    }
    
    .el-button--primary {
      background: #409eff;
      border: 1px solid #409eff;
      color: #ffffff;
    }
    
    .el-button--primary:hover {
      background: #79bbff;
      border-color: #79bbff;
    }
    
    .el-button--primary:active {
      background: #337ecc;
      border-color: #337ecc;
    }
    
    .el-button--default {
      background: #ffffff;
      border: 1px solid #dcdfe6;
      color: #303133;
    }
    
    .el-button--default:hover {
      color: #409eff;
      border-color: #c6e2ff;
      background-color: #ecf5ff;
    }
    
    .el-button--default:active {
      color: #337ecc;
      border-color: #337ecc;
    }
    
    .el-card {
      background-color: #ffffff;
      border: 1px solid #ebeef5;
      border-radius: 4px;
      box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.06);
    }
    
    .el-card__header {
      background: #ffffff;
      border-bottom: 1px solid #ebeef5;
      padding: 18px 20px;
      font-weight: 600;
      color: #303133;
      font-size: 18px;
    }
    
    .el-card__body {
      padding: 20px;
      background-color: #ffffff;
    }
    
    .el-form-item__label {
      color: #606266;
      font-weight: 500;
      font-size: 14px;
    }
    
    .el-upload-dragger {
      background-color: #ffffff;
      border: 1px dashed #d9d9d9;
      border-radius: 6px;
      transition: all 0.2s;
    }
    
    .el-upload-dragger:hover {
      border-color: #409eff;
    }
    
    .el-upload-dragger .el-icon-upload {
      color: #409eff;
      font-size: 48px;
      margin-bottom: 12px;
    }
    
    .el-upload-dragger__text {
      color: #606266;
      font-size: 14px;
    }
    
    .el-upload-dragger__text em {
      color: #409eff;
      font-style: normal;
    }
    
    .el-select .el-input__wrapper {
      background-color: #ffffff;
      border: 1px solid #dcdfe6;
    }
    
    .el-select .el-input__wrapper:hover {
      border-color: #c0c4cc;
    }
    
    .el-select-dropdown {
      background-color: #ffffff;
      border: 1px solid #e4e7ed;
      border-radius: 4px;
      box-shadow: 0 6px 16px 0 rgba(0, 0, 0, 0.08);
    }
    
    .el-select-dropdown__item {
      color: #606266;
      font-size: 14px;
      padding: 8px 20px;
    }
    
    .el-select-dropdown__item:hover {
      background-color: #f5f7fa;
    }
    
    .el-select-dropdown__item.is-selected {
      color: #409eff;
      font-weight: 600;
    }
    
    /* Element Plus 标题栏样式 */
    .app-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: #ffffff;
      padding: 16px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.25);
    }
    
    .app-header h1 {
      margin: 0;
      font-size: 18px;
      font-weight: 600;
      letter-spacing: 0.5px;
    }
    
    .app-header .window-controls {
      display: flex;
      gap: 8px;
    }
    
    .window-btn {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      cursor: pointer;
      transition: transform 0.2s;
    }
    
    .window-btn:hover {
      transform: scale(1.2);
    }
    
    .window-btn-minimize { background: #f1c40f; }
    .window-btn-maximize { background: #2ecc71; }
    .window-btn-close { background: #e74c3c; }
    
    /* Element Plus 窗口样式 */
    .app-window {
      background: #ffffff;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    }
  `
}

export default elementPlusTheme
