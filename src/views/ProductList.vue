<template>
  <div class="product-list">
    <h1>Lista de Tareas</h1>
    <div class="todo-container">
      <div class="todo-header">
        <p>Aquí están tus tareas pendientes:</p>
        <router-link to="/todo/create" class="create-todo">Agregar Tarea</router-link>
      </div>

      <ul class="todo-list" v-if="allTodos.length > 0">
        <li v-for="(todo, index) in allTodos" :key="index">
          <span>
            {{ todo.text }} - {{ todo.done ? 'Completada' : 'Pendiente' }}
          </span>
          <div class="todo-actions">
            <router-link :to="`/todo/edit/${todo.id}`" class="edit-todo">Editar</router-link>
            <button @click="removeTodo(todo.id)" class="delete-todo">Eliminar</button>
          </div>
        </li>
      </ul>
      <p v-else>No hay tareas pendientes.</p>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'ProductList',
  computed: {
    ...mapGetters(['allTodos'])
  },
  methods: {
    removeTodo(todoId) {
      this.$store.dispatch('removeTodo', todoId)
    }
  }

}
</script>

<style scoped>
.product-list {
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
}

.todo-container {
  background: #f8f9fa;
  padding: 2rem;
  border-radius: 8px;
  margin-top: 1rem;
}

.todo-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.todo-list {
  list-style-type: none;
  padding: 0;
}

.todo-list li {
  background: white;
  padding: 1rem;
  border: 1px solid #dee2e6;
  border-radius: 4px;
  margin-bottom: 0.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.todo-actions {
  display: flex;
  gap: 0.5rem;
}

.edit-todo {
  background: #3498db;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  text-decoration: none;
  font-size: 0.9rem;
}

.edit-todo:hover {
  background: #2980b9;
}

.delete-todo {
  background: #e74c3c;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
    font-size: 0.9rem;
}

.delete-todo:hover {
  background: #c0392b;
}

.create-todo {
  background: #2ecc71;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  text-decoration: none;
  font-size: 0.9rem;
}

.create-todo:hover {
  background: #27ae60;
}
</style>