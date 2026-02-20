<template>
  <div class="container">
    <h2>Datos</h2>
    <div class="datos">
      <label for="cedula">Cedula</label>
      <input type="text" v-model="profesor.cedula" />
      <label for="nombre">Nombre</label>
      <input type="text" v-model="profesor.nombre" />
      <label for="apellido">Apellido</label>
      <input type="text" v-model="profesor.apellido" />
      <label for="fechaNacimiento">Fecha de Nacimiento</label>
      <input type="date" v-model="profesor.fechaNacimiento" />
    </div>
  </div>
</template>

<script>
import axios from "axios";
export default {
  props: {
    profesorDto: {
      required: true,
    },
  },
  data() {
    return {
      profesor: {
        cedula: "",
        nombre: "",
        apellido: "",
        fechaNacimiento: "",
      },
      ide: "",
    };
  },
  watch: {
    profesorDto(newValue, oldValue) {
      if (newValue !== oldValue) {
        this.cargarProfesor();
      }
    },
  },
  methods: {
    async cargarProfesor() {
      try{
      console.log("ID del profesor recibido:", this.profesorDto);
         this.profesor =  await axios.get(this.profesorDto)
          .then(r =>r.data);
      } catch (error) {
        console.error("Error al obtener los datos del profesor:", error);
      }
    },
  },
};
</script>


<style>
</style>