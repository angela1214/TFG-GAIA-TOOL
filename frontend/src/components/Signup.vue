<template>
  <section id="signup">
    <h1 class="title">Register</h1>
    <form class="box">
      <b-field 
        label="Username" 
        for="username" 
        :type="messageUsername != '' ? 'is-danger' : ''" 
        :message=messageUsername
      >
        <b-input 
          id="username" 
          v-model="lowercaseUsername"
          placeholder="Enter your username" 
          type="username" 
          icon="account"
          icon-pack="mdi" 
          :icon-right="username != '' && username != null ? 'close-circle' : ''" 
          icon-right-clickable
          @icon-right-click="username = ''" 
          @input="clearErrorUsername"
        ></b-input>
      </b-field>

      <b-field 
        label="Password" 
        for="password" 
        :type="messagePassword != '' ? 'is-danger' : ''" 
        :message=messagePassword
      >
        <b-input 
          id="password" 
          v-model="password" 
          placeholder="Enter your password" 
          type="password" 
          password-reveal
          @input="clearErrorPassword"
        >
        </b-input>
      </b-field>
      <b-field 
        label="Name" 
        for="name" 
        :type="messageName != '' ? 'is-danger' : ''" 
        :message=messageName
      >
        <b-input 
          id="name" 
          v-model="name" 
          placeholder="Enter your name" 
          icon-pack="mdi"
          :icon-right="name != '' && name != null ? 'close-circle' : ''" 
          icon-right-clickable
          @icon-right-click="name = ''" 
          @input="clearErrorName"
        ></b-input>
      </b-field>

      <b-field 
        label="Last name" 
        for="lastname"
      >
        <b-input 
          id="lastname" 
          v-model="lastname" 
          placeholder="Enter your last name" 
          icon-pack="mdi"
          :icon-right="lastname != '' && lastname != null ? 'close-circle' : ''" 
          icon-right-clickable
          @icon-right-click="lastname = ''"
        ></b-input>
      </b-field>

      <b-field 
        label="Email" 
        for="email" 
        :type="messageEmail != '' ? 'is-danger' : ''" 
        :message=messageEmail
      >
        <b-input 
          id="email" 
          v-model="lowercaseEmail"
          placeholder="Enter your email" 
          icon-pack="mdi"
          :icon-right="email != '' && email != null ? 'close-circle' : ''" 
          icon-right-clickable
          @icon-right-click="email = ''" 
          @input="clearErrorEmail"
        ></b-input>
      </b-field>
      <b-field
      class="button-field">
        <b-button
          class="button-next"  
          icon='chevron-right'
          @click="onRegister"
          >
          Sign up
        </b-button>
      </b-field>
      <b-loading :is-full-page=false v-model="isLoading"></b-loading>
    </form>
  </section>
</template>


<script>
import axiosInstance from '@/services/axiosInstance';

