import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { reveal } from './directives/reveal'
import { glass, pageMotion } from "./directives/motion"
import './assets/theme.css'
import './assets/liquid-glass.css'
import { installLiquidGlass } from './directives/liquidGlass'

const app = createApp(App)
app.use(router)
app.directive('reveal', reveal)
app.directive('glass', glass)
app.directive('page-motion', pageMotion)
app.mount('#app')

installLiquidGlass()
