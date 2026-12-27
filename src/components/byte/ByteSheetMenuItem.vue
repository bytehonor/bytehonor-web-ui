<template>
  <div class="h-28 flex flex-col justify-between" @click="onClick">
    <div class="py-1 font-semibold text-sm text-amber-600"> {{ item.name }} </div>
    <div class="py-1 font-medium text-primary-clickable">
      <i :class="item.icon"></i>
    </div>
    <div class="pb-2 text-xs text-slate-400"> {{ item.remark }} </div>
  </div>
</template>

<script lang="ts">
export default {
  name: "ByteSheetMenuItem",
  emits: ['click'],
  components: {
  },
  props: {
    item: {
      type: Object,
      default: function () {
        return {
          key: "-",
          name: "-",
          remark: "-",
          icon: "el-icon-s-data",
        };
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
    onClick() {
      this.$emit("click", this.item.key);
    },
  },
};
</script>
<style scoped></style>
