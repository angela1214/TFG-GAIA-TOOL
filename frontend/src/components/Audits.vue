<template>
  <section class="custom-section">
    <div v-if="!isEvalModalActive">
      <div style="display: flex; justify-content: space-between;">
        <h1 class="title"> Audits </h1>
        <div v-if="(userRole=='admin' || userRole=='chief auditor') && activeTab == 1"  class="buttons">
          <b-button class="mdi mdi-plus add-button" @click="isModalActive = true"/>
          <b-dropdown class="custom-dropdown" aria-role="list" position="is-bottom-left" :mobile-modal=false>
                <template #trigger>
                  <b-button>
                    <b-icon class="mdi mdi-dots-horizontal" size="is-medium"></b-icon>
                  </b-button>
                </template>
                <b-dropdown-item aria-role="listitem" @click="">Remove selected</b-dropdown-item>
            </b-dropdown>
        </div>
      </div>
      <b-tabs v-model="activeTab">
        <b-tab-item label="All audits">
          <b-table
          :data="allAudits"
          hover
          striped
          :row-class="rowClass"
          >
          <b-table-column field="id" label="ID" numeric sortable v-slot="props">
            {{ props.row.id }}
          </b-table-column>
          <b-table-column field="name" label="Name" sortable v-slot="props">
            {{ props.row.name }}
          </b-table-column>
          <b-table-column field="type" label="Evaluator auditor" sortable v-slot="props">
            {{ getNameUser(props.row.auditor) }}
          </b-table-column>
          <b-table-column field="manager" label="Manager" sortable v-slot="props">
            {{ getNameUser(props.row.manager) }}
          </b-table-column>
          <b-table-column field="initDate" label="Init date" sortable v-slot="props">
            {{ props.row.init_date.split('T')[0] }}
          </b-table-column>
          <b-table-column field="endDate" label="End date" sortable v-slot="props">
            {{ props.row.end_date.split('T')[0] }}
          </b-table-column>
          <b-table-column field="state" label="State" sortable v-slot="props">
            {{ props.row.state }}
          </b-table-column>
          </b-table>
        </b-tab-item>
        <b-tab-item label="My audits" v-if="(userRole=='admin' || userRole=='chief auditor')">
          <b-modal
            v-model="isModalActive"
            close-button-aria-label="Close"
            :can-cancel="['escape','x']"
          >
            <header class="modal-card-head">
              <p class="modal-card-title">{{action == 'edit' ? 'Edit': 'New'}} audit</p>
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
                  v-model="name"
                  placeholder="Enter audit's name"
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
                  placeholder="Enter audit's description" 
                  type="textarea"
                >
                </b-input>
              </b-field>
              <b-field
                label="Organization"
                for="organization"
              >
                <b-select 
                  id="organization"
                  v-model="organization"
                  placeholder="Select a organization"
                  >
                  <option 
                      v-for="(value, index) in organizations"
                      :value="value"
                    >
                      {{ value.name }}
                    </option>
                </b-select>
              </b-field>
              <b-field
                label="Auditor"
                for="auditor"
                :type="messageAuditor != '' ? 'is-danger': ''"
                :message=messageAuditor
              >
              <b-select 
                  id="auditor"
                  v-model="auditor"
                  placeholder="Select a evaluator auditor"
                  >
                  <option 
                      v-for="(value, index) in users"
                      :value="value"
                    >
                      {{ value.name }} {{ value.first_second_name }} 
                    </option>
                </b-select>
              </b-field>
              <div style="display: flex; justify-content: flex-start">
                <b-field
                  label="Init date"
                  for="init_date"
                  >
                  <b-datepicker
                    style="min-width: 360px;"
                    v-model="init_date"
                    :show-week-number="false"
                    placeholder="Click to select..."
                    icon="calendar-today"
                    :icon-right="init_date ? 'close-circle' : ''"
                    icon-right-clickable
                    @icon-right-click="clearInitDate"
                    trap-focus>
                  </b-datepicker>
                </b-field>
                <b-field
                  label="End date"
                  for="end_date"
                  style="margin-left: 100px;"
                  >
                  <b-datepicker
                    style="min-width: 360px;"
                    v-model="end_date"
                    :show-week-number="false"
                    placeholder="Click to select..."
                    icon="calendar-today"
                    :icon-right="init_date ? 'close-circle' : ''"
                    icon-right-clickable
                    @icon-right-click="clearEndDate"
                    trap-focus>
                  </b-datepicker>
                </b-field>
              </div>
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
              <div style="display: flex;">
                <div style="flex: 1; margin:5px; margin-left: 0px !important;">
                  <b-field
                    label="Strategics business processes"
                    for="strategic-process"
                  >
                    <b-autocomplete
                      id="strategic-process"
                      v-model="strategicProcess"
                      :data="filteredStrategicProcesses"
                      placeholder="Search..."
                      icon="magnify"
                      clearable
                      @select="option => handleStrategSelect(option)">
                      <template #empty>No results found</template>
                    </b-autocomplete>
                  </b-field>
                  <div class="selected-box">
                    <ul style="margin-left: 1.2em !important; margin-top: 0.2em !important;">
                      <li v-for="(item, index) in selectedStrProc" :key="index">
                        {{ item }}
                      </li>
                    </ul>
                  </div>
                </div>
                <div style="flex: 1; margin:5px;">
                  <b-field
                    label="Key business processes"
                    for="key-process"
                  >
                    <b-autocomplete
                      id="key-process"
                      v-model="keyProcess"
                      :data="filteredKeyProcesses"
                      placeholder="Search..."
                      icon="magnify"
                      clearable
                      @select="option => handleKeySelect(option)">
                      <template #empty>No results found</template>
                    </b-autocomplete>
                  </b-field>
                  <div class="selected-box">
                    <ul style="margin-left: 1.2em !important; margin-top: 0.2em !important;">
                      <li v-for="(item, index) in selectedKeyProc" :key="index">
                        {{ item }}
                      </li>
                    </ul>
                  </div>
                </div>
                <div style="flex: 1; margin:5px;  margin-right: 0px !important;">
                  <b-field
                    label="Support business processes"
                    for="support-process"
                  >
                    <b-autocomplete
                      id="support-process"
                      v-model="supportProcess"
                      :data="filteredSupportProcesses"
                      placeholder="Search..."
                      icon="magnify"
                      clearable
                      @select="option => handleSuppSelect(option)">
                      <template #empty>No results found</template>
                    </b-autocomplete>
                  </b-field>
                  <div class="selected-box">
                    <ul style="margin-left: 1.2em !important; margin-top: 0.2em !important;">
                      <li v-for="(item, index) in selectedSuppProc" :key="index">
                        {{ item }}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </form>
          </section>
          <footer class="modal-card-foot custom-footer">
            <div class="footer-right">
              <b-button
                label="Close"
                @click="isModalActive = false" />
              <b-button
                v-if="action == 'edit'"
                label="Edit"
                type="is-primary"
                @click="editAudit" />
              <b-button
                v-else
                label="Add"
                type="is-primary"
                @click="addAudit" />
            </div>
          </footer>
          </b-modal>
          <b-table
          :data="myAudits"
          hover
          striped
          :row-class="rowClass"
          >
            <b-table-column field="id" label="ID" numeric sortable v-slot="props">
              {{ props.row.id }}
            </b-table-column>
            <b-table-column field="name" label="Name" sortable v-slot="props">
              {{ props.row.name }}
            </b-table-column>
            <b-table-column field="type" label="Evaluator auditor" sortable v-slot="props">
              {{ getNameUser(props.row.auditor) }}
            </b-table-column>
            <b-table-column field="manager" label="Manager" sortable v-slot="props">
              {{ getNameUser(props.row.manager) }}
            </b-table-column>
            <b-table-column field="initDate" label="Init date" sortable v-slot="props">
              {{ props.row.init_date.split('T')[0] }}
            </b-table-column>
            <b-table-column field="endDate" label="End date" sortable v-slot="props">
              {{ props.row.end_date.split('T')[0] }}
            </b-table-column>
            <b-table-column field="state" label="State" sortable v-slot="props">
              {{ props.row.state }}
            </b-table-column>
          </b-table>
        </b-tab-item>
        <b-tab-item label="Pending audits">
          <b-table
          :data="pendingAudits"
          hover
          striped
          :row-class="rowClass"
          >
            <b-table-column field="id" label="ID" numeric sortable v-slot="props">
              {{ props.row.id }}
            </b-table-column>
            <b-table-column field="name" label="Name" sortable v-slot="props">
              {{ props.row.name }}
            </b-table-column>
            <b-table-column field="type" label="Evaluator auditor" sortable v-slot="props">
              {{ getNameUser(props.row.auditor) }}
            </b-table-column>
            <b-table-column field="manager" label="Manager" sortable v-slot="props">
              {{ getNameUser(props.row.manager) }}
            </b-table-column>
            <b-table-column field="initDate" label="Init date" sortable v-slot="props">
              {{ props.row.init_date.split('T')[0] }}
            </b-table-column>
            <b-table-column field="endDate" label="End date" sortable v-slot="props">
              {{ props.row.end_date.split('T')[0] }}
            </b-table-column>
            <b-table-column field="state" label="State" sortable v-slot="props">
              {{ props.row.state }}
            </b-table-column>
            <b-table-column field="actions" label="Actions" headerClass='is-sticky-header'v-slot="props" width="150">
              <b-button class="evaluate-button" :disabled="props.row.state == 'Done' && props.row.state == 'Closed'" @click="evaluate(props.row)">Evaluate</b-button>
              <!-- <b-button class="mdi mdi-eye" type="is-dark" inverted @click="getAuditForEdit(props.row)" style="margin-right: 5px; height: 30px; width: 30px;"/> -->
            </b-table-column>
          </b-table>
        </b-tab-item>
      </b-tabs>
    </div>
    <div v-else>    
      <div style="display: flex; align-items: center;">
        <b-button v-if="!finished" class="mdi mdi-keyboard-backspace" style="margin-top:12px; margin-right:10px; color: #adb987; border-radius: 30px; max-width: 40px;" @click="isEvalModalActive=false"/>
        <h1 class="title" style="margin-right: 10px;">Evaluation audit</h1>
        <b-tooltip
            position="is-right"
            style="max-width: 100%;"
            :multilined="false">
            <template #content>
              <div>
                  <strong>Name's audit:</strong> {{ name }}<br>
                  <strong>Organization:</strong> {{ organization }}
              </div>
            </template>
            <b-icon class="mdi mdi-information-variant-circle-outline" style="font-size: 1.5rem; color: #adb987; display:flex;"></b-icon>
        </b-tooltip>
      </div>
      <b-steps
        v-model="activeStep"
        :animated=true
        :rounded=true
        :has-navigation=true
      >
        <b-step-item step="1" label="Value indicators" :clickable="false">
          <h1>Value indicators</h1>
          <form>
            <div v-for="(item, index) in processesAudit" class="box">
              <h4>{{ index+1 }}. {{ item.name }}</h4>
              <ul>
                <li v-for="(subitem, index) in item.indicators" :key="index">
                  <div style="display: grid; grid-template-columns: auto fit-content(200px); align-items: center;">
                    {{ subitem.name }}
                    <div style="display: flex;">
                      <b-field 
                        label="Real value" 
                        label-position="on-border" 
                        style="margin-right: 15px;"
                        :type="/^(?!.*[.,].*[.,])[0-9]*([.,][0-9]*)?$/.test(subitem.real_value) || subitem.real_value === '' || subitem.real_value === undefined ? '' : 'is-danger'"
                      >
                        <b-input v-model="subitem.real_value"/>
                      </b-field>
                      <b-field 
                        label="Ideal value" 
                        label-position="on-border"
                        :type="/^(?!.*[.,].*[.,])[0-9]*([.,][0-9]*)?$/.test(subitem.ideal_value) || subitem.ideal_value === '' || subitem.ideal_value === undefined ? '' : 'is-danger'"
                      >
                        <b-input v-model="subitem.ideal_value"/>
                      </b-field>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </form>
        </b-step-item>
        <b-step-item step="2" label="Weight" :clickable="false">
          <h1 class="title has-text-cetered">Weights</h1>
          <form>
            <div v-for="(item, index) in processesAudit" class="box" :key="index">
              <h4 style="margin-bottom: 0px;">{{ index + 1 }}. {{ item.name }}</h4>

              <div class="matrix-container" style="overflow-x: auto; margin-top: 20px; position: relative;">

                <ul style="list-style-type: none; padding: 0; text-align: center; overflow-x: auto; min-width: max-content; padding-left: 60px; padding-bottom: 20px;">

                  <li :key="item.name" style="display: flex; flex-direction: column;">

                    <!-- Fila de encabezados de columna con los números de indicadores -->
                    <div style="display: flex; justify-content: center; flex-wrap: nowrap; min-width: max-content;">
                      
                      <!-- Espacio vacío en la esquina superior izquierda -->
                      <div style="min-width: 80px; height: 40px;"></div> 

                      <!-- Recorremos los indicadores para ponerlos como encabezados de columna -->
                      <div v-for="(el, index_c) in matricesSatty[item.name]" :key="'header-' + index_c"
                        style="display: flex; width: 80px; justify-content: center; align-items: center; margin: 2px; background-color: #F8F8F8; font-weight: bold; position: sticky; top: 0; z-index: 2;">
                        {{ getIndicatorName(item.name, index_c) }}
                      </div>
                    </div>

                    <!-- Recorremos las filas de la matriz -->
                    <div v-for="(row, index_f) in matricesSatty[item.name]" :key="'row-' + index_f" 
                      style="display: flex; justify-content: center; flex-wrap: nowrap; min-width: max-content;">
                      
                      <!-- Poner el número del indicador a la izquierda de la fila (Primera columna) -->
                      <div style="display: flex; width: 80px; justify-content: center; align-items: center; margin: 2px; font-weight: bold; background-color:  #F8F8F8; position: sticky; left: 0; z-index: 2;">
                        {{ getIndicatorName(item.name, index_f) }}
                      </div>
                      <!-- Recorremos cada columna de la fila -->
                      <div v-for="(el, index_c) in row" :key="'cell-' + index_c" style="margin: 2px; flex-grow: 1;">
                        <b-field
                        :type="/^(?!.*[.,].*[.,])[0-9]*([.,][0-9]*)?$/.test(matricesSatty[item.name][index_c][index_f]) || matricesSatty[item.name][index_c][index_f] === '' ? '' : 'is-danger'"
                        >
                          <b-input
                          v-model="matricesSatty[item.name][index_f][index_c]"
                          :disabled="isDiagonal(index_f, index_c) || isBelowDiagonal(index_f, index_c)"
                          style="width: 80px; height: 40px; text-align: center; font-size: 18px;"
                          @input="onInput(item.name, index_f, index_c)"
                          />
                        </b-field>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </form>
        </b-step-item>
        <b-step-item step="3" label="Results" :clickable="false">
            <b-table
              :data="results"
              hover
              striped
              style="margin-bottom:15px;"
            >
            <b-table-column field="Business process" label="Process" sortable v-slot="props">
              {{ props.row.name }}
            </b-table-column>
            <b-table-column field="Indicators" label="Indicators" sortable v-slot="props">
              <ul style="list-style-type: none; padding: 0; margin: 0px !important;">
                <li v-for="(ind, index) in props.row.indicators" :key="index">
                  {{ ind.name }}
                </li>
              </ul>
            </b-table-column>
            <b-table-column field="Real value" label="Real value" sortable v-slot="props">
              <ul style="list-style-type: none; padding: 0; margin: 0px !important;">
                <li v-for="(ind, index) in props.row.indicators" :key="index">
                  {{ ind.real_value }}
                </li>
              </ul>
            </b-table-column>
            <b-table-column field="Ideal value" label="Ideal value" sortable v-slot="props">
              <ul style="list-style-type: none; padding: 0; margin: 0px !important;">
                <li v-for="(ind, index) in props.row.indicators" :key="index">
                  {{ ind.ideal_value }}
                </li>
              </ul>
            </b-table-column>
            <b-table-column field="Normalized value" label="Normalize value" sortable v-slot="props">
              <ul style="list-style-type: none; padding: 0; margin: 0px !important;">
                <li v-for="(ind, index) in props.row.indicators" :key="index">
                  {{ ind.normalized_value.toFixed(2) }}
                </li>
              </ul>
            </b-table-column>
            <b-table-column field="Weight" label="Weight" sortable v-slot="props">
              <ul style="list-style-type: none; padding: 0; margin: 0px !important;">
                <li v-for="(ind, index) in props.row.indicators" :key="index">
                  {{ ind.weight.toFixed(2) }}
                </li>
              </ul>
            </b-table-column>
          </b-table>
          <b-table
              :data="results"
              hover
              striped
            >
            <b-table-column field="Business process" label="Process" sortable v-slot="props">
              {{ props.row.name }}
            </b-table-column>
            <b-table-column field="Process sustainability index" label="Process sustainability index" sortable v-slot="props">
              {{ props.row.index.toFixed(2) }}
            </b-table-column>
          </b-table>
          <h3>Sustainability coefficient of the organization: {{ this.coefficient }}</h3>
        </b-step-item>
        <template
            #navigation="{previous}">
            <b-field class="button-field">  
              <b-button
                  v-if="activeStep != 0"
                  class="button-next"
                  type="is-sucess"
                  icon="chevron-left"
                  :disabled="previous.disabled"
                  @click.prevent="previous.action">
                  Previous
              </b-button>
              <b-button
                  v-if="activeStep != 2"
                  class="button-next"  
                  type="is-success"
                  icon="chevron-right"
                  @click="onNext">
                  {{activeStep == 1 ? "Evaluate" : "Next" }}
              </b-button>
              <b-button
                  v-if="activeStep == 2"
                  class="button-next"  
                  icon="chevron-right"
                  @click="isEvalModalActive = false">
                  Finish
              </b-button>
            </b-field>
        </template>
        <b-loading :is-full-page=false v-model="isLoading"></b-loading>
      </b-steps>
    </div>
  </section>
