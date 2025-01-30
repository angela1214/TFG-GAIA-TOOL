<template>
  <section class="custom-section">
    <h1 class="title"> Organizations </h1>
    <div class="buttons">
      <div class="buttons-left">
        <b-button class="add-button" @click="isModalActive = true">
          Create organization
        </b-button>
      </div>
      <div class="buttons-right">
        <b-button v-if="organizationSelected!=null" type="is-info is-light" @click="isModalActive = true">
          Edit organization
        </b-button>
        <b-button v-if="organizationSelected!=null" type="is-danger is-light" @click="">
          Remove organization
        </b-button>
      </div>
    </div>
    <b-modal
      v-model="isModalActive"
      close-button-aria-label="Close"
      :can-cancel="['escape','x']"
    >
      <header class="modal-card-head">
        <p class="modal-card-title">New organization</p>
      </header>
      <section class="modal-card-body" >            
        <form>
          <b-loading :is-full-page="false" v-model="isLoading"></b-loading>
          <b-field 
            label="Name" 
            for="name"
            :type="messageName != '' ? 'is-danger': ''"
            :message=messageName
          >
            <b-input
              id="name"
              v-model="organization.name"
              placeholder="Enter organization's name"
              :icon-right="organization.name != '' && organization.name != null ? 'close-circle' : ''"
              icon-right-clickable
              @icon-right-click="organization.name=''"
              @input="messageName = ''"
            >
            </b-input>
          </b-field>

          <b-field 
            label="Description" 
            for="description"
          >
            <b-input 
              id="description"
              v-model="organization.description"
              placeholder="Enter organization's description" 
              type="textarea"
            >
            </b-input>
          </b-field>
          <b-field 
            label="Country" 
            for="country"            
            :type="messageCountry != '' ? 'is-danger': ''"
            :message=messageCountry
          >
            <b-select 
              id="country"
              v-model="organization.country"
              placeholder="Select a country"
              icon="earth"
              @input="messageCountry=''"
              >
                <option 
                  v-for="(value, index) in countries"
                  :value="value"
                >
                  {{ value }}
                </option>
            </b-select>
          </b-field>
          <b-field 
            label="Sector" 
            for="sector"
            :type="messageSector != '' ? 'is-danger': ''"
            :message=messageSector
          >
            <b-select 
              id="sector"
              v-model="organization.sector"
              placeholder="Select a sector"
              icon="domain"
              @input="messageSector = ''"
              >
              <option 
                  v-for="(value, index) in sectors"
                  :value="value"
                >
                  {{ value }}
                </option>
            </b-select>
          </b-field>
          <b-field 
            label="Number of employees" 
            for="employees"
          >
            <b-select 
              id="employees"
              v-model="organization.rangeEmployees"
              placeholder="Select number of employees in the organization"
              icon="account"
              >
                <option 
                  v-for="(value, index) in rangeEmployees"
                  :value="value"
                >
                  {{ value }}
                </option>
            </b-select>
          </b-field>
          <b-field
            label="Website"
            for="website"
            :type="messageWebsite != '' ? 'is-danger': ''"
            :message=messageWebsite
          >
            <b-input 
              id="website"
              v-model="organization.website"
              placeholder="Enter organization's site web" 
              type="text"
              icon="web"
              :icon-right="organization.website != '' && organization.website != null ? 'close-circle' : ''"
              icon-right-clickable
              @icon-right-click="organization.website=''"
              @input="messageWebsite = ''"
              >
            </b-input>
          </b-field>
          <div>
            <!-- CAMBIAR ESTRUCTURA DE B-LABEL, DIV(BTAG), DIV(BINPUT) POR DIV(BFIELD(BTAG, BINPUT))-->
            <b-label for="osGoals" style="font-weight: 700;">Organization's Strategic Goals</b-label>
            <div class="tags" style="display: block; margin-top: 0.5em;">
              <b-tag 
                v-for="(tag, index) in organization.goals" 
                :key="index" 
                type="is-succes" 
                attached
                closable
                size="is-medium"
                aria-close-label="Close tag"
                @close="removeTag('goal', index)">
                <span class="tag-content">{{ index+1 }}. {{ tag }}{{ tag.endsWith('.')? '': '.' }}</span>
              </b-tag>
            </div>
            <div style="display: flex; margin-top: 0.5em;">
                <b-input 
                  id="goals"
                  style="flex: 1;"
                  v-model="osGoals" 
                  placeholder="Enter an organization's strategic goal"  
                  @keyup.enter.native="clickAddGoal">
                </b-input>
              <b-button class="button-plus" icon-right="plus" @click="clickAddGoal"/>
            </div>
          </div>
          <!-- CAMBIAR ESTRUCTURA DE B-LABEL, DIV(BTAG), DIV(BINPUT) POR DIV(BFIELD(BTAG, BINPUT))-->
          <div style="margin-top: 0.75rem;">
            <b-label for="csFactor" style="font-weight: 700;">Critical Success Factors</b-label>
            <div class="tags" style="display: block; margin-top: 0.5em;">
              <b-tag 
                v-for="(tag, index) in organization.factors" 
                :key="index" 
                type="is-succes" 
                attached
                closable
                size="is-medium"
                aria-close-label="Close tag"
                @close="removeTag('factor', index)">
                <span class="tag-content">{{ index+1 }}. {{ tag }}{{ tag.endsWith('.')? '': '.' }}</span>
              </b-tag>
            </div>
            <div style="display: flex;  margin-top: 0.5em;">
              <b-input 
                style="flex: 1;"
                v-model="csFactor" 
                placeholder="Enter an organization's critical success factor" 
                @keyup.enter.native="clickAddFactor">
              </b-input>
              <b-button class="button-plus" icon-right="plus" @click="clickAddFactor"/>
            </div>
          </div>          
        </form>
      </section>
      <footer class="modal-card-foot custom-footer">
        <b-button
          label="Close"
          @click="isModalActive = false" />
        <b-button
          label="Add"
          type="is-primary"
          @click="addOrganization" />
      </footer>
    </b-modal>
    <div class="container">
      <b-table
        class="custom-table"
        :data="organizations"
        :columns="columns"
        hover
        striped
        :selected.sync="organizationSelected"
        :sticky-header="true"
        checkbox-position='right'
        checkbox-type='is-primary'
        >
        <!-- focusable -->
    </b-table>
    </div>
  </section>
