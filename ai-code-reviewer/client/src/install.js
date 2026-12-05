import { useEffect, useState } from 'react';

// Браузер повідомляє, що застосунок можна встановити, подією beforeinstallprompt.
// Вона може надійти раніше, ніж з'явиться кнопка, тому подію ловимо на рівні модуля і зберігаємо.
let deferred = null;
const listeners = new Set();
const notify = () => listeners.forEach((fn) => fn());

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferred = event;
  notify();
});
window.addEventListener('appinstalled', () => {
  deferred = null;
  notify();
});

// Застосунок уже відкрито у власному вікні, а не у вкладці браузера
const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
// Safari на iOS не має події встановлення: там застосунок додають через меню «Поділитися»
const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

export function useInstall() {
  const [, rerender] = useState(0);
  useEffect(() => {
    const update = () => rerender((n) => n + 1);
    listeners.add(update);
    return () => listeners.delete(update);
  }, []);

  const install = async () => {
    if (!deferred) return;
    const event = deferred;
    deferred = null; // подію можна використати лише один раз
    notify();
    event.prompt();
    await event.userChoice.catch(() => {});
  };

  return { canInstall: Boolean(deferred), iosHint: isIos() && !isStandalone(), install };
}
