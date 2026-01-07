<template>
  <section class="custom-section">
    <Header
      title="Statistics"
      :perPage="null"
      :showAdd="false"
      :showActions="false"
      class="custom-header"
    />
    <div class="flex-content">
      <div>
        <b-menu class="menu-audits">
          <b-menu-list label="Menu">
            <b-menu-item 
              icon="information-outline" 
              label="View audit details"
              @click="actionMenu(0)"
              >
            </b-menu-item>
            <b-menu-item 
              icon="account" 
              label="Organization evolution"
              @click="actionMenu(1)"
              >
            </b-menu-item>
            <b-menu-item 
              icon="cellphone-link" 
              label="Comparation audit"
              @click="actionMenu(2)"
              >
            </b-menu-item>
          </b-menu-list>
        </b-menu>
      </div>
      <div class="statistics">
        <AuditDetails
          v-if="showAuditDetails"
        />
        <OrganizationEvolution
          v-if="showOrganizationEvolution"
        />
        <CompareAudits
          v-if="compareAudits"
        />
      </div>
  </div>
  </section>
</template>

<script>
import AuditDetails from '../components/AuditDetails.vue';
import OrganizationEvolution from '../components/OrganizationEvolution.vue';
import CompareAudits from '../components/CompareAudits.vue';
import Header from '@/components/Header.vue';

export default {
  name: "StatisticsView",
  components: {
    Header,
    CompareAudits,
    OrganizationEvolution,
    AuditDetails,
  },
  data() {
    return {
      showAuditDetails: false,
      showOrganizationEvolution: false,
      compareAudits: false,
    }
  },
  methods: {
    actionMenu: function(action) {
      switch(action){
        case 0:
          this.showAuditDetails = true;
          this.showOrganizationEvolution = false;
          this.compareAudits = false;
          break;
        case 1:
          this.showOrganizationEvolution = true;
          this.showAuditDetails = false;
          this.compareAudits = false;
          break;
        case 2:
          this.compareAudits = true;
          this.showAuditDetails = false;
          this.showOrganizationEvolution = false;
        default:
          break;
      }
    },
  }
};
</script>

<style scoped lang="scss">
.custom-section {
  padding: 40px;
  display: flex;
  flex-direction: column;
  padding-bottom: 30px;
}

.custom-header {
  border-bottom: 1px solid rgb(156, 155, 155);
}

.flex-content{
  display: flex;
  height: 100%; 
}

.statistics {
  flex: 1;
  padding: 20px;
}

.menu-audits {
  display: grid;
  border-right: 1px solid grey;
  padding: 20px;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}

.content ul {
  margin-left: 0em;
  list-style: none;
}

</style>