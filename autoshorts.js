let config = {
    active: true,
    showFloatingButton: true,
    pauseOnComments: true
}

let navTimer = null;

// Load initial settings and listen to any changes in settings popup
chrome.storage.local.get(config, (salvo) => {
    config = salvo;
    scheduleCheck();
});

// Execute changes at settings
chrome.storage.onChanged.addListener((changes) => {
    for(let key in changes){
        config[key] = changes[key].newValue;
    }
    refreshFloatingButton();
});

// Check if comments panel is open
function isCommentsPanelVisible() {
    const panel = document.querySelector(
        'ytd-engagement-panel-section-list-renderer[target-id="engagement-panel-comments-section"]'
    );
    if(!panel) return false;

    return panel.getAttribute("visibility") === "ENGAGEMENT_PANEL_VISIBILITY_EXPANDED";
}

// Create or refresh Floating button when in YouTube Shorts feed;
function refreshFloatingButton(){
    const inShortsPage = window.location.pathname.startsWith("/shorts/");
    let button = document.getElementById("ext-autoshorts-scroll-button");

    if(!inShortsPage || !config.showFloatingButton){
        if(button) button.remove();
        return;
    }

    if(!button){
        button = document.createElement("button");
        button.id = "ext-autoshorts-scroll-button";
        Object.assign(button.style, {
            position: "fixed",
            bottom: "24px",
            right: "24px",
            zIndex: "9999",
            padding: "10px 14px",
            borderRadius: "20px",
            border: "none",
            fontSize: "13px",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
            transition: "all 0.2 ease"
        });

        button.addEventListener("click", () => {
            const newState = !config.active;
            chrome.storage.local.set({ active: newState });
        });

        document.body.appendChild(button);
    }

    // Update floating button style activate/deactivate
    const floatingButtonText = config.active ? chrome.i18n.getMessage("floatingButtonOn") : chrome.i18n.getMessage("floatingButtonOff");
    if(button.textContent !== floatingButtonText){
        button.textContent = floatingButtonText;
        button.style.backgroundColor = config.active ? "#679631" : "#272727";
        button.style.color = config.active ? "#ffffff" : "#aaaaaa";
    }
}

function goToNextShort() {
    const container = document.querySelector("#shorts-container");
    if(container){
        container.scrollBy({
            top: window.innerHeight,
            behavior: "smooth"
        });
    }

    const nextButton = document.querySelector('#navigation-button-down button, button[aria-label*="Próximo"], button[aria-label*="Next"]');
    if(nextButton){
        nextButton.click();
        return;
    }
}

function checkVideo(video) {
    if (video.dataset.checked === "true") return;
    video.dataset.checked = "true";

    let lastTime = 0;
    let alreadyScrolled = false;

    // Reset video controls when video starts or changes
    video.addEventListener("loadeddata", () => {
        lastTime = 0;
        alreadyScrolled = false;
    });

    video.addEventListener("timeupdate", () => {
        // 1. Check if URL in at /shorts/ and if the ext is on
        if (!window.location.pathname.startsWith("/shorts/") || !config.active) return;

        // 2. If toggle is true and the comments panel is open, don't go to next short
        // just repeat current video
        if(config.pauseOnComments && isCommentsPanelVisible()) return;

        if (video.paused || !video.duration || isNaN(video.duration)) return;

        // 3. Check if video is on the screen
        const rect = video.getBoundingClientRect();
        const isVisible = rect.top >= 0 && rect.top < window.innerHeight / 2;
        if(!isVisible) {
            lastTime = 0;
            alreadyScrolled = false;
            return;
        }

        const currentTime = video.currentTime;

        // 4. Detect if video started to repeat (100% length)
        if(lastTime > video.duration * 0.5 && currentTime < 0.5 && !alreadyScrolled){
            alreadyScrolled = true;
            //console.log("Vídeo ended and starting to loop! Next...");
            goToNextShort();
        }
        lastTime = currentTime;
    });
}

function checkAndInit(){
    refreshFloatingButton();
    if(window.location.pathname.startsWith("/shorts/")){
        document.querySelectorAll("video").forEach(checkVideo);
    }
}

// Safe schedule (debounce) to prevent multiple triggers that could freeze browser
function scheduleCheck(){
    // Clear last schedule if user navigated too fast
    if(navTimer){
        clearTimeout(navTimer);
    }
    navTimer = setTimeout(checkAndInit, 300);
}

// 1. Official youtube event when navigation is concluded
window.addEventListener("yt-navigate-finish", scheduleCheck);

// 2. Next/Back browser buttons (replace setInterval)
window.addEventListener("popstate", scheduleCheck);

// 3. Observe with debounce. Ignore mutations caused by the button itself
const observer = new MutationObserver((mutations) => {
    const onlyFloatingButton = mutations.every(
        (m) => m.target.id === "ext-autoshorts-scroll-button" || Array.from(m.addedNodes).some((n) => n.id === "ext-autoshorts-scroll-button")
    )
    if(onlyFloatingButton) return;

    scheduleCheck();
});

observer.observe(document.body, { childList: true, subtree: true });

// 4. Init exec
scheduleCheck();
