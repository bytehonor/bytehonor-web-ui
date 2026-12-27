<template>
  <div id="LoaderSmooth">
    <div class="z-0 m-h-28">
      <LayoutCollapse :show="ready">
        <LayoutCollapse :show="total == 0">
          <div class="h-28 flex justify-center items-center">
            <div class="p-4 text-xs font-medium text-slate-200"> 暂无数据 </div>
          </div>
        </LayoutCollapse>
        <LayoutCollapse :show="total > 0">
          <slot></slot>
          <div class="h-12 flex justify-center items-center">
            <el-pagination size="small" layout="prev, pager, next" :total="total" :page-size="limit" :pager-count="5"
              @current-change="onCurrentChange"></el-pagination>
          </div>
        </LayoutCollapse>
      </LayoutCollapse>
    </div>

    <LayoutFade :show="loading || !loaded">
      <div class="fixed inset-x-0 top-16 h-dvh z-10">
        <div class="h-28 flex justify-center items-center">
          <LoaderSpin />
        </div>
      </div>
    </LayoutFade>
  </div>
</template>

<script lang="ts">
import LayoutCollapse from "./LayoutCollapse.vue";
import LayoutFade from "./LayoutFade.vue";
import LoaderSpin from "./LoaderSpin.vue";
import { ElPagination } from "element-plus";
import "element-plus/es/components/pagination/style/css";
export default {
  name: "LoaderSmooth",
  components: { LayoutCollapse, LayoutFade, LoaderSpin, ElPagination },
  emits: ['change'],
    props: {
    loading: {
      type: Boolean,
      default: true,
    },
    limit: {
      type: Number,
      default: 1,
    },
    total: {
      type: Number,
      default: 0,
    },
  },
  watch: {
    loading: {
      handler() {
        this.onChange();
      },
      immediate: true,
    }
  },
  data() {
    return {
      ready: false, // 必须用两个状态控制，ready只变更一次，防止solt处频繁collapse
      loaded: false,
      timer: null,
    };
  },
  created() {
  },
  unmounted() {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  },
  methods: {
    onChange() {
      if (this.timer) {
        clearTimeout(this.timer);
        this.timer = null;
      }
      if (this.loading) {
        this.loaded = false;
        // console.log("onChange1 loading", this.loading, "loaded", this.loaded, "ready", this.ready);
        return;
      }
      this.timer = setTimeout(this.done, 90);
    },
    done() {
      this.timer = null;
      if (this.loading) {
        return;
      }
      // 必须用两个状态控制，ready只变更一次，防止solt处频繁collapse
      this.loaded = true;
      this.ready = true;
      // console.log("onChange2 loading", this.loading, "loaded", this.loaded, "ready", this.ready);
    },
    onCurrentChange(page) {
      this.$emit("change", page);
    },
  },
};
</script>
<style scoped></style>
