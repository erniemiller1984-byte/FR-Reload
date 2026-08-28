chrome.runtime.sendMessage({ type: "getConfig" }, (config) => {
  if (!config?.enabled) return;

  const seconds = Math.max(5, Number(config.intervalSeconds) || 30);
  window.setTimeout(() => {
    location.reload();
  }, seconds * 1000);
});

