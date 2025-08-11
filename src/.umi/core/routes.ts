// @ts-nocheck
import React from 'react';
import { ApplyPluginsType } from 'C:/Users/gxz/Desktop/work/st/st项目/myapp/node_modules/umi/node_modules/@umijs/runtime';
import * as umiExports from './umiExports';
import { plugin } from './plugin';

export function getRoutes() {
  const routes = [
  {
    "path": "/",
    "component": require('@/layouts/index.js').default,
    "routes": [
      {
        "path": "/",
        "component": require('@/pages/index').default,
        "exact": true
      },
      {
        "path": "/users",
        "component": require('@/pages/users/index.jsx').default,
        "exact": true
      },
      {
        "path": "/users/details",
        "component": require('@/pages/users/details/index.jsx').default,
        "exact": true
      },
      {
        "path": "/users/viewDataFilling",
        "component": require('@/pages/users/details/viewDataFilling.jsx').default,
        "exact": true
      },
      {
        "path": "/users/dataReview",
        "component": require('@/pages/users/dataReview/index.jsx').default,
        "exact": true
      },
      {
        "path": "/users/dataReview/toExamine",
        "component": require('@/pages/users/dataReview/toExamine/index.jsx').default,
        "exact": true
      },
      {
        "path": "/users/dataReview/viewDetails",
        "component": require('@/pages/users/dataReview/viewDetails.jsx').default,
        "exact": true
      },
      {
        "path": "/users/dataVerification",
        "component": require('@/pages/users/dataVerification/index.jsx').default,
        "exact": true
      },
      {
        "path": "/users/statisticalAnalysis",
        "component": require('@/pages/users/statisticalAnalysis/index.jsx').default,
        "exact": true
      }
    ]
  }
];

  // allow user to extend routes
  plugin.applyPlugins({
    key: 'patchRoutes',
    type: ApplyPluginsType.event,
    args: { routes },
  });

  return routes;
}
