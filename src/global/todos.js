import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

const todo = new Vuex.Store({
  state: {
    todos: [
      { id: 1, text: 'Aprender Vue.js', done: false },
      { id: 2, text: 'Construir una aplicación de tareas', done: false },
      { id: 3, text: 'Probar la aplicación', done: false }
    ]
  },
  mutations: {
    addTodo(state, todo) {
      // Generar ID automáticamente basado en el tamaño actual + 1
      const newId = state.todos.length > 0 ? Math.max(...state.todos.map(t => t.id)) + 1 : 1
      state.todos.push({ ...todo, id: newId })
    },
    removeTodo(state, id) {
      state.todos = state.todos.filter(t => t.id !== id)
    },
    updateTodo(state, { id, text, done }) {
        console.log("Mutation updateTodo called with id:", id, "and text:", text);
      // Convertir el ID a número para asegurar la comparación correcta
      const numericId = parseInt(id)
      const index = state.todos.findIndex(t => t.id === numericId)
      console.log("Found index:", index, "for ID:", numericId)
      if (index !== -1) {
        // Usar Vue.set para asegurar reactividad
        Vue.set(state.todos, index, { 
          ...state.todos[index], 
          text: text !== undefined ? text : state.todos[index].text,
          done: done !== undefined ? done : state.todos[index].done
        })
        console.log("Todo updated successfully")
      } else {
        console.log("Todo not found with ID:", numericId)
      }
    }
  },
  actions: {
    addTodo({ commit }, todo) {
      // La mutación se encargará de generar el ID automáticamente
      commit('addTodo', todo)
    },
    removeTodo({ commit }, id) {
      commit('removeTodo', id)
    },
    updateTodo({ commit }, payload) {
      commit('updateTodo', payload)
    }
  },
  getters: {
    allTodos: state => state.todos,
    todoCount: state => state.todos.length,
    completedTodos: state => state.todos.filter(todo => todo.done).length,
    getTodo: state => id => state.todos.find(t => t.id === parseInt(id))
  }
})

export default todo
