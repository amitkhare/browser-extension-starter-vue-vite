import browser from 'webextension-polyfill';

browser.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'buttonClicked') {
    console.log('Content script received button click');
    alert('Hello from the extension!');
  }
  return true;
});

console.log('Content script loaded');
