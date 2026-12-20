const defaultConfig = {
    active: true,
    showFloatingButton: true,
    pauseOnComments: true
};

document.addEventListener("DOMContentLoaded", () => {
    // replace with i18n messages
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        const message = chrome.i18n.getMessage(key);
        if (message) {
            el.textContent = message;
        }
    });

    // Handling placeholders and attributes (like title or placeholder)
    // document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    //     const key = el.getAttribute("data-i18n-placeholder");
    //     el.placeholder = chrome.i18n.getMessage(key);
    // });

    // Loading saved state
    chrome.storage.local.get(defaultConfig, (config) => {
        document.getElementById("active").checked = config.active;
        document.getElementById("showFloatingButton").checked = config.showFloatingButton;
        document.getElementById("pauseOnComments").checked = config.pauseOnComments;
    });

    // Save when user change settings
    ["active", "showFloatingButton", "pauseOnComments"].forEach((id) => {
        document.getElementById(id).addEventListener("change", (e) => {
            chrome.storage.local.set({ [id]: e.target.checked });
        });
    });
});
