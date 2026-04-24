<template>
  <div class="maintenance-page">
    <div class="page-header">
      <h1>维修管理</h1>
      <div class="header-stats">
        <div class="stat-item">
          <span class="stat-value">{{ maintenanceStats.pending }}</span>
          <span class="stat-label">待处理</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">{{ maintenanceStats.in_progress }}</span>
          <span class="stat-label">处理中</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">{{ maintenanceStats.completed }}</span>
          <span class="stat-label">已完成</span>
        </div>
      </div>
    </div>

    <div class="filter-tabs">
      <div
        v-for="tab in filterTabs"
        :key="tab.value"
        class="filter-tab"
        :class="{ active: activeFilter === tab.value }"
        @click="activeFilter = tab.value"
      >
        {{ tab.label }}
      </div>
    </div>

    <Card
      v-for="request in filteredRequests"
      :key="request.id"
      :clickable="true"
    >
      <div class="request-item">
        <div class="request-header">
          <span class="request-id">{{ request.id }}</span>
          <div class="header-badges">
            <span
              class="priority-badge"
              :style="{ background: mockData.maintenance.priorityMap[request.priority].color + '20', color: mockData.maintenance.priorityMap[request.priority].color }"
            >
              {{ mockData.maintenance.priorityMap[request.priority].text }}
            </span>
            <span
              class="status-badge"
              :style="{ background: mockData.maintenance.statusMap[request.status].color + '20', color: mockData.maintenance.statusMap[request.status].color }"
            >
              {{ mockData.maintenance.statusMap[request.status].text }}
            </span>
          </div>
        </div>
        <div class="request-info">
          <div class="info-row">
            <span class="label">类型：</span>
            <span>{{ request.type }}</span>
          </div>
          <div class="info-row">
            <span class="label">位置：</span>
            <span>{{ request.location }}</span>
          </div>
          <div class="info-row">
            <span class="label">报修人：</span>
            <span>{{ request.reporter }}</span>
          </div>
          <div class="info-row">
            <span class="label">创建时间：</span>
            <span>{{ request.createTime }}</span>
          </div>
          <div class="info-row" v-if="request.completeTime">
            <span class="label">完成时间：</span>
            <span>{{ request.completeTime }}</span>
          </div>
        </div>
        <div class="request-footer" v-if="request.status !== 'completed'">
          <button class="btn-action" @click.stop="handleRequest(request)">
            {{ request.status === 'pending' ? '接单处理' : '完成维修' }}
          </button>
        </div>
      </div>
    </Card>

    <div class="fab" @click="showAddRequest = true">
      <span>+</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import Card from '../components/Card.vue'
import { mockData } from '../data/mock.js'

const showAddRequest = ref(false)
const activeFilter = ref('all')

const filterTabs = [
  { label: '全部', value: 'all' },
  { label: '待处理', value: 'pending' },
  { label: '处理中', value: 'in_progress' },
  { label: '已完成', value: 'completed' }
]

const filteredRequests = computed(() => {
  if (activeFilter.value === 'all') {
    return mockData.maintenance.requests
  }
  return mockData.maintenance.requests.filter(r => r.status === activeFilter.value)
})

const maintenanceStats = computed(() => {
  const requests = mockData.maintenance.requests
  return {
    pending: requests.filter(r => r.status === 'pending').length,
    in_progress: requests.filter(r => r.status === 'in_progress').length,
    completed: requests.filter(r => r.status === 'completed').length
  }
})

const handleRequest = (request) => {
  console.log('处理报修单:', request.id)
}
</script>

<style scoped>
.maintenance-page {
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

.filter-tabs {
  display: flex;
  background: #fff;
  padding: 0 16px;
  border-bottom: 1px solid #eee;
}

.filter-tab {
  flex: 1;
  text-align: center;
  padding: 14px 0;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  position: relative;
}

.filter-tab.active {
  color: #1890ff;
  font-weight: 500;
}

.filter-tab.active::after {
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

.request-item {
  width: 100%;
}

.request-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid #f0f0f0;
}

.request-id {
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.header-badges {
  display: flex;
  gap: 8px;
}

.priority-badge,
.status-badge {
  font-size: 11px;
  padding: 3px 8px;
  border-radius: 4px;
}

.request-info {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 12px;
}

.info-row {
  display: flex;
  font-size: 13px;
}

.label {
  color: #999;
  min-width: 80px;
}

.request-footer {
  display: flex;
  justify-content: flex-end;
}

.btn-action {
  padding: 8px 20px;
  background: #1890ff;
  color: #fff;
  border: none;
  border-radius: 20px;
  font-size: 13px;
  cursor: pointer;
  transition: opacity 0.2s;
}

.btn-action:active {
  opacity: 0.8;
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
