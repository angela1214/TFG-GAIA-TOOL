<template>
  <section class="custom-section">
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
        <b-table-column field="type" label="Internal auditor" sortable v-slot="props">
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
                placeholder="Select a internal auditor"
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
                  show-week-number="false"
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
                  show-week-number="false"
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

            <!-- <b-field 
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
                @icon-right-click="level_of_reference=''"
              >
              </b-input>
            </b-field>          -->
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
            @click="editAudit" />
          <b-button
            v-else
            label="Add"
            type="is-primary"
            @click="addAudit" />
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
          <b-table-column field="type" label="Internal auditor" sortable v-slot="props">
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
        >
          <b-table-column field="id" label="ID" numeric sortable v-slot="props">
            {{ props.row.id }}
          </b-table-column>
          <b-table-column field="name" label="Name" sortable v-slot="props">
            {{ props.row.name }}
          </b-table-column>
          <b-table-column field="type" label="Internal auditor" sortable v-slot="props">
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
            <b-button class="evaluate-button">Evaluate</b-button>
            <b-button class="mdi mdi-eye" type="is-dark" inverted @click="getProcessForEdit(props.row)" style="margin-right: 5px; height: 30px; width: 30px;"/>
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

  },
  mounted()  {
    this.userId = localStorage.getItem('id');
    this.userRole = localStorage.getItem('role');
    this.getAudits();
    this.getUsers();
  },
  methods: {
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
        console.log(this.users)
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
  margin-bottom: 10px !important;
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

</style>