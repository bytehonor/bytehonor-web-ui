<template>
  <div>
    <div name="negative" class="w-full h-full relative">
      <el-collapse-transition>
        <div class="absolute top-0 left-0 right-0 bg-white" v-show="!mutex">
          <slot name="negative"></slot>
        </div>
      </el-collapse-transition>
    </div>
    <div name="positive" class="w-full h-full">
      <slot name="positive"></slot>
    </div>

  </div>
</template>

<script lang="ts">
import { ElCollapseTransition } from "element-plus";
import "element-plus/es/components/collapse-transition/style/css";
export default {
  name: "ByteLayoutMutex",
  components: { ElCollapseTransition },
  props: {
    mutex: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
    };
  },
  methods: {
  },
};
</script>