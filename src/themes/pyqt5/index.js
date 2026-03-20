const pyqt5Theme = {
  name: 'pyqt5',
  label: 'PyQt5 风格',
  variables: {
    '--el-color-primary': '#0078d4',
    '--el-color-primary-light-3': '#3399e0',
    '--el-color-primary-light-5': '#66b3e6',
    '--el-color-primary-light-7': '#99ccee',
    '--el-color-primary-light-8': '#b3d6f2',
    '--el-color-primary-light-9': '#cce1f6',
    '--el-color-primary-dark-2': '#0066b3',
    '--el-bg-color': '#f5f5f5',
    '--el-bg-color-overlay': '#ffffff',
    '--el-bg-color-page': '#e5e5e5',
    '--el-text-color-primary': '#000000',
    '--el-text-color-regular': '#333333',
    '--el-text-color-secondary': '#666666',
    '--el-text-color-placeholder': '#999999',
    '--el-border-color': '#c0c0c0',
    '--el-border-color-light': '#d0d0d0',
    '--el-border-color-lighter': '#e0e0e0',
    '--el-fill-color': '#f0f0f0',
    '--el-fill-color-light': '#fafafa',
    '--el-fill-color-blank': '#ffffff',
    '--el-box-shadow': '0 2px 4px rgba(0, 0, 0, 0.12), 0 0 6px rgba(0, 0, 0, 0.04)',
    '--el-box-shadow-light': '0 2px 12px 0 rgba(0, 0, 0, 0.1)',
    '--el-box-shadow-lighter': '0 2px 8px 0 rgba(0, 0, 0, 0.06)',
    '--el-border-radius-base': '4px',
    '--el-border-radius-small': '2px',
    '--el-font-size-base': '13px',
  },
  styles: `
    /* PyQt5 桌面应用风格样式 */
    * {
      font-family: "Segoe UI", "Microsoft YaHei", Arial, sans-serif;
    }
    
    body {
      background: #e5e5e5;
      margin: 0;
      padding: 0;
    }
    
    .el-input__wrapper {
      background-color: #ffffff;
      border: 1px solid #c0c0c0;
      border-radius: 4px;
      box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.1);
    }
    
    .el-input__wrapper:hover {
      border-color: #0078d4;
    }
    
    .el-input__wrapper.is-focus {
      border-color: #0078d4;
      box-shadow: 0 0 0 2px rgba(0, 120, 212, 0.2);
    }
    
    .el-input__inner {
      color: #000000;
      font-size: 13px;
    }
    
    .el-input__inner::placeholder {
      color: #999999;
    }
    
    .el-button {
      border-radius: 4px;
      font-weight: normal;
      font-size: 13px;
    }
    
    .el-button--primary {
      background: linear-gradient(180deg, #3a9fe8 0%, #0078d4 100%);
      border: 1px solid #005a9e;
      color: #ffffff;
    }
    
    .el-button--primary:hover {
      background: linear-gradient(180deg, #4aafe8 0%, #1084d9 100%);
    }
    
    .el-button--primary:active {
      background: linear-gradient(180deg, #0078d4 0%, #005a9e 100%);
    }
    
    .el-button--default {
      background: linear-gradient(180deg, #f5f5f5 0%, #e5e5e5 100%);
      border: 1px solid #c0c0c0;
      color: #333333;
    }
    
    .el-button--default:hover {
      background: linear-gradient(180deg, #ffffff 0%, #f5f5f5 100%);
      border-color: #0078d4;
    }
    
    .el-button--default:active {
      background: #e5e5e5;
    }
    
    .el-card {
      background-color: #f0f0f0;
      border: 1px solid #c0c0c0;
      border-radius: 4px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15);
    }
    
    .el-card__header {
      background: linear-gradient(180deg, #f5f5f5 0%, #e8e8e8 100%);
      border-bottom: 1px solid #c0c0c0;
      padding: 10px 15px;
      font-weight: 600;
      color: #000000;
    }
    
    .el-card__body {
      padding: 15px;
      background-color: #ffffff;
    }
    
    .el-form-item__label {
      color: #333333;
      font-weight: 600;
      font-size: 13px;
    }
    
    .el-upload-dragger {
      background-color: #ffffff;
      border: 1px dashed #c0c0c0;
      border-radius: 4px;
    }
    
    .el-upload-dragger:hover {
      border-color: #0078d4;
    }
    
    .el-upload-dragger .el-icon-upload {
      color: #0078d4;
    }
    
    .el-upload-dragger__text {
      color: #666666;
      font-size: 13px;
    }
    
    .el-select .el-input__wrapper {
      background-color: #ffffff;
      border: 1px solid #c0c0c0;
    }
    
    .el-select .el-input__wrapper:hover {
      border-color: #0078d4;
    }
    
    .el-select-dropdown {
      background-color: #ffffff;
      border: 1px solid #c0c0c0;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    }
    
    .el-select-dropdown__item {
      color: #333333;
      font-size: 13px;
    }
    
    .el-select-dropdown__item:hover {
      background-color: #e5f3ff;
    }
    
    .el-select-dropdown__item.is-selected {
      color: #0078d4;
      font-weight: 600;
    }
    
    /* 标题栏样式模拟 */
    .app-header {
      background: linear-gradient(180deg, #0078d4 0%, #005a9e 100%);
      color: #ffffff;
      padding: 8px 15px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
    }
    
    .app-header h1 {
      margin: 0;
      font-size: 15px;
      font-weight: 600;
    }
    
    .app-header .window-controls {
      display: flex;
      gap: 8px;
    }
    
    .window-btn {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      cursor: pointer;
    }
    
    .window-btn-minimize { background: #f1c40f; }
    .window-btn-maximize { background: #2ecc71; }
    .window-btn-close { background: #e74c3c; }
    
    /* 模拟窗口边框 */
    .app-window {
      background: #f5f5f5;
      border: 1px solid #c0c0c0;
      border-radius: 4px;
      overflow: hidden;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
    }
  `
}

export default pyqt5Theme
