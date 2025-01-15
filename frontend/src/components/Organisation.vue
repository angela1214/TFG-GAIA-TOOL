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
              type="textarea"
            >
            </b-input>
          </b-field>
          <b-field 
            label="Country" 
            for="country"
          >
            <b-select 
              id="country"
              v-model="country"
              placeholder="Select a country"
              icon="earth"
              >
                <option value="1">Spain</option>
                <option value="2">Cuba</option>
            </b-select>
          </b-field>
          <b-field 
            label="Sector" 
            for="sector"
          >
            <b-select 
              id="sector"
              v-model="sector"
              placeholder="Select a sector"
              icon="domain"
              >
                <option value="1">Agriculture</option>
                <option value="2">ICT company</option>
                <option value="3">Manufacturing</option>
                <option value="4">Educational</option>
                <option value="5">Health service</option>
                <option value="6">Service</option>
                <option value="7">Transport</option>
            </b-select>
          </b-field>
          <b-field 
            label="Number of employees" 
            for="employees"
          >
            <b-select 
              id="employees"
              v-model="employees"
              placeholder="Select number of employees in the organization"
              icon="account"
              >
                <option value="1">0</option>
                <option value="2">De 1 a 9</option>
                <option value="3">De 10 a 49</option>
                <option value="4">De 50 a 249</option>
                <option value="5">De 250 a 999</option>
                <option value="6">Mas de 1000</option>
            </b-select>
          </b-field>
          <b-field
            label="Site web"
            for="siteWeb"
          >
            <b-input 
              id="siteWeb"
              v-model="siteWeb"
              placeholder="Enter organization's site web" 
              type="text"
              icon="web"
              >
            </b-input>
          </b-field>
          <div>
            <b-label for="osGoals" style="font-weight: 700;">Organization's Strategic Goals</b-label>
            <ul style="flex: 1; margin-top: 0.5em;">
              <li v-for="(item, index) in goals">
                {{ index+1 }}. {{ item }}
              </li>
            </ul>
            <div style="display: flex;  margin-top: 0.5em;">
              <b-input 
                style="flex: 1;"
                id="osGoals"
                v-model="osGoals"
                placeholder="Enter an organization's strategic goal" 
                type="text"
                >
              </b-input>
              <b-button class="button-plus" icon-right="plus" @click="clickAddGoal"/>
            </div>
          </div>
          <div style="margin-top: 0.75rem;">
            <b-label for="csFactor" style="font-weight: 700;">Critical Success Factors</b-label>
            <ul style="flex: 1; margin-top: 0.5em;">
              <li v-for="(item, index) in factors">
                {{ index+1 }}. {{ item }}
              </li>
            </ul>
            <div style="display: flex;  margin-top: 0.5em;">
              <b-input 
                style="flex: 1;"
                id="csFactor"
                v-model="csFactor"
                placeholder="Enter an organization's critical success factor" 
                type="text"
                >
              </b-input>
              <b-button class="button-plus" icon-right="plus" @click="clickAddFactor"/>
            </div>
          </div>          
        </form>
      </section>
      <footer class="modal-card-foot custom-footer">
        <b-button
          label="Close"
          @click="$emit('close')" />
        <b-button
          label="Add"
          type="is-primary" />
      </footer>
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
      employees: null,
      siteWeb: null,
      countries: [],
      osGoals: null,
      goals: [],
      csFactor: null,
      factors: [],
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
  methods: {
    clickAddGoal: function()  {
      if (this.osGoals != null && this.osGoals != ''){
        this.goals.push(this.osGoals);
        this.osGoals= null;
      }
    },
    clickAddFactor: function()  {
      if (this.csFactor != null && this.csFactor != ''){
        this.factors.push(this.csFactor);
        this.csFactor= null;
      }
    },
  },
  mounted: function () {
    
  }

}

</script>

<style scoped lang="scss">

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

// background-color: #98A869 !important;
.add-button{
  background-color: #5ccb5f !important;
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

.button-plus {
  padding-left: 20px;
}

ul {
  padding-left: 0; 
  list-style-type: none;
}

.custom-footer {
  justify-content: flex-end;
}

</style>

<style lang="scss">
.select {
  display: grid !important;
}

</style>