/*
 * ============================================================================
 * CLAVIS EXPLORER – UPDATE NEWS (CHANGELOG)
 * ============================================================================
 *
 * ANLEITUNG FÜR NEUE EINTRÄGE (KOPIERVORLAGE):
 * 1. Den Block unten kopieren und GANZ OBEN im Array `window.CLAVIS_UPDATE_NEWS`
 *    (direkt nach der öffnenden eckigen Klammer `[`) einfügen – neueste Updates
 *    stehen immer an erster Stelle!
 * 2. Eine eindeutige `id` vergeben (z. B. Datum + kurzes Stichwort). Sobald sich
 *    die `id` des obersten Eintrags ändert, sehen Bestandsnutzer automatisch den
 *    blauen Punkt am Menü-Button, das „NEU“-Badge und das Hinweisbanner.
 * 3. WICHTIG: Bei jedem neuen Update auch `CACHE_NAME` in `sw.js` um 1 erhöhen
 *    (z. B. von v9 auf v10), damit die PWA die neuen Dateien zuverlässig lädt!
 *
 * KOPIERVORLAGE:
 * {
 *     id: '2027-01-10-mein-update',
 *     date: '2027-01-10',
 *     version: 'v1.0.5',
 *     title: 'Kurzer, aussagekräftiger Titel des Updates',
 *     items: [
 *         'Erste Neuerung oder Verbesserung kurz beschrieben.',
 *         'Zweite Fehlerbehebung oder Anpassung.'
 *     ]
 * },
 * ============================================================================
 */

window.CLAVIS_UPDATE_NEWS = [
    {
        id: '2026-12-15-simultaneous-alarms',
        date: '2026-12-15',
        version: 'v1.0.4',
        title: 'Zuverlässigere gleichzeitige Alarme & Update-News',
        items: [
            'Gleichzeitige Timer-, Kalender- und To-Do-Alarme deutlich verbessert: Mehrkanal-Wiedergabe über die Web Audio API kombiniert mit robustem HTML5-Audio-Fallback und Mobile-Keep-Alive – speziell optimiert für iOS und iPadOS.',
            'Wiederholungsintervall beim Kalender-Alarm auf 6 Sekunden verlängert, damit der Alarmton vollständig und ohne vorzeitiges Abschneiden abgespielt wird.',
            'Neues Update-News-System im Hauptmenü integriert: Neuerungen und Verbesserungen lassen sich ab sofort direkt im In-App-Fenster oder in der Vollansicht nachlesen.'
        ]
    },
    {
        id: '2026-11-28-release-v1-0',
        date: '2026-11-28',
        version: 'v1.0',
        title: 'Erstveröffentlichung von Clavis Explorer RE v1.0',
        items: [
            'Anpassbare Startseite & installierbare PWA (inkl. iOS-/iPadOS-Unterstützung) mit frei konfigurierbaren Tabs, dynamischen Mehrspalten-Widgets, Drag & Drop sowie Offline-Support.',
            'Umfangreiche Produktivitäts-Widgets: Lesezeichen mit Bookmark-Finder, formatierbare Notizen, To-Do-Liste mit Alarmen, Kalender mit Terminerinnerungen, Timer/Stoppuhr sowie Taschenrechner.',
            'Medien-, Info- & KI-Widgets: Web-Radio mit lokaler Aufnahmefunktion, TV-/Videoplayer (Live-TV & lokale Videos), Bilder-Slideshow, Wetteranzeige, RSS-Laufband & RSS-Feeds, Wikipedia-Widget, Übersetzer mit Sprachausgabe sowie KI-Assistent.',
            'Konsequenter Datenschutz-Fokus: Alle Einstellungen und Inhalte bleiben rein lokal auf dem eigenen Gerät (localStorage & IndexedDB) – inklusive JSON-Export und -Import für eigene Sicherungen.'
        ]
    }
];
