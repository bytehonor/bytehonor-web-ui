<template>
  <div>
    <ByteCheckbox :values="values" :options="options" :subject="subject" :css="css" @change="emitChange" />
  </div>
</template>

<script lang="ts">
import type { PropType } from "vue";
import ByteCheckbox from "../element/ByteCheckbox.vue";
export default {
  name: "AssetSideCheckbox",
  components: { ByteCheckbox },
  emits: ['change'],
  props: {
    values: { // 初始化选中的
      type: Array as PropType<any[]>,
      default: function () {
        return [];
      },
    },
  },
  data() {
    return {
      subject: "方向",
      css: "grid-cols-3 h-8",
      options: [
        { key: "bullish", label: "看涨方向" },
        { key: "bearish", label: "看跌方向" },
      ]
    };
  },
  created() {
  },
  methods: {
    emitChange(keys) {
      // console.log("keys", keys);
      this.$emit("change", keys);
    },
  },
};
</script>
<style scoped></style>
