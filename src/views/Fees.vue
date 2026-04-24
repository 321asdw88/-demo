<template>
  <div class="fees-page">
    <div class="page-header">
      <h1>费用管理</h1>
      <div class="header-stats">
        <div class="stat-item">
          <span class="stat-value">92.5万</span>
          <span class="stat-label">本月收入</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">94.5%</span>
          <span class="stat-label">收缴率</span>
        </div>
      </div>
    </div>

    <Tabs :tabs="['租金', '物业费', '水电费']">
      <template #default="{ activeIndex }">
        <div v-if="activeIndex === 0" class="fee-list">
          <Card v-for="fee in mockData.fees.rent" :key="fee.id" :clickable="true">
            <div class="fee-item">
              <div class="fee-header">
                <span class="fee-title">{{ fee.tenant }}</span>
                <span class="fee-status" :style="{ color: mockData.fees.statusMap[fee.status].color }">
                  {{ mockData.fees.statusMap[fee.status].text }}
                </span>
              </div>
              <div class="fee-body">
                <div class="fee-info">
                  <span class="label">房源：</span>
                  <span>{{ fee.room }}</span>
                </div>
                <div class="fee-info">
                  <span class="label">账期：</span>
                  <span>{{ fee.period }}</span>
                </div>
                <div class="fee-info">
                  <span class="label">应缴：</span>
                  <span class="amount">¥{{ fee.amount.toLocaleString() }}</span>
                </div>
                <div class="fee-info" v-if="fee.paidAmount > 0">
                  <span class="label">已缴：</span>
                  <span>¥{{ fee.paidAmount.toLocaleString() }}</span>
                </div>
              </div>
              <div class="fee-footer" v-if="fee.status !== 'paid'">
                <span class="due-date">截止日期：{{ fee.dueDate }}</span>
                <span class="days-left" :class="{ overdue: isOverdue(fee.dueDate) }">
                  {{ getDaysText(fee.dueDate, fee.status) }}
                </span>
              </div>
            </div>
          </Card>
        </div>

        <div v-else-if="activeIndex === 1" class="fee-list">
          <Card v-for="fee in mockData.fees.property" :key="fee.id" :clickable="true">
            <div class="fee-item">
              <div class="fee-header">
                <span class="fee-title">{{ fee.tenant }}</span>
                <span class="fee-status" :style="{ color: mockData.fees.statusMap[fee.status].color }">
                  {{ mockData.fees.statusMap[fee.status].text }}
                </span>
              </div>
              <div class="fee-body">
                <div class="fee-info">
                  <span class="label">房源：</span>
                  <span>{{ fee.room }}</span>
                </div>
                <div class="fee-info">
                  <span class="label">账期：</span>
                  <span>{{ fee.period }}</span>
                </div>
                <div class="fee-info">
                  <span class="label">应缴：</span>
                  <span class="amount">¥{{ fee.amount.toLocaleString() }}</span>
                </div>
              </div>
              <div class="fee-footer" v-if="fee.status !== 'paid'">
                <span class="due-date">截止日期：{{ fee.dueDate }}</span>
              </div>
            </div>
          </Card>
        </div>

        <div v-else class="fee-list">
          <Card v-for="fee in mockData.fees.utilities" :key="fee.id" :clickable="true">
            <div class="fee-item">
              <div class="fee-header">
                <span class="fee-title">{{ fee.tenant }} - {{ fee.type }}</span>
                <span class="fee-status" :style="{ color: mockData.fees.statusMap[fee.status].color }">
                  {{ mockData.fees.statusMap[fee.status].text }}
                </span>
              </div>
              <div class="fee-body">
                <div class="fee-info">
                  <span class="label">房源：</span>
                  <span>{{ fee.room }}</span>
                </div>
                <div class="fee-info">
                  <span class="label">账期：</span>
                  <span>{{ fee.period }}</span>
                </div>
                <div class="fee-info">
                  <span class="label">读数：</span>
                  <span>{{ fee.reading }}</span>
                </div>
                <div class="fee-info">
                  <span class="label">金额：</span>
                  <span class="amount">¥{{ fee.amount.toLocaleString() }}</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </template>
    </Tabs>

    <div class="fab" @click="showAddBill = true">
      <span>+</span>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Card from '../components/Card.vue'
import Tabs from '../components/Tabs.vue'
import { mockData } from '../data/mock.js'

const showAddBill = ref(false)

const isOverdue = (dueDate) => {
  const due = new Date(dueDate)
  const now = new Date()
  return now > due
}

const getDaysText = (dueDate, status) => {
  if (status === 'paid') return ''
  const due = new Date(dueDate)
  const now = new Date()
  const diff = Math.ceil((due - now) / (1000 * 60 * 60 * 24))
  if (diff < 0) return `已逾期${Math.abs(diff)}天`
  if (diff === 0) return '今天到期'
  return `还剩${diff}天`
}
</script>

<style scoped>
.fees-page {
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

.fee-list {
  display: flex;
  flex-direction: column;
}

.fee-item {
  width: 100%;
}

.fee-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid #f0f0f0;
}

.fee-title {
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.fee-status {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 4px;
  background: rgba(24, 144, 255, 0.1);
}

.fee-body {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 8px;
}

.fee-info {
  display: flex;
  font-size: 13px;
}

.label {
  color: #999;
  min-width: 60px;
}

.amount {
  color: #ff4d4f;
  font-weight: 500;
}

.fee-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 8px;
  border-top: 1px solid #f0f0f0;
  font-size: 12px;
}

.due-date {
  color: #999;
}

.days-left {
  color: #faad14;
  font-weight: 500;
}

.days-left.overdue {
  color: #ff4d4f;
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
  box-shadow: 0 4px 12px rgba(79, 172, 254, 0.4);
  cursor: pointer;
  transition: transform 0.2s;
  z-index: 99;
}

.fab:active {
  transform: scale(0.95);
}
</style>
