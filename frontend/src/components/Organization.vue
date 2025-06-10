<template>
  <section class="custom-section">
    <div style="display: flex; justify-content: space-between;">
      <h1 class="title"> Organizations Management </h1>
      <div v-if="userRole=='admin' || userRole=='chief auditor'" class="buttons">
          <b-button class="mdi mdi-plus add-button" @click="isModalActive = true; action = 'add'"/>
          <b-dropdown aria-role="list" position="is-bottom-left">
                <template #trigger>
                  <b-button>
                    <b-icon class="mdi mdi-dots-horizontal" size="is-medium"></b-icon>
                  </b-button>
                </template>
                <b-dropdown-item aria-role="listitem" @click="removeSelectedOrganizations">Remove selected</b-dropdown-item>
            </b-dropdown>
      </div>
    </div>
    <b-modal
      v-model="isModalActive"
      close-button-aria-label="Close"
      :can-cancel="['escape','x']"
    >
      <header class="modal-card-head">
        <p v-if="action == 'show'" class="modal-card-title">Organization</p>
        <p v-else class="modal-card-title">{{action == 'edit' ? 'Edit': 'New'}} organization</p>
      </header>
      <section v-if="action == 'show'" class="modal-card-body" >            
        <b-field label="Name">
          {{ name }}
        </b-field>

        <b-field label="Description">
          {{ description }}
        </b-field>
        <b-field label="Country">
          {{ country }}
        </b-field>
        <b-field label="Sector">
          {{ sector }}
        </b-field>
        <b-field 
          label="Number of employees" 
        >
          {{ rangeEmployees }}
        </b-field>
        <b-field
          label="Website">
          {{ website }}
        </b-field>
        <b-field label="Organization's Strategic Goals">
          <ul>
            <li v-for="(tag, index) in goals">{{ index+1 }}. {{ tag }}{{ tag.endsWith('.')? '': '.' }}</li>
          </ul>
        </b-field>
        <b-field label="Critical Success Factors">
          <ul>
            <li v-for="(tag, index) in factors">{{ index+1 }}. {{ tag }}{{ tag.endsWith('.')? '': '.' }}</li>
          </ul>
        </b-field>
      </section>
      <section v-else class="modal-card-body" >            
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
              v-model="name"
              placeholder="Enter organization's name"
              :icon-right="name != '' && name != null ? 'close-circle' : ''"
              icon-right-clickable
              @icon-right-click="name=''"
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
              v-model="description"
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
              v-model="country"
              placeholder="Search or select a country"
              icon="earth"
              @input="messageCountry=''"
              expanded 
              filterable
              >
                <optgroup label="Popular Countries">
                  <option v-for="(country, index) in popularCountries" :value="country">
                    {{ country }}
                  </option>
                </optgroup>
                  <optgroup label="All Countries">
                    <option v-for="(country, index) in countries" :value="country">
                    {{ country }}
                  </option>
                </optgroup>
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
              v-model="sector"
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
              v-model="rangeEmployees"
              placeholder="Select number of employees in the organization"
              icon="account"
              >
                <option 
                  v-for="(value, index) in rangesEmployees"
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
              v-model="website"
              placeholder="Enter organization's site web" 
              type="text"
              icon="web"
              :icon-right="website != '' && website != null ? 'close-circle' : ''"
              icon-right-clickable
              @icon-right-click="website=''"
              @input="messageWebsite = ''"
              >
            </b-input>
          </b-field>
          <div>
            <!-- CAMBIAR ESTRUCTURA DE label, DIV(BTAG), DIV(BINPUT) POR DIV(BFIELD(BTAG, BINPUT))-->
            <label for="osGoals" style="font-weight: 700;">Organization's Strategic Goals</label>
            <div class="tags" style="display: block; margin-top: 0.5em;">
              <b-tag 
                v-for="(tag, index) in goals" 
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
              <b-field style="flex: 1"  :type="messageGoals != '' ? 'is-danger' : ''" :message="messageGoals">
                <b-input 
                  id="goals"
                  style="flex: 1;"
                  v-model="osGoals" 
                  placeholder="Enter an organization's strategic goal"  
                  @keyup.enter.native="clickAddGoal"
                  @input="messageGoals = ''">
                </b-input>
              </b-field>
              <b-button class="button-plus" icon-right="plus" @click="clickAddGoal"/>
            </div>
          </div>
          <!-- CAMBIAR ESTRUCTURA DE label, DIV(BTAG), DIV(BINPUT) POR DIV(BFIELD(BTAG, BINPUT))-->
          <div>
            <label for="csFactor" style="font-weight: 700;">Critical Success Factors</label>
            <div class="tags" style="display: block; margin-top: 0.5em;">
              <b-tag
                v-for="(tag, index) in factors" 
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
              <b-field style="flex: 1" :type="messageFactors != '' ? 'is-danger' : ''" :message="messageFactors">
                <b-input 
                  style="flex: 1;"
                  v-model="csFactor" 
                  placeholder="Enter an organization's critical success factor" 
                  @keyup.enter.native="clickAddFactor"
                  @input="messageFactors = ''">
                </b-input>
              </b-field>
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
          v-if="action == 'edit'"
          label="Edit"
          type="is-primary"
          @click="editOrganization" />
        <b-button
          v-if="action == 'add'"
          label="Add"
          type="is-primary"
          @click="addOrganization" />
      </footer>
    </b-modal>
    <div class="container">
      <b-table
        class="custom-table"
        :data="organizations"
        hover
        striped
        checkable
        :sticky-header="true"
        :checked-rows.sync="organizationsSelected"
        checkbox-position='left'
        checkbox-type='is-primary'
        >
        <b-table-column field="id" label="ID" numeric sortable sticky headerClass='is-sticky-header' v-slot="props">
          O{{ props.row.id }}
        </b-table-column>
        <b-table-column field="name" label="Name" sortable sticky
          headerClass='is-sticky-name-column is-sticky-header'
          cellClass='is-sticky-name-column'
          v-slot="props">
          {{ props.row.name }}
        </b-table-column>
        <b-table-column 
          field="country" label="Country" sortable sticky 
          headerClass='is-sticky-country-column is-sticky-header'
          cellClass='is-sticky-country-column'
          v-slot="props">
          {{ props.row.country }}
        </b-table-column>
        <b-table-column field="sector" label="Sector" sortable sticky headerClass='is-sticky-header' v-slot="props">
          {{ props.row.sector }}
        </b-table-column>
        <b-table-column 
          field="rangeEmployees" label="Employees" sortable sticky 
          headerClass='is-sticky-employees-column is-sticky-header'
          cellClass='is-sticky-employees-column'
          v-slot="props"
        >
          {{ props.row.rangeEmployees }}
        </b-table-column>
        <b-table-column 
          field="description" label="Description" sticky 
          headerClass='is-sticky-description-column is-sticky-header'
          cellClass='is-sticky-description-column'
          v-slot="props"
        >
          {{ props.row.description }}
        </b-table-column>
        <b-table-column field="website" label="Website" sticky 
          headerClass='is-sticky-website-column is-sticky-header'
          cellClass='is-sticky-website-column' 
          v-slot="props">
          {{ props.row.website }}
        </b-table-column>
        <b-table-column 
          field="goals" label="Strategic Goals" sortable sticky 
          headerClass='is-sticky-last-column is-sticky-header'
          cellClass='is-sticky-last-column'
          v-slot="props"
        >
          {{ props.row.goals }}
        </b-table-column>
        <b-table-column 
          field="factors" label="Critical Success Factors" sortable sticky 
          headerClass='is-sticky-last-column is-sticky-header'
          cellClass='is-sticky-last-column'
          v-slot="props"
        >
          {{ props.row.factors }}
        </b-table-column>
        <b-table-column field="actions" label="Actions" headerClass='is-sticky-header'v-slot="props" width="145">
          <b-button class="mdi mdi-eye" type="is-dark" inverted @click="getOrganizationForShow(props.row)" style="margin-right: 5px; height: 30px; width: 30px;"/>
          <b-button v-if="userRole=='admin' || userRole=='chief auditor'" class="mdi mdi-pencil" type="is-dark" inverted @click="getOrganizationForEdit(props.row)" style="margin-right: 5px; height: 30px; width: 30px;"/>
          <b-button v-if="userRole=='admin' || userRole=='chief auditor'" class="mdi mdi-delete" type="is-dark" inverted @click="removeOrganization(props.row)" style="margin-right: 5px; height: 30px; width: 30px;"/>
        </b-table-column>
    </b-table>
    </div>
  </section>
