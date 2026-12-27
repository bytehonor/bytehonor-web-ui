<template>
  <div>
    <div class="h-9 w-full flex items-end" @click="onClickReady">
      <div class="text-left text-base input-border-bottom-sky">
        {{ displayName }}
      </div>
      <div class="rounded-none border-b-2 border-sky-400 text-xs text-sky-400">
        <i :class="ready ? 'el-icon-arrow-up' : 'el-icon-arrow-down'"></i>
      </div>
    </div>

    <ByteLayoutCollapse :show="ready">
      <div class="pt-4">
        <div class="checkbox-option-container">
          <div class="grid overflow-y-auto text-sm" :class="gridCss">
            <div v-for="option in options" :key="option.key">
              <ByteCheckboxOption :option="option" :whiches="keys" @click="onClickOption" />
            </div>
          </div>
        </div>
      </div>
    </ByteLayoutCollapse>
  </div>
</template>

<script lang="ts">
import type { PropType } from "vue";
import ByteCheckboxOption from "./ByteCheckboxOption.vue";
import ByteLayoutCollapse from "./ByteLayoutCollapse.vue";
export default {
  name: "ByteCheckbox",
  emits: ['change'],
  components: { ByteCheckboxOption, ByteLayoutCollapse },
  props: {
    options: {
      type: Array as PropType<any[]>,
      default: function () {
        return [];
      },
    },
    values: { // 初始化选中的
      type: Array,
      default: function () {
        return [];
      },
    },
    subject: {
      type: String,
      default: ""
    },
    css: {
      type: String,
      default: "grid-cols-3 h-20"
    }
  },
  computed: {
    gridCss: function () {
      return this.css.length > 1 ? this.css : "grid-cols-3 h-20";
    },
    displayName: function () {
      if (this.labels.length > 0) {
        return this.labels.join(", ");
      }
      return "请选择" + this.subject;
    },
  },
  data() {
    return {
      ready: false,
      keys: [],
      labels: [],
    };
  },
  created() {
    this.init();
  },
  methods: {
    init() {
      this.keys = [];
      this.labels = [];
      if (this.values.length < 1) {
        return;
      }
      for (let option of this.options) {
        if (this.values.indexOf(option.key) > -1) {
          this.keys.push(option.key);
          this.labels.push(option.label);
        }
      }
      this.emitChange();
    },
    onClickReady() {
      this.ready = !this.ready;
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
      // console.log("keys", this.keys);
      let finalKeys = []; // 重新刷出命中的
      let finalLabels = [];
      for (let option of this.options) {
        if (this.keys.indexOf(option.key) > -1) {
          finalKeys.push(option.key);
          finalLabels.push(option.label);
        }
      }
      this.keys = finalKeys;
      this.labels = finalLabels;
      this.$emit("change", this.keys);
    },
  },
};
</script>
<style scoped></style>
