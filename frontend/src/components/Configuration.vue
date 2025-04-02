<template>
<section class="custom-section" v-if="!isMobile">
  <b-modal
  v-model="isModalActive"
  full-screen
  >
    <div class="modal-card" style="width: auto">
      <header class="modal-card-head">
          <p class="modal-card-title">Role's assignment</p>
      </header>
      <section class="modal-card-body">
        <b-table
          :data="users_modified"
          hover
          striped
          :sticky-header="true"
          >
          <b-table-column field="id" label="ID" numeric sortable sticky headerClass='is-sticky-header' v-slot="props">
            {{ props.row.id }}
          </b-table-column>
          <b-table-column field="username" label="Username" sortable sticky headerClass='is-sticky-header' v-slot="props">
            {{ props.row.username }}
          </b-table-column>
          <b-table-column field="name" label="Name" sortable sticky headerClass='is-sticky-header' v-slot="props">
            {{ props.row.name }}
          </b-table-column>
          <b-table-column field="role" label="Role" sortable sticky headerClass='is-sticky-header' v-slot="props">
            <b-select placeholder="Select a role" v-model="props.row.role" @input="markUser(props.row)">
              <option
              v-for="option in options"
              :value="option">
              {{ option }}
              </option>
            </b-select>
          </b-table-column>
      </b-table>
      </section>
      <footer class="modal-card-foot">
          <b-button
              label="Close"
              @click="onHome" />
          <b-button
              class="button-green"
              label="Update roles" 
              @click="updateUsers()"/>
      </footer>
    </div>
  </b-modal>
</section>
<section class="section" v-else>
 
</section>
</template>

<script>
import axiosInstance from '@/services/axiosInstance';

export default {
  name: 'Home',
  data() {
    return {
      isMobile: null,
      isModalActive: true,
      users: [],
      options: ['admin', 'evaluator auditor', 'chief auditor']
    };
  },
  watch: {

  },
  computed: {
    users_modified() {
      return this.users.map(user => ({...user}));
    },
  },
  methods: {
    onHome: function() {
      this.isModalActive=false;
      this.$router.push("/home").catch((error)=>{this.manageError(error)});
    },
    markUser: function(user) {
      console.log(user)
      const original = this.users.find(u => u.id === user.id);
      if (original && original.role !== user.role) {
        user.modificado = true;
      } else {
        user.modificado = false;
      }
    },
    obtainUserModified() {
      return this.users_modified.filter(user => user.modificado);
    },
    getUsers: async function() {
      try {
        const response = await axiosInstance.get('http://localhost:3000/users');
        this.users = response.data.users;
      } catch (error) {
        console.log(error.message);
      }
    },
    updateUsers: async function () {
      const users = this.obtainUserModified();
      for (let i=0; i< users.length; i++) {
        try {
          console.log(users[i])
          const response = await axiosInstance.put(`http://localhost:3000/users/${users[i].id}`,{
            user: users[i],
          });
          this.$buefy.snackbar.open({
            message: `User with id ${users[i].id} updated successfully.`,
            actionText: 'OK',
            duration: 5000,
            queue: false,
        })
        } catch (error) {
          console.log(error.message);
        }
      }
    }
  },
  mounted() {
    (window.innerWidth <=420) ? this.isMobile = true : this.isMobile = false;
    window.addEventListener('resize', this.smallScreen);
    this.getUsers();
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.smallScreen);
  },
};

</script>

<style scoped>

.section {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  padding: 1.5rem 1.5rem;
}
.custom-section {
  display: flex; 
  flex: 1;
}

.button-green{
  background-color: #98A869 !important;
  color: white !important;
}

</style>
