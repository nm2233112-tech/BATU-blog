import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/firebase/config.js'

import './assets/main.css'


let app;

onAuthStateChanged(auth,()=>{

  if (!app) {
    app = createApp(App)

    app.use(router)

    app.mount('#app')

  }

})

