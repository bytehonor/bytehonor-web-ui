<template>
  <div>
    <ByteSelector placeholder="请选择方向" :options="options" @change="onOptionChange" />
  </div>
</template>

<script lang="ts">
import ByteSelector from "../element/ByteSelector.vue";
export default {
  name: "AssetSideSelector",
  emits: ['change'],
  components: { ByteSelector },
  props: {
  },
  computed: {
  },
  data() {
    return {
      options: [
        { key: "bullish", label: "看涨方向" },
        { key: "bearish", label: "看跌方向" },
      ],
    };
  },
  created() {
  },
  methods: {
    onOptionChange(key) {
      this.$emit("change", key);
    },
  },
};
</script>
<style scoped></style>
