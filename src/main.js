import { createApp } from 'vue'
import './assets/css/style.css'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import router from './router'
import pinia from './store/index'
import App from './App.vue'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs' 

const app = createApp(App)
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}

app.use(ElementPlus, { locale: zhCn }) 
app.use(router)
app.use(pinia)
app.mount('#app')
