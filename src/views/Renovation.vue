<template>
  <div class="renovation-page">
    <div class="page-header">
      <h1>装修管理</h1>
      <div class="header-stats">
        <div class="stat-item">
          <span class="stat-value">{{ renovationStats.pending }}</span>
          <span class="stat-label">待审核</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">{{ renovationStats.in_progress }}</span>
          <span class="stat-label">装修中</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">¥{{ renovationStats.totalDeposit.toLocaleString() }}</span>
          <span class="stat-label">押金总额</span>
        </div>
      </div>
    </div>

    <Card
      v-for="app in mockData.renovation.applications"
      :key="app.id"
      :clickable="true"
    >
      <div class="app-item">
        <div class="app-header">
          <span class="app-id">{{ app.id }}</span>
          <span
            class="app-status"
            :style="{ background: mockData.renovation.statusMap[app.status].color + '20', color: mockData.renovation.statusMap[app.status].color }"
          >
            {{ mockData.renovation.statusMap[app.status].text }}
          </span>
        </div>
        <div class="app-info">
          <div class="info-row">
            <span class="label">租户：</span>
            <span>{{ app.tenant }}</span>
          </div>
          <div class="info-row">
            <span class="label">房源：</span>
            <span>{{ app.room }}</span>
          </div>
          <div class="info-row">
            <span class="label">类型：</span>
            <span>{{ app.type }}</span>
          </div>
          <div class="info-row">
            <span class="label">施工期：</span>
            <span>{{ app.startDate }} ~ {{ app.endDate }}</span>
          </div>
          <div class="info-row">
            <span class="label">押金：</span>
            <span class="deposit">¥{{ app.deposit.toLocaleString() }}</span>
          </div>
        </div>
        <div class="app-footer" v-if="app.status === 'pending'">
          <button class="btn-approve" @click.stop="approveApp(app)">通过</button>
          <button class="btn-reject" @click.stop="rejectApp(app)">驳回</button>
        </div>
        <div class="app-footer" v-else-if="app.status === 'in_progress'">
          <div class="progress-info">
            <span class="progress-label">装修进度</span>
            <div class="progress-bar">
              <div class="progress-fill" :style="{ width: getProgress(app) + '%' }"></div>
            </div>
            <span class="progress-text">{{ getProgress(app) }}%</span>
          </div>
        </div>
      </div>
    </Card>

    <div class="fab" @click="showAddApp = true">
      <span>+</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import Card from '../components/Card.vue'
import { mockData } from '../data/mock.js'

const showAddApp = ref(false)

const renovationStats = computed(() => {
  const apps = mockData.renovation.applications
  return {
    pending: apps.filter(a => a.status === 'pending').length,
    in_progress: apps.filter(a => a.status === 'in_progress').length,
    totalDeposit: apps.reduce((sum, a) => sum + a.deposit, 0)
  }
})

const getProgress = (app) => {
  if (app.status !== 'in_progress') return 0
  const start = new Date(app.startDate)
  const end = new Date(app.endDate)
  const now = new Date()
  const total = end - start
  const elapsed = now - start
  return Math.min(Math.max(Math.round((elapsed / total) * 100), 0), 100)
}

const approveApp = (app) => {
  console.log('通过装修申请:', app.id)
}

const rejectApp = (app) => {
  console.log('驳回装修申请:', app.id)
}
</script>

<style scoped>
.renovation-page {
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
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 12px;
  opacity: 0.9;
}

.app-item {
  width: 100%;
}

.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid #f0f0f0;
}

.app-id {
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.app-status {
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 12px;
}

.app-info {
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
  min-width: 70px;
}

.deposit {
  color: #ff4d4f;
  font-weight: 500;
}

.app-footer {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}

.btn-approve,
.btn-reject {
  padding: 8px 20px;
  border: none;
  border-radius: 20px;
  font-size: 13px;
  cursor: pointer;
  transition: opacity 0.2s;
}

.btn-approve {
  background: linear-gradient(135deg, #52c41a 0%, #73d13d 100%);
  color: #fff;
}

.btn-reject {
  background: #f5f5f5;
  color: #666;
}

.btn-approve:active,
.btn-reject:active {
  opacity: 0.8;
}

.progress-info {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
}

.progress-label {
  font-size: 12px;
  color: #666;
  white-space: nowrap;
}

.progress-bar {
  flex: 1;
  height: 8px;
  background: #f0f0f0;
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #1890ff 0%, #40a9ff 100%);
  border-radius: 4px;
  transition: width 0.3s;
}

.progress-text {
  font-size: 12px;
  color: #1890ff;
  font-weight: 500;
  min-width: 40px;
  text-align: right;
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
