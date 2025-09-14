<template>
  <div class="app-container">
    <h1>Tree collapse </h1>
    <TreeCollapse
        :data="treeData"
        @select="handleSelection"
    />
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import TreeCollapse from './components/TreeCollapse.vue'
import {modelsData} from "./data/modelsData.js";
const treeData = reactive(modelsData)
const selectedItem = ref(null)

const handleSelection = (selectionData) => {
  selectedItem.value = selectionData
  console.log('Selected:', selectionData)
}
</script>

<style scoped>
.app-container {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

h1 {
  color: #333;
  text-align: center;
  margin-bottom: 30px;
}

.demo-section {
  margin-bottom: 30px;
}

.demo-section h3 {
  color: #555;
  margin-bottom: 15px;
  padding-bottom: 8px;
  border-bottom: 2px solid #e0e0e0;
}

.selected-info {
  background: #f8f9fa;
  padding: 16px;
  border-radius: 8px;
  border-left: 4px solid #2196f3;
}

.selected-info p {
  margin: 8px 0;
  color: #555;
}

.selected-info strong {
  color: #333;
}
</style>