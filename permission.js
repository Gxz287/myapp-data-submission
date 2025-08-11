const ruterApps = (SYS) => {
  if (SYS == "base") {
    return [
      { path: '/', component: '@/pages/index' },
    ]
  } else {
    return [
      { path: '/', component: `@/apps/${SYS}/index` },
      { path: '/proB', component: `@/apps/projectB/index` },
    ]
  }
}

export {
  ruterApps
}
