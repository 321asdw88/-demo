<template>
  <div class="tabs">
    <div
      v-for="(tab, index) in tabs"
      :key="index"
      class="tab-item"
      :class="{ active: activeIndex === index }"
      @click="activeIndex = index; $emit('change', index)"
    >
      {{ tab }}
    </div>
  </div>
  <div class="tab-content">
    <slot :active-index="activeIndex"></slot>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  tabs: {
    type: Array,
    required: true
  }
})

defineEmits(['change'])

const activeIndex = ref(0)
</script>

<style scoped>
.tabs {
  display: flex;
  background: #fff;
  border-bottom: 1px solid #eee;
}

.tab-item {
  flex: 1;
  text-align: center;
  padding: 14px 0;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  position: relative;
  transition: color 0.3s;
}

.tab-item.active {
  color: #1890ff;
  font-weight: 500;
}

.tab-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 30px;
  height: 3px;
  background: #1890ff;
  border-radius: 2px;
}

.tab-content {
  padding: 16px;
}
</style>
