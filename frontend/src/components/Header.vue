<template>
  <div class="list-header">
    <h1 class="title">{{ title }}</h1>

    <div class="buttons">
      <b-select
        class="custom-per-page"
        v-if="perPage !== null"
        v-model="localPerPage"
        @input="$emit('update:perPage', localPerPage)"
      >
        <option
          v-for="n in perPageOptions"
          :key="n"
          :value="n"
        >
          {{ n }} per page
        </option>
      </b-select>

      <b-button
        v-if="showAdd"
        class="mdi mdi-plus add-button"
        @click="$emit('add')"
      />

      <b-dropdown v-if="showBulkActions" aria-role="list" position="is-bottom-left">
        <template #trigger>
          <b-button>
            <b-icon class="mdi mdi-dots-horizontal" />
          </b-button>
        </template>
        <b-dropdown-item @click="$emit('bulk-remove')">
          Remove selected
        </b-dropdown-item>
      </b-dropdown>
    </div>
  </div>
</template>

<script>
export default {
  name: 'BaseListHeader',
  props: {
    title: String,
    perPage: Number,
    perPageOptions: {
      type: Array,
      default: () => [5, 10, 15, 20]
    },
    showAdd: Boolean,
    showBulkActions: Boolean
  },
  data() {
    return {
      localPerPage: this.perPage
    }
  },
  watch: {
    perPage(val) {
      this.localPerPage = val
    }
  }
}
</script>

<style scoped lang="scss">

.list-header{
  display: flex; 
  justify-content: space-between;
}

.custom-per-page{
  margin-bottom: 8px;
  margin-right: 0.5em;
}

.add-button{
  background-color: #98A869 !important;
  color: white !important;
  margin-bottom: 20px;
  width: 40px;
}

.buttons {
  margin-bottom: 20px !important;
}

</style>