<template>
  <div class="h-12 flex justify-between items-center">
    <div class="h-full flex flex-col justify-between">
      <div class="text-base font-semibold">
        {{ item.name }}
      </div>
      <div class="text-sm font-medium text-slate-400 text-left">
        {{ item.symbol }}
      </div>
    </div>
    <div class="h-full flex flex-col justify-center text-right text-xs text-slate-500" v-if="beShare">
      <div>{{ item.weight_label }}</div>
      <!-- <div>{{ item.market_value }}亿</div> -->
    </div>
    <div class="text-center text-xs font-medium">
      <span class="px-3 py-1 rounded-3xl text-center" :class="sideClass">
        {{ side == "bullish" ? "看涨" : "看跌" }}
      </span>
    </div>
  </div>
</template>

<script lang="ts">
export default {
  name: "AssetProfileHeader",
  components: {
  },
  props: {
    item: {
      type: Object,
      default: function () {
        return {};
      },
    },
    side: {
      type: String,
      default: "",
    },
  },
  computed: {
    sideClass() {
      let side = this.side;
      if (side == "bullish") {
        return "bullish-text-bg";
      }
      if (side == "bearish") {
        return "bearish-text-bg";
      }
      return "non-text-bg";
    },
    beShare() {
      let kind = this.item.kind;
      return "share" == kind;
    },
  },
  data() {
    return {
    };
  },
  created() {
  },
  methods: {
  },
};
</script>
<style scoped></style>
