<template>
  <section id="menu">
    <div class="custom-menu">
      <b-menu>
        <b-menu-list class="menu-list" label="Navigation">
            <b-menu-item 
            class="custom-item"
            v-for="item in menuItems" 
            :active="selectedItem.label === item.label ? true : false"
            :label="item.label" @click="selectItem(item)">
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
        { label: 'Home', path: '/home' },
        { label: 'Organisations', path: '/organisation' },
        { label: 'Business Process', path: '/businessProcess' },
      ],
    };
  },
  watch: {
    '$route'(to, from) {
      this.whatPath(to.path);
    }
  },
  components: {

  },
  methods: {
    whatPath: function(path) {
      if(path == '/home'){
        this.selectedItem = { label: 'Home', path: '/home' };
      } else if(path == '/organisation'){
        this.selectedItem = { label: 'Organisations', path: '/organisation' };
      } else if (path == '/businessProcess'){
        this.selectedItem = { label: 'Business Process', path: '/businessProcess' };
      }
    },
    selectItem(item) {
      this.selectedItem = item;
      this.$router.push(item.path).catch(()=>{});
    }
  },
  mounted() {
    this.whatPath(this.$route.fullPath);
  }
};

</script>

<style scoped>

#menu{
  flex: 1;
  display: flex;
  flex-direction: row;

  max-width: 250px;
}


.custom-menu {
  flex: 1;
  min-width: 250px;
  border-right: solid #98A869;
}


.menu-label {
  padding-top: 1em;
  padding-left: 0.75rem;
  margin-bottom: 0.2em !important;
  font-weight: bold;
  font-size: 1.2em;
  letter-spacing: 0em;
  text-transform: none;
}

.custom-item {
  padding: 0.3em 0.75em;
  border-radius: 1px;
}


</style>
