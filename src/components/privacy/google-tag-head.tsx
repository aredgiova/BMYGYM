"use client";

import { googleTagConsentScript, googleTagId, googleTagInitScript } from "@/config/analytics";

export function GoogleTagHead() {
  return (
    <>
      <script id="bmygym-google-consent" dangerouslySetInnerHTML={{ __html: googleTagConsentScript }} />
      <script
        id="bmygym-analytics"
        async
        src={`https://www.googletagmanager.com/gtm.js?id=${googleTagId}`}
        // An onLoad handler prevents React from hoisting this script ahead of
        // the consent defaults. The HTML order must also be safe before hydration.
        onLoad={(event) => { event.currentTarget.dataset.loaded = "true"; }}
      />
      <script id="bmygym-google-init" dangerouslySetInnerHTML={{ __html: googleTagInitScript }} />
    </>
  );
}
