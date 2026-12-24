# Mistbay · Liquid Glass Theme Suite for Obsidian

[中文文档](./README.md) | [Changelog](./CHANGELOG.md)

**Mistbay** is a misty-blue **Liquid Glass** visual suite for Obsidian Desktop, bundling the **Light & Dark dual-mode theme**, the **native OS translucency plugin (`mistbay-glass`)**, and the **optional micro-interaction snippet (`Mistbay-motion.css`)** into one clean repository.

> ✨ Zero external launchers, zero Python helpers, zero background daemons. Powered directly by Obsidian's built-in Electron runtime (`setBackgroundMaterial` on Windows 11 / `setVibrancy` on macOS) while keeping all text crisp and fully opaque.

![Mistbay Light Liquid Glass Preview](./docs/assets/mistbay-light-glass.png)

---

## Highlights

- **Light & Dark Liquid Glass (Dark Mode added in v2.0)**
  - **Light Mistbay**: Soft glacier-blue frost, subtle micro-grain noise, specular glass ridges, and dual-layer refractive bevels on floating popups.
  - **Dark Mistbay**: Deep slate-blue nocturnal glass, cool moonlight rim highlights, dark translucent Bases cards, and high-contrast readable typography.
- **Native Translucency Plugin (`mistbay-glass`)**
  - **0%–100% Live Translucency Slider**: `100%` reveals full native Acrylic blur; `0%` fades to an opaque misty-blue backdrop without ever dimming text.
  - **Windows 11 Material Picker**: Switch smoothly between `Acrylic` (recommended), `Mica`, and `Tabbed`.
  - **macOS Vibrancy Support**: Automatically attempts native `under-window` vibrancy on macOS.
  - **Clean Teardown**: Switching themes or disabling the plugin restores your original window material and background color automatically.
- **Optional Motion Snippet (`Mistbay-motion.css`)**
  - Subtle specular glint (`mb-glint`) and gentle popup rise (`mb-rise`) on both Light and Dark modes without causing layout shift.
  - Respects `prefers-reduced-motion` and `prefers-reduced-transparency`.

---

## Installation

### Quick Script

**Windows (PowerShell):**
```powershell
.\scripts\install.ps1 -VaultPath "D:\Path\To\YourVault"
```

**macOS / Linux:**
```bash
chmod +x ./scripts/install.sh
./scripts/install.sh "/path/to/your/ObsidianVault"
```

### Enable in Obsidian
1. `Settings → Appearance → Themes` → select **`Mistbay`** (Light or Dark).
2. `Settings → Appearance → CSS snippets` → toggle **`Mistbay-motion`** (optional).
3. `Settings → Community plugins` → enable **`Mistbay Glass · 雾湾液态玻璃`**.

---

## Credits & License

- Released under the [MIT License](./LICENSE).
- Workspace frost and interaction adaptations inspired by [Glassive](https://github.com/Flyingfolder/obsidian-glassive) and [Glass Scholar](https://github.com/sidny1988/Glass-Scholar); both upstream MIT notices are preserved in `theme/`.
