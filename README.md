# bytehonor-web-ui

`@bytehonor/web-ui`：Bytehonor 前端共享 UI 组件库（Vue 3 + Element Plus + Tailwind CSS 4）。

当前版本 `0.2.0`，包含 57 个共享组件：`components/byte` 通用基础组件 34 个、`components/asset` 金融资产领域组件 23 个。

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
    byte/             # 通用基础组件，统一 Byte* 前缀（含 ByteLayout* / ByteLoader* / ByteSheet*）
    asset/            # 金融资产领域组件，统一 Asset* 前缀
    index.ts
  utils/
    format.ts         # UI 内部展示用日期格式化
    messager.ts       # ElMessage 封装
  styles/
    index.css         # 设计 Token、共享工具类、Element Plus 必要样式入口
    element-icons/    # 旧 el-icon-* 字体兼容（过渡方案）
  env.d.ts
  index.ts            # 包入口：导出全部组件 + ByteUI 插件
playground/           # 本地预览，不参与打包发布
scripts/postbuild.mjs # 构建后清理 d.ts 中的 CSS 导入
tests/                # 组件单元测试
```

## 命名规范

- 通用基础组件放在 `src/components/byte/`，统一 `Byte<类别><功能>` 命名，例如 `ByteLayoutCollapse`、`ByteLoaderSmooth`、`ByteSheetBottom`
- 金融资产领域组件放在 `src/components/asset/`，统一 `Asset*` 命名，例如 `AssetProfileHeader`、`AssetIndicatorTypeCheckbox`
- 文件名、导出名、组件 `name` 三者保持一致；模板中使用 PascalCase 标签
- `0.2.0` 将原 `Layout*`、`Loader*`、`Sheet*` 统一归入 `Byte*`，并将 `IndicatorTypeCheckbox` 改为 `AssetIndicatorTypeCheckbox`

| 0.1.0 | 0.2.0 |
| --- | --- |
| `LayoutCollapse` / `LayoutFade` / `LayoutMutex` / `LayoutShadow` / `LayoutZoomTop` | `ByteLayoutCollapse` / `ByteLayoutFade` / `ByteLayoutMutex` / `ByteLayoutShadow` / `ByteLayoutZoomTop` |
| `LoaderCollapse` / `LoaderElegant` / `LoaderSmooth` / `LoaderSpin` | `ByteLoaderCollapse` / `ByteLoaderElegant` / `ByteLoaderSmooth` / `ByteLoaderSpin` |
| `SheetAction` / `SheetBottom` / `SheetMenu` / `SheetMenuItem` | `ByteSheetAction` / `ByteSheetBottom` / `ByteSheetMenu` / `ByteSheetMenuItem` |
| `IndicatorTypeCheckbox` | `AssetIndicatorTypeCheckbox` |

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

`ByteUI` 会把全部组件注册到全局，页面里可直接使用 `<ByteButton>`、`<ByteLayoutCollapse>` 等。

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
- 涨跌/买卖方向色（`bullish*`、`bearish*`、`buy-*`、`sell-*`、`profit-*`、`loss-*`、`tracing-*`）在 gauss 与 planck 中语义相反，库内统一通过 CSS 变量实现：默认红涨绿跌，给根元素加 `.bh-theme-green-up` 可切换为绿涨红跌，也可直接覆盖 `--bh-up-*` / `--bh-down-*` 变量。

## 发布到 Nexus 私服

> 私服 Nexus 地址：`https://maven.huajietaojin.cn/repository/npm-hosted/`，包名 scope 为 `@bytehonor`（匿名可读，发布需要 npm-publisher 凭据）。

1. 复制 `.npmrc.example` 为 `.npmrc`（或配置用户级 `~/.npmrc`），替换 Nexus 地址；发布 token 通过环境变量提供，不提交到仓库。
2. 确认当前版本并构建：

```bash
npm version patch --no-git-tag-version
npm run build
npm publish
```

3. 发布前建议先用 `npm pack --dry-run` 检查产物文件列表；发布后可在临时目录验证安装：

```bash
npm view @bytehonor/web-ui version --registry=https://maven.huajietaojin.cn/repository/npm-hosted/
```

## 主题切换

```html
<!-- 默认：红涨绿跌 -->
<div class="bh-theme-green-up">
  <!-- 绿涨红跌 -->
</div>
```

- `AssetScaleCheckbox` / `AssetScaleSelector` 的 `options` 已改为可传入 prop，默认周期为日线、周线；需要 4 小时线的应用传入自己的选项即可。
- `AssetScaleChooser` 内置 `4h/1d/1w` 选项，但只展示 `scales` prop 中列出的周期，gauss 的旧调用不受影响。

## 后续计划

- 已完成：`gauss-hedge-web`、`planck-hedge-web` 已接入本包并移除本地重复组件；`bytehonor-web-demo` 演示站已消费私服版本。
- 待办：让 UI 内部格式化函数复用 `@bytehonor/web-core`（涉及 `AssetTouchContrast`，后续版本升级）。
- 待办：补充 CI 自动发布到 Nexus 的 workflow（当前为本地手动 `npm publish`）。
