<template>
  <div>
    <ByteCheckbox :values="values" :options="options" :subject="subject" :css="css" @change="emitChange" />
  </div>
</template>

<script lang="ts">
import type { PropType } from "vue";
import ByteCheckbox from "../element/ByteCheckbox.vue";
export default {
  name: "AssetWeightCheckbox",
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
      subject: "体量",
      css: "grid-cols-3 h-20",
      options: [
        { key: "mini", label: "微盘股" },
        { key: "small", label: "小盘股" },
        { key: "medium", label: "中盘股" },
        { key: "large", label: "大盘股" },
        { key: "huge", label: "巨盘股" },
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
