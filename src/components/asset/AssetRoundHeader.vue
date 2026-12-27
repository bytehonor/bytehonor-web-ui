<template>
  <div class="flex items-center justify-center pb-2">
    <div class="grid size-24 items-center justify-center rounded-full bg-black">
      <div class="font-bold text-white text-2xl uppercase">{{symbol}}</div>
    </div>
  </div>
</template>

<script lang="ts">
export default {
  name: "AssetRoundHeader",
  components: {
  },
  props: {
    symbol: {
      type: String,
      default: "coin"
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
