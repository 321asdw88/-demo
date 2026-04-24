<template>
  <div class="stat-card" @click="$emit('click')">
    <div class="stat-icon" :style="{ background: iconBg }">{{ icon }}</div>
    <div class="stat-content">
      <div class="stat-value">{{ value }}</div>
      <div class="stat-label">{{ label }}</div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  icon: String,
  value: [String, Number],
  label: String,
  iconBg: {
    type: String,
    default: 'linear-gradient(135deg, #e8f4ff 0%, #f0f7ff 100%)'
  }
})

defineEmits(['click'])
</script>

<style scoped>
.stat-card {
  display: flex;
  align-items: center;
  padding: 16px 18px;
  border-radius: 16px;
  background: #fff;
  color: #333;
  margin-bottom: 12px;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
}

.stat-card:active {
  transform: scale(0.98);
  box-shadow: 0 2px 6px rgba(0,0,0,0.08);
}

.stat-icon {
  font-size: 28px;
  width: 52px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  margin-right: 14px;
}

.stat-content {
  flex: 1;
}

.stat-value {
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 4px;
  color: #1a1a1a;
}

.stat-label {
  font-size: 13px;
  color: #8c8c8c;
}
</style>
