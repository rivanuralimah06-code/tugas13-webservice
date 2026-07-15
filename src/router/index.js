import { createRouter, createWebHistory } from 'vue-router'
import UserList from '../components/UserList.vue'
import UserDetail from '../components/UserDetail.vue'
import CreateUser from '../components/CreateUser.vue'

const routes = [
  {
    path: '/',
    name: 'UserList',
    component: UserList
  },
  {
    // ":id" adalah dynamic segment -> bisa diakses lewat route.params.id
    path: '/user/:id',
    name: 'UserDetail',
    component: UserDetail
  },
  {
    path: '/create',
    name: 'CreateUser',
    component: CreateUser
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
