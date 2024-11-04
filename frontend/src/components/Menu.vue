<template>
  <section id="home">
    <div class="custom-menu">
      <b-menu>
        <b-menu-list class="menu-list" label="Navigation">
          <router-link v-for="item in menuItems" 
            :key="item.path" 
            :to="item.path"
          >
            <b-menu-item 
            :active="selectedItem === item.label ? true : false"
            :label="item.label" @click="selectItem(item.label)"></b-menu-item>
          </router-link>
        </b-menu-list>
      </b-menu>
    </div>
  </section>
</template>

<script>

export default {
  name: 'Home',
  data() {
    return {
       selectedItem: null,
       menuItems: [
        { label: 'Home', path: '/home' },
        { label: 'Organisations', path: '/organisation' },
        { label: 'Business Process', path: '/businessProcess' },
      ],
    };
  },
  components: {

  },
  methods: {
    selectItem(item) {
      this.selectedItem = item;
    }
  }
};

</script>

<style scoped>

#home{
  flex: 1;
  display: flex;
  flex-direction: row;

  max-width: 250px;
}

.home-content{
  flex: 1;
}

.custom-menu {
  flex: 1;
  min-width: 250px;
  border-right: solid #98A869;
  .menu {
    padding-top: 1em;
    padding-left: 0.75rem;
    padding-right: 0.75rem;
  }
}


.menu-list a {
  padding: 0.3em 0.75em;
  border-radius: 1px;
}

.menu-list a:hover {
  border-radius: 1px;
}

.menu-label {
  margin-bottom: 0.1em !important;
  font-weight: bold;
  font-size: 1.2em;
  letter-spacing: 0em;
  text-transform: none;
}

.icon {
  cursor: pointer;
  margin-right: 10px;
}


</style>
