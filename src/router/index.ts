import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '../views/HomeView.vue'
import Profile from '../views/ProfileView.vue'
import School from '../views/SchoolView.vue'
import ClassView from '../views/ClassView.vue'
import About from '../views/ReportView.vue'
import Journal from '../views/JournalView.vue'
import Library from '../views/LibraryView.vue'
import Contact from '../views/ContactView.vue'
export default createRouter({ history: createWebHashHistory(), routes: [
  {path:'/',component:Home}, {path:'/profile',component:Profile}, {path:'/school',component:School},
  {path:'/class',component:ClassView}, {path:'/tentang',component:About}, {path:'/report',redirect:'/tentang'},
  {path:'/jurnal',component:Journal}, {path:'/library',component:Library}, {path:'/shelf',redirect:'/library'}, {path:'/contact',component:Contact}, {path:'/:pathMatch(.*)*',redirect:'/'}
] })
