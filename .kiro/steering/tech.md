# 技术栈

## 核心框架
- **UmiJS 3.5.41**: 基于React的企业级前端应用框架
- **React 17.x**: UI库，包含React DOM
- **TypeScript 4.1.2**: 主要开发语言，启用严格模式
- **Dva**: 状态管理，支持热模块替换和Immer

## UI与样式
- **Ant Design 5.12.8**: 主要UI组件库
- **Ant Design Pro Layout 6.5.0**: 企业级应用布局组件
- **Ant Design Charts 2.0.3**: 数据可视化组件
- **Less**: CSS预处理器（从lint-staged配置推断）

## 数据可视化
- **ECharts 5.4.3**: 图表库
- **ECharts for React 3.0.2**: ECharts的React封装
- **D3 7.8.5**: 数据操作和可视化

## 微前端
- **Qiankun 2.10.16**: 微前端框架
- **@umijs/plugin-qiankun 2.44.1**: UmiJS的Qiankun集成插件

## 工具库
- **Axios 1.1.2**: HTTP客户端
- **Lodash 4.17.21**: 工具函数库
- **Crypto-JS 4.1.1** & **SM-Crypto 0.3.13**: 加密库
- **WangEditor 5.1.23**: 富文本编辑器

## 开发工具
- **ESBuild**: 快速打包工具，目标ES5
- **Prettier 2.2.0**: 代码格式化
- **Lint-staged**: 提交前格式化
- **Yorkie 2.0.0**: Git钩子管理

## 常用命令

### 开发
```bash
# 安装依赖
yarn

# 启动开发服务器
yarn start

# 生产构建
yarn build

# 生成临时文件
yarn postinstall
```

### 代码质量
```bash
# 格式化代码
yarn prettier

# 运行测试
yarn test

# 运行测试并生成覆盖率报告
yarn test:coverage
```

## 构建配置
- **目标**: ES5，支持IE11
- **输出**: `./dist` 目录
- **路由**: 基于Hash的路由
- **代理**: API请求代理到可配置目标
- **公共路径**: 相对路径（`./`），支持运行时公共路径