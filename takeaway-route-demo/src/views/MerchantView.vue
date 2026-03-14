<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useDemoStore } from '../store'

const store = useDemoStore()
const route = useRoute()
const router = useRouter()
const itemCount = ref(1)

const merchant = computed(() => {
  const merchantId = String(route.params.merchantId ?? '')
  return store.merchants.find((item) => item.id === merchantId) ?? store.selectedMerchant.value
})

watch(
  merchant,
  (value) => {
    store.selectMerchant(value.id)
  },
  { immediate: true }
)

function decCount() {
  if (itemCount.value > 1) itemCount.value -= 1
}

function incCount() {
  if (itemCount.value < 9) itemCount.value += 1
}

function createAndGoRoute() {
  store.createOrder(merchant.value.id, itemCount.value)
  router.push('/route')
}
</script>

<template>
  <section class="view-content">
    <section class="card section">
      <div class="section-title">商家下单</div>
      <h2 class="merchant-title">{{ merchant.name }}</h2>
      <p class="merchant-line">
        ⭐ {{ merchant.rating }} · 月售 {{ merchant.monthlySales }} · 配送费 ¥{{ merchant.deliveryFee }}
      </p>
      <p class="merchant-line">预计送达 {{ merchant.etaMinutes }} 分钟</p>
      <div class="tag-list">
        <span v-for="tag in merchant.tags" :key="tag" class="tag-chip">{{ tag }}</span>
      </div>
    </section>

    <section class="card section">
      <div class="section-title">收货信息</div>
      <div class="address-row">
        <span class="label">当前位置</span>
        <span class="value">{{ store.currentLocations[store.state.currentIndex].label }}</span>
      </div>
      <div class="address-row">
        <span class="label">收货地址</span>
        <span class="value">{{ store.targetAddresses[store.state.targetIndex].label }}</span>
      </div>
      <button class="ghost-btn" type="button" @click="store.switchTargetAddress">切换收货地址</button>
    </section>

    <section class="card section">
      <div class="section-title">下单参数</div>
      <div class="quantity-box">
        <span>份数</span>
        <div class="quantity-action">
          <button type="button" class="count-btn" @click="decCount">-</button>
          <strong>{{ itemCount }}</strong>
          <button type="button" class="count-btn" @click="incCount">+</button>
        </div>
      </div>
      <p class="tip">演示说明：这里是静态 demo，不连接后端，点击确认会创建本地模拟订单。</p>
    </section>

    <section class="action-bar">
      <button class="primary-btn" type="button" @click="createAndGoRoute">确认下单</button>
      <button class="secondary-btn" type="button" @click="router.push('/')">返回首页</button>
    </section>
  </section>
</template>
