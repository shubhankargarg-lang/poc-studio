/* PocMap — the only map component prototypes use. Leaflet 1.9.4, styled with the DS tokens.
   Never draw a schematic or hand-made SVG map; never use another map library.

   build.py inlines Leaflet 1.9.4 + markercluster 1.5.3 + topojson-client and region shapes
   (Natural Earth world countries, US Census states) when the app's root div has data-uses-map="true".
   Views are Leaflet tile layers (street, light, dark, satellite, terrain) with Leaflet's layer control.

   API
     var m = PocMap.create(el, { cluster:true, region:'world'|'us', focus:'India',
                                 views:['light','street','satellite','terrain','dark'] })
       views = Leaflet tile layers; the first is the default; more than one adds Leaflet's layer control.
       The map opens on the data: focus (a country name, e.g. 'India', 'United States of America';
       region:'us' focuses the US states) frames the area, and the first pins() call fits all pins
       inside it (autoFit:false to turn off). Never open on a world view when the data is in one country.
       Pick the views at Gate B with the person (default: light; add satellite when terrain or sites matter).
       If tiles cannot load, the map falls back to drawing the bundled region shapes as the basemap.
     m.shade({ 'Texas':'alert', 'Florida':'watch', 'China':'alert' })   // colour regions by status
     m.choropleth({ 'Texas': 412, 'Ohio': 120 }, { steps:5, label:'at risk', colour, format })  // tint regions by a measure
     m.arc(id, [lat,lng], [lat,lng], { kind:'plan'|'late'|'ai'|'plain' })  // curved movement line, dashed when planned
     m.frame(bounds, {left: px})  // fit the data while leaving room for a floating card on the left
     m.filter(fn)           // fn(item) -> false dims the pin (filter chips)
   Pins take card:'<html>' for a rich hover card (3–4 key values), shown on hover instead of the label.
   Region shapes for one country: opt.regions:true uses window.POCMAP_REGIONS (build.py inlines
   build/app/regions.geo.json made by scripts/fetch_regions.py). With regions the map draws the
   country itself (tinted fills, white borders) and needs no tiles: pass views:[] for a clean canvas.
     m.pins(items)          // items: [{id, lat, lng, kind:'site'|'hub'|'alert'|'ok'|'watch', label, count?}]
     m.route(id, [[lat,lng],...], { kind:'plan'|'ai'|'exception' })   // ai = AI-planned (AI colour, dashed)
     m.select(id)           // highlight a pin, pan to it, draw its routes on top
     m.fit(ids?)            // fit to pins (or a subset)
     m.onPin(fn)            // fn(item) when a pin is clicked — open the drawer from here
     m.clear()
   Rules (from past POCs):
   - The map reacts to the selected item in the list or drawer: pan, highlight, draw from/to.
   - Few pins, clustered when dense; labels never collide (tooltips on hover, not permanent labels).
   - Default view 'light' so brand and status colours carry the meaning; satellite / terrain when the
     ground matters (sites, routes, fields, weather).
   - Legend bottom, zoom right, list card floating left (see placement rules).
*/
(function () {
  function css(v, f) { var s = getComputedStyle(document.documentElement).getPropertyValue(v).trim(); return s || f; }
  function colour(kind) {
    return {
      alert: css("--text-error-primary", "#c0362c"), watch: css("--text-warning-primary", "#b26b00"),
      ok: css("--text-success-primary", "#2e7d32"), hub: css("--text-primary", "#1f1f1f"),
      site: css("--bg-brand-solid", "#18233f"), ai: css("--icon-ai", "#a8823c"),
      plain: css("--text-tertiary", "#6b635b")   // neutral pin or line when the brand colour already means "alert"
    }[kind] || css("--bg-brand-solid", "#18233f");
  }
  function icon(item, selected) {
    var c = colour(item.kind), size = selected ? 18 : 12, ring = selected ? 6 : 3;
    var html = '<span style="display:block;width:' + size + 'px;height:' + size + 'px;border-radius:50%;background:' + c +
      ';box-shadow:0 0 0 ' + ring + 'px ' + c + '33, 0 1px 3px rgba(0,0,0,.25)"></span>';
    if (item.count) html = '<span style="display:flex;align-items:center;justify-content:center;min-width:22px;height:22px;padding:0 6px;border-radius:11px;background:' + c +
      ';color:#fff;font:600 11px/1 var(--font-sans);box-shadow:0 0 0 3px ' + c + '33">' + item.count + '</span>';
    return L.divIcon({ className: "pocmap-pin", html: html, iconSize: null });
  }
  window.PocMap = {
    create: function (el, opt) {
      opt = opt || {};
      if (!window.L) { el.innerHTML = '<div class="es-empty">Map could not load</div>'; return null; }
      var map = L.map(el, { zoomControl: false, attributionControl: true, scrollWheelZoom: true, minZoom: 2, maxZoom: 12 })
        .setView(opt.center || [20, 0], opt.zoom || 2);
      L.control.zoom({ position: "topright" }).addTo(map);
      // ---- views: Leaflet tile layers + Leaflet's own layer control ----
      var TILES = {
        street:    ["Street",    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "&copy; OpenStreetMap contributors", maxZoom: 19 }],
        light:     ["Light",     "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", { attribution: "&copy; OpenStreetMap &copy; CARTO", subdomains: "abcd", maxZoom: 19 }],
        dark:      ["Dark",      "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", { attribution: "&copy; OpenStreetMap &copy; CARTO", subdomains: "abcd", maxZoom: 19 }],
        satellite: ["Satellite", "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { attribution: "Esri, Maxar, Earthstar Geographics", maxZoom: 19 }],
        terrain:   ["Terrain",   "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", { attribution: "&copy; OpenStreetMap, SRTM &copy; OpenTopoMap", maxZoom: 17 }]
      };
      var views = opt.views || ["light"], bases = {}, regions = {}, shadeMap = {};
      views.forEach(function (v) { if (TILES[v]) bases[TILES[v][0]] = L.tileLayer(TILES[v][1], TILES[v][2]); });
      var first = bases[TILES[views[0]] ? TILES[views[0]][0] : "Light"];
      if (first) first.addTo(map);
      if (Object.keys(bases).length > 1) L.control.layers(bases, null, { position: "topright", collapsed: false }).addTo(map);
      // Region shapes (Natural Earth world / US Census states) for shading by status, drawn over any view.
      var A = window.POCMAP_ATLAS || {}, region = opt.region || "world";
      var topo = region === "us" ? A.us : A.world, obj = region === "us" ? "states" : "countries";
      var own = opt.regions && window.POCMAP_REGIONS;
      var lineStyle = own ? { color: css("--bg-primary", "#ffffff"), weight: 1, fillColor: css("--bg-tertiary", "#eceae6"), fillOpacity: 1 }
                          : { color: "transparent", weight: 0, fillOpacity: 0 };
      var geo = own ? window.POCMAP_REGIONS : (window.topojson && topo) ? topojson.feature(topo, topo.objects[obj]) : null;
      var tip = function (f, lyr) { regions[f.properties.name] = lyr; if (own) lyr.bindTooltip(function () { return lyr._tip || f.properties.name; }, { sticky: true }); };
      var shapes = geo ? L.geoJSON(geo, { style: function () { return lineStyle; }, onEachFeature: tip }).addTo(map) : null;
      if (own) { el.style.background = css("--bg-secondary", "#f7f6f4"); map.fitBounds(shapes.getBounds(), { padding: [16, 16] }); }
      // Open on the area the data lives in: focus = a country (or US state) name, e.g. 'India', 'United States of America'.
      var focusName = opt.focus || (region === "us" ? "__us__" : null), autoFit = opt.autoFit !== false, fitted = false;
      function focusBounds() {
        if (focusName === "__us__" && shapes) return L.latLngBounds([[24.4, -125], [49.5, -66.9]]);
        if (own && shapes) return shapes.getBounds();
        return focusName && regions[focusName] ? regions[focusName].getBounds() : null;
      }
      var fb = own ? null : focusBounds(); if (fb) { map.fitBounds(fb, { padding: [24, 24] }); fitted = !opt.center; }
      // Fallback when tiles cannot load (offline, or a host that blocks remote images): draw the shapes as the basemap.
      var failed = 0;
      Object.keys(bases).forEach(function (k) { bases[k].on("tileerror", function () {
        if (++failed === 6 && shapes) { el.style.background = css("--bg-secondary", "#f4f5f7");
          lineStyle = { color: css("--border-secondary", "#d5d7da"), weight: 0.6, fillColor: css("--bg-primary", "#ffffff"), fillOpacity: 1 }; applyShade(); }
      }); });
      function applyShade() {
        Object.keys(regions).forEach(function (n) { regions[n].setStyle(lineStyle); });
        Object.keys(shadeMap).forEach(function (n) {
          if (regions[n]) regions[n].setStyle({ fillColor: colour(shadeMap[n]), fillOpacity: 0.22, color: colour(shadeMap[n]), weight: 1 });
        });
      }
      var layer = (opt.cluster && L.markerClusterGroup) ? L.markerClusterGroup({ showCoverageOnHover: false, maxClusterRadius: 40 }) : L.layerGroup();
      layer.addTo(map);
      var routes = L.layerGroup().addTo(map), markers = {}, items = {}, handlers = [], current = null;
      var api = {
        leaflet: map,
        pins: function (list) {
          layer.clearLayers(); markers = {}; items = {};
          list.forEach(function (it) {
            items[it.id] = it;
            var mk = L.marker([it.lat, it.lng], { icon: icon(it, false), keyboard: true, title: it.label, zIndexOffset: it.kind === "alert" ? 1000 : it.kind === "hub" ? -500 : 0 });
            if (it.card) mk.bindTooltip(it.card, { direction: "top", offset: [0, -10], className: "pocmap-card" });
            else if (it.label) mk.bindTooltip(it.label, { direction: "top", offset: [0, -8] });
            mk.on("click", function () { api.select(it.id); handlers.forEach(function (f) { f(it); }); });
            markers[it.id] = mk; layer.addLayer(mk);
          });
          if (autoFit && !api._didFit && list.length) { api._didFit = true; api.fit(); }
          return api;
        },
        route: function (id, pts, o) {
          o = o || {};
          var c = o.kind === "ai" ? colour("ai") : o.kind === "exception" ? colour("alert") : colour("hub");
          L.polyline(pts, { color: c, weight: o.kind === "plan" ? 2 : 3, opacity: .9,
            dashArray: (o.kind === "ai" || o.kind === "exception") ? "6 6" : null, className: "route-" + id }).addTo(routes);
          return api;
        },
        clearRoutes: function () { routes.clearLayers(); return api; },
        select: function (id) {
          if (current && markers[current]) markers[current].setIcon(icon(items[current], false));
          current = id;
          if (markers[id]) { markers[id].setIcon(icon(items[id], true)); map.panTo(markers[id].getLatLng(), { animate: true }); }
          return api;
        },
        fit: function (ids) {
          var pts = (ids || Object.keys(items)).filter(function (k) { return items[k]; }).map(function (k) { return [items[k].lat, items[k].lng]; });
          if (!pts.length) return api;
          var b = L.latLngBounds(pts), f = focusBounds();
          if (f && !ids) b = b.extend(f);            // keep the whole focus area (country/state set) in view
          map.fitBounds(b, { padding: [40, 40], maxZoom: pts.length === 1 && !f ? 8 : 9 });
          return api;
        },
        frame: function (pts, o) {
          o = o || {}; var b = L.latLngBounds(pts);
          map.fitBounds(b, { paddingTopLeft: [o.left || 24, o.top || 24], paddingBottomRight: [o.right || 24, o.bottom || 48], animate: false, maxZoom: o.maxZoom || 11 }); return api;
        },
        onPin: function (fn) { handlers.push(fn); return api; },
        choropleth: function (vals, o) {
          o = o || {}; var steps = o.steps || 5, max = 0, base = o.colour || colour("site");
          Object.keys(vals).forEach(function (n) { if (vals[n] > max) max = vals[n]; });
          Object.keys(regions).forEach(function (n) {
            var v = vals[n], lyr = regions[n];
            if (v == null) { lyr.setStyle(lineStyle); lyr._tip = n; return; }
            var k = Math.max(1, Math.ceil(v / (max || 1) * steps));
            lyr.setStyle({ fillColor: base, fillOpacity: 0.12 + 0.62 * (k - 1) / Math.max(1, steps - 1), color: css("--bg-primary", "#fff"), weight: 1 });
            lyr._tip = "<b>" + n + "</b><br>" + (o.format ? o.format(v) : v) + (o.label ? " " + o.label : "");
          });
          return api;
        },
        arc: function (id, a, b, o) {
          o = o || {}; var pts = [], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[1] - a[1], dy = b[0] - a[0];
          var cx = mx + dx * 0.18, cy = my - dy * 0.18;
          for (var t = 0; t <= 1.0001; t += 0.05) pts.push([(1-t)*(1-t)*a[0] + 2*(1-t)*t*cx + t*t*b[0], (1-t)*(1-t)*a[1] + 2*(1-t)*t*cy + t*t*b[1]]);
          var c = o.kind === "late" ? colour("alert") : o.kind === "ai" ? colour("ai") : o.kind === "plain" ? colour("plain") : colour("site");
          L.polyline(pts, { color: c, weight: 2, opacity: .9, dashArray: (o.kind === "plan" || o.kind === "ai") ? "5 6" : null, className: "arc-" + id }).addTo(routes);
          return api;
        },
        filter: function (fn) {
          Object.keys(markers).forEach(function (k) { var on = !fn || fn(items[k]) !== false; markers[k].setOpacity(on ? 1 : 0.18); });
          return api;
        },
        shade: function (byName) { shadeMap = byName || {}; applyShade(); return api; },
        clear: function () { layer.clearLayers(); routes.clearLayers(); return api; },
        resize: function () { map.invalidateSize(); return api; }
      };
      return api;
    }
  };
})();
