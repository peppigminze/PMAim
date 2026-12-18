/* pm-setup.js – bindet die gemeinsame peppigminze-Leiste (pm-kit.js) an PMAim an:
   Rück-Link zum Hub, Ton-Knopf und das einheitliche Anleitungs-Fenster im Hauptmenü.
   Während des Trainings bleibt alles ausgeblendet (Maus ist gefangen, nichts soll ablenken). */
(function () {
  'use strict';
  if (!window.PMKit) return;

  var VOL_KEY = 'pmaim.pmkit.lastVolume';
  function volSlider() {
    return document.querySelector('[data-k="vol"]');
  }
  // Über den bestehenden Lautstärke-Regler, damit PMAim selbst speichert und die Anzeige nachzieht
  function setVolume(v) {
    var el = volSlider();
    if (!el) return;
    el.value = String(v);
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }

  window.pmKit = PMKit.mount({
    id: 'pmaim',
    name: 'PMAim',
    container: document.getElementById('pmTop'), // eigene Zeile über dem Titel, wie in den neuen Apps
    plain: true,
    theme: {
      bg: '#0b1219',
      surface: '#111c26',
      text: '#ece8e1',
      muted: '#8b97a5',
      accent: '#ff4655',
      onAccent: '#0b1219', // Weiss auf #ff4655 hätte nur 3.4:1
      line: '#243445',
      lineStrong: 'rgba(255, 70, 85, 0.55)',
      font: "'Rajdhani', 'Segoe UI', system-ui, sans-serif",
      radius: 2,
    },
    mode: function () {
      var menu = document.getElementById('menu');
      return menu && menu.classList.contains('show') ? 'home' : 'off';
    },
    sound: {
      get: function () {
        var el = volSlider();
        return !!el && parseFloat(el.value) > 0;
      },
      set: function (on) {
        var el = volSlider();
        if (!el) return;
        if (on) {
          var last = parseFloat(localStorage.getItem(VOL_KEY));
          setVolume(last > 0 ? last : 0.5);
        } else {
          try {
            localStorage.setItem(VOL_KEY, el.value);
          } catch (e) {}
          setVolume(0);
        }
      },
    },
    info: {
      title: 'So trainierst du mit PMAim',
      intro: 'Aimtrainer mit deiner echten Valorant-Sensitivität, direkt im Browser. Gespielt wird mit Maus und Tastatur.',
      sections: [
        {
          h: 'Ablauf',
          list: [
            'Modus wählen, Dauer einstellen und «Start» drücken.',
            'Beim Start wird die Maus gefangen (Pointer Lock). Erlaubt der Browser das nicht, läuft der Trainer im Cursor-Modus.',
            'Rechts stellst du Sensitivität, FOV, Lautstärke und Fadenkreuz ein.',
          ],
        },
        {
          h: 'Modi',
          keys: [
            ['Gridshot', '3 Kugeln gleichzeitig auf einem Raster – Klick-Speed und Genauigkeit'],
            ['Flick', 'Eine Kugel an zufälliger Position – schnelle, saubere Flicks'],
            ['Microflick', 'Kleine Ziele nahe beieinander – Feinmotorik'],
            ['Tracking', 'Linke Maustaste halten und auf der bewegten Kugel bleiben'],
            ['Headshot-Bots', 'Strafende Gegner: Kopf = sofort Kill, Körper = 3 Treffer'],
            ['Reaktion', 'Warte auf Grün, dann klicken – 5 Runden mit Weltvergleich'],
          ],
        },
        {
          h: 'Tasten',
          keys: [
            ['Maus', 'Zielen und schiessen'],
            ['Esc', 'Pause'],
            ['R', 'Neustart'],
            ['Leertaste', 'Im Reaktionstest statt Klick'],
          ],
        },
        {
          h: 'Sensitivität',
          p: 'Trag «Valorant-Sens» und «Echte Maus-DPI» ein. «Maus kalibrieren» misst mit einem 10-cm-Lineal genau, wie viele Counts im Browser ankommen.',
        },
      ],
    },
  });
})();