</template>

<script>
import axiosInstance from '@/services/axiosInstance';

export default {
  name: 'Audits',
  data() {
    return {
      userId: null,
      userRole: null,

      activeTab: 0, // Tab activo
      allAudits: [], // todas las auditorias
      myAudits: [],
      pendingAudits: [],

      isModalActive: false,
      isLoading: false,

      id_audit: null,
      name: null,
      description: null,
      auditor: null,
      manager: null,
      init_date: null,
      end_date: null,
      frequency: null,
      state: null,
      organization: null,
      messageName: '',
      messageAuditor: '',
      messageManager: '',
      messageInitDate: '',
      messageEndDate: '',
      messageFrequency: '',
      messageOrganization: '',      

      action: null,
      allUsers: [],
      users: [], // Usuarios posibles auditores
      organizations: [], // Organizaciones disponibles
      frequencies: ["Daily", "Weekly", "Monthly", "Quarterly", "Annual"],
      processes: [], // Procesos de negocio
      
      strategicProcesses: [], // Todos los procesos de negocio estrategicos
      strategicProcess: '', // El seleccionado para incluirlo en la lista
      selectedStrProc: [], // Todos los procesos de este tipo seleccionados

      keyProcesses: [],
      keyProcess: '',
      selectedKeyProc: [],

      supportProcesses: [],
      supportProcess: '',
      selectedSuppProc: [],

      // EVALUACION
      isEvalModalActive: false,
      activeStep: 0,
      processesAudit: [],
      matricesSatty: {},
      results: [],
      coefficient: null,
      finished: false,
    }
  },
  watch: {
    isModalActive() {
      if (this.isModalActive == false) {
        this.name = null;
        this.auditor = null;
        this.manager = null;
        this.init_date = null;
        this.end_date = null;
        this.frequency = null;
        this.state = null;
        this.organization = null;
        this.messageName = '';
        this.messageAuditor = '';
        this.messageManager = '';
        this.messageInitDate = '';
        this.messageEndDate = '';
        this.messageFrequency = '';
        this.messageOrganization = '';
      } else {
        this.getUsers();
        this.getOrganizations();
      }
    },
    isEvalModalActive() {
      if (this.isEvalModalActive == false) {
        this.activeStep = 0;
        this.processesAudit = [];
        this.matricesSatty = [];
        this.id_audit = null;
        this.results = [];
        this.coefficient = null;
        this.finished = false;
      }
    },
  },
  computed: {
    filteredStrategicProcesses() {
      return this.strategicProcesses.filter(p => {
        return p.toString().toLowerCase().indexOf(this.strategicProcess.toLowerCase()) >= 0
      })
    },
    filteredKeyProcesses() {
      return this.keyProcesses.filter(p => {
        return p.toString().toLowerCase().indexOf(this.keyProcess.toLowerCase()) >= 0
      })
    },
    filteredSupportProcesses() {
      return this.supportProcesses.filter(p => {
        return p.toString().toLowerCase().indexOf(this.supportProcess.toLowerCase()) >= 0
      })
    },
  },
  mounted()  {
    this.userId = localStorage.getItem('id');
    this.userRole = localStorage.getItem('role');
    this.getAudits();
    this.getUsers();
    this.getProcesses();
    this.getOrganizations();
  },
  methods: {
    // isEvaluable: function(row) {
    //   if (row.state == 'Done' || row.state == 'Closed')
    //     return false
    //   let date = new Date();
    //   console.log(date);
    //   console.log(row.init_date)
    //   let dateString = new Date(row.init_date);
    //   console.log(dateString);
    // },
    rowClass(row) {
      if (row.state === 'Pending') {
        return 'row-pending';
      } else if (row.state === 'Done') {
        return 'row-done';
      } else if (row.state === 'Closed') {
        return 'row-closed';
      }
      return '';
    },
    getIndicatorName(processName, index) {
      const process = this.processesAudit.find(proc => proc.name === processName);

      if (process && process.indicators && process.indicators[index]) {
        return 'I'+ process.indicators[index].id;
      }

      return '';
    },
    convertToFloat: function(value) {
      let string = (typeof value == 'string');
      if (string && !/[a-zA-Z]/.test(value) && ((value.split('.').length - 1) <= 1) && ((value.split(',').length - 1) <= 1)){
        let valueWithPoint = value.replace(",", ".");
        return parseFloat(valueWithPoint);
      } else {
        return value;
      }
    },
    isDiagonal(row, col) {
      return row === col;
    },
    isBelowDiagonal(row, col) {
      return row > col;
    },
    onInput(name, row, col) {
      this.updateLowerMatrixValues(name, row, col);
      let value = this.matricesSatty[name][row][col];
      const floatValue = this.convertToFloat(value);

      this.$set(this.matricesSatty[name], row, [...this.matricesSatty[name][row]]);
      if (isNaN(floatValue)) {
        this.matricesSatty[name][row][col] = value;
      } else {
        this.matricesSatty[name][row][col] = floatValue;
      }
    },
    updateLowerMatrixValues(name, row, col) {
      if (row < col) {
        // Si la fila es menor que la columna, está en la parte superior de la matriz, se debe recalcular el valor en la parte inferior.
        const lowerRow = col;  // Cambiar las filas y columnas para la celda inferior
        let value = this.matricesSatty[name][row][col];

        this.$set(this.matricesSatty[name], lowerRow, [...this.matricesSatty[name][lowerRow]]);
        if (value == '' || value == null || value == undefined) {
          this.matricesSatty[name][lowerRow][row] = '';
        } else {
          value = this.convertToFloat(value);
          this.matricesSatty[name][lowerRow][row] = (1 / value).toFixed(2);
        }
      }
    },
    onNext: function() {
      var errors = false;
      switch(this.activeStep) {
          case 0:
            errors = !this.processesAudit.every(process => 
              process.indicators.every(ind => 
                ind.hasOwnProperty('real_value') && ind.hasOwnProperty('ideal_value') && 
                ind.real_value != undefined && ind.ideal_value != undefined && 
                ind.real_value != '' && ind.ideal_value != '' &&
                !/[a-zA-Z]/.test(ind.real_value) &&  !/[a-zA-Z]/.test(ind.ideal_value)
              )
            );
            if (!errors) {
              this.processesAudit.forEach(proc => {
                proc.indicators.forEach(ind => {
                  ind.real_value = this.convertToFloat(ind.real_value);
                  ind.ideal_value = this.convertToFloat(ind.ideal_value);
                });
                const size = proc.indicators.length;
                const matrix = Array.from({ length: size }, (_, row)  => 
                  Array.from({ length: size }, (_, col) => (row === col ? 1 : ''))
                );

                // Almacenar la matriz en el diccionario
                this.$set(this.matricesSatty, proc.name, matrix);
              });
            } else {
              this.showError('Please fill all real and ideal values for indicators with valid values');
            }
            break;
          case 1:
            errors = !Object.keys(this.matricesSatty).every(processName => {
              const matrix = this.matricesSatty[processName];
              return matrix.every((row, rowIndex) =>
              row.every((cell, colIndex) => {
                if (rowIndex === colIndex) return true;
                if (cell === undefined || cell === null || cell === '') return false;
                return !isNaN(cell) && isFinite(cell);
              })
              );
            });

            if (!errors) {
              Object.keys(this.matricesSatty).forEach(m => {
                let matrix = this.matricesSatty[m];
                matrix.forEach((row, rowIndex) => {
                  row.forEach((cell, colIndex) => {
                    this.$set(this.matricesSatty[m][rowIndex], colIndex, this.convertToFloat(cell));
                  });
                });
              });
              console.log(this.matricesSatty)
              this.evaluateAudit();
            } else {
              this.showError('Please fill all matrix values with valid numbers');
            }
            break;
      }
      if (!errors){
        this.activeStep += 1;
      }
    },
    evaluateAudit: async function() {
      try {
        console.log(this.matricesSatty)
        const response = await axiosInstance.post(`/audits/${this.id_audit}/evaluation`, {
          matrix: this.matricesSatty,
          processes: this.processesAudit,
        });
        this.coefficient = response.data.results.coefficient.toFixed(2);
        this.results = response.data.results.processes;
        this.finished = true;
      } catch(error){
        console.log(error)
      }
    },
    evaluate: function(row) {
      this.getAudit(row.id);
      this.isEvalModalActive = true;
    },
    handleStrategSelect: function(option){
      if (option!= '' && option != null && !this.selectedStrProc.includes(option)) {
        this.selectedStrProc.push(option);
        this.strategicProcess = '';
      }
    },
    handleKeySelect: function(option){
      if (option!= '' && option != null && !this.selectedKeyProc.includes(option)) {
        this.selectedKeyProc.push(option);
        this.keyProcess = '';
      }
    },
    handleSuppSelect: function(option){
      if (option!= '' && option != null && !this.selectedSuppProc.includes(option)) {
        this.selectedSuppProc.push(option);
        this.supportProcess = '';
      }
    },
    getProcesses: async function() {
      try {
        const response = await axiosInstance.get(`/processes`);
        this.processes = response.data;
        if (this.processes && this.processes.length > 0){
          this.strategicProcesses = this.processes.filter(p => p.type == "Strategic").map(p => p.name);
          this.keyProcesses = this.processes.filter(p => p.type == "Key").map(p => p.name);
          this.supportProcesses = this.processes.filter(p => p.type == "Support").map(p => p.name);
        }
      } catch (error) {
        console.log(error);
      }
    },
    getNameUser: function(id) {
      var user = this.allUsers.filter(user => user.id == id)
      if (user.length > 0)
        return this.allUsers.filter(user => user.id == id)[0].name
      else
        return []
    },
    clearInitDate: function() {
      this.init_date = null;
    },
    clearEndDate: function() {
      this.end_date = null;
    },
    addAudit: async function() {
      try {
          this.isLoading = true;
          var selectedProcesses = this.selectedStrProc;
          selectedProcesses = selectedProcesses.concat(this.selectedKeyProc);
          selectedProcesses = selectedProcesses.concat(this.selectedSuppProc);
          var proc = this.processes.filter(p => selectedProcesses.some(pSel => pSel == p.name));

          const response = await axiosInstance.post(`/audits`, {
            'name': this.name,
            'description': this.description,
            'auditor': this.auditor.id,
            'manager': parseInt(this.userId, 10),
            'init_date': this.init_date instanceof Date ? this.init_date.toISOString() : this.init_date,
            'end_date': this.end_date instanceof Date ? this.end_date.toISOString() : this.end_date,
            'state': 'Pending',
            'frequency': this.frequency,
            'organization': this.organization.id,
            'processes': proc, // Cambiar por los ids
          });

          this.getAudits();
          this.isLoading = false;
          this.isModalActive = false;
      } catch (error) {
        this.isLoading = false;
        console.log(error)
      }
    },
    editAudit: function() {

    },
    getAudit: async function(id) {
      try {
        this.isLoading = true;
        const response = await axiosInstance.get(`/audits/${id}`);
        this.id_audit = response.data.id;
        this.getIndicators_process(response.data.processes);
        this.name = response.data.name;
        this.description = response.data.description;
        this.auditor = response.data.auditor;
        this.manager = response.data.manager;
        this.init_date = response.data.init_date;
        this.end_date = response.data.end_date;
        this.frequency = response.data.frequency;
        this.state = response.data.state;
        var org = this.organizations.find(o => o.id == response.data.organizationId);
        this.organization = org.name;     
        this.isLoading = false; 
      }catch(error) {
        console.log(error);
        this.isLoading = false;
      }
    },
    getIndicators_process: async function(processes) {
      this.isLoading = true;
      var procWithInd = []
      for (const p of processes) {
        try {
          var proceso = this.processes.find(proc => proc.id == p);
          const response = await axiosInstance.get(`/processes/${p}/indicators`)
          var indicators = response.data;
          proceso['indicators'] = indicators;
          procWithInd.push(proceso);
        } catch(error){
          console.log(error);
        }
      };
      this.processesAudit = procWithInd;
      this.isLoading = false;
    },
    getAudits: async function() {
      try {
        const response = await axiosInstance.get(`/audits`);
        this.allAudits = response.data;
        if (this.allAudits && this.allAudits.length > 0){
          this.myAudits = this.allAudits.filter(audit => audit.manager == this.userId);
          this.pendingAudits = this.allAudits.filter(audit => audit.auditor == this.userId);
        }
      } catch (error) {
        console.log(error);
      }
    },
    getUsers: async function() {
      try {
        const response = await axiosInstance.get('/users');
        this.allUsers = response.data;
        if (this.allUsers && this.allUsers.length > 0) {
          this.users = response.data.filter(user => user.id != this.userId);
        }
      } catch (error) {
        error = true;
      }
    },
    getOrganizations: async function() {
      try {
        const response = await axiosInstance.get(`/organizations`);
        this.organizations = response.data;
      } catch (error) {
        console.log(error);
      }
    },
    showError: function(error) {
      this.$buefy.snackbar.open({
        message: error,
        type: 'is-danger',
        duration: 5000,
      });
    },
    handleErrors: function(error) {
      console.log(error.response);
      switch(error.response.status) {
        case 406:
          if (error.response.data.errors.name){
            this.messageName = error.response.data.errors.name;
          }
          if (error.response.data.errors.frequency) {
            this.messageManager = error.response.data.errors.frequency;
          }
          break;
        case 400:
          if (error.response.data.errors.name) {
            this.messageName = error.response.data.errors.name;
          }
          if (error.response.data.errors.type) {
            this.messageAuditor = error.response.data.errors.type;
          }
          if (error.response.data.errors.responsible) {
            this.messageManager = error.response.data.errors.responsible;
          }
        default:
          break;
      }
    }
  },
}

