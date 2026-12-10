/* @ds-bundle: {"format": 4, "namespace": "AurelleOrbit", "components": [{"name": "Cover"}, {"name": "BrandLogo"}, {"name": "Cinematic"}, {"name": "SlopCheck"}, {"name": "TypeSpecimen"}, {"name": "AppShell"}, {"name": "Greeting"}, {"name": "PageHeader"}, {"name": "Breadcrumb"}, {"name": "ChatHeader"}, {"name": "Dock"}, {"name": "PlatformRail"}, {"name": "Sidebar"}, {"name": "Tabs"}, {"name": "Button"}, {"name": "IconButton"}, {"name": "Checkbox"}, {"name": "DatePicker"}, {"name": "FileUpload"}, {"name": "FormValidation"}, {"name": "RadioGroup"}, {"name": "Rating"}, {"name": "SegmentedControl"}, {"name": "Select"}, {"name": "Slider"}, {"name": "TextField"}, {"name": "Textarea"}, {"name": "TimeSlots"}, {"name": "Toggle"}, {"name": "Accordion"}, {"name": "AssetChip"}, {"name": "Avatar"}, {"name": "Badge"}, {"name": "KeyValue"}, {"name": "Progress"}, {"name": "Status"}, {"name": "Stepper"}, {"name": "Tag"}, {"name": "Timeline"}, {"name": "Tooltip"}, {"name": "DataTable"}, {"name": "SelectableTable"}, {"name": "StandardTable"}, {"name": "Toolbar"}, {"name": "AppCard"}, {"name": "ArtifactCard"}, {"name": "DetailsPanel"}, {"name": "ProfileHeader"}, {"name": "ProjectCard"}, {"name": "RecordRow"}, {"name": "SuggestionCard"}, {"name": "AssistantMessage"}, {"name": "Composer"}, {"name": "FileCard"}, {"name": "OutputsPanel"}, {"name": "ThinkingSteps"}, {"name": "UserMessage"}, {"name": "AIButton"}, {"name": "AIChangeLog"}, {"name": "AILabel"}, {"name": "AIMark"}, {"name": "AIStates"}, {"name": "CitationPill"}, {"name": "Confidence"}, {"name": "FeedbackBar"}, {"name": "InlineSuggestion"}, {"name": "ReviewBeforeSend"}, {"name": "ArtifactViewer"}, {"name": "CopilotPane"}, {"name": "SidePane"}, {"name": "ChoiceModal"}, {"name": "CommandPalette"}, {"name": "Drawer"}, {"name": "FormModal"}, {"name": "Menu"}, {"name": "Modal"}, {"name": "ModelPicker"}, {"name": "PlatformModal"}, {"name": "RowMenu"}, {"name": "SettingsDialog"}, {"name": "UserMenu"}, {"name": "Alert"}, {"name": "EmptyState"}, {"name": "Skeleton"}, {"name": "Toast"}, {"name": "Chart"}, {"name": "Distribution"}, {"name": "SignalCard"}, {"name": "StatCard"}, {"name": "TransferCard"}, {"name": "CategoryFilter"}, {"name": "ProductCard"}, {"name": "ProductViewer"}, {"name": "VariantSelector"}, {"name": "Viewer3D"}, {"name": "Carousel"}, {"name": "ImageGallery"}, {"name": "MapView"}]} */
/* Maison Aurelle · Orbit ES — Orbit behaviours, icons as Material Symbols Outlined 300, plus the rich-media behaviours.
   Icons: line style on a 24 grid, stroke currentColor, round caps/joins — matching the
   Untitled-UI-style line icons the product renders (16px in UI, 14px in nav, 12px in meta). */