</template>

<script>
import axios, { HttpStatusCode } from 'axios';

export default {
  name: 'Organizations',
  data() {
    return {
      organizations: [],
      client: null,
      isModalActive: false,
      organization: { 
        name: null,
        description: null,
        country: null,
        sector: null,
        rangeEmployees: null,
        website: null,
        goals: [],
        factors: [],
      },
      isLoading: false,
      countries: ["Spain", "Cuba"],
      sectors: ["Agriculture", "ICT company", "Manufacturing", "Educational", "Health service", "Service", "Transport"],
      rangeEmployees: ["0", "De 1 a 9", "De 10 a 49", "De 50 a 249", "De 250 a 999", "Más de 1000"],
      osGoals: null,
      csFactor: null,
      organizationSelected: null,
      columns:
        [
          {
            field: 'id',
            label: 'ID',
            numeric: true,
            sortable: true,
            sticky: true,
            headerClass: 'is-sticky-header',
          },
          {
            field: 'name',
            label: 'Name',
            sortable: true,
            headerClass: 'is-sticky-header',
          },
          {
            field: 'country',
            label: 'Country',
            sortable: true,
            headerClass: 'is-sticky-header',
          },
          {
            field: 'sector',
            label: 'Sector',
            sortable: true,
            headerClass: 'is-sticky-header',
          },
          {
            field: 'rangeEmployees',
            label: 'Number of employees',
            sortable: true,
            sticky: true,
            headerClass: 'is-sticky-employees-column is-sticky-header',
            cellClass: 'is-sticky-employees-column'
          },
          {
            field: 'description',
            label: 'Description',
            sticky: true,
            headerClass: 'is-sticky-description-column is-sticky-header',
            cellClass: 'is-sticky-description-column'
          },
          {
            field: 'website',
            label: 'Website',
            headerClass: 'is-sticky-header',
          },
          {
            field: 'goals',
            label: 'Strategic Goals',
            sticky: true,
            headerClass: 'is-sticky-last-column is-sticky-header',
            cellClass: 'is-sticky-last-column',
          },
          {
            field: 'factors',
            label: 'Success Factors',
            sticky: true,
            headerClass: 'is-sticky-last-column is-sticky-header',
            cellClass: 'is-sticky-last-column'
          },
          // {
          //   field: 'actions',
          //   label: 'Actions',
          //   headerClass: 'is-sticky-header',
          // },
        ],
        messageName: '',
        messageCountry: '',
        messageSector: '',
        messageWebsite: '',
        messageGoals: '',
        messageFactors: '',
    }
  },
  watch: {
    isModalActive() {
      this.organization = { 
        name: null,
        description: null,
        country: null,
        sector: null,
        rangeEmployees: null,
        website: null,
        goals: [],
        factors: [],
      };
    }
  },
  mounted()  {
    this.client = localStorage.getItem('id');
    this.getOrganizations();
  },
  methods: {
    editOrganization: function(row) {
      console.log(row)
    },
    removeTag: function(tagtype, index) {
      if (tagtype == 'goal')
        this.organization.goals.splice(index, 1);
      else 
        this.organization.factors.splice(index, 1);
    },
    getOrganizations: async function() {
      try {
        const response = await axios.get(`http://localhost:3000/client/${this.client}/organizations`);
        this.organizations = [];
        response.data.organizations.forEach(organization => {
          organization.goals = organization.goals.split(";");
          organization.factors = organization.factors.split(";");
          var stringGoals = '';
          organization.goals.forEach((goal, index) =>{
              var punto = goal.endsWith('.') ? '': '.';
              stringGoals += (index+1) + '. ' + goal + punto + '<br>';
          })
          organization.goals = stringGoals;
          var stringFactors = '';
          organization.factors.forEach((factor, index) =>{
            var punto = factor.endsWith('.') ? '': '.';
            stringFactors += (index+1) + '. ' + factor + punto + '<br>';
          })
          organization.factors = stringFactors;
          this.organizations.push(organization);
        });
      } catch (error) {
        console.log(error);
      }
      
    },
    clickAddGoal: function()  {
      if (this.osGoals != null && this.osGoals != ''){
        this.organization.goals.push(this.osGoals);
        this.osGoals= null;
      }
    },
    clickAddFactor: function()  {
      if (this.csFactor != null && this.csFactor != ''){
        this.organization.factors.push(this.csFactor);
        this.csFactor= null;
      }
    },
    addOrganization: async function() {
      try {
          this.isLoading = true;
          const response = await axios.post(`http://localhost:3000/client/${this.client}/organization`, {
            organization: this.organization,
          });
          this.organizations.push(this.getOrganizations());
          this.isLoading = false;
          this.isModalActive = false;
      } catch (error) {
        this.isLoading = false;
        switch(error.response.status) {
          case 406:
            console.log(error.response.data.fields[0])
            if (error.response.data.fields[0] == 'name'){
              this.messageName='A organization with this username already exists.';
            }
            // AÑADIR EL CASO EN EL QUE LOS GOALS Y LOS FACTORS SON MUY LARGOS
            break;
          case 400:
            error.response.data.fields.forEach(field => {
            switch(field) {
              case 'name': 
                this.messageName='The name cannot be empty.';
                break;
              case 'country':
                this.messageCountry= 'Select a country.';
                break;
              case 'sector':
                this.messageSector = 'Select a sector.';
                break;
              case 'website':
                this.messageWebsite = 'Enter a URL website.';
                break;
              case 'goals':
                this.messageGoals = 'Enter at least one success goal.';
                break;
              case 'factors':
                this.messageFactors = 'Enter at least one critical success factor.';
                break;
              default:
                break;
              }
            })
            break;
        }
      }
    },
  },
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
  display: flex; 
  grid-template-columns: auto;
  margin: 0 0;
  max-width: 100% !important;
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

.custom-table {
  flex: 1;
}

.custom-table td {
  word-wrap: break-word;
  white-space: normal;
  overflow: hidden;
  max-width: 250px;
  text-overflow: ellipsis;
}

.custom-table th {
  word-wrap: break-word;
  white-space: normal;
  overflow: hidden;
  max-width: 250px;
}

.button-plus {
  padding-left: 17px;
  padding-right: 17px;
}

ul {
  padding-left: 0; 
  list-style-type: none;
}

.custom-footer {
  justify-content: flex-end;
}

.tags {
  margin-bottom: 0em !important;
  display: flex;
  flex-wrap: initial;
  max-width: 100%;
  overflow-x: hidden;
  gap: 0.5em;
}

.tag-content {
  flex: 1;
  word-break: break-word;
  white-space: normal;
}

.buttons {
  justify-content: space-between;
}

.is-sticky-header {
    background: #f5f6f0 !important; // #d6dcc3
}

.is-sticky-employees-column {
    width: 150px !important;
}

.is-sticky-description-column {
    word-wrap: break-word;
    overflow: hidden;
    max-width: 160px !important;
    text-overflow: ellipsis;
}

.is-sticky-last-column {
    word-wrap: break-word; // Si se quita aparece una unica linea y puntos suspensivos
    overflow: hidden;
    max-width: 250px;
    text-overflow: ellipsis;
}

</style>

<style lang="scss">

.select {
  display: grid !important;
}

.tag:not(body){
  display: inline-table !important;
}

.tag:not(body).is-delete {
  min-width: 32px !important;
}

.b-table .table td.is-sticky {
  background: none !important;
}

</style>