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
              label="Update roles"
              type="is-primary" 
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
      options: ['admin', 'internal auditor', 'chief auditor']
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

.mobile-card {
  height: 80px;
  min-width: 300px;
  border-radius: 30px;
  border-width: 1px;
  border-style: solid;
  border-color: #d6dcc3;
  box-shadow: 14px 14px 20px 0 rgba(20, 20, 20, 0.3);

  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: row;
  text-align: center;

  .img-card {
    padding-right: 15px;
  }

  .title-card {
    padding-top: 5px;
    font-size: 1rem;
  }
}

.custom-section {
  display: flex; 
  flex: 1;
}

.grid-container {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: auto auto;
  gap: 20px;
  padding: 20px;
}

.grid-item {
  display: flex;
  justify-content: center;
}

.custome-card {
  flex: 1;
  align-self: center;
  border-radius: 30px;
  border-width: 1px;
  border-style: solid;
  border-color: #d6dcc3;
  padding: 20px;
  box-shadow: 14px 14px 20px 0 rgba(20, 20, 20, 0.3);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: column;
  text-align: center;
  min-height: 235px !important;

  .img-card {
    padding-top:5px;
  }

  .title-card {
    padding-top: 5px;
    font-size: 1.3rem;
  }

  .description-card {
    padding-bottom: 10px;
  }
}

.custome-card:hover {
  background-color: #f5f5f5;
  border-color: #98A869;
  transform: translateY(-.5em); 
}

.mobile-card:hover {
  background-color: #f5f5f5;
  border-color: #98A869;
  transform: translateY(-.5em); 
}

@media only screen and (max-width: 1565px) {
  .grid-container {
    grid-template-columns: repeat(2, 1fr);
    grid-template-rows: auto auto auto;
  }
}

@media only screen and (max-width: 900px) {
  .grid-container {
    grid-template-columns: repeat(1, 1fr);
    grid-template-rows: auto auto auto auto;
  }
}

</style>
