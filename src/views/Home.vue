<template>
  <div class="home-page">
    <div class="header">
      <div class="header-bg-left"></div>
      <div class="header-bg-right"></div>
      <div class="header-content">
        <div class="welcome">一冶园区运营管理</div>
      </div>
    </div>

    <div class="overview">
      <StatCard
        v-for="item in mockData.dashboard.overview"
        :key="item.label"
        :icon="item.icon"
        :value="item.value"
        :label="item.label"
        :icon-bg="item.iconBg"
        @click="handleStatClick"
      />
    </div>

    <Card title="快捷入口">
      <div class="quick-actions">
        <div v-for="action in quickActions" :key="action.name" class="action-item" @click="$router.push(action.path)">
          <span class="action-icon">{{ action.icon }}</span>
          <span class="action-label">{{ action.name }}</span>
        </div>
      </div>
    </Card>

    <Card title="通知消息">
      <div class="notices">
        <div v-for="notice in mockData.dashboard.notices" :key="notice.id" class="notice-item" :class="notice.type">
          <div class="notice-content">
            <div class="notice-title">{{ notice.title }}</div>
            <div class="notice-text">{{ notice.content }}</div>
          </div>
          <div class="notice-time">{{ notice.time }}</div>
        </div>
      </div>
    </Card>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import StatCard from '../components/StatCard.vue'
import Card from '../components/Card.vue'
import { mockData } from '../data/mock.js'

const router = useRouter()

const quickActions = [
  { name: '资产管理', icon: '🏢', path: '/assets' },
  { name: '合同管理', icon: '📄', path: '/contracts' },
  { name: '费用管理', icon: '💰', path: '/fees' },
  { name: '停车管理', icon: '🚗', path: '/parking' },
  { name: '监控管理', icon: '📹', path: '/monitoring' },
  { name: '巡检管理', icon: '🔍', path: '/inspection' },
  { name: '维修管理', icon: '🔧', path: '/maintenance' },
  { name: '装修管理', icon: '🏗️', path: '/renovation' },
  { name: '报表分析', icon: '📊', path: '/reports' }
]

const handleStatClick = () => {
  router.push('/reports')
}
</script>

<style scoped>
.home-page {
  padding: 0;
  background: #fafafa;
  min-height: 100vh;
}

.header {
  position: relative;
  padding: 60px 16px 80px;
  background: linear-gradient(180deg, #e8f4ff 0%, #f0f7ff 100%);
}

.header-bg-left {
  position: absolute;
  top: 0;
  left: -80px;
  width: 200px;
  height: 280px;
  background: radial-gradient(ellipse at center, rgba(24, 144, 255, 0.15) 0%, rgba(24, 144, 255, 0) 70%);
  border-radius: 50%;
  pointer-events: none;
}

.header-bg-right {
  position: absolute;
  top: 0;
  right: -80px;
  width: 200px;
  height: 280px;
  background: radial-gradient(ellipse at center, rgba(24, 144, 255, 0.15) 0%, rgba(24, 144, 255, 0) 70%);
  border-radius: 50%;
  pointer-events: none;
}

.header-content {
  position: relative;
  z-index: 1;
  text-align: center;
}

.welcome {
  font-size: 22px;
  font-weight: 600;
  color: #262626;
}

.overview {
  padding: 0 16px;
  margin-top: -50px;
  margin-bottom: 12px;
  position: relative;
  z-index: 2;
}

.quick-actions,
.notices {
  padding: 0 16px;
}

.quick-actions {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.action-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px;
  cursor: pointer;
  transition: transform 0.2s;
}

.action-item:active {
  transform: scale(0.95);
}

.action-icon {
  font-size: 28px;
  margin-bottom: 8px;
}

.action-label {
  font-size: 12px;
  color: #333;
}

.notices {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.notice-item {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 12px;
  border-radius: 8px;
  background: #f8f9fa;
  border-left: 3px solid #ddd;
}

.notice-item.warning {
  background: #fffbe6;
  border-left-color: #faad14;
}

.notice-item.danger {
  background: #fff1f0;
  border-left-color: #ff4d4f;
}

.notice-item.success {
  background: #f6ffed;
  border-left-color: #52c41a;
}

.notice-item.info {
  background: #e6f7ff;
  border-left-color: #1890ff;
}

.notice-content {
  flex: 1;
}

.notice-title {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin-bottom: 4px;
}

.notice-text {
  font-size: 13px;
  color: #666;
}

.notice-time {
  font-size: 12px;
  color: #999;
  white-space: nowrap;
  margin-left: 12px;
}
</style>
