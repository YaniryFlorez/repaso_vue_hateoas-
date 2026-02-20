<template>
  <div class="container">
    <h2>Profesores</h2>
    <h2 v-show="mensaje">{{ mensaje }}</h2>
    <div class="datos">
      <label for="cedula">Cedula</label>
      <input type="text" v-model="profesor.cedula" />
      <label for="nombre">Nombre</label>
      <input type="text" v-model="profesor.nombre" />
      <label for="apellido">Apellido</label>
      <input type="text" v-model="profesor.apellido" />
      <label for="fechaNacimiento">Fecha de Nacimiento</label>
      <input type="date" v-model="profesor.fechaNacimiento" />
      <div><button @click="guardar">Guardar</button></div>
    </div>
  </div>
</template>

<script>
import { guardarFachada } from "@/assets/clients/ProfesorClient";
export default {
  data() {
    return {
      profesor: {
        cedula: "",
        nombre: "",
        apellido: "",
        fechaNacimiento: "",
      },
      mensaje: "",
     
    };
  },
  methods: {
    async guardar() {
      try {
        await guardarFachada(this.profesor);
        this.mensaje = "Profesor guardado exitosamente";
         this.tiempo();
         this.limpiar();
      } catch (error) {
        this.mensaje = "Error al guardar el profesor";
        this.tiempo();
      }
    },
    limpiar() {
      this.profesor = {
        cedula: "",
        nombre: "",
        apellido: "",
        fechaNacimiento: "",
      };
    },
    tiempo() {
      setTimeout(() => {
        this.mensaje = "";
      }, 5000);
    },
  },
};
</script>

<style>

</style>