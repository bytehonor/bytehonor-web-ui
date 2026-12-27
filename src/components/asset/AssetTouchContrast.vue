<template>
  <div class="rounded-md border border-slate-200 bg-slate-50 p-2 text-xs">
    <div class="grid grid-cols-2 items-center pb-1 truncate">
      <div class="text-left text-slate-400">触发 → 现价</div>
      <div class="text-right font-semibold">
        {{ contrast.touch_price }} → <span :class="followTextClass">{{ contrast.mark_price }}</span>
      </div>
    </div>
    <div class="flex justify-between items-center pb-1">
      <div class="text-slate-400">涨跌</div>
      <div class="font-semibold" :class="followTextClass">{{ changeText }}</div>
    </div>
    <div class="flex justify-between items-center pb-1">
      <div class="text-slate-400">时长</div>
      <div class="font-semibold">{{ durationText }}</div>
    </div>
    <div class="flex justify-between items-center">
      <div class="text-slate-400">触发时刻</div>
      <div class="font-semibold">{{ formatTouchTime(contrast.touch_at) }}</div>
    </div>
  </div>
</template>

<script lang="ts">
import { formatDateTime } from "../../utils/format";
export default {
  name: "AssetTouchContrast",
  components: {
  },
  props: {
    contrast: {
      type: Object as () => Record<string, any>,
      default: function () {
        return {};
      }
    },
  },
  computed: {
    followTextClass() {
      let move = this.contrast.move || 0;
      if (move > 0) {
        return "profit-text";
      }
      if (move < 0) {
        return "loss-text";
      }
      return "text-slate-500";
    },
    changeText() {
      let change = this.contrast.change;
      let percent = this.contrast.percent;
      if (change == null && percent == null) {
        return "—";
      }
      let left = change != null ? change : "—";
      let right = percent != null ? percent + "%" : "—";
      return left + ",  " + right;
    },
    durationText() {
      let duration = this.contrast.duration;
      if (duration == null) {
        return "—";
      }
      return duration;
    },
  },
  data() {
    return {
    };
  },
  created() {
  },
  methods: {
    formatTouchTime(value: unknown) {
      return formatDateTime(value);
    },
  },
};
</script>
<style scoped></style>
