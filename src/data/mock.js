export const mockData = {
  dashboard: {
    overview: [
      { icon: '🏢', value: '128', label: '资产总数', iconBg: 'linear-gradient(135deg, #e8f4ff 0%, #f0f7ff 100%)' },
      { icon: '📄', value: '86', label: '在租合同', iconBg: 'linear-gradient(135deg, #fff0f6 0%, #fff5f8 100%)' },
      { icon: '💰', value: '92.5万', label: '本月收入', iconBg: 'linear-gradient(135deg, #fffbe6 0%, #fffce8 100%)' },
      { icon: '⚡', value: '95.8%', label: '出租率', iconBg: 'linear-gradient(135deg, #f6ffed 0%, #f9fffa 100%)' }
    ],
    notices: [
      { id: 1, title: '合同到期提醒', content: 'A栋301室合同将于30天后到期', time: '2小时前', type: 'warning' },
      { id: 2, title: '欠费催缴', content: 'B栋205室物业费已逾期15天', time: '5小时前', type: 'danger' },
      { id: 3, title: '报修处理', content: 'C栋102室空调维修已完成', time: '1天前', type: 'success' },
      { id: 4, title: '巡检报告', content: '今日园区巡检已完成，发现2处异常', time: '1天前', type: 'info' }
    ]
  },

  assets: {
    buildings: [
      { id: 1, name: 'A栋', floors: 12, totalArea: '15000㎡', rentedArea: '13800㎡', status: 'normal' },
      { id: 2, name: 'B栋', floors: 8, totalArea: '9800㎡', rentedArea: '9200㎡', status: 'normal' },
      { id: 3, name: 'C栋', floors: 6, totalArea: '6500㎡', rentedArea: '5800㎡', status: 'maintenance' },
      { id: 4, name: 'D栋', floors: 10, totalArea: '12000㎡', rentedArea: '11500㎡', status: 'normal' }
    ],
    rooms: [
      { id: 1, building: 'A栋', room: 'A301', area: '120㎡', type: '办公室', status: 'rented', tenant: '某某科技有限公司' },
      { id: 2, building: 'A栋', room: 'A302', area: '85㎡', type: '办公室', status: 'idle', tenant: '-' },
      { id: 3, building: 'B栋', room: 'B205', area: '200㎡', type: '商铺', status: 'rented', tenant: '某某餐饮店' },
      { id: 4, building: 'B栋', room: 'B206', area: '150㎡', type: '商铺', status: 'rented', tenant: '某某便利店' },
      { id: 5, building: 'C栋', room: 'C102', area: '300㎡', type: '厂房', status: 'maintenance', tenant: '-' },
      { id: 6, building: 'D栋', room: 'D501', area: '180㎡', type: '办公室', status: 'rented', tenant: '某某设计工作室' }
    ]
  },

  contracts: {
    list: [
      { id: 'HT202403001', tenant: '某某科技有限公司', room: 'A301', area: '120㎡', startDate: '2024-01-01', endDate: '2024-12-31', rent: '4800元/月', status: 'active' },
      { id: 'HT202403002', tenant: '某某餐饮店', room: 'B205', area: '200㎡', startDate: '2024-03-01', endDate: '2025-02-28', rent: '8000元/月', status: 'active' },
      { id: 'HT202403003', tenant: '某某设计工作室', room: 'D501', area: '180㎡', startDate: '2024-02-15', endDate: '2025-02-14', rent: '7200元/月', status: 'active' },
      { id: 'HT202402001', tenant: '某某便利店', room: 'B206', area: '150㎡', startDate: '2023-06-01', endDate: '2024-05-31', rent: '6000元/月', status: 'expiring' },
      { id: 'HT202401005', tenant: '某物流公司', room: 'A205', area: '350㎡', startDate: '2024-01-01', endDate: '2024-04-30', rent: '14000元/月', status: 'pending' }
    ],
    statusMap: {
      active: { text: '执行中', color: '#52c41a' },
      pending: { text: '待审核', color: '#faad14' },
      expiring: { text: '即将到期', color: '#ff4d4f' },
      terminated: { text: '已终止', color: '#999' }
    }
  },

  fees: {
    rent: [
      { id: 1, tenant: '某某科技有限公司', room: 'A301', period: '2024-04', amount: 4800, paidAmount: 4800, status: 'paid', dueDate: '2024-04-05' },
      { id: 2, tenant: '某某餐饮店', room: 'B205', period: '2024-04', amount: 8000, paidAmount: 0, status: 'unpaid', dueDate: '2024-04-05' },
      { id: 3, tenant: '某某设计工作室', room: 'D501', period: '2024-04', amount: 7200, paidAmount: 7200, status: 'paid', dueDate: '2024-04-05' },
      { id: 4, tenant: '某某便利店', room: 'B206', period: '2024-04', amount: 6000, paidAmount: 3000, status: 'partial', dueDate: '2024-04-05' }
    ],
    property: [
      { id: 1, tenant: '某某科技有限公司', room: 'A301', period: '2024-04', amount: 600, paidAmount: 600, status: 'paid', dueDate: '2024-04-10' },
      { id: 2, tenant: '某某餐饮店', room: 'B205', period: '2024-04', amount: 1000, paidAmount: 0, status: 'unpaid', dueDate: '2024-04-10' },
      { id: 3, tenant: '某某设计工作室', room: 'D501', period: '2024-04', amount: 900, paidAmount: 900, status: 'paid', dueDate: '2024-04-10' }
    ],
    utilities: [
      { id: 1, tenant: '某某科技有限公司', room: 'A301', type: '电费', period: '2024-03', reading: 1850, amount: 925, status: 'paid' },
      { id: 2, tenant: '某某餐饮店', room: 'B205', type: '电费', period: '2024-03', reading: 3200, amount: 1600, status: 'paid' },
      { id: 3, tenant: '某某设计工作室', room: 'D501', type: '水费', period: '2024-03', reading: 45, amount: 135, status: 'unpaid' }
    ],
    statusMap: {
      paid: { text: '已支付', color: '#52c41a' },
      unpaid: { text: '未支付', color: '#ff4d4f' },
      partial: { text: '部分支付', color: '#faad14' }
    }
  },

  parking: {
    spaces: [
      { id: 'P-A-001', zone: 'A区', type: '月租', status: 'occupied', owner: '某某科技有限公司' },
      { id: 'P-A-002', zone: 'A区', type: '月租', status: 'idle', owner: '-' },
      { id: 'P-A-003', zone: 'A区', type: '临时', status: 'idle', owner: '-' },
      { id: 'P-B-001', zone: 'B区', type: '月租', status: 'occupied', owner: '某某餐饮店' },
      { id: 'P-B-002', zone: 'B区', type: '临时', status: 'occupied', owner: '临时车辆' }
    ],
    records: [
      { id: 1, plate: '鄂A·12345', space: 'P-A-001', type: '月租', entryTime: '2024-04-23 08:30', exitTime: '2024-04-23 18:00', fee: 0 },
      { id: 2, plate: '鄂A·67890', space: 'P-A-003', type: '临时', entryTime: '2024-04-23 09:15', exitTime: '2024-04-23 11:00', fee: 10 },
      { id: 3, plate: '鄂A·11111', space: 'P-B-002', type: '临时', entryTime: '2024-04-23 10:00', exitTime: null, fee: 0 }
    ]
  },

  monitoring: {
    cameras: [
      { id: 'CAM-001', name: 'A栋大堂', zone: 'A栋', status: 'online', lastActive: '刚刚' },
      { id: 'CAM-002', name: 'B栋入口', zone: 'B栋', status: 'online', lastActive: '刚刚' },
      { id: 'CAM-003', name: '园区大门', zone: '园区', status: 'online', lastActive: '1分钟前' },
      { id: 'CAM-004', name: '地下车库A区', zone: '车库', status: 'offline', lastActive: '2小时前' },
      { id: 'CAM-005', name: 'C栋走廊', zone: 'C栋', status: 'online', lastActive: '5分钟前' }
    ]
  },

  inspection: {
    plans: [
      { id: 1, name: '每日安全巡检', type: 'daily', frequency: '每天', lastDate: '2024-04-23', nextDate: '2024-04-24', status: 'completed' },
      { id: 2, name: '设备维护巡检', type: 'weekly', frequency: '每周一', lastDate: '2024-04-15', nextDate: '2024-04-22', status: 'pending' },
      { id: 3, name: '消防安全检查', type: 'monthly', frequency: '每月1号', lastDate: '2024-04-01', nextDate: '2024-05-01', status: 'completed' }
    ],
    records: [
      { id: 1, inspector: '张三', date: '2024-04-23 09:00', area: 'A栋', status: 'normal', issues: 0 },
      { id: 2, inspector: '李四', date: '2024-04-23 10:30', area: 'B栋', status: 'abnormal', issues: 1, issue: 'B栋2楼消防通道有杂物堆积' },
      { id: 3, inspector: '王五', date: '2024-04-22 15:00', area: 'C栋', status: 'normal', issues: 0 }
    ]
  },

  maintenance: {
    requests: [
      { id: 'WX-20240423-001', type: '空调', location: 'C栋102室', reporter: '租户', priority: 'high', status: 'pending', createTime: '2024-04-23 09:00' },
      { id: 'WX-20240422-005', type: '照明', location: 'B栋3楼走廊', reporter: '巡检员', priority: 'medium', status: 'in_progress', createTime: '2024-04-22 14:30' },
      { id: 'WX-20240421-003', type: '水管', location: 'A栋205室', reporter: '租户', priority: 'high', status: 'completed', createTime: '2024-04-21 16:00', completeTime: '2024-04-22 10:00' },
      { id: 'WX-20240420-002', type: '电梯', location: 'D栋电梯', reporter: '物业', priority: 'low', status: 'completed', createTime: '2024-04-20 09:00', completeTime: '2024-04-20 15:00' }
    ],
    statusMap: {
      pending: { text: '待处理', color: '#ff4d4f' },
      in_progress: { text: '处理中', color: '#1890ff' },
      completed: { text: '已完成', color: '#52c41a' }
    },
    priorityMap: {
      high: { text: '紧急', color: '#ff4d4f' },
      medium: { text: '一般', color: '#faad14' },
      low: { text: '低', color: '#52c41a' }
    }
  },

  renovation: {
    applications: [
      { id: 'ZX-20240401-001', tenant: '某某科技有限公司', room: 'A302', type: '办公室装修', startDate: '2024-04-01', endDate: '2024-04-30', deposit: 5000, status: 'approved' },
      { id: 'ZX-20240415-002', tenant: '某某餐饮店', room: 'B205', type: '餐饮店改造', startDate: '2024-04-15', endDate: '2024-05-15', deposit: 8000, status: 'in_progress' },
      { id: 'ZX-20240420-003', tenant: '新租户', room: 'D501', type: '毛坯装修', startDate: '2024-04-20', endDate: '2024-05-20', deposit: 6000, status: 'pending' }
    ],
    statusMap: {
      pending: { text: '待审核', color: '#faad14' },
      approved: { text: '已通过', color: '#52c41a' },
      in_progress: { text: '装修中', color: '#1890ff' },
      completed: { text: '已完成', color: '#999' }
    }
  },

  reports: {
    occupancy: {
      total: 128,
      rented: 122,
      idle: 6,
      rate: 95.3,
      byBuilding: [
        { name: 'A栋', total: 40, rented: 38, rate: 95 },
        { name: 'B栋', total: 35, rented: 34, rate: 97.1 },
        { name: 'C栋', total: 25, rented: 22, rate: 88 },
        { name: 'D栋', total: 28, rented: 28, rate: 100 }
      ]
    },
    revenue: {
      monthly: [
        { month: '1月', rent: 85000, property: 12000, utilities: 25000, total: 122000 },
        { month: '2月', rent: 88000, property: 12000, utilities: 23000, total: 123000 },
        { month: '3月', rent: 90000, property: 12500, utilities: 28000, total: 130500 },
        { month: '4月', rent: 92500, property: 12500, utilities: 26000, total: 131000 }
      ],
      collectionRate: 94.5
    }
  }
}
