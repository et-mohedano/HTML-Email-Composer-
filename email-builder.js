// ---- Helpers ----
function nl2br(text) {
  if (!text) return "";
  return text.replace(/\n/g, "<br>");
}

// WYSIWYG helpers
function applyCommand(cmd) {
  if (cmd === "h2") {
    document.execCommand("formatBlock", false, "h2");
    return;
  }
  if (cmd === "p") {
    document.execCommand("formatBlock", false, "p");
    return;
  }
  document.execCommand(cmd, false, null);
}

function insertTable() {
  const tableHtml = `
<table border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse; width:100%; margin:0 0 16px 0;">
  <tr>
    <td style="padding:6px 10px; border:1px solid #e5e7eb; font-size:13px; line-height:1.5;">
      Header 1
    </td>
    <td style="padding:6px 10px; border:1px solid #e5e7eb; font-size:13px; line-height:1.5;">
      Header 2
    </td>
  </tr>
  <tr>
    <td style="padding:6px 10px; border:1px solid #e5e7eb; font-size:13px; line-height:1.5;">
      Row 1, Col 1
    </td>
    <td style="padding:6px 10px; border:1px solid #e5e7eb; font-size:13px; line-height:1.5;">
      Row 1, Col 2
    </td>
  </tr>
</table>
  `;
  document.execCommand("insertHTML", false, tableHtml);
}

/**
 * Generate full HTML email, with:
 * - Gray background (via table + bgcolor)
 * - White "card" with border and shadow
 * - Inline styles for better email client support
 */
function generateEmailHTML(values) {
  const {
    subject,
    preheader,
    heroTitle,
    bodyHtml,
    ctaLabel,
    ctaUrl,
    signature,
    brandColor,
  } = values;

  const escapedSubject = subject || "HTML email";
  const safeBrand = brandColor || "#5B3FFD";
  const preheaderText = preheader || "";

  // CTA block (centered)
  const ctaBlock =
    ctaLabel && ctaUrl
      ? `
      <tr>
        <td align="center" style="padding:16px 32px 24px 32px;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td align="center" bgcolor="${safeBrand}" style="border-radius:999px;">
                <a href="${ctaUrl}" target="_blank"
                  style="display:inline-block; text-align:center; padding:10px 22px; font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif; font-size:14px; font-weight:600; color:#ffffff; text-decoration:none;">
                  ${ctaLabel}
                </a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    `
      : "";

  const signatureBlock = signature
    ? `
      <tr>
        <td style="padding:4px 32px 24px 32px;">
          <p style="margin:0; font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif; font-size:14px; line-height:1.7; color:#4b5563;">
            ${nl2br(signature)}
          </p>
        </td>
      </tr>
    `
    : "";

  const innerBody =
    bodyHtml && bodyHtml.trim().length
      ? bodyHtml.trim()
      : `<p style="margin:0;">Start writing your email content here.</p>`;

  return `<!DOCTYPE html>
<html>
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <title>${escapedSubject}</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0; padding:0;">
  <!-- Preheader (hidden in inbox, shown here only for clients that support it) -->
  <div style="display:none; max-height:0; overflow:hidden; font-size:1px; line-height:1px; color:#ffffff; opacity:0;">
    ${preheaderText}
  </div>

  <!-- Gray background using tables -->
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" bgcolor="#f4f4f7" style="background-color:#f4f4f7; width:100%;">
    <tr>
      <td align="center" bgcolor="#f4f4f7" style="padding:24px 16px; background-color:#f4f4f7;">
        <!-- Central container -->
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:600px; margin:0 auto;">
          <tr>
            <td style="padding:0 0 16px 0; text-align:left;">
              <span style="font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif; font-size:13px; color:#9ca3af;">
                Axiolo · Strategy-driven marketing &amp; engineering
              </span>
            </td>
          </tr>
          <tr>
            <td align="center">
              <!-- WHITE CARD -->
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:separate; border-spacing:0;">
                <tr>
                  <td
                    style="
                      background-color:#ffffff;
                      border-radius:16px;
                      border:1px solid #e5e7eb;
                      box-shadow:0 12px 35px rgba(15,23,42,0.10);
                      overflow:hidden;
                    "
                  >
                    <!-- Header strip -->
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="padding:18px 32px; background:linear-gradient(135deg, ${safeBrand}, #b542ed);">
                          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                            <tr>
                              <td style="font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif; font-size:13px; color:#e5e7eb;">
                                <span style="display:inline-block; padding:4px 10px; border-radius:999px; background-color:rgba(15,23,42,0.35); font-size:11px; text-transform:uppercase; letter-spacing:0.07em;">
                                  HTML Email Composer
                                </span>
                              </td>
                              <td style="text-align:right; font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif; font-size:12px; color:#c7d2fe;">
                                ${subject ? subject : ""}
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                      <!-- Hero + body -->
                      <tr>
                        <td style="padding:24px 32px 4px 32px;">
                          <h1 style="margin:0 0 14px 0; font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif; font-size:22px; line-height:1.3; color:#111827;">
                            ${heroTitle || "Your update from Axiolo"}
                          </h1>
                          <div style="font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif; font-size:14px; line-height:1.7; color:#4b5563;">
                            ${innerBody}
                          </div>
                        </td>
                      </tr>
                      ${ctaBlock}
                      ${signatureBlock}
                    </table>
                  </td>
                </tr>
              </table>
              <!-- /WHITE CARD -->
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="padding:16px 4px 0 4px; text-align:center;">
              <p style="margin:0; font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif; font-size:11px; color:#9ca3af; line-height:1.5;">
                You are receiving this email because you work with Axiolo or opted in to receive
                updates. If this is no longer relevant, you can safely ignore it.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 4px 0 4px; text-align:center;">
              <p style="margin:0 0 4px 0; font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif; font-size:11px; color:#9ca3af;">
                © ${new Date().getFullYear()} Axiolo · Strategy-driven digital marketing
              </p>
            </td>
          </tr>
        </table>
        <!-- /Central container -->
      </td>
    </tr>
  </table>
</body>
</html>`;
}

