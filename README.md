# bytehonor-web-ui

`@bytehonor/web-ui`：Bytehonor 前端共享 UI 组件库（Vue 3 + Element Plus + Tailwind CSS 4）。

当前处于 `0.1.x` 基础建设阶段，已迁移两个 web 应用共有的 `components/element` 基础组件，共 34 个。

## 环境要求

- Node.js 20.19+ / 22.12+（当前本地 Node 26 亦可）
- 宿主应用需要提供 peer 依赖：`vue@^3.5`、`element-plus@^2.14`

## 本地开发

```bash
npm install
npm run dev          # 启动 playground，默认打开 /playground/
npm run typecheck    # vue-tsc 类型检查
npm test             # Vitest 单元测试
npm run build        # 构建 dist/index.js + dist/style.css + 类型声明
```

## 目录结构

```
src/
  components/
    element/          # 基础组件（Byte* / Layout* / Loader* / Sheet*）
    index.ts
  styles/
    index.css         # 设计 Token、共享工具类、Element Plus 必要样式入口
    element-icons/    # 旧 el-icon-* 字体兼容（过渡方案）
  env.d.ts
  index.ts            # 包入口：导出全部组件 + ByteUI 插件
playground/           # 本地预览，不参与打包发布
scripts/postbuild.mjs # 构建后清理 d.ts 中的 CSS 导入
tests/                # 组件单元测试
```

## 使用方式

### 1. 应用内一次性引入（推荐给现有应用平滑迁移）

```ts
// main.ts
import { createApp } from 'vue'
import ByteUI from '@bytehonor/web-ui'
import '@bytehonor/web-ui/style.css'
import App from './App.vue'

createApp(App).use(ByteUI).mount('#app')
```

`ByteUI` 会把全部组件注册到全局，页面里可直接使用 `<ByteButton>`、`<LayoutCollapse>` 等。

### 2. 按需导入

```vue
<script setup lang="ts">
import { ByteButton } from '@bytehonor/web-ui'
</script>

<template>
  <ByteButton type="primary">保存</ByteButton>
</template>
```

```ts
// 应用入口仍需引入一次库样式
import '@bytehonor/web-ui/style.css'
```

## 组件约定

- 组件内部不自带全局 `app.config.globalProperties` 依赖（如 `touchTime`、`$cookies`、`$message`），需要格式化的值通过 props 传入或在组件内 import 纯函数处理。
- 所有向外 `$emit` 的事件必须在 `emits` 中显式声明，避免 Vue 3 事件透传导致重复触发。
- 组件间依赖使用显式相对导入并本地 `components` 注册，不依赖应用侧全局注册。
- 组件使用的 Element Plus 组件在组件内显式导入，其必要样式由库统一打进 `dist/style.css`；应用侧只需维护自己直接使用的 Element Plus 样式。
- 样式使用 Tailwind 工具类，但库**不打包 preflight**，由宿主应用提供。
- 涨跌/买卖方向色（`bullish*`、`bearish*`、`buy-*`、`sell-*`、`profit-*`、`loss-*`、`tracing-*`）在 gauss 与 planck 中语义相反，**没有放进公共 Token**，待后续以主题变量或 variant API 引入。

## 发布到 Nexus 私服

> Nexus 配置完成后启用。约定仓库：`http://<nexus-host>/repository/npm-hosted/`，包名 scope 为 `@bytehonor`。

1. 复制 `.npmrc.example` 为 `.npmrc`（或配置用户级 `~/.npmrc`），替换 Nexus 地址；发布 token 通过环境变量提供，不提交到仓库。
2. 确认当前版本并构建：

```bash
npm version patch --no-git-tag-version
npm run build
npm publish
```

3. 发布前建议先用 `npm pack --dry-run` 检查产物文件列表；发布后可在临时目录验证安装：

```bash
npm view @bytehonor/web-ui version --registry=http://<nexus-host>/repository/npm-hosted/
```

## 后续计划

- 阶段 1：补齐基础组件单测，迁出 gauss / planck 内重复的 `components/element` 引用。
- 阶段 2：抽取 `components/asset` 展示/选择类组件到二级入口 `@bytehonor/web-ui/asset`，并设计方向色主题 Token。
- 阶段 3：搭建 `bytehonor-web-demo` 独立演示站，消费私服发布版本。
- 后续：建立 `bytehonor-web-core`（请求封装、签名、Cookie、格式化等纯 JS/TS 能力）。
