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
        id: '2026-12-23-ios-yt-app-mode-and-tv-toolbar-fix',
        date: '2026-12-23',
        version: 'v1.0.8',
        title: 'iOS-/iPadOS-Optimierungen: Neuer „📱 YT-App“-Modus für YouTube Premium & TV-Widget-Korrektur',
        items: [
            'Neuer dritter Player-Modus „📱 YT-App“ im YouTube RSS-Feed-Widget (Umschalter jetzt dreistufig: „🔒 Privat“ ↔ „▶ YT-Konto“ ↔ „📱 YT-App“, synchronisiert mit der Großansicht / Theater-Ansicht und pro Widget gespeichert).',
            'Hintergrund für iOS-/iPadOS-Nutzer: Aufgrund von Apples WebKit-Sicherheits- und Datenschutzvorgaben (Blockieren von Drittanbieter-Cookies in eingebetteten Iframes sowie isolierter Speicher für Home-Bildschirm-PWAs) kann ein eingebetteter YouTube-Player unter iOS/iPadOS ein aktives YouTube-Premium-Abo technisch bedingt nicht zuverlässig erkennen – anders als am PC oder unter Android.',
            'Mit dem neuen Modus „📱 YT-App“ wird jedes angetippte Video direkt in der nativen YouTube-App (bzw. auf YouTube im Browser) geöffnet, sodass Videos mit deinem YouTube-Premium-Abo auch auf iPhone und iPad zuverlässig werbefrei laufen – inklusive Bild-in-Bild und Hintergrundwiedergabe. Im Clavis Explorer wird das Video dabei weiterhin automatisch als gelesen markiert.',
            'TV/Videoplayer-Widget: Darstellungsfehler in der oberen Button-Leiste unter iOS/iPadOS behoben – die vier Schaltflächen (+ Dateien, + Ordner, 🎬 Videos, 📺 TV-Sender) passen sich nun sauber an die Widget-Breite an, sodass „📺 TV-Sender“ rechts nicht mehr abgeschnitten wird.'
        ]
    },
    {
        id: '2026-12-19-youtube-player-mode-toggle',
        date: '2026-12-19',
        version: 'v1.0.7',
        title: 'YouTube RSS-Feed-Widget: Umschalter zwischen Datenschutzmodus & YouTube-Konto / Premium',
        items: [
            'Neuer Umschalt-Button („🔒 Privat“ ↔ „▶ YT-Konto“) direkt neben dem Shorts-Filter im YouTube RSS-Feed-Widget sowie synchronisiert in der Großansicht (Theater-Modus).',
            'Im Standardmodus „🔒 Privat“ lädt der Player wie gewohnt im erweiterten Datenschutzmodus über youtube-nocookie.com ohne vorherige Tracking-Cookies.',
            'Im Modus „▶ YT-Konto“ wechselt der Player auf den regulären YouTube-Player (youtube.com), sodass dein im Browser eingeloggtes YouTube-Konto bzw. YouTube Premium erkannt wird – ideal, um Videos direkt mit deinem YouTube-Premium-Abo werbefrei anzusehen. Die Einstellung wird pro Widget gespeichert und übernimmt beim Umschalten automatisch die aktuelle Wiedergabeposition.'
        ]
    },
    {
        id: '2026-12-18-youtube-shuffle-autoplay-channel-id',
        date: '2026-12-18',
        version: 'v1.0.6',
        title: 'YouTube Zufallswiedergabe & Autoplay + Neues YouTube Channel-ID Finder Widget',
        items: [
            'Neue Umschalt-Buttons für Zufallswiedergabe (Shuffle) und Autoplay direkt neben dem Mülleimer-Symbol in der Fußleiste des YouTube RSS-Feed-Widgets (synchronisiert mit der Großansicht / Theater-Ansicht) – inklusive gespeicherter Einstellungen und intelligentem Wiedergabeverlauf.',
            'Nahtlose Videoübergänge per YouTube IFrame loadVideoById direkt im aktiven Player, damit das automatische Abspielen des nächsten Videos flüssig und ohne Neuladen des Players funktioniert – optimiert für Desktop, Android sowie iOS/iPadOS im Vordergrund.',
            'Neues eigenständiges YouTube Channel-ID Finder Widget (über das Tab-Menü „Widgetvorlagen“ verfügbar): Beliebige YouTube-Kanal-URL, ein @Handle oder einen Video-Link einfügen, die zugehörige UC… Channel-ID ermitteln, mit einem Tipp in die Zwischenablage kopieren und den gespeicherten Verlauf verwalten oder leeren.'
        ]
    },
    {
        id: '2026-12-17-youtube-rss-widget',
        date: '2026-12-17',
        version: 'v1.0.5',
        title: 'Neues YouTube RSS-Feed-Widget mit integriertem Player (iOS-optimiert)',
        items: [
            'Neues eigenständiges YouTube RSS-Feed-Widget (über das Tab-Menü „Widgetvorlagen“ verfügbar), während das bestehende RSS-Feed-Widget unverändert bleibt.',
            'Automatische RSS-Pfad-Erkennung für YouTube-Kanäle (@Handle, /channel/, /user/, /c/, Video-Links oder UC-ID) und Playlists (Playlist-Links oder PL-ID) direkt im Feed-Manager.',
            'Integrierter YouTube-Player im Inoreader-Stil direkt im Widget sowie umschaltbare Großansicht (Split-View mit Player, Videobeschreibung und Videoliste) inkl. Kanal-/Playlist-Filter, Sortierung und Shorts-Filter – speziell für iOS/iPadOS optimiert mit Inline-Wiedergabe (&playsinline=1) und Safe-Area-Abständen.',
            'Vertraute Gelesen-Funktionen: Videos lassen sich durchstreichen (automatisch beim Abspielen oder manuell per Häkchen), per Mülleimer-Symbol ausblenden und jederzeit wieder als ungelesen einblenden.'
        ]
    },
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