(function () {
  var P = {
    plus: 'M12 5v14M5 12h14',
    search: 'M21 21l-4.35-4.35M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z',
    'chevron-down': 'M6 9l6 6 6-6',
    'chevron-up': 'M18 15l-6-6-6 6',
    'chevron-right': 'M9 18l6-6-6-6',
    'caret-right': 'M10 8l5 4-5 4z',
    'caret-down': 'M8 10l4 5 4-5z',
    chat: 'M8 10h8M8 14h5M21 12a8.5 8.5 0 0 1-12.4 7.5L3 21l1.5-5.4A8.5 8.5 0 1 1 21 12z',
    grid: 'M3 9h18M9 21V9M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z',
    folder: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z',
    file: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5zM14 3v5h5M9 13h6M9 17h4',
    artifact: 'M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM12 12l8-4.5M12 12v9M12 12L4 7.5',
    clock: 'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',
    mic: 'M12 15a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3zM19 11a7 7 0 0 1-14 0M12 18v3',
    enter: 'M20 5v7a3 3 0 0 1-3 3H5M9 11l-4 4 4 4',
    copy: 'M9 9h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1',
    'thumb-up': 'M7 22V11M2 13v7a2 2 0 0 0 2 2h12.4a2 2 0 0 0 2-1.7l1.1-7A2 2 0 0 0 17.5 11H14V6a3 3 0 0 0-3-3l-4 8',
    'thumb-down': 'M17 2v11M22 11V4a2 2 0 0 0-2-2H7.6a2 2 0 0 0-2 1.7l-1.1 7A2 2 0 0 0 6.5 13H10v5a3 3 0 0 0 3 3l4-8',
    share: 'M16 7a3 3 0 1 0 0-.01M8 12a3 3 0 1 0 0-.01M16 17a3 3 0 1 0 0-.01M10.6 13.5l2.8 1.8M13.4 8.7l-2.8 1.8',
    users: 'M17 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
    x: 'M18 6L6 18M6 6l12 12',
    check: 'M20 6L9 17l-5-5',
    'check-circle': 'M8 12l3 3 5-6M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',
    'alert-circle': 'M12 8v4M12 16h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',
    settings: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
    logout: 'M16 17l5-5-5-5M21 12H9M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4',
    bell: 'M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0',
    clip: 'M21.4 11.1l-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5',
    telescope: 'M10 14l-6 7M14 14l6 7M12 14v7M3 9l14-6 2 5-14 6-2-5zM17 3l2 5',
    sources: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM17 14v6M14 17h6',
    skills: 'M7 3h10a2 2 0 0 1 2 2v14l-3-2-3 2-3-2-3 2V5a2 2 0 0 1 2-2zM9 8h6M9 12h4',
    plug: 'M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0V8zM12 17v5',
    sparkle: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z',
    wand: 'M15 4V2M15 16v-2M8 9h2M20 9h2M17.8 11.8L19 13M17.8 6.2L19 5M3 21l9-9M12.2 6.2L11 5',
    layers: 'M12 2l10 5-10 5L2 7l10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
    'arrow-down': 'M12 5v14M19 12l-7 7-7-7',
    'arrow-up-right': 'M7 17L17 7M8 7h9v9',
    download: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
    filter: 'M4 6h16M7 12h10M10 18h4',
    sort: 'M7 4v16M3 8l4-4 4 4M17 20V4M21 16l-4 4-4-4',
    'eye-off': 'M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-2.3 3.2M6.6 6.6C3.9 8.3 2 12 2 12s4 7 10 7a9.7 9.7 0 0 0 5.4-1.6',
    refresh: 'M21 12a9 9 0 0 1-15.5 6.3L3 16M3 12a9 9 0 0 1 15.5-6.3L21 8M21 3v5h-5M3 21v-5h5',
    more: 'M12 6h.01M12 12h.01M12 18h.01',
    'more-h': 'M6 12h.01M12 12h.01M18 12h.01',
    globe: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18',
    play: 'M7 4l13 8-13 8V4z',
    edit: 'M12 20h9M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z',
    star: 'M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9L12 3z',
    workflow: 'M5 3h4v4H5zM15 17h4v4h-4zM7 7v4a2 2 0 0 0 2 2h6a2 2 0 0 1 2 2v2',
    database: 'M12 8c4.4 0 8-1.3 8-3s-3.6-3-8-3-8 1.3-8 3 3.6 3 8 3zM4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
    agent: 'M12 8V4M8 4h8M6 8h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2zM9 13h.01M15 13h.01',
    cube: 'M21 16V8l-9-5-9 5v8l9 5 9-5zM3.3 7L12 12l8.7-5M12 22V12',
    memory: 'M12 3a6 6 0 0 0-3 11.2V17h6v-2.8A6 6 0 0 0 12 3zM9 21h6',
    chart: 'M3 3v18h18M7 15l4-4 3 3 6-6',
    wrench: 'M14.7 6.3a4 4 0 0 0 5 5L22 14l-8 8-2.3-2.3a4 4 0 0 0-5-5L3 11l8-8 3.7 3.3z',
    panel: 'M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5zM9 3v18',
    loader: 'M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8'
  };
  function sprite() { /* icons are Material Symbols ligatures: no sprite needed */ }
  var SYM = {"plus": "add", "search": "search", "chevron-down": "expand_more", "chevron-up": "expand_less", "chevron-right": "chevron_right", "chevron-left": "chevron_left", "caret-right": "arrow_right", "caret-down": "arrow_drop_down", "chat": "chat_bubble", "grid": "grid_view", "folder": "folder", "file": "description", "artifact": "deployed_code", "clock": "schedule", "mic": "mic", "enter": "keyboard_return", "copy": "content_copy", "thumb-up": "thumb_up", "thumb-down": "thumb_down", "x": "close", "users": "group", "user": "person", "workflow": "account_tree", "database": "database", "more": "more_vert", "more-h": "more_horiz", "edit": "edit", "cube": "view_in_ar", "agent": "smart_toy", "sort": "swap_vert", "settings": "settings", "filter": "filter_list", "star": "star", "sparkle": "auto_awesome", "panel": "side_navigation", "eye": "visibility", "eye-off": "visibility_off", "arrow-up-right": "north_east", "arrow-up": "arrow_upward", "arrow-down": "arrow_downward", "arrow-left": "arrow_back", "arrow-right": "arrow_forward", "alert-circle": "error", "alert": "warning", "info": "info", "sources": "library_books", "skills": "bolt", "plug": "power", "layers": "layers", "globe": "language", "check-circle": "check_circle", "bell": "notifications", "wrench": "build", "wand": "magic_button", "telescope": "travel_explore", "share": "ios_share", "refresh": "refresh", "play": "play_arrow", "memory": "memory", "logout": "logout", "download": "download", "upload": "upload", "clip": "attach_file", "check": "check", "chart": "bar_chart", "home": "home", "trash": "delete", "link": "link", "lock": "lock", "calendar": "calendar_month", "image": "image", "send": "arrow_upward", "stop": "stop", "help": "help", "moon": "dark_mode", "sun": "light_mode", "pin": "push_pin", "book": "menu_book", "code": "code", "table": "table_chart", "list": "list", "mail": "mail", "phone": "call", "external": "open_in_new", "expand": "open_in_full", "collapse": "close_fullscreen", "history": "history", "zap": "bolt", "tag": "sell", "box": "inventory_2", "mcp": "hub", "loader": "progress_activity"};
  function icon(name, cls) {
    return '<span class="es-ic ' + (cls || '') + '" aria-hidden="true">' + (SYM[name] || name) + '</span>';
  }
  function init(root) {
    sprite();
    (root || document).querySelectorAll('[data-ic]').forEach(function (el) {
      if (!el.dataset.icDone) { el.insertAdjacentHTML('afterbegin', icon(el.dataset.ic, el.dataset.icClass)); el.dataset.icDone = '1'; }
    });
    (root || document).querySelectorAll('[data-es="toggle"]').forEach(function (t) {
      if (t.dataset.esb) return; t.dataset.esb = '1'; t.addEventListener('click', function () { t.classList.toggle('is-on'); t.setAttribute('aria-checked', t.classList.contains('is-on')); });
    });
    (root || document).querySelectorAll('[data-es="disclose"]').forEach(function (b) {
      if (b.dataset.esb) return; b.dataset.esb = '1'; b.addEventListener('click', function () { var p = b.closest('[data-es-wrap]'); if (p) p.classList.toggle('is-open'); });
    });
    (root || document).querySelectorAll('[data-es="seg"]').forEach(function (g) {
      if (g.dataset.esb) return; g.dataset.esb = '1'; g.querySelectorAll('button').forEach(function (b) {
        b.addEventListener('click', function () { g.querySelectorAll('button').forEach(function (x) { x.classList.remove('is-active'); }); b.classList.add('is-active'); });
      });
    });
  }
  window.AurelleOrbit = { icons: SYM, icon: icon, init: function (r) { init(r); if (window.AurelleOrbitRich) window.AurelleOrbitRich.init(r); if (window.AurelleCinema) window.AurelleCinema.init(r); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { window.AurelleOrbit.init(); });
  else window.AurelleOrbit.init();
})();

/* ---- Rich media and validation behaviours (data-ma="viewer|viewer3d|gallery|map|hrail|validate|drop|choose") ---- */
/* Maison Aurelle on UnifyApps. Components are ma- classes in bundle.css; this script adds the behaviour
   of the interactive ones. Mark an element with data-ma="viewer | viewer3d | gallery | map | hrail |
   validate | drop | choose" and call MaisonAurelleUA.init() (it also runs on load). No libraries. */
(function () {
  var NS = {};
  var ICON = {
    plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', reset: '<path d="M4 4v6h6"/><path d="M20 12a8 8 0 1 0-2.3 5.7"/>',
    spin: '<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/>', play: '<path d="M7 4v16l13-8z"/>', pause: '<path d="M7 4h4v16H7zM13 4h4v16h-4z"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>', left: '<path d="m15 6-6 6 6 6"/>', right: '<path d="m9 6 6 6-6 6"/>', zoom: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/>',
    file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>', check: '<path d="m5 12 4 4 10-10"/>', alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/>'
  };
  var SYM = {"plus": "add", "minus": "remove", "x": "close", "search": "search", "bell": "notifications", "down": "expand_more", "filter": "filter_list", "sort": "swap_vert", "people": "group", "cal": "calendar_today", "heart": "favorite", "bag": "shopping_bag", "chart": "bar_chart", "msg": "chat_bubble", "spark": "auto_awesome", "check": "check", "store": "storefront", "shield": "shield", "arrow": "arrow_forward", "layers": "layers", "grid": "table_chart", "eye": "visibility", "mail": "mail", "copy": "content_copy", "tag": "sell", "mic": "mic", "truck": "local_shipping", "gear": "settings", "reset": "restart_alt", "spin": "360", "play": "play_arrow", "pause": "pause", "left": "chevron_left", "right": "chevron_right", "zoom": "zoom_in", "file": "description", "alert": "error", "sun": "light_mode", "home": "home", "inventory": "inventory_2"};
  function ic(n) { return '<span class="ma-ic ma-sym" aria-hidden="true">' + (SYM[n] || n) + '</span>'; }
  NS.icon = ic;
  function shade(hex, f) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    function m(c) { return Math.max(0, Math.min(255, Math.round(f < 0 ? c * (1 + f) : c + (255 - c) * f))); }
    return '#' + ((1 << 24) + (m(r) << 16) + (m(g) << 8) + m(b)).toString(16).slice(1); }
  NS.shade = shade;

  /* A stylised structured handbag, drawn at any angle (degrees) or as a clasp detail. Original illustration. */
  function bag(col, angle, detail) {
    var gold = '#B8955A', goldD = '#8A6B36';
    if (detail) {
      return '<svg viewBox="0 0 200 170" aria-hidden="true"><rect x="0" y="0" width="200" height="170" fill="' + shade(col, -0.06) + '"/>' +
        '<path d="M0 0H200V92Q100 118 0 92Z" fill="' + shade(col, 0.06) + '"/><path d="M0 92Q100 118 200 92" fill="none" stroke="' + shade(col, -0.35) + '" stroke-width="1.2"/>' +
        '<path d="M6 8H194V86Q100 110 6 86Z" fill="none" stroke="' + shade(col, 0.25) + '" stroke-width=".8" stroke-dasharray="3 3"/>' +
        '<rect x="74" y="86" width="52" height="40" rx="5" fill="' + gold + '"/><rect x="80" y="92" width="40" height="28" rx="3" fill="none" stroke="' + goldD + '" stroke-width="1.2"/>' +
        '<path d="M92 114 100 98 108 114M95 108h10" stroke="' + goldD + '" stroke-width="1.6" fill="none"/></svg>';
    }
    var a = angle * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    var W = 120, D = 44, H = 84, cx = 100, top = 58, bot = top + H;
    var fw = Math.abs(c) * W, sw = Math.abs(s) * D, total = fw + sw, x0 = cx - total / 2;
    var frontX = s >= 0 ? x0 : x0 + sw, sideX = s >= 0 ? x0 + fw : x0;
    var front = c >= 0, base = col, side = shade(col, -0.28), backC = shade(col, -0.12);
    var taper = 6 * Math.abs(c);
    var out = '<svg viewBox="0 0 200 170" aria-hidden="true"><ellipse cx="100" cy="' + (bot + 10) + '" rx="' + (total / 2 + 10) + '" ry="7" fill="rgba(0,0,0,.12)"/>';
    var hx1 = frontX + fw * 0.26, hx2 = frontX + fw * 0.74;
    if (fw > 8) out += '<path d="M' + hx1 + ' ' + top + ' C' + hx1 + ' ' + (top - 46) + ' ' + hx2 + ' ' + (top - 46) + ' ' + hx2 + ' ' + top + '" fill="none" stroke="' + shade(col, -0.18) + '" stroke-width="6" stroke-linecap="round"/>';
    else out += '<path d="M' + (cx) + ' ' + top + ' L' + cx + ' ' + (top - 34) + '" stroke="' + shade(col, -0.18) + '" stroke-width="6" stroke-linecap="round"/>';
    if (sw > 1) out += '<path d="M' + sideX + ' ' + top + 'L' + (sideX + sw) + ' ' + top + 'L' + (sideX + sw) + ' ' + bot + 'L' + sideX + ' ' + bot + 'Z" fill="' + side + '"/>' +
      '<path d="M' + (sideX + sw / 2) + ' ' + (top + 4) + 'L' + (sideX + sw / 2) + ' ' + (bot - 4) + '" stroke="' + shade(col, -0.4) + '" stroke-width=".8"/>';
    if (fw > 1) {
      out += '<path d="M' + (frontX + taper) + ' ' + top + 'L' + (frontX + fw - taper) + ' ' + top + 'L' + (frontX + fw) + ' ' + bot + 'L' + frontX + ' ' + bot + 'Z" fill="' + (front ? base : backC) + '"/>';
      out += '<path d="M' + (frontX + taper + 3) + ' ' + (top + 3) + 'L' + (frontX + fw - taper - 3) + ' ' + (top + 3) + 'L' + (frontX + fw - 3) + ' ' + (bot - 3) + 'L' + (frontX + 3) + ' ' + (bot - 3) + 'Z" fill="none" stroke="' + shade(col, 0.22) + '" stroke-width=".7" stroke-dasharray="2.5 2.5"/>';
      if (front) {
        var fy = top + H * 0.46;
        out += '<path d="M' + (frontX + taper) + ' ' + top + 'L' + (frontX + fw - taper) + ' ' + top + 'L' + (frontX + fw - taper * 0.5) + ' ' + fy + 'Q' + (frontX + fw / 2) + ' ' + (fy + 14) + ' ' + (frontX + taper * 0.5) + ' ' + fy + 'Z" fill="' + shade(col, 0.07) + '"/>';
        out += '<path d="M' + (frontX + taper * 0.5) + ' ' + fy + 'Q' + (frontX + fw / 2) + ' ' + (fy + 14) + ' ' + (frontX + fw - taper * 0.5) + ' ' + fy + '" fill="none" stroke="' + shade(col, -0.35) + '" stroke-width="1"/>';
        var gw = Math.max(2, 16 * Math.abs(c)); out += '<rect x="' + (frontX + fw / 2 - gw / 2) + '" y="' + (fy + 1) + '" width="' + gw + '" height="13" rx="2" fill="' + gold + '"/>';
      }
      out += '<path d="M' + (frontX + taper + 6) + ' ' + (top + 2) + 'L' + (frontX + taper + fw * 0.18) + ' ' + (top + 2) + '" stroke="rgba(255,255,255,.25)" stroke-width="2" stroke-linecap="round"/>';
    }
    return out + '</svg>';
  }
  NS.bag = bag;

  function parseColours(el) { return (el.getAttribute('data-colours') || 'midnight:#26303F,noir:#1E1C1A,cognac:#8A4B22,ivory:#E3D9C6').split(',').map(function (p) { var k = p.split(':'); return { name: k[0], hex: k[1] }; }); }
  function drag(el, onMove, onStart, onEnd) {
    var sx, sy, on = false;
    el.addEventListener('pointerdown', function (e) { if (e.target.closest('button')) return; on = true; sx = e.clientX; sy = e.clientY; el.setPointerCapture(e.pointerId); el.classList.add('is-dragging'); onStart && onStart(e); });
    el.addEventListener('pointermove', function (e) { if (!on) return; onMove(e.clientX - sx, e.clientY - sy, e); sx = e.clientX; sy = e.clientY; });
    function end() { if (!on) return; on = false; el.classList.remove('is-dragging'); onEnd && onEnd(); }
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  }

  /* ProductViewer: views, colourways, zoom 100–400%, pan when zoomed, 360 turn by drag. */
  function viewer(el) {
    var cols = parseColours(el), col = cols[0], view = 0, z = 1, px = 0, py = 0, spin = false, ang = 0;
    var views = [{ n: 'Front', a: 0 }, { n: 'Three-quarter', a: 35 }, { n: 'Side', a: 90 }, { n: 'Back', a: 180 }, { n: 'Clasp detail', d: true }];
    var name = el.getAttribute('data-name') || 'Product';
    el.innerHTML = '<div class="ma-pv__thumbs" role="tablist" aria-label="Views"></div><div><div class="ma-pv__stage" tabindex="0" aria-label="' + name + ' viewer. Plus and minus zoom, arrow keys turn."><span class="ma-pv__hint"></span><div class="ma-pv__img"></div>' +
      '<div class="ma-ctrl ma-pv__ctrl"><button data-k="out" aria-label="Zoom out">' + ic('minus') + '</button><output>100%</output><button data-k="in" aria-label="Zoom in">' + ic('plus') + '</button><button data-k="reset" aria-label="Reset view">' + ic('reset') + '</button><button data-k="spin" aria-pressed="false" aria-label="Turn 360°">' + ic('spin') + '</button></div></div>' +
      '<div class="ma-pv__meta" style="margin-top:12px"><div><div class="ma-product__name">' + name + ' · <span data-cn></span></div><div class="ma-product__sku" data-sku></div></div><div class="ma-swatches" role="group" aria-label="Colour"></div></div></div>';
    var thumbs = el.querySelector('.ma-pv__thumbs'), stage = el.querySelector('.ma-pv__stage'), img = el.querySelector('.ma-pv__img'), out = el.querySelector('output'), hint = el.querySelector('.ma-pv__hint'), sws = el.querySelector('.ma-swatches');
    function draw() {
      var v = views[view]; img.innerHTML = v.d ? bag(col.hex, 0, true) : bag(col.hex, spin ? ang : v.a);
      img.style.transform = 'translate(' + px + 'px,' + py + 'px) scale(' + z + ')'; out.textContent = Math.round(z * 100) + '%';
      hint.textContent = spin ? 'Drag to turn · ' + ((Math.round(ang) % 360 + 360) % 360) + '°' : z > 1 ? 'Drag to pan' : v.n;
      el.querySelector('[data-cn]').textContent = col.name; el.querySelector('[data-sku]').textContent = 'AU-LG-2417-' + col.name.slice(0, 2).toUpperCase();
      thumbs.innerHTML = views.map(function (w, i) { return '<button role="tab" aria-selected="' + (i === view && !spin) + '" aria-label="' + w.n + '" data-v="' + i + '">' + (w.d ? bag(col.hex, 0, true) : bag(col.hex, w.a)) + '</button>'; }).join('');
      sws.innerHTML = cols.map(function (k) { return '<button class="ma-swatch" style="background:' + k.hex + '" aria-label="' + k.name + '" aria-pressed="' + (k === col) + '" data-c="' + k.name + '"></button>'; }).join('');
    }
    function zoom(f) { z = Math.max(1, Math.min(4, z + f)); if (z === 1) { px = 0; py = 0; } draw(); }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.v) { view = +b.dataset.v; spin = false; el.querySelector('[data-k="spin"]').setAttribute('aria-pressed', 'false'); z = 1; px = py = 0; draw(); }
      else if (b.dataset.c) { col = cols.filter(function (k) { return k.name === b.dataset.c; })[0]; draw(); }
      else if (b.dataset.k === 'in') zoom(0.5); else if (b.dataset.k === 'out') zoom(-0.5);
      else if (b.dataset.k === 'reset') { z = 1; px = py = 0; ang = 0; draw(); }
      else if (b.dataset.k === 'spin') { spin = !spin; b.setAttribute('aria-pressed', String(spin)); z = 1; px = py = 0; ang = views[view].a || 0; if (views[view].d) view = 0; draw(); }
    });
    stage.addEventListener('dblclick', function () { if (spin) return; z = z > 1 ? 1 : 2; px = py = 0; draw(); });
    stage.addEventListener('wheel', function (e) { if (!e.ctrlKey && z === 1) return; e.preventDefault(); zoom(e.deltaY < 0 ? 0.25 : -0.25); }, { passive: false });
    stage.addEventListener('keydown', function (e) { if (e.key === '+' || e.key === '=') zoom(0.5); else if (e.key === '-') zoom(-0.5); else if (e.key === '0') { z = 1; px = py = 0; draw(); } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { spin = true; el.querySelector('[data-k="spin"]').setAttribute('aria-pressed', 'true'); ang += e.key === 'ArrowLeft' ? -15 : 15; draw(); e.preventDefault(); } });
    drag(stage, function (dx, dy) { if (spin) { ang += dx * 0.8; draw(); } else if (z > 1) { px += dx; py += dy; var lim = (z - 1) * stage.clientWidth / 2; px = Math.max(-lim, Math.min(lim, px)); py = Math.max(-lim, Math.min(lim, py)); draw(); } });
    draw();
  }

  /* Viewer3D: a real 3D object built from CSS faces. Drag to orbit, zoom, auto-rotate, colourways. */
  function viewer3d(el) {
    var cols = parseColours(el), col = cols[0], rx = -14, ry = -28, sc = 1, auto = false, raf;
    el.innerHTML = '<span class="ma-3d__hint">3D · drag to orbit</span><div class="ma-3d__floor"></div><div class="ma-3d__scene"><div class="ma-3d__obj"></div></div>' +
      '<div class="ma-ctrl ma-3d__ctrl"><button data-k="out" aria-label="Zoom out">' + ic('minus') + '</button><output>100%</output><button data-k="in" aria-label="Zoom in">' + ic('plus') + '</button><button data-k="auto" aria-pressed="false" aria-label="Auto-rotate">' + ic('play') + '</button><button data-k="reset" aria-label="Reset">' + ic('reset') + '</button></div>' +
      '<div class="ma-swatches" role="group" aria-label="Colour" style="position:absolute;left:14px;bottom:16px"></div>';
    el.setAttribute('tabindex', '0'); el.setAttribute('role', 'img'); el.setAttribute('aria-label', (el.getAttribute('data-name') || 'Product') + ' in 3D');
    var obj = el.querySelector('.ma-3d__obj'), out = el.querySelector('output'), sws = el.querySelector('.ma-swatches');
    var W = 220, H = 150, D = 76;
    function face(w, h, t, bg, extra) { return '<div class="ma-3d__face" style="width:' + w + 'px;height:' + h + 'px;left:' + (-w / 2) + 'px;top:' + (-h / 2) + 'px;transform:' + t + ';background:' + bg + ';' + (extra || '') + '"></div>'; }
    function build() {
      var c = col.hex, stitch = 'box-shadow:inset 0 0 0 5px ' + c + ',inset 0 0 0 6px ' + shade(c, 0.22) + ';';
      var h = '';
      h += face(W, H, 'translateZ(' + D / 2 + 'px)', 'linear-gradient(180deg,' + shade(c, 0.06) + ',' + shade(c, -0.08) + ')', stitch);
      h += face(W, H, 'rotateY(180deg) translateZ(' + D / 2 + 'px)', shade(c, -0.14), stitch);
      h += face(D, H, 'rotateY(90deg) translateZ(' + W / 2 + 'px)', shade(c, -0.26), stitch);
      h += face(D, H, 'rotateY(-90deg) translateZ(' + W / 2 + 'px)', shade(c, -0.22), stitch);
      h += face(W, D, 'rotateX(90deg) translateZ(' + H / 2 + 'px)', shade(c, 0.1), '');
      h += face(W, D, 'rotateX(-90deg) translateZ(' + H / 2 + 'px)', shade(c, -0.35), '');
      h += face(W, 70, 'translateY(' + (-H / 2 + 35) + 'px) translateZ(' + (D / 2 + 1.5) + 'px)', shade(c, 0.1), 'border-radius:4px 4px 40% 40%/4px 4px 24px 24px;box-shadow:0 2px 0 ' + shade(c, -0.35) + ';');
      h += face(26, 20, 'translateY(' + (-H / 2 + 72) + 'px) translateZ(' + (D / 2 + 3) + 'px)', 'linear-gradient(135deg,#d8b97d,#a8823c)', 'border-radius:3px;');
      var hs = 'width:128px;height:70px;left:-64px;top:' + (-H / 2 - 66) + 'px;border:9px solid ' + shade(c, -0.16) + ';border-bottom:0;border-radius:70px 70px 0 0;box-sizing:border-box;background:transparent;';
      [-5, 5].forEach(function (zz) { h += '<div class="ma-3d__face" style="' + hs + 'transform:translateZ(' + zz + 'px);backface-visibility:visible"></div>'; });
      h += '<div class="ma-3d__face" style="width:10px;height:10px;left:-69px;top:' + (-H / 2 - 4) + 'px;background:' + shade(c, -0.3) + ';transform:rotateX(90deg)"></div>';
      obj.innerHTML = h;
      sws.innerHTML = cols.map(function (k) { return '<button class="ma-swatch" style="background:' + k.hex + '" aria-label="' + k.name + '" aria-pressed="' + (k === col) + '" data-c="' + k.name + '"></button>'; }).join('');
    }
    function apply() { obj.style.transform = 'scale(' + sc + ') rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)'; out.textContent = Math.round(sc * 100) + '%'; }
    function tick() { ry += 0.4; apply(); raf = requestAnimationFrame(tick); }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.c) { col = cols.filter(function (k) { return k.name === b.dataset.c; })[0]; build(); }
      else if (b.dataset.k === 'in') { sc = Math.min(2, sc + 0.2); apply(); } else if (b.dataset.k === 'out') { sc = Math.max(0.6, sc - 0.2); apply(); }
      else if (b.dataset.k === 'reset') { rx = -14; ry = -28; sc = 1; apply(); }
      else if (b.dataset.k === 'auto') { auto = !auto; b.setAttribute('aria-pressed', String(auto)); b.innerHTML = ic(auto ? 'pause' : 'play'); if (auto && !matchMedia('(prefers-reduced-motion: reduce)').matches) tick(); else cancelAnimationFrame(raf); }
    });
    el.addEventListener('keydown', function (e) { var k = { ArrowLeft: [0, -10], ArrowRight: [0, 10], ArrowUp: [-8, 0], ArrowDown: [8, 0] }[e.key]; if (k) { rx = Math.max(-60, Math.min(30, rx + k[0])); ry += k[1]; apply(); e.preventDefault(); } if (e.key === '+' || e.key === '=') { sc = Math.min(2, sc + 0.2); apply(); } if (e.key === '-') { sc = Math.max(0.6, sc - 0.2); apply(); } });
    el.addEventListener('wheel', function (e) { if (!e.ctrlKey) return; e.preventDefault(); sc = Math.max(0.6, Math.min(2, sc + (e.deltaY < 0 ? 0.1 : -0.1))); apply(); }, { passive: false });
    drag(el, function (dx, dy) { ry += dx * 0.5; rx = Math.max(-60, Math.min(30, rx - dy * 0.4)); apply(); }, function () { if (auto) { auto = false; cancelAnimationFrame(raf); var b = el.querySelector('[data-k="auto"]'); b.setAttribute('aria-pressed', 'false'); b.innerHTML = ic('play'); } });
    build(); apply();
  }

  /* ImagePreview: gallery grid opening a lightbox with prev/next, zoom and thumbnails. */
  function gallery(el) {
    var col = el.getAttribute('data-colour') || '#1E1C1A';
    var items = [{ n: 'Front', a: 0 }, { n: 'Three-quarter', a: 35 }, { n: 'Side', a: 90 }, { n: 'Clasp detail', d: true }];
    el.innerHTML = items.map(function (it, i) { return '<button data-i="' + i + '" aria-label="Open ' + it.n + ' image">' + (it.d ? bag(col, 0, true) : bag(col, it.a)) + '</button>'; }).join('');
    var scope = el.closest('[data-ma-scope]') || el.parentElement; if (getComputedStyle(scope).position === 'static') scope.style.position = 'relative';
    var lb = document.createElement('div'); lb.className = 'ma-lightbox'; lb.hidden = true; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-label', 'Image preview');
    scope.appendChild(lb); var cur = 0, z = 1;
    function render() {
      var it = items[cur];
      lb.innerHTML = '<div class="ma-lightbox__bar"><span>' + it.n + ' · ' + (cur + 1) + ' of ' + items.length + '</span><span style="display:flex;gap:8px"><button data-k="z" aria-label="Zoom">' + ic('zoom') + '</button><button data-k="x" aria-label="Close">' + ic('x') + '</button></span></div>' +
        '<div class="ma-lightbox__view"><div style="transform:scale(' + z + ')">' + (it.d ? bag(col, 0, true) : bag(col, it.a)) + '</div><button class="ma-lightbox__nav ma-lightbox__nav--prev" data-k="p" aria-label="Previous">' + ic('left') + '</button><button class="ma-lightbox__nav ma-lightbox__nav--next" data-k="n" aria-label="Next">' + ic('right') + '</button></div>' +
        '<div class="ma-lightbox__foot">' + items.map(function (t, i) { return '<button data-j="' + i + '" aria-selected="' + (i === cur) + '" aria-label="' + t.n + '">' + (t.d ? bag(col, 0, true) : bag(col, t.a)) + '</button>'; }).join('') + '</div>';
    }
    function open(i) { cur = i; z = 1; render(); lb.hidden = false; lb.querySelector('[data-k="x"]').focus(); }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) open(+b.dataset.i); });
    lb.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { if (e.target === lb) lb.hidden = true; return; }
      if (b.dataset.k === 'x') lb.hidden = true; else if (b.dataset.k === 'p') { cur = (cur + items.length - 1) % items.length; z = 1; render(); } else if (b.dataset.k === 'n') { cur = (cur + 1) % items.length; z = 1; render(); } else if (b.dataset.k === 'z') { z = z > 1 ? 1 : 1.8; render(); } else if (b.dataset.j) { cur = +b.dataset.j; z = 1; render(); } });
    lb.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.hidden = true; if (e.key === 'ArrowRight') { cur = (cur + 1) % items.length; render(); } if (e.key === 'ArrowLeft') { cur = (cur + items.length - 1) % items.length; render(); } });
  }

  /* BoutiqueMap: a schematic network map (no basemap tiles), zoom and pan, pins with tooltips, routes. */
  var PLACES = [
    { id: 'lon', n: 'Mayfair', s: 'London · 4 of 9 allocated', lat: 51.51, lon: -0.15, k: 'b' },
    { id: 'par', n: 'Avenue Montaigne', s: 'Paris · 3 of 9 allocated', lat: 48.87, lon: 2.3, k: 'b' },
    { id: 'mil', n: 'Via Montenapoleone', s: 'Milan · waitlist 18', lat: 45.47, lon: 9.19, k: 'b' },
    { id: 'dc', n: 'European DC', s: 'Shipped 40 units to Gulf partner, 18 Oct', lat: 49.04, lon: 2.06, k: 'dc' },
    { id: 'dxb', n: 'Gulf partner DC', s: 'Serial AU-LG-2417-0331 received', lat: 25.2, lon: 55.27, k: 'dc' },
    { id: 'mkt', n: 'Marketplace listing', s: 'Céleste midnight at £3,860 · −22%', lat: 24.4, lon: 54.4, k: 'alert' },
    { id: 'hk', n: 'Landmark', s: 'Hong Kong · waitlist 9', lat: 22.28, lon: 114.16, k: 'b' },
    { id: 'gin', n: 'Ginza', s: 'Tokyo · 2 of 9 allocated', lat: 35.67, lon: 139.77, k: 'b' }
  ];
  function map(el) {
    var W = 960, H = 440, L0 = -20, L1 = 150, A0 = 12, A1 = 62;
    function xy(p) { return [(p.lon - L0) / (L1 - L0) * W, (A1 - p.lat) / (A1 - A0) * H]; }
    var g = '';
    for (var lo = -20; lo <= 150; lo += 10) { var x = (lo - L0) / (L1 - L0) * W; g += '<path class="grat" d="M' + x + ' 0V' + H + '"/>'; }
    for (var la = 15; la <= 60; la += 5) { var y = (A1 - la) / (A1 - A0) * H; g += '<path class="grat" d="M0 ' + y + 'H' + W + '"/>'; }
    var by = {}; PLACES.forEach(function (p) { by[p.id] = xy(p); });
    function arc(a, b, cls) { var A = by[a], B = by[b], mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2 - Math.hypot(B[0] - A[0], B[1] - A[1]) * 0.22; return '<path class="' + cls + '" d="M' + A[0] + ' ' + A[1] + 'Q' + mx + ' ' + my + ' ' + B[0] + ' ' + B[1] + '"/>'; }
    var r = arc('dc', 'lon', 'flow') + arc('dc', 'par', 'flow') + arc('dc', 'mil', 'flow') + arc('dc', 'gin', 'flow') + arc('dc', 'hk', 'flow') + arc('dc', 'dxb', 'route') + arc('dxb', 'mkt', 'route');
    var pins = PLACES.map(function (p) { var c = by[p.id]; var cls = p.k === 'dc' ? 'pin pin--dc' : p.k === 'alert' ? 'pin pin--alert' : 'pin';
      return (p.k === 'alert' ? '<circle class="pulse" cx="' + c[0] + '" cy="' + c[1] + '" r="7"/>' : '') + '<circle class="' + cls + '" cx="' + c[0] + '" cy="' + c[1] + '" r="' + (p.k === 'dc' ? 5 : 6) + '" data-p="' + p.id + '" tabindex="0" role="button" aria-label="' + p.n + ', ' + p.s + '"/>' +
        '<text class="lbl" text-anchor="' + (p.id === 'dc' || p.id === 'mkt' ? 'end' : 'start') + '" x="' + (c[0] + (p.id === 'dc' || p.id === 'mkt' ? -9 : 9)) + '" y="' + (c[1] + (p.id === 'dc' ? 16 : p.id === 'mkt' ? 14 : p.id === 'par' ? 4 : p.id === 'mil' ? 12 : -8)) + '">' + p.n + '</text>'; }).join('');
    el.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Schematic map of boutiques, distribution centres and a traced gray-market route"><g class="ma-map__layer">' + g + r + pins + '</g></svg>' +
      '<div class="ma-map__zoom"><button data-k="in" aria-label="Zoom in">' + ic('plus') + '</button><button data-k="out" aria-label="Zoom out">' + ic('minus') + '</button><button data-k="reset" aria-label="Reset map">' + ic('reset') + '</button></div>' +
      '<div class="ma-map__legend"><span><i style="background:var(--bg-brand-solid)"></i>Boutique</span><span><i style="background:var(--bg-primary);box-shadow:inset 0 0 0 2px var(--bg-brand-solid)"></i>DC</span><span><i style="background:var(--icon-ai)"></i>Allocation</span><span><i style="background:var(--bg-error-solid)"></i>Leak trace</span></div><div class="ma-map__tip" hidden></div>';
    var layer = el.querySelector('.ma-map__layer'), svg = el.querySelector('svg'), tip = el.querySelector('.ma-map__tip'), z = 1, tx = 0, ty = 0;
    function apply() { layer.setAttribute('transform', 'translate(' + tx + ' ' + ty + ') scale(' + z + ')'); layer.style.transform = ''; }
    function zoomAt(f, cx, cy) { var nz = Math.max(1, Math.min(5, z * f)); cx = cx == null ? W / 2 : cx; cy = cy == null ? H / 2 : cy; tx = cx - (cx - tx) * nz / z; ty = cy - (cy - ty) * nz / z; z = nz; if (z === 1) { tx = ty = 0; } apply(); }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'in') zoomAt(1.5); if (b.dataset.k === 'out') zoomAt(1 / 1.5); if (b.dataset.k === 'reset') { z = 1; tx = ty = 0; apply(); } });
    el.addEventListener('wheel', function (e) { if (!e.ctrlKey) return; e.preventDefault(); var rc = svg.getBoundingClientRect(); zoomAt(e.deltaY < 0 ? 1.25 : 0.8, (e.clientX - rc.left) / rc.width * W, (e.clientY - rc.top) / rc.height * H); }, { passive: false });
    svg.addEventListener('dblclick', function (e) { var rc = svg.getBoundingClientRect(); zoomAt(1.8, (e.clientX - rc.left) / rc.width * W, (e.clientY - rc.top) / rc.height * H); });
    drag(el, function (dx, dy) { var rc = svg.getBoundingClientRect(); tx += dx * W / rc.width; ty += dy * H / rc.height; apply(); });
    function show(t) { var p = PLACES.filter(function (q) { return q.id === t.dataset.p; })[0], rc = el.getBoundingClientRect(), r2 = t.getBoundingClientRect(); tip.innerHTML = '<b>' + p.n + '</b>' + p.s; tip.style.left = (r2.left + r2.width / 2 - rc.left) + 'px'; tip.style.top = (r2.top - rc.top) + 'px'; tip.hidden = false; }
    el.addEventListener('pointerover', function (e) { var t = e.target.closest('[data-p]'); if (t) show(t); });
    el.addEventListener('pointerout', function (e) { if (e.target.closest('[data-p]')) tip.hidden = true; });
    el.addEventListener('focusin', function (e) { var t = e.target.closest('[data-p]'); if (t) show(t); });
    el.addEventListener('focusout', function () { tip.hidden = true; });
    apply();
  }

  function hrail(el) {
    var tr = el.querySelector('.ma-hrail__track'), pv = el.querySelector('[data-k="prev"]'), nx = el.querySelector('[data-k="next"]');
    function upd() { pv.disabled = tr.scrollLeft < 4; nx.disabled = tr.scrollLeft + tr.clientWidth > tr.scrollWidth - 4; }
    pv.addEventListener('click', function () { tr.scrollBy({ left: -tr.clientWidth * 0.8 }); });
    nx.addEventListener('click', function () { tr.scrollBy({ left: tr.clientWidth * 0.8 }); });
    tr.addEventListener('scroll', upd); tr.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') nx.click(); if (e.key === 'ArrowLeft') pv.click(); }); setTimeout(upd, 50);
  }

  /* Validation: data-rules="required email phone max:N" on inputs; inline errors, summary, counters. */
  function validate(form) {
    var sum = form.querySelector('.ma-errsum');
    function check(inp) {
      var rules = (inp.getAttribute('data-rules') || '').split(' '), v = inp.value.trim(), msg = '', label = inp.getAttribute('data-label') || inp.name;
      rules.forEach(function (r) { if (msg) return; var k = r.split(':');
        if (k[0] === 'required' && !v) msg = 'Enter ' + label.toLowerCase();
        else if (k[0] === 'email' && v && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) msg = 'Add the full address, for example name@mail.com';
        else if (k[0] === 'phone' && v && !/^\+?[0-9 ()-]{8,}$/.test(v)) msg = 'Use digits with the country code, for example +44 20 7946 0000';
        else if (k[0] === 'max' && v.length > +k[1]) msg = 'Keep it under ' + k[1] + ' characters'; });
      var f = inp.closest('.ma-field'), help = f.querySelector('.ma-help[data-err]');
      inp.classList.toggle('ma-input--invalid', !!msg); inp.setAttribute('aria-invalid', String(!!msg));
      f.classList.toggle('ma-field--ok', !msg && !!v);
      if (help) { help.textContent = msg; help.hidden = !msg; }
      return msg ? { id: inp.id, msg: msg } : null;
    }
    form.querySelectorAll('[data-max]').forEach(function (t) { var c = form.querySelector('[data-counter="' + t.id + '"]'); function u() { c.textContent = t.value.length + ' / ' + t.getAttribute('data-max'); c.classList.toggle('is-over', t.value.length > +t.getAttribute('data-max')); } t.addEventListener('input', u); u(); });
    form.querySelectorAll('[data-rules]').forEach(function (i) { i.addEventListener('blur', function () { if (i.value) check(i); }); i.addEventListener('input', function () { if (i.getAttribute('aria-invalid') === 'true') check(i); }); });
    form.addEventListener('submit', function (e) { e.preventDefault();
      var errs = []; form.querySelectorAll('[data-rules]').forEach(function (i) { var r = check(i); if (r) errs.push(r); });
      if (errs.length) { sum.hidden = false; sum.innerHTML = ic('alert') + '<div><b style="font-weight:500">' + errs.length + (errs.length > 1 ? ' fields need' : ' field needs') + ' attention</b><ul>' + errs.map(function (x) { return '<li><a href="#' + x.id + '">' + x.msg + '</a></li>'; }).join('') + '</ul></div>'; sum.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function (ev) { ev.preventDefault(); document.getElementById(a.getAttribute('href').slice(1)).focus(); }); }); }
      else { sum.hidden = true; NS.toast(form.getAttribute('data-ok') || 'Saved', form); }
    });
  }

  function drop(el) {
    var inp = el.querySelector('input[type=file]'), list = el.parentElement.querySelector('[data-files]');
    function add(files) { Array.prototype.forEach.call(files, function (f) { var row = document.createElement('div'); row.className = 'ma-file ma-reveal'; row.innerHTML = '<span class="ma-file__ic">' + ic('file') + '</span><div style="min-width:0"><div style="font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + f.name.replace(/</g, '&lt;') + '</div><div class="ma-progress"><i style="width:0"></i></div></div><span class="ma-meta">' + Math.max(1, Math.round(f.size / 1024)) + ' KB</span>'; list.appendChild(row); var bar = row.querySelector('i'), p = 0, t = setInterval(function () { p = Math.min(100, p + 20); bar.style.width = p + '%'; if (p === 100) { clearInterval(t); row.querySelector('.ma-meta').innerHTML = ic('check'); } }, 180); }); }
    el.addEventListener('click', function () { inp.click(); }); inp.addEventListener('change', function () { add(inp.files); });
    el.addEventListener('dragover', function (e) { e.preventDefault(); el.classList.add('is-over'); }); el.addEventListener('dragleave', function () { el.classList.remove('is-over'); });
    el.addEventListener('drop', function (e) { e.preventDefault(); el.classList.remove('is-over'); add(e.dataTransfer.files); });
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inp.click(); } });
  }

  function choose(el) { el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || b.disabled) return; el.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); }); }

  NS.toast = function (text, near) {
    var host = (near && near.closest('[data-ma-scope]')) || document.body, t = host.querySelector(':scope > .ma-toast[data-auto]');
    if (!t) { t = document.createElement('div'); t.className = 'ma-toast'; t.setAttribute('data-auto', ''); t.setAttribute('role', 'status'); t.style.cssText = 'position:' + (host === document.body ? 'fixed' : 'absolute') + ';left:50%;bottom:20px;transform:translateX(-50%);z-index:60'; host.appendChild(t); }
    t.textContent = text; t.classList.remove('is-leaving'); t.hidden = false; clearTimeout(t._h); t._h = setTimeout(function () { t.classList.add('is-leaving'); setTimeout(function () { t.hidden = true; }, 160); }, 2600);
  };
  var MAP = { viewer: viewer, viewer3d: viewer3d, gallery: gallery, map: map, hrail: hrail, validate: validate, drop: drop, choose: choose };
  NS.init = function (root) { (root || document).querySelectorAll('[data-ma]').forEach(function (el) { if (el._ma) return; var f = MAP[el.getAttribute('data-ma')]; if (f) { el._ma = true; f(el); } }); };
  NS.version = '2026-11-23'; NS.stylesheet = 'components/bundle.css';
  window.AurelleOrbitRich = NS;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { NS.init(); }); else NS.init();
})();

