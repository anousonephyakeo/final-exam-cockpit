/* Where the standalone site keeps progress online: a free Firebase project.
   Both values are public identifiers, not secrets. Empty means "this device only". */
(function (root) {
  "use strict";
  root.ZV_SYNC = Object.freeze({ projectId: "", apiKey: "" });
})(typeof window !== "undefined" ? window : globalThis);
