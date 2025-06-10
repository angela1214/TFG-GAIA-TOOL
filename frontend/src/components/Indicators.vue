<template>
  <section class="custom-section">
    <div style="display: flex; justify-content: space-between;">
      <h1 class="title"> Sustainability Indicators Repository </h1>
      <div v-if="userRole=='admin' || userRole=='chief auditor'"  class="buttons">
          <b-button class="mdi mdi-plus add-button" @click="isModalActive = true; action = 'add'"/>
          <b-dropdown class="custom-dropdown" aria-role="list" position="is-bottom-left" :mobile-modal=false>
                <template #trigger>
                  <b-button>
                    <b-icon class="mdi mdi-dots-horizontal" size="is-medium"></b-icon>
                  </b-button>
                </template>
                <b-dropdown-item aria-role="listitem" @click="triggerFileInput('csv')">Import indicators from CSV</b-dropdown-item>
                <b-dropdown-item aria-role="listitem" @click="triggerFileInput('excel')">Import indicators from Excel</b-dropdown-item>
                <b-dropdown-item aria-role="listitem" @click="removeSelectedIndicators">Remove selected</b-dropdown-item>
            </b-dropdown>
            <input ref="fileInputCSV" type="file" @change="handleFileUpload" style="display: none;" accept=".csv"/>
            <input ref="fileInputExcel" type="file" @change="handleFileUpload" style="display: none;" accept=".xlsx, .xls" />
      </div>
    </div>
    <b-modal
      v-model="isModalActive"
      close-button-aria-label="Close"
      :can-cancel="['escape','x']"
    >
      <header class="modal-card-head">
        <p v-if="action == 'show'" class="modal-card-title">Indicator</p>
        <p v-else class="modal-card-title">{{action == 'edit' ? 'Edit': 'New'}} indicator</p>
      </header>
      <section v-if="action == 'show'" class="modal-card-body" >            
        <b-field label="Name">
          {{ name }}
        </b-field>

        <b-field label="Dimension">
          {{ dimension }}
        </b-field>
        <b-field label="Goal">
          {{ goal }}
        </b-field>
        <b-field label="Frequency">
          {{ frequency }}
        </b-field>
        <b-field 
          label="Unit of measurement" 
        >
          {{ measure }}
        </b-field>
        <b-field
          label="Formula">
          {{ formula }}
        </b-field>
        <b-field
          label="Level of reference">
          {{ level_of_reference }}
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
              placeholder="Enter indicator's name"
              :icon-right="name != '' && name != null ? 'close-circle' : ''"
              icon-right-clickable
              @icon-right-click="name=''"
              @input="messageName = ''"
            >
            </b-input>
          </b-field>
          <b-field 
            label="Dimension"
            for="dimension"     
            :type="messageDimension != '' ? 'is-danger': ''"
            :message=messageDimension
          >
            <b-select 
              v-model="dimension"
              expanded 
              filterable 
              placeholder="Select or add a dimension"
              @input="messageDimension=''">
              <option v-for="(dimension, index) in dimensions" :key="index" :value="dimension">
                {{ dimension }}
              </option>
            </b-select>
            <div class="add-dimension">
              <b-input v-model="newDimension" placeholder="Add a new dimension" @input="messageDimension=''" @keyup.enter="addDimension"></b-input>
              <b-button @click="addDimension" type="is-primary" outlined>Add</b-button>
            </div>
          </b-field>
          <b-field
            label="Formula"
            for="formula"
            :type="messageFormula != '' ? 'is-danger': ''"
            :message=messageFormula
          >
            <b-input 
              id="formula"
              v-model="formula"
              placeholder="Enter indicator's formula" 
              type="textarea"
              :icon-right="formula != '' && formula != null ? 'close-circle' : ''"
              icon-right-clickable
              @icon-right-click="formula=''"
              @input="messageFormula = ''"
              >
            </b-input>
          </b-field>
          <b-field 
            label="Goal" 
            for="goal"
            :type="messageGoal != '' ? 'is-danger': ''"
            :message=messageGoal
          >
            <b-select 
              id="goal"
              v-model="goal"
              placeholder="Select a goal"
              icon="plus-minus-variant"
              @input="messageGoal = ''"
              >
              <option 
                  v-for="(value, index) in goals"
                  :value="value"
                >
                  {{ value }}
                </option>
            </b-select>
          </b-field>
          <b-field 
            label="Unit of measurement" 
            for="measure"
            :type="messageMeasure != '' ? 'is-danger': ''"
            :message=messageMeasure
          >
            <b-input
              id="measure"
              v-model="measure"
              placeholder="Enter indicator's unit of measurement"
              :icon-right="measure != '' && measure != null ? 'close-circle' : ''"
              icon-right-clickable
              @icon-right-click="measure=''"
              @input="messageMeasure = ''"
            >
            </b-input>
          </b-field>
          <b-field 
            label="Frequency" 
            for="frequency"
            :type="messageFrequency != '' ? 'is-danger': ''"
            :message=messageFrequency
          >
            <b-select 
              id="frequency"
              v-model="frequency"
              placeholder="Select a frequency"
              @input="messageFrequency = ''"
              >
              <option 
                  v-for="(value, index) in frequencies"
                  :value="value"
                >
                  {{ value }}
                </option>
            </b-select>
          </b-field>
          <b-field 
            label="Level of reference" 
            for="level-of-reference"
          >
            <b-input
              id="level-of-reference"
              v-model="level_of_reference"
              placeholder="Indicate the level of reference"
              :icon-right="level_of_reference != '' && level_of_reference != null ? 'close-circle' : ''"
              icon-right-clickable
              @icon-right-click="level_of_reference=null"
            >
            </b-input>
          </b-field>         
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
          @click="editIndicator" />
        <b-button
          v-if="action == 'add'"
          label="Add"
          type="is-primary"
          @click="addIndicator" />
      </footer>
    </b-modal>
    <div class="container">
      <b-table
        class="custom-table"
        :data="indicators"
        hover
        striped
        checkable
        :sticky-header="true"
        :checked-rows.sync="indicatorsSelected"
        checkbox-position='left'
        checkbox-type='is-primary'
        >
        <b-table-column field="id" label="ID" numeric sortable sticky headerClass='is-sticky-header' v-slot="props">
          I{{ props.row.id }}
        </b-table-column>
        <b-table-column field="name" label="Name" sortable sticky headerClass='is-sticky-header' v-slot="props">
          {{ props.row.name }}
        </b-table-column>
        <b-table-column field="dimension" label="Dimension" sortable sticky headerClass='is-sticky-header' v-slot="props">
          {{ props.row.dimension }}
        </b-table-column>
        <b-table-column field="goal" label="Goal" sortable sticky headerClass='is-sticky-header' v-slot="props">
          {{ props.row.goal }}
        </b-table-column>
        <b-table-column field="frequency" label="Frequecy" sortable sticky headerClass='is-sticky-header' v-slot="props">
          {{ props.row.frequency }}
        </b-table-column>
        <b-table-column 
          field="measure" label="Unit of measurement" sticky v-slot="props"
        >
          {{ props.row.measure }}
        </b-table-column>
        <b-table-column 
          field="formula" label="Formula" sticky 
          headerClass='is-sticky-last-column is-sticky-header'
          cellClass='is-sticky-last-column'
          v-slot="props"
        >
          {{ props.row.formula }}
        </b-table-column>
        <b-table-column field="level" label="Level" sortable sticky headerClass='is-sticky-header' v-slot="props">
          {{ props.row.level }}
        </b-table-column>
        <b-table-column field="actions" label="Actions" headerClass='is-sticky-header'v-slot="props" width="145">
          <b-button class="mdi mdi-eye" type="is-dark" inverted @click="getIndicatorForShow(props.row)" style="margin-right: 5px; height: 30px; width: 30px;"/>
          <b-button v-if="userRole=='admin' || userRole=='chief auditor'" class="mdi mdi-pencil" type="is-dark" inverted @click="getIndicatorForEdit(props.row)" style="margin-right: 5px; height: 30px; width: 30px;"/>
          <b-button v-if="userRole=='admin' || userRole=='chief auditor'" class="mdi mdi-delete" type="is-dark" inverted @click="removeIndicator(props.row)" style="margin-right: 5px; height: 30px; width: 30px;"/>
        </b-table-column>
    </b-table>
    </div>
  </section>
