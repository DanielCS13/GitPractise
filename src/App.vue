<template>
    <div class="app">
        <header class="app-header">
            <div>
                <router-link to="/">Home</router-link>
                <router-link to="/todo">Todo List</router-link>
            </div>
        </header>
        <main class="main-content">
            <router-view/>  
        </main>
    </div>
</template>

<style lang="scss" scoped>
.app-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 2rem;
    background-color: #42b983;
    color: white;

    a {
        color: white;
        text-decoration: none;
        margin: 0 1rem;
        font-weight: bold;

        &:hover {
            text-decoration: underline;
        }
    }
}
</style>