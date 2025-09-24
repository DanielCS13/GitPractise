<template>
  <div class="home">
    <div class="hero">
      <h1>Bienvenido a Todo App</h1>
      <p>Organiza tus tareas de manera eficiente</p>
      <router-link to="/todo" class="btn btn-primary">Ver Tareas</router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomePage',
  meta: {
    title: 'Inicio',
    description: 'Bienvenido al Todo List App'
  }
}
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

.btn {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  text-decoration: none;
  border-radius: 4px;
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