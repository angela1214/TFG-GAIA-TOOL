<template>
  <section class="custom-section">
    <div>
      <Header
        title="Reports audits"
        :perPage="perPage"
        :showAdd="false"
        :showActions="false"
        @update:perPage="perPage = $event"
      />
      <Table
        :data="allAudits"
        :columns="columns"
        :actions="rowActions"
        :checkable="false"
        @report="exportPDF"
      />
      <Pagination
        class="custom-pagination"
        :total="total"
        :perPage="perPage"
        :currentPage="currentPage"
        @change="onPageChange"
      />
    </div>
  </section>
</template>

<script>
import Header from '@/components/Header.vue';
import Table from '@/components/Table.vue';
import Pagination from '@/components/Pagination.vue';
import axiosInstance from '@/services/axiosInstance';
import jsPDF from 'jspdf';
import logo from '@/assets/images/logo.png';

export default {
  name: 'ReportsView',
  components: {
    Header,
    Table,
    Pagination,
  },
  data() {
    return {
      userRole: localStorage.getItem('role'),
      userId: null,

      allAudits: [],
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

      allUsers: [],
      organizations: [],
      processesAudit: [],

      total: 1,
      page: 1,
      perPage: 5,
      currentPage: 1,
      sortField: "id",
      sortOrder: "asc",

      columns: [
        { field: 'id', label: 'ID', sortable: true, render: row => `A${row.id}` },
        { field: 'name', label: 'Name', sortable: true },
        { field: 'organization', label: 'Organization' },
        { field: 'auditor', label: 'Evaluator auditor'},
        { field: 'manager', label: 'Manager' },
        { field: 'init_date', label: 'Init date', sortable: true },
        { field: 'end_date', label: 'End date', sortable: true },
        { field: 'state', label: 'State', sortable: true  },
      ],
    }
  },
  watch: {
    perPage: async function() {
      await this.getAudits();
    },
  },
  computed: {
    rowActions() {
      return [
        { 
          icon: 'mdi mdi-file-check', 
          event: 'report',
          disabledCondition: (row) => row.state === 'Not evaluated'},
      ]
    },
  },
  mounted: async function() {
    this.userId = localStorage.getItem('id');
    await this.getAudits();
    await this.getOrganizations();
    await this.getUsers();
  },
  methods: {
    onPageChange: async function(page) {
      this.page = page;
      await this.getAudits();
    },
    getAudit: async function (id) {
      try {
          this.isLoading = true;
          const response = await axiosInstance.get(`/audits/${id}`);
          this.id_audit = response.data.id;
          await this.getIndicators_process(response.data.processes);
          await this.getProcesesProperties(response.data.processes);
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
      } catch (error) {
          console.log(error);
          this.isLoading = false;
      }
    },
    getAudits: async function () {
      try {
          const response = await axiosInstance.get(`/audits?states=Closed,Not evaluated`, {
            params: {
              page: this.page,
              perPage: this.perPage,
              sortBy: this.sortField,
              sortOrder: this.sortOrder,
            }
          });
          this.allAudits = response.data?.data;
      } catch (error) {
          console.log(error);
          this.handleErrors(error);
      }
    },
    getProcesesProperties: async function (processes) {
        this.isLoading = true;
        const procWithProps = [];
        for (const p of processes) {
            try {
                const response = await axiosInstance.get(`/processes/${p}`)
                var processData = response.data;
                console.log(processData);

                // Find existing entry from indicators step (if any)
                const existing = this.processesAudit.find(pr => Number(pr.id) === Number(p));
                const procObj = existing ? { ...existing, name: processData.name } : { id: p, name: processData.name, indicators: [] };

                procWithProps.push(procObj);
                console.log(procWithProps);
            } catch (error) {
                console.log(error);
            }
        }
        this.processesAudit = procWithProps;
        this.isLoading = false;
        console.log("Processes audit: ", this.processesAudit);
    },
    getIndicators_process: async function (processes) {
        this.isLoading = true;
        var procWithInd = []
        for (const p of processes) {
            try {
                var proceso = {
                    id: p,
                    indicators: []
                }
                const response = await axiosInstance.get(`/processes/${p}/indicators`)
                var indicators = response.data;
                console.log(indicators);
                proceso['indicators'] = indicators;
                procWithInd.push(proceso);
                console.log(procWithInd)
            } catch (error) {
                console.log(error);
            }
        };
        this.processesAudit = procWithInd;
        console.log("Porcesses audit: ",this.processesAudit);
    },
    getOrganizations: async function () {
        try {
            const response = await axiosInstance.get(`/organizations`);
            this.organizations = response.data;
        } catch (error) {
            console.log(error);
        }
    },
    showError: function (error) {
        this.$buefy.snackbar.open({
            message: error,
            type: 'is-danger',
            duration: 5000,
        });
    },
    handleErrors: function (error) {
        console.log(error.response);
        switch (error.response.status) {
            case 406:
                if (error.response.data.errors.name) {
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
    },
    getNameUser(userId) {
        const user = this.allUsers.find(u => u.id === parseInt(userId));
        return user ? user.name : userId;
    },
    cargarLogo: async function () {
        return new Promise((resolve) => {
            const img = new Image();
            img.src = logo;

            img.onload = () => resolve(img);
            img.onerror = (err) => {
            console.error("Error cargando logo:", err);
            resolve(null);
            };
        });
    },
    async exportPDF(row) {
        await this.getAudit(row.id);
        const doc = new jsPDF('p', 'pt');

        const logo = await this.cargarLogo();


        // --- LOGO ---
        doc.addImage(logo, "PNG", 30, 15, 110, 70); // x, y, width, height

        // --- HEADER ---
        doc.setFontSize(18);
        doc.setFont(undefined, "bold");
        doc.setTextColor("#98A869");
        const text = "INFORME DE AUDITORÍA";
        doc.text(text, 150, 70);
        doc.setTextColor("#000000");

        // Línea separadora
        doc.line(40, 100, 555, 100);

        // Contenido
        let y = 125;
        doc.setFontSize(12);
        doc.setFont(undefined, "normal");

        doc.text(`Nombre: ${row.name}`, 40, y);
        y += 20;
        doc.text(`Auditor: ${this.getNameUser(row.auditor)}`, 40, y);
        y += 20;
        doc.text(`Manager: ${this.getNameUser(row.manager)}`, 40, y);
        y += 20;
        doc.text(`Fecha inicio: ${row.init_date ? row.init_date.split('T')[0].split('-').reverse().join('-') : ''}`, 40, y);
        y += 20;
        doc.text(`Fecha fin: ${row.end_date ? row.end_date.split('T')[0].split('-').reverse().join('-') : ''}`, 40, y);
        y += 20;
        doc.text(`Estado: ${row.state}`, 40, y);
        y += 35;




        // Listado de procesos de negocio y sus indicadores
        console.log("Procesos para incluir", this.processesAudit);
        console.log("Longitud:", this.processesAudit.length);
        if (this.processesAudit && this.processesAudit.length > 0) {
            doc.setFontSize(14);
            doc.text('Procesos de negocio', 40, y);
            y += 10;
            doc.line(40, y, 555, y); // otro separador
            doc.setFontSize(12);

            this.processesAudit.forEach((proc, idx) => {
                console.log("Añadiendo proceso:", proc);
                y+=20;
                doc.setFont("helvetica", "bold");
                doc.text(`${proc.name} (P${proc.id})`, 40, y);
                  doc.setFont("helvetica", "normal");
                y += 20;
                if (proc.indicators && proc.indicators.length > 0) {
                    proc.indicators.forEach(ind => {
                        doc.text(`•  Indicador (I${ind.id}): ${ind.name}`, 60, y);
                        y += 18;
                    });
                }
                y += 2;
            });
        }

        doc.save(`informe_auditoria_${row.name}.pdf`);
    },
    getUsers: async function () {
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
  },
}
</script>

<style scoped lang="scss">
.custom-section {
  padding: 40px;
  display: flex;
  flex-direction: column;
}

.custom-pagination {
  display:flex; 
  justify-content: flex-end; 
  align-items: end; 
  margin-bottom: 30px;
}


.buttons {
    display: flex;
    justify-content: flex-end;
}
</style>