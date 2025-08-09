chrome.commands.onCommand.addListener((command) => {
  if (command === "show_tab_switcher") {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      chrome.scripting.executeScript({
        target: { tabId: tabs[0].id },
        files: ["overlay.js"]
      });
    });
  }
});