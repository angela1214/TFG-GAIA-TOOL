<template>
  <section v-if="!isMobile" id="menu" :class="menuClass">
    <div 
      :class=" isCollapsed ? 'collapsed-menu' : 'custom-menu'">
      <b-button class="button-navigation" @click="wantSmall = !wantSmall">
        <b-icon
          class="custom-icon"
          :icon="isCollapsed ?'mdi mdi-menu-close' : 'mdi mdi-menu-open'"
          size="is-medium"
        >
        </b-icon>
      </b-button>
      <b-menu>
      <b-menu-list class="menu-list">
            <b-menu-item 
            class="custom-item"
            v-for="item in menuItems" 
            :active="selectedItem.label === item.label ? true : false"
            :label="isCollapsed ? '' : item.label" 
            :icon="item.icon"
            @click="selectItem(item)"
            >
          </b-menu-item>
        </b-menu-list>
      </b-menu>
    </div>
  </section>
</template>

<script>

export default {
  name: 'Menu',
  data() {
    return {
       selectedItem: { label: 'Home', path: '/home' },
       menuItems: [
        { label: 'Home', path: '/home', icon: 'mdi mdi-home'},
        { label: 'Organizations', path: '/organizations', icon: 'mdi mdi-office-building' },
        { label: 'Indicators', path: '/indicators', icon:'mdi mdi-button-pointer'},
        { label: 'Business Process', path: '/businessProcess', icon: 'mdi mdi-handshake' },
      ],
      isSmall: null,
      wantSmall: true,
      isMobile: null,
    };
  },
  watch: {
    '$route'(to, from) {
      this.whatPath(to.path);
    }
  },
  components: {

  },
  computed: {
    isCollapsed() {
      return (this.isSmall == true || this.wantSmall == true);
    },
    menuClass() {
      return this.isCollapsed ? 'collapsed-menu' : 'custom-menu';
    }
  },
  methods: {
    whatPath: function(path) {
      if(path == '/home'){
        this.selectedItem = { label: 'Home', path: '/home' };
      } else if(path == '/organizations'){
        this.selectedItem = { label: 'Organizations', path: '/organizations' };
      } else if (path == '/indicators'){
        this.selectedItem = { label: 'Indicators', path: '/indicators' };
      }else if (path == '/businessProcess'){
        this.selectedItem = { label: 'Business Process', path: '/businessProcess' };
      }
    },
    selectItem(item) {
      this.selectedItem = item;
      this.$router.push(item.path).catch(()=>{});
    },
    smallScreen: function() {
      (window.innerWidth <=710) ? this.isSmall = true : this.isSmall = false;
      (window.innerWidth <=420) ? this.isMobile = true : this.isMobile = false;
    },
  },
  mounted() {
    this.whatPath(this.$route.fullPath);
    (window.innerWidth <=710) ? this.isSmall = true : this.isSmall = false;
    (window.innerWidth <=420) ? this.isMobile = true : this.isMobile = false;
    window.addEventListener('resize', this.smallScreen);
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.smallScreen);
  },
};

</script>

<style>

#menu{
  flex: 1;
  display: flex;
  flex-direction: row;
  border-right: solid #98A869;
  border-width: 0.8px;
}


.custom-menu {
  width: 250px;
  max-width: 250px;
  font-size: 24px !important;
}

.collapsed-menu {
  width: 67px !important;
  max-width: 67px !important;
}

.custom-item {
  padding: 0.3em 0.75em;
  border-radius: 1px;
  align-items: center;
  .icon-text {
    display: flex; 
    align-items: center;
    justify-content: space-between;
    min-height: 40px;
  }
  .mdi {
    font-size: x-large;
  }
}

.custom-icon {
  margin-left: 16px;
  margin-top: 6px;
}

.button-navigation {
  margin-left: 13px;
  margin-top: 6px;
  padding-bottom: 0px !important;
  border: none !important;
  box-shadow: none !important;
}

@media only screen and (max-width: 710px) {
 /* Colapsar */
 .custom-menu {
    min-width: 50px;
 }
}

</style>