</template>

<script>
import axiosInstance from '@/services/axiosInstance';
import Papa from 'papaparse';
import * as XLSX from 'xlsx';

export default {
  name: 'Indicators',
  data() {
    return {
      fileType: null,
      indicators: [],
      userId: null,
      userRole: null,
      isModalActive: false,

      idIndicator: null,
      
      name: null,
      dimension: null,
      formula: null,
      goal: null,
      measure: null,
      frequency: null,
      level_of_reference: null,
      
      errorImporting: null,
      isLoading: false,
      dimensions: ["Economic", "Social", "Enviromental", "Institutional", "Technological Innovation"],
      newDimension: '',
      goals: ["Minimize", "Maximize"],
      frequencies: ["Daily", "Weekly", "Monthly", "Quarterly", "Annual"],
      
      indicatorsSelected: [],
      action: null,

      messageName: '',
      messageDimension: '',
      messageGoal: '',
      messageFormula: '',
      messageMeasure: '',
      messageFrequency: '',
    }
  },
  watch: {
    isModalActive() {
      if (this.isModalActive == false) {
        this.name = null;
        this.dimension = null;
        this.formula = null;
        this.goal = null;
        this.measure = null;
        this.frequency = null;
        this.level_of_reference = null;
        this.action = null;
        this.messageName = '';
        this.messageDimension = '';
        this.messageGoal = '';
        this.messageFormula = '';
        this.messageMeasure = '';
        this.messageFrequency = '';
        this.indicatorsSelected = [];
        this.idIndicator = null;
        this.newDimension = '';
      }
    }
  },
  mounted()  {
    this.userId = localStorage.getItem('id');
    this.userRole = localStorage.getItem('role');
    this.getIndicators();
  },
  methods: {
    addDimension() {
      if (this.newDimension && !this.dimensions.includes(this.newDimension)) {
        this.dimensions.push(this.newDimension);
        this.dimension = this.newDimension;
        this.newDimension = "";
      }
    },
    async importCSV(file) {
      Papa.parse(file, {
        complete: (result) => {
          result.data.forEach(ind => {
            this.name = ind.name;
            this.dimension = ind.dimension;
            this.formula = ind.formula;
            this.goal = ind.goal;
            this.measure = ind.measure;
            this.frequency = ind.frequency;
            this.level_of_reference = ind.level_of_reference;
            this.addIndicator();
          });
        },
        header: true,
      });
    },
    importExcel(file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const data = e.target.result;
        const workbook = XLSX.read(data, { type: 'binary' });

        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        
        const jsonData = XLSX.utils.sheet_to_json(worksheet);
        jsonData.forEach(ind => {
          this.name = ind.name;
          this.dimension = ind.dimension;
          this.formula = ind.formula;
          this.goal = ind.goal;
          this.measure = ind.measure;
          this.frequency = ind.frequency;
          this.level_of_reference = ind.level_of_reference;
          this.addIndicator();
        });
      };
      reader.readAsArrayBuffer(file);
    },
    handleFileUpload(event) {
      const file = event.target.files[0];
      if (!file) return;

      const fileExtension = file.name.split('.').pop().toLowerCase();

      if (this.fileType === 'csv' && fileExtension !== 'csv') {
        alert('Por favor, seleccione un archivo CSV.');
        return;
      }
      
      if (this.fileType === 'excel' && !['xlsx', 'xls'].includes(fileExtension)) {
        alert('Por favor, seleccione un archivo Excel (.xlsx o .xls).');
        return;
      }

      if (this.fileType === 'csv') {
        this.importCSV(file);
      } else if (this.fileType === 'excel') {
        this.importExcel(file);
      }
    },
    triggerFileInput(type) {
      this.fileType = type;
      if (this.fileType === 'csv') {
        this.$refs.fileInputCSV.click();
      } else if (this.fileType === 'excel') {
        this.$refs.fileInputExcel.click();
      }
    },
    getIndicator: async function(id) {
      try {
          const response = await axiosInstance.get(`/indicators/${id}`);
          var ind = response.data;
          this.name = ind.name;
          this.dimension = ind.dimension.charAt(0).toUpperCase() + ind.dimension.slice(1);
          this.formula = ind.formula;
          this.goal = ind.goal.charAt(0).toUpperCase() + ind.goal.slice(1);
          this.measure = ind.measure;
          this.frequency = ind.frequency.charAt(0).toUpperCase() + ind.frequency.slice(1);
          this.level_of_reference = ind.level;
          this.idIndicator = ind.id;
          this.isModalActive = true;
        } catch (error) {
          console.log(error);
        }
    },
    getIndicatorForShow: async function(row) {
      this.action = 'show';
      this.getIndicator(row.id);
    },
    getIndicatorForEdit: async function(row) {
      this.action = 'edit';
      this.getIndicator(row.id);
    },
    removeSelectedIndicators: async function() {
      try {
        const response = await axiosInstance.delete(`/indicators`, {
          data: { ids: this.indicatorsSelected.map(indicator => indicator.id) },
        });
        if (response.status == 200){
          this.getIndicators();
        }
        this.indicatorsSelected = [];
      } catch(error) {
        this.$buefy.snackbar.open({
          message: error.response.data.error || 'Error removing indicators',
          duration: 5000,
          type: 'is-danger',
        });
      }
    },
    removeIndicator: async function(row) {
      try {
        const response = await axiosInstance.delete(`/indicators/${row.id}`);
        if (response.status == 200){
          this.getIndicators();
        }
      } catch(error) {
        this.$buefy.snackbar.open({
          message: error.response.data.error || 'Error removing indicator',
          duration: 5000,
          type: 'is-danger',
        });
      }
    },
    getIndicators: async function() {
      try {
        const response = await axiosInstance.get(`/indicators`);
        this.indicators = response.data;
      } catch (error) {
        console.log(error);
      }
    },
    addIndicator: async function() {
      try {
          this.action = 'add';
          this.isLoading = true;

          const response = await axiosInstance.post(`/indicators`, {
            'name': this.name,
            'dimension': this.dimension,
            'formula': this.formula,
            'goal': this.goal,
            'measure': this.measure,
            'frequency': this.frequency,
            'level': this.level_of_reference,
          });
          this.getIndicators();
          this.isLoading = false;
          this.isModalActive = false;
      } catch (error) {
        this.isLoading = false;
        this.handleErrors(error);
      }
    },
    editIndicator: async function() {
      try {
        this.isLoading = true;
        const response = await axiosInstance.put(`/indicators/${this.idIndicator}`, {
          'name': this.name,
          'dimension': this.dimension,
          'formula': this.formula,
          'goal': this.goal,
          'measure': this.measure,
          'frequency': this.frequency,
          'level': this.level_of_reference,
          'id': this.idIndicator
        });
        this.isLoading = false;
        this.isModalActive = false;
        this.getIndicators();
      } catch(error){
        this.isLoading = false;
        this.handleErrors(error);
      }
    },
    handleErrors: function(error){
      if (this.isModalActive){
        switch(error.response.status) {
          case 406:
            if (error.response.data.errors.name) {
              this.messageName = error.response.data.errors.name;
            }
            break;
          case 400:
            if (error.response.data.errors.name) {
              this.messageName = error.response.data.errors.name;
            }
            if (error.response.data.errors.dimension) {
              this.messageDimension = error.response.data.errors.dimension;
            }
            if (error.response.data.errors.formula) {
              this.messageFormula = error.response.data.errors.formula;
            }
            if (error.response.data.errors.goal) {
              this.messageGoal = error.response.data.errors.goal;
            }
            if (error.response.data.errors.measure) {
              this.messageMeasure = error.response.data.errors.measure;
            }
            if (error.response.data.errors.frequency) {
              this.messageFrequency = error.response.data.errors.frequency;
            }
            break;
          default:
            break;
        }
      } else {
        this.errorImporting = {
          indicator: JSON.parse(error.config.data).indicator,
          error: (error.response.data.message != undefined) ? error.response.data.message : error.response.data.errors,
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
  display: flex;
  justify-content: flex-end;
}

.add-dimension {
  display: flex;
  gap: 10px;
  margin-left: 10px;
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

.is-sticky-header {
    //background: #f5f6f0 !important; // #d6dcc3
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

</style>