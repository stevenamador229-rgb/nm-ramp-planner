/*!
 * ValueWorks Local Core — reusable helpers for ValueWorks Local planning tools
 * (NM Ramp & Home Access Planner, Las Cruces Septic Guide, future local utilities).
 * No dependencies. No network calls unless VW_FORM_ENDPOINT is configured.
 * Privacy rule: personal information (name, phone, email, ZIP, address) is never
 * written to URLs, query strings, analytics, or stored submission logs.
 * Works when inlined into a page or loaded with <script src>, including file://.
 */
(function (root) {
  "use strict";

  var CONSENT_VERSION = "v1.0";

  /* ---------- small storage wrapper (never throws) ---------- */
  function memStore() { var m = {}; return { getItem: function (k) { return k in m ? m[k] : null; }, setItem: function (k, v) { m[k] = String(v); }, removeItem: function (k) { delete m[k]; } }; }
  function safeStorage(kind) {
    try { var s = root[kind]; var k = "__vw_t"; s.setItem(k, "1"); s.removeItem(k); return s; } catch (e) { return memStore(); }
  }

  /* ---------- non-PII attribution ---------- */
  var ATTR_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "ref_id"];
  // Values that look like personal info are dropped, so attribution stays non-PII.
  function looksLikePII(v) {
    v = String(v || "");
    if (/@/.test(v)) return true;                       // email
    if (/\d{7,}/.test(v.replace(/[\s().\-]/g, ""))) return true; // phone-like digit runs
    return false;
  }
  function cleanAttr(v) {
    var raw = String(v || "");
    if (looksLikePII(raw)) return "";
    var c = raw.replace(/[^\w.\-:+ ]/g, "").trim().slice(0, 80);
    return looksLikePII(c) ? "" : c;
  }
  function captureAttribution(toolKey, search) {
    var store = safeStorage("sessionStorage");
    var key = "vwlocal.attr." + (toolKey || "default");
    var saved = {};
    try { saved = JSON.parse(store.getItem(key) || "{}") || {}; } catch (e) { saved = {}; }
    var params = new URLSearchParams(search != null ? search : (root.location ? root.location.search : ""));
    var found = false;
    ATTR_KEYS.forEach(function (k) {
      if (params.has(k)) { var v = cleanAttr(params.get(k)); if (v) { saved[k] = v; found = true; } }
    });
    if (found) { saved.landing = new Date().toISOString(); try { store.setItem(key, JSON.stringify(saved)); } catch (e) {} }
    return saved;
  }
  function attributionLines(attr) {
    attr = attr || {};
    var keys = ATTR_KEYS.filter(function (k) { return attr[k]; });
    if (!keys.length) return ["Attribution: direct / no tracking tag on link"];
    return ["Attribution (non-personal tracking tag from the link you arrived on):"].concat(keys.map(function (k) { return "- " + k + ": " + attr[k]; }));
  }

  /* ---------- timestamps ---------- */
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function timestamps(d) {
    d = d || new Date();
    var iso = d.toISOString();
    var mt;
    try {
      mt = new Intl.DateTimeFormat("en-US", { timeZone: "America/Denver", year: "numeric", month: "short", day: "numeric", hour: "numeric", minute: "2-digit", second: "2-digit", timeZoneName: "short" }).format(d);
    } catch (e) { mt = d.toString(); }
    return { iso: iso, mountain: mt + (/(MST|MDT)/.test(mt) ? "" : " (Mountain Time)") };
  }

  /* ---------- consent receipts ---------- */
  function receiptId(prefix, d) {
    d = d || new Date();
    var stamp = d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate());
    var rnd = "";
    try { var a = new Uint8Array(4); root.crypto.getRandomValues(a); for (var i = 0; i < a.length; i++) rnd += a[i].toString(16).toUpperCase().padStart(2, "0"); }
    catch (e) { rnd = Math.random().toString(16).slice(2, 10).toUpperCase(); }
    return (prefix || "VWL") + "-" + stamp + "-" + rnd;
  }
  /**
   * buildConsentReceipt({ prefix, consentText, recipients:[...], recipientsNote, projectSummary, attribution, tool })
   * recipients must only list contractors that signed a written agreement. Pass [] when none have.
   */
  function buildConsentReceipt(o) {
    o = o || {};
    var now = new Date();
    var ts = timestamps(now);
    var recips = (o.recipients || []).filter(Boolean);
    var r = {
      receiptId: receiptId(o.prefix, now),
      consentVersion: o.consentVersion || CONSENT_VERSION,
      timestampISO: ts.iso,
      timestampMountain: ts.mountain,
      consentText: o.consentText || "",
      authorizedRecipients: recips,
      recipientsNote: o.recipientsNote || (recips.length ? "" : "No contractor has signed a partnership agreement yet, so no contractor is an authorized recipient. Nothing was shared. You choose which installer, if any, receives your brief."),
      projectSummary: o.projectSummary || "",
      tool: o.tool || "",
      attribution: o.attribution || {}
    };
    r.text = receiptText(r);
    return r;
  }
  function receiptText(r) {
    var lines = [
      "VALUEWORKS LOCAL — CONSENT RECEIPT",
      "Receipt ID: " + r.receiptId,
      "Consent version: " + r.consentVersion,
      "Timestamp (ISO-8601, UTC): " + r.timestampISO,
      "Timestamp (Mountain Time): " + r.timestampMountain,
      r.tool ? "Tool: " + r.tool : null,
      r.projectSummary ? "Project summary (no contact details): " + r.projectSummary : null,
      "",
      "Consent wording accepted:",
      "\"" + r.consentText + "\"",
      "",
      "Authorized recipient(s): " + (r.authorizedRecipients.length ? r.authorizedRecipients.join("; ") : "None — no signed partner contractor yet"),
      r.recipientsNote ? "Note: " + r.recipientsNote : null,
      ""
    ].filter(function (l) { return l !== null; });
    return lines.concat(attributionLines(r.attribution)).concat(["", "Keep this receipt for your records. To request deletion of inquiry data, contact stevenamador229@gmail.com."]).join("\n");
  }

  /* ---------- spam + duplicate guard ---------- */
  function hash(str) { // non-cryptographic fingerprint; raw values are not stored
    var h1 = 0x811c9dc5, h2 = 0x01000193;
    str = String(str);
    for (var i = 0; i < str.length; i++) { h1 ^= str.charCodeAt(i); h1 = Math.imul(h1, 0x01000193) >>> 0; h2 = Math.imul(h2 ^ str.charCodeAt(i), 0x5bd1e995) >>> 0; }
    return ("0000000" + h1.toString(16)).slice(-8) + ("0000000" + h2.toString(16)).slice(-8);
  }
  /**
   * createGuard({ toolKey, minDwellMs, repeatWindowMs })
   */
  function createGuard(o) {
    o = o || {};
    var toolKey = o.toolKey || "default";
    var minDwell = o.minDwellMs == null ? 4000 : o.minDwellMs;
    var repeatWindow = o.repeatWindowMs == null ? 7 * 24 * 3600 * 1000 : o.repeatWindowMs;
    var loadedAt = Date.now();
    var firstInteraction = 0;
    var sess = safeStorage("sessionStorage"), loc = safeStorage("localStorage");
    var sKey = "vwlocal.submitted.session." + toolKey, lKey = "vwlocal.submitted.recent." + toolKey;
    function read(store, key) { try { return JSON.parse(store.getItem(key) || "{}") || {}; } catch (e) { return {}; } }
    return {
      markInteraction: function () { if (!firstInteraction) firstInteraction = Date.now(); },
      fingerprint: function (parts) { return hash((parts || []).map(function (p) { return String(p == null ? "" : p).trim().toLowerCase(); }).join("|")); },
      checkSpam: function (honeypotValue) {
        if (String(honeypotValue || "").trim()) return { ok: false, reason: "spam", message: "We couldn't process this inquiry because an anti-spam check failed. If you are a person, reload the page and try again, or copy your Project Spec Sheet and contact an installer directly." };
        var elapsed = Date.now() - Math.max(loadedAt, firstInteraction || loadedAt);
        if (elapsed < minDwell) return { ok: false, reason: "too_fast", message: "That was submitted very quickly. Please review your entries and press the button again in a few seconds." };
        return { ok: true };
      },
      checkDuplicate: function (fp) {
        var s = read(sess, sKey);
        if (s[fp]) return { duplicate: true, scope: "session", receiptId: s[fp].receiptId, message: "Duplicate detected: you already created an inquiry for this same project and ZIP in this browser session (receipt " + s[fp].receiptId + "). To prevent an accidental repeat referral, a second brief was not created. Your earlier brief and consent receipt are still shown below." };
        var l = read(loc, lKey), rec = l[fp];
        if (rec && Date.now() - rec.t < repeatWindow) return { duplicate: true, scope: "recent", receiptId: rec.receiptId, message: "Possible repeat referral: an inquiry for this same project and ZIP was already created in this browser on " + new Date(rec.t).toLocaleString("en-US") + " (receipt " + rec.receiptId + "). A second brief was not created, so the same project is not referred twice by accident. If you meant to update your details, change the project or contact ValueWorks Local at stevenamador229@gmail.com." };
        return { duplicate: false };
      },
      record: function (fp, receiptId) {
        var s = read(sess, sKey); s[fp] = { receiptId: receiptId, t: Date.now() }; try { sess.setItem(sKey, JSON.stringify(s)); } catch (e) {}
        var l = read(loc, lKey); var now = Date.now();
        Object.keys(l).forEach(function (k) { if (now - l[k].t > repeatWindow) delete l[k]; });
        l[fp] = { receiptId: receiptId, t: now }; try { loc.setItem(lKey, JSON.stringify(l)); } catch (e) {}
      }
    };
  }

  /* ---------- submission hook (static site by default) ---------- */
  /**
   * submitInquiry({ endpoint, payload })
   * endpoint "" (default) => local-brief mode: nothing is transmitted.
   * endpoint set => POSTs JSON to a private form processor over HTTPS. Never uses URL query strings.
   */
  function submitInquiry(o) {
    o = o || {};
    var endpoint = String(o.endpoint || "").trim();
    if (!endpoint) return Promise.resolve({ ok: true, mode: "local", message: "Your Project Inquiry Brief and Consent Receipt are ready below. The private form service is not connected yet, so nothing was sent anywhere. Copy or email the brief to the installer you choose." });
    if (!/^https:\/\//.test(endpoint)) return Promise.resolve({ ok: false, mode: "config", message: "The inquiry service is misconfigured (it must use a secure https:// address). Nothing was sent. Please copy your brief instead." });
    return fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(o.payload || {}) })
      .then(function (res) { return res.ok ? { ok: true, mode: "remote", message: "Your inquiry was submitted securely. Keep your Consent Receipt for your records." } : { ok: false, mode: "remote", message: "Your inquiry could not be submitted (service responded " + res.status + "). Nothing was confirmed as delivered. Please copy your brief and try again later." }; })
      .catch(function () { return { ok: false, mode: "remote", message: "Your inquiry could not be submitted because of a connection problem. Please copy your brief and try again later." }; });
  }

  /* ---------- printable Project Passport ---------- */
  function printPassport(beforePrint) {
    var body = root.document.body;
    if (typeof beforePrint === "function") beforePrint();
    body.classList.add("print-passport");
    var cleanup = function () { body.classList.remove("print-passport"); root.removeEventListener("afterprint", cleanup); };
    root.addEventListener("afterprint", cleanup);
    root.print();
    setTimeout(cleanup, 1500);
  }
  function printReceipt() {
    var body = root.document.body;
    body.classList.add("print-receipt");
    var cleanup = function () { body.classList.remove("print-receipt"); root.removeEventListener("afterprint", cleanup); };
    root.addEventListener("afterprint", cleanup);
    root.print();
    setTimeout(cleanup, 1500);
  }

  root.VWLocalCore = {
    version: "1.0.0",
    CONSENT_VERSION: CONSENT_VERSION,
    ATTR_KEYS: ATTR_KEYS,
    cleanAttr: cleanAttr,
    looksLikePII: looksLikePII,
    captureAttribution: captureAttribution,
    attributionLines: attributionLines,
    timestamps: timestamps,
    buildConsentReceipt: buildConsentReceipt,
    receiptText: receiptText,
    createGuard: createGuard,
    submitInquiry: submitInquiry,
    printPassport: printPassport,
    printReceipt: printReceipt,
    hash: hash
  };
})(typeof window !== "undefined" ? window : this);