</template>

<script>
import axiosInstance from '@/services/axiosInstance';
import countriesData from '@/assets/countries.json';

export default {
  name: 'Organizations',
  data() {
    return {
      organizations: [],
      userId: null,
      userRole: null,
      isModalActive: false,
      
      idOrganization: null,
      name: null,
      description: null,
      country: null,
      sector: null,
      rangeEmployees: null,
      website: null,
      goals: [],
      factors: [],
      
      isLoading: false,
      countries: countriesData.countries,
      popularCountries: ["Spain", "Cuba", "United Kingdom", "United States of America"],
      sectors: ["Agriculture", "ICT company", "Manufacturing", "Educational", "Health service", "Service", "Transport"],
      rangesEmployees: ["0", "From 1 to 9", "From 10 to 49", "From 50 to 249", "From 250 to 999", "+ 1000"],
      osGoals: null,
      csFactor: null,
      organizationsSelected: [],
      action: null,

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
      if (this.isModalActive == false) {
        this.name = null;
        this.description = null;
        this.country = null;
        this.sector = null;
        this.rangeEmployees = null;
        this.website = null;
        this.goals = [];
        this.osGoals = null,
        this.factors = [];
        this.csFactor = null;
        this.action = null;
        this.messageName = '';
        this.messageCountry = '';
        this.messageSector = '';
        this.messageWebsite = '';
        this.messageGoals = '';
        this.messageFactors = '';
        this.organizationsSelected = [];
        this.idOrganization= null;
      }
    }
  },
  mounted()  {
    this.userId = localStorage.getItem('id');
    this.userRole = localStorage.getItem('role');
    this.getOrganizations();
  },
  methods: {
    getOrganization: async function(id) {
      try {
          const response = await axiosInstance.get(`/organizations/${id}`);
          var org = response.data;
          this.name = org.name;
          this.description = org.description;
          this.country = org.country;
          this.sector = org.sector;
          this.rangeEmployees = org.rangeEmployees;
          this.website = org.website;
          this.goals = org.goals.split(";");
          this.factors = org.factors.split(";");
          this.idOrganization = org.id;
          this.isModalActive = true;
        } catch (error) {
          console.log(error);
        }
    },
    getOrganizationForShow: async function(row) {
      this.action = 'show';
      this.getOrganization(row.id);
    },
    getOrganizationForEdit: async function(row) {
      this.action = 'edit';
      this.getOrganization(row.id);
    },
    removeSelectedOrganizations: async function() {
      try {
        this.$buefy.dialog.confirm({
          title: 'Remove Organization',
          message: 'Are you sure you want to remove the selected organizations?',
          confirmText: 'Yes, remove',
          cancelText: 'No, cancel',
          type: 'is-danger',
          onConfirm: async () => {
            const response = await axiosInstance.delete(`/organizations`, {
              data: {ids: this.organizationsSelected.map(org => org.id)}
            });
            if (response.status == 200){
              this.getOrganizations();
            }
            this.organizationsSelected = [];
          }
        });
      } catch(error) {
        this.$buefy.snackbar.open({
          message: error.response.data.error || 'Error removing organization',
          duration: 5000,
          type: 'is-danger',
        });
      }
    },
    removeOrganization: async function(row) {
      try {
        this.$buefy.dialog.confirm({
          title: 'Remove Organization',
          message:`Are you sure you want to remove ${row.name}?`,
          confirmText: 'Yes, remove',
          cancelText: 'No, cancel',
          type: 'is-danger',
          onConfirm: async () => {
            const response = await axiosInstance.delete(`/organizations/${row.id}`);
            if (response.status == 200){
              this.getOrganizations();
            }
          }
        });
      } catch(error) {
        this.$buefy.snackbar.open({
          message: error.response.data.error || 'Error removing organization',
          duration: 5000,
          type: 'is-danger',
        });
      }
    },
    removeTag: function(tagtype, index) {
      if (tagtype == 'goal')
        this.goals.splice(index, 1);
      else 
        this.factors.splice(index, 1);
    },
    getOrganizations: async function() {
      try {
        const response = await axiosInstance.get(`/organizations`);
        this.organizations = [];
        response.data.forEach(organization => {
          organization.goals = organization.goals.split(";");
          organization.factors = organization.factors.split(";");
          var stringGoals = '';
          organization.goals.forEach((goal, index) =>{
              var punto = goal.endsWith('.') ? '': '. ';
              stringGoals += (index+1) + '. ' + goal + punto;
          })
          organization.goals = stringGoals;
          var stringFactors = '';
          organization.factors.forEach((factor, index) =>{
            var punto = factor.endsWith('.') ? '': '. ';
            stringFactors += (index+1) + '. ' + factor + punto;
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
    addOrganization: async function() {
      try {
          this.action = 'add';
          this.isLoading = true;
          const response = await axiosInstance.post(`/organizations`, {
            name: this.name,
            description: this.description,
            country: this.country,
            sector: this.sector,
            rangeEmployees: this.rangeEmployees,
            website: this.website,
            goals: this.goals,
            factors: this.factors,
          });
          this.getOrganizations();
          this.isLoading = false;
          this.isModalActive = false;
      } catch (error) {
        this.isLoading = false;
        this.handleErrors(error);
      }
    },
    editOrganization: async function() {
      try {
        this.isLoading = true;
        const response = await axiosInstance.put(`/organizations/${this.idOrganization}`, {
          name: this.name,
          description: this.description,
          country: this.country,
          sector: this.sector,
          rangeEmployees: this.rangeEmployees,
          website: this.website,
          goals: this.goals,
          factors: this.factors,
        });
        this.isLoading = false;
        this.isModalActive = false;
        this.getOrganizations();
      } catch(error){
        this.isLoading = false;
        this.handleErrors(error);
      }
    },
    handleErrors: function(error) {
      console.log(error.response);
      switch(error.response.status) {
        case 406:
          if (error.response.data.errors.name){
            this.messageName = error.response.data.errors.name;
          }
          break;
        case 400:
          if (error.response.data.errors.name) {
            this.messageName = error.response.data.errors.name;
          }
          if (error.response.data.errors.country) {
            this.messageCountry = error.response.data.errors.country;
          }
          if (error.response.data.errors.sector) {
            this.messageSector = error.response.data.errors.sector;
          }
          if (error.response.data.errors.website) {
            this.messageWebsite = error.response.data.errors.website;
          }
          if (error.response.data.errors.goals) {
            this.messageGoals = error.response.data.errors.goals;
          }
          if (error.response.data.errors.factors) {
            this.messageFactors = error.response.data.errors.factors;
          }
          break;
        default:
          break;
      }
    }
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
  margin-bottom: 10px;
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
  margin-bottom: 20px;
  width: 40px;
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

.show-tag {
  flex: 1;
  word-break: break-word;
  white-space: normal;
}


.buttons {
  display: flex;
  justify-content: flex-end;
}

ul {
  margin-left: 10px !important; 
  list-style-type: none !important;
  margin-top: 0px !important;
}


</style>

<style lang="scss">

.fields.has-addons{
  display: block !important;
}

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

.is-sticky-header {
    //background: #f5f6f0 !important; // #d6dcc3
}

.is-sticky-employees-column {
    max-width: 150px !important;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.is-sticky-name-column {
    max-width: 200px !important;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.is-sticky-description-column {
    //word-wrap: break-word;
    white-space: nowrap;
    overflow: hidden;
    max-width: 100px;
    text-overflow: ellipsis;
}

.is-sticky-website-column {
    max-width: 100px !important;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.is-sticky-country-column {
    max-width: 100px !important;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.is-sticky-last-column {
    //word-wrap: break-word; // Si se quita aparece una unica linea y puntos suspensivos
    white-space: nowrap;
    overflow: hidden;
    max-width: 200px !important;
    text-overflow: ellipsis;
}

</style>