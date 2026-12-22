import { createPinia } from 'pinia'
import { createApp } from 'vue'
import './assets/css/main.css'

import ui from '@nuxt/ui/vue-plugin'
import App from './app.vue'
import { i18n } from './plugins/i18n/index.ts'

const app = createApp(App)

app.use(createPinia())
app.use(i18n)
app.use(ui)

app.mount('#app')
