/* Lightweight vanilla JS engine for Clinic WhatsApp Booking Previews.
 * Reads window.CLINIC_CONFIG and window.CLINIC_PRESETS, renders all 7 mobile-first sections,
 * and powers the 3-tap WhatsApp booking flow with zero external dependencies.
 */
(function () {
  "use strict";

  var ICONS = {
    whatsapp:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.93 9.93 0 0 0-8.46 15.16L2 22l4.98-1.52A9.94 9.94 0 1 0 12.04 2Zm5.8 14.12c-.24.67-1.39 1.29-1.92 1.37-.49.07-1.12.1-1.8-.11-.41-.13-.94-.31-1.62-.6-2.85-1.23-4.7-4.13-4.84-4.32-.14-.19-1.16-1.54-1.16-2.94 0-1.4.73-2.08.99-2.36.26-.29.57-.36.76-.36h.55c.18 0 .41-.07.64.49.24.57.82 2 .89 2.14.07.14.12.31.02.5-.1.19-.14.31-.28.48-.14.17-.3.37-.43.5-.14.14-.29.29-.12.57.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.41.29.14.45.12.62-.07.17-.19.72-.83.91-1.12.19-.29.38-.24.64-.14.26.1 1.66.78 1.95.92.28.14.47.21.54.33.07.12.07.69-.17 1.36Z"/></svg>',
    phone:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>',
    pin:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    clock:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    navigation:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>',
    check:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m20 6-11 11-5-5"/></svg>',
    chevronDown:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    star:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.83 5.73 6.32.92-4.57 4.46 1.08 6.3L12 16.93l-5.66 2.98 1.08-6.3-4.57-4.46 6.32-.92L12 2.5z"/></svg>',
    starLg:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.83 5.73 6.32.92-4.57 4.46 1.08 6.3L12 16.93l-5.66 2.98 1.08-6.3-4.57-4.46 6.32-.92L12 2.5z"/></svg>',
    googleG:
      '<svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3c-1.08.72-2.45 1.15-4.05 1.15-3.12 0-5.77-2.11-6.72-4.96H1.29v3.09A12 12 0 0 0 12 24Z"/><path fill="#FBBC05" d="M5.28 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.28V6.63H1.29a12 12 0 0 0 0 10.74l3.99-3.09Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.63l3.99 3.09c.95-2.85 3.6-4.97 6.72-4.97Z"/></svg>',
    shield:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>',
    sparkle:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3Z"/></svg>',
    pulse:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h4l3-7 4 14 3-7h4"/></svg>',
    sun:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    smile:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01M15 9h.01"/></svg>',
    layers:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/></svg>',
    activity:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 13 2.5-3 3 4 2.5-3"/></svg>',
    spine:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="3" width="10" height="4" rx="2"/><rect x="6" y="10" width="12" height="4" rx="2"/><rect x="7" y="17" width="10" height="4" rx="2"/></svg>',
    zap:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    target:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>',
    feather:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5Z"/><path d="M16 8 2 22"/><path d="M17.5 15H9"/></svg>',
    droplet:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0Z"/></svg>',
    mapPinTrust:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    messageTrust:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/></svg>'
  };

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeWhatsAppNumber(raw) {
    var digits = String(raw || "").replace(/\D/g, "");
    if (digits.length === 10) {
      return "91" + digits;
    }
    return digits;
  }

  function formatTelHref(raw) {
    var cleaned = String(raw || "").trim();
    if (!cleaned) return "#";
    var hasPlus = cleaned.charAt(0) === "+";
    var digits = cleaned.replace(/\D/g, "");
    if (!hasPlus && digits.length === 10) {
      return "tel:+91" + digits;
    }
    return "tel:" + (hasPlus ? "+" : "") + digits;
  }

  function getIcon(name) {
    return ICONS[name] || ICONS.shield;
  }

  function buildClinicData() {
    var cfg = window.CLINIC_CONFIG || {};
    var presets = window.CLINIC_PRESETS || {};
    var categoryKey = String(cfg.specialty || cfg.category || "dental").toLowerCase();
    var preset = presets[categoryKey] || presets.dental || {};

    return {
      name: cfg.name || "Clinic Name",
      doctorLine: cfg.doctorLine || "",
      specialty: categoryKey,
      theme: cfg.theme || preset.theme || "dental",
      categoryLabel: cfg.categoryLabel || preset.categoryLabel || "Clinic",
      area: cfg.area || "",
      city: cfg.city || "",
      rating: cfg.rating || "4.9",
      reviewCount: cfg.reviewCount || "200+",
      hoursShort: cfg.hoursShort || "Mon to Sat, 9:30 AM to 8:00 PM",
      hoursList: Array.isArray(cfg.hoursList) ? cfg.hoursList : [],
      phoneDisplay: cfg.phoneDisplay || "+91 98000 00000",
      phoneRaw: cfg.phoneRaw || cfg.phoneDisplay || "",
      whatsappRaw: cfg.whatsappNumber || cfg.phoneRaw || cfg.phoneDisplay || "",
      address: cfg.address || "",
      landmark: cfg.landmark || "",
      mapsUrl: cfg.mapsUrl || "https://maps.google.com",
      treatments: Array.isArray(cfg.treatments) && cfg.treatments.length
        ? cfg.treatments
        : (preset.treatments || []),
      slots: Array.isArray(cfg.slots) && cfg.slots.length
        ? cfg.slots
        : (preset.slots || []),
      trustPoints: Array.isArray(cfg.trustPoints) && cfg.trustPoints.length
        ? cfg.trustPoints
        : [
            {
              icon: "star",
              title: (cfg.rating || "4.9") + " Google Rating (" + (cfg.reviewCount || "200+") + " reviews)",
              desc: "Verified patient feedback on Google for care, hygiene, and wait times."
            },
            {
              icon: "mapPinTrust",
              title: cfg.area ? "Convenient " + cfg.area + " location" : "Easy to reach location",
              desc: cfg.landmark || "Clear directions on Google Maps with patient parking nearby."
            },
            {
              icon: "messageTrust",
              title: "1-tap WhatsApp booking",
              desc: "Pick your treatment and slot, then send one clean message to the front desk."
            }
          ],
      notePlaceholder: cfg.notePlaceholder || "Example: First visit, mild pain, or preferred time"
    };
  }

  function buildAppointmentMessage(clinic, state) {
    var lines = [
      "Hello " + clinic.name + ", I would like to book an appointment.",
      ""
    ];
    lines.push("Treatment: " + (state.treatmentName || "General Consultation"));
    lines.push("Preferred Slot: " + (state.slotSummary || "Next available slot"));
    lines.push("Patient Name: " + state.patientName.trim());
    if (state.note.trim()) {
      lines.push("Note: " + state.note.trim());
    }
    lines.push("");
    lines.push("Please confirm availability.");
    return lines.join("\n");
  }

  function buildWhatsAppUrl(clinic, message) {
    var waDigits = sanitizeWhatsAppNumber(clinic.whatsappRaw);
    return "https://wa.me/" + waDigits + "?text=" + encodeURIComponent(message);
  }

  function renderPage() {
    var root = document.getElementById("clinic-app");
    if (!root) return;

    var clinic = buildClinicData();
    document.documentElement.setAttribute("data-theme", clinic.theme);

    var locationLine = [clinic.area, clinic.city].filter(Boolean).join(", ");
    var telHref = formatTelHref(clinic.phoneRaw);

    if (!document.title || document.title === "Clinic Booking Preview") {
      document.title = clinic.name + " | Book on WhatsApp";
    }

    var state = {
      treatmentId: "",
      treatmentName: "",
      slotId: "",
      slotLabel: "",
      slotSummary: "",
      patientName: "",
      note: "",
      showPreview: false
    };

    var chipsHtml = clinic.treatments
      .map(function (item) {
        var label = item.shortLabel || item.name;
        return (
          '<button type="button" class="choice-chip" ' +
          'data-treatment-chip="' + escapeHtml(item.id) + '" aria-pressed="false">' +
          '<span class="chip-check is-hidden" aria-hidden="true">' + ICONS.check + "</span>" +
          "<span>" + escapeHtml(label) + "</span>" +
          "</button>"
        );
      })
      .join("");

    var slotsHtml = clinic.slots
      .map(function (slot) {
        return (
          '<button type="button" class="choice-chip slot-chip" ' +
          'data-slot-chip="' + escapeHtml(slot.id) + '" aria-pressed="false">' +
          '<span class="slot-main">' + escapeHtml(slot.label) + "</span>" +
          '<span class="slot-sub tabular-nums">' + escapeHtml(slot.time || "") + "</span>" +
          "</button>"
        );
      })
      .join("");

    var treatmentsGridHtml = clinic.treatments
      .map(function (item) {
        return (
          '<button type="button" class="treatment-card" ' +
          'data-treatment-card="' + escapeHtml(item.id) + '" aria-label="Select ' + escapeHtml(item.name) + ' for booking">' +
          '<div class="treatment-icon">' + getIcon(item.icon) + "</div>" +
          '<div>' +
          '<h3 class="treatment-name">' + escapeHtml(item.name) + "</h3>" +
          '<p class="treatment-desc">' + escapeHtml(item.desc) + "</p>" +
          "</div>" +
          '<span class="treatment-cta">Select for booking</span>' +
          "</button>"
        );
      })
      .join("");

    var trustHtml = clinic.trustPoints
      .map(function (point) {
        var isStar = point.icon === "star";
        var iconHtml = isStar ? ICONS.starLg : getIcon(point.icon);
        return (
          '<li class="trust-item">' +
          '<div class="trust-icon' + (isStar ? " is-star" : "") + '">' + iconHtml + "</div>" +
          '<div>' +
          '<h3 class="trust-title">' + escapeHtml(point.title) + "</h3>" +
          '<p class="trust-desc">' + escapeHtml(point.desc) + "</p>" +
          "</div>" +
          "</li>"
        );
      })
      .join("");

    var hoursRowsHtml = "";
    if (clinic.hoursList.length) {
      hoursRowsHtml =
        '<div class="hours-list">' +
        clinic.hoursList
          .map(function (row) {
            return (
              '<div class="hours-row">' +
              '<span class="hours-days">' + escapeHtml(row.days) + "</span>" +
              '<span class="hours-time tabular-nums">' + escapeHtml(row.time) + "</span>" +
              "</div>"
            );
          })
          .join("") +
        "</div>";
    }

    root.innerHTML = [
      '<div class="clinic-shell">',
      '  <main class="clinic-main">',

      /* 1. Hero Card */
      '    <section id="hero" class="clinic-card" aria-labelledby="clinic-name">',
      '      <div class="hero-top">',
      '        <span class="category-badge">' + escapeHtml(clinic.categoryLabel) + "</span>",
      '        <div class="rating-pill tabular-nums" aria-label="Google Rating ' + escapeHtml(clinic.rating) + ' stars from ' + escapeHtml(clinic.reviewCount) + ' reviews">',
                 ICONS.googleG,
      '          <span class="rating-star">' + ICONS.star + "</span>",
      '          <span>' + escapeHtml(clinic.rating) + "</span>",
      '          <span class="rating-count">(' + escapeHtml(clinic.reviewCount) + ")</span>",
      '        </div>',
      '      </div>',

      '      <h1 id="clinic-name" class="clinic-title">' + escapeHtml(clinic.name) + "</h1>",
             clinic.doctorLine ? '<p class="clinic-doctor">' + escapeHtml(clinic.doctorLine) + "</p>" : "",

      '      <div class="hero-meta">',
      '        <div class="hero-meta-row">',
      '          <span class="icon-accent">' + ICONS.pin + "</span>",
      '          <span>' + escapeHtml(locationLine) + "</span>",
      '        </div>',
      '        <div class="hero-meta-row">',
      '          <span class="icon-accent">' + ICONS.clock + "</span>",
      '          <span class="tabular-nums">' + escapeHtml(clinic.hoursShort) + "</span>",
      '        </div>',
      '      </div>',

      '      <div class="hero-cta-wrap">',
      '        <button type="button" id="hero-book-btn" class="btn-base btn-whatsapp btn-full">',
                 ICONS.whatsapp,
      '          <span>Book on WhatsApp</span>',
      '        </button>',
      '        <p class="hero-hint">Takes under 20 seconds. No login or app needed.</p>',
      '      </div>',
      '    </section>',

      /* 2. Quick 3-Tap WhatsApp Booking Widget */
      '    <section id="book" class="clinic-card scroll-anchor" aria-labelledby="booking-heading">',
      '      <div class="booking-header">',
      '        <div>',
      '          <h2 id="booking-heading" class="section-heading">Quick 3-Tap Booking</h2>',
      '          <p class="section-sub">Choose your details to send a WhatsApp request.</p>',
      '        </div>',
      '        <span id="step-progress" class="step-progress tabular-nums">0/3 done</span>',
      '      </div>',

      '      <div class="booking-steps">',
      /* Step 1 */
      '        <div id="step-1-wrap" class="step-block step-block-first">',
      '          <div class="step-label-row">',
      '            <span id="step-badge-1" class="step-badge tabular-nums">1</span>',
      '            <span class="step-title">Select treatment</span>',
      '          </div>',
      '          <div class="chips-wrap" role="group" aria-label="Select treatment">',
                   chipsHtml,
      '          </div>',
      '          <p id="treatment-error" class="field-error is-hidden">Please pick a treatment above.</p>',
      '        </div>',

      /* Step 2 */
      '        <div id="step-2-wrap" class="step-block">',
      '          <div class="step-label-row">',
      '            <span id="step-badge-2" class="step-badge tabular-nums">2</span>',
      '            <span class="step-title">Preferred time slot</span>',
      '          </div>',
      '          <div class="slots-stack" role="group" aria-label="Preferred time slot">',
                   slotsHtml,
      '          </div>',
      '          <p id="slot-error" class="field-error is-hidden">Please pick a preferred time slot.</p>',
      '        </div>',

      /* Step 3 */
      '        <div id="step-3-wrap" class="step-block">',
      '          <div class="step-label-row">',
      '            <span id="step-badge-3" class="step-badge tabular-nums">3</span>',
      '            <span class="step-title">Your details</span>',
      '          </div>',
      '          <div class="fields-stack">',
      '            <div>',
      '              <label for="patient-name" class="field-label">Patient Name <span class="field-req">*</span></label>',
      '              <input type="text" id="patient-name" class="field-input" placeholder="Enter your full name" autocomplete="name" maxlength="80">',
      '              <p id="name-error" class="field-error is-hidden">Please enter the patient name.</p>',
      '            </div>',
      '            <div>',
      '              <label for="patient-note" class="field-label">Short Note <span class="field-opt">(optional)</span></label>',
      '              <input type="text" id="patient-note" class="field-input" placeholder="' + escapeHtml(clinic.notePlaceholder) + '" maxlength="160">',
      '            </div>',
      '          </div>',
      '        </div>',

      /* Summary & Confirm button */
      '        <div>',
      '          <div class="summary-bar">',
      '            <div class="summary-meta">',
      '              <p class="summary-eyebrow">Selected Request</p>',
      '              <p id="booking-summary" class="summary-value">Select treatment and slot</p>',
      '            </div>',
      '            <button type="button" id="toggle-preview-btn" class="preview-toggle" aria-expanded="false" aria-controls="message-preview-box">',
      '              <span>Preview</span>',
      '              <span id="preview-chevron" class="preview-chevron">' + ICONS.chevronDown + "</span>",
      '            </button>',
      '          </div>',
      '          <div id="message-preview-box" class="preview-box is-hidden">',
      '            <p class="preview-label">WhatsApp message preview</p>',
      '            <pre id="message-preview-text" class="preview-text"></pre>',
      '          </div>',
      '          <a id="confirm-whatsapp-btn" href="#" target="_blank" rel="noopener noreferrer" class="btn-base btn-whatsapp btn-full">',
                   ICONS.whatsapp,
      '            <span>Confirm on WhatsApp</span>',
      '          </a>',
      '          <p id="whatsapp-status" class="wa-status is-hidden">Opening WhatsApp with your appointment request.</p>',
      '        </div>',
      '      </div>',
      '    </section>',

      /* 3. Core Treatments Grid */
      '    <section id="treatments" class="treatments-section" aria-labelledby="treatments-heading">',
      '      <div class="treatments-header">',
      '        <h2 id="treatments-heading" class="section-heading">Core Treatments</h2>',
      '        <p class="section-sub">Tap any card to select it above.</p>',
      '      </div>',
      '      <div class="treatments-grid">',
               treatmentsGridHtml,
      '      </div>',
      '    </section>',

      /* 4. Why Patients Choose Us */
      '    <section id="trust" class="clinic-card" aria-labelledby="trust-heading">',
      '      <h2 id="trust-heading" class="section-heading">Why Patients Choose Us</h2>',
      '      <ul class="trust-list">',
               trustHtml,
      '      </ul>',
      '    </section>',

      /* 5. Location & Contact Card */
      '    <section id="location" class="clinic-card" aria-labelledby="location-heading">',
      '      <h2 id="location-heading" class="section-heading">Location &amp; Contact</h2>',
      '      <div class="location-block">',
      '        <span class="icon-accent" style="margin-top:2px;">' + ICONS.pin + "</span>",
      '        <div>',
      '          <p class="location-address">' + escapeHtml(clinic.address) + "</p>",
                 clinic.landmark ? '<p class="location-landmark">' + escapeHtml(clinic.landmark) + "</p>" : "",
      '        </div>',
      '      </div>',
      '      <div class="location-phone-row">',
      '        <span class="icon-accent">' + ICONS.phone + "</span>",
      '        <a href="' + escapeHtml(telHref) + '" class="location-phone-link tabular-nums">' + escapeHtml(clinic.phoneDisplay) + "</a>",
      '      </div>',
             hoursRowsHtml,
      '      <div class="action-grid">',
      '        <a href="' + escapeHtml(clinic.mapsUrl) + '" target="_blank" rel="noopener noreferrer" class="btn-base btn-accent-soft">',
                 ICONS.navigation,
      '          <span>Get Directions</span>',
      '        </a>',
      '        <a href="' + escapeHtml(telHref) + '" class="btn-base btn-outline">',
                 ICONS.phone,
      '          <span>Call Clinic</span>',
      '        </a>',
      '      </div>',
      '    </section>',

      /* 7. Subtle Footer */
      '    <footer class="clinic-footer">',
      '      <p>Mobile Booking Preview built by Promize X</p>',
      '    </footer>',
      '  </main>',

      /* 6. Sticky Bottom Mobile Bar */
      '  <div class="sticky-bar" role="region" aria-label="Quick contact actions">',
      '    <div class="sticky-bar-inner">',
      '      <a href="' + escapeHtml(telHref) + '" class="btn-base btn-outline sticky-btn">',
               ICONS.phone,
      '        <span>Call Now</span>',
      '      </a>',
      '      <button type="button" id="sticky-book-btn" class="btn-base btn-whatsapp sticky-btn">',
               ICONS.whatsapp,
      '        <span>WhatsApp Book</span>',
      '      </button>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join("\n");

    /* Cache DOM elements */
    var bookSection = document.getElementById("book");
    var heroBookBtn = document.getElementById("hero-book-btn");
    var stickyBookBtn = document.getElementById("sticky-book-btn");
    var nameInput = document.getElementById("patient-name");
    var noteInput = document.getElementById("patient-note");
    var summaryEl = document.getElementById("booking-summary");
    var progressEl = document.getElementById("step-progress");
    var previewToggleBtn = document.getElementById("toggle-preview-btn");
    var previewBox = document.getElementById("message-preview-box");
    var previewText = document.getElementById("message-preview-text");
    var previewChevron = document.getElementById("preview-chevron");
    var confirmBtn = document.getElementById("confirm-whatsapp-btn");
    var statusEl = document.getElementById("whatsapp-status");

    var treatmentError = document.getElementById("treatment-error");
    var slotError = document.getElementById("slot-error");
    var nameError = document.getElementById("name-error");

    var badge1 = document.getElementById("step-badge-1");
    var badge2 = document.getElementById("step-badge-2");
    var badge3 = document.getElementById("step-badge-3");

    var treatmentChips = Array.prototype.slice.call(
      root.querySelectorAll("[data-treatment-chip]")
    );
    var treatmentCards = Array.prototype.slice.call(
      root.querySelectorAll("[data-treatment-card]")
    );
    var slotChips = Array.prototype.slice.call(
      root.querySelectorAll("[data-slot-chip]")
    );

    function setBadgeDone(badgeEl, num, isDone) {
      if (!badgeEl) return;
      if (isDone) {
        badgeEl.innerHTML = ICONS.check;
        badgeEl.classList.add("is-done");
      } else {
        badgeEl.textContent = String(num);
        badgeEl.classList.remove("is-done");
      }
    }

    function updateUiState() {
      var hasTreatment = Boolean(state.treatmentId);
      var hasSlot = Boolean(state.slotId);
      var hasName = Boolean(state.patientName.trim());
      var doneCount = (hasTreatment ? 1 : 0) + (hasSlot ? 1 : 0) + (hasName ? 1 : 0);

      progressEl.textContent = doneCount + "/3 done";
      progressEl.classList.toggle("is-complete", doneCount === 3);

      setBadgeDone(badge1, 1, hasTreatment);
      setBadgeDone(badge2, 2, hasSlot);
      setBadgeDone(badge3, 3, hasName);

      if (hasTreatment && hasSlot) {
        summaryEl.textContent = state.treatmentName + ", " + state.slotLabel;
      } else if (hasTreatment) {
        summaryEl.textContent = state.treatmentName + " (pick time slot)";
      } else if (hasSlot) {
        summaryEl.textContent = state.slotLabel + " (pick treatment)";
      } else {
        summaryEl.textContent = "Select treatment and slot";
      }

      var previewMessage = buildAppointmentMessage(clinic, {
        treatmentName: state.treatmentName || "Not selected yet",
        slotSummary: state.slotSummary || "Not selected yet",
        patientName: state.patientName || "Your Name",
        note: state.note
      });
      previewText.textContent = previewMessage;

      if (hasTreatment && hasSlot && hasName) {
        confirmBtn.setAttribute("href", buildWhatsAppUrl(clinic, buildAppointmentMessage(clinic, state)));
      } else {
        confirmBtn.setAttribute("href", "#book");
      }
    }

    function selectTreatment(id, shouldScrollToSlot) {
      var match = null;
      for (var i = 0; i < clinic.treatments.length; i++) {
        if (clinic.treatments[i].id === id) {
          match = clinic.treatments[i];
          break;
        }
      }
      if (!match) return;

      state.treatmentId = match.id;
      state.treatmentName = match.name;
      treatmentError.classList.add("is-hidden");
      statusEl.classList.add("is-hidden");

      treatmentChips.forEach(function (chip) {
        var active = chip.getAttribute("data-treatment-chip") === match.id;
        chip.setAttribute("aria-pressed", active ? "true" : "false");
        var checkSpan = chip.querySelector(".chip-check");
        if (checkSpan) {
          checkSpan.classList.toggle("is-hidden", !active);
        }
      });

      treatmentCards.forEach(function (card) {
        var active = card.getAttribute("data-treatment-card") === match.id;
        card.classList.toggle("is-selected", active);
      });

      updateUiState();

      if (shouldScrollToSlot) {
        var target = document.getElementById("step-2-wrap");
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        pulseBookingCard();
      }
    }

    function selectSlot(id) {
      var match = null;
      for (var i = 0; i < clinic.slots.length; i++) {
        if (clinic.slots[i].id === id) {
          match = clinic.slots[i];
          break;
        }
      }
      if (!match) return;

      state.slotId = match.id;
      state.slotLabel = match.label;
      state.slotSummary = match.time ? match.label + " (" + match.time + ")" : match.label;
      slotError.classList.add("is-hidden");
      statusEl.classList.add("is-hidden");

      slotChips.forEach(function (chip) {
        var active = chip.getAttribute("data-slot-chip") === match.id;
        chip.setAttribute("aria-pressed", active ? "true" : "false");
      });

      updateUiState();
    }

    function pulseBookingCard() {
      bookSection.classList.remove("highlight-ring");
      void bookSection.offsetWidth;
      bookSection.classList.add("highlight-ring");
    }

    function scrollToBookingAndFocus() {
      bookSection.scrollIntoView({ behavior: "smooth", block: "start" });
      pulseBookingCard();
      if (state.treatmentId && state.slotId && !state.patientName.trim()) {
        window.setTimeout(function () {
          nameInput.focus({ preventScroll: true });
        }, 380);
      }
    }

    /* Bind interactions */
    treatmentChips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        selectTreatment(chip.getAttribute("data-treatment-chip"), false);
      });
    });

    treatmentCards.forEach(function (card) {
      card.addEventListener("click", function () {
        selectTreatment(card.getAttribute("data-treatment-card"), true);
      });
    });

    slotChips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        selectSlot(chip.getAttribute("data-slot-chip"));
      });
    });

    nameInput.addEventListener("input", function () {
      state.patientName = nameInput.value;
      if (state.patientName.trim()) {
        nameError.classList.add("is-hidden");
        nameInput.classList.remove("has-error");
      }
      statusEl.classList.add("is-hidden");
      updateUiState();
    });

    noteInput.addEventListener("input", function () {
      state.note = noteInput.value;
      statusEl.classList.add("is-hidden");
      updateUiState();
    });

    previewToggleBtn.addEventListener("click", function () {
      state.showPreview = !state.showPreview;
      previewBox.classList.toggle("is-hidden", !state.showPreview);
      previewToggleBtn.setAttribute("aria-expanded", state.showPreview ? "true" : "false");
      previewChevron.style.transform = state.showPreview ? "rotate(180deg)" : "rotate(0deg)";
    });

    heroBookBtn.addEventListener("click", scrollToBookingAndFocus);
    stickyBookBtn.addEventListener("click", scrollToBookingAndFocus);

    confirmBtn.addEventListener("click", function (event) {
      var missingTarget = null;

      if (!state.treatmentId) {
        treatmentError.classList.remove("is-hidden");
        missingTarget = document.getElementById("step-1-wrap");
      }
      if (!state.slotId) {
        slotError.classList.remove("is-hidden");
        if (!missingTarget) missingTarget = document.getElementById("step-2-wrap");
      }
      if (!state.patientName.trim()) {
        nameError.classList.remove("is-hidden");
        nameInput.classList.add("has-error");
        if (!missingTarget) missingTarget = nameInput;
      }

      if (missingTarget) {
        event.preventDefault();
        missingTarget.scrollIntoView({ behavior: "smooth", block: "center" });
        if (missingTarget === nameInput) {
          window.setTimeout(function () {
            nameInput.focus({ preventScroll: true });
          }, 260);
        }
        return;
      }

      var finalUrl = buildWhatsAppUrl(clinic, buildAppointmentMessage(clinic, state));
      confirmBtn.setAttribute("href", finalUrl);
      statusEl.classList.remove("is-hidden");
    });

    updateUiState();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderPage);
  } else {
    renderPage();
  }
})();
