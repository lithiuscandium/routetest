import { computed, reactive } from 'vue';
import { currentLocations, merchants, statusFlow, targetAddresses } from './mockData';
const state = reactive({
    currentIndex: 0,
    targetIndex: 0,
    selectedMerchantId: merchants[0].id,
    order: null,
    riderProgress: 0.42
});
const progressByStatus = [0.18, 0.3, 0.48, 0.74, 1];
const selectedMerchant = computed(() => {
    return merchants.find((item) => item.id === state.selectedMerchantId) ?? merchants[0];
});
const activeStatus = computed(() => {
    if (!state.order)
        return statusFlow[3];
    return statusFlow[state.order.statusIndex];
});
function switchCurrentLocation() {
    state.currentIndex = (state.currentIndex + 1) % currentLocations.length;
}
function switchTargetAddress() {
    state.targetIndex = (state.targetIndex + 1) % targetAddresses.length;
}
function selectMerchant(merchantId) {
    state.selectedMerchantId = merchantId;
}
function createOrder(merchantId, itemCount = 1) {
    const merchant = merchants.find((item) => item.id === merchantId);
    if (!merchant)
        return;
    const now = new Date();
    state.order = {
        id: `OD${now.getTime().toString().slice(-6)}`,
        merchantId: merchant.id,
        merchantName: merchant.name,
        itemCount,
        deliveryFee: merchant.deliveryFee,
        etaMinutes: merchant.etaMinutes,
        statusIndex: 0,
        createdAt: now.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
    };
    state.selectedMerchantId = merchant.id;
    state.riderProgress = progressByStatus[0];
}
function quickOrder() {
    createOrder(state.selectedMerchantId, 1);
}
function advanceStatus() {
    if (!state.order)
        return;
    if (state.order.statusIndex < statusFlow.length - 1) {
        state.order.statusIndex += 1;
        state.riderProgress = Math.max(state.riderProgress, progressByStatus[state.order.statusIndex]);
    }
}
function moveRider() {
    state.riderProgress = Math.min(1, Number((state.riderProgress + 0.08).toFixed(2)));
    if (!state.order)
        return;
    if (state.riderProgress >= 0.35 && state.order.statusIndex < 2) {
        state.order.statusIndex = 2;
    }
    if (state.riderProgress >= 0.65 && state.order.statusIndex < 3) {
        state.order.statusIndex = 3;
    }
    if (state.riderProgress >= 1 && state.order.statusIndex < 4) {
        state.order.statusIndex = 4;
    }
}
function resetOrder() {
    state.order = null;
    state.riderProgress = 0.42;
}
export function useDemoStore() {
    return {
        state,
        merchants,
        statusFlow,
        currentLocations,
        targetAddresses,
        selectedMerchant,
        activeStatus,
        switchCurrentLocation,
        switchTargetAddress,
        selectMerchant,
        createOrder,
        quickOrder,
        advanceStatus,
        moveRider,
        resetOrder
    };
}