export default {
  name: 'Signup',
  data() {
    return {
      username: '',
      password: '',
      name: '',
      lastname: '',
      email: '',

      messageUsername: '',
      messagePassword: '',
      messageName: '',
      messageEmail: '',

      isLoading: false,
    };
  },
  computed: {
    lowercaseUsername: {
      get(){
        return this.username;
      },
      set(value) {
        this.username = value.toLowerCase();
      }
    },
    lowercaseEmail: {
      get(){
        return this.email;
      },
      set(value) {
        this.email = value.toLowerCase();
      }
    }
  },
  methods: {
    onRegister: async function() {

      var errorUser = await this.hasErrorUsername();
      var errorPass = this.hasErrorPassword();

      var errorName = this.hasErrorName();
      var errorEmail = this.hasErrorEmail();

      if(!errorUser && !errorPass && !errorName && !errorEmail){
        this.isLoading = true;
        this.handleRegister();
      }
    },
    clearErrorUsername: function() {
      this.messageUsername = '';
    },
    clearErrorPassword: function() {
      this.messagePassword = '';
    },
    clearErrorName: function() {
      this.messageName = '';
    },
    clearErrorEmail: function() {
      this.messageEmail = '';
    },
    hasNumbers: function(str) {
      const regex = /\d/;
      return regex.test(str);
    },
    hasErrorUsername: async function() {
      var error = false;

      // Comprobar que el usuario no es vacío
      if(this.username == ''){
        this.messageUsername='Enter a username.';
        error=true;
      }

      // Comprobar si ya existe el usuario
      try {
        const response = await axiosInstance.get('http://localhost:3000/users');
        if (response.data.length>0){
          response.data.filter(user => {
            if (user.username == this.username) {
              error=true;
              this.messageUsername='A user with this username already exists.';
            }
          });
        }
      } catch (error) {
        console.log(error.message);
        error = true;
      }
      return error;
    },
    hasErrorPassword: function() {
      var error = false;
      if (this.password.length < 5){
        this.messagePassword = 'The password must be longer than 5 characters.';
        error = true;
      }
      if (!this.hasNumbers(this.password)){
        this.messagePassword.includes("password") ? 
        this.messagePassword+=' Also, it must contain at least one digit.' : 
        this.messagePassword='The password must contain at least one digit.';
        error = true;
      }
      return error;
    },
    hasErrorName: function() {
      var error = false;
      // Comprobar que el nombre no es vacío
      if(this.name == ''){
        this.messageName='Enter a name.';
        error=true;
      }
      return error;
    },
    hasErrorEmail: function() {
      var error = false;

      // Comprobar que el nombre no es vacío
      if(this.email == ''){
        this.messageEmail='Enter a email.';
        error=true;
      }
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|es|net|org|edu|gov|mil|info|co|biz|io|me|name|tv|shop|app)$/;
      if (!emailRegex.test(this.email)){
        this.messageEmail.includes("email") ? 
        this.messageEmail+=' Also, it must be in the format: user@domain.com (e.g., name@example.com, name@example.org, name@example.net).' : 
        this.messageEmail='The email must be in the format: user@domain.com (e.g., name@example.com, name@example.org, name@example.net).';
        error=true;
      }
      return error;
    },
    handleRegister: async function() {
      try {
        const user = {
          username: this.username,
          password: this.password,
          name: this.name,
          lastname: this.lastname,
          email: this.email,
        };
        const response = await axiosInstance.post('http://localhost:3000/register', {
          user: user,
        });
        this.isLoading = false;
        localStorage.setItem('id', response.data.id);
        localStorage.setItem('username', this.username);
        localStorage.setItem('name', this.name);
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('role', response.data.role);
        this.$emit('registered');
        this.$router.push('/home');
      } catch (error) {
        console.log(error.message);
        this.isLoading = false;
        /// SE HA PRODUCIDO UN ERROR, INTENTELO DE NUEVO (VER RESPUESTAS DE BACK)
      }
    },
  },
};
</script>

<style scoped>

#signup {
  margin-top: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
}

.box {
  min-width: 752px !important;
  margin-left: 20%;
  margin-right: 20%;
  background: #f5f6f0;
}

.button-field {
  display: grid;
  margin-top: 30px; 
  justify-content: center;
}

.button-next { 
  background-color: #98A869 !important;
  color: white !important;
  min-width: 100px;
  margin-right: 10px;
}


.button-custom {
  margin-top: 25px;
  min-width: 100%;
}

@media only screen and (max-width: 1070px) {

  .box {
    min-width: 600px !important;
  }

}

@media only screen and (max-width: 985px) {
  .box {
    min-width: 600px !important;
  }

}

@media only screen and (max-width: 900px) {
  .box {
    min-width: 500px !important;
  }

}

@media only screen and (max-width: 770px) {

}

@media only screen and (max-width: 670px) {
  .box {
    min-width: 400px !important;
  }
}

@media only screen and (max-width: 430px) {
  #signup {
    margin-top: 20px !important;
  }
}

</style>
  