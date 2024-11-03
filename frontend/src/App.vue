<template>
  <div id="app">
    <header class="first-header">
      <h1 class="custom-title"> {{ tittle }} </h1>
    </header>
    <header class="second-header">
      <div class="header-left">

        <img class="img-logo" id="logo" src="./assets/images/logo.png" width="110" height="70" alt="Logo" @click="onLogo">

        <b-button v-if="!isLogged" class="button-left" @click="onWelcome">
          <b-icon class="icon-account" icon="mdi mdi-arrow-left" size="is-medium"></b-icon>
        </b-button>

      </div>
      <div class="header-right">
        <b-button v-if="!isLogged" class="button-right" @click="onLogin">
          <b-icon  class="icon-account" icon="mdi mdi-account-circle-outline" size="is-medium"></b-icon>
        </b-button>

        <b-dropdown v-else :triggers="['hover']" aria-role="list" >
            <template #trigger>
              <b-button class="button-right">
                <b-icon class="icon-account" icon="mdi mdi-account-circle-outline" size="is-medium"></b-icon>
              </b-button>
            </template>
            <b-dropdown-item aria-role="listitem">Perfil</b-dropdown-item>
            <b-dropdown-item aria-role="listitem" @click="logout">Logout</b-dropdown-item>
        </b-dropdown>

      </div>
    </header>

    <main class="page">
      <router-view @logged="afterLogin"></router-view>
    </main>

    <!--<main v-else>
      <div v-if="isLogged">
        <div id="main" class="row">
          <nav class="sidebar column left">
            <b-menu class="custom-menu">
              <b-menu-list class="menu-list" label="Menu" expanded>
                <router-link v-for="item in menuItems" 
                  :key="item.path" 
                  :to="item.path"
                >
                  <b-menu-item :label="item.label":active="is-active"></b-menu-item>
                </router-link>
              </b-menu-list>
            </b-menu>
          </nav>
          <div class="column middle">
            <main>
              
            </main>
          </div>
        </div> 
      </div>
      <div v-else>
        
      </div>
    </main> -->
    
    <footer class="footer">
      <p>Footer</p>
    </footer>
  </div>
</template>


<script>
import WelcomeView from './views/WelcomeView.vue';
import HomeView from './views/HomeView.vue';
import AboutView from './views/AboutView.vue';
import LoginView from './views/LoginView.vue';
import { NavigationFailureType, isNavigationFailure } from 'vue-router';

export default {
  name: 'App',
  data() {
    return {
      tittle: "SUSTAINABILITY AUDIT TOOL: TECHNOLOGICAL PLATAFORM FOR SUSTAINABILITY AUDIT'S MANAGEMENT",
      url: null,
      username: null,
      name: null,
      menuItems: [
        { label: 'Home', path: '/home' },
        { label: 'Organisations', path: '/organisation' },
        { label: 'Business Process', path: '/businessProcess' },
        { label: 'Audits', path: '/audits' },
        { label: 'About us', path: '/about' },
      ],
      token: '',
      isLogged: false,
    };
  },
  components: {
    WelcomeView,
    HomeView,
    AboutView,
    LoginView,
  },
  methods: {
    isMobile: function() {
      return window.innerWidth <= 465;
    },
    smallScreen: function() {
      // Change tittle
      if(window.innerWidth <= 1072){
        this.tittle = "SUSTAINABILITY AUDIT TOOL";
      } else {
        this.tittle = "SUSTAINABILITY AUDIT TOOL: TECHNOLOGICAL PLATAFORM FOR SUSTAINABILITY AUDIT'S MANAGEMENT";
      }
    },
    manageError(error){
      if (isNavigationFailure(error, NavigationFailureType.redirected)) {
        // Tratar mejor con un login o algo asi
        window.location.reload();
      }
      if (isNavigationFailure(error, NavigationFailureType.duplicated)) {
        // show a small notification to the user
        console.log("duplicao")
      }
      if (isNavigationFailure(error, NavigationFailureType.cancelled)) {
        // show a small notification to the user
        console.log("cancelao")
      }
    },
    onLogo: function() {
      if(this.isLogged){
        this.onHome();
      } else {
        this.onWelcome();
      }
    },
    onWelcome: function() {
      this.$router.push("/welcome").catch((error)=>{this.manageError(error)});
    },
    onHome: function() {
      this.$router.push("/home").catch((error)=>{this.manageError(error)});
    },
    onLogin: function() {
      this.$router.push("/login").catch((error)=>{this.manageError(error)});
    },
    onRegister: function() {
      this.$router.push("/signup").catch((error)=>{this.manageError(error)});
    },
    logout: function() {
      this.$router.push("/welcome").catch((error)=>{this.manageError(error)});
      this.isLogged = false;
      localStorage.removeItem("id");
      localStorage.removeItem("name");
      localStorage.removeItem("username");
      localStorage.removeItem("token");
    },
    afterLogin: function() {
      this.isLogged = true;
    },
    isAuthenticated: function() {
      var token = localStorage.getItem("token");
      if(token != null){
        const parts = token.split('.');
        const payload = JSON.parse(atob(parts[1]));
        const expiration = payload.exp;

        if (!token || !expiration) {
            this.isLogged = false;
        }

        const currentTime = Math.floor(Date.now() / 1000);
        this.isLogged = currentTime < expiration;
      } else {
          this.isLogged = false;
      }
    }
  },
  mounted() {
    window.addEventListener('resize', this.smallScreen);
    this.smallScreen();
    this.isAuthenticated();
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.smallScreen);
  },
};

</script>

<style >

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column; 
}

.page {
  flex-grow: 1;
}

.footer {
  background-color: #98A869 !important;
  color: white !important;
  text-align: center;
  font-size: 20px;
  height: 90px !important;
  padding: 0px !important;
}

.first-header {
  background-color: #98A869;
  padding: 5px;
  padding-left: 10px;
}

.custom-title {
  color: white !important;
  font-size: 1.3rem !important;
}

.second-header {
  display: grid;
  grid-template-columns: auto auto;
  border-bottom: solid #98A869;
}

.header-left {
  display: flex;
  justify-self: flex-start;
  align-items: center;
  padding: 5px;
}

.header-right {
  display: flex;
  justify-self: flex-end;
  align-items: center;
}

.button-right {
  margin-right: 30px !important;
  color: #98A869 !important;
  padding: 0px !important;
  border: none !important;
  box-shadow: none !important;
}

.button-left {
  display: none !important;
}

.icon-account {
  padding-top: 20px !important;
}


@media only screen and (max-width: 670px) {
  .custom-title {
    text-align: center;
  }
}

@media only screen and (max-width: 465px) {
  .custom-title {
    text-align: center;
  }
  .button-right {
    margin-right: 20px !important;
  }
  .second-header {
    border-bottom: none;
  }
  .img-logo {
    display: none;
  }

  .button-left {
    display: block !important;
    margin-left: 20px !important;
    color: #98A869 !important;
    padding: 0px !important;
    border: none !important;
    box-shadow: none !important;
  }

}

</style>
