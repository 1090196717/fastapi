import { createRouter, createWebHistory } from 'vue-router'
//导入布局组件
import Layout from '@/views/layout'


//路由配置
export const constantRoutes = [
  {
    path: '/',
    component: Layout,
    //重定向到路由 index
    redirect: 'index',
    children: [
      {
        path: 'index',
        name: 'Index',
        meta:{title:'首页'}
      }
    ]
  }
]


//创建路由器实例
const router = createRouter({
  history: createWebHistory(),
  routes: constantRoutes,
  scrollBehavior (to,from,savedPosition)
{
  //滚动行为配置：控制路由切换时页面滚动设置
  if (savedPosition) {
    //如果有保存的位置，恢复到之前的位置
    return savedPosition
  }
  // 否则滚动到顶部
  return {top:0}
}

})


export default router
