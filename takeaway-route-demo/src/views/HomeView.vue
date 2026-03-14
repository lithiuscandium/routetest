<script setup lang="ts">
import { useRouter } from 'vue-router'
import RoutePanel from '../components/RoutePanel.vue'
import { useDemoStore } from '../store'

const router = useRouter()
const store = useDemoStore()

function goMerchant(merchantId: string) {
  store.selectMerchant(merchantId)
  router.push(`/merchant/${merchantId}`)
}

function quickOrderAndGoRoute() {
  store.quickOrder()
  router.push('/route')
}

function goRoute() {
  router.push('/route')
}
</script>

<template>
  <section class="view-content">
    <section class="card hero">
      <p class="kicker">Takeaway Demo</p>
      <h1>外卖配送 demo</h1>
      <p class="subtitle">下单与配送路线演示</p>
    </section>

    <section class="card address-card">
      <div class="section-title">收货地址</div>
      <div class="address-row">
        <span class="label">当前位置</span>
        <span class="value">{{ store.currentLocations[store.state.currentIndex].label }}</span>
      </div>
      <div class="address-row">
        <span class="label">收货地址</span>
        <span class="value">{{ store.targetAddresses[store.state.targetIndex].label }}</span>
      </div>
      <div class="address-actions">
        <button class="ghost-btn" type="button" @click="store.switchCurrentLocation">切换定位</button>
        <button class="ghost-btn" type="button" @click="store.switchTargetAddress">切换地址</button>
      </div>
    </section>

    <section class="card merchant-card">
      <div class="section-title">商家列表</div>
      <ul class="merchant-list">
        <li
          v-for="merchant in store.merchants"
          :key="merchant.id"
          class="merchant-item"
          :class="{ selected: store.state.selectedMerchantId === merchant.id }"
        >
          <div class="merchant-meta">
            <h3>{{ merchant.name }}</h3>
            <p>
              ⭐ {{ merchant.rating }} · 月售 {{ merchant.monthlySales }} · 配送费 ¥{{ merchant.deliveryFee }}
            </p>
            <p class="eta">预计送达：{{ merchant.etaMinutes }} 分钟</p>
          </div>
          <div class="merchant-buttons">
            <button class="secondary-btn small" type="button" @click="store.selectMerchant(merchant.id)">
              选中
            </button>
            <button class="order-btn" type="button" @click="goMerchant(merchant.id)">去下单</button>
          </div>
        </li>
      </ul>
    </section>

    <section class="card">
      <RoutePanel :rider-progress="store.state.riderProgress" />
    </section>

    <section class="card status-card">
      <div class="section-title">订单状态</div>
      <div class="status-head">
        <span>当前：{{ store.activeStatus.value }}</span>
        <span v-if="store.state.order">订单号：{{ store.state.order.id }}</span>
        <span v-else>未创建订单</span>
      </div>
      <div class="steps">
        <div
          v-for="(step, index) in store.statusFlow"
          :key="step"
          class="step"
          :class="{
            done: store.state.order ? index < store.state.order.statusIndex : index < 3,
            active: step === store.activeStatus.value
          }"
        >
          <span class="step-dot"></span>
          <span class="step-text">{{ step }}</span>
        </div>
      </div>
    </section>

    <section class="action-bar">
      <button class="primary-btn" type="button" @click="quickOrderAndGoRoute">立即下单</button>
      <button class="secondary-btn" type="button" @click="goRoute">查看路线</button>
    </section>
  </section>
</template>
