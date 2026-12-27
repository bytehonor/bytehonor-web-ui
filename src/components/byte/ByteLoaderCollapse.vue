<template>
  <div>
    <ByteLayoutCollapse :show="!loading && loaded">
      <ByteLayoutFade :show="total > 0">
        <slot></slot>
      </ByteLayoutFade>
      <ByteLayoutFade :show="total == 0">
        <div class="h-32 flex justify-center items-center">
          <div class="p-4 text-xs text-slate-300"> 暂无数据 </div>
        </div>
      </ByteLayoutFade>
      <ByteLayoutFade :show="total > 0 && limit > 1">
        <el-pagination size="small" layout="prev, pager, next" :total="total" :page-size="limit" :pager-count="5"
          @current-change="onCurrentChange"></el-pagination>
      </ByteLayoutFade>
    </ByteLayoutCollapse>

    <ByteLayoutCollapse :show="loading || !loaded">
      <div class="h-32 flex justify-center items-center">
        <div class="p-4 text-xs text-sky-400"> 加载中 </div>
      </div>
    </ByteLayoutCollapse>

  </div>
</template>

<script lang="ts">
import ByteLayoutCollapse from "./ByteLayoutCollapse.vue";
import ByteLayoutFade from "./ByteLayoutFade.vue";
import { ElPagination } from "element-plus";
import "element-plus/es/components/pagination/style/css";
export default {
  name: "ByteLoaderCollapse",
  emits: ['change'],
  components: { ByteLayoutCollapse, ByteLayoutFade, ElPagination },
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
        this.prepareLazy();
      },
      immediate: true,
    }
  },
  data() {
    return {
      loaded: false,
      time: 0,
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
    prepareLazy() {
      if (this.timer) {
        clearTimeout(this.timer);
        this.timer = null;
      }
      if (this.loading) {
        this.time = Date.now();
        this.loaded = false;
        return;
      }

      let cost = Date.now() - this.time;
      if (cost > 500) {
        this.prepare();
        return;
      }

      let millis = 500 - cost;
      if (millis < 100) {
        this.prepare();
        return;
      }
      this.timer = setTimeout(this.prepare, millis);
    },
    prepare() {
      this.timer = null;
      if (this.loading) {
        return;
      }
      this.loaded = true;
    },
    onCurrentChange(page) {
      // console.log('onCurrentChange', page);
      this.$emit("change", page);
    },
  },
};
</script>
<style scoped></style>
