<script setup lang="ts">
import { computed } from 'vue'

type Point = {
  x: number
  y: number
}

const props = withDefaults(
  defineProps<{
    riderProgress?: number
  }>(),
  {
    riderProgress: 0.5
  }
)

const merchantPoint: Point = { x: 20, y: 20 }
const userPoint: Point = { x: 84, y: 78 }

function clampProgress(progress: number) {
  if (progress < 0) return 0
  if (progress > 1) return 1
  return progress
}

function riderPosition(progress: number): Point {
  const p = clampProgress(progress)
  return {
    x: merchantPoint.x + (userPoint.x - merchantPoint.x) * p,
    y: merchantPoint.y + (userPoint.y - merchantPoint.y) * p
  }
}

const riderPoint = computed(() => riderPosition(props.riderProgress))
</script>

<template>
  <div class="route-card">
    <div class="section-title">路线演示</div>
    <div class="map-board">
      <svg viewBox="0 0 100 100" class="route-svg" aria-label="模拟配送路线">
        <polyline points="20,20 35,32 48,42 66,56 84,78" />
      </svg>

      <div class="node merchant" style="left: 20%; top: 20%">
        <span class="dot"></span>
        <span class="tag">商家</span>
      </div>

      <div class="node rider" :style="{ left: `${riderPoint.x}%`, top: `${riderPoint.y}%` }">
        <span class="dot pulse"></span>
        <span class="tag">骑手</span>
      </div>

      <div class="node user" style="left: 84%; top: 78%">
        <span class="dot"></span>
        <span class="tag">用户</span>
      </div>
    </div>
    <div class="legend">
      <span><i class="legend-dot merchant"></i>商家位置</span>
      <span><i class="legend-dot rider"></i>骑手当前位置</span>
      <span><i class="legend-dot user"></i>用户收货位置</span>
    </div>
  </div>
</template>
