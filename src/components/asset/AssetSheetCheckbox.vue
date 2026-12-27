<template>
  <div class="py-2 bg-slate-50">
    <div class="h-36 overflow-y-auto text-xs">
      <div v-for="option in options" :key="option.key">
        <AssetSheetOption :option="option" :whiches="keys" @click="onClickOption" />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import type { PropType } from "vue";
import AssetSheetOption from "./AssetSheetOption.vue";
export default {
  name: "AssetSheetCheckbox",
  emits: ['change'],
  components: { AssetSheetOption },
  props: {
    options: {
      type: Array as PropType<any[]>,
      default: function () {
        return [];
      },
    },
    values: { // 初始化选中的
      type: Array as PropType<any[]>,
      default: function () {
        return [];
      },
    },
  },
  watch: {
    options: function () {
      this.emitChange();
    }
  },
  data() {
    return {
      ready: false,
      keys: [],
    };
  },
  created() {
    this.init();
  },
  methods: {
    init() {
      // console.log("values", this.values);
      this.keys = [];
      if (this.values.length < 1) {
        return;
      }
      for (let option of this.options) {
        if (this.values.indexOf(option.key) > -1) {
          this.keys.push(option.key);
        }
      }
      this.emitChange();
    },
    onClickOption(option) {
      // console.log("option", option);
      let key = option.key;
      if (this.keys.indexOf(key) > -1) {
        this.keys = this.keys.filter(function (value) {
          return value !== key;
        });
      } else {
        this.keys.push(key);
      }
      this.emitChange();
    },
    emitChange() {
      let picks = []; // 重新刷出命中的
      for (let option of this.options) {
        if (this.keys.indexOf(option.key) > -1) {
          picks.push(option.key);
        }
      }
      // console.log("keys", this.keys, picks);
      this.keys = picks;
      this.$emit("change", picks);
    },
  },
};
</script>
<style scoped></style>
