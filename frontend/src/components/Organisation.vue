<template>
  <section class="custom-section">
    <h1 class="title"> Organisations </h1>
    <b-button class="add-button" @click="isModalActive = true">
      Create organization
    </b-button>

    <b-modal
      v-model="isModalActive"
      close-button-aria-label="Close"
    >
      <header class="modal-card-head">
        <p class="modal-card-title">New organization</p>
      </header>
      <section class="modal-card-body">            
        <form>
          <b-field 
            label="Name" 
            for="name"
          >
            <b-input
              id="name"
              v-model="name"
              placeholder="Enter organization's name"
              :icon-right="name != '' && name != null ? 'close-circle' : ''"
              icon-right-clickable
              required
              @icon-right-click="name=''"
            >
            </b-input>
          </b-field>

          <b-field 
            label="Description" 
            for="description"
          >
            <b-input 
              id="description"
              v-model="description"
              placeholder="Enter organization's description" 
            >
            </b-input>
          </b-field>
          <b-field 
            label="Country" 
            for="country"
          >
            <b-input 
              id="country"
              v-model="country"
              placeholder="Enter a country" 
              required
            >
            </b-input>
          </b-field>
          <!-- <b-field 
            label="Sector" 
            for="sector"
          >
            <b-input 
              id="sector"
              v-model="sector"
              placeholder="Select a sector" 
              required
            >
            </b-input>
          </b-field> -->
        </form>
      </section>
    </b-modal>
    <div class="container">
      <!-- <b-table
        :data="data"
        :columns="columns"
        checkable
        :checkbox-position="checkboxPosition"
        :checkbox-type="checkboxType">
    </b-table> -->
    </div>
  </section>
</template>

<script>

export default {
  name: 'Organizations',
  data() {
    return {
      isModalActive: false,
      name: null,
      description: null,
      country: null,
      sector: null,


      checkboxPosition: 'left',
      checkboxType: 'is-primary',
      columns:
        [
          {
            field: 'id',
            label: 'ID',
            numeric: true
          },
          {
            field: 'name',
            label: 'Name',
          },
          {
            field: 'description',
            label: 'Description',
          },
          {
            field: 'country',
            label: 'Country',
          },
          {
            field: 'sector',
            label: 'Sector',
          },
          {
            field: 'web_site',
            label: 'Web site',
          },
          {
            field: 'objectives',
            label: 'Objectives',
          },
          {
            field: 'sector',
            label: 'Sector',
          }
        ]
    }
  },

}

</script>

<style scoped>

.custom-section {
  flex: 1;
  padding: 0 50px;
  display: flex;
  flex-direction: column;
  width: calc(100% - 100px);
  box-sizing: border-box;
}

.title{
  margin-top: 30px;  
  align-self: flex-start;
  flex-direction: row;
}

.container{
  flex: 1;
  display: grid; 
  grid-template-columns: auto;
  margin: 0 0;
  width: 100%;
}

.add-button{
  background-color: #98A869 !important;
  color: white !important;
  width: fit-content;
  align-self: flex-start;
  margin-bottom: 30px;
  max-height: 200px;
}

.box {
  min-width: 600px !important;
  background: white; 
  /* #f5f6f0; */
}

table {
  width: 100%; 
}
</style>
  