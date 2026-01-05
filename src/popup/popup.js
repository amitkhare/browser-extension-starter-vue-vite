import browser from 'webextension-polyfill';

document.getElementById('actionBtn').addEventListener('click', async () => {
  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
  
  await browser.tabs.sendMessage(tab.id, { action: 'buttonClicked' });
  console.log('Message sent to content script');
});
