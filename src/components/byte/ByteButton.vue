<template>
  <div class="w-full flex flex-col justify-center font-semibold" :class="height">
    <button class="w-full h-full rounded-xs" :class="mainButton" @click="onClick">
      <slot>点击</slot>
    </button>
  </div>
</template>

<script lang="ts">
const FONT_COLORS = {
  primary: "text-primary-clickable",
  danger: "text-danger-clickable",
  success: "text-success-clickable",
  warning: "text-warning-clickable",
  info: "text-info-clickable",
}

const BG_COLORS = {
  primary: "bg-primary-clickable",
  danger: "bg-danger-clickable",
  success: "bg-success-clickable",
  warning: "bg-warning-clickable",
  info: "bg-info-clickable",
}

const BORDER_COLORS = {
  primary: "border border-sky-400",
  danger: "border border-rose-400",
  success: "border border-emerald-400",
  warning: "border border-yellow-400",
  info: "border border-gray-400",
}

const SIZES = {
  large: "h-12 text-base",
  medium: "h-11 text-sm",
  small: "h-fit text-xs",
}

export default {
  name: "ByteButton",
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
      let font = FONT_COLORS[this.type];
      let bg = BG_COLORS[this.type];
      let bd = BORDER_COLORS[this.type];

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
  },
  methods: {
    onClick() {
      this.$emit("click");
    }
  },
};
</script>