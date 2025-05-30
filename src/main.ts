import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import naive from 'naive-ui'
import './assets/styles/main.scss'

const app = createApp(App)
app.use(naive)
app.use(router)
app.mount('#app')
