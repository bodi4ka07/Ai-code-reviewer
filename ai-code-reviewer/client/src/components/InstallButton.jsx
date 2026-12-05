import { useInstall } from '../install.js';
import { Icon } from './Icon.jsx';

// Кнопка встановлення застосунку. Видима лише там, де це можливо:
// у браузерах з підтримкою встановлення і поки застосунок ще не встановлено.
export default function InstallButton() {
  const { canInstall, iosHint, install } = useInstall();

  if (canInstall) {
    return (
      <button className="install" onClick={install}>
        <Icon name="download" /> Встановити застосунок
      </button>
    );
  }
  if (iosHint) {
    return <p className="install-hint">Щоб встановити застосунок, натисніть «Поділитися», а потім «На початковий екран».</p>;
  }
  return null;
}
