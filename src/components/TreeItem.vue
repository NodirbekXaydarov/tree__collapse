<template>
  <div class="tree-item">
    <div
        class="tree-node"
        :class="{
        'has-children': hasChildren,
        'collapsed': hasChildren && !isExpanded,
        'expanded': hasChildren && isExpanded,
        'active': isSelected
      }"
        :style="{ paddingLeft: `${level * 20 + 12}px` }"
        @click="handleNodeClick"
    >
      <span class="tree-label">{{ item.name }}</span>
    </div>

    <div
        v-if="hasChildren"
        class="tree-children"
        :class="{
        'collapsed': !isExpanded,
        'expanded': isExpanded
      }"
    >
      <TreeItem
          v-for="child in item.children"
          :key="child.id || child.name || Math.random()"
          :item="child"
          :level="level + 1"
          @select="handleChildSelect"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, defineProps, defineEmits } from 'vue'

const props = defineProps({
  item: {
    type: Object,
    required: true
  },
  level: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(['select'])

const isExpanded = ref(false)
const isSelected = ref(false)

const hasChildren = computed(() => {
  return props.item.children && Array.isArray(props.item.children) && props.item.children.length > 0
})

const handleNodeClick = () => {
  if (hasChildren.value) {
    isExpanded.value = !isExpanded.value
  }

  isSelected.value = !isSelected.value

  emit('select', {
    item: props.item,
    level: props.level,
    expanded: isExpanded.value,
    selected: isSelected.value
  })
}

const handleChildSelect = (data) => {
  emit('select', data)
}

const expand = () => {
  if (hasChildren.value) {
    isExpanded.value = true
  }
}

const collapse = () => {
  isExpanded.value = false
}

const toggle = () => {
  if (hasChildren.value) {
    isExpanded.value = !isExpanded.value
  }
}

defineExpose({
  expand,
  collapse,
  toggle,
  isExpanded,
  isSelected
})
</script>

<style scoped>
.tree-item {
  margin: 0;
  padding: 0;
}

.tree-node {
  display: flex;
  align-items: center;
  padding: 6px 12px;
  cursor: pointer;
  transition: background-color 0.15s ease;
  position: relative;
  user-select: none;
  font-size: 13px;
  color: #666;
}

.tree-node:hover {
  background-color: #f0f0f0;
}

.tree-node.active {
  background-color: #e0e0e0;
  color: #333;
  border-left: 3px solid #007acc;
}

.tree-node.has-children::before {
  content: '▶';
  position: absolute;
  left: 8px;
  font-size: 10px;
  color: #999;
  transition: transform 0.2s ease;
}

.tree-node.has-children.expanded::before {
  transform: rotate(90deg);
}

.tree-label {
  margin-left: 16px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  align-items: start;
}

.tree-children {
  overflow: hidden;
  transition: all 0.2s ease;
}

.tree-children.collapsed {
  max-height: 0;
  opacity: 0;
}

.tree-children.expanded {
  max-height: 1000px;
  opacity: 1;
}
</style>