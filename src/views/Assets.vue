<template>
  <div class="assets-page">
    <div class="page-header">
      <h1>资产管理</h1>
    </div>

    <Tabs :tabs="['楼栋管理', '房间管理']">
      <template #default="{ activeIndex }">
        <div v-if="activeIndex === 0">
          <Card
            v-for="building in mockData.assets.buildings"
            :key="building.id"
            :title="building.name"
            :clickable="true"
          >
            <div class="building-info">
              <div class="info-row">
                <span class="label">楼层数：</span>
                <span>{{ building.floors }}层</span>
              </div>
              <div class="info-row">
                <span class="label">总面积：</span>
                <span>{{ building.totalArea }}</span>
              </div>
              <div class="info-row">
                <span class="label">已租面积：</span>
                <span>{{ building.rentedArea }}</span>
              </div>
              <div class="info-row">
                <span class="label">出租率：</span>
                <span class="rate">{{ ((building.rentedArea / parseFloat(building.totalArea)) * 100).toFixed(1) }}%</span>
              </div>
              <div class="info-row">
                <span class="label">状态：</span>
                <span class="status" :class="building.status">
                  {{ building.status === 'normal' ? '正常' : '维护中' }}
                </span>
              </div>
            </div>
          </Card>
        </div>
        <div v-else>
          <Card
            v-for="room in mockData.assets.rooms"
            :key="room.id"
            :title="`${room.building} ${room.room}`"
            :clickable="true"
          >
            <div class="room-info">
              <div class="info-row">
                <span class="label">面积：</span>
                <span>{{ room.area }}</span>
              </div>
              <div class="info-row">
                <span class="label">类型：</span>
                <span>{{ room.type }}</span>
              </div>
              <div class="info-row">
                <span class="label">状态：</span>
                <span class="status" :class="room.status">
                  {{ getStatusText(room.status) }}
                </span>
              </div>
              <div class="info-row" v-if="room.tenant !== '-'">
                <span class="label">租户：</span>
                <span>{{ room.tenant }}</span>
              </div>
            </div>
          </Card>
        </div>
      </template>
    </Tabs>
  </div>
</template>

<script setup>
import Card from '../components/Card.vue'
import Tabs from '../components/Tabs.vue'
import { mockData } from '../data/mock.js'

const getStatusText = (status) => {
  const map = {
    rented: '已租',
    idle: '空闲',
    maintenance: '维修中'
  }
  return map[status] || status
}
</script>

<style scoped>
.assets-page {
  background: #fafafa;
  min-height: 100vh;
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

.building-info,
.room-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.info-row {
  display: flex;
  font-size: 14px;
}

.label {
  color: #999;
  min-width: 80px;
}

.rate {
  color: #1890ff;
  font-weight: 500;
}

.status {
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
}

.status.rented {
  background: #f6ffed;
  color: #52c41a;
}

.status.idle {
  background: #e6f7ff;
  color: #1890ff;
}

.status.maintenance {
  background: #fff7e6;
  color: #faad14;
}

.status.normal {
  background: #f6ffed;
  color: #52c41a;
}
</style>
