<template>
  <section id="login">
    <h1 class="title">Login</h1>
    <form class="box">
      <b-field 
        label="Username" 
        for="username"
        :type="messageUsername != '' || messagePassword != '' ? 'is-danger': ''"
        :message=messageUsername>
        <b-input
          id="username"
          v-model="username"
          placeholder="Enter your username"
          type="username"
          icon="account"
          icon-pack="mdi"
          :icon-right="username != '' && username != null ? 'close-circle' : ''"
          icon-right-clickable
          @icon-right-click="username=''"
          @input="clearErrorUsername"
        ></b-input>
      </b-field>

      <b-field 
        label="Password" 
        for="password"
        :type="messagePassword != '' ? 'is-danger': ''"
        :message=messagePassword>
        <b-input 
          id="password"
          v-model="password"
          placeholder="Enter your password" 
          type="password"
          password-reveal
          @input="clearErrorPassword">
        </b-input>
      </b-field>
      <b-field
      class="button-field">
        <b-button :inverted=true class="button-success" type="is-primary" @click="handleLogin">Continue</b-button>
      </b-field>
      <b-loading :is-full-page=false v-model="isLoading"></b-loading>
      <hr class="rounded">
      <b-field
      class="field-register">
        <div class="text">If you haven't registered yet, you can do here</div>
        <b-button :inverted=true class="button-register" type="is-primary" @click="onRegister">Register</b-button>
      </b-field>
    </form>
  </section>
</template>

<script>
import axiosInstance from '@/services/axiosInstance';

export default {
  name: 'Login',
  data() {
    return {
      username: '',
      password: '',
      messageUsername: '',
      messagePassword: '',
      name: '',

      isLoading: false,
    };
  },
  watch: {

  },
  components: {

  },
  methods: {
    clearErrorUsername: function() {
      this.messageUsername = '';
      this.messagePassword = '';
    },
    clearErrorPassword: function() {
      this.messagePassword = '';
    },
    onRegister: function() {
      this.$router.push('/signup')
    },
    hasErrorUsername: function() {
      if(this.username == ''){
        this.messageUsername='Enter your username.';
        return true;
      }
      return false;
    },
    hasErrorPassword: function() {
      if(this.password == ''){
        this.messagePassword='Enter your password.';
        return true;
      }
      return false;
    },
    handleLogin: async function() {
      var errorUser = this.hasErrorUsername();
      var errorPass = this.hasErrorPassword();
      if(!errorUser && !errorPass){
        try {
          this.isLoading = true;
          this.username = this.username.trim();
          const response = await axiosInstance.post('/login', {
            username: this.username,
            password: this.password,
          });
          this.isLoading = false;
          localStorage.setItem('id', response.data.id);
          localStorage.setItem('username', this.username);
          localStorage.setItem('name', response.data.name);
          localStorage.setItem('token', response.data.token);
          localStorage.setItem('role', response.data.role);
          this.$emit('logged');
          this.$router.push('/home');
        } catch (error) {
          this.isLoading = false;
          switch (error.response.status) {
            case 401:
              this.messagePassword = error.response.data.error;
              break;
            default:
              console.log(error.response);
              break;
          }
        }
      }
    },
  },
};
</script>

<style scoped>

#login {
  margin-top: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
}

.box {
  min-width: 600px !important;
  margin-left: 20%;
  margin-right: 20%;
  background: #f5f6f0;
}

.button-field {
  display: grid;
  margin-top: 30px; 
  justify-content: center;
}

.field-register {
  display: grid;
  grid-template-columns: auto auto;
  grid-template-rows: auto;
  justify-content: center;
}

.button-register {
  align-self: center;
  background-color: #98A869 !important;
  color: white !important;
  width: fit-content;
  margin-left: 20px;
}

.text {
  align-self: center;
}

.rounded {
  border-top: 3px solid white;
  border-radius: 5px;
}

.button-success { 
  background-color: #98A869 !important;
  color: white !important;
  min-width: 100px;
}

@media only screen and (max-width: 900px) {
  .box {
    min-width: 500px !important;
  }
}

@media only screen and (max-width: 670px) {
  .box {
    min-width: 400px !important;
  }
}

@media only screen and (max-width: 430px) {
  #login {
    margin-top: 20px !important;
  }
}

</style>
  