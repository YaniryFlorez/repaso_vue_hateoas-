<template>
  <div>
    <nav>
      <router-link to="/profesor">Profesor</router-link> |
       <router-link to="/mostrar">Mostrar</router-link> |
      <router-link to="/about">About</router-link>
    </nav>
    <router-view/>
  </div>
</template>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}

nav {
  padding: 30px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);

}

nav a {
  font-weight: bold;
  color: #2c3e50;
}

nav a.router-link-exact-active {
  color: #42b983;
}

.datos {
  display: flex;
  flex-direction: column;
  max-width: 300px;
  margin: 20px auto;
  padding: 15px;
  border: 1px solid #ccc;
  border-radius: 6px;
  background-color: #f9f9f9;
}
.datos label {
  margin-top: 10px;
  font-weight: bold;
  text-align: left;
}
.datos button {
    border: 1px;
    margin-top: 10px;
    background-color:rgb(61, 113, 245);
    color: white;
    padding: 8px;
    border-radius: 8px;
}
table {
  width: 50%;
  border-collapse: collapse; 
  margin: 20px auto;
  background-color: #fff;
}

table th, table td {
  border: 1px solid #ccc; 
  padding: 8px;
  text-align: center;
}

table th {
  background-color: #f0f0f0; 
  font-weight: bold;
}
</style>
