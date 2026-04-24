<template>
  <div class="inspection-page">
    <div class="page-header">
      <h1>巡检管理</h1>
    </div>

    <Tabs :tabs="['巡检计划', '巡检记录']">
      <template #default="{ activeIndex }">
        <div v-if="activeIndex === 0">
          <Card
            v-for="plan in mockData.inspection.plans"
            :key="plan.id"
            :clickable="true"
          >
            <div class="plan-item">
              <div class="plan-header">
                <span class="plan-name">{{ plan.name }}</span>
                <span class="plan-status" :class="plan.status">
                  {{ plan.status === 'completed' ? '已完成' : '待执行' }}
                </span>
              </div>
              <div class="plan-info">
                <div class="info-row">
                  <span class="label">类型：</span>
                  <span>{{ getTypeText(plan.type) }}</span>
                </div>
                <div class="info-row">
                  <span class="label">频率：</span>
                  <span>{{ plan.frequency }}</span>
                </div>
                <div class="info-row">
                  <span class="label">上次执行：</span>
                  <span>{{ plan.lastDate }}</span>
                </div>
                <div class="info-row">
                  <span class="label">下次执行：</span>
                  <span class="next-date">{{ plan.nextDate }}</span>
                </div>
              </div>
              <div class="plan-footer">
                <button class="btn-primary" @click.stop="startInspection(plan)">
                  开始巡检
                </button>
              </div>
            </div>
          </Card>
        </div>

        <div v-else>
          <Card
            v-for="record in mockData.inspection.records"
            :key="record.id"
          >
            <div class="record-item">
              <div class="record-header">
                <span class="inspector">{{ record.inspector }}</span>
                <span class="record-status" :class="record.status">
                  {{ record.status === 'normal' ? '正常' : '异常' }}
                </span>
              </div>
              <div class="record-info">
                <div class="info-row">
                  <span class="label">时间：</span>
                  <span>{{ record.date }}</span>
                </div>
                <div class="info-row">
                  <span class="label">区域：</span>
                  <span>{{ record.area }}</span>
                </div>
                <div class="info-row">
                  <span class="label">发现问题：</span>
                  <span :class="{ 'has-issue': record.issues > 0 }">{{ record.issues }}处</span>
                </div>
                <div class="issue-detail" v-if="record.issues > 0">
                  {{ record.issue }}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </template>
    </Tabs>

    <div class="fab" @click="showAddPlan = true">
      <span>+</span>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Card from '../components/Card.vue'
import Tabs from '../components/Tabs.vue'
import { mockData } from '../data/mock.js'

const showAddPlan = ref(false)

const getTypeText = (type) => {
  const map = {
    daily: '日常巡检',
    weekly: '周巡检',
    monthly: '月巡检'
  }
  return map[type] || type
}

const startInspection = (plan) => {
  console.log('开始巡检:', plan.name)
}
</script>

<style scoped>
.inspection-page {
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

.plan-item,
.record-item {
  width: 100%;
}

.plan-header,
.record-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid #f0f0f0;
}

.plan-name,
.inspector {
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.plan-status,
.record-status {
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 12px;
}

.plan-status.completed,
.record-status.normal {
  background: #f6ffed;
  color: #52c41a;
}

.plan-status.pending,
.record-status.abnormal {
  background: #fff7e6;
  color: #faad14;
}

.plan-info,
.record-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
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

.next-date {
  color: #1890ff;
  font-weight: 500;
}

.has-issue {
  color: #ff4d4f;
  font-weight: 500;
}

.issue-detail {
  margin-top: 4px;
  padding: 8px 12px;
  background: #fff1f0;
  border-radius: 6px;
  color: #ff4d4f;
  font-size: 12px;
}

.plan-footer {
  display: flex;
  justify-content: flex-end;
}

.btn-primary {
  padding: 8px 20px;
  background: #1890ff;
  color: #fff;
  border: none;
  border-radius: 20px;
  font-size: 13px;
  cursor: pointer;
  transition: opacity 0.2s;
}

.btn-primary:active {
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
