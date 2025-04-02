<template>
  <section class="custom-section">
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
                  label="Strategics business procesess"
                  for="strategic-process"
                >
                  <b-autocomplete
                    id="strategic-process"
                    v-model="strategicProcess"
                    :data="filteredStrategicProcesess"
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
                  label="Key business procesess"
                  for="key-process"
                >
                  <b-autocomplete
                    id="key-process"
                    v-model="keyProcess"
                    :data="filteredKeyProcesess"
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
                  label="Support business procesess"
                  for="support-process"
                >
                  <b-autocomplete
                    id="support-process"
                    v-model="supportProcess"
                    :data="filteredSupportProcesess"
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
        <b-modal
          v-model="isEvalModalActive"
          close-button-aria-label="Close"
          :can-cancel="['escape','x']"
        >
        <header class="modal-card-head">
          <p class="modal-card-title">Evaluation audit</p>
        </header>
        <section class="modal-card-body" >  
          <b-steps
            v-if="activeStep != -1"
            v-model="activeStep"
            :animated=true
            :rounded=true
            :has-navigation=true
          >
            <b-step-item step="1" label="Value indicators" :clickable="false">
              <div style="display: grid; grid-template-columns: auto auto; justify-items: center;">
                <b-field label="Name's audit">
                  {{ this.name }}
                </b-field>

                <b-field label="Organization">
                  {{ this.organization}}
                </b-field>
              </div>
              <h1 class="title has-text-cetered">Value indicators</h1>
              <form>
                <div v-for="(item, index) in procesessAudit" class="box">
                  <h4>{{ index+1 }}. {{ item.name }}</h4>
                  <ul>
                    <li v-for="(subitem, index) in item.indicators" :key="index">
                      <div style="display: grid; grid-template-columns: auto fit-content(190px); align-items: center;">
                        {{ subitem.name }}
                        <div style="display: flex;">
                          <b-field label="Real value" label-position="on-border" style="margin-right: 10px;">
                            <b-input
                              pattern="^[0-9]+([,\.][0-9]{1,2})?$" 
                              v-model="subitem.real_value"
                            />
                          </b-field>
                          <b-field label="Ideal value" label-position="on-border">
                            <b-input
                              pattern="^[0-9]+([,\.][0-9]{1,2})?$" 
                              v-model="subitem.ideal_value"
                            />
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
                <div v-for="(item, index) in procesessAudit" class="box" :key="index">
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
                            <b-input
                              v-model="matricesSatty[item.name][index_f][index_c]"
                              :disabled="isDiagonal(index_f, index_c) || isBelowDiagonal(index_f, index_c)"
                              style="width: 80px; height: 40px; text-align: center; font-size: 18px;"
                              @input="onInput(item.name, index_f, index_c)"
                            />
                          </div>
                        </div>

                      </li>
                    </ul>
                  </div>
                </div>
              </form>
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
                      :disabled="activeStep == 1"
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
          <div v-else>
            <h1 class="title has-text-cetered">Results audit</h1>
            <b-table
              :data="results"
              hover
              striped
            >
            <b-table-column field="Business process" label="Process" sortable v-slot="props">
              {{ props.row.process }}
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
            <b-table-column field="Normalize value" label="Normalize value" sortable v-slot="props">
              <ul style="list-style-type: none; padding: 0; margin: 0px !important;">
                <li v-for="(res, index) in props.row.results.Ni" :key="index">
                  {{ res.toFixed(2) }}
                </li>
              </ul>
            </b-table-column>
            <b-table-column field="Weight" label="Weight" sortable v-slot="props">
              <ul style="list-style-type: none; padding: 0; margin: 0px !important;">
                <li v-for="(res, index) in props.row.results.P" :key="index">
                  {{ res.toFixed(2) }}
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
              {{ props.row.process }}
            </b-table-column>
            <b-table-column field="Process sustainability index" label="Process ustainability index" sortable v-slot="props">
              {{ props.row.results.I[0].toFixed(2) }}
            </b-table-column>
          </b-table>
          </div>
        </section>
        <footer class="modal-card-foot custom-footer">
          <div class="footer-right">
            <b-button
              label="Close"
              @click="isEvalModalActive = false" />
            <b-button
              v-if="activeStep != -1"
              label="Evaluate"
              type="is-primary"
              @click="evaluateAudit" />
          </div>
        </footer>
        </b-modal>
        <b-table
        :data="pendingAudits"
        hover
        striped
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
            <b-button class="evaluate-button" @click="evaluate(props.row)">Evaluate</b-button>
            <!-- <b-button class="mdi mdi-eye" type="is-dark" inverted @click="getAuditForEdit(props.row)" style="margin-right: 5px; height: 30px; width: 30px;"/> -->
          </b-table-column>
        </b-table>
      </b-tab-item>
    </b-tabs>
    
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
      procesess: [], // Procesos de negocio
      
      strategicProcesess: [], // Todos los procesos de negocio estrategicos
      strategicProcess: '', // El seleccionado para incluirlo en la lista
      selectedStrProc: [], // Todos los procesos de este tipo seleccionados

      keyProcesess: [],
      keyProcess: '',
      selectedKeyProc: [],

      supportProcesess: [],
      supportProcess: '',
      selectedSuppProc: [],


      // EVALUACION
      isEvalModalActive: false,
      activeStep: 0,
      // Step 1
      procesessAudit: [],
      // Step 2
      matricesSatty: {},

      results: [],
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
    }
  },
  computed: {
    filteredStrategicProcesess() {
      return this.strategicProcesess.filter(p => {
        return p.toString().toLowerCase().indexOf(this.strategicProcess.toLowerCase()) >= 0
      })
    },
    filteredKeyProcesess() {
      return this.keyProcesess.filter(p => {
        return p.toString().toLowerCase().indexOf(this.keyProcess.toLowerCase()) >= 0
      })
    },
    filteredSupportProcesess() {
      return this.supportProcesess.filter(p => {
        return p.toString().toLowerCase().indexOf(this.supportProcess.toLowerCase()) >= 0
      })
    },
  },
  mounted()  {
    this.userId = localStorage.getItem('id');
    this.userRole = localStorage.getItem('role');
    this.getAudits();
    this.getUsers();
    this.getProcesess();
    this.getOrganizations();
  },
  methods: {
    getIndicatorName(processName, index) {
      const process = this.procesessAudit.find(proc => proc.name === processName);

      if (process && process.indicators && process.indicators[index]) {
        return 'I'+ process.indicators[index].id;
      }

      return '';
    },
    convertToFloat: function(value) {
      if (typeof valor == 'string'){
        const valueWithPoint = value.replace(",", ".");
        return parseFloat(valueWithPoint);
      } else {
        return value;
      }
    },
    convertToFloat(value) {
      return parseFloat(value) || 0;
    },
    isDiagonal(row, col) {
      return row === col;
    },
    isBelowDiagonal(row, col) {
      return row > col;
    },
    onInput(name, row, col) {
      this.updateLowerMatrixValues(name, row, col);

      // Fuerza la reactividad de la fila al cambiar un valor en la matriz
      let value = this.matricesSatty[name][row][col];
      if (isNaN(value) || value === '') {
        // Limpiar el valor si no es un número válido
        this.$set(this.matricesSatty[name], row, [...this.matricesSatty[name][row]]);
        this.matricesSatty[name][row][col] = '';
      } else {
        // Convertir a número flotante
        this.$set(this.matricesSatty[name], row, [...this.matricesSatty[name][row]]);
        this.matricesSatty[name][row][col] = this.convertToFloat(value);
      }
    },

    // Función que actualiza las celdas debajo de la diagonal
    updateLowerMatrixValues(name, row, col) {
      if (row < col) {
        // Si la fila es menor que la columna, está en la parte superior de la matriz, se debe recalcular el valor en la parte inferior.
        const lowerRow = col;  // Cambiar las filas y columnas para la celda inferior

        // Forzar la reactividad usando $set
        this.$set(this.matricesSatty[name], lowerRow, [...this.matricesSatty[name][lowerRow]]);
        this.matricesSatty[name][lowerRow][row] = this.convertToFloat((1 / this.matricesSatty[name][row][col]).toFixed(2));
      }
    },
    onNext: function() {
      var errors = false;
      switch(this.activeStep) {
          case 0:
            errors = !this.procesessAudit.every(process => 
              process.indicators.every(ind => 
                ind.hasOwnProperty('real_value') && ind.hasOwnProperty('ideal_value') && 
                ind.real_value != undefined && ind.ideal_value != undefined && 
                ind.real_value != '' && ind.ideal_value != '' 
              )
            );
            console.log(errors)
            if (!errors) {
              this.procesessAudit.forEach(proc => {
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
            }
            console.log(this.matricesSatty);
            break;
          case 1:

            break;
      }
      if (!errors){
        this.activeStep += 1;
      }
    },
    evaluateAudit: async function() {
      try {
        console.log("Procesos: ", this.procesessAudit)
        console.log("Matrices: ", this.matricesSatty)
        const response = await axiosInstance.post(`http://localhost:3000/audits/${this.id}/evaluation`, {
          matrix: this.matricesSatty,
          procesess: this.procesessAudit,
        });
        this.activeStep = -1;
        Object.keys(response.data.results).forEach(process => {
          var indicators = this.procesessAudit.find(proc => proc.name == process).indicators;
          this.results.push({process: process, indicators: indicators, results: response.data.results[process]});
        });
        console.log(this.results);
       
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
    getProcesess: async function() {
      try {
        const response = await axiosInstance.get(`http://localhost:3000/procesess`);
        this.procesess = response.data.procesess;
        this.strategicProcesess = this.procesess.filter(p => p.type == "Strategic").map(p => p.name);
        this.keyProcesess = this.procesess.filter(p => p.type == "Key").map(p => p.name);
        this.supportProcesess = this.procesess.filter(p => p.type == "Support").map(p => p.name);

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
          var selectedProcesess = this.selectedStrProc;
          selectedProcesess = selectedProcesess.concat(this.selectedKeyProc);
          selectedProcesess = selectedProcesess.concat(this.selectedSuppProc);
          var proc = this.procesess.filter(p => selectedProcesess.some(pSel => pSel == p.name));
          var audit = {
            'name': this.name,
            'description': this.description,
            'auditor': this.auditor.id,
            'manager': parseInt(this.userId, 10),
            'init_date': this.init_date.toString(),
            'end_date': this.end_date.toString(),
            'frequency': this.frequency,
            'state': 'Pending',
            'organization': this.organization.id,
            'procesess': proc,
          };
          const response = await axiosInstance.post(`http://localhost:3000/audits`, {
            audit: audit,
          });
          this.getAudits();
          this.isLoading = false;
          this.isModalActive = false;
      } catch (error) {
        this.isLoading = false;
        console.log(error)
        // switch(error.response.status) {
          // case 406:
          //   if (error.response.data.fields[0] == 'name'){
          //     // this.messageName='A business process with this name already exists.';
          //   }
          //   break;
          // case 400:
          //   error.response.data.fields.forEach(field => {
          //   switch(field) {
          //     case 'name': 
          //       this.messageName='The name cannot be empty.';
          //       break;
          //     case 'type':
          //       this.messageType= 'Select a type.';
          //       break;
          //     case 'responsible':
          //       this.messageResponsible = 'Introduce a responsible of business process.';
          //       break;
          //     default:
          //       break;
          //     }
          //   })
          //   break;
        // }
      }
    },
    editAudit: function() {

    },
    getAudit: async function(id) {
      try {
        const response = await axiosInstance.get(`http://localhost:3000/audits/${id}`);
        this.getIndicators_process(response.data.audit.procesess);
        this.name = response.data.audit.name;
        this.description = response.data.audit.description;
        this.auditor = response.data.audit.auditor;
        this.manager = response.data.audit.manager;
        this.init_date = response.data.audit.init_date;
        this.end_date = response.data.audit.end_date;
        this.frequency = response.data.audit.frequency;
        this.state = response.data.audit.state;
        var org = this.organizations.find(o => o.id == response.data.audit.organization);
        this.organization = org.name;
      }catch(error) {
        console.log(error)
      }
    },
    getIndicators_process: async function(procesess) {
      var procWithInd = []
      for (const p of procesess) {
        try {
          var proceso = this.procesess.find(proc => proc.name == p);
          const response = await axiosInstance.get(`http://localhost:3000/procesess/${proceso.id}/indicators`)
          var indicators = [];
          for (const ind of response.data.indicators){
            try {
              const response = await axiosInstance.get(`http://localhost:3000/indicators/${ind.indicator}`);
              indicators.push(response.data.indicator);
            } catch (error) {
              console.log(error)
            }
          }
          proceso['indicators'] = indicators;
          procWithInd.push(proceso);
        } catch(error){
          console.log(error);
        }
      };
      this.procesessAudit = procWithInd;
      console.log(this.procesessAudit)
    },
    getAudits: async function() {
      try {
        const response = await axiosInstance.get(`http://localhost:3000/audits`);
        this.allAudits = response.data.audits;
        this.myAudits = this.allAudits.filter(audit => audit.manager == this.userId);
        this.pendingAudits = this.allAudits.filter(audit => audit.auditor == this.userId);
      } catch (error) {
        console.log(error);
      }
    },
    getUsers: async function() {
      try {
        const response = await axiosInstance.get('http://localhost:3000/users');
        this.allUsers = response.data.users;
        this.users = response.data.users.filter(user => user.id != this.userId);
      } catch (error) {
        error = true;
      }
    },
    getOrganizations: async function() {
      try {
        const response = await axiosInstance.get(`http://localhost:3000/organizations`);
        this.organizations = response.data.organizations;
      } catch (error) {
        console.log(error);
      }
    },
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

</style>

<style lang="scss">

</style>