/* ---- Cinematic motion: in-view reveals, count-up, line draw, shared-element morph, view change ---- */
(function () {
  var C = {};
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function fmt(n, dec, pre, suf, sep) { var s = n.toFixed(dec); if (sep) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ','); return pre + s + suf; }
  function count(el) {
    var raw = el.getAttribute('data-count'), m = /^([^0-9-]*)(-?[0-9,]*\.?[0-9]+)(.*)$/.exec(raw || el.textContent.trim()); if (!m) return;
    var pre = m[1], num = parseFloat(m[2].replace(/,/g, '')), suf = m[3], dec = (m[2].split('.')[1] || '').length, sep = m[2].indexOf(',') > -1 || num >= 10000;
    if (reduce) { el.textContent = fmt(num, dec, pre, suf, sep); return; }
    var t0 = null, d = 1200;
    function step(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - p, 4); el.textContent = fmt(num * e, dec, pre, suf, sep); if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  function prep(el) {
    if (el.classList.contains('es-ai-reveal')) {
      var lines = el.querySelectorAll('[data-line], ul > li'); if (el.classList.contains('es-ai-lines')) lines = el.children;
      Array.prototype.forEach.call(lines, function (l, i) { l.style.setProperty('--i', i); });
    }
    if (el.classList.contains('es-cine-chart') || el.querySelector && el.matches('.es-xstat')) {
      el.querySelectorAll('.bar').forEach(function (b, i) { b.style.setProperty('--i', i); });
      el.querySelectorAll('.line:not(.line--ai)').forEach(function (p) { p.setAttribute('pathLength', '1000'); p.style.setProperty('--len', 1000); });
    }
  }
  function enter(el) { el.classList.add('is-in'); el.querySelectorAll('[data-count]').forEach(count); if (el.hasAttribute('data-count')) count(el); }
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { enter(e.target); io.unobserve(e.target); } }); }, { threshold: 0.25 }) : null;
  C.watch = function (root) {
    (root || document).querySelectorAll('.es-ai-reveal, .es-cine-chart, .es-xstat, .es-xdist, [data-cine="in"]').forEach(function (el) {
      if (el._cine) return; el._cine = 1; prep(el); el.classList.add('es-cine-armed'); if (io) io.observe(el); else enter(el);
    });
  };
  C.replay = function (el) { el.classList.remove('is-in'); void el.offsetWidth; el.querySelectorAll('.es-ai-reveal, .es-cine-chart, .es-xstat, .es-xdist').forEach(function (x) { x.classList.remove('is-in'); }); void el.offsetWidth; requestAnimationFrame(function () { enter(el); el.querySelectorAll('.es-ai-reveal, .es-cine-chart, .es-xstat, .es-xdist').forEach(enter); }); };
  /* Swap two views with the cinematic transition (uses the View Transitions API when the browser has it). */
  C.view = function (from, to) {
    function swap() { from.hidden = true; to.hidden = false; to.classList.remove('es-cine-view'); void to.offsetWidth; to.classList.add('es-cine-view'); }
    if (document.startViewTransition && !reduce) document.startViewTransition(swap); else swap();
  };
  /* Shared element: fly `from` into the box of `to` (FLIP), then reveal `to`. */
  C.morph = function (from, to, done) {
    var a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
    if (reduce || !a.width || !b.width) { to.style.opacity = 1; done && done(); return; }
    var g = from.cloneNode(true); g.className += ' es-cine-ghost es-cine-morphing';
    g.style.cssText += ';left:' + a.left + 'px;top:' + a.top + 'px;width:' + a.width + 'px;height:' + a.height + 'px;margin:0';
    document.body.appendChild(g); to.style.opacity = 0;
    requestAnimationFrame(function () { requestAnimationFrame(function () { g.style.transform = 'translate(' + (b.left - a.left) + 'px,' + (b.top - a.top) + 'px) scale(' + (b.width / a.width) + ',' + (b.height / a.height) + ')'; g.style.opacity = '.0'; }); });
    setTimeout(function () { to.style.transition = 'opacity 320ms cubic-bezier(.16,1,.3,1)'; to.style.opacity = 1; }, 260);
    setTimeout(function () { g.remove(); done && done(); }, 700);
  };
  C.init = function (root) {
    C.watch(root);
    (root || document).querySelectorAll('[data-replay]').forEach(function (b) { if (b._r) return; b._r = 1; b.addEventListener('click', function () { var t = document.getElementById(b.getAttribute('data-replay')); if (t) C.replay(t); }); });
  };
  window.AurelleCinema = C;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { C.init(); }); else C.init();
})();

