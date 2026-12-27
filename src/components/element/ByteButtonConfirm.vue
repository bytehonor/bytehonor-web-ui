<template>
  <div>
    <div class="relative w-full">
      <el-collapse-transition>
        <div class="absolute top-0 left-0 right-0" v-show="show">
          <div class="flex flex-col justify-center font-semibold" :class="height">
            <div class="grid grid-cols-2 rounded-xs divide-x" :class="confirms">
              <button class="w-full" :class="subButton" @click="onClickConfirm"> 确 定 </button>
              <button class="w-full" :class="subButton" @click="onClickCancel"> 取 消 </button>
            </div>
          </div>
        </div>
      </el-collapse-transition>
    </div>
    <div class="w-full flex flex-col justify-center font-semibold" :class="height">
      <button class="h-full w-full rounded-xs" :class="mainButton" @click="onClickShow">
        <slot>点击</slot>
      </button>
    </div>
  </div>
</template>

<script lang="ts">
import { ElCollapseTransition } from "element-plus";
import "element-plus/es/components/collapse-transition/style/css";
const FONT_COLORS = {
  primary: "text-sky-500",
  danger: "text-rose-500",
  success: "text-emerald-500",
  warning: "text-yellow-500",
  info: "text-gray-500",
}

const BG_COLORS = {
  primary: "bg-sky-400",
  danger: "bg-rose-400",
  success: "bg-emerald-400",
  warning: "bg-yellow-400",
  info: "bg-gray-400",
}

const BORDER_COLORS = {
  primary: "border border-sky-400",
  danger: "border border-rose-400",
  success: "border border-emerald-400",
  warning: "border border-amber-400",
  info: "border border-gray-400",
}

const SIZES = {
  large: "h-12 text-base",
  medium: "h-11 text-sm",
  small: "h-fit text-xs",
}

export default {
  name: "ByteButtonConfirm",
  components: { ElCollapseTransition },
  emits: ['click'],
  props: {
    border: {
      type: Boolean,
      default: false,
    },
    dark: {
      type: Boolean,
      default: false,
    },
    type: {
      type: String,
      default: "primary",
    },
    size: {
      type: String,
      default: "medium",
    }
  },
  computed: {
    height: function () {
      return SIZES[this.size] || "";
    },
    mainButton: function () {
      let font = FONT_COLORS[this.type] || "";
      let bg = BG_COLORS[this.type] || "";
      let bd = BORDER_COLORS[this.type] || "";

      let text = "";
      if (this.dark) {
        text += bg + " text-slate-50 ";
      } else {
        text += font + " ";
      }

      if (this.border) {
        text += bd;
      }
      return text;
    },
    confirms: function () {
      if (this.dark) {
        return BG_COLORS[this.type];
      }
      return "bg-white";
    },
    subButton: function () {
      if (this.dark) {
        return "text-slate-50";
      }
      return FONT_COLORS[this.type];
    }
  },
  data() {
    return {
      show: false
    };
  },
  methods: {
    onClickShow() {
      this.show = !this.show;
    },
    onClickConfirm() {
      this.show = false;
      this.$emit("click", true);
    },
    onClickCancel() {
      this.show = false;
    }
  },
};
</script>