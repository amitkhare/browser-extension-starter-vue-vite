<template>
  <div class="container">
    <h1>Browser Extension</h1>
    <p>Your extension is working!</p>
    <button @click="handleClick">Click Me</button>
  </div>
</template>

<script setup>
import browser from 'webextension-polyfill';

async function handleClick() {
  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
  await browser.tabs.sendMessage(tab.id, { action: 'buttonClicked' });
  console.log('Message sent to content script');
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  width: 300px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.container {
  padding: 16px;
}

h1 {
  font-size: 18px;
  margin-bottom: 8px;
  color: #333;
}

p {
  color: #666;
  margin-bottom: 16px;
}

button {
  background: #4285f4;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

button:hover {
  background: #3367d6;
}
</style>
