const defaultConfig = {
    active: true,
    showFloatingButton: true,
    pauseOnComments: true
};

document.addEventListener("DOMContentLoaded", () => {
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