/* ---- slopCheck: measure the AI-slop rules (AI-Slop.md) on a rendered page ----
   AurelleOrbit.slopCheck(root) -> { fails, warns, issues: [{rule, level, msg, el?}], stats }
   AurelleOrbit.slopCheck.render(root, target) writes the report into target. */
(function () {
  var SCALE = [36, 24, 20, 17, 15, 13, 12, 11, 10];
  var BANNED = ['unlock', 'unleash', 'elevate', 'empower', 'supercharge', 'revolutioni[sz]e', 'streamline', 'harness', 'leverage', 'seamless(ly)?', 'effortless(ly)?', 'robust', 'cutting[- ]edge', 'next[- ]level', 'game[- ]chang(er|ing)', 'best[- ]in[- ]class', 'world[- ]class', 'ai[- ]powered', 'holistic', 'synergy', 'tapestry', 'testament', 'delve', 'here’?s a', 'let’?s dive', 'in today’?s', 'whether you’?re', 'not just .{1,30} but', 'say goodbye', 'ready to', 'oops', 'welcome back', 'lorem ipsum', 'john doe', 'jane smith', 'acme', 'product [a-c]\\b', 'unlock insights', 'powerful insights'];
  var RX = new RegExp('\\b(' + BANNED.join('|') + ')', 'i');
  var EMOJI = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F000}-\u{1F2FF}]/u;
  function visible(el) { var r = el.getBoundingClientRect(); var cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0; }
  function isIcon(el) { return el.closest('.es-ic, .ma-sym, .ma-ic, .es-logo, svg'); }
  function rgb(v) { var d = document.createElement('i'); d.style.color = v; document.body.appendChild(d); var c = getComputedStyle(d).color; d.remove(); return c; }
  function check(root) {
    root = root || document.body;
    var issues = [], sizes = {}, weights = {}, off = {};
    function add(rule, level, msg, el) { issues.push({ rule: rule, level: level, msg: msg, el: el }); }
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, text = '';
    while ((n = w.nextNode())) {
      var t = n.nodeValue.trim(); if (!t) continue; var el = n.parentElement; if (!el || isIcon(el) || el.closest('script,style,[data-slop-ignore],.es-logo,.es-wordmark')) continue; if (!visible(el)) continue;
      var cs = getComputedStyle(el), fs = Math.round(parseFloat(cs.fontSize)), fw = cs.fontWeight, serif = /spectral|serif/i.test(cs.fontFamily) && !/sans/i.test(cs.fontFamily.split(',')[0]);
      sizes[fs] = (sizes[fs] || 0) + 1; if (!serif && !/mono/i.test(cs.fontFamily.split(',')[0])) weights[fw] = (weights[fw] || 0) + 1;
      if (SCALE.indexOf(fs) < 0) off[fs] = el;
      text += ' ' + t;
    }
    var sz = Object.keys(sizes).map(Number).sort(function (a, b) { return b - a; });
    if (sz.length > 6) add('V1', 'fail', sz.length + ' text sizes on screen (' + sz.join(', ') + 'px); the limit is 6.');
    if (Object.keys(off).length) add('V1', 'fail', 'Off the type scale: ' + Object.keys(off).join(', ') + 'px.');
    var wt = Object.keys(weights).filter(function (k) { return k !== '600' || false; });
    if (wt.length > 2) add('V2', 'warn', 'Sans weights in use: ' + Object.keys(weights).join(', ') + '; use 400 and 500.');
    // tags
    var tags = Array.prototype.filter.call(root.querySelectorAll('.es-tag, .es-tagchip, .es-count, .es-status, .es-chip, [data-tag]'), visible);
    var th = {}, fam = {}; tags.forEach(function (t) { th[Math.round(t.getBoundingClientRect().height)] = t; fam[(t.className.match(/es-(tag|tagchip|count|status|chip)\b/) || ['', 'tag'])[1]] = 1; });
    if (Object.keys(th).length > 1) add('V3', 'fail', 'Tags in ' + Object.keys(th).length + ' heights (' + Object.keys(th).join(', ') + 'px); use one.');
    if (Object.keys(fam).length > 2) add('V3', 'warn', 'Tag families mixed: ' + Object.keys(fam).join(', ') + '.');
    tags.forEach(function (t) { if ((t.textContent || '').trim().split(/\s+/).length > 4) add('V3', 'fail', 'A tag holds a sentence: "' + t.textContent.trim().slice(0, 40) + '".', t); });
    var btns = Array.prototype.filter.call(root.querySelectorAll('.es-btn'), visible), minBtn = Infinity;
    btns.forEach(function (b) { if (!b.closest('.es-tag')) minBtn = Math.min(minBtn, b.getBoundingClientRect().height); });
    tags.forEach(function (t) { if (t.getBoundingClientRect().height > minBtn) add('V3', 'fail', 'A tag is taller than the smallest button.', t); });
    // primary actions
    var prim = Array.prototype.filter.call(root.querySelectorAll('.es-btn--primary'), visible);
    prim.forEach(function (b) { if (b.classList.contains('es-xaibtn') || /auto_awesome/.test(b.textContent)) add('V13', 'fail', 'An AI action is dressed as the primary button; use the AI button.', b); });
    if (prim.length > 2) add('V4', 'fail', prim.length + ' primary buttons in view; use one (two only in a split view).');
    else if (prim.length === 2) add('V4', 'warn', '2 primary buttons in view; fine only if they sit in separate panes.');
    // champagne outside AI
    var ai = [rgb('var(--text-ai)'), rgb('var(--icon-ai)'), rgb('var(--bg-ai)')], AIZ = '[class*="ai"], [class*="sug"], .es-copilot, [data-ai], .es-av--soft, .ma-map, .ma-chart';
    Array.prototype.forEach.call(root.querySelectorAll('*'), function (el) {
      if (!visible(el) || el.closest(AIZ)) return; var cs = getComputedStyle(el);
      if (ai.indexOf(cs.backgroundColor) > -1 || (ai.indexOf(cs.color) > -1 && el.textContent.trim())) add('V5', 'fail', 'Champagne used outside AI output.', el);
    });
    // cards with borders, left stripes, gradients
    Array.prototype.forEach.call(root.querySelectorAll('div, section, article, aside, li'), function (el) {
      if (!visible(el)) return; var cs = getComputedStyle(el), r = el.getBoundingClientRect(); if (r.width < 160 || r.height < 60) return;
      var bw = ['Top', 'Right', 'Bottom', 'Left'].map(function (s) { return parseFloat(cs['border' + s + 'Width']) || 0; });
      if (parseFloat(cs.borderRadius) >= 8 && bw.every(function (b) { return b > 0; }) && cs.borderStyle !== 'dashed' && cs.boxShadow === 'none' && !el.matches('input, textarea, select, .es-field, .es-composer')) add('V6', 'fail', 'A card has a border line.', el);
      if (bw[3] >= 3 && bw[0] === 0) add('V6', 'fail', 'Left-border accent stripe.', el);
      if (/gradient/.test(cs.backgroundImage) && !el.closest(AIZ + ', .es-kenburns, .ma-pv, .ma-3d, .es-xprod__img, [data-gradient-ok]')) add('V8', 'warn', 'A gradient outside its named places.', el);
    });
    // copy
    var m = text.match(new RegExp(RX.source, 'gi')); if (m) add('C1', 'fail', 'Model-default words: ' + Array.from(new Set(m.map(function (x) { return x.toLowerCase(); }))).join(', ') + '.');
    if (EMOJI.test(text)) add('V7', 'fail', 'Emoji in the interface.');
    if (/!(\s|$)/.test(text)) add('C1', 'fail', 'Exclamation marks in the interface.');
    var fails = issues.filter(function (i) { return i.level === 'fail'; }).length;
    return { fails: fails, warns: issues.length - fails, issues: issues, stats: { sizes: sz, weights: Object.keys(weights), tagHeights: Object.keys(th).map(Number), primaries: prim.length } };
  }
  check.render = function (root, target) {
    var r = check(root), h = '<div class="es-slop__hd ' + (r.fails ? 'is-bad' : 'is-ok') + '"><b>' + (r.fails ? r.fails + ' fail' + (r.fails > 1 ? 's' : '') : 'No fails') + '</b><span>' + r.warns + ' warning' + (r.warns === 1 ? '' : 's') + ' · ' + r.stats.sizes.length + ' text sizes · ' + r.stats.tagHeights.length + ' tag height' + (r.stats.tagHeights.length === 1 ? '' : 's') + ' · ' + r.stats.primaries + ' primary</span></div>';
    var seen = {}; h += '<ul>' + r.issues.filter(function (i) { var k = i.rule + i.msg; if (seen[k]) return false; seen[k] = 1; return true; }).slice(0, 12).map(function (i) { return '<li class="' + i.level + '"><code>' + i.rule + '</code>' + i.msg.replace(/</g, '&lt;') + '</li>'; }).join('') + '</ul>';
    target.innerHTML = h; return r;
  };
  function attach() { if (window.AurelleOrbit) window.AurelleOrbit.slopCheck = check; else setTimeout(attach, 30); }
  attach();
  window.AurelleSlopCheck = check;
})();

