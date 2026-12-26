# 🎬 AutoShorts for YouTube - Auto Scroll YouTube Shorts

A lightweight, open-source browser extension for **Chromium-based browsers** (Chrome, Edge, Brave, Opera, Vivaldi, etc.) and **Firefox** that automatically scrolls to the next YouTube Short as soon as the current video finishes playing completely.

---

## ✨ Features

* **100% Accurate Playback Detection:** Detects the exact moment a video finishes its full loop (without cutting off the ending audio or frames) and smoothly advances to the next Short.
* **SPA Navigation Support:** Works seamlessly whether you open a direct `/shorts/...` link or navigate internally from the YouTube homepage without reloading.
* **On-Screen Floating Toggle:** Quickly enable or disable auto-scrolling with a single click directly on the Shorts player.
* **Smart Comment Pause:** Automatically pauses auto-scrolling while the comments panel is open so you can read or reply without interruption.
* **Clean Configuration Popup:** Easily customize all settings from the extension toolbar icon.
* **Privacy First:** Zero tracking, zero analytics, and no external network requests.

---

## 📥 Official Downloads

* **Microsoft Edge (Edge Add-ons):** [https://microsoftedge.microsoft.com/addons/detail/ngapdmnhbhgnbflghinpolphgighpalg](https://microsoftedge.microsoft.com/addons/detail/ngapdmnhbhgnbflghinpolphgighpalg)
* **Mozilla Firefox (Firefox Add-ons / AMO):** [https://addons.mozilla.org/en-US/firefox/addon/autoshorts-for-youtube/](https://addons.mozilla.org/en-US/firefox/addon/autoshorts-for-youtube/)
* **Chrome & Other Chromium Browsers:** Manual installation below.

---

## 🚀 Manual Installation (Developer Mode)

1. Download or clone this repository:
   ```bash
   git clone https://github.com/renan-rs/autoshorts
   ```

### Chromium Browsers (Chrome, Edge, Brave, etc.):
1. Open `chrome://extensions` (Chrome), `edge://extensions` (Edge), or `brave://extensions` (Brave).
2. Enable **Developer mode** in the top corner.
3. Click **Load unpacked** and select the project folder.

### Mozilla Firefox:
1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on...**.
3. Select the `manifest.json` file inside the project folder.

---

## ⚙️ Popup Settings

Click the extension icon in your browser toolbar to configure:

* **Enable auto-scroll:** Turn the automatic scrolling behavior on or off.
* **Show floating button on screen:** Show or hide the quick toggle button (`Auto Scroll: ON / OFF`) in the bottom-right corner of the Shorts player.
* **Pause when comments are open:** Prevent the video from advancing while the comments section is expanded.

You may want to pin the extension.

---

## 📁 Project Structure

```text
├── icons/              # Extension icons (16x16, 48x48, 96x96, 128x128)
├── content.js          # Video monitoring and auto-scroll logic
├── manifest.json       # Extension configuration and permissions (Manifest V3)
├── popup.html          # Settings popup UI
├── popup.js            # Local preference storage logic (storage.local)
├── PRIVACY.js          # Privacy Policy
├── LICENSE             # MIT License
└── README.md           # Project documentation
```

---

## 🔒 Privacy

This extension only uses the `storage` permission (`chrome.storage.local`) to save your preferences locally on your device. No personal data or browsing history is ever collected, stored externally, or shared.

---

## 📄 License

This project is licensed under the MIT License. Feel free to use, modify, and contribute.
