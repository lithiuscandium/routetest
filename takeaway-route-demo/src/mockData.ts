import type { AddressInfo, Merchant, OrderStatus } from './types'

export const statusFlow: OrderStatus[] = ['已下单', '商家出餐', '骑手取餐', '配送中', '已送达']

export const currentLocations: AddressInfo[] = [
  { id: 'c1', label: '科技园地铁站 A 出口' },
  { id: 'c2', label: '创新大厦 1 层前台' },
  { id: 'c3', label: '南山书城公交站' }
]

export const targetAddresses: AddressInfo[] = [
  { id: 't1', label: '星河公寓 2 栋 1008' },
  { id: 't2', label: '金地广场 5 栋 1602' },
  { id: 't3', label: '海岸城北区 3 栋 902' }
]

export const merchants: Merchant[] = [
  {
    id: 'm1',
    name: '轻食能量碗',
    rating: 4.8,
    monthlySales: 1320,
    deliveryFee: 3,
    etaMinutes: 22,
    tags: ['低脂', '轻食']
  },
  {
    id: 'm2',
    name: '老街牛肉粉',
    rating: 4.6,
    monthlySales: 2480,
    deliveryFee: 4,
    etaMinutes: 28,
    tags: ['招牌汤粉', '热销']
  },
  {
    id: 'm3',
    name: '鲜炙鸡排饭',
    rating: 4.7,
    monthlySales: 1765,
    deliveryFee: 2,
    etaMinutes: 19,
    tags: ['爆款', '米饭']
  }
]
