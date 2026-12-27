<template>
  <div>
    <div class="h-9 w-full flex items-end" @click="ready = !ready">
      <div class="text-left text-base input-border-bottom-sky">
        {{ label }}
      </div>
      <div class="rounded-none border-b-2 border-sky-400 text-xs text-sky-400">
        <i :class="ready ? 'el-icon-arrow-up' : 'el-icon-arrow-down'"></i>
      </div>
    </div>

    <ByteLayoutCollapse :show="ready">
      <div class="py-4">
        <div class="selector-option-container">
          <div class="h-28 overflow-y-auto text-sm">
            <div v-for="option in options" :key="option.key">
              <ByteSelectorOption :option="option" :which="key" @click="onClickOption" />
            </div>
          </div>

          <div class="pt-4 flex justify-between" v-if="button">
            <ByteButton size="small" @click="onReset"> 重置 </ByteButton>
            <ByteButton size="small" @click="onClose"> 收起 </ByteButton>
          </div>
        </div>
      </div>
    </ByteLayoutCollapse>
  </div>
</template>

<script lang="ts">
import type { PropType } from "vue";
import ByteButton from "./ByteButton.vue";
import ByteSelectorOption from "./ByteSelectorOption.vue";
import ByteLayoutCollapse from "./ByteLayoutCollapse.vue";
export default {
  name: "ByteSelector",
  emits: ['change'],
  components: { ByteButton, ByteSelectorOption, ByteLayoutCollapse },
  props: {
    options: {
      type: Array as PropType<any[]>,
      default: function () {
        return [];
      },
    },
    placeholder: {
      type: String,
      default: "请选择",
    },
    button: {
      type: Boolean,
      default: false,
    }
  },
  watch: {
    options: function () {
      // console.log("byteSelector options watch", this.options);
      this.key = "";
      this.label = this.placeholder;
    }
  },
  computed: {
  },
  data() {
    return {
      ready: false,
      key: "",
      label: "请选择",
    };
  },
  created() {
    this.init();
  },
  methods: {
    init() {
      // console.log("byteSelector init");
      this.key = "";
      this.label = this.placeholder;
      this.$emit("change", this.key);
    },
    onClose() {
      this.ready = false;
    },
    onReset() {
      this.init();
    },
    onChange() {
      this.ready = !this.ready;
      this.$emit("change", this.key);
    },
    onClickOption(option) {
      // console.log("option", option);
      this.key = option.key || "";
      this.label = option.label || this.placeholder;
      this.onChange();
    }
  },
};
</script>
<style scoped></style>
