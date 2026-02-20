<template>
  <div class="container">
<listaProfesores @visualizar="mostrarDatos"/>
<DatosProfesores v-show="profesorSeleccionado !== null" :profesorDto="profesorSeleccionado"/>
  </div>
</template>

<script>
import listaProfesores from '@/components/ListaPro.vue';
import DatosProfesores from '@/components/DatosPro.vue';
export default {
    components:{
        listaProfesores,
        DatosProfesores,
    },
    data(){
        return{
            profesorSeleccionado:null,
        }
    },
    methods:{
        mostrarDatos(profesor){
            this.profesorSeleccionado = profesor;
            console.log("Profesor seleccionado:", this.profesorSeleccionado);
        }
    },

}
</script>

<style>

</style>