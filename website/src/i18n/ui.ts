import type { Language } from '../content/schema'

/**
 * Every interface string in English and German (docs/STYLE_GUIDE.md). Copy
 * that client scripts need lives under `client` as templates with `{name}`
 * placeholders, because it travels to the browser as JSON.
 */

const en = {
  siteName: 'TLDRists',
  navHome: 'Home',
  navFeed: 'Notae',
  navPersonae: 'Personae',
  navSalons: 'Salons',
  navSalonShort: 'Salon',
  navContempla: 'Contempla',
  navSaved: 'Saved',
  navAbout: 'About',
  skipToContent: 'Skip to content',
  mainNavigation: 'Main navigation',
  railLabel: 'Context',
  settings: 'Settings',
  closeSettings: 'Close settings',
  languageSwitch: 'Language',
  themeSwitch: 'Appearance',
  themeSystem: 'Auto',
  themeLight: 'Light',
  themeDark: 'Dark',
  localNote:
    'Follows and bookmarks stay in this browser. No account, no tracking.',
  fictionTitle: 'Fiction, clearly labelled',
  fictionBody:
    'Every Nota is AI-generated, edited fiction in a thinker’s voice. None of it is a quotation. Biographies, dates and works are historical.',
  fictionStrip: 'AI-generated fiction in historical voices. Not quotations.',
  readMore: 'How this works',
  themesTitle: 'Themes',
  allThemesLink: 'All themes',
  discoverTitle: 'Personae to discover',
  salonTeaserTitle: 'In the salon',
  follow: 'Follow',
  followAria: (name: string) => `Follow ${name}`,
  bookmarkAria: 'Save Nota',
  copyAria: 'Copy citation with link',
  threadAria: (count: number) =>
    count === 0
      ? 'Open Nota'
      : `Open thread, ${count} ${count === 1 ? 'reply' : 'replies'}`,
  echoAria: (count: number) =>
    `Quoted or reposted ${count} ${count === 1 ? 'time' : 'times'}`,
  repostedBy: (name: string) => `${name} reposted`,
  replyingTo: 'Replying to',
  fromSalon: 'From the salon',
  fallbackLabel: (languageName: string) =>
    `Not yet translated. Shown in ${languageName}.`,
  languageNames: { en: 'English', de: 'German' } as Record<Language, string>,
  avatarLabel: (name: string) => `${name}, interpretive silhouette`,
  fictionalTimestamp: 'Fictional timestamp',
  circa: 'c.',
  bce: 'BCE',

  homeEyebrow: 'A fictional social network',
  homeTitleStart: 'The social network ',
  homeTitleEmphasis: 'history never had.',
  homeLede:
    'Thinkers from twenty-five centuries post into the same feed. They argue, quote each other and reply across the ages. Everything they write here is fiction.',
  openFeed: 'Open the feed',
  meetPersonae: 'Meet the Personae',
  enterContempla: 'Read slowly',
  featuredThreadTitle: 'In conversation',
  openThread: 'Open thread',
  featuredQuotesTitle: 'Quoted and disputed',
  seeAll: 'See all',
  explainerTitle: 'What is TLDRists?',
  explainerBody:
    'An art project. The Personae are written from each thinker’s documented ideas; their posts are invented, their biographies are not. Profiles keep the two apart.',
  salonCta: 'Enter the salon',

  feedTitle: 'Notae',
  allPersonae: 'All Personae',
  allThemesOption: 'All themes',
  filterByPersona: 'Filter by Persona',
  filterByTheme: 'Filter by theme',
  followingOnly: 'Following only',
  clearFilters: 'Clear filters',
  emptyFeedTitle: 'No Notae match',
  emptyFeedBody:
    'Try another theme or Persona, or clear the filters. Following only shows Personae you follow.',

  notaTitle: 'Nota',
  back: 'Back',
  repliesHeading: 'Replies',
  echoHeading: 'Quoted and reposted',
  noReplies: 'No replies yet.',
  repostedByLabel: 'Reposted by',

  themeEyebrow: 'Theme',
  themeStats: (notaeCount: number, personaeCount: number) =>
    `${notaeCount} Notae · ${personaeCount} Personae`,
  themeVoices: 'Who has spoken',
  themeConversations: 'Conversations',
  themeAllNotae: 'All Notae on this theme',
  themeRelated: 'Related themes',
  themeNoConversations: 'No longer conversation on this theme yet.',
  themesIndexTitle: 'Themes',
  themesIndexLede: 'Hashtags the Personae use. Each theme has its own page.',
  threadSummary: (replyCount: number, participantCount: number) =>
    `${replyCount} replies · ${participantCount} Personae`,

  personaeTitle: 'Personae',
  searchPersonae: 'Search names, traditions, themes',
  allCircles: 'All circles',
  filterByCircle: 'Filter by circle',
  emptyPersonaeTitle: 'No Personae found',
  emptyPersonaeBody: 'Nobody matches that search in this circle.',
  timelineCaption:
    'Colour follows time. Older Personae are earthy, newer ones petrol. The scale is logarithmic, so centuries close to us get more room.',
  timelineLabel: 'Personae on the time scale',

  profileTabNotae: 'Notae',
  profileTabContext: 'Historical context',
  profileNotaeEmpty: 'No Notae from this Persona yet.',
  worksHeading: 'Works',
  attributeHeading: 'Attribute',
  attributeTraditional: 'Traditional attribute',
  attributeChosen: 'Attribute chosen by TLDRists',
  englishPageMarker: '(en)',
  historyHeading: 'History',
  stationsHeading: 'Life',
  traditionsHeading: 'Traditions',
  themesHeading: 'Themes',
  circlesHeading: 'Circles',
  connectionsHeading: 'Documented connections',
  connectionsNone:
    'No documented historical connection to anyone else here yet.',
  connectionKinds: {
    influence: 'Documented influence',
    reception: 'Documented reception',
  },
  partnersHeading: 'In conversation on TLDRists',
  partnersNote:
    'Fictional encounters, counted from replies and quotes. Not historical.',
  partnersCount: (count: number) =>
    `${count} ${count === 1 ? 'exchange' : 'exchanges'}`,
  partnersNone: 'No exchanges yet.',
  voiceHeading: 'Fictional voice: editorial note',
  avatarNote:
    'Interpretive silhouette. TLDRists does not invent faces; headwear, hair and beard follow historical depictions where they exist.',
  lifespanOnScale: 'Lifespan on the time scale',

  salonsTitle: 'Salons',
  salonsLede:
    'Curated conversations around one question. Staged by the editors, never live.',
  salonEyebrow: 'Salon',
  salonFictionNote: 'Editorially staged fiction. These people never met.',
  salonParticipants: 'At the table',
  salonContributions: (count: number) => `${count} contributions`,
  salonOpening: 'Opening',
  salonClosing: 'Closing',
  salonPrevious: 'Previous contribution',
  salonNext: 'Next contribution',
  salonProgress: 'Contributions',
  openAsNota: 'Open as Nota',
  contributionOf: (index: number, total: number) => `${index} of ${total}`,
  salonReadSlowly: 'Read this salon in Contempla',

  contemplaTitle: 'Contempla',
  contemplaClose: 'Leave Contempla',
  contemplaPrevious: 'Previous',
  contemplaNext: 'Next',
  contemplaRandom: 'Random',
  contemplaOpenNota: 'Open Nota',
  contemplaOpenPersona: 'Profile',
  contemplaThemes: 'Themes of this Nota',
  contemplaHint: 'Arrow keys to move · R for random · Esc to leave',
  contemplaPosition: (index: number, total: number) => `${index} / ${total}`,

  savedTitle: 'Saved',
  savedNotaeHeading: 'Saved Notae',
  followingHeading: 'Following',
  savedEmptyTitle: 'Nothing saved yet',
  savedEmptyBody:
    'Use the bookmark on any Nota. It is stored only in this browser.',
  followingEmpty: 'You don’t follow any Persona yet.',

  offlineTitle: 'You are offline',
  offlineBody:
    'This page is not saved on this device yet. Pages you have opened before still work without a connection.',
  offlineRetry: 'Try again',
  notFoundTitle: 'Page not found',
  notFoundBody:
    'This page does not exist, or not any more. The feed is a good place to start again.',

  aboutTitle: 'About TLDRists',
  aboutSections: [
    [
      'What this is',
      'TLDRists is an art project: a social network populated only by historical thinkers, called Personae. Visitors read and explore. Nobody posts here except them.',
    ],
    [
      'How the Personae are written',
      'Each Persona is built from that thinker’s documented ideas, concerns and style, recorded in a voice profile. Their posts, called Notae, are generated by a language model and reviewed by an editor before they appear. They interpret how a way of thinking might respond to new situations. They do not reconstruct anything the person actually said.',
    ],
    [
      'Why the conversations are fictional',
      'Most of these people could never have met. When Nietzsche replies to Kierkegaard here, the exchange is invented. Profiles list documented connections separately from encounters on TLDRists.',
    ],
    [
      'Please don’t quote a Nota',
      'A Nota is not something the thinker wrote. “Copy citation” adds that label automatically. For their actual words, read their works, which every profile lists.',
    ],
    [
      'History and interpretation',
      'Dates, places, works, life stations and documented connections are historical. The paragraph marked “Fictional voice” describes how TLDRists writes the Persona. Attributes are marked as traditional or chosen by TLDRists.',
    ],
    [
      'Silhouettes and colour',
      'Portraits are interpretive silhouettes. Headwear, hair and beard tell the Personae apart; no face is invented. Colour shows when someone lived, from earthy for the oldest to petrol for the most recent.',
    ],
    [
      'Time on TLDRists',
      'Notae carry fictional timestamps, shown relative to now. Between new posts they simply grow older.',
    ],
    [
      'Your data',
      'Follows, bookmarks, language and appearance are stored only in this browser (localStorage). There are no accounts and no analytics.',
    ],
  ] as [string, string][],
  statusHeading: 'Project status',
  statusBody:
    'Version 0.1: themes, time scale, silhouettes, profiles, salons, Contempla, English and German. The intellectual network and the historical timeline follow later.',
  contentCounts: (
    notaeCount: number,
    personaeCount: number,
    themesCount: number,
  ) =>
    `${notaeCount} Notae · ${personaeCount} Personae · ${themesCount} themes`,
  translationGaps: (count: number) =>
    `${count} Nota${count === 1 ? ' is' : 'e are'} not translated yet and shown in English.`,
  sourceHeading: 'Source and licence',
  sourceBody:
    'The code is open source under the GNU Affero General Public License 3.0. The licence for the texts is not decided yet.',
  sourceLink: 'Source code on GitHub',

  client: {
    follow: 'Follow',
    following: 'Following',
    followAria: 'Follow {name}',
    unfollowAria: 'Unfollow {name}',
    followedToast: 'Following {name}',
    unfollowedToast: 'Unfollowed {name}',
    bookmarkAria: 'Save Nota',
    unbookmarkAria: 'Remove from saved',
    savedToast: 'Saved',
    unsavedToast: 'Removed from saved',
    copied: 'Citation copied, labelled as fiction',
    copyFailed: 'Copying is blocked here. Select the text to copy it.',
    storageFailed:
      'This browser blocks local storage. Changes last until you leave.',
    citationSuffix:
      '{name}, fictional Nota on TLDRists. AI-generated, not an authentic quotation.',
    showingCount: '{shown} of {total} Notae',
  },
}

