<template>
  <div>
    <transition name="sheet-fade">
      <div class="modal-overlay" v-show="show"></div>
    </transition>
    <transition name="sheet-zoom-in-bottom">
      <div class="modal rounded-t-xl" role="dialog" v-show="show">
        <div class="relative" @click="onDismiss">
          <div class="absolute top-0 right-0">
            <div class="p-4 text-sm text-primary-clickable"> <i class="el-icon-error"></i> </div>
          </div>
        </div>
        <div class="model-body">
          <div class="px-2 pt-4 flex flex-col justify-between">
            <div class="h-12 font-medium text-left px-2 text-gray-600">{{ title }}</div>
            <div class="grid grid-cols-3 gap-2">
              <div v-for="item in items" :key="item.key">
                <ByteSheetMenuItem :item="item" @click="onClickMenu" />
              </div>
            </div>
            <div v-show="empty" class="py-4 text-xs text-slate-300">
              无内容
            </div>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>
<script lang="ts">
import type { PropType } from "vue";
import ByteSheetMenuItem from "./ByteSheetMenuItem.vue";
export default {
  name: 'ByteSheetMenu',
  emits: ['dismiss', 'click'],
  components: { ByteSheetMenuItem },
  props: {
    // 弹框的显示隐藏
    show: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: "请选择",
    },
    items: {
      type: Array as PropType<any[]>,
      default: function () {
        return []
      }
    }
  },
  watch: {
    show: function () {
      if (this.show) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    }
  },
  computed: {
    empty: function () {
      return !this.items || this.items.length < 1;
    }
  },
  methods: {
    onDismiss() {
      this.$emit('dismiss');
    },
    onClickMenu(key) {
      document.body.style.overflow = '';
      this.$emit("click", key);
    }
  }
};
</script>
<style scoped>
.modal-overlay {
  content: '';
  position: fixed;
  top: 0;
  bottom: 0;
  right: 0;
  left: 0;
  z-index: 1998;
  background: rgba(0, 0, 0, 0.5);
  overflow: hidden;
}

.modal {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  margin: auto;
  height: 30%;
  width: 100%;
  background: #ffffffff;
  z-index: 1999;
  transform: none;
}

.model-body {
  overflow-y: auto;
  height: 100%;
  width: 100%;
}

/* ---------------------------------- */
.sheet-fade-enter-active,
.sheet-fade-leave-active {
  transition: opacity 500ms linear;
}

.sheet-fade-enter-from,
.sheet-fade-leave-to {
  opacity: 0;
}

.sheet-pop-enter-active,
.sheet-pop-leave-active {
  transition: transform 0.3s cubic-bezier(0.5, 0, 0.5, 1), opacity 0.3s linear;
}

.sheet-pop-enter-from,
.sheet-pop-leave-to {
  opacity: 0;
  transform: scale(0.3) translateY(-50%);
}

.sheet-zoom-in-bottom-enter-active,
.sheet-zoom-in-bottom-leave-active {
  opacity: 1;
  transform: scaleY(1);
  transition: transform 500ms cubic-bezier(0.23, 1, 0.32, 1), opacity 500ms cubic-bezier(0.23, 1, 0.32, 1);
  transform-origin: center bottom;
}

.sheet-zoom-in-bottom-enter-from,
.sheet-zoom-in-bottom-leave-to {
  opacity: 0;
  transform: scaleY(0);
}
</style>
