const DEFAULT_SECONDS = 30;

async function getTabsConfig() {
  const data = await chrome.storage.local.get({ tabs: {} });
  return data.tabs || {};
}

async function setTabsConfig(tabs) {
  await chrome.storage.local.set({ tabs });
}

async function updateBadge(tabId) {
  const tabs = await getTabsConfig();
  const cfg = tabs[tabId];

  if (cfg?.enabled) {
    await chrome.action.setBadgeText({ tabId, text: "ON" });
    await chrome.action.setBadgeBackgroundColor({ tabId, color: "#1b5e20" });
    await chrome.action.setTitle({
      tabId,
      title: `FR Auto Refresh: every ${cfg.intervalSeconds}s`
    });
  } else {
    await chrome.action.setBadgeText({ tabId, text: "" });
    await chrome.action.setTitle({ tabId, title: "FR Auto Refresh" });
  }
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  (async () => {
    if (message.type === "getConfig") {
      const tabId = sender.tab?.id;
      if (!tabId) {
        sendResponse({ enabled: false });
        return;
      }
      const tabs = await getTabsConfig();
      sendResponse(tabs[tabId] || { enabled: false, intervalSeconds: DEFAULT_SECONDS });
      return;
    }

    if (message.type === "setConfig") {
      const tabId = message.tabId;
      const tabs = await getTabsConfig();
      if (message.enabled) {
        tabs[tabId] = {
          enabled: true,
          intervalSeconds: Math.max(5, Number(message.intervalSeconds) || DEFAULT_SECONDS)
        };
      } else {
        delete tabs[tabId];
      }
      await setTabsConfig(tabs);
      await updateBadge(tabId);
      sendResponse({ ok: true });
    }
  })();

  return true;
});

chrome.tabs.onRemoved.addListener(async (tabId) => {
  const tabs = await getTabsConfig();
  if (tabs[tabId]) {
    delete tabs[tabId];
    await setTabsConfig(tabs);
  }
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo) => {
  if (changeInfo.status === "complete") {
    updateBadge(tabId);
  }
});

