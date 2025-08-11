export default [
  {
    path: '/',
    component: '@/layouts/index.js',
    routes: [
      { path: '/', component: '@/pages/index' },
      { path: '/users', component: '@/pages/users/index.jsx' },
      { path: '/users/details', component: '@/pages/users/details/index.jsx' },
      { path: '/users/viewDataFilling', component: '@/pages/users/details/viewDataFilling.jsx' },
      // { path: '/settings', component: '@/pages/Settings' },
    ],
  },
];
