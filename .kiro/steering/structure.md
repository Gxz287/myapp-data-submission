# 项目结构

## 根目录
```
├── .umirc.ts           # UmiJS配置文件
├── config/             # 配置文件
│   └── router.js       # 路由定义
├── mock/               # 开发环境模拟数据
├── public/             # 静态资源
├── src/                # 源代码
└── package.json        # 依赖和脚本
```

## 源代码组织 (`src/`)

### 核心应用文件
- **`app.js`**: 应用入口点，包含Qiankun微前端配置
- **`layouts/`**: 包装页面内容的布局组件
  - `index.js`: 主布局组件

### 功能组织
- **`pages/`**: 按功能组织的页面组件
  - `index.jsx`: 首页
  - `users/`: 用户管理功能
    - `index.jsx`: 用户列表
    - `details/`: 用户详情视图
    - `dataReview/`: 数据审核工作流
    - `dataVerification/`: 数据核验流程
    - `statisticalAnalysis/`: 分析和报告

### 支持目录
- **`components/`**: 可复用的UI组件
  - `charts/`: 图表相关组件
  - `Editor/`: 富文本编辑器组件
- **`models/`**: Dva状态管理模型
  - `base/`: 基础/共享模型
  - `login.js`: 认证状态
- **`services/`**: API服务层
  - `login.js`: 认证服务
- **`utils/`**: 工具函数和辅助工具
  - `request.js`: HTTP请求工具
  - `charts.js`: 图表相关工具
  - `utils.js`: 通用工具
  - `mock.js`: 模拟数据工具
- **`assets/`**: 静态资源（图片、字体等）

## 配置结构

### 路由
- 路由定义在 `config/router.js`
- 嵌套路由结构，带布局包装器
- 基于文件的路由约定：`@/pages/path/component`

### 路径别名
- `@/*`: 映射到 `src/*`
- `@@/*`: 映射到 `src/.umi/*`（UmiJS生成的文件）

### 生成文件
- **`.umi/`**: UmiJS生成的运行时文件（请勿编辑）
- **`.umi-production/`**: 生产构建产物
- **`dist/`**: 构建输出目录

## 命名约定
- **组件**: 组件文件使用PascalCase
- **页面**: 目录使用kebab-case，组件文件使用PascalCase
- **服务**: 使用描述性的camelCase命名
- **模型**: 使用与功能匹配的camelCase命名
- **工具**: 工具函数使用camelCase

## 文件扩展名
- **`.jsx`**: React组件
- **`.js`**: JavaScript文件、模型、服务
- **`.ts`**: TypeScript文件（配置）
- **`.less`**: 样式文件