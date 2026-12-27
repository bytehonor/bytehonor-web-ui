<template>
  <div class="h-12">
    <div class="text-left text-xl font-semibold">
      {{ asset.name || "name" }}
    </div>
    <div class="text-left text-sm font-medium">
      {{ asset.symbol || "symbol" }}
      <span v-if="asset.kind == 'share'">
        · {{ asset.weight_label }} · {{ asset.market_value }}亿
      </span>
      <span v-else>
        · {{ asset.kind_label || "kind" }}
      </span>
    </div>
  </div>
</template>

<script lang="ts">
// 20260723

export default {
  name: "AssetHeader",
  components: {
  },
  props: {
    asset: {
      type: Object,
      default: function () {
        return {}
      },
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
