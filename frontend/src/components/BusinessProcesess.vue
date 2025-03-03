<template>
  <section class="custom-section">
    <h1 class="title"> Business Procesess </h1>
    <div v-if="userRole=='admin' || userRole=='chief auditor'"  class="buttons">
        <b-button class="mdi mdi-plus add-button" @click="isModalActive = true"/>
        <b-dropdown class="custom-dropdown" aria-role="list" position="is-bottom-left" :mobile-modal=false>
              <template #trigger>
                <b-button>
                  <b-icon class="mdi mdi-dots-horizontal" size="is-medium"></b-icon>
                </b-button>
              </template>
              <b-dropdown-item aria-role="listitem" @click="removeSelectedProcesess">Remove selected</b-dropdown-item>
          </b-dropdown>
    </div>
    <b-modal
      v-model="isModalActive"
      close-button-aria-label="Close"
      :can-cancel="['escape','x']"
    >
      <header class="modal-card-head">
        <p class="modal-card-title">{{action == 'edit' ? 'Edit': 'New'}} business process</p>
      </header>
      <section class="modal-card-body" >    
        <b-steps
          v-model="activeStep"
          :animated=true
          :rounded=true
          :has-navigation=true
        >
          <b-step-item step="1" label="Process data" :clickable="false">
            <h1 class="title has-text-cetered">Process data</h1>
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
                  placeholder="Enter indicator's name"
                  :icon-right="name != '' && name != null ? 'close-circle' : ''"
                  icon-right-clickable
                  @icon-right-click="name=''"
                  @input="messageName = ''"
                >
                </b-input>
              </b-field>
              <b-field 
                label="Type"
                for="type"     
                :type="messageType != '' ? 'is-danger': ''"
                :message=messageType
              >
                <b-select 
                  id="type"
                  v-model="type"
                  placeholder="Select type"
                  @input="messageType=''"
                  >
                    <option 
                      v-for="(value, index) in types"
                      :value="value"
                    >
                      {{ value }}
                    </option>
                </b-select>
              </b-field>
              <b-field 
                label="Responsible of process" 
                for="responsible"
                :type="messageResponsible != '' ? 'is-danger': ''"
                :message=messageResponsible
              >
                <b-input
                  id="responsible"
                  v-model="responsible"
                  placeholder="Enter the responsible of process"
                  :icon-right="responsible != '' && responsible != null ? 'close-circle' : ''"
                  icon-right-clickable
                  @icon-right-click="responsible=''"
                  @input="messageResponsible = ''"
                >
                </b-input>
              </b-field>
              <b-field
                label="General process map"
                for="map"
              >
                <b-upload
                  class="file-label"
                  v-model="file"
                  :multiple="false"
                  :max-size="5000000"
                  :accept="'image/*'"
                  @input="handleFileUpload"
                >
                  <span class="file-cta">
                      <b-icon class="file-icon" icon="upload"></b-icon>
                      <span class="file-label">Click to upload map</span>
                  </span>
                </b-upload>
                <div v-if="imageSrc">
                  <b-image :src="imageSrc" alt="Uploaded map process"></b-image>
                </div>
              </b-field>         
            </form>
          </b-step-item>
          <b-step-item step="2" label="Indicators" :clickable="false" :message="messageIndicators">
            <h1 class="title has-text-cetered">Indicators</h1>
            <span v-if="messageIndicators != null || messageIndicators != ''">{{ indicatorsSelected.length == 0 ? messageIndicators : ''}}</span>
            <b-table v-if="activeStep == 1" :data="indicatorsRepository" striped>
              <b-table-column field="name" label="Name" v-slot="props">
                {{ props.row.name }}
              </b-table-column>
              <b-table-column label="Select" width="20" centered v-slot="props">
                <b-checkbox v-model="indicatorsSelected" :native-value="{id: props.row.id, name: props.row.name}"></b-checkbox>
              </b-table-column>
            </b-table>
          </b-step-item>
          <b-step-item step="3" label="Critical factors" :clickable="false">
            <b-table v-if="activeStep == 2" :data="indicatorsSelected" striped>
              <b-table-column field="name" label="Name" v-slot="props">
                {{ props.row.name }}
              </b-table-column>
              <b-select placeholder="Select a critical factor" v-model="props.row.factor" @input="addCF(props.row)">
                <option
                v-for="option in factors"
                :value="option">
                {{ option }}
                </option>
              </b-select>
            </b-table>
          </b-step-item>
          <template
              #navigation="{previous}">
              <b-field class="button-field">  
                <b-button
                    class="button-next"
                    type="is-sucess"
                    icon="chevron-left"
                    :disabled="previous.disabled"
                    @click.prevent="previous.action">
                    Previous
                </b-button>
                <b-button
                    class="button-next"  
                    type="is-success"
                    icon="chevron-right"
                    @click="onNext">
                    Next
                </b-button>
              </b-field>
          </template>
          <b-loading :is-full-page=false v-model="isLoading"></b-loading>
        </b-steps>
      </section>
      <footer class="modal-card-foot custom-footer">
        <div class="footer-left">
          <b-button
          v-if="requiredData"
          id="save-progress"
          label="Save progress"
          @click="addProcess" />
        </div>
        <div class="footer-right">
          <b-button
          label="Close"
          @click="isModalActive = false" />
          <b-button
            v-if="action == 'edit'"
            label="Edit"
            type="is-primary"
            @click="editProcess" />
          <b-button
            v-else
            label="Add"
            type="is-primary"
            @click="addProcess" />
        </div>
      </footer>
    </b-modal>
    <div class="container">
      <b-table
        class="custom-table"
        :data="procesess"
        hover
        striped
        checkable
        :sticky-header="true"
        :checked-rows.sync="procesessSelected"
        checkbox-position='left'
        checkbox-type='is-primary'
        >
        <b-table-column field="id" label="ID" numeric sortable sticky headerClass='is-sticky-header' v-slot="props">
          {{ props.row.id }}
        </b-table-column>
        <b-table-column field="name" label="Name" sortable sticky headerClass='is-sticky-header' v-slot="props">
          {{ props.row.name }}
        </b-table-column>
        <b-table-column field="type" label="Type" sortable sticky headerClass='is-sticky-header' v-slot="props">
          {{ props.row.type }}
        </b-table-column>
        <b-table-column field="responsible" label="Responsible" sortable sticky headerClass='is-sticky-header' v-slot="props">
          {{ props.row.responsible }}
        </b-table-column>
        <b-table-column v-if="userRole=='admin' || userRole=='chief auditor'" field="actions" label="Actions" headerClass='is-sticky-header'v-slot="props" width="110">
          <b-button class="mdi mdi-pencil" type="is-dark" inverted @click="getProcessForEdit(props.row)" style="margin-right: 5px; height: 30px; width: 30px;"/>
          <b-button class="mdi mdi-delete" type="is-dark" inverted @click="removeProcess(props.row)" style="margin-right: 5px; height: 30px; width: 30px;"/>
        </b-table-column>
    </b-table>
    </div>
  </section>
