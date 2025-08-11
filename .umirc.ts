import { defineConfig } from 'umi'
import router from './config/router.js'
// // 导入permission模块
// let rout = require('./permission.js')

// // 从process.env中获取环境变量
// const { SYS } = process.env

// // 调用rout模块的ruterApps函数获取路由配置
// let routes = rout.ruterApps(SYS)

// 使用defineConfig函数定义项目配置
export default defineConfig({
  // 禁用node_modules的转换
  // nodeModulesTransform: {
  //   type: 'none',
  // },
  // 设置路由
  // routes,
  qiankun: {
    master: {
      apps: [
        {
          name: 'sub-app1', // 子应用名称
          entry: 'http://localhost:8000', // 子应用入口地址
          props: { appName: '子应用1' }, // 传递给子应用的自定义参数
        },
        // {
        //   name: 'sub-app2',
        //   entry: '//localhost:8082',
        //   props: { appName: '子应用2' },
        // },
      ],
    },
  },
  routes: router,
  //  [
  //   { path: '/', component: '@/pages/index' },
  //   { path: '/app1/*', microApp: 'sub-app1' }, // 子应用1的路由
  // { path: '/app2/*', microApp: 'sub-app2' }, // 子应用2的路由
  // {
  //   title: 'sub-react',
  //   path: '/app1',
  //   component: '@/pages/index',
  //   routes: [
  //     {
  //       title: 'sub-react',
  //       path: '/app1/',
  //       microApp: 'sub-app1',
  //       microAppProps: {
  //         autoSetLoading: true, // 开启子应用loading
  //         // className: "reactAppSecond", // 子应用包裹元素类名
  //         // wrapperClassName: "myWrapper",
  //       },
  //     },
  //   ],
  // },
  // ],
  dva: {
    // 启用dva的热模块替换
    hmr: true,
    // 启用immer库的ES5模式
    immer: { enableES5: true },
  },
  // Less 全局导入配置
  lessLoader: {
    additionalData: `@import "@/common.less";`,
  },
  theme: {
    // 设置主题色
    '@colors': 'var(--color-primary,blue)',
  },
  define: {
    // 设置环境变量
    'process.env': {
      BASE_API: '/api',
      NODE_ENV: 'development',
      CUSTOM: 'development',
    },
    // 设置全局变量
    GLOBAL: 'custom',
  },
  // 设置页面标题
  title: '全国',
  fastRefresh: {},
  // 设置输出路径
  outputPath: './dist',
  // 设置公共路径
  publicPath: './',
  // 设置运行时公共路径
  runtimePublicPath: true,
  // 设置目标浏览器
  targets: {
    ie: 11,
  },
  esbuild: { target: 'es5' },
  nodeModulesTransform: {
    type: 'all',
  },
  // 启用hash路由模式
  hash: true,
  // 设置历史路由模式
  history: {
    type: 'hash',
  },
  ignoreMomentLocale: true, // 忽略 moment 本地化
  proxy: {
    '/api': {
      // API 的代理配置
      target: '', // 代理的目标地址
      changeOrigin: true, // 允许更改请求的 origin
      pathRewrite: { '^/api': '/' }, // 重写路径，将 '/api' 替换为空字符串
    },
  },
})
