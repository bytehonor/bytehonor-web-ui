<template>
  <div class="font-medium" @click="onClick" :id="option.key">
    <div class="text-left p-2 w-full truncate" :class="actived ? 'bg-sky-100 text-sky-500' : ''">
      {{ option.label }}
    </div>
  </div>
</template>

<script lang="ts">
import type { PropType } from "vue";
export default {
  name: "AssetSheetOption",
  emits: ['click'],
  components: {
  },
  props: {
    option: {
      type: Object,
      default: function () {
        return {};
      },
    },
    whiches: {
      type: Array as PropType<any[]>,
      default: function () {
        return [];
      },
    },
  },
  computed: {
    actived: function () {
      if (this.whiches.length < 1) {
        return false;
      }
      return this.whiches.indexOf(this.option.key) > -1;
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

      this.$emit("click", this.option);
    },
  },
};
</script>
<style scoped></style>
