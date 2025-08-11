export default [
  {
    path: '/',
    component: '@/layouts/index.js',
    routes: [
      { path: '/', component: '@/pages/index' },
      { path: '/users', component: '@/pages/users/index.jsx' },
      { path: '/users/details', component: '@/pages/users/details/index.jsx' },
      { path: '/users/viewDataFilling', component: '@/pages/users/details/viewDataFilling.jsx' },
      { path: '/users/dataReview', component: '@/pages/users/dataReview/index.jsx' },
      { path: '/users/dataReview/toExamine', component: '@/pages/users/dataReview/toExamine/index.jsx' },
      { path: '/users/dataReview/viewDetails', component: '@/pages/users/dataReview/viewDetails.jsx' },
      { path: '/users/dataVerification', component: '@/pages/users/dataVerification/index.jsx' },
      { path: '/users/statisticalAnalysis', component: '@/pages/users/statisticalAnalysis/index.jsx' },
      // { path: '/settings', component: '@/pages/Settings' },
    ],
  },
];
