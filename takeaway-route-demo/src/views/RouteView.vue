<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import RoutePanel from '../components/RoutePanel.vue'
import { useDemoStore } from '../store'

const router = useRouter()
const store = useDemoStore()

const currentStatus = computed(() => {
  if (!store.state.order) return '暂无订单'
  return store.statusFlow[store.state.order.statusIndex]
})

const progressLabel = computed(() => `${Math.round(store.state.riderProgress * 100)}%`)

function ensureOrder() {
  if (!store.state.order) {
    store.quickOrder()
  }
}

function goMerchantForCurrent() {
  const merchantId = store.state.order?.merchantId ?? store.state.selectedMerchantId
  router.push(`/merchant/${merchantId}`)
}
</script>

<template>
  <section class="view-content">
    <section class="card section">
      <div class="section-title">路线与配送状态</div>
      <p class="tip">
        当前订单：
        <strong v-if="store.state.order">
          {{ store.state.order.id }}（{{ store.state.order.merchantName }}）
        </strong>
        <strong v-else>未创建，点击“生成测试订单”即可体验</strong>
      </p>
      <button v-if="!store.state.order" class="primary-btn full" type="button" @click="ensureOrder">
        生成测试订单
      </button>
    </section>

    <section class="card">
      <RoutePanel :rider-progress="store.state.riderProgress" />
      <div class="route-meta">
        <span>骑手进度：{{ progressLabel }}</span>
        <span>订单状态：{{ currentStatus }}</span>
      </div>
      <div class="route-actions">
        <button class="secondary-btn small" type="button" @click="store.moveRider">骑手前进</button>
        <button class="secondary-btn small" type="button" @click="store.advanceStatus">推进状态</button>
        <button class="secondary-btn small danger" type="button" @click="store.resetOrder">重置订单</button>
      </div>
    </section>

    <section class="card status-card">
      <div class="section-title">订单状态流转</div>
      <div class="steps">
        <div
          v-for="(step, index) in store.statusFlow"
          :key="step"
          class="step"
          :class="{
            done: store.state.order ? index < store.state.order.statusIndex : false,
            active: store.state.order ? step === store.statusFlow[store.state.order.statusIndex] : false
          }"
        >
          <span class="step-dot"></span>
          <span class="step-text">{{ step }}</span>
        </div>
      </div>
    </section>

    <section class="action-bar">
      <button class="primary-btn" type="button" @click="goMerchantForCurrent">回到下单页</button>
      <button class="secondary-btn" type="button" @click="router.push('/')">返回首页</button>
    </section>
  </section>
</template>
