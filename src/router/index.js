import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/Home.vue'),
    meta: { title: '首页' }
  },
  {
    path: '/assets',
    name: 'Assets',
    component: () => import('../views/Assets.vue'),
    meta: { title: '资产管理' }
  },
  {
    path: '/contracts',
    name: 'Contracts',
    component: () => import('../views/Contracts.vue'),
    meta: { title: '租赁合同' }
  },
  {
    path: '/fees',
    name: 'Fees',
    component: () => import('../views/Fees.vue'),
    meta: { title: '费用管理' }
  },
  {
    path: '/parking',
    name: 'Parking',
    component: () => import('../views/Parking.vue'),
    meta: { title: '停车管理' }
  },
  {
    path: '/monitoring',
    name: 'Monitoring',
    component: () => import('../views/Monitoring.vue'),
    meta: { title: '监控管理' }
  },
  {
    path: '/inspection',
    name: 'Inspection',
    component: () => import('../views/Inspection.vue'),
    meta: { title: '巡检管理' }
  },
  {
    path: '/maintenance',
    name: 'Maintenance',
    component: () => import('../views/Maintenance.vue'),
    meta: { title: '维修管理' }
  },
  {
    path: '/renovation',
    name: 'Renovation',
    component: () => import('../views/Renovation.vue'),
    meta: { title: '装修管理' }
  },
  {
    path: '/reports',
    name: 'Reports',
    component: () => import('../views/Reports.vue'),
    meta: { title: '报表分析' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
