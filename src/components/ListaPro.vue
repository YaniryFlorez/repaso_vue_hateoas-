<template>
  <div class="container">
    <h2>Lista</h2>
    <button @click="cargarProfesores">Cargar Profesores</button>
    <h2 v-show="mensaje">{{ mensaje }}</h2>
    <table>
      <thead>
        <tr>
          <th>Nombre</th>
          <th>apellido</th>
          <th>Accion</th>
          <th>Accion</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="profesor in profesores" :key="profesor.cedula">
          <td>{{ profesor.nombre }}</td>
          <td>{{ profesor.apellido }}</td>
          <td><button id="vis" @click="Visualizar(profesor.links[1].href)">Visualizar</button></td>
          <td><button id="eli" @click="Eliminar(profesor)">Eliminar</button></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { todosDtoFachada } from "@/assets/clients/DtoCliente";
import { eliminarFachada } from "@/assets/clients/ProfesorClient";
export default {
  data() {
    return {
      profesores: [],
      mensaje: "",
    };
  },
  methods: {
    async cargarProfesores() {
      try {
        this.profesores = await todosDtoFachada();
      } catch (error) {
        console.error("Error al obtener los profesores:", error);
      }
    },
    async Eliminar(profesor) {
      try {
        await eliminarFachada(profesor.id);
        this.cargarProfesores();
        this.mensaje = "Profesor eliminado exitosamente";
        this.tiempo();
      } catch (error) {
        console.error("Error al eliminar el profesor:", error);
      }
    },
    tiempo() {
      setTimeout(() => {
        this.mensaje = "";
      }, 1000);
    },
    Visualizar(profesor) {
      console.log("datos del profesor", profesor);
      this.$emit("visualizar", profesor);
    },
  },
};
</script>

<style>
button {
    border: 1px;
    margin-top: 10px;
    background-color:rgb(61, 113, 245);
    color: white;
    padding: 8px;
    border-radius: 8px;
}
#vis {
    background-color: rgb(45, 184, 84);
}
#eli {
    background-color: rgb(246, 75, 118);
}

</style>