<template>
  <div class="tab-bar">
    <router-link v-for="tab in mainTabs" :key="tab.name" :to="tab.path" class="tab-item">
      <span class="tab-icon">{{ tab.icon }}</span>
      <span class="tab-label">{{ tab.label }}</span>
    </router-link>
    <div class="tab-item" @click="showMoreMenu = !showMoreMenu" :class="{ active: isMoreActive }">
      <span class="tab-icon">{{ moreTab.icon }}</span>
      <span class="tab-label">{{ moreTab.label }}</span>
    </div>
  </div>

  <div class="more-menu" v-if="showMoreMenu" @click="showMoreMenu = false">
    <div class="menu-content" @click.stop>
      <div class="menu-header">
        <span class="menu-title">更多功能</span>
        <span class="menu-close" @click="showMoreMenu = false">×</span>
      </div>
      <div class="menu-grid">
        <div
          v-for="item in moreItems"
          :key="item.name"
          class="menu-item"
          @click="$router.push(item.path); showMoreMenu = false"
        >
          <span class="menu-icon">{{ item.icon }}</span>
          <span class="menu-label">{{ item.label }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const showMoreMenu = ref(false)

const mainTabs = [
  { name: 'home', path: '/', label: '首页', icon: '🏠' },
  { name: 'assets', path: '/assets', label: '资产', icon: '🏢' },
  { name: 'contracts', path: '/contracts', label: '合同', icon: '📄' },
  { name: 'fees', path: '/fees', label: '费用', icon: '💰' }
]

const moreTab = { name: 'more', path: '/parking', label: '更多', icon: '📋' }

const moreItems = [
  { name: 'parking', path: '/parking', label: '停车管理', icon: '🚗' },
  { name: 'monitoring', path: '/monitoring', label: '监控管理', icon: '📹' },
  { name: 'inspection', path: '/inspection', label: '巡检管理', icon: '🔍' },
  { name: 'maintenance', path: '/maintenance', label: '维修管理', icon: '🔧' },
  { name: 'renovation', path: '/renovation', label: '装修管理', icon: '🏗️' },
  { name: 'reports', path: '/reports', label: '报表分析', icon: '📊' }
]

const isMoreActive = computed(() => {
  return moreItems.some(item => route.path === item.path)
})
</script>

<style scoped>
.tab-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-top: 1px solid rgba(0, 0, 0, 0.06);
  padding-bottom: env(safe-area-inset-bottom);
  z-index: 100;
}

.tab-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 8px 0;
  color: #8c8c8c;
  cursor: pointer;
  transition: color 0.3s;
}

.tab-item.router-link-active,
.tab-item.active {
  color: #1890ff;
}

.tab-icon {
  font-size: 22px;
  margin-bottom: 2px;
}

.tab-label {
  font-size: 11px;
  font-weight: 500;
}

.more-menu {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 200;
  display: flex;
  align-items: flex-end;
}

.menu-content {
  width: 100%;
  background: #fff;
  border-radius: 20px 20px 0 0;
  padding: 20px 16px;
  padding-bottom: calc(20px + env(safe-area-inset-bottom));
  animation: slideUp 0.3s ease-out;
}

@keyframes slideUp {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

.menu-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.menu-title {
  font-size: 16px;
  font-weight: 600;
  color: #262626;
}

.menu-close {
  font-size: 28px;
  color: #8c8c8c;
  cursor: pointer;
  padding: 0 8px;
}

.menu-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.menu-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 12px;
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.2s;
}

.menu-item:active {
  background: #f5f5f5;
}

.menu-icon {
  font-size: 32px;
}

.menu-label {
  font-size: 12px;
  color: #595959;
}
</style>
