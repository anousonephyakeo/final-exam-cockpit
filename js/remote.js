/* Sync for the standalone site. Progress lives in one Firestore document whose name is a
   long private sync code. Whoever knows the code can read and write it, so the code is the key. */
(function (root) {
  "use strict";
  var ZV = (root.ZV = root.ZV || {});
  var config = root.ZV_SYNC || {};

  var CODE_KEY = "zv-sync-code";
  var CODE_SHAPE = /^[A-Za-z0-9]{20,40}$/;
  var CODE_LENGTH = 24;
  var ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
  var POLL_MS = 45000;
  var HTTP_NOT_FOUND = 404;
  var HTTP_SERVER_ERROR = 500;
  var HTTP_TOO_MANY = 429;
  var NO_ANSWER = 0;

  function isConfigured() {
    return Boolean(config.projectId && config.apiKey) && typeof root.fetch === "function";
  }

  function isValidCode(code) {
    return typeof code === "string" && CODE_SHAPE.test(code);
  }

  function readCode() {
    try {
      var code = root.localStorage.getItem(CODE_KEY) || "";
      return isValidCode(code) ? code : "";
    } catch (error) {
      return "";
    }
  }

  /** Returns false when this browser cannot store the code. */
  function writeCode(code) {
    try {
      if (code) root.localStorage.setItem(CODE_KEY, code);
      else root.localStorage.removeItem(CODE_KEY);
      return true;
    } catch (error) {
      return false;
    }
  }

  function newCode() {
    var bytes = new Uint8Array(CODE_LENGTH);
    root.crypto.getRandomValues(bytes);
    return Array.prototype.map.call(bytes, function (byte) { return ALPHABET[byte % ALPHABET.length]; }).join("");
  }

  function documentUrl(code) {
    return "https://firestore.googleapis.com/v1/projects/" + encodeURIComponent(config.projectId) +
      "/databases/(default)/documents/decks/" + code + "?key=" + encodeURIComponent(config.apiKey);
  }

  function failure(status) {
    var error = new Error("sync request failed with status " + status);
    var isTemporary = status === NO_ANSWER || status === HTTP_TOO_MANY || status >= HTTP_SERVER_ERROR;
    error.code = isTemporary ? "unavailable" : "refused";
    return error;
  }

  /** A request that never got an answer (offline, blocked) counts as temporary, like a busy server. */
  function request(url, options) {
    return root.fetch(url, options).catch(function () { throw failure(NO_ANSWER); });
  }

  function snapshotFrom(body) {
    var text = body && body.fields && body.fields.json ? body.fields.json.stringValue : "";
    var data = null;
    try { data = text ? JSON.parse(text) : null; } catch (error) { data = null; }
    return { exists: Boolean(data), data: function () { return data; } };
  }

  /** An object with the three calls the store needs: get, set and onSnapshot. */
  function documentFor(code) {
    var url = documentUrl(code);
    function get() {
      return request(url).then(function (response) {
        if (response.status === HTTP_NOT_FOUND) return snapshotFrom(null);
        if (!response.ok) throw failure(response.status);
        return response.json().then(snapshotFrom);
      });
    }
    function set(value) {
      var body = JSON.stringify({ fields: { json: { stringValue: JSON.stringify(value) } } });
      return request(url, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: body })
        .then(function (response) { if (!response.ok) throw failure(response.status); });
    }
    /* No live channel here, so look again every so often while the page is visible. */
    function onSnapshot(onNext) {
      root.setInterval(function () {
        if (root.document && root.document.hidden) return;
        get().then(onNext).catch(function () { /* the next round tries again */ });
      }, POLL_MS);
    }
    return { get: get, set: set, onSnapshot: onSnapshot };
  }

  /** Resolves true when a deck is already stored under this code. */
  function has(code) {
    if (!isConfigured() || !isValidCode(code)) return Promise.resolve(false);
    return documentFor(code).get().then(function (snap) { return snap.exists; });
  }

  /** Resolves to the sync document, or null when sync is off or not set up. */
  function open() {
    var code = readCode();
    return Promise.resolve(isConfigured() && code ? documentFor(code) : null);
  }

  ZV.remote = Object.freeze({
    isConfigured: isConfigured,
    isValidCode: isValidCode,
    readCode: readCode,
    writeCode: writeCode,
    newCode: newCode,
    has: has,
    open: open
  });
})(typeof window !== "undefined" ? window : globalThis);
