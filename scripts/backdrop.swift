// A solid background below normal windows in the disposable macOS runner.
import AppKit

let app = NSApplication.shared
app.setActivationPolicy(.accessory)
let panel = NSWindow(contentRect: NSScreen.main!.frame, styleMask: .borderless,
                     backing: .buffered, defer: false)
panel.level = NSWindow.Level(rawValue: NSWindow.Level.normal.rawValue - 1)
panel.ignoresMouseEvents = true
panel.backgroundColor = .red
panel.orderFrontRegardless()
Timer.scheduledTimer(withTimeInterval: 0.1, repeats: true) { _ in
    panel.backgroundColor = FileManager.default.fileExists(atPath: "blue") ? .blue : .red
}
app.run()
