<template>
  <div>
    <ByteLayoutCollapse :show="type.length > 0 && labels.length > 0">
      <div class="pb-2 text-left text-xs font-medium text-orange-600">
        {{ displayName }}
      </div>
    </ByteLayoutCollapse>
    <ByteLayoutCollapse :show="show">
      <div class="pb-4">
        <div class="checkbox-option-container">
          <div class="flex flex-wrap gap-2 text-xs h-32 overflow-y-auto">
            <div v-for="option in options" :key="option.key">
              <ByteCheckboxOption :option="option" :whiches="keys" @click="onClickOption" />
            </div>
          </div>

          <div class="px-2 pb-2">
            <hr />
          </div>

          <div class="flex p-2">
            <div class="text-xs text-slate-400 text-left"> 多选 , 共 {{ options.length }} 种 </div>
          </div>
        </div>
      </div>
    </ByteLayoutCollapse>
  </div>
</template>

<script lang="ts">
import type { PropType } from "vue";
import ByteCheckboxOption from "../byte/ByteCheckboxOption.vue";
import ByteLayoutCollapse from "../byte/ByteLayoutCollapse.vue";
export default {
  name: "AssetStateSelector",
  emits: ['change'],
  components: { ByteCheckboxOption, ByteLayoutCollapse },
  props: {
    type: {
      type: String,
      default: "",
    },
    options: {
      type: Array as PropType<any[]>,
    },
    show: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    displayName: function () {
      if (this.options.length < 1) {
        return "请先选择类型";
      }
      if (this.labels.length < 1) {
        return "暂无勾选";
      }
      return this.labels.join(", ");
    },
  },
  watch: {
    type: function () {
      this.keys = [];
      this.labels = [];
    },
  },
  data() {
    return {
      keys: [],
      labels: [],
    };
  },
  created() {
  },
  methods: {
    onClickOption(option) {
      // console.log("option", option);
      let key = option.key;
      let label = option.label;
      if (this.keys.indexOf(key) > -1) {
        this.keys = this.keys.filter(function (value) {
          return value !== key;
        });
        this.labels = this.labels.filter(function (value) {
          return value !== label;
        });
      } else {
        this.keys.push(key);
        this.labels.push(label);
      }
      this.emitChange();
    },
    onCollapseReset() {
      this.keys = [];
      this.labels = [];
      this.emitChange();
    },
    onCollapseClose() {
      // this.show = false;
      this.emitChange();
    },
    emitChange() {
      this.$emit("change", this.keys);
    }
  },
};
</script>
<style scoped></style>
