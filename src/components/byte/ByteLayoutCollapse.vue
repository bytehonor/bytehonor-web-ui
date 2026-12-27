<template>
  <div>
    <el-collapse-transition>
      <div class="h-full w-full" v-show="show">
        <slot></slot>
      </div>
    </el-collapse-transition>
  </div>
</template>

<script lang="ts">
import { ElCollapseTransition } from "element-plus";
import "element-plus/es/components/collapse-transition/style/css";
export default {
  name: "ByteLayoutCollapse",
  components: { ElCollapseTransition },
  props: {
    show: {
      type: Boolean,
      default: false,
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