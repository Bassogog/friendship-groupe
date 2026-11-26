import { createApp } from 'vue'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import '@fontsource-variable/fraunces'
import '@fontsource-variable/nunito-sans'
import './assets/main.css'
import 'bootstrap'

import App from './App.vue'
import router from './router'

createApp(App).use(router).mount('#app')
