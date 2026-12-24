const { Plugin, PluginSettingTab, Setting, Notice } = require("obsidian");

const DEFAULT_SETTINGS = {
  level: 100,
  material: "acrylic"
};

const VALID_MATERIALS = ["acrylic", "mica", "tabbed"];

class GlassSettings extends PluginSettingTab {
  display() {
    const box = this.containerEl;
    box.empty();
    const glass = this.plugin;
    const isWin = process.platform === "win32";
    const isMac = process.platform === "darwin";

    box.createEl("h2", { text: "雾湾液态玻璃 · Mistbay Glass" });

    let slider;
    const opacityRow = new Setting(box).setName("窗口透明度 / Glass Translucency");
    const updateDesc = () => {
      const modeHint = document.body.classList.contains("theme-dark") ? "深色雾蓝" : "浅色雾蓝";
      opacityRow.setDesc(
        `当前 ${glass.level}% · 100% 为原生透色磨砂，0% 为不透明${modeHint}底。仅调节背景遮罩，文字始终保持清晰不透明。`
      );
    };
    opacityRow.addSlider((s) => {
      slider = s;
      s.setLimits(0, 100, 1)
        .setValue(glass.level)
        .setDynamicTooltip()
        .onChange((value) => {
          glass.changeLevel(value);
          updateDesc();
        });
    });
    updateDesc();

    if (isWin) {
      new Setting(box)
        .setName("Windows 11 原生玻璃材质 / Window Material")
        .setDesc("Acrylic 为经典高透亚克力磨砂（推荐）；Mica / Tabbed 为系统壁纸柔光云母材质。")
        .addDropdown((dd) => {
          dd.addOption("acrylic", "Acrylic · 亚克力毛玻璃（推荐）")
            .addOption("mica", "Mica · 云母柔光")
            .addOption("tabbed", "Tabbed · 深层云母")
            .setValue(glass.material)
            .onChange((value) => glass.changeMaterial(value));
        });
    }

    new Setting(box)
      .setName("恢复默认 / Reset to Default")
      .setDesc("将窗口透明度恢复到 100% 原生磨砂，材质恢复为 Acrylic。")
      .addButton((b) =>
        b.setButtonText("恢复默认设置").onClick(() => {
          slider.setValue(100);
          glass.level = 100;
          glass.material = "acrylic";
          glass.apply();
          glass.scheduleSave();
          this.display();
        })
      );

    const envNote = isWin
      ? "当前运行于 Windows：同时支持 Mistbay 浅色与深色主题。切换其他主题、关闭插件或系统停用透明效果时，会自动恢复普通窗口材质。"
      : isMac
      ? "当前运行于 macOS：自动尝试启用原生 under-window Vibrancy 毛玻璃，同时支持 Mistbay 浅色与深色主题。"
      : "原生整窗玻璃材质仅支持 Windows 11 与 macOS；在当前平台上将自动保持 Mistbay 纯 CSS 光学磨砂效果。";

    box.createEl("p", { text: envNote, cls: "setting-item-description" });
  }
}

module.exports = class MistbayGlass extends Plugin {
  async onload() {
    const isWin = process.platform === "win32";
    const isMac = process.platform === "darwin";
    if (!isWin && !isMac) return;

    const data = await this.loadData();
    this.level = Number.isInteger(data?.level)
      ? Math.min(100, Math.max(0, data.level))
      : DEFAULT_SETTINGS.level;
    this.material = VALID_MATERIALS.includes(data?.material)
      ? data.material
      : DEFAULT_SETTINGS.material;

    this.addSettingTab(new GlassSettings(this.app, this));

    this.app.workspace.onLayoutReady(() => {
      if (this.closed) return;
      this.win = window.electronWindow;
      const canWin = isWin && typeof this.win?.setBackgroundMaterial === "function";
      const canMac = isMac && typeof this.win?.setVibrancy === "function";
      if (!canWin && !canMac) {
        new Notice("雾湾液态玻璃需要支持原生磨砂的 Windows 11 / macOS 及新版 Obsidian。");
        return;
      }

      this.registerEvent(
        this.app.workspace.on("css-change", () => {
          clearTimeout(this.refreshTimer);
          this.refreshTimer = setTimeout(() => this.apply(), 120);
        })
      );
      this.apply();
    });
  }

  changeLevel(value) {
    this.level = Math.min(100, Math.max(0, Math.round(value)));
    this.tint();
    this.scheduleSave();
  }

  changeMaterial(value) {
    if (!VALID_MATERIALS.includes(value)) return;
    this.material = value;
    if (this.active && process.platform === "win32" && this.win && !this.win.isDestroyed()) {
      try {
        this.win.setBackgroundMaterial(this.material);
      } catch (err) {
        console.error("Mistbay material switch failed", err);
      }
    } else {
      this.apply();
    }
    this.scheduleSave();
  }

  scheduleSave() {
    clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => {
      this.saveTimer = null;
      this.saveData({ level: this.level, material: this.material }).catch(() =>
        new Notice("雾湾设置保存失败")
      );
    }, 180);
  }

  tint() {
    document.body.style.setProperty("--mistbay-cover", String((100 - this.level) / 100));
  }

  apply() {
    if (this.closed || !this.win || this.win.isDestroyed()) return;
    const body = document.body;
    const isLight = body.classList.contains("theme-light");
    const isDark = body.classList.contains("theme-dark");
    const nativeReady = getComputedStyle(body).getPropertyValue("--mistbay-native").trim() === "1";

    if ((!isLight && !isDark) || !nativeReady) {
      this.reset();
      return;
    }

    try {
      if (!this.active) {
        this.previous = typeof this.win.getBackgroundColor === "function"
          ? this.win.getBackgroundColor()
          : null;
      }
      if (process.platform === "win32" && typeof this.win.setBackgroundMaterial === "function") {
        this.win.setBackgroundMaterial(this.material);
      } else if (process.platform === "darwin" && typeof this.win.setVibrancy === "function") {
        this.win.setVibrancy("under-window");
      }
      if (typeof this.win.setBackgroundColor === "function") {
        this.win.setBackgroundColor("#00000000");
      }
      this.active = true;
      this.tint();
      body.classList.add("mistbay-glass");
    } catch (err) {
      this.reset();
      console.error("Mistbay Glass apply error:", err);
      new Notice("雾湾未能启用原生液态玻璃，已自动回退为标准磨砂主题。");
    }
  }

  reset() {
    const body = document.body;
    body.classList.remove("mistbay-glass");
    body.style.removeProperty("--mistbay-cover");
    if (this.active && this.win && !this.win.isDestroyed()) {
      try {
        if (process.platform === "win32" && typeof this.win.setBackgroundMaterial === "function") {
          this.win.setBackgroundMaterial("auto");
        } else if (process.platform === "darwin" && typeof this.win.setVibrancy === "function") {
          this.win.setVibrancy(null);
        }
        if (typeof this.win.setBackgroundColor === "function") {
          const fallback = body.classList.contains("theme-dark") ? "#18232f" : "#fcfdff";
          this.win.setBackgroundColor(this.previous || fallback);
        }
      } catch (err) {
        console.error("Mistbay Glass reset error:", err);
      }
    }
    this.active = false;
  }

  onunload() {
    this.closed = true;
    clearTimeout(this.refreshTimer);
    if (this.saveTimer) {
      clearTimeout(this.saveTimer);
      this.saveTimer = null;
      this.saveData({ level: this.level, material: this.material }).catch(() => {});
    }
    this.reset();
  }
};
