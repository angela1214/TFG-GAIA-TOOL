<template>
  <div class="grid-container">
    <div class="grid-item">
      <div id="card-one" class="custome-card">
        <h1>Hola</h1>
      </div>
    </div>
    <div class="grid-item">
      <div id="card-two" class="custome-card">
        <h1>Hola</h1>
      </div>
    </div>
    <div class="grid-item">
      <div id="card-three" class="custome-card">
        <h1>Hola</h1>
      </div>
    </div>
    <div class="grid-item">
      <div id="card-four" class="custome-card">
        <h1>Hola</h1>
      </div>
    </div>
    <div class="grid-item">
      <div id="card-five" class="custome-card">
        <h1>Hola</h1>
      </div>
    </div>
    <div class="grid-item">
      <div id="card-six" class="custome-card">
        <h1>Hola</h1>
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

  }
};

</script>

<style scoped>

.grid-container {
  flex: 1;
  display: grid;
  grid-template-columns: auto auto auto;
  grid-template-rows: auto auto;
}

.grid-item {
  display: flex;
  justify-content: center;
}

.custome-card {
  flex: 1;
  margin-left: 10%;
  margin-right: 5%;
  min-height: 70%;
  align-self: center;
  border-radius: 30px;
  padding: 20px;
  box-shadow: 14px 14px 20px 0 rgba(20, 20, 20, 0.3);
}

#card-three {
  margin-right: 10%;
}

#card-six {
  margin-right: 10%;
}

.custome-card:hover {

  background-color: #f3f3f3da;
}

</style>
