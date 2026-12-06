"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";

export type Locale = "en" | "fr" | "ru";

export const RAIN_LINKS = {
  download: "https://github.com/neizsql/rain/releases/latest/download/RainSetup.exe",
  repo: "https://github.com/neizsql/rain",
  releases: "https://github.com/neizsql/rain/releases",
  author: "https://github.com/neizsql",
} as const;

export const DICTIONARY = {
  en: {
    nav: {
      features: "Features",
      audio: "Audio",
      install: "Install",
      changelog: "Changelog",
      faq: "FAQ",
      github: "GitHub",
      download: "Download",
    },
    hero: {
      releasePill: "v2.0.0-alpha.2 · Windows 10 / 11",
      titleLine1: "A desktop music player",
      titleLine2: "built for listening.",
      subtitle:
        "Synced lyrics, a 10-band equalizer, lossless playback and a fullscreen stage — built in Electron for Windows, with zero ads and zero accounts.",
      ctaDownload: "Download for Windows",
      ctaSize: "128 MB",
      ctaGithub: "View source",
      metaLine: "Free forever · No account · Auto-updates every 4h",
      showcasePlaceholderTitle: "Drop your real Rain screenshot in public/images/rain-hero.png",
      showcasePlaceholderHint:
        "Interactive fallback preview active — replace with your actual Electron window capture anytime.",
    },
    features: {
      tag: "/features",
      heading: "Built around your local library.",
      subtitle:
        "Every surface has a job: lyrics in time, direct EQ control, themes that stay out of the way, and a fullscreen stage when you want the room to feel different.",
      lyrics: {
        index: "01 / LYRICS",
        title: "Line-by-line lyrics, calibrated to the millisecond.",
        body: "Read along in a quiet side panel or expand to fullscreen. Nudge timing forward or back on the fly whenever a track offset is slightly off.",
        offsetLabel: "Sync offset",
      },
      audio: {
        index: "02 / AUDIO ENGINE",
        title: "Ten bands, real headroom, lossless formats.",
        body: "Shape your output with a 10-band equalizer, bass boost, crossfade and a built-in limiter. Native detection for Hi-Res and lossless files without extra codecs.",
        presetLabel: "Preset",
      },
      stage: {
        index: "02 / STAGE & THEMES",
        title: "Four themes and a fullscreen stage.",
        body: "Switch between Concrete, Night, Mist and Paper — or use your own wallpaper. When the music takes over, launch the 3D cover stage with aura, rain, particles or bars.",
        themeLabel: "Theme",
        stageLabel: "Stage",
      },
      integration: {
        index: "02 / SYSTEM",
        title: "Discord presence, background updates, three languages.",
        body: "Share what you're spinning via Discord Rich Presence, pick French, English or Russian on first launch, and let Rain pull updates quietly every four hours.",
        discordHeader: "Listening to Rain",
        updateTitle: "Update ready · v2.0.0-alpha.2",
        updateAction: "Restart to apply",
      },
    },
    privacy: {
      tag: "/architecture",
      heading: "Zero noise. Nothing to subscribe to.",
      subtitle:
        "Your library, playlists and equalizer settings live on your machine — not on someone else's server.",
      items: [
        {
          title: "0 € forever",
          body: "No tiers, no paywalled features, no trial countdowns. Everything in Rain is free from day one.",
        },
        {
          title: "Zero ads",
          body: "No audio interruptions, no sponsored banners, no upsell modals between tracks.",
        },
        {
          title: "Local by default",
          body: "No account required. Your playlists and preferences stay in %APPDATA%\\Rain even if you uninstall.",
        },
        {
          title: "Quiet background updates",
          body: "Checks GitHub Releases at launch and every 4 hours, downloads in the background, applies in one click.",
        },
        {
          title: "Hi-Res & lossless ready",
          body: "FLAC, ALAC, WAV, AIFF, Opus, MP3, OGG and M4A with automatic bit-depth and sample-rate readout.",
        },
        {
          title: "Open source",
          body: "Inspect the source code on GitHub, verify every release binary, or build it locally yourself.",
        },
      ],
    },
    install: {
      tag: "/install",
      heading: "Up and running in ten seconds.",
      subtitle:
        "No administrator privileges required. Install once and Rain keeps itself current.",
      steps: [
        {
          num: "01",
          title: "Download RainSetup.exe",
          body: "Grab the latest 128 MB Windows installer directly from GitHub Releases.",
        },
        {
          num: "02",
          title: "Run the installer",
          body: "Double-click and hit Install. User-space install — no admin prompt.",
        },
        {
          num: "03",
          title: "Point to your music",
          body: "Drop in your local music folder. Rain indexes tracks and covers immediately.",
        },
      ],
      smartscreenTitle: "Seeing “Windows protected your PC”?",
      smartscreenBody:
        "Rain isn't code-signed with an EV certificate yet. Click More info, then Run anyway — or build directly from source on GitHub.",
      checksumLabel: "Installer SHA-256",
      copy: "Copy",
      copied: "Copied",
      virustotal: "Check on VirusTotal",
    },
    faq: {
      tag: "/faq",
      heading: "Common questions.",
      viewAll: "View all questions",
      items: [
        {
          q: "Is Rain really free?",
          a: "Yes, completely. There is no account, no subscription, no ads and no telemetry paywall.",
        },
        {
          q: "Does Rain run on macOS or Linux?",
          a: "Right now Rain is built and tested for Windows 10 and Windows 11. Other platforms are not officially supported yet.",
        },
        {
          q: "How do automatic updates work?",
          a: "Rain checks for new releases at launch and every 4 hours, downloads them in the background, and shows an “Update ready” badge so you can restart whenever you're done listening.",
        },
        {
          q: "Where are my playlists and settings stored?",
          a: "Everything is stored locally in %APPDATA%\\Rain. Your data is preserved even if you uninstall the application.",
        },
        {
          q: "How do I uninstall Rain?",
          a: "Open Windows Settings → Apps → Installed apps → Rain → Uninstall.",
        },
      ],
    },
    cta: {
      heading: "Press play.",
      subtitle: "Free for Windows 10 and 11. No account needed.",
      button: "Download Rain",
      meta: "RainSetup.exe · 128 MB",
    },
    footer: {
      tagline: "Minimalist desktop music player for Windows with synced lyrics, 10-band EQ, and a fullscreen stage.",
      product: "Product",
      resources: "Resources",
      credits: "Project",
      creditsNote: "By NeiZ, Walt & Interne · © 2026",
      license: "Open-source desktop client",
    },
    changelogPage: {
      tag: "/changelog",
      heading: "Release history",
      subtitle: "Track every build, fix, and audio engine update shipped to Rain.",
      latestBadge: "Latest",
      viewOnGithub: "View release on GitHub",
      downloadsLabel: "downloads",
      directAssets: "Direct download",
      releases: [
        {
          version: "v2.0.0-alpha.2",
          date: "December 2026",
          title: "Stage refinements & background updater",
          notes: [
            "Added 4-hour background release check with one-click Restart badge.",
            "Improved 3D cover stage lighting across Aura, Rain, Particles, and Bars modes.",
            "Refined 10-band equalizer limiter headroom on high-gain bass presets.",
            "Polished Mist and Paper theme contrast for side-panel synced lyrics.",
          ],
        },
        {
          version: "v2.0.0-alpha.1",
          date: "November 2026",
          title: "Electron rewrite & four-theme system",
          notes: [
            "Introduced Concrete, Night, Mist, and Paper themes plus custom wallpaper support.",
            "Added adjustable per-track lyrics sync offset in side-panel and fullscreen views.",
            "Shipped Discord Rich Presence integration with live album artwork.",
            "Added first-launch language selection for French, English, and Russian.",
          ],
        },
      ],
    },
    faqPage: {
      tag: "/faq",
      heading: "Frequently asked questions",
      subtitle: "Everything about installation, SmartScreen, audio formats, and local storage.",
    },
    backToTop: "Back to top",
  },
  fr: {
    nav: {
      features: "Fonctionnalités",
      audio: "Audio",
      install: "Installation",
      changelog: "Changelog",
      faq: "FAQ",
      github: "GitHub",
      download: "Télécharger",
    },
    hero: {
      releasePill: "v2.0.0-alpha.2 · Windows 10 / 11",
      titleLine1: "Un lecteur audio",
      titleLine2: "pensé pour l'écoute.",
      subtitle:
        "Paroles synchronisées, égaliseur 10 bandes, lecture lossless et scène plein écran — développé en Electron pour Windows, sans pub et sans compte.",
      ctaDownload: "Télécharger pour Windows",
      ctaSize: "128 Mo",
      ctaGithub: "Code source",
      metaLine: "Gratuit · Sans compte · Mises à jour auto toutes les 4h",
      showcasePlaceholderTitle: "Dépose ta vraie capture dans public/images/rain-hero.png",
      showcasePlaceholderHint:
        "Aperçu interactif de secours actif — il sera remplacé automatiquement dès que tu ajoutes ta capture Electron.",
    },
    features: {
      tag: "/fonctionnalités",
      heading: "Conçu autour de ta bibliothèque locale.",
      subtitle:
        "Chaque élément a une fonction précise : des paroles calées au millimètre, un vrai contrôle audio, des thèmes discrets et une scène plein écran quand tu veux changer d'ambiance.",
      lyrics: {
        index: "01 / PAROLES",
        title: "Paroles ligne par ligne, calées au milliseconde près.",
        body: "Lis les paroles dans le panneau latéral ou passe en plein écran. Ajuste le décalage à la volée si un morceau est légèrement en avance ou en retard.",
        offsetLabel: "Décalage",
      },
      audio: {
        index: "02 / MOTEUR AUDIO",
        title: "Dix bandes, vraie réserve, formats lossless.",
        body: "Sculpte le son avec l'égaliseur 10 bandes, le bass boost, le crossfade et le limiteur intégré. Détection native des fichiers Hi-Res et lossless sans codecs externes.",
        presetLabel: "Préréglage",
      },
      stage: {
        index: "02 / SCÈNE & THÈMES",
        title: "Quatre thèmes et une scène plein écran.",
        body: "Passe de Concrete à Night, Mist ou Paper — ou utilise ton propre fond d'écran. En plein écran, la pochette 3D s'anime selon les couleurs de l'album (Aura, Pluie, Particules ou Barres).",
        themeLabel: "Thème",
        stageLabel: "Scène",
      },
      integration: {
        index: "02 / SYSTÈME",
        title: "Discord Presence, mises à jour en fond, trois langues.",
        body: "Affiche le titre en cours sur Discord avec la pochette, choisis Français, Anglais ou Russe au premier lancement, et laisse Rain vérifier les mises à jour toutes les 4 heures.",
        discordHeader: "Écoute Rain",
        updateTitle: "Mise à jour prête · v2.0.0-alpha.2",
        updateAction: "Redémarrer",
      },
    },
    privacy: {
      tag: "/architecture",
      heading: "Zéro bruit. Rien à payer.",
      subtitle:
        "Ta bibliothèque, tes playlists et tes réglages d'égaliseur restent sur ton PC — pas sur un serveur tiers.",
      items: [
        {
          title: "0 € pour toujours",
          body: "Pas d'abonnement, pas de fonctionnalités bridées, pas de période d'essai. Tout est inclus dès le premier lancement.",
        },
        {
          title: "Zéro publicité",
          body: "Aucune coupure audio, aucune bannière sponsorisée, aucune fenêtre pour passer à une offre payante.",
        },
        {
          title: "Local par défaut",
          body: "Aucun compte requis. Tes playlists et réglages restent dans %APPDATA%\\Rain même si tu désinstalles Rain.",
        },
        {
          title: "Mises à jour silencieuses",
          body: "Vérifie GitHub Releases au démarrage et toutes les 4 heures, télécharge en arrière-plan et s'installe en un clic.",
        },
        {
          title: "Prêt pour le Hi-Res",
          body: "FLAC, ALAC, WAV, AIFF, Opus, MP3, OGG et M4A avec affichage automatique de la qualité et du bitrate.",
        },
        {
          title: "Open source",
          body: "Audite le code sur GitHub, vérifie chaque release ou compile l'application directement depuis les sources.",
        },
      ],
    },
    install: {
      tag: "/installation",
      heading: "Prêt en dix secondes.",
      subtitle:
        "Aucun droit administrateur requis. Installe-le une fois et Rain se met à jour tout seul.",
      steps: [
        {
          num: "01",
          title: "Télécharge RainSetup.exe",
          body: "Récupère le dernier installeur Windows (128 Mo) directement depuis GitHub Releases.",
        },
        {
          num: "02",
          title: "Lance l'installeur",
          body: "Double-clique et valide. Installation dans ton espace utilisateur, sans prompt admin.",
        },
        {
          num: "03",
          title: "Ajoute ta musique",
          body: "Glisse ton dossier de musique. Rain indexe tes morceaux et pochettes instantanément.",
        },
      ],
      smartscreenTitle: "Windows affiche « Windows a protégé votre ordinateur » ?",
      smartscreenBody:
        "Rain n'est pas encore signé avec un certificat payant. Clique sur Informations complémentaires puis Exécuter quand même — ou compile depuis GitHub.",
      checksumLabel: "Empreinte SHA-256",
      copy: "Copier",
      copied: "Copié",
      virustotal: "Vérifier sur VirusTotal",
    },
    faq: {
      tag: "/faq",
      heading: "Questions fréquentes.",
      viewAll: "Voir toutes les questions",
      items: [
        {
          q: "Rain est-il vraiment gratuit ?",
          a: "Oui, totalement. Pas de compte à créer, pas d'abonnement, pas de publicité.",
        },
        {
          q: "Rain fonctionne-t-il sur Mac ou Linux ?",
          a: "Pour l'instant, Rain est uniquement disponible et testé sur Windows 10 et Windows 11.",
        },
        {
          q: "Comment fonctionnent les mises à jour ?",
          a: "Rain vérifie les nouvelles versions au lancement puis toutes les 4 heures, télécharge en arrière-plan et affiche un badge « Mise à jour prête » pour redémarrer quand tu veux.",
        },
        {
          q: "Où sont stockées mes playlists et préférences ?",
          a: "Dans %APPDATA%\\Rain. Tes données sont conservées même si tu désinstalles l'application.",
        },
        {
          q: "Comment désinstaller Rain ?",
          a: "Paramètres Windows → Applications → Applications installées → Rain → Désinstaller.",
        },
      ],
    },
    cta: {
      heading: "Appuie sur lecture.",
      subtitle: "Gratuit sur Windows 10 et 11. Sans compte.",
      button: "Télécharger Rain",
      meta: "RainSetup.exe · 128 Mo",
    },
    footer: {
      tagline: "Lecteur audio desktop minimaliste pour Windows avec paroles synchronisées, égaliseur 10 bandes et scène plein écran.",
      product: "Produit",
      resources: "Ressources",
      credits: "Projet",
      creditsNote: "Par NeiZ, Walt & Interne · © 2026",
      license: "Client desktop open-source",
    },
    changelogPage: {
      tag: "/changelog",
      heading: "Historique des versions",
      subtitle: "Suis chaque mise à jour, correctif et amélioration du moteur audio de Rain.",
      latestBadge: "Dernière",
      viewOnGithub: "Voir la release sur GitHub",
      downloadsLabel: "téléchargements",
      directAssets: "Téléchargement direct",
      releases: [
        {
          version: "v2.0.0-alpha.2",
          date: "Décembre 2026",
          title: "Affinage de la scène 3D & mise à jour en fond",
          notes: [
            "Ajout de la vérification automatique toutes les 4 heures avec badge Redémarrer en un clic.",
            "Amélioration de l'éclairage de la pochette 3D sur les modes Aura, Pluie, Particules et Barres.",
            "Meilleure gestion du limiteur sur les préréglages Bass Boost de l'égaliseur 10 bandes.",
            "Contraste affiné sur les thèmes Mist et Paper pour les paroles en panneau latéral.",
          ],
        },
        {
          version: "v2.0.0-alpha.1",
          date: "Novembre 2026",
          title: "Refonte Electron & système à quatre thèmes",
          notes: [
            "Introduction des thèmes Concrete, Night, Mist et Paper ainsi que le fond d'écran personnalisé.",
            "Ajout du décalage manuel des paroles par morceau en panneau latéral et plein écran.",
            "Intégration Discord Rich Presence avec pochette de l'album en direct.",
            "Choix de la langue au premier lancement : Français, Anglais et Russe.",
          ],
        },
      ],
    },
    faqPage: {
      tag: "/faq",
      heading: "Questions fréquentes",
      subtitle: "Tout savoir sur l'installation, SmartScreen, les formats audio et le stockage local.",
    },
    backToTop: "Haut de page",
  },
  ru: {
    nav: {
      features: "Функции",
      audio: "Аудио",
      install: "Установка",
      changelog: "Changelog",
      faq: "FAQ",
      github: "GitHub",
      download: "Скачать",
    },
    hero: {
      releasePill: "v2.0.0-alpha.2 · Windows 10 / 11",
      titleLine1: "Аудиоплеер для ПК,",
      titleLine2: "созданный для музыки.",
      subtitle:
        "Синхронные тексты, 10-полосный эквалайзер, lossless-звук и полноэкранная сцена — на Electron для Windows, без рекламы и аккаунтов.",
      ctaDownload: "Скачать для Windows",
      ctaSize: "128 МБ",
      ctaGithub: "Исходный код",
      metaLine: "Бесплатно · Без аккаунта · Автообновления каждые 4ч",
      showcasePlaceholderTitle: "Добавьте скриншот Rain в public/images/rain-hero.png",
      showcasePlaceholderHint:
        "Активен интерактивный предпросмотр — он автоматически заменится вашим скриншотом Electron.",
    },
    features: {
      tag: "/функции",
      heading: "Построен вокруг вашей медиатеки.",
      subtitle:
        "У каждого элемента своя задача: точные тексты, прямой контроль эквалайзера, спокойные темы и полноэкранная 3D-сцена для нужной атмосферы.",
      lyrics: {
        index: "01 / ТЕКСТЫ",
        title: "Построчные тексты с точностью до миллисекунды.",
        body: "Читайте текст в аккуратной боковой панели или разверните на весь экран. Сдвигайте тайминг вперёд или назад на лету, если трек немного спешит или отстаёт.",
        offsetLabel: "Сдвиг",
      },
      audio: {
        index: "02 / АУДИОДВИЖОК",
        title: "Десять полос, честный запас и lossless-форматы.",
        body: "Настраивайте звучание 10-полосным эквалайзером, усилением баса, кроссфейдом и встроенным лимитером. Нативная поддержка Hi-Res и lossless без лишних кодеков.",
        presetLabel: "Пресет",
      },
      stage: {
        index: "02 / СЦЕНА И ТЕМЫ",
        title: "Четыре темы и полноэкранная сцена.",
        body: "Переключайтесь между Concrete, Night, Mist и Paper — или поставьте свои обои. В полноэкранном режиме 3D-обложка оживает с эффектами Aura, Дождь, Частицы или Полосы.",
        themeLabel: "Тема",
        stageLabel: "Сцена",
      },
      integration: {
        index: "02 / СИСТЕМА",
        title: "Discord Presence, тихие обновления, три языка.",
        body: "Делитесь текущим треком в Discord Rich Presence с обложкой, выберите русский, английский или французский при первом запуске, и Rain сам проверит обновления каждые 4 часа.",
        discordHeader: "Слушает Rain",
        updateTitle: "Доступно обновление · v2.0.0-alpha.2",
        updateAction: "Перезапустить",
      },
    },
    privacy: {
      tag: "/архитектура",
      heading: "Никакого шума. Никаких подписок.",
      subtitle:
        "Ваша медиатека, плейлисты и настройки эквалайзера хранятся на вашем ПК — а не на чужих серверах.",
      items: [
        {
          title: "0 € навсегда",
          body: "Без тарифов, скрытых платных функций и пробных периодов. Всё доступно сразу после запуска.",
        },
        {
          title: "Ноль рекламы",
          body: "Никаких аудиовставок, рекламных баннеров и всплывающих предложений между треками.",
        },
        {
          title: "Локально по умолчанию",
          body: "Аккаунт не нужен. Плейлисты и настройки хранятся в %APPDATA%\\Rain даже после удаления.",
        },
        {
          title: "Тихие автообновления",
          body: "Проверяет GitHub Releases при запуске и каждые 4 часа, скачивает в фоне и ставится в один клик.",
        },
        {
          title: "Готов к Hi-Res",
          body: "FLAC, ALAC, WAV, AIFF, Opus, MP3, OGG и M4A с автоматическим отображением битности и частоты.",
        },
        {
          title: "Открытый код",
          body: "Изучайте исходный код на GitHub, проверяйте релизы или собирайте приложение локально сами.",
        },
      ],
    },
    install: {
      tag: "/установка",
      heading: "Готов к работе за десять секунд.",
      subtitle:
        "Права администратора не требуются. Установите один раз, и Rain будет обновляться сам.",
      steps: [
        {
          num: "01",
          title: "Скачайте RainSetup.exe",
          body: "Загрузите актуальный установщик для Windows (128 МБ) напрямую с GitHub Releases.",
        },
        {
          num: "02",
          title: "Запустите установщик",
          body: "Откройте файл и нажмите Установить. Установка в папку пользователя — без запроса UAC.",
        },
        {
          num: "03",
          title: "Укажите папку с музыкой",
          body: "Выберите локальную библиотеку. Rain мгновенно проиндексирует треки и обложки.",
        },
      ],
      smartscreenTitle: "Windows показывает «Система Windows защитила ваш компьютер»?",
      smartscreenBody:
        "Rain пока не подписан платным EV-сертификатом. Нажмите Подробнее, затем Выполнить в любом случае — или соберите из исходников на GitHub.",
      checksumLabel: "Контрольная сумма SHA-256",
      copy: "Копировать",
      copied: "Скопировано",
      virustotal: "Проверить на VirusTotal",
    },
    faq: {
      tag: "/faq",
      heading: "Частые вопросы.",
      viewAll: "Все вопросы",
      items: [
        {
          q: "Rain действительно бесплатный?",
          a: "Да, полностью. Без регистрации, подписок, рекламы и платных ограничений.",
        },
        {
          q: "Работает ли Rain на macOS или Linux?",
          a: "Сейчас Rain разрабатывается и тестируется только для Windows 10 и Windows 11.",
        },
        {
          q: "Как работают автообновления?",
          a: "Rain проверяет новые версии при запуске и каждые 4 часа, скачивает их в фоне и показывает значок «Обновление готово», чтобы вы могли перезапустить плеер в удобный момент.",
        },
        {
          q: "Где хранятся плейлисты и настройки?",
          a: "Всё хранится локально в %APPDATA%\\Rain. Данные сохраняются даже при удалении приложения.",
        },
        {
          q: "Как удалить Rain?",
          a: "Откройте Параметры Windows → Приложения → Установленные приложения → Rain → Удалить.",
        },
      ],
    },
    cta: {
      heading: "Нажмите play.",
      subtitle: "Бесплатно для Windows 10 и 11. Без аккаунта.",
      button: "Скачать Rain",
      meta: "RainSetup.exe · 128 МБ",
    },
    footer: {
      tagline: "Минималистичный аудиоплеер для Windows с синхронными текстами, 10-полосным эквалайзером и полноэкранной сценой.",
      product: "Продукт",
      resources: "Ресурсы",
      credits: "Проект",
      creditsNote: "От NeiZ, Walt & Interne · © 2026",
      license: "Десктопный клиент с открытым кодом",
    },
    changelogPage: {
      tag: "/changelog",
      heading: "История версий",
      subtitle: "Все сборки, исправления и обновления аудиодвижка Rain.",
      latestBadge: "Последняя",
      viewOnGithub: "Открыть релиз на GitHub",
      downloadsLabel: "загрузок",
      directAssets: "Прямая загрузка",
      releases: [
        {
          version: "v2.0.0-alpha.2",
          date: "Декабрь 2026",
          title: "Улучшения 3D-сцены и фоновых обновлений",
          notes: [
            "Добавлена фоновая проверка обновлений каждые 4 часа с кнопкой быстрого перезапуска.",
            "Улучшено освещение 3D-обложки в режимах Aura, Дождь, Частицы и Полосы.",
            "Доработан запас лимитера 10-полосного эквалайзера на пресетах с усиленным басом.",
            "Улучшен контраст тем Mist и Paper для текстов в боковой панели.",
          ],
        },
        {
          version: "v2.0.0-alpha.1",
          date: "Ноябрь 2026",
          title: "Переход на Electron и система из четырёх тем",
          notes: [
            "Добавлены темы Concrete, Night, Mist и Paper, а также поддержка пользовательских обоев.",
            "Добавлена ручная настройка сдвига текста для каждого трека в панели и на полном экране.",
            "Интеграция Discord Rich Presence с отображением текущей обложки альбома.",
            "Выбор языка при первом запуске: французский, английский и русский.",
          ],
        },
      ],
    },
    faqPage: {
      tag: "/faq",
      heading: "Частые вопросы",
      subtitle: "Всё об установке, SmartScreen, аудиоформатах и локальном хранении.",
    },
    backToTop: "Наверх",
  },
} as const;

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (typeof DICTIONARY)[Locale];
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function subscribeLocale(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("rain-locale-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("rain-locale-change", callback);
  };
}

function getLocaleSnapshot(): Locale {
  const saved = window.localStorage.getItem("rain-locale");
  if (saved === "fr" || saved === "en" || saved === "ru") return saved;
  const navLang = navigator.language.toLowerCase();
  if (navLang.startsWith("fr")) return "fr";
  if (navLang.startsWith("ru")) return "ru";
  return "en";
}

function getLocaleServerSnapshot(): Locale {
  return "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeLocale,
    getLocaleSnapshot,
    getLocaleServerSnapshot
  );

  const setLocale = (next: Locale) => {
    window.localStorage.setItem("rain-locale", next);
    window.dispatchEvent(new Event("rain-locale-change"));
  };

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        t: DICTIONARY[locale],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