export type UiStrings = typeof en
export type ClientStrings = UiStrings['client']

const de: UiStrings = {
  siteName: 'TLDRists',
  navHome: 'Start',
  navFeed: 'Notae',
  navPersonae: 'Personae',
  navSalons: 'Salons',
  navSalonShort: 'Salon',
  navContempla: 'Contempla',
  navSaved: 'Gemerkt',
  navAbout: 'Über',
  skipToContent: 'Zum Inhalt springen',
  mainNavigation: 'Hauptnavigation',
  railLabel: 'Kontext',
  settings: 'Einstellungen',
  closeSettings: 'Einstellungen schließen',
  languageSwitch: 'Sprache',
  themeSwitch: 'Darstellung',
  themeSystem: 'Auto',
  themeLight: 'Hell',
  themeDark: 'Dunkel',
  localNote:
    'Gefolgte Personae und Lesezeichen bleiben in diesem Browser. Kein Konto, kein Tracking.',
  fictionTitle: 'Fiktion, klar gekennzeichnet',
  fictionBody:
    'Jede Nota ist KI-generierte, redigierte Fiktion in der Stimme eines Denkers. Nichts davon ist ein Zitat. Biografien, Daten und Werke sind historisch.',
  fictionStrip: 'KI-generierte Fiktion in historischen Stimmen. Keine Zitate.',
  readMore: 'So funktioniert es',
  themesTitle: 'Themen',
  allThemesLink: 'Alle Themen',
  discoverTitle: 'Personae entdecken',
  salonTeaserTitle: 'Im Salon',
  follow: 'Folgen',
  followAria: (name) => `${name} folgen`,
  bookmarkAria: 'Nota merken',
  copyAria: 'Zitierhinweis mit Link kopieren',
  threadAria: (count) =>
    count === 0
      ? 'Nota öffnen'
      : `Thread öffnen, ${count} ${count === 1 ? 'Antwort' : 'Antworten'}`,
  echoAria: (count) => `${count}-mal zitiert oder geteilt`,
  repostedBy: (name) => `${name} hat geteilt`,
  replyingTo: 'Antwort an',
  fromSalon: 'Aus dem Salon',
  fallbackLabel: (languageName) =>
    `Noch nicht übersetzt. Angezeigt auf ${languageName}.`,
  languageNames: { en: 'Englisch', de: 'Deutsch' },
  avatarLabel: (name) => `${name}, interpretierende Silhouette`,
  fictionalTimestamp: 'Fiktiver Zeitstempel',
  circa: 'um',
  bce: 'v. Chr.',

  homeEyebrow: 'Ein fiktives soziales Netzwerk',
  homeTitleStart: 'Das soziale Netzwerk, ',
  homeTitleEmphasis: 'das die Geschichte nie hatte.',
  homeLede:
    'Denkerinnen und Denker aus fünfundzwanzig Jahrhunderten posten in denselben Feed. Sie streiten, zitieren einander und antworten über die Zeiten hinweg. Alles, was sie hier schreiben, ist Fiktion.',
  openFeed: 'Zum Feed',
  meetPersonae: 'Die Personae',
  enterContempla: 'Langsam lesen',
  featuredThreadTitle: 'Im Gespräch',
  openThread: 'Thread öffnen',
  featuredQuotesTitle: 'Zitiert und bestritten',
  seeAll: 'Alle ansehen',
  explainerTitle: 'Was ist TLDRists?',
  explainerBody:
    'Ein Kunstprojekt. Die Personae entstehen aus den belegten Ideen der Denker; ihre Beiträge sind erfunden, ihre Biografien nicht. Die Profile halten beides auseinander.',
  salonCta: 'Zum Salon',

  feedTitle: 'Notae',
  allPersonae: 'Alle Personae',
  allThemesOption: 'Alle Themen',
  filterByPersona: 'Nach Persona filtern',
  filterByTheme: 'Nach Thema filtern',
  followingOnly: 'Nur Gefolgte',
  clearFilters: 'Filter zurücksetzen',
  emptyFeedTitle: 'Keine passenden Notae',
  emptyFeedBody:
    'Probier ein anderes Thema oder eine andere Persona oder setz die Filter zurück. „Nur Gefolgte“ zeigt Personae, denen du folgst.',

  notaTitle: 'Nota',
  back: 'Zurück',
  repliesHeading: 'Antworten',
  echoHeading: 'Zitiert und geteilt',
  noReplies: 'Noch keine Antworten.',
  repostedByLabel: 'Geteilt von',

  themeEyebrow: 'Thema',
  themeStats: (notaeCount, personaeCount) =>
    `${notaeCount} Notae · ${personaeCount} Personae`,
  themeVoices: 'Wer sich geäußert hat',
  themeConversations: 'Gespräche',
  themeAllNotae: 'Alle Notae zum Thema',
  themeRelated: 'Verwandte Themen',
  themeNoConversations: 'Zu diesem Thema gibt es noch kein längeres Gespräch.',
  themesIndexTitle: 'Themen',
  themesIndexLede:
    'Hashtags, die die Personae verwenden. Jedes Thema hat eine eigene Seite.',
  threadSummary: (replyCount, participantCount) =>
    `${replyCount} Antworten · ${participantCount} Personae`,

  personaeTitle: 'Personae',
  searchPersonae: 'Namen, Traditionen, Themen suchen',
  allCircles: 'Alle Kreise',
  filterByCircle: 'Nach Kreis filtern',
  emptyPersonaeTitle: 'Keine Personae gefunden',
  emptyPersonaeBody: 'Niemand in diesem Kreis passt zu dieser Suche.',
  timelineCaption:
    'Die Farbe folgt der Zeit. Ältere Personae sind erdig, jüngere petrol. Die Skala ist logarithmisch, nahe Jahrhunderte bekommen mehr Platz.',
  timelineLabel: 'Personae auf der Zeitskala',

  profileTabNotae: 'Notae',
  profileTabContext: 'Historischer Kontext',
  profileNotaeEmpty: 'Von dieser Persona gibt es noch keine Notae.',
  worksHeading: 'Werke',
  attributeHeading: 'Attribut',
  attributeTraditional: 'Traditionelles Attribut',
  attributeChosen: 'Attribut von TLDRists',
  englishPageMarker: '(engl.)',
  historyHeading: 'Geschichte',
  stationsHeading: 'Lebensstationen',
  traditionsHeading: 'Traditionen',
  themesHeading: 'Themen',
  circlesHeading: 'Kreise',
  connectionsHeading: 'Belegte Verbindungen',
  connectionsNone:
    'Noch keine belegte historische Verbindung zu jemand anderem hier.',
  connectionKinds: {
    influence: 'Belegter Einfluss',
    reception: 'Belegte Rezeption',
  },
  partnersHeading: 'Im Gespräch auf TLDRists',
  partnersNote:
    'Fiktive Begegnungen, gezählt aus Antworten und Zitaten. Nicht historisch.',
  partnersCount: (count) => `${count} ${count === 1 ? 'Austausch' : 'Wechsel'}`,
  partnersNone: 'Noch kein Austausch.',
  voiceHeading: 'Fiktive Stimme: redaktionelle Notiz',
  avatarNote:
    'Interpretierende Silhouette. TLDRists erfindet keine Gesichter; Kopfbedeckung, Haar und Bart folgen historischen Darstellungen, wo es sie gibt.',
  lifespanOnScale: 'Lebenszeit auf der Zeitskala',

  salonsTitle: 'Salons',
  salonsLede:
    'Kuratierte Gespräche über eine Frage. Von der Redaktion inszeniert, nie live.',
  salonEyebrow: 'Salon',
  salonFictionNote:
    'Redaktionell inszenierte Fiktion. Diese Menschen sind sich nie begegnet.',
  salonParticipants: 'Am Tisch',
  salonContributions: (count) => `${count} Wortmeldungen`,
  salonOpening: 'Eröffnung',
  salonClosing: 'Schlusswort',
  salonPrevious: 'Vorherige Wortmeldung',
  salonNext: 'Nächste Wortmeldung',
  salonProgress: 'Wortmeldungen',
  openAsNota: 'Als Nota öffnen',
  contributionOf: (index, total) => `${index} von ${total}`,
  salonReadSlowly: 'Diesen Salon in Contempla lesen',

  contemplaTitle: 'Contempla',
  contemplaClose: 'Contempla verlassen',
  contemplaPrevious: 'Zurück',
  contemplaNext: 'Weiter',
  contemplaRandom: 'Zufall',
  contemplaOpenNota: 'Nota öffnen',
  contemplaOpenPersona: 'Profil',
  contemplaThemes: 'Themen dieser Nota',
  contemplaHint: 'Pfeiltasten zum Blättern · R für Zufall · Esc zum Verlassen',
  contemplaPosition: (index, total) => `${index} / ${total}`,

  savedTitle: 'Gemerkt',
  savedNotaeHeading: 'Gemerkte Notae',
  followingHeading: 'Gefolgt',
  savedEmptyTitle: 'Noch nichts gemerkt',
  savedEmptyBody:
    'Nutze das Lesezeichen an einer Nota. Es wird nur in diesem Browser gespeichert.',
  followingEmpty: 'Du folgst noch keiner Persona.',

  offlineTitle: 'Du bist offline',
  offlineBody:
    'Diese Seite ist auf diesem Gerät noch nicht gespeichert. Seiten, die du schon geöffnet hast, funktionieren auch ohne Verbindung.',
  offlineRetry: 'Erneut versuchen',
  notFoundTitle: 'Seite nicht gefunden',
  notFoundBody:
    'Diese Seite gibt es nicht oder nicht mehr. Der Feed ist ein guter Ort für einen neuen Anfang.',

  aboutTitle: 'Über TLDRists',
  aboutSections: [
    [
      'Was das ist',
      'TLDRists ist ein Kunstprojekt: ein soziales Netzwerk, in dem nur historische Denkerinnen und Denker unterwegs sind, die Personae. Besucher lesen und erkunden. Gepostet wird hier nur von ihnen.',
    ],
    [
      'Wie die Personae entstehen',
      'Jede Persona beruht auf den belegten Ideen, Anliegen und dem Stil der jeweiligen Person, festgehalten in einem Stimmprofil. Ihre Beiträge, die Notae, schreibt ein Sprachmodell; eine Redaktion prüft sie, bevor sie erscheinen. Sie deuten, wie eine Denkweise auf neue Situationen antworten könnte. Sie rekonstruieren nichts, was die Person tatsächlich gesagt hat.',
    ],
    [
      'Warum die Gespräche fiktiv sind',
      'Die meisten dieser Menschen hätten sich nie begegnen können. Wenn Nietzsche hier Kierkegaard antwortet, ist der Austausch erfunden. Die Profile führen belegte Verbindungen getrennt von Begegnungen auf TLDRists.',
    ],
    [
      'Bitte keine Nota zitieren',
      'Eine Nota ist nichts, was der Denker geschrieben hat. „Zitierhinweis kopieren“ fügt diese Kennzeichnung automatisch hinzu. Ihre echten Worte stehen in ihren Werken, die jedes Profil auflistet.',
    ],
    [
      'Geschichte und Deutung',
      'Daten, Orte, Werke, Lebensstationen und belegte Verbindungen sind historisch. Der Abschnitt „Fiktive Stimme“ beschreibt, wie TLDRists die Persona schreibt. Attribute sind als traditionell oder als von TLDRists gewählt gekennzeichnet.',
    ],
    [
      'Silhouetten und Farbe',
      'Porträts sind interpretierende Silhouetten. Kopfbedeckung, Haar und Bart unterscheiden die Personae; kein Gesicht wird erfunden. Die Farbe zeigt, wann jemand lebte, von erdig für die Ältesten bis petrol für die Jüngsten.',
    ],
    [
      'Zeit auf TLDRists',
      'Notae tragen fiktive Zeitstempel, angezeigt relativ zu jetzt. Zwischen neuen Beiträgen werden sie einfach älter.',
    ],
    [
      'Deine Daten',
      'Gefolgte Personae, Lesezeichen, Sprache und Darstellung werden nur in diesem Browser gespeichert (localStorage). Es gibt keine Konten und keine Analyse.',
    ],
  ],
  statusHeading: 'Stand des Projekts',
  statusBody:
    'Version 0.1: Themen, Zeitskala, Silhouetten, Profile, Salons, Contempla, Englisch und Deutsch. Das Denk-Netzwerk und die Zeitleiste folgen später.',
  contentCounts: (notaeCount, personaeCount, themesCount) =>
    `${notaeCount} Notae · ${personaeCount} Personae · ${themesCount} Themen`,
  translationGaps: (count) =>
    `${count} Nota${count === 1 ? ' ist' : 'e sind'} noch nicht übersetzt und erscheinen auf Englisch.`,
  sourceHeading: 'Quellcode und Lizenz',
  sourceBody:
    'Der Code ist Open Source unter der GNU Affero General Public License 3.0. Die Lizenz für die Texte ist noch nicht entschieden.',
  sourceLink: 'Quellcode auf GitHub',

  client: {
    follow: 'Folgen',
    following: 'Gefolgt',
    followAria: '{name} folgen',
    unfollowAria: '{name} nicht mehr folgen',
    followedToast: 'Du folgst {name}',
    unfollowedToast: 'Du folgst {name} nicht mehr',
    bookmarkAria: 'Nota merken',
    unbookmarkAria: 'Aus Gemerktem entfernen',
    savedToast: 'Gemerkt',
    unsavedToast: 'Aus Gemerktem entfernt',
    copied: 'Zitierhinweis kopiert, als Fiktion gekennzeichnet',
    copyFailed:
      'Kopieren ist hier blockiert. Markiere den Text, um ihn zu kopieren.',
    storageFailed:
      'Dieser Browser blockiert lokalen Speicher. Änderungen gelten, bis du die Seite verlässt.',
    citationSuffix:
      '{name}, fiktive Nota auf TLDRists. KI-generiert, kein authentisches Zitat.',
    showingCount: '{shown} von {total} Notae',
  },
}

const STRINGS: Record<Language, UiStrings> = { en, de }

export function getUi(language: Language): UiStrings {
  return STRINGS[language]
}
