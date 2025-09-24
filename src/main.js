import Vue from 'vue'
import App from './App.vue'
import router from './router'
import Vuex from 'vuex'
import store from './global/todos.js'

// Importar estilos globales
import './styles/index.css'

// Usar Vuex
Vue.use(Vuex)

// Configurar Vue
Vue.config.productionTip = false

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
