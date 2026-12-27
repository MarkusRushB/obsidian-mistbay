
// Appended only to the disposable CI copy. Forward all calls to the real window.
const MistbayUnderTest = module.exports;
module.exports = class Probe extends MistbayUnderTest {
  async onload() {
    await super.onload();
    this.app.workspace.onLayoutReady(async () => {
      const calls = [];
      const win = window.electronWindow;
      const write = text => this.app.vault.adapter.write("result.txt", text);
      try {
        if (process.platform !== "darwin" || !win?.setVibrancy) {
          throw Error("No native setVibrancy on window.electronWindow");
        }
        const original = win.setVibrancy.bind(win);
        win.setVibrancy = value => {
          original(value);
          calls.push(value);
        };
        for (let i = 0; i < 40 && !this.active; i++) {
          await new Promise(resolve => setTimeout(resolve, 250));
          this.apply();
        }
        this.apply();
        if (!this.active || !document.body.classList.contains("mistbay-glass") ||
            calls.at(-1) !== "under-window") throw Error("Vibrancy did not activate");
        this.onunload();
        if (calls.at(-1) !== null || document.body.classList.contains("mistbay-glass")) {
          throw Error("Vibrancy did not reset");
        }
        await write("PASS Electron " + process.versions.electron + " " + JSON.stringify(calls));
      } catch (error) {
        await write("FAIL " + error.message + " " + JSON.stringify(calls));
      }
    });
  }
};
