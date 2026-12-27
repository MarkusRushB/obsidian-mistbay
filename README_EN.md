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
  - **macOS Vibrancy** — [Native calls passed, but no desktop color came through in the tested window](#macos-vibrancy-test).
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

## macOS Vibrancy test

On 2026-12-27 we tested Mistbay 2.0.0 in light mode at 100% transmission in an empty vault on an Intel GitHub runner with macOS 15.8.3, Obsidian 1.16.2 and Electron 45.3.4. The [native check](https://github.com/MarkusRushB/obsidian-mistbay/actions/runs/52063057020/job/160980337484) confirmed that the plugin called `setVibrancy("under-window")` and reset it to `null` on unload.

The [visual check](https://github.com/MarkusRushB/obsidian-mistbay/actions/runs/52063413908/job/160981441447) failed. A control pixel outside the window switched from RGB(254, 2, 0) to RGB(6, 0, 255). The change in mean red minus blue in the central half of the window along both axes was 0.00 with the plugin active and 0.00 after unloading it. Use the CSS theme alone for a predictable appearance. This test does not establish the behavior on Apple silicon, in dark mode or on other macOS releases.

## Credits & License

- Released under the [MIT License](./LICENSE).
- [Glassive](https://github.com/Flyingfolder/obsidian-glassive) by Rowan informed the workspace hierarchy and frost layers adapted in [theme.css](theme/theme.css). © 2026 Rowan · [MIT notice](theme/LICENSE-Glassive.txt).
- [Glass Scholar](https://github.com/sidny1988/Glass-Scholar) inspired hover feedback and local interactions. © 2026 Glass Scholar · [MIT notice](theme/LICENSE-Glass-Scholar.txt).

Keep the relevant copyright and permission notices when redistributing adapted code.
