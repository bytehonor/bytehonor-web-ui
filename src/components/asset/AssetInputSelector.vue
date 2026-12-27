<template>
  <div>
    <div class="pb-4">
      <div class="grid grid-cols-3 gap-2 items-center">
        <div class="flex justify-center items-center h-10 border rounded-sm" @click="onClickType">
          <div class="text-center text-slate-600 "> {{ displayType }} </div>
        </div>

        <div class="col-span-2">
          <ByteLayoutZoomTop :show="type.length > 1 && type != 'bar'">
            <div class="flex justify-center items-center h-10 border rounded-sm" @click="onClickNumber">
              <div class="text-center text-slate-600 "> {{ displayNumber }} </div>
            </div>
          </ByteLayoutZoomTop>
        </div>
      </div>
    </div>

    <ByteLayoutCollapse :show="showType">
      <div class="pb-4">
        <div class="selector-option-container">
          <div class="grid grid-cols-2 gap-2 text-sm h-32 overflow-y-auto">
            <div v-for="option in types" :key="option.key">
              <ByteSelectorOption :option="option" :which="type" @click="onTypeChange" />
            </div>
          </div>

          <div class="p-2">
            <hr />
          </div>

          <div class="grid grid-cols-2 px-2 py-1">
            <div class="text-xs text-slate-400 text-left"> 单选 , 共 {{ types.length }} 种 </div>
            <div class="text-xs text-right font-medium text-primary-clickable" @click="onClickType"> 收起 </div>
          </div>
        </div>
      </div>
    </ByteLayoutCollapse>

    <ByteLayoutCollapse :show="showNumber">
      <div class="pb-4">
        <div class="p-2 rounded-sm bg-slate-50">
          <div class="text-xs pb-4 w-1/4 mx-auto">
            <div class="h-8 flex items-end" v-for="(i, j) in list" :key="j">
              <input type="number" v-model="values[j]" :id="String(j)" placeholder="请输入数字"
                v-debounce-input:800ms="onNumberChange" class="text-center input-border-bottom-sky">
            </div>
          </div>

          <div class="flex justify-between">
            <ByteButton size="small" @click="onCollapseReset" type="info"> 重 置 </ByteButton>
            <ByteButton size="small" @click="onClickNumber" type="info"> 收 起 </ByteButton>
          </div>
        </div>
      </div>
    </ByteLayoutCollapse>
  </div>
</template>

<script lang="ts">
import type { PropType } from "vue";
import ByteButton from "../byte/ByteButton.vue";
import ByteSelectorOption from "../byte/ByteSelectorOption.vue";
import ByteLayoutCollapse from "../byte/ByteLayoutCollapse.vue";
import ByteLayoutZoomTop from "../byte/ByteLayoutZoomTop.vue";
const TYPE_PARAMS = {
  boll: [20, 2],
  cci: [14],
  ema: [10],
  emad: [10, 90],
  emas: [20, 5],
  ene: [10, 11, 9],
  macd: [12, 26, 9],
  macdw: [12, 26, 9, 26],
  kdj: [9, 3, 3],
  rsi: [6],
  rsid: [6, 12],
  rsiw: [14, 14],
  window: [10],
  sma: [10],
  smad: [10, 90],
  smas: [20, 5],
  stochrsi: [14, 14, 3, 3],
  bar: [1],
}

export default {
  name: "AssetInputSelector",
  emits: ['change'],
  components: { ByteButton, ByteSelectorOption, ByteLayoutCollapse, ByteLayoutZoomTop },
  props: {
    which: {
      type: String,
      default: "",
    },
    types: {
      type: Array as PropType<any[]>,
      default: function() {
        return [];
      }
    },
  },
  computed: {
    displayType: function () {
      let name = "请选类型";
      if (!this.type) {
        return name;
      }
      for (let item of this.types) {
        if (this.type == item.key) {
          name = item.label;
          break;
        }
      }
      return name;
    },
    displayNumber: function () {
      this.makeFormat();
      return this.format;
    },
  },
  watch: {
    which: function () {
      if (this.type != this.which) {
        this.type = "";
        this.init();
      }
    },
  },
  data() {
    return {
      type: "",
      list: [0, 0, 0] as number[],
      values: [] as any[],
      showType: false,
      showNumber: false,
      format: "",
    };
  },
  created() {
    this.init();
  },
  methods: {
    onClickType() {
      this.showType = !this.showType;
      this.showNumber = false;
    },
    onClickNumber() {
      this.showNumber = !this.showNumber;
      this.showType = false;
    },
    init() {
      // console.log("init type", this.type);
      if (!this.type) {
        // console.log(111);
        this.list = [];
      } else {
        this.list = TYPE_PARAMS[this.type] || [];
        // console.log(222);
        this.values = [];
        for (let i in this.list) {
          // console.log(i);
          this.values[i] = this.list[i];
        }
        this.makeFormat();
        this.emitChange();
      }
    },
    onTypeChange(option) {
      // console.log("onTypeChange", this.option);
      this.type = option.key;
      this.init();
      this.showType = false;
    },
    makeFormat() {
      let val = this.type + " (" + this.values.join(", ") + ")";
      this.format = val.toUpperCase();
    },
    onNumberChange() {
      let values = this.values;
      for (let value of values) {
        // console.log("value", value);
        if (!value || value.length < 1) {
          return;
        }
      }
      this.makeFormat();
      this.emitChange();
      this.showNumber = false;
    },
    onCollapseReset() {
      this.init();
      this.emitChange();
    },
    emitChange() {
      let input = {
        type: this.type,
        format: this.format,
      }
      this.$emit("change", input);
    }
  },
};
</script>
<style scoped></style>
