<template>
  <section id="signup">
      <b-steps
          v-if="!isLogged"
          class="steps"
          v-model="activeStep"
          :animated=true
          :rounded=true
          :has-navigation=true
          :icon-prev="prevIcon"
          :icon-next="nextIcon"
          :label-position="labelPosition"
          :mobile-mode="mobileMode">
          <b-step-item step="1" label="Account" :clickable="isStepsClickable">
              <h1 class="title has-text-centered">Account</h1>
              <form class="box">
                <b-field 
                  label="Username" 
                  for="username"
                  :type="messageUsername != '' ? 'is-danger': ''"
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
              </form>
          </b-step-item>

          <b-step-item step="2" label="Profile" :clickable="isStepsClickable">
              <h1 class="title has-text-centered">Profile</h1>
              <form class="box">
                <b-field 
                  label="Name" 
                  for="name"
                  :type="messageName != '' ? 'is-danger': ''"
                  :message=messageName
                >
                  <b-input
                    id="name"
                    v-model="name"
                    placeholder="Enter your name"
                    icon-pack="mdi"
                    :icon-right="name != '' && name != null ? 'close-circle' : ''"
                    icon-right-clickable
                    @icon-right-click="name=''"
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
                    @icon-right-click="lastname=''"
                  ></b-input>
                </b-field>

                <b-field 
                  label="Email" 
                  for="email"
                  :type="messageEmail != '' ? 'is-danger': ''"
                  :message=messageEmail>
                  <b-input
                    id="email"
                    v-model="email"
                    placeholder="Enter your email"
                    icon-pack="mdi"
                    :icon-right="email != '' && email != null ? 'close-circle' : ''"
                    icon-right-clickable
                    @icon-right-click="email=''"
                    @input="clearErrorEmail"
                  ></b-input>
                </b-field>

              </form>
          </b-step-item>

          <b-step-item step="3" label="Summary" :clickable="isStepsClickable">
              <h1 class="title has-text-centered">Summary</h1>
              <form class="box">
                <b-field 
                  label="Username" 
                  for="username"
                  >
                  <b-input
                    id="username"
                    v-model="username"
                    icon="account"
                    icon-pack="mdi"
                    disabled
                  ></b-input>
                </b-field>

                <b-field 
                  label="Password" 
                  for="password"
                  >
                  <b-input 
                    id="password"
                    v-model="password"
                    type="password"
                    password-reveal
                    disabled>
                  </b-input>
                </b-field>

                <b-field 
                  label="Name" 
                  for="name"
                >
                  <b-input
                    id="name"
                    v-model="name"
                    disabled
                  ></b-input>
                </b-field>

                <b-field 
                  label="Last name" 
                  for="lastname"
                  >
                  <b-input
                    id="lastname"
                    v-model="lastname"
                    disabled
                  ></b-input>
                </b-field>

                <b-field 
                  label="Email" 
                  for="email"
                  >
                  <b-input
                    id="email"
                    v-model="email"
                    disabled
                  ></b-input>
                </b-field>

              </form>
          </b-step-item>

          <template
                #navigation="{previous}">
                <b-field class="button-field">  
                  <b-button
                      class="button-next"
                      type="is-sucess"
                      icon=chevron-left
                      :disabled="previous.disabled"
                      @click.prevent="previous.action">
                      Previous
                  </b-button>
                  <b-button
                      class="button-next"  
                      type="is-success"
                      icon='chevron-right'
                      @click="onNext"
                      >
                      {{ activeStep == 0 || activeStep == 1 ? 'Next' : 'Register' }}
                  </b-button>
                </b-field>
            </template>
            <b-loading :is-full-page=false v-model="isLoading"></b-loading>
      </b-steps>
      <div
        v-else
        class="successfully-register"
      >
        <span><strong>{{ name }}</strong>, you have signed up successfully.</span>
        <b-button class="button-next button-custom" @click="$router.replace('/home')">
          <span>Go home page</span>
        </b-button>
      </div>
  </section>
</template>


<script>
import axios from 'axios';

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

      activeStep: 0,

      isStepsClickable: false,

      prevIcon: 'chevron-left',
      nextIcon: 'chevron-right',
      labelPosition: 'bottom',
      mobileMode: 'minimalist',

      isLoading: false,
      isLogged: false,
    };
  },
  watch: {

  },
  components: {

  },
  methods: {
    onNext: async function() {
      if(this.activeStep == 0){
        this.username = this.username.toLowerCase();
        var errorUser = await this.hasErrorUsername();
        var errorPass = this.hasErrorPassword();
        if(!errorUser && !errorPass){
          this.activeStep = this.activeStep+1;
        }
      } else if (this.activeStep == 1) {
        var errorName = this.hasErrorName();
        this.email = this.email.toLowerCase();
        var errorEmail = this.hasErrorEmail();
        if(!errorName && !errorEmail){
          this.activeStep = this.activeStep+1;
        }
      } else if (this.activeStep == 2){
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
        const response = await axios.get('http://localhost:3000/allUsers');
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
        await axios.post('http://localhost:3000/signup', {
          name: this.name,
          lastname: this.lastname,
          username: this.username,
          password: this.password,
          email: this.email,
        });
        this.isLoading = false;
        this.$emit('register', this.username, this.name)
        this.isLogged = true;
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
  margin-top: 80px;
  display: flex !important;
  justify-content: center;
  align-items: center;
}

.steps {
  flex: 1;
}

.box {
  margin-left: 20%;
  margin-right: 20%;
  background: #E4E6E7;
  align-self: center;
}

.button-field {
  display: grid;
  margin-top: 10px; 
  justify-content: center;
}

.button-next { 
  background-color: #98A869 !important;
  color: white !important;
  min-width: 100px;
  margin-right: 10px;
}

.successfully-register {
  margin-top: 100px;
  margin-bottom: 50px;
  margin-left: 300px;
  margin-right: 300px;
  font-size: 1.5rem;
  text-align: center;
  display: flex;
  flex-direction: column;
}

.button-custom {
  margin-top: 25px;
  min-width: 100%;
}

@media only screen and (max-width: 1070px) {
  .successfully-register {
    margin-left: 250px;
    margin-right: 250px;
  }
}

@media only screen and (max-width: 985px) {
  .successfully-register {
    margin-left: 225px;
    margin-right: 225px;
  }
}

@media only screen and (max-width: 900px) {
  .successfully-register {
    margin-left: 200px;
    margin-right: 200px;
  }
}

@media only screen and (max-width: 770px) {
  .box {
    margin-left: 15%;
    margin-right: 15%;
  }

  .successfully-register {
    margin-left: 150px;
    margin-right: 150px;
  }
}

@media only screen and (max-width: 670px) {
  .box {
    margin-left: 5%;
    margin-right: 5%;
  }
  .successfully-register {
    margin-left: 100px;
    margin-right: 100px;
  }
}


</style>
  