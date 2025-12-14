<template>
  <div id="app">
    <header class="first-header">
      <h1 class="custom-title"> {{ tittle }} </h1>
    </header>
    <header class="second-header">
      <div class="header-left">
        <img class="clickable-image" id="logo" src="./assets/images/logo.png" width="110" height="70" alt="Logo" @click="onLogo">
      </div>
      <div class="header-right">
        <b-button v-if="!isLogged" class="button-right" @click="onLogin">
          <b-icon  class="icon-account" icon="mdi mdi-account-circle-outline" size="is-medium"></b-icon>
        </b-button>
        
        <div class="bar-right" v-else>
          <h1>
            {{ this.name }}
          </h1>
          <b-dropdown class="custom-dropdown" aria-role="list" position="is-bottom-left" :mobile-modal=false>
              <template #trigger>
                <b-button class="button-right">
                  <b-icon class="icon-account" icon="mdi mdi-account-circle-outline" size="is-medium"></b-icon>
                </b-button>
              </template>
              <b-dropdown-item aria-role="listitem" @click="onProfile">Profile</b-dropdown-item>
              <b-dropdown-item aria-role="listitem" @click="logout">Logout</b-dropdown-item>
          </b-dropdown>
        </div>
      </div>
    </header>
    <main class="page" v-if="!isLogged || this.$route.path == '/welcome'">
      <router-view class="page" @logged="afterLogin"></router-view>
    </main>
    <main class="page-rows" v-else>
      <Menu />
      <router-view class="content" @logged="afterLogin"></router-view>
    </main>
    <footer class="footer custom-footer">
      <div class="grid-footer" style="margin-left: 20px;">
        <img id="logo-umu" src="./assets/images/SelloUMU-white.png" width="80" alt="Logo UMU">
      </div>
      <div class="grid-footer">
        <span><strong>Universidad de Murcia</strong></span>
        <a href="https://www.um.es/web/informatica/" class="link">Facultad de informática</a>
        <a href="https://www.um.es/web/siu/" class="link">Servicio de Información Universitario</a>
      </div>
      <div class="grid-footer">
        <span><strong>Contacto</strong></span>
        <span>Avda. Teniente Flomesta, 5 - 30003 (Espinardo, Murcia)</span>
        <span>Teléfono: +34 868 88 88 88</span>
      </div>
    </footer>
  </div>
</template>


<script>
import WelcomeView from './views/WelcomeView.vue';
import HomeView from './views/HomeView.vue';
import LoginView from './views/LoginView.vue';
import Menu from './components/Menu.vue';
import { NavigationFailureType, isNavigationFailure } from 'vue-router';
import axiosInstance from '@/services/axiosInstance';

export default {
  name: 'App',
  data() {
    return {
      tittle: "Sustainability audit tool: Technological tool for sustainability audit's management", // SUSTAINABILITY AUDIT'S MANAGEMENT",
      isLogged: false,
      isMobile: false,
      username: null,
      name: null,
      id: null,
      role: null,
    };
  },
  components: {
    WelcomeView,
    HomeView,
    LoginView,
    Menu,
  },
  watch: {
    // Observamos la propiedad $route
    '$route'() {
      this.isLogged = this.isAuthenticated();
      if(!this.isLogged){
        this.removeLocalStorage();
      }
    }
  },
  methods: {
    removeLocalStorage: function() {
      this.name = null;
      this.username = null;
      this.id = null;
      this.role = null;
      localStorage.removeItem("id");
      localStorage.removeItem("name");
      localStorage.removeItem("username");
      localStorage.removeItem("token");
      localStorage.removeItem("role");   
    },
    mobileScreen: function() {
      return window.innerWidth <= 420;
    },
    smallScreen: function() {
      // Change tittle
      if(window.innerWidth <= 1072){
        this.tittle = "SUSTAINABILITY AUDIT TOOL";
      } else {
        this.tittle = "Sustainability audit tool: Technological tool for sustainability audit's management";
      }
      this.isMobile = this.mobileScreen();
    },
    manageError(error){
      if (isNavigationFailure(error, NavigationFailureType.redirected)) {
        // Tratar mejor con un login o algo asi
        console.log("redirecciona")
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
    onProfile: function() {
      this.$router.push("/profile").catch((error)=>{this.manageError(error)});
    },
    logout: async function() {
      const response = await axiosInstance.post(`/logout`);
      if (response.status == 200){
        this.$router.push("/welcome").catch((error)=>{this.manageError(error)});
        this.isLogged = false;
        localStorage.removeItem("id");
        localStorage.removeItem("name");
        localStorage.removeItem("username");
        localStorage.removeItem("token");
        localStorage.removeItem("role");  
      }    
    },
    afterLogin: function() {
      this.isLogged = true;
      this.name = localStorage.getItem("name");
      this.username = localStorage.getItem("username");
      this.id = localStorage.getItem("id");
      this.role = localStorage.getItem("role");
    },
    isAuthenticated: function() {
      var token = localStorage.getItem("token");
      if(token != null){
        const parts = token.split('.');
        const payload = JSON.parse(atob(parts[1]));
        const expiration = payload.exp;

        if (!token || !expiration) {
            return false;
        }

        const currentTime = Math.floor(Date.now() / 1000);
        return currentTime < expiration;
      } else {
          return false;
      }
    }
  },
  mounted() {
    window.addEventListener('resize', this.smallScreen);
    this.smallScreen();
    this.isLogged = this.isAuthenticated();
    if(!this.isLogged){
      this.removeLocalStorage();
    } else {
      this.name = localStorage.getItem("name");
      this.username = localStorage.getItem("username");
      this.id = localStorage.getItem("id");
      this.role = localStorage.getItem("role");
    }
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.smallScreen);
  },
};

</script>

<style>

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column; 
}

.page {
  flex-grow: 1;
  display: flex;
  flex-direction: column; 
}
.page-rows {
  flex-grow: 1;
  display: flex;
  flex-direction: row; 
}

.content {
  flex-grow: 1;
  display: flex;
  flex-direction: row;
  background-color: #f5f6f0;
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
  display: flex;
  justify-content: space-between;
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

.icon-account {
  padding-top: 20px !important;
}

.custom-dropdown:click {
    display: block !important;
}

.dropdown-item {
  padding-right: 1rem !important;
}

.dropdown-content {
  box-shadow: 0 0.5em 1em -0.125em rgba(10, 10, 10, 0.1), 0 0px 0 1px rgba(10, 10, 10, 0.15) !important;
}

.bar-right {
  display: flex;
  flex-direction: row !important;
  h1 {
    align-self: center;
    margin-right: 25px;
  }
}

.clickable-image {
  cursor: pointer;
}

.custom-footer {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  font-size: 0.8rem;
}

.grid-footer {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin-top: 10px;
}

@media only screen and (max-width: 670px) {
  .custom-title {
    text-align: center;
  }
}

@media only screen and (max-width: 430px) {
  .custom-title {
    text-align: center;
  }
  .button-right {
    margin-right: 20px !important;
  }
  .second-header {
    border-bottom: none;
  }
}

.link {
  color: #ffffff;
  text-decoration: underline;
}

</style>
