<template>
  <div class="text-center">
    <span class="px-4 py-0.5 text-xs font-medium rounded-3xl text-center animate-pulse" :class="sideClass">
      <slot>{{ side }}</slot>
    </span>

  </div>
</template>

<script lang="ts">
export default {
  name: "AssetTradeSideTag",
  components: {
  },
  props: {
    side: {
      type: String,
      default: "",
    },
  },
  computed: {
    sideClass() {
      let side = this.side;
      if (side == "buy") {
        return "buy-text-bg";
      }
      if (side == "sell") {
        return "sell-text-bg";
      }
      return "non-text-bg";
    }
  },
  data() {
    return {
      show: false,
    };
  },
  created() {
  },
  methods: {
  },
};
</script>
<style scoped></style>
