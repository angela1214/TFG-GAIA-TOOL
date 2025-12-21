<template>
  <b-table
    :data="data"
    :checkable="checkable"
    :checked-rows.sync="localSelected"
    hover
    striped
  >
    <b-table-column
      v-for="col in columns"
      :key="col.field"
      :field="col.field"
      :label="col.label"
      :sortable="col.sortable"
      v-slot="props"
    >
      {{ col.render ? col.render(props.row) : props.row[col.field] }}
    </b-table-column>

    <b-table-column
      v-if="actions && actions.length"
      label="Actions"
      width="150"
    >
      <template v-slot="props">
        <b-button
          v-for="(action, i) in actions"
          :key="i"
          v-if="!action.if || action.if(props.row)"
          :class="action.icon"
          type="is-dark"
          inverted
          size="is-small"
          @click="$emit(action.event, props.row)"
        />
      </template>
    </b-table-column>
  </b-table>
</template>

<script>
export default {
  name: 'BaseDataTable',
  props: {
    data: {
      type: Array,
      required: true
    },
    columns: {
      type: Array,
      required: true
    },
    actions: {
      type: Array,
      default: () => []
    },
    checkable: Boolean,
    selected: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      localSelected: this.selected
    }
  },
  watch: {
    localSelected(val) {
      this.$emit('update:selected', val)
    },
    selected(val) {
      this.localSelected = val
    }
  }
}
</script>
