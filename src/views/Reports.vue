<template>
  <div class="reports-page">
    <div class="page-header">
      <h1>报表分析</h1>
    </div>

    <div class="report-summary">
      <StatCard
        :icon="'📊'"
        :value="mockData.reports.occupancy.rate + '%'"
        :label="'总体出租率'"
        :icon-bg="'linear-gradient(135deg, #f6ffed 0%, #f9fffa 100%)'"
      />
      <StatCard
        :icon="'💰'"
        :value="'¥' + mockData.reports.revenue.monthly[3].total.toLocaleString()"
        :label="'本月收入'"
        :icon-bg="'linear-gradient(135deg, #fffbe6 0%, #fffce8 100%)'"
      />
    </div>

    <Tabs :tabs="['出租率分析', '收入分析']">
      <template #default="{ activeIndex }">
        <div v-if="activeIndex === 0">
          <Card title="各楼栋出租率">
            <div class="building-occupancy">
              <div
                v-for="building in mockData.reports.occupancy.byBuilding"
                :key="building.name"
                class="building-item"
              >
                <div class="building-header">
                  <span class="building-name">{{ building.name }}</span>
                  <span class="building-rate">{{ building.rate }}%</span>
                </div>
                <div class="building-bar">
                  <div
                    class="bar-fill"
                    :style="{ width: building.rate + '%', background: getBarColor(building.rate) }"
                  ></div>
                </div>
                <div class="building-detail">
                  <span>已租 {{ building.rented }}/{{ building.total }}</span>
                  <span>空闲 {{ building.total - building.rented }}</span>
                </div>
              </div>
            </div>
          </Card>

          <Card title="资产概览">
            <div class="asset-overview">
              <div class="overview-item">
                <span class="overview-value">{{ mockData.reports.occupancy.total }}</span>
                <span class="overview-label">资产总数</span>
              </div>
              <div class="overview-item">
                <span class="overview-value rented">{{ mockData.reports.occupancy.rented }}</span>
                <span class="overview-label">已租</span>
              </div>
              <div class="overview-item">
                <span class="overview-value idle">{{ mockData.reports.occupancy.idle }}</span>
                <span class="overview-label">空闲</span>
              </div>
            </div>
          </Card>
        </div>

        <div v-else>
          <Card title="月度收入趋势">
            <div class="revenue-chart">
              <div class="chart-legend">
                <span class="legend-item rent">🔵 租金</span>
                <span class="legend-item property">🟢 物业费</span>
                <span class="legend-item utilities">🟡 水电费</span>
              </div>
              <div class="chart-bars">
                <div
                  v-for="item in mockData.reports.revenue.monthly"
                  :key="item.month"
                  class="chart-month"
                >
                  <div class="month-label">{{ item.month }}</div>
                  <div class="bars-container">
                    <div
                      class="bar rent-bar"
                      :style="{ height: (item.rent / 150000 * 100) + '%' }"
                    ></div>
                    <div
                      class="bar property-bar"
                      :style="{ height: (item.property / 150000 * 100) + '%' }"
                    ></div>
                    <div
                      class="bar utilities-bar"
                      :style="{ height: (item.utilities / 150000 * 100) + '%' }"
                    ></div>
                  </div>
                  <div class="month-total">¥{{ (item.total / 10000).toFixed(1) }}万</div>
                </div>
              </div>
            </div>
          </Card>

          <Card title="费用收缴情况">
            <div class="collection-info">
              <div class="collection-rate">
                <div class="rate-label">本月收缴率</div>
                <div class="rate-value">{{ mockData.reports.revenue.collectionRate }}%</div>
              </div>
              <div class="collection-breakdown">
                <div class="breakdown-item">
                  <span class="breakdown-label">应收</span>
                  <span class="breakdown-value">¥138,500</span>
                </div>
                <div class="breakdown-item">
                  <span class="breakdown-label">实收</span>
                  <span class="breakdown-value">¥130,900</span>
                </div>
                <div class="breakdown-item">
                  <span class="breakdown-label">欠费</span>
                  <span class="breakdown-value outstanding">¥7,600</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </template>
    </Tabs>
  </div>
</template>

<script setup>
import StatCard from '../components/StatCard.vue'
import Card from '../components/Card.vue'
import Tabs from '../components/Tabs.vue'
import { mockData } from '../data/mock.js'

const getBarColor = (rate) => {
  if (rate >= 95) return '#52c41a'
  if (rate >= 90) return '#faad14'
  return '#ff4d4f'
}
</script>

<style scoped>
.reports-page {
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

.report-summary {
  padding: 16px;
}

.building-occupancy {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.building-item {
  margin-bottom: 8px;
}

.building-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 6px;
}

.building-name {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.building-rate {
  font-size: 16px;
  font-weight: 600;
  color: #1890ff;
}

.building-bar {
  height: 20px;
  background: #f0f0f0;
  border-radius: 10px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  border-radius: 10px;
  transition: width 0.3s;
}

.building-detail {
  display: flex;
  justify-content: space-between;
  margin-top: 6px;
  font-size: 12px;
  color: #999;
}

.asset-overview {
  display: flex;
  justify-content: space-around;
  padding: 8px 0;
}

.overview-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.overview-value {
  font-size: 28px;
  font-weight: bold;
  color: #333;
}

.overview-value.rented {
  color: #52c41a;
}

.overview-value.idle {
  color: #999;
}

.overview-label {
  font-size: 13px;
  color: #999;
}

.revenue-chart {
  padding: 8px 0;
}

.chart-legend {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-bottom: 20px;
}

.legend-item {
  font-size: 12px;
  color: #666;
}

.chart-bars {
  display: flex;
  justify-content: space-between;
  padding: 20px 8px;
}

.chart-month {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
}

.month-label {
  font-size: 12px;
  color: #666;
  margin-bottom: 8px;
}

.bars-container {
  display: flex;
  gap: 4px;
  align-items: flex-end;
  height: 120px;
}

.bar {
  width: 12px;
  border-radius: 4px 4px 0 0;
  min-height: 4px;
}

.rent-bar {
  background: #1890ff;
}

.property-bar {
  background: #52c41a;
}

.utilities-bar {
  background: #faad14;
}

.month-total {
  font-size: 12px;
  color: #666;
  margin-top: 8px;
  font-weight: 500;
}

.collection-info {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.collection-rate {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background: #1890ff;
  border-radius: 8px;
  color: #fff;
}

.rate-label {
  font-size: 14px;
}

.rate-value {
  font-size: 28px;
  font-weight: bold;
}

.collection-breakdown {
  display: flex;
  justify-content: space-around;
}

.breakdown-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.breakdown-label {
  font-size: 12px;
  color: #999;
}

.breakdown-value {
  font-size: 16px;
  font-weight: 500;
  color: #333;
}

.breakdown-value.outstanding {
  color: #ff4d4f;
}
</style>
