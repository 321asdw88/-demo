<template>
  <div class="contracts-page">
    <div class="page-header">
      <h1>租赁合同管理</h1>
      <div class="header-stats">
        <div class="stat-item">
          <span class="stat-value">{{ contractStats.total }}</span>
          <span class="stat-label">合同总数</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">{{ contractStats.active }}</span>
          <span class="stat-label">执行中</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">{{ contractStats.expiring }}</span>
          <span class="stat-label">即将到期</span>
        </div>
      </div>
    </div>

    <div class="search-bar">
      <input type="text" placeholder="搜索合同编号、租户名称..." class="search-input" />
    </div>

    <Card
      v-for="contract in mockData.contracts.list"
      :key="contract.id"
      :clickable="true"
    >
      <div class="contract-item">
        <div class="contract-header">
          <span class="contract-id">{{ contract.id }}</span>
          <span class="contract-status" :style="{ color: mockData.contracts.statusMap[contract.status].color }">
            {{ mockData.contracts.statusMap[contract.status].text }}
          </span>
        </div>
        <div class="contract-info">
          <div class="info-row">
            <span class="label">租户：</span>
            <span>{{ contract.tenant }}</span>
          </div>
          <div class="info-row">
            <span class="label">房源：</span>
            <span>{{ contract.room }}（{{ contract.area }}）</span>
          </div>
          <div class="info-row">
            <span class="label">租期：</span>
            <span>{{ contract.startDate }} ~ {{ contract.endDate }}</span>
          </div>
          <div class="info-row">
            <span class="label">租金：</span>
            <span class="rent">{{ contract.rent }}</span>
          </div>
        </div>
      </div>
    </Card>

    <div class="fab" @click="showAddContract = true">
      <span>+</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import Card from '../components/Card.vue'
import { mockData } from '../data/mock.js'

const showAddContract = ref(false)

const contractStats = computed(() => {
  const list = mockData.contracts.list
  return {
    total: list.length,
    active: list.filter(c => c.status === 'active').length,
    expiring: list.filter(c => c.status === 'expiring').length
  }
})
</script>

<style scoped>
.contracts-page {
  background: #fafafa;
  min-height: 100vh;
  padding-bottom: 80px;
}

.page-header {
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  color: #333;
  padding: 20px 16px 24px;
  border-bottom: 1px solid #f0f0f0;
}

.page-header h1 {
  margin: 0 0 16px 0;
  font-size: 20px;
  font-weight: 600;
}

.header-stats {
  display: flex;
  justify-content: space-around;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 12px;
  opacity: 0.9;
}

.search-bar {
  padding: 12px 16px;
  background: #fff;
  margin-bottom: 12px;
}

.search-input {
  width: 100%;
  padding: 10px 16px;
  border: 1px solid #e8e8e8;
  border-radius: 20px;
  font-size: 14px;
  outline: none;
  background: #fafafa;
}

.search-input:focus {
  background: #fff;
  border-color: #1890ff;
}

.contract-item {
  width: 100%;
}

.contract-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid #f0f0f0;
}

.contract-id {
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.contract-status {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 4px;
  background: rgba(24, 144, 255, 0.1);
}

.contract-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.info-row {
  display: flex;
  font-size: 13px;
}

.label {
  color: #999;
  min-width: 60px;
}

.rent {
  color: #ff4d4f;
  font-weight: 500;
}

.fab {
  position: fixed;
  bottom: 80px;
  right: 20px;
  width: 56px;
  height: 56px;
  background: #1890ff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 28px;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
  cursor: pointer;
  transition: transform 0.2s;
  z-index: 99;
}

.fab:active {
  transform: scale(0.95);
}
</style>
