<template>
  <div class="monitoring-page">
    <div class="page-header">
      <h1>监控管理</h1>
      <div class="header-stats">
        <div class="stat-item">
          <span class="stat-value">{{ onlineCount }}</span>
          <span class="stat-label">在线</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">{{ offlineCount }}</span>
          <span class="stat-label">离线</span>
        </div>
      </div>
    </div>

    <div class="camera-grid">
      <Card
        v-for="camera in mockData.monitoring.cameras"
        :key="camera.id"
        :clickable="true"
        @click="playCamera(camera)"
      >
        <div class="camera-item">
          <div class="camera-preview">
            <span class="preview-icon">📹</span>
            <span class="camera-status" :class="camera.status">
              {{ camera.status === 'online' ? '在线' : '离线' }}
            </span>
          </div>
          <div class="camera-info">
            <div class="camera-name">{{ camera.name }}</div>
            <div class="camera-meta">
              <span>{{ camera.id }}</span>
              <span class="zone">{{ camera.zone }}</span>
            </div>
            <div class="camera-time">最后活跃：{{ camera.lastActive }}</div>
          </div>
        </div>
      </Card>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import Card from '../components/Card.vue'
import { mockData } from '../data/mock.js'

const router = useRouter()

const onlineCount = computed(() =>
  mockData.monitoring.cameras.filter(c => c.status === 'online').length
)

const offlineCount = computed(() =>
  mockData.monitoring.cameras.filter(c => c.status === 'offline').length
)

const playCamera = (camera) => {
  if (camera.status === 'offline') {
    alert('该摄像头离线，无法查看')
    return
  }
  console.log('播放摄像头:', camera.name)
}
</script>

<style scoped>
.monitoring-page {
  background: #fafafa;
  min-height: 100vh;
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

.camera-grid {
  padding: 16px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.camera-item {
  width: 100%;
}

.camera-preview {
  position: relative;
  width: 100%;
  height: 120px;
  background: #1a1a1a;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
}

.preview-icon {
  font-size: 40px;
  opacity: 0.8;
}

.camera-status {
  position: absolute;
  top: 8px;
  right: 8px;
  font-size: 11px;
  padding: 3px 8px;
  border-radius: 10px;
  background: rgba(82, 196, 26, 0.9);
  color: #fff;
}

.camera-status.offline {
  background: rgba(255, 77, 79, 0.9);
}

.camera-info {
  padding: 0 4px;
}

.camera-name {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.camera-meta {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #666;
  margin-bottom: 4px;
}

.zone {
  background: #f0f0f0;
  padding: 2px 6px;
  border-radius: 4px;
}

.camera-time {
  font-size: 11px;
  color: #999;
}
</style>
