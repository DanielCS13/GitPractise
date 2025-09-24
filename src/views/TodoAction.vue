<template>
  <div class="home">
    <div class="hero">
      <h1>{{ isEdit ? 'Editar Tarea' : 'Crear Nueva Tarea' }}</h1>
      <form @submit.prevent="submitForm" class="todo-form">
        <input
          type="text"
          v-model="task"
          placeholder="Escribe tu tarea aquí..."
          required
        />
        <button type="submit" class="btn btn-primary">
          {{ isEdit ? 'Actualizar Tarea' : 'Agregar Tarea' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script>
import { mapActions, mapGetters } from "vuex";

export default {
  name: "TodoCreate",
  computed: {
    ...mapGetters(["getTodo"]),
    isEdit() {
      return !!this.$route.params.id;
    },
    currentTodo() {
      return this.isEdit ? this.getTodo(this.$route.params.id) : null;
    },
  },
  data() {
    return {
      task: "",
    };
  },
  watch: {
    currentTodo: {
      immediate: true,
      handler(todo) {
        if (todo) this.task = todo.text;
      },
    },
  },
  methods: {
    ...mapActions(["addTodo", "updateTodo"]),
    submitForm() {
      if (!this.task.trim()) {
        alert("Por favor, ingresa una tarea válida.");
        return;
      }

      if (this.isEdit) {
        const todoId = parseInt(this.$route.params.id)
        console.log("Editing todo with ID:", todoId, "New text:", this.task);
        this.updateTodo({ id: todoId, text: this.task });
      } else {
        this.addTodo({ text: this.task, done: false });
      }

      this.task = "";
      this.$router.push("/todo");
    },
  },
};
</script>

<style scoped>
.home {
  text-align: center;
  padding: 2rem;
}

.hero {
  max-width: 600px;
  margin: 0 auto;
  padding: 3rem 1rem;
}

.hero h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
  color: #2c3e50;
}

.hero p {
  font-size: 1.2rem;
  margin-bottom: 2rem;
  color: #7f8c8d;
}

.todo-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;
}

.btn {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
}

.btn-primary {
  background-color: #3498db;
  color: white;
}

.btn-primary:hover {
  background-color: #2980b9;
  transform: translateY(-2px);
}
</style>
