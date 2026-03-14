<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useDemoStore } from './store'

const route = useRoute()
const store = useDemoStore()

const tabMerchantPath = computed(() => {
  const merchantId = store.state.order?.merchantId ?? store.state.selectedMerchantId
  return `/merchant/${merchantId}`
})
</script>

<template>
  <div class="page">
    <main class="phone-shell">
      <router-view />

      <nav class="tab-bar">
        <RouterLink to="/" class="tab-link" :class="{ active: route.path === '/' }">首页</RouterLink>
        <RouterLink to="/route" class="tab-link" :class="{ active: route.path === '/route' }">
          路线
        </RouterLink>
        <RouterLink
          :to="tabMerchantPath"
          class="tab-link"
          :class="{ active: route.path.startsWith('/merchant/') }"
        >
          下单
        </RouterLink>
      </nav>
    </main>
  </div>
</template>
