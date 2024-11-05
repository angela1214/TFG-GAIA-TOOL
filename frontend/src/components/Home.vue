<template>
  <div class="grid-container">
    <div class="grid-item">
      <div class="custome-card" @click="onOrganisations">
        <img class="img-card" id="img-organisation" src="../assets/images/organisation.png" width="50" height="50">
        <h1 class="title-card">GESTÍON DE ORGANIZACIONES</h1>
        <p class="description-card">Gestionar los datos de las organizaciones que serán evaluadas durante el proceso de auditoría.</p>
      </div>
    </div>
    <div class="grid-item">
      <div class="custome-card" @click="onBusinessProcess">
        <img class="img-card" id="img-businessprocess" src="../assets/images/businessprocess.png" width="50" height="50">
        <h1 class="title-card">GESTÍON DE PROCESOS DE NEGOCIO</h1>
        <p class="description-card">Gestionar los procesos estatégicos, claves y de apoyo a las organzaciones.</p>
      </div>
    </div>
    <div class="grid-item">
      <div class="custome-card">
        <img class="img-card" id="img-organisation" src="../assets/images/organisation.png" width="50" height="50">
        <h1 class="title-card">GESTÍON DE ORGANIZACIONES</h1>
        <p class="description-card">Gestionar los datos de las organizaciones que serán evaluadas durante el proceso de auditoría</p>
      </div>
    </div>
    <div class="grid-item">
      <div class="custome-card">
        <img class="img-card" id="img-organisation" src="../assets/images/organisation.png" width="50" height="50">
        <h1 class="title-card">GESTÍON DE ORGANIZACIONES</h1>
        <p class="description-card">Gestionar los datos de las organizaciones que serán evaluadas durante el proceso de auditoría</p>
      </div>
    </div>
    <div class="grid-item">
      <div class="custome-card">
        <img class="img-card" id="img-organisation" src="../assets/images/organisation.png" width="50" height="50">
        <h1 class="title-card">GESTÍON DE ORGANIZACIONES</h1>
        <p class="description-card">Gestionar los datos de las organizaciones que serán evaluadas durante el proceso de auditoría</p>
      </div>
    </div>
    <div class="grid-item">
      <div class="custome-card">
        <img class="img-card" id="img-organisation" src="../assets/images/organisation.png" width="50" height="50">
        <h1 class="title-card">GESTÍON DE ORGANIZACIONES</h1>
        <p class="description-card">Gestionar los datos de las organizaciones que serán evaluadas durante el proceso de auditoría</p>
      </div>
    </div>
  </div>
</template>

<script>

export default {
  name: 'Home',
  data() {
    return {

    };
  },
  components: {

  },
  methods: {
    onOrganisations: function() {
      this.$router.push("/organisation").catch((error)=>{this.manageError(error)});
    },
    onBusinessProcess: function() {
      this.$router.push("/businessProcess").catch((error)=>{this.manageError(error)});
    },
  }
};

</script>

<style scoped>

.grid-container {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: auto auto;
  gap: 20px;
  padding: 20px;
}

.grid-item {
  display: flex;
  justify-content: center;
  max-height: 379px;
  max-width: 551px;
}

.custome-card {
  flex: 1;
  min-height: 70%;
  align-self: center;
  border-radius: 30px;
  border-width: 1px;
  border-style: solid;
  border-color: #d6dcc3;
  padding: 20px;
  box-shadow: 14px 14px 20px 0 rgba(20, 20, 20, 0.3);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: column;
  text-align: center;

  .img-card {
    padding-top:5px;
  }

  .title-card {
    padding-top: 5px;
    font-size: 1.3rem;
  }

  .description-card {
    padding-bottom: 10px;
  }
}

.custome-card:hover {
  /* Opcion 1 */
  background-color: #f5f5f5; /* Solo background color al pasar por encima + borde (ademas, decidir si ese color esta bien o otro como este #f3f3f3da) */
  border-color: #98A869;
  /* Opcion 2 */
  /* transform: translateY(-.5em);  Background color + traslacion del card + borde de color primario */
}
</style>
