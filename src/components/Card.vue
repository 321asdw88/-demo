<template>
  <div class="card" :class="{ clickable }" @click="$emit('click')">
    <div class="card-header" v-if="title || $slots.header">
      <slot name="header">
        <h3>{{ title }}</h3>
        <span v-if="extra" class="extra">{{ extra }}</span>
      </slot>
    </div>
    <div class="card-body">
      <slot></slot>
    </div>
    <div class="card-footer" v-if="$slots.footer">
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  extra: String,
  clickable: {
    type: Boolean,
    default: false
  }
})

defineEmits(['click'])
</script>

<style scoped>
.card {
  background: #fff;
  border-radius: 16px;
  padding: 16px;
  margin-bottom: 12px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  border: 1px solid #f0f0f0;
}

.card.clickable {
  cursor: pointer;
  transition: all 0.2s;
}

.card.clickable:active {
  transform: scale(0.98);
  box-shadow: 0 2px 6px rgba(0,0,0,0.08);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.card-header h3 {
  font-size: 15px;
  font-weight: 600;
  color: #262626;
  margin: 0;
}

.card-header .extra {
  font-size: 13px;
  color: #1890ff;
}

.card-body {
  color: #595959;
}

.card-footer {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid #f0f0f0;
}
</style>