</script>

<style scoped lang="scss">

.matrix-container {
  display: flex;
  justify-content: center;
  align-items: center;
}

.input-matrix {
  width: 80px; /* Aumentamos el tamaño del input */
  height: 40px; /* Aumentamos la altura para hacerlo más grande */
  font-size: 18px; /* Tamaño de la fuente */
  text-align: center; /* Centra el texto dentro del input */
}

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

.buttons {
  display: flex;
  justify-content: flex-end;
}

.add-button{
  background-color: #98A869 !important;
  color: white !important;
  margin-bottom: 20px;
  width: 40px;
}

.evaluate-button{
  background-color: #98A869 !important;
  color: white !important;
  width: 80px;
  margin-right: 5px;
  height: 30px;
}

.selected-box {
  overflow-y: auto;
  height: 120px;
  background-color: #f0f0f0; /* Gris claro */
  padding: 5px !important;
  border-style: solid;
  border-width: thin;
  box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.1);
  border-color: #e0e0e0;
}

.custom-footer {
  display: flex;
  justify-content: flex-end;
}

.button-field {
  display: flex;
  margin-bottom: 1rem;
  justify-content: center;
}


</style>

<style lang="scss">
.row-done {
  background-color: #d0ebff !important;
}

.row-pending {
  background-color: #f8d7da !important;
}

.row-closed {
  background-color: #f1f1f1 !important;
}

</style>