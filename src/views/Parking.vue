<template>
  <div class="parking-page">
    <div class="page-header">
      <h1>停车管理</h1>
    </div>

    <div class="stats-row">
      <div class="stat-card">
        <div class="stat-value">{{ parkingStats.total }}</div>
        <div class="stat-label">车位总数</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">{{ parkingStats.occupied }}</div>
        <div class="stat-label">已占用</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">{{ parkingStats.idle }}</div>
        <div class="stat-label">空闲</div>
      </div>
    </div>

    <Tabs :tabs="['车位管理', '停车记录']">
      <template #default="{ activeIndex }">
        <div v-if="activeIndex === 0">
          <Card
            v-for="space in mockData.parking.spaces"
            :key="space.id"
            :clickable="true"
          >
            <div class="space-item">
              <div class="space-header">
                <span class="space-id">{{ space.id }}</span>
                <span class="space-status" :class="space.status">
                  {{ space.status === 'occupied' ? '已占用' : '空闲' }}
                </span>
              </div>
              <div class="space-info">
                <div class="info-row">
                  <span class="label">区域：</span>
                  <span>{{ space.zone }}</span>
                </div>
                <div class="info-row">
                  <span class="label">类型：</span>
                  <span>{{ space.type }}</span>
                </div>
                <div class="info-row">
                  <span class="label">车主：</span>
                  <span>{{ space.owner }}</span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div v-else>
          <Card
            v-for="record in mockData.parking.records"
            :key="record.id"
          >
            <div class="record-item">
              <div class="record-header">
                <span class="plate">{{ record.plate }}</span>
                <span class="record-type">{{ record.type }}</span>
              </div>
              <div class="record-info">
                <div class="info-row">
                  <span class="label">车位：</span>
                  <span>{{ record.space }}</span>
                </div>
                <div class="info-row">
                  <span class="label">入场：</span>
                  <span>{{ record.entryTime }}</span>
                </div>
                <div class="info-row" v-if="record.exitTime">
                  <span class="label">出场：</span>
                  <span>{{ record.exitTime }}</span>
                </div>
                <div class="info-row" v-else>
                  <span class="label">状态：</span>
                  <span class="status-in">停放中</span>
                </div>
                <div class="info-row">
                  <span class="label">费用：</span>
                  <span class="fee">{{ record.fee > 0 ? `¥${record.fee}` : '免费' }}</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </template>
    </Tabs>

    <div class="fab" @click="showAddVehicle = true">
      <span>+</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import Card from '../components/Card.vue'
import Tabs from '../components/Tabs.vue'
import { mockData } from '../data/mock.js'

const showAddVehicle = ref(false)

const parkingStats = computed(() => {
  const spaces = mockData.parking.spaces
  return {
    total: spaces.length,
    occupied: spaces.filter(s => s.status === 'occupied').length,
    idle: spaces.filter(s => s.status === 'idle').length
  }
})
</script>

<style scoped>
.parking-page {
  background: #fafafa;
  min-height: 100vh;
  padding-bottom: 80px;
}

.page-header {
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  color: #333;
  padding: 20px 16px;
  border-bottom: 1px solid #f0f0f0;
}

.page-header h1 {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
}

.stats-row {
  display: flex;
  gap: 12px;
  padding: 16px;
  background: #fff;
  margin-bottom: 12px;
}

.stat-card {
  flex: 1;
  text-align: center;
  padding: 16px 8px;
  background: #f8f9fa;
  border-radius: 8px;
}

.stat-value {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 12px;
  color: #999;
}

.space-item,
.record-item {
  width: 100%;
}

.space-header,
.record-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid #f0f0f0;
}

.space-id,
.plate {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.space-status {
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 12px;
  background: #e6f7ff;
  color: #1890ff;
}

.space-status.occupied {
  background: #fff1f0;
  color: #ff4d4f;
}

.space-status.idle {
  background: #f6ffed;
  color: #52c41a;
}

.record-type {
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 12px;
  background: #f5f5f5;
  color: #666;
}

.space-info,
.record-info {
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

.fee {
  color: #ff4d4f;
  font-weight: 500;
}

.status-in {
  color: #52c41a;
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
