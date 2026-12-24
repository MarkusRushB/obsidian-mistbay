# Mistbay · 雾湾液态玻璃主题套件（Obsidian）

[English README](./README_EN.md) | [更新日志](./CHANGELOG.md)

**Mistbay（雾湾）** 是一套专为 Obsidian 桌面端打造的 **雾蓝液态玻璃（Liquid Glass）外观套件**，现已将 **主题本体（浅色 + 深色双模式）**、**原生整窗液态玻璃插件（`mistbay-glass`）** 与 **可选微动效片段（`Mistbay-motion`）** 完整整合至同一开源仓库。

> ✨ 无需第三方外部启动器、无需 Python 或常驻后台程序；仅由 Obsidian 内置 Electron 原生驱动 Windows 11 Acrylic / Mica / Tabbed 磨砂与 macOS Vibrancy 透色，同时保持正文文字始终锐利不发灰。

![Mistbay 浅色液态玻璃实机效果](./docs/assets/mistbay-light-glass.png)

---

## 核心特性

- **浅色 + 深色双液态玻璃模式（v2.0 新增深色模式）**
  - **浅色雾湾（Light）**：柔和冰雾蓝基底 + 细微物理磨砂噪点 + 立体玻璃高光棱边 + 悬浮菜单双层光学折射倒角。
  - **深色雾湾（Dark）**：全新精雕深海雾蓝夜幕磨砂 + 冷月银折射高光边框 + 深色半透明 Bases 工作台玻璃卡片，暗光下通透且高对比度护眼。
- **原生整窗液态玻璃插件（`mistbay-glass`）**
  - **0%～100% 实时透明度滑块**：100% 为纯原生透色磨砂，0% 为不透明雾蓝底色；只调节背景遮罩层，**绝不淡化正文文字**。
  - **Windows 11 多材质切换**：支持 `Acrylic`（经典亚克力高透磨砂，推荐）、`Mica`（云母柔光）、`Tabbed`（深层云母）。
  - **macOS 兼容**：在 macOS 上自动尝试启用原生 `under-window` Vibrancy。
  - **安全回退**：切换其他主题、关闭插件或卸载时自动恢复原生窗口材质与底色。
- **可选光学微动效（`Mistbay-motion.css`）**
  - 鼠标悬停标签页、侧栏条目与菜单项时触发柔和玻璃掠光（`mb-glint`）与微距浮起（`mb-rise`），**零布局抖动**，不挤动周边控件。
  - 严格遵守系统 `prefers-reduced-motion` 与 `prefers-reduced-transparency` 无障碍偏好。
- **原生 Bases 与工作台友好**
  - 完整保留 Obsidian 核心 Bases 表格列宽与交互体验；在笔记属性添加 `cssclasses: mistbay-home` 即可启用雾湾玻璃卡片首页样式。

---

## 仓库结构

```text
obsidian-mistbay/
├── theme/                    # 雾湾主题本体（浅色 + 深色）
│   ├── manifest.json
│   ├── theme.css
│   ├── LICENSE-Glassive.txt
│   └── LICENSE-Glass-Scholar.txt
├── plugin/                   # 原生整窗液态玻璃伴生插件（mistbay-glass）
│   ├── manifest.json
│   └── main.js
├── snippets/                 # 可选液态玻璃微动效 CSS 片段
│   └── Mistbay-motion.css
├── scripts/                  # 一键安装 / 卸载脚本（不触碰你的任何笔记）
│   ├── install.ps1
│   ├── uninstall.ps1
│   └── install.sh
└── docs/assets/              # 实机效果图
```

---

## 快速安装

### 方式一：一键脚本安装（推荐）

克隆或下载本仓库后，在仓库根目录运行：

**Windows (PowerShell)：**
```powershell
.\scripts\install.ps1 -VaultPath "D:\你的Obsidian仓库路径"
```
> 若只需纯主题、不装原生插件，可加 `-SkipPlugin`；不需要动效可加 `-SkipMotion`。

**macOS / Linux：**
```bash
chmod +x ./scripts/install.sh
./scripts/install.sh "/path/to/your/ObsidianVault"
```

### 方式二：手动复制安装

将仓库中的三个目录分别复制到你的 Obsidian 仓库 `.obsidian/` 下：
1. `theme/` 全部文件 → `<你的仓库>/.obsidian/themes/Mistbay/`
2. `plugin/manifest.json` 与 `plugin/main.js` → `<你的仓库>/.obsidian/plugins/mistbay-glass/`
3. `snippets/Mistbay-motion.css` → `<你的仓库>/.obsidian/snippets/Mistbay-motion.css`

### 在 Obsidian 中启用

1. **启用主题**：`设置 → 外观 → 主题` 选择 **`Mistbay`**（可在「基础配色方案」自由切换浅色 / 深色）。
2. **启用微动效（可选）**：`设置 → 外观 → CSS 代码片段` 开启 **`Mistbay-motion`**。
3. **启用原生整窗液态玻璃**：`设置 → 第三方插件` 关闭安全模式后开启 **`Mistbay Glass · 雾湾液态玻璃`**。
4. **调节透光与材质**：在左侧第三方插件列表点击 **`Mistbay Glass`**，即可拖动 `0%–100%` 窗口透明度滑块或在 Windows 11 下切换 `Acrylic / Mica / Tabbed` 材质。

> 💡 **提示**：Windows 11 需在系统 `设置 → 个性化 → 颜色` 中开启「透明效果」。当窗口失去焦点或系统开启省电模式时，Windows 可能会暂时将 Acrylic 降级为实色，属系统原生行为。

---

## 卸载与一键回退

- **只关动效**：在 Obsidian `设置 → 外观 → CSS 代码片段` 关闭 `Mistbay-motion`。
- **只关原生透明**：在 `设置 → 第三方插件` 关闭 `Mistbay Glass`（窗口立即恢复常规实底，纯 CSS 雾湾磨砂依然可用）。
- **彻底卸载**：Windows 可运行：
  ```powershell
  .\scripts\uninstall.ps1 -VaultPath "D:\你的Obsidian仓库路径"
  ```

---

## 致谢与开源协议

- 本项目基于 **MIT License** 开源，详见根目录 [LICENSE](./LICENSE)。
- 雾湾的阅读层次与磨砂结构适配自 [Glassive](https://github.com/Flyingfolder/obsidian-glassive)（Rowan），局部悬停交互灵感参考 [Glass Scholar](https://github.com/sidny1988/Glass-Scholar)。两份上游 MIT 许可均完整保留于 `theme/` 目录中。