/* ---- AI identity behaviours: data-ai="work | ghost | diff | fb | cite | review | log" ---- */
(function () {
  function on(root, sel, fn) { Array.prototype.forEach.call(root.querySelectorAll(sel), function (el) { if (el.__ai) return; el.__ai = 1; fn(el); }); }
  function init(root) {
    root = root || document;
    // AI button: press to work, press Stop to stop
    on(root, '[data-ai="work"]', function (b) {
      var label = b.getAttribute('data-label') || b.textContent.trim(), busy = b.getAttribute('data-busy') || 'Working…';
      var html = b.innerHTML;
      b.addEventListener('click', function () {
        if (b.classList.contains('is-working')) { b.classList.remove('is-working'); b.innerHTML = html; return; }
        b.classList.add('is-working'); b.innerHTML = '<span class="es-ic sm" aria-hidden="true">stop_circle</span>' + busy + ' · Stop';
        clearTimeout(b.__t); b.__t = setTimeout(function () { if (b.classList.contains('is-working')) { b.classList.remove('is-working'); b.innerHTML = html; } }, 3200);
      });
    });
    // Ghost text: Tab or click the hint to accept, Esc to dismiss
    on(root, '[data-ai="ghost"]', function (box) {
      var ed = box.querySelector('[contenteditable]'), g = box.querySelector('.es-xghost__g'), hint = box.querySelector('.es-xghost__hint');
      function accept() { if (!g || !g.parentNode) return; g.replaceWith(document.createTextNode(g.textContent)); if (hint) hint.innerHTML = '<span class="es-tag es-tag--ai"><span class="es-ic sm" aria-hidden="true">auto_awesome</span>Drafted by Aurelle</span>'; }
      function dismiss() { if (g && g.parentNode) g.remove(); if (hint) hint.textContent = 'Suggestion dismissed'; }
      if (ed) ed.addEventListener('keydown', function (e) { if (e.key === 'Tab' && g && g.parentNode) { e.preventDefault(); accept(); } if (e.key === 'Escape') dismiss(); });
      var a = box.querySelector('[data-ai-accept]'); if (a) a.addEventListener('click', accept);
    });
    // Diff: accept, edit, discard
    on(root, '[data-ai="diff"]', function (d) {
      var body = d.querySelector('.es-xdiff__t');
      d.addEventListener('click', function (e) {
        var b = e.target.closest('[data-ai-do]'); if (!b) return; var v = b.getAttribute('data-ai-do');
        if (v === 'accept') { d.classList.add('is-accepted'); d.classList.remove('is-discarded'); }
        if (v === 'discard') { d.classList.add('is-discarded'); d.classList.remove('is-accepted'); }
        if (v === 'edit' && body) { body.setAttribute('contenteditable', 'true'); body.focus(); }
        var s = d.querySelector('.es-xdiff__state'); if (s) s.textContent = v === 'accept' ? 'Accepted · Undo' : v === 'discard' ? 'Discarded · Undo' : 'Editing';
      });
    });
    // Feedback: thumbs, then a reason when it was not useful
    on(root, '[data-ai="fb"]', function (f) {
      var why = f.querySelector('.es-xfb__why');
      f.addEventListener('click', function (e) {
        var b = e.target.closest('[data-ai-fb]'); if (b) {
          var v = b.getAttribute('data-ai-fb');
          if (v === 'up' || v === 'down') { Array.prototype.forEach.call(f.querySelectorAll('[data-ai-fb="up"],[data-ai-fb="down"]'), function (x) { x.classList.toggle('is-on', x === b && !x.classList.contains('is-on')); }); if (why) why.classList.toggle('is-open', v === 'down' && b.classList.contains('is-on')); }
          if (v === 'copy') { b.querySelector('.es-ic').textContent = 'check'; setTimeout(function () { b.querySelector('.es-ic').textContent = 'content_copy'; }, 1200); }
        }
        var c = e.target.closest('.es-xfb__chip'); if (c) c.classList.toggle('is-on');
      });
    });
    // Citations: hover a pill, light its source
    on(root, '[data-ai="cite"]', function (w) {
      w.addEventListener('mouseover', function (e) { var c = e.target.closest('[data-src]'); Array.prototype.forEach.call(w.querySelectorAll('[data-src],[data-src-row]'), function (x) { x.classList.toggle('is-on', !!c && (x.getAttribute('data-src') === c.getAttribute('data-src') || x.getAttribute('data-src-row') === c.getAttribute('data-src'))); }); });
    });
    // Review before sending: edit the draft, send, then undo
    on(root, '[data-ai="review"]', function (r) {
      var msg = r.querySelector('.es-xreview__msg'), undo = r.parentNode.querySelector('.es-xundo'), t;
      r.addEventListener('click', function (e) {
        var b = e.target.closest('[data-ai-do]'); if (!b) return; var v = b.getAttribute('data-ai-do');
        if (v === 'edit' && msg) { var on2 = msg.getAttribute('contenteditable') === 'true'; msg.setAttribute('contenteditable', on2 ? 'false' : 'true'); b.lastChild.textContent = on2 ? 'Edit' : 'Done editing'; if (!on2) msg.focus(); }
        if (v === 'send' && undo) { r.style.opacity = '.5'; undo.hidden = false; var n = 30, s = undo.querySelector('small'); clearInterval(t); t = setInterval(function () { n--; if (s) s.textContent = n + ' s'; if (n <= 0) clearInterval(t); }, 1000); }
      });
      if (undo) undo.addEventListener('click', function (e) { if (e.target.closest('[data-ai-do="undo"]')) { clearInterval(t); undo.hidden = true; r.style.opacity = ''; } });
    });
    // Change record: revert one change
    on(root, '[data-ai="log"]', function (l) {
      l.addEventListener('click', function (e) { var b = e.target.closest('[data-ai-do="revert"]'); if (!b) return; var li = b.closest('li'); li.classList.toggle('is-reverted'); b.lastChild.textContent = li.classList.contains('is-reverted') ? 'Restore' : 'Revert'; });
    });
  }
  window.AurelleAI = { init: init };
  var o = window.AurelleOrbit; if (o && o.init && !o.__aiWrapped) { var f = o.init; o.init = function (r) { var x = f.apply(this, arguments); init(r || document); return x; }; o.__aiWrapped = 1; }
  if (document.readyState !== 'loading') init(document); else document.addEventListener('DOMContentLoaded', function () { init(document); });
})();
