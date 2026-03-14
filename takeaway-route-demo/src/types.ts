export type Merchant = {
  id: string
  name: string
  rating: number
  monthlySales: number
  deliveryFee: number
  etaMinutes: number
  tags: string[]
}

export type AddressInfo = {
  id: string
  label: string
}

export type OrderStatus = '已下单' | '商家出餐' | '骑手取餐' | '配送中' | '已送达'

export type DemoOrder = {
  id: string
  merchantId: string
  merchantName: string
  itemCount: number
  deliveryFee: number
  etaMinutes: number
  statusIndex: number
  createdAt: string
}
