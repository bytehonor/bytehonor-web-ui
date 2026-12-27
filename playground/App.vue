<template>
  <div class="mx-auto max-w-3xl px-4 py-8 text-left text-slate-700">
    <header class="mb-6">
      <ByteTitle>bytehonor-web-ui</ByteTitle>
      <ByteTitleRemark>@bytehonor/web-ui 0.1.0 · 基础组件本地预览</ByteTitleRemark>
    </header>

    <section class="mb-8 space-y-4">
      <ByteTitleLeft>ByteButton</ByteTitleLeft>
      <div class="flex flex-wrap items-center gap-2">
        <ByteButton @click="onClick">主要按钮</ByteButton>
        <ByteButton type="danger" border @click="onClick">危险</ByteButton>
        <ByteButton type="success" dark @click="onClick">成功</ByteButton>
        <ByteButton type="warning" size="small" @click="onClick">警告</ByteButton>
        <ByteButton type="info" dark @click="onClick">信息</ByteButton>
      </div>
      <div class="text-xs text-slate-400">点击次数：{{ clicks }}</div>
    </section>

    <section class="mb-8 space-y-3">
      <ByteTitleLeft>LayoutCollapse</ByteTitleLeft>
      <ByteButton size="small" @click="showCollapse = !showCollapse">
        {{ showCollapse ? '收起' : '展开' }}
      </ByteButton>
      <LayoutCollapse :show="showCollapse">
        <div class="mt-2 rounded-sm bg-sky-50 p-4 text-sm text-slate-600">
          LayoutCollapse 通过 el-collapse-transition 提供高度过渡。
        </div>
      </LayoutCollapse>
    </section>

    <section class="mb-8 space-y-3">
      <ByteTitleLeft>ByteSelector</ByteTitleLeft>
      <ByteSelector :options="options" @change="onSelect" />
      <div class="text-xs text-slate-400">当前选择：{{ selected || '未选择' }}</div>
    </section>

    <section class="mb-8 space-y-3">
      <ByteTitleLeft>ByteCheckbox</ByteTitleLeft>
      <ByteCheckbox :options="options" :values="checked" @change="onCheck" />
      <div class="text-xs text-slate-400">已选：{{ checked.join(', ') || '无' }}</div>
    </section>

    <section class="mb-8 space-y-3">
      <ByteTitleLeft>LoaderSmooth</ByteTitleLeft>
      <div class="flex items-center gap-3">
        <ByteButton size="small" @click="loading = !loading">
          {{ loading ? '结束加载' : '开始加载' }}
        </ByteButton>
        <span class="text-xs text-slate-400">loading = {{ loading }}</span>
      </div>
      <LoaderSmooth :loading="loading" :total="12" :limit="5" @change="onPageChange">
        <div class="divide-y divide-slate-100 rounded-sm border border-slate-100">
          <div v-for="item in 5" :key="item" class="p-3 text-sm">列表内容 {{ item }}</div>
        </div>
      </LoaderSmooth>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  ByteButton,
  ByteCheckbox,
  ByteSelector,
  ByteTitle,
  ByteTitleLeft,
  ByteTitleRemark,
  LayoutCollapse,
  LoaderSmooth,
} from '../src'

const clicks = ref(0)
const showCollapse = ref(false)
const selected = ref('')
const checked = ref<string[]>(['a'])
const loading = ref(true)

const options = [
  { key: 'a', label: '选项 A' },
  { key: 'b', label: '选项 B' },
  { key: 'c', label: '选项 C' },
]

function onClick() {
  clicks.value += 1
}

function onSelect(key: string) {
  selected.value = key
}

function onCheck(keys: string[]) {
  checked.value = keys
}

function onPageChange(page: number) {
  console.log('page change', page)
}
</script>