</template>

<script>
import axiosInstance from '@/services/axiosInstance';

export default {
  name: 'BusinessProcesess',
  data() {
    return {
      file: null,
      procesess: [],
      userId: null,
      userRole: null,
      isModalActive: false,

      idProcess: null,
      imageSrc: null,
      
      name: null,
      type: null,
      map: null,
      responsible: null,

      indicatorsRepository: null,
      indicatorsSelected: [],
            
      isLoading: false,
      activeStep: 0,
      types: ["Strategic", "Key", "Support"],

      procesessSelected: [],
      action: null,

      messageName: '',
      messageType: '',
      messageResponsible: '',
      messageIndicators: '',
    }
  },
  watch: {
    isModalActive() {
      if (this.isModalActive == false) {
        this.name = null;
        this.type = null;
        this.map = null;
        this.responsible = null;
        this.indicatorsRepository = null;
        this.messageName = '';
        this.messageType = '';
        this.messageResponsible = '';
        this.messageIndicators = '';
        this.procesessSelected = [];
        this.idProcess = null;
      } else {
        this.getIndicators();
        this.getFactors();
      }
    },
  },
  computed: {
    requiredData() {
      var required = false;
      if (this.name != null && this.name != '' || this.type != null || this.responsible != null && this.responsible != '')
        required = true;
      
      return required;
    }
  },
  mounted()  {
    this.userId = localStorage.getItem('id');
    this.userRole = localStorage.getItem('role');
    this.getProcesess();
  },
  methods: {
    getIndicators: async function() {
      try {
        const response = await axiosInstance.get(`http://localhost:3000/indicators`);
        this.indicatorsRepository = response.data.indicators;
      } catch (error) {
        console.log(error);
      }
    },
    getFactors: async function() {
      try {
        const response = await axiosInstance.get(`http://localhost:3000/factors`);
        this.factors = response.data.factors;
      } catch (error) {
        console.log(error);
      }
    },
    onNext: function() {
      var errors = false;

      switch (this.activeStep) {
        case 0:
          if (this.name == null || this.name == '') {
            this.messageName = 'The name cannot be empty.';
            errors = true;
          }
          if (this.type == null) {
            this.messageType = 'Select a type.';
            errors = true;
          }
          if (this.responsible == null) {
            this.messageResponsible = 'Introduce a responsible of business process.';
            errors = true;
          }
          break;
        case 1:
          if (this.indicatorsSelected.length == 0){
            this.messageIndicators = 'Select at least an indicator.'
            errors = true;
          }
          break;
      }

      if (!errors) {
        this.activeStep = this.activeStep+1;
      }
    },
    handleFileUpload() {
      if (this.file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          this.imageSrc = e.target.result;
        };
        reader.readAsDataURL(this.file);
      }
    },
    editProcess: async function() {
      try {
        this.isLoading = true;
        var process = {
          'name': this.name,
          'type': this.type,
          'map': this.map,
          'responsible': this.responsible,
        }
        const response = await axiosInstance.put(`http://localhost:3000/procesess/${this.idProcess}`, {
          process: process,
        });
        this.isLoading = false;
        this.isModalActive = false;
        this.getProcesess();
      } catch(error){
        this.isLoading = false;
        switch(error.response.status) {
          case 406:
            if (error.response.data.fields[0] == 'name'){
              this.messageName='A business process with this name already exists.';
            }
            break;
          case 400:
            error.response.data.fields.forEach(field => {
            switch(field) {
              case 'name': 
                this.messageName='The name cannot be empty.';
                break;
              case 'type':
                this.messageType= 'Select a type.';
                break;
              case 'responsible':
                this.messageResponsible = 'Introduce a responsible of business process.';
                break;
              default:
                break;
              }
            })
            break;
        }
      }
    },
    getProcessForEdit: async function(row) {
      this.action = 'edit';
        try {
          const response = await axiosInstance.get(`http://localhost:3000/procesess/${row.id}`);
          var process = response.data.process;
          this.name = process.name;
          this.type = process.type;
          this.map = process.map;
          this.imageSrc = URL.createObjectURL(process.map);
          this.responsible = process.responsible;
          this.idProcess = process.id;
          this.isModalActive = true;
        } catch (error) {
          console.log(error);
        }
    },
    removeSelectedProcesess: async function() {
      try {
        const response = await axiosInstance.delete(`http://localhost:3000/procesess`, {
          data: { procesess: this.procesessSelected },
        });
        if (response.status == 200){
          this.getProcesess();
        }
      } catch(error) {
        console.log(error);
      }
      this.procesessSelected = [];
    },
    removeProcess: async function(row) {
      try {
        const response = await axiosInstance.delete(`http://localhost:3000/procesess/${row.id}`);
        if (response.status == 200){
          this.getProcesess();
        }
      } catch(error) {
        console.log(error);
      }
    },
    getProcesess: async function() {
      try {
        const response = await axiosInstance.get(`http://localhost:3000/procesess`);
        this.procesess = response.data.procesess;
      } catch (error) {
        console.log(error);
      }
    },
    addProcess: async function() {
      try {
          this.action = 'add';
          this.isLoading = true;
          var process = {
            'name': this.name,
            'type': this.type,
            'map': this.map,
            'responsible': this.responsible,
          }
          const response = await axiosInstance.post(`http://localhost:3000/procesess`, {
            process: process,
          });
          this.getProcesess();
          this.isLoading = false;
          this.isModalActive = false;
      } catch (error) {
        this.isLoading = false;
        switch(error.response.status) {
          case 406:
            if (error.response.data.fields[0] == 'name'){
              this.messageName='A business process with this name already exists.';
            }
            break;
          case 400:
            error.response.data.fields.forEach(field => {
            switch(field) {
              case 'name': 
                this.messageName='The name cannot be empty.';
                break;
              case 'type':
                this.messageType= 'Select a type.';
                break;
              case 'responsible':
                this.messageResponsible = 'Introduce a responsible of business process.';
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
  display: flex;
  justify-content: space-between;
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
  display: flex;
  justify-content: flex-end;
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

.is-sticky-employees-column {
    width: 150px !important;
}

.is-sticky-description-column {
    //word-wrap: break-word;
    white-space: nowrap;
    overflow: hidden;
    max-width: 160px;
    text-overflow: ellipsis;
}

.is-sticky-last-column {
    //word-wrap: break-word; // Si se quita aparece una unica linea y puntos suspensivos
    white-space: nowrap;
    overflow: hidden;
    max-width: 350px;
    text-overflow: ellipsis;
}

.step-item {
  list-style: none !important;
  margin-left: 0px !important;
  margin-top: 5px !important;
}


.button-field {
  display: grid;
  justify-content: center;
}

.button-next { 
  background-color: #98A869 !important;
  color: white !important;
  min-width: 100px;
  margin-right: 10px;
}

.upload {
  display: flex !important;
  .file-cta {
    flex: 1;
    justify-content: center;
    margin-bottom: 15px;
  }
}

#save-progress {
  background-color: rgb(224, 224, 224);
}

.b-checkbox.checkbox {
  padding-left: 15px !important;
  margin-right: 0px !important;
}
</style>