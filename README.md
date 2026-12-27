# Mistbay · 雾湾液态玻璃主题套件（Obsidian）

[English README](./README_EN.md) | [更新日志](./CHANGELOG.md)

**Mistbay（雾湾）** 是一套专为 Obsidian 桌面端打造的 **雾蓝液态玻璃（Liquid Glass）外观套件**，现已将 **主题本体（浅色 + 深色双模式）**、**原生整窗液态玻璃插件（`mistbay-glass`）** 与 **可选微动效片段（`Mistbay-motion`）** 完整整合至同一开源仓库。

> 只安装主题就能使用 CSS 磨砂效果。原生整窗透色另需 Mistbay Glass 插件，依赖 Obsidian 内置的 Electron 窗口接口。

![Mistbay 浅色液态玻璃实机效果](./docs/assets/mistbay-light-glass.png)

---

## 核心特性

- **浅色 + 深色双液态玻璃模式（v2.0 新增深色模式）**
  - **浅色雾湾（Light）**：柔和冰雾蓝基底 + 细微物理磨砂噪点 + 立体玻璃高光棱边 + 悬浮菜单双层光学折射倒角。
  - **深色雾湾（Dark）**：全新精雕深海雾蓝夜幕磨砂 + 冷月银折射高光边框 + 深色半透明 Bases 工作台玻璃卡片，暗光下通透且高对比度护眼。
- **原生整窗液态玻璃插件（`mistbay-glass`）**
  - **0%～100% 实时透明度滑块**：100% 为纯原生透色磨砂，0% 为不透明雾蓝底色；只调节背景遮罩层，**绝不淡化正文文字**。
  - **Windows 11 多材质切换**：支持 `Acrylic`（经典亚克力高透磨砂，推荐）、`Mica`（云母柔光）、`Tabbed`（深层云母）。
  - **macOS Vibrancy**：[原生调用通过，实测未观察到桌面透色](#macos-vibrancy-实测)。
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

## macOS Vibrancy 实测

**结论：在本次测试环境中，插件能调用原生接口，但窗口中央没有随桌面背景换色。** 如果你需要稳定的磨砂外观，可单独使用 Mistbay 主题。暂不把 macOS 整窗透色列为已验证功能。

2026-12-27，在 GitHub 托管的 Intel Mac（macOS 15.8.3）中打开 Obsidian 1.16.2、Electron 45.3.4，使用独立空库、Mistbay 2.0.0 浅色主题和默认 100% 透光设置。

- [原生调用记录](https://github.com/MarkusRushB/obsidian-mistbay/actions/runs/52063057020/job/160980337484)显示，启用时调用了 `setVibrancy("under-window")` 并挂载 `mistbay-glass`，卸载时调用了 `setVibrancy(null)` 并移除样式类。
- [画面对照记录](https://github.com/MarkusRushB/obsidian-mistbay/actions/runs/52063413908/job/160981441447)中，窗口后的纯色从红变蓝，窗外对照像素从 RGB(254, 2, 0) 变为 RGB(6, 0, 255)。窗口居中区域（宽、高各取一半）的平均红蓝通道差变化，在开启和卸载后均为 **0.00**。因此画面测试未通过。

这项检查只测背景透色，无法据此判断所有 Mac 的模糊效果。Apple 芯片、深色模式和其他系统版本尚未完成画面验证。可在 [Actions](https://github.com/MarkusRushB/obsidian-mistbay/actions/workflows/vibrancy.yml) 手动选择运行器复测。测试只使用临时库，不上传屏幕截图。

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

| 上游项目 | 雾湾使用的设计 | 版权与许可 |
| --- | --- | --- |
| [Glassive](https://github.com/Flyingfolder/obsidian-glassive) | 工作区的阅读层次和磨砂结构，适配至 [theme.css](theme/theme.css) | © 2026 Rowan · [MIT 原文](theme/LICENSE-Glassive.txt) |
| [Glass Scholar](https://github.com/sidny1988/Glass-Scholar) | 局部悬停反馈与交互表现的参考 | © 2026 Glass Scholar · [MIT 原文](theme/LICENSE-Glass-Scholar.txt) |

分发含上游代码的主题时，请一并保留对应的版权声明和许可全文。感谢两位上游作者。
