const secondsInput = document.getElementById("seconds");
const statusEl = document.getElementById("status");

async function currentTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

function setStatus(text) {
  statusEl.textContent = text;
}

document.querySelectorAll(".presets button").forEach((button) => {
  button.addEventListener("click", () => {
    secondsInput.value = button.dataset.sec;
  });
});

document.getElementById("enable").addEventListener("click", async () => {
  const tab = await currentTab();
  if (!tab?.id) return;

  const seconds = Math.max(5, Number(secondsInput.value) || 30);
  secondsInput.value = seconds;

  await chrome.runtime.sendMessage({
    type: "setConfig",
    tabId: tab.id,
    enabled: true,
    intervalSeconds: seconds
  });

  setStatus(`On — reloading every ${seconds}s`);
  chrome.tabs.reload(tab.id);
});

document.getElementById("disable").addEventListener("click", async () => {
  const tab = await currentTab();
  if (!tab?.id) return;

  await chrome.runtime.sendMessage({
    type: "setConfig",
    tabId: tab.id,
    enabled: false
  });

  setStatus("Off");
});

(async () => {
  const tab = await currentTab();
  if (!tab?.id) {
    setStatus("No active tab");
    return;
  }

  const data = await chrome.storage.local.get({ tabs: {} });
  const cfg = data.tabs[tab.id];

  if (cfg?.enabled) {
    secondsInput.value = cfg.intervalSeconds;
    setStatus(`On — reloading every ${cfg.intervalSeconds}s`);
  } else {
    setStatus("Off");
  }
})();

