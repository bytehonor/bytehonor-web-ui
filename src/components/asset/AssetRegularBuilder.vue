<template>
  <div>
    <ByteLayoutCollapse :show="labels.length > 0">
      <div class="pb-2 text-left text-xs font-medium text-orange-600">
        {{ displayName }}
      </div>
    </ByteLayoutCollapse>
    <ByteLayoutCollapse :show="show">
      <div class="pb-4 text-left">
        <div class="py-4 rounded-sm bg-slate-50">
          <div class="px-2 pb-4 grid grid-cols-10 gap-1 items-center">
            <div class="col-span-5">
              <div class="flex justify-center items-center h-7 border rounded-sm bg-white" @click="onClickState">
                <div class="text-center text-slate-600 text-xs"> {{ stateLabel }} </div>
              </div>
            </div>

            <div class="col-span-3">
              <div class="flex justify-center items-center h-7 border rounded-sm bg-white" @click="onClickLogic">
                <div class="text-center text-slate-600 text-xs"> {{ logicLabel }} </div>
              </div>
            </div>

            <div class="col-span-2 flex items-center">
              <input type="number" v-model="value" name="inpuvalue" placeholder="数字"
                class="text-sm h-7 input-border-full-sky-focus bg-white">
              <div class="text-xs"> 期 </div>
            </div>
          </div>

          <ByteLayoutCollapse :show="showState">
            <div class="px-2">
              <div class="flex flex-wrap gap-2 text-xs h-32 overflow-y-auto">
                <div v-for="option in options" :key="option.key">
                  <ByteSelectorOption :option="option" :which="state" @click="onStateChange" />
                </div>
              </div>

              <div class="p-2">
                <hr />
              </div>

              <div class="flex p-1">
                <div class="text-xs text-slate-400"> 单选 , 共 {{ options.length }} 种 </div>
              </div>
            </div>
          </ByteLayoutCollapse>

          <ByteLayoutCollapse :show="showLogic">
            <div class="px-2">
              <div class="grid grid-cols-3 gap-4 text-xs h-16 overflow-y-auto">
                <div class="p-1" v-for="option in logics" :key="option.key">
                  <ByteSelectorOption :option="option" :which="logic" @click="onLogicChange" />
                </div>
              </div>

              <div class="p-2">
                <hr />
              </div>

              <div class="flex p-1">
                <div class="text-xs text-slate-400"> 单选 , 共 {{ logics.length }} 种 </div>
              </div>
            </div>
          </ByteLayoutCollapse>

          <ByteLayoutCollapse :show="!showState && !showLogic">
            <div class="grid grid-cols-2 items-center">
              <div class="text-xs text-center text-slate-300"> 记得点增加 </div>
              <div class="flex justify-around">
                <ByteButton size="small" @click="onCollapseReset"> 重 置 </ByteButton>
                <ByteButton size="small" @click="onAddRegular"> 增 加 </ByteButton>
              </div>
            </div>
          </ByteLayoutCollapse>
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
import Messager from "../../utils/messager";

export default {
  name: "AssetRegularBuilder",
  emits: ['change'],
  components: { ByteButton, ByteSelectorOption, ByteLayoutCollapse },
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
      if (this.items.length < 1) {
        return "暂无增加";
      }
      return this.labels.join(", ");
    },
  },
  watch: {
    type: function () {
      this.clear();
    },
  },
  data() {
    return {
      items: [],
      labels: [],
      value: 3,
      showState: false,
      state: "",
      stateLabel: "特征",
      showLogic: false,
      logic: "eq",
      logicLabel: "等于",
      logics: [
        {
          key: "eq",
          label: "等于",
        }, {
          key: "egt",
          label: "大等于",
        }, {
          key: "elt",
          label: "小等于",
        },
      ]
    };
  },
  created() {
  },
  methods: {
    clear() {
      this.state = "";
      this.stateLabel = "特征";
      this.items = [];
      this.labels = [];
    },
    onAddRegular() {
      if (!this.state) {
        Messager.warning("请选择特征");
        return;
      }
      if (!this.value || this.value < 1) {
        Messager.warning("请输入期数");
        return;
      }

      let name = this.stateLabel + "需" + this.logicLabel + this.value + "期";
      this.labels.push(name);
      // console.log("name", name);

      let regular = this.state + "-" + this.logic + "-" + this.value;
      this.items.push(regular);
      // console.log("regular", regular);
      this.state = "";
      this.stateLabel = "特征";
      this.emitChange();
    },
    onClickState() {
      this.showState = !this.showState;
      this.showLogic = false;
    },
    onStateChange(option) {
      // console.log("onStateChange", option);
      this.state = option.key;
      this.stateLabel = option.label;
      this.showState = false;
    },
    onClickLogic() {
      this.showLogic = !this.showLogic;
      this.showState = false;
    },
    onLogicChange(option) {
      // console.log("onLogicChange", option);
      this.logic = option.key;
      this.logicLabel = option.label;
      this.showLogic = false;
    },
    onCollapseReset() {
      this.clear();
      this.emitChange();
    },
    onCollapseClose() {
      this.emitChange();
    },
    emitChange() {
      this.$emit("change", this.items);
    }
  },
};
</script>
<style scoped></style>