// ---- MAIN ----
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("emailForm");
  const editor = document.getElementById("editor");
  const toolbar = document.getElementById("editorToolbar");
  const insertTableBtn = document.getElementById("insertTableBtn");

  const previewContainer = document.getElementById("emailPreview");
  const codeArea = document.getElementById("emailCode");
  const generateBtn = document.getElementById("generateBtn");
  const copyHtmlBtn = document.getElementById("copyHtmlBtn");
  const copyDesignBtn = document.getElementById("copyDesignBtn");

  if (!previewContainer || !codeArea || !editor) {
    console.error("Email builder: missing required elements in DOM.");
    return;
  }

  // Toolbar actions
  if (toolbar) {
    toolbar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-command]");
      if (!btn) return;
      const cmd = btn.getAttribute("data-command");
      editor.focus();
      applyCommand(cmd);
    });
  }

  if (insertTableBtn) {
    insertTableBtn.addEventListener("click", () => {
      editor.focus();
      insertTable();
    });
  }

  function getValues() {
    return {
      subject: document.getElementById("subject")?.value.trim() || "",
      preheader: document.getElementById("preheader")?.value.trim() || "",
      heroTitle: document.getElementById("heroTitle")?.value.trim() || "",
      bodyHtml: editor.innerHTML,
      ctaLabel: document.getElementById("ctaLabel")?.value.trim() || "",
      ctaUrl: document.getElementById("ctaUrl")?.value.trim() || "",
      signature: document.getElementById("signature")?.value.trim() || "",
      brandColor: document.getElementById("brandColor")?.value || "#5B3FFD",
    };
  }

  function regenerate() {
    const values = getValues();
    const fullHtml = generateEmailHTML(values);
    codeArea.value = fullHtml;

    // Render only what is inside <body> into the preview container
    const parser = new DOMParser();
    const doc = parser.parseFromString(fullHtml, "text/html");
    const bodyInner = doc.body.innerHTML || "";
    previewContainer.innerHTML = bodyInner;
  }

  // Generate button (explicit refresh)
  if (generateBtn) {
    generateBtn.addEventListener("click", regenerate);
  }

  // Auto-refresh on form changes / editor typing for better UX
  if (form) {
    form.addEventListener("change", regenerate);
  }

  if (editor) {
    editor.addEventListener("keyup", () => {
      regenerate();
    });
  }

  // Copy raw HTML code
  if (copyHtmlBtn) {
    copyHtmlBtn.addEventListener("click", async () => {
      try {
        if (!codeArea.value) regenerate();
        await navigator.clipboard.writeText(codeArea.value);
        const prev = copyHtmlBtn.textContent;
        copyHtmlBtn.textContent = "Copied!";
        setTimeout(() => (copyHtmlBtn.textContent = prev), 1500);
      } catch (err) {
        codeArea.focus();
        codeArea.select();
        alert("HTML selected. Press Ctrl+C / Cmd+C to copy.");
      }
    });
  }

  /**
   * Copy design ready for inbox paste
   * We copy the rendered preview (HTML + inline styles) as rich HTML,
   * similar to manually selecting it with the mouse.
   */
  if (copyDesignBtn) {
    copyDesignBtn.addEventListener("click", () => {
      // Make sure preview is up to date
      regenerate();

      const selection = window.getSelection();
      selection.removeAllRanges();

      const range = document.createRange();
      range.selectNodeContents(previewContainer);
      selection.addRange(range);

      try {
        const ok = document.execCommand("copy");
        selection.removeAllRanges();

        const prev = copyDesignBtn.textContent;
        copyDesignBtn.textContent = ok
          ? "Design copied ✔"
          : "Copied (check)";
        setTimeout(() => (copyDesignBtn.textContent = prev), 2000);
      } catch (err) {
        selection.removeAllRanges();
        alert("Automatic copy failed. Please select the preview and copy manually (Ctrl+C / Cmd+C).");
      }
    });
  }

  // Initial render
  regenerate();
});
