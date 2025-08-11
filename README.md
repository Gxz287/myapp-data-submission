# MyApp - 数据填报系统

基于 UmiJS + React + Ant Design 的数据填报系统

## 🚀 技术栈

- **UmiJS 3.5.41**: 企业级前端应用框架
- **React 17.x**: UI库
- **Ant Design 5.12.8**: UI组件库
- **TypeScript 4.1.2**: 开发语言
- **Dva**: 状态管理
- **Less**: CSS预处理器
- **Qiankun**: 微前端框架

## ✨ 功能特性

- 📊 **多标签页数据填报**: 支持能源消费量、工业产品产量等多种数据类型
- 🌳 **树形结构数据管理**: 分行业分品类的层级数据展示
- 💾 **智能数据缓存**: 自动保存用户编辑数据，切换标签不丢失
- ✅ **完整数据验证**: 提交前进行数据完整性和有效性检查
- 🎨 **状态图标显示**: 直观显示数据填写进度（未填写/部分填写/完全填写）
- 📱 **响应式设计**: 适配不同屏幕尺寸
- 🔄 **数据提交流程**: 包含确认对话框、加载状态、错误处理

## 🛠️ 开发

```bash
# 安装依赖
yarn install

# 启动开发服务器
yarn start

# 生产构建
yarn build

# 代码格式化
yarn prettier
```

## 📁 项目结构

```
src/
├── pages/                    # 页面组件
│   ├── index.jsx            # 首页
│   └── users/               # 用户相关页面
│       └── details/         # 用户详情
│           ├── dataSubmission.jsx  # 数据填报主页面
│           └── data.json    # 模拟数据
├── components/              # 可复用组件
├── models/                  # Dva状态管理
├── services/                # API服务
├── utils/                   # 工具函数
├── assets/                  # 静态资源
├── common.less             # 全局样式变量
└── global.less             # 全局样式
```

## 🎯 核心功能

### 数据填报
- 支持多种数据类型的填报（能源消费量、工业产品产量等）
- 树形结构展示分行业数据
- 实时数据验证和状态提示

### 数据管理
- 智能缓存机制，防止数据丢失
- 支持数据导入导出
- 完整的数据提交流程

### 用户体验
- 直观的进度指示
- 友好的错误提示
- 流畅的交互体验

## 📝 开发说明

### 数据提交功能
项目实现了完整的数据提交功能，包括：
- 数据收集服务
- 数据验证
- 提交确认对话框
- API服务集成
- 错误处理和用户反馈

### 状态管理
使用 Dva 进行状态管理，支持：
- 热模块替换
- Immer 不可变数据
- 异步数据流

## 🔧 配置

### 环境变量
```javascript
process.env: {
  BASE_API: '/api',
  NODE_ENV: 'development',
  CUSTOM: 'development',
}
```

### 代理配置
```javascript
proxy: {
  '/api': {
    target: '', // 配置你的API地址
    changeOrigin: true,
    pathRewrite: { '^/api': '/' },
  },
}
```

## 📄 License

MIT License