<template>
  <div class="tree-container">
    <TreeItem
        v-for="item in treeData"
        :key="item.id || item.name"
        :item="item"
        :level="0"
        @select="handleSelect"
    />
  </div>
</template>

<script setup>
import { ref, defineProps, defineEmits } from 'vue'
import TreeItem from './TreeItem.vue'

const props = defineProps({
  data: {
    type: Array,
    required: true,
    default: () => []
  }
})

const emit = defineEmits(['select'])

const treeData = ref(props.data)


const handleSelect = (item) => {
  emit('select', item)
}
</script>

<style scoped>
.tree-container {
  background: #f8f8f8;
  border: 1px solid #ddd;
  min-width: 250px;
  max-width: 400px;
}
</style>