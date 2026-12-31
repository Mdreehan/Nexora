/* ==========================================================
   NEXORA — Connecting Hearts Through Volunteering
   Vanilla JavaScript application backed by localStorage
   ========================================================== */

(function () {
  "use strict";

  // ---------------------- STORAGE KEYS ----------------------
  const STORAGE_KEYS = {
    USERS: "nexora_users_v1",
    ACTIVITIES: "nexora_activities_v1",
    REGISTRATIONS: "nexora_registrations_v1",
    SESSION: "nexora_session_v1",
  };

  // Lightweight deterministic hash so prototype passwords aren't stored verbatim in localStorage.
  // Note: Client-side hashing is only for demonstration; production apps require backend auth (e.g., bcrypt/Argon2).
  function hashPassword(plain) {
    const salt = "nexora::v1::";
    const input = salt + String(plain);
    let h1 = 0xdeadbeef;
    let h2 = 0x41c6ce57;
    for (let i = 0; i < input.length; i += 1) {
      const ch = input.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0");
  }

  // ---------------------- DEFAULT SEED DATA ----------------------
  function createSeedUsers() {
    return [
      {
        id: "user-admin",
        fullName: "NEXORA Admin",
        email: "admin@nexora.com",
        phone: "9800000001",
        passwordHash: hashPassword("admin123"),
        role: "admin",
        createdAt: "2026-12-01T09:00:00Z",
      },
      {
        id: "user-volunteer-demo",
        fullName: "Priya Menon",
        email: "volunteer@nexora.com",
        phone: "9845098765",
        passwordHash: hashPassword("volunteer123"),
        role: "volunteer",
        createdAt: "2026-12-05T10:30:00Z",
      },
      {
        id: "user-seed-1",
        fullName: "Ananya Rao",
        email: "ananya.rao@example.com",
        phone: "9844123401",
        passwordHash: hashPassword("demo1234"),
        role: "volunteer",
        createdAt: "2026-12-10T11:00:00Z",
      },
      {
        id: "user-seed-2",
        fullName: "Rohan Kulkarni",
        email: "rohan.k@example.com",
        phone: "9844123402",
        passwordHash: hashPassword("demo1234"),
        role: "volunteer",
        createdAt: "2026-12-11T12:15:00Z",
      },
      {
        id: "user-seed-3",
        fullName: "Meera Nair",
        email: "meera.nair@example.com",
        phone: "9844123403",
        passwordHash: hashPassword("demo1234"),
        role: "volunteer",
        createdAt: "2026-12-12T15:20:00Z",
      },
      {
        id: "user-seed-4",
        fullName: "Karthik Gowda",
        email: "karthik.g@example.com",
        phone: "9844123404",
        passwordHash: hashPassword("demo1234"),
        role: "volunteer",
        createdAt: "2026-12-14T08:45:00Z",
      },
      {
        id: "user-seed-5",
        fullName: "Sneha Hegde",
        email: "sneha.hegde@example.com",
        phone: "9844123405",
        passwordHash: hashPassword("demo1234"),
        role: "volunteer",
        createdAt: "2026-12-16T14:10:00Z",
      },
      {
        id: "user-seed-6",
        fullName: "Vikram Shetty",
        email: "vikram.s@example.com",
        phone: "9844123406",
        passwordHash: hashPassword("demo1234"),
        role: "volunteer",
        createdAt: "2026-12-18T16:40:00Z",
      },
    ];
  }

  function createSeedActivities() {
    return [
      {
        id: "act-sunrise-tumkur",
        title: "Spending Time with Elderly Residents",
        homeName: "Sunrise Old-Age Home",
        city: "Tumkur",
        address: "14, B.H. Road, Near Siddaganga Circle, Tumkur - 572101",
        coordinatorName: "Lakshmi Narayana",
        phone: "9845112233",
        residents: 26,
        activityType: "Companionship & Conversation",
        description:
          "Spend a warm morning chatting with residents, listening to their life stories, playing simple indoor games like carrom, and helping serve mid-morning tea.",
        volunteersRequired: 5,
        date: "2027-01-05",
        startTime: "10:00",
        endTime: "12:00",
        languages: "Kannada, Telugu, English",
        instructions: "Please wear comfortable attire, carry a valid ID card, and arrive 10 minutes before the session.",
        createdAt: "2026-12-02T09:00:00Z",
      },
      {
        id: "act-ananda-bengaluru",
        title: "Cultural and Recreational Activities",
        homeName: "Ananda Senior Home",
        city: "Bengaluru",
        address: "28, 4th Cross, Jayanagar 3rd Block, Bengaluru - 560011",
        coordinatorName: "Dr. Padma Subramanian",
        phone: "9880223344",
        residents: 42,
        activityType: "Cultural & Recreational Activities",
        description:
          "Host an engaging afternoon of nostalgic songs, light music, antakshari, and group stretching games designed to keep residents cheerful and active.",
        volunteersRequired: 10,
        date: "2027-01-08",
        startTime: "14:00",
        endTime: "16:00",
        languages: "Kannada, Tamil, Hindi, English",
        instructions: "Feel free to bring acoustic instruments (flute, guitar, or harmonium) or classic song lyrics printed in large font.",
        createdAt: "2026-12-04T11:30:00Z",
      },
      {
        id: "act-karuna-tumkur",
        title: "Food and Essential Items Donation Drive",
        homeName: "Karuna Elder Care",
        city: "Tumkur",
        address: "7, Ashoka Road, Near Town Hall Park, Tumkur - 572102",
        coordinatorName: "Ramesh Bhat",
        phone: "9448334455",
        residents: 34,
        activityType: "Food & Essential Items Donation Drive",
        description:
          "Assist our care team in sorting, packing, and distributing fresh groceries, toiletries, warm blankets, and nutritional supplements for senior residents.",
        volunteersRequired: 8,
        date: "2027-01-12",
        startTime: "09:00",
        endTime: "12:00",
        languages: "Kannada, Hindi",
        instructions: "Volunteers may optionally bring unopened dry rations or adult hygiene essentials. Refreshments will be provided.",
        createdAt: "2026-12-06T14:00:00Z",
      },
      {
        id: "act-shanti-mysuru",
        title: "Reading and Storytelling",
        homeName: "Shanti Nilaya Senior Living",
        city: "Mysuru",
        address: "52, Saraswathipuram Main Road, Mysuru - 570009",
        coordinatorName: "Girija Venkatesh",
        phone: "9900445566",
        residents: 22,
        activityType: "Reading & Storytelling",
        description:
          "Read morning newspapers, folk tales, poems, or inspiring biographies aloud in small circles, and encourage residents to share memories from their youth.",
        volunteersRequired: 6,
        date: "2027-01-16",
        startTime: "15:00",
        endTime: "17:00",
        languages: "Kannada, English, Malayalam",
        instructions: "Bring a favorite short story or poetry book if you have one; our small library also has Kannada and English classics.",
        createdAt: "2026-12-09T10:15:00Z",
      },
    ];
  }

  // Matches exact available spots required by the brief:
  // Sunrise: required 5, 2 pre-registered -> 3 available
  // Ananda:  required 10, 1 pre-registered -> 9 available
  // Karuna:  required 8, 1 pre-registered -> 7 available
  // Shanti:  required 6, 2 pre-registered -> 4 available
  function createSeedRegistrations() {
    return [
      {
        id: "reg-seed-1",
        activityId: "act-sunrise-tumkur",
        userId: "user-seed-1",
        userName: "Ananya Rao",
        userEmail: "ananya.rao@example.com",
        userPhone: "9844123401",
        registeredAt: "2026-12-15T09:15:00Z",
      },
      {
        id: "reg-seed-2",
        activityId: "act-sunrise-tumkur",
        userId: "user-seed-2",
        userName: "Rohan Kulkarni",
        userEmail: "rohan.k@example.com",
        userPhone: "9844123402",
        registeredAt: "2026-12-16T10:40:00Z",
      },
      {
        id: "reg-seed-3",
        activityId: "act-ananda-bengaluru",
        userId: "user-seed-3",
        userName: "Meera Nair",
        userEmail: "meera.nair@example.com",
        userPhone: "9844123403",
        registeredAt: "2026-12-18T14:20:00Z",
      },
      {
        id: "reg-seed-4",
        activityId: "act-karuna-tumkur",
        userId: "user-seed-4",
        userName: "Karthik Gowda",
        userEmail: "karthik.g@example.com",
        userPhone: "9844123404",
        registeredAt: "2026-12-20T08:05:00Z",
      },
      {
        id: "reg-seed-5",
        activityId: "act-shanti-mysuru",
        userId: "user-seed-5",
        userName: "Sneha Hegde",
        userEmail: "sneha.hegde@example.com",
        userPhone: "9844123405",
        registeredAt: "2026-12-21T16:10:00Z",
      },
      {
        id: "reg-seed-6",
        activityId: "act-shanti-mysuru",
        userId: "user-seed-6",
        userName: "Vikram Shetty",
        userEmail: "vikram.s@example.com",
        userPhone: "9844123406",
        registeredAt: "2026-12-22T12:30:00Z",
      },
    ];
  }

  // ---------------------- SAFE STORAGE HELPERS ----------------------
  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (err) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      showToast("Browser storage is unavailable or full. Changes may not persist.", "error");
    }
  }

  function initializeStore() {
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
      writeStorage(STORAGE_KEYS.USERS, createSeedUsers());
    }
    if (!localStorage.getItem(STORAGE_KEYS.ACTIVITIES)) {
      writeStorage(STORAGE_KEYS.ACTIVITIES, createSeedActivities());
    }
    if (!localStorage.getItem(STORAGE_KEYS.REGISTRATIONS)) {
      writeStorage(STORAGE_KEYS.REGISTRATIONS, createSeedRegistrations());
    }
  }

  function getUsers() {
    return readStorage(STORAGE_KEYS.USERS, []);
  }

  function saveUsers(users) {
    writeStorage(STORAGE_KEYS.USERS, users);
  }

  function getActivities() {
    return readStorage(STORAGE_KEYS.ACTIVITIES, []);
  }

  function saveActivities(activities) {
    writeStorage(STORAGE_KEYS.ACTIVITIES, activities);
  }

  function getRegistrations() {
    return readStorage(STORAGE_KEYS.REGISTRATIONS, []);
  }

  function saveRegistrations(registrations) {
    writeStorage(STORAGE_KEYS.REGISTRATIONS, registrations);
  }

  function getCurrentUser() {
    const session = readStorage(STORAGE_KEYS.SESSION, null);
    if (!session || !session.userId) return null;
    const users = getUsers();
    return users.find((u) => u.id === session.userId) || null;
  }

  function setSessionUser(user) {
    if (!user) {
      localStorage.removeItem(STORAGE_KEYS.SESSION);
    } else {
      writeStorage(STORAGE_KEYS.SESSION, { userId: user.id });
    }
  }

  // ---------------------- SECURITY & FORMATTING HELPERS ----------------------
  function escapeHTML(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function generateId(prefix) {
    return prefix + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7);
  }

  function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function formatDisplayDate(isoDate) {
    if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return escapeHTML(isoDate || "");
    const parts = isoDate.split("-");
    const year = Number(parts[0]);
    const month = Number(parts[1]) - 1;
    const day = Number(parts[2]);
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return String(day).padStart(2, "0") + " " + (months[month] || "") + " " + year;
  }

  function formatSingleTime(hhmm) {
    if (!hhmm || !/^\d{2}:\d{2}$/.test(hhmm)) return String(hhmm || "");
    const parts = hhmm.split(":");
    let hour = Number(parts[0]);
    const minute = parts[1];
    const period = hour >= 12 ? "PM" : "AM";
    hour = hour % 12 || 12;
    return minute === "00" ? hour + " " + period : hour + ":" + minute + " " + period;
  }

  function formatTimeRange(startTime, endTime) {
    const s = formatSingleTime(startTime);
    const e = formatSingleTime(endTime);
    const sParts = s.split(" ");
    const eParts = e.split(" ");
    if (sParts[1] && eParts[1] && sParts[1] === eParts[1]) {
      return sParts[0] + "–" + e;
    }
    return s + "–" + e;
  }

  function formatTimestamp(isoString) {
    if (!isoString) return "";
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  function getActivityRegistrations(activityId) {
    return getRegistrations().filter((r) => r.activityId === activityId);
  }

  function getAvailableSpots(activity) {
    const taken = getActivityRegistrations(activity.id).length;
    return Math.max(0, Number(activity.volunteersRequired) - taken);
  }

  function isUserRegistered(activityId, userId) {
    if (!userId) return false;
    return getRegistrations().some((r) => r.activityId === activityId && r.userId === userId);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  function isValidPhone(phone) {
    const digits = phone.replace(/\D/g, "");
    return digits.length >= 10 && digits.length <= 13;
  }

  // ---------------------- UI STATE ----------------------
  let currentRoute = "home";
  let pendingActivityId = null;
  let lastCreatedActivityId = null;
  let confirmCallback = null;
  let openDetailsActivityId = null;

  const ICONS = {
    pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  };

  // ---------------------- TOASTS ----------------------
  function showToast(message, type = "success", duration = 4200) {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = "toast toast-" + type;
    toast.setAttribute("role", type === "error" ? "alert" : "status");

    const text = document.createElement("span");
    text.textContent = message;

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "toast-close";
    closeBtn.setAttribute("aria-label", "Dismiss message");
    closeBtn.textContent = "×";
    closeBtn.addEventListener("click", () => toast.remove());

    toast.appendChild(text);
    toast.appendChild(closeBtn);
    container.appendChild(toast);

    window.setTimeout(() => {
      if (toast.isConnected) toast.remove();
    }, duration);
  }

  // ---------------------- FORM ALERT & ERROR HELPERS ----------------------
  function showFormAlert(elId, message, type = "error") {
    const el = document.getElementById(elId);
    if (!el) return;
    el.textContent = message;
    el.className = "form-alert form-alert-" + type;
  }

  function hideFormAlert(elId) {
    const el = document.getElementById(elId);
    if (!el) return;
    el.textContent = "";
    el.classList.add("hidden");
  }

  function clearFormErrors(form) {
    if (!form) return;
    form.querySelectorAll(".field-error").forEach((span) => {
      span.textContent = "";
    });
    form.querySelectorAll(".invalid").forEach((input) => {
      input.classList.remove("invalid");
      input.removeAttribute("aria-invalid");
    });
  }

  function setFieldError(inputId, message) {
    const input = document.getElementById(inputId);
    const err = document.getElementById("err-" + inputId);
    if (input) {
      input.classList.add("invalid");
      input.setAttribute("aria-invalid", "true");
    }
    if (err) {
      err.textContent = message;
    }
  }

  // ---------------------- NAVIGATION & ROUTING ----------------------
  function closeMobileNav() {
    const nav = document.getElementById("primary-nav");
    const toggle = document.getElementById("nav-toggle");
    if (nav) nav.classList.remove("open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }

  function updateNavAuth() {
    const user = getCurrentUser();
    const guestBox = document.getElementById("nav-auth-guest");
    const userBox = document.getElementById("nav-auth-user");
    const myActivitiesItem = document.getElementById("nav-my-activities-item");
    const adminItem = document.getElementById("nav-admin-item");

    if (user) {
      guestBox.classList.add("hidden");
      userBox.classList.remove("hidden");
      document.getElementById("nav-user-name").textContent = user.fullName;
      document.getElementById("nav-user-avatar").textContent = user.fullName.trim().charAt(0).toUpperCase() || "U";
      myActivitiesItem.classList.remove("hidden");
      if (user.role === "admin") {
        adminItem.classList.remove("hidden");
      } else {
        adminItem.classList.add("hidden");
      }
    } else {
      guestBox.classList.remove("hidden");
      userBox.classList.add("hidden");
      myActivitiesItem.classList.add("hidden");
      adminItem.classList.add("hidden");
    }
  }

  function setActiveNavLink(route) {
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.classList.toggle("active", link.dataset.route === route);
    });
  }

  function navigate(route, options = {}) {
    closeMobileNav();

    // Handle About anchor smoothly inside Home view
    if (route === "about") {
      activateView("home");
      setActiveNavLink("about");
      const aboutEl = document.getElementById("about-section");
      if (aboutEl) {
        window.setTimeout(() => aboutEl.scrollIntoView({ behavior: "smooth", block: "start" }), 40);
      }
      if (!options.skipHash) {
        history.replaceState(null, "", "#about");
      }
      return;
    }

    const user = getCurrentUser();

    if (route === "my-activities" && !user) {
      pendingActivityId = null;
      showLoginWithMessage("Please log in to view your registered activities.");
      return;
    }

    if (route === "admin") {
      if (!user) {
        showLoginWithMessage("Please log in with an admin account to access the Admin Dashboard.");
        return;
      }
      if (user.role !== "admin") {
        showToast("Admin access is required for that page.", "error");
        navigate("opportunities");
        return;
      }
    }

    const validRoutes = ["home", "opportunities", "add-home", "login", "register", "my-activities", "admin"];
    const target = validRoutes.includes(route) ? route : "home";

    activateView(target);
    setActiveNavLink(target);

    if (!options.skipHash) {
      history.replaceState(null, "", "#" + target);
    }

    if (target === "home") renderHomeStats();
    if (target === "opportunities") {
      populateFilterOptions();
      renderOpportunities();
    }
    if (target === "add-home") {
      const dateInput = document.getElementById("home-date");
      if (dateInput) dateInput.min = getTodayISO();
    }
    if (target === "login") {
      hideFormAlert("login-error");
      clearFormErrors(document.getElementById("login-form"));
      if (options.notice) {
        showFormAlert("login-notice", options.notice, "info");
      } else {
        hideFormAlert("login-notice");
      }
    }
    if (target === "register") {
      hideFormAlert("register-error");
      clearFormErrors(document.getElementById("register-form"));
      if (pendingActivityId) {
        showFormAlert("register-notice", "Create an account to complete joining your selected activity.", "info");
      } else {
        hideFormAlert("register-notice");
      }
    }
    if (target === "my-activities") renderMyActivities();
    if (target === "admin") renderAdminDashboard();

    window.scrollTo({ top: 0, behavior: options.instant ? "auto" : "smooth" });
  }

  function activateView(viewName) {
    currentRoute = viewName;
    document.querySelectorAll(".view").forEach((section) => {
      section.classList.toggle("active", section.id === "view-" + viewName);
    });
  }

  function showLoginWithMessage(message) {
    navigate("login", { notice: message });
  }

  // ---------------------- HOME RENDERING ----------------------
  function renderHomeStats() {
    const container = document.getElementById("hero-stats");
    if (!container) return;

    const activities = getActivities();
    const homesSet = new Set(activities.map((a) => a.homeName.trim().toLowerCase()));
    const openSpots = activities.reduce((sum, a) => sum + getAvailableSpots(a), 0);

    container.innerHTML =
      `<div><div class="hero-stat-value">${homesSet.size}</div><div class="hero-stat-label">Partner Homes</div></div>` +
      `<div><div class="hero-stat-value">${activities.length}</div><div class="hero-stat-label">Active Sessions</div></div>` +
      `<div><div class="hero-stat-value">${openSpots}</div><div class="hero-stat-label">Open Spots</div></div>`;
  }

  // ---------------------- OPPORTUNITIES RENDERING ----------------------
  function populateFilterOptions() {
    const citySelect = document.getElementById("filter-city");
    const typeSelect = document.getElementById("filter-type");
    if (!citySelect || !typeSelect) return;

    const activities = getActivities();
    const prevCity = citySelect.value;
    const prevType = typeSelect.value;

    const cities = Array.from(new Set(activities.map((a) => a.city.trim()).filter(Boolean))).sort((a, b) =>
      a.localeCompare(b)
    );
    const types = Array.from(new Set(activities.map((a) => a.activityType.trim()).filter(Boolean))).sort((a, b) =>
      a.localeCompare(b)
    );

    citySelect.innerHTML =
      `<option value="">All cities</option>` +
      cities.map((c) => `<option value="${escapeHTML(c)}">${escapeHTML(c)}</option>`).join("");
    typeSelect.innerHTML =
      `<option value="">All types</option>` +
      types.map((t) => `<option value="${escapeHTML(t)}">${escapeHTML(t)}</option>`).join("");

    if (cities.includes(prevCity)) citySelect.value = prevCity;
    if (types.includes(prevType)) typeSelect.value = prevType;
  }

  function getFilteredActivities() {
    const searchVal = (document.getElementById("filter-search-input")?.value || "").trim().toLowerCase();
    const cityVal = document.getElementById("filter-city")?.value || "";
    const typeVal = document.getElementById("filter-type")?.value || "";

    return getActivities()
      .slice()
      .sort((a, b) => (a.date || "").localeCompare(b.date || ""))
      .filter((act) => {
        if (cityVal && act.city.trim() !== cityVal) return false;
        if (typeVal && act.activityType.trim() !== typeVal) return false;
        if (searchVal) {
          const hay = [act.title, act.homeName, act.city, act.description, act.activityType]
            .join(" ")
            .toLowerCase();
          if (!hay.includes(searchVal)) return false;
        }
        return true;
      });
  }

  function buildStatusBadge(available, joined) {
    if (joined) {
      return `<span class="badge badge-mint">Joined</span>`;
    }
    if (available <= 0) {
      return `<span class="badge badge-danger">Full</span>`;
    }
    if (available <= 2) {
      return `<span class="badge badge-warning">${available} spot${available === 1 ? "" : "s"} left</span>`;
    }
    return `<span class="badge badge-soft">Open</span>`;
  }

  function buildRegisterButtonHTML(activity, available, joined, context = "opportunities") {
    if (joined) {
      if (context === "my-activities") {
        return `<button type="button" class="btn btn-danger" data-action="cancel" data-id="${escapeHTML(activity.id)}">Cancel Registration</button>`;
      }
      return `<button type="button" class="btn btn-joined" disabled aria-disabled="true">Registered ✓</button>`;
    }
    if (available <= 0) {
      return `<button type="button" class="btn btn-primary" disabled aria-disabled="true">Full</button>`;
    }
    return `<button type="button" class="btn btn-primary" data-action="register" data-id="${escapeHTML(activity.id)}">Register</button>`;
  }

  function renderOpportunityCard(act, user, context = "opportunities") {
    const required = Number(act.volunteersRequired) || 0;
    const available = getAvailableSpots(act);
    const taken = Math.max(0, required - available);
    const pct = required > 0 ? Math.min(100, Math.round((taken / required) * 100)) : 0;
    const joined = user ? isUserRegistered(act.id, user.id) : false;
    const highlightClass = act.id === lastCreatedActivityId ? " highlight-new" : "";

    return `
      <article class="opportunity-card${highlightClass}" data-activity-id="${escapeHTML(act.id)}">
        <div class="card-top">
          <span class="badge badge-mint">${escapeHTML(act.activityType)}</span>
          ${buildStatusBadge(available, joined)}
        </div>
        <h2 class="opportunity-title">${escapeHTML(act.title)}</h2>
        <p class="opportunity-home">${escapeHTML(act.homeName)}</p>
        <div class="meta-list">
          <div class="meta-item"><span class="meta-icon" aria-hidden="true">${ICONS.pin}</span><span>${escapeHTML(act.city)}</span></div>
          <div class="meta-item"><span class="meta-icon" aria-hidden="true">${ICONS.calendar}</span><span>${formatDisplayDate(act.date)}</span></div>
          <div class="meta-item"><span class="meta-icon" aria-hidden="true">${ICONS.clock}</span><span>${escapeHTML(formatTimeRange(act.startTime, act.endTime))}</span></div>
        </div>
        <p class="opportunity-desc">${escapeHTML(act.description)}</p>
        <div class="spots-meter">
          <div class="spots-numbers">
            <span>Volunteers required: <strong>${required}</strong></span>
            <span>Spots available: <strong>${available}</strong></span>
          </div>
          <div class="progress-track" aria-hidden="true">
            <div class="progress-fill${available <= 0 ? " full" : ""}" style="width: ${pct}%"></div>
          </div>
        </div>
        <div class="card-actions">
          <button type="button" class="btn btn-secondary" data-action="details" data-id="${escapeHTML(act.id)}">View Details</button>
          ${buildRegisterButtonHTML(act, available, joined, context)}
        </div>
      </article>
    `;
  }

  function renderOpportunities() {
    const grid = document.getElementById("opportunities-grid");
    const empty = document.getElementById("opportunities-empty");
    const countEl = document.getElementById("opportunities-count");
    if (!grid || !empty || !countEl) return;

    const list = getFilteredActivities();
    const total = getActivities().length;
    const user = getCurrentUser();

    countEl.textContent =
      list.length === total
        ? `Showing ${list.length} volunteer ${list.length === 1 ? "opportunity" : "opportunities"}.`
        : `Showing ${list.length} of ${total} volunteer opportunities.`;

    if (list.length === 0) {
      grid.innerHTML = "";
      empty.classList.remove("hidden");
      return;
    }

    empty.classList.add("hidden");
    grid.innerHTML = list.map((act) => renderOpportunityCard(act, user, "opportunities")).join("");
  }

  // ---------------------- MY ACTIVITIES RENDERING ----------------------
  function renderMyActivities() {
    const grid = document.getElementById("my-activities-grid");
    const empty = document.getElementById("my-activities-empty");
    const subtitle = document.getElementById("my-activities-subtitle");
    const user = getCurrentUser();
    if (!grid || !empty || !user) return;

    const myRegIds = new Set(
      getRegistrations()
        .filter((r) => r.userId === user.id)
        .map((r) => r.activityId)
    );
    const joinedActivities = getActivities()
      .filter((a) => myRegIds.has(a.id))
      .sort((a, b) => (a.date || "").localeCompare(b.date || ""));

    if (subtitle) {
      subtitle.textContent =
        joinedActivities.length > 0
          ? `Welcome, ${user.fullName}. You are registered for ${joinedActivities.length} ${joinedActivities.length === 1 ? "activity" : "activities"}.`
          : `Welcome, ${user.fullName}. Track the sessions you join or cancel anytime.`;
    }

    if (joinedActivities.length === 0) {
      grid.innerHTML = "";
      empty.classList.remove("hidden");
      return;
    }

    empty.classList.add("hidden");
    grid.innerHTML = joinedActivities.map((act) => renderOpportunityCard(act, user, "my-activities")).join("");
  }

  // ---------------------- ADMIN DASHBOARD RENDERING ----------------------
  function renderAdminDashboard() {
    const statsEl = document.getElementById("admin-stats");
    const listEl = document.getElementById("admin-activities-list");
    if (!statsEl || !listEl) return;

    const activities = getActivities()
      .slice()
      .sort((a, b) => (a.date || "").localeCompare(b.date || ""));
    const registrations = getRegistrations();
    const homesCount = new Set(activities.map((a) => a.homeName.trim().toLowerCase())).size;
    const openSpots = activities.reduce((sum, a) => sum + getAvailableSpots(a), 0);

    statsEl.innerHTML =
      `<div class="stat-card"><div class="stat-card-value">${activities.length}</div><div class="stat-card-label">Total Activities</div></div>` +
      `<div class="stat-card"><div class="stat-card-value">${registrations.length}</div><div class="stat-card-label">Total Registrations</div></div>` +
      `<div class="stat-card"><div class="stat-card-value">${homesCount}</div><div class="stat-card-label">Partner Homes</div></div>` +
      `<div class="stat-card"><div class="stat-card-value">${openSpots}</div><div class="stat-card-label">Open Spots</div></div>`;

    if (activities.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state">
          <h3>No activities listed yet</h3>
          <p>Add an old-age home activity or reset demo data to repopulate sample listings.</p>
          <div class="empty-actions">
            <button type="button" class="btn btn-primary" data-route="add-home">+ Add Home</button>
          </div>
        </div>
      `;
      return;
    }

    listEl.innerHTML = activities
      .map((act) => {
        const regs = getActivityRegistrations(act.id);
        const available = Math.max(0, Number(act.volunteersRequired) - regs.length);

        const regsHTML =
          regs.length === 0
            ? `<p class="reg-empty">No volunteers registered yet for this activity.</p>`
            : `
              <div class="reg-table-wrap">
                <table class="reg-table">
                  <thead>
                    <tr>
                      <th>Volunteer</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Joined On</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${regs
                      .map(
                        (r) => `
                        <tr>
                          <td>${escapeHTML(r.userName)}</td>
                          <td>${escapeHTML(r.userEmail)}</td>
                          <td>${escapeHTML(r.userPhone)}</td>
                          <td>${escapeHTML(formatTimestamp(r.registeredAt))}</td>
                        </tr>
                      `
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>
            `;

        return `
          <article class="admin-card">
            <div class="admin-card-head">
              <div>
                <span class="badge badge-mint">${escapeHTML(act.activityType)}</span>
                <h2 class="admin-card-title">${escapeHTML(act.title)}</h2>
                <p class="admin-card-meta">
                  <strong>${escapeHTML(act.homeName)}</strong> &bull; ${escapeHTML(act.city)} &bull;
                  ${formatDisplayDate(act.date)} &bull; ${escapeHTML(formatTimeRange(act.startTime, act.endTime))}
                </p>
                <p class="admin-card-meta">
                  Required: <strong>${Number(act.volunteersRequired)}</strong> &bull;
                  Registered: <strong>${regs.length}</strong> &bull;
                  Available: <strong>${available}</strong>
                </p>
              </div>
              <div class="admin-card-controls">
                <button type="button" class="btn btn-secondary btn-sm" data-action="details" data-id="${escapeHTML(act.id)}">View Details</button>
                <button type="button" class="btn btn-danger btn-sm" data-action="delete-activity" data-id="${escapeHTML(act.id)}">Delete Activity</button>
              </div>
            </div>
            <div class="admin-registrations">
              <h4>Registered Volunteers (${regs.length})</h4>
              ${regsHTML}
            </div>
          </article>
        `;
      })
      .join("");
  }

  // ---------------------- MODALS ----------------------
  function openDetailsModal(activityId) {
    const act = getActivities().find((a) => a.id === activityId);
    if (!act) return;

    openDetailsActivityId = activityId;
    const user = getCurrentUser();
    const required = Number(act.volunteersRequired) || 0;
    const available = getAvailableSpots(act);
    const joined = user ? isUserRegistered(act.id, user.id) : false;

    document.getElementById("modal-activity-type").textContent = act.activityType;
    document.getElementById("details-modal-title").textContent = act.title;

    const body = document.getElementById("details-modal-body");
    body.innerHTML = `
      <p class="detail-description">${escapeHTML(act.description)}</p>
      <dl class="detail-grid">
        <div class="detail-row">
          <dt>Old-Age Home</dt>
          <dd>${escapeHTML(act.homeName)}</dd>
        </div>
        <div class="detail-row">
          <dt>City</dt>
          <dd>${escapeHTML(act.city)}</dd>
        </div>
        <div class="detail-row detail-row-full">
          <dt>Full Address</dt>
          <dd>${escapeHTML(act.address)}</dd>
        </div>
        <div class="detail-row">
          <dt>Date</dt>
          <dd>${formatDisplayDate(act.date)}</dd>
        </div>
        <div class="detail-row">
          <dt>Time</dt>
          <dd>${escapeHTML(formatTimeRange(act.startTime, act.endTime))}</dd>
        </div>
        <div class="detail-row">
          <dt>Coordinator</dt>
          <dd>${escapeHTML(act.coordinatorName)}</dd>
        </div>
        <div class="detail-row">
          <dt>Coordinator Phone</dt>
          <dd>${escapeHTML(act.phone)}</dd>
        </div>
        <div class="detail-row">
          <dt>Elderly Residents</dt>
          <dd>${Number(act.residents) || 0} residents</dd>
        </div>
        <div class="detail-row">
          <dt>Volunteer Spots</dt>
          <dd>${available} available of ${required} required</dd>
        </div>
        ${
          act.languages
            ? `<div class="detail-row detail-row-full"><dt>Languages Residents Speak</dt><dd>${escapeHTML(act.languages)}</dd></div>`
            : ""
        }
      </dl>
      ${
        act.instructions
          ? `<div class="detail-callout"><strong>Things to Bring / Instructions:</strong> ${escapeHTML(act.instructions)}</div>`
          : ""
      }
    `;

    const footer = document.getElementById("details-modal-footer");
    footer.innerHTML =
      `<button type="button" class="btn btn-ghost" data-modal-close="details">Close</button>` +
      buildRegisterButtonHTML(act, available, joined, currentRoute === "my-activities" ? "my-activities" : "opportunities");

    document.getElementById("details-modal").classList.remove("hidden");
    document.getElementById("details-modal-close").focus();
  }

  function closeDetailsModal() {
    openDetailsActivityId = null;
    document.getElementById("details-modal").classList.add("hidden");
  }

  function openConfirmModal({ title, message, confirmText = "Confirm", keepText = "Cancel", onConfirm }) {
    document.getElementById("confirm-modal-title").textContent = title;
    document.getElementById("confirm-modal-message").textContent = message;
    document.getElementById("confirm-ok-btn").textContent = confirmText;
    document.getElementById("confirm-cancel-btn").textContent = keepText;
    confirmCallback = onConfirm;
    document.getElementById("confirm-modal").classList.remove("hidden");
    document.getElementById("confirm-cancel-btn").focus();
  }

  function closeConfirmModal() {
    confirmCallback = null;
    document.getElementById("confirm-modal").classList.add("hidden");
  }

  // ---------------------- ACTIONS ----------------------
  function handleJoinActivity(activityId) {
    const user = getCurrentUser();
    if (!user) {
      closeDetailsModal();
      pendingActivityId = activityId;
      showLoginWithMessage("Log in or register to join an activity.");
      return;
    }

    const activities = getActivities();
    const act = activities.find((a) => a.id === activityId);
    if (!act) {
      showToast("This activity is no longer available.", "error");
      refreshActiveViews();
      return;
    }

    if (isUserRegistered(activityId, user.id)) {
      showToast("You have already joined this activity.", "info");
      return;
    }

    const available = getAvailableSpots(act);
    if (available <= 0) {
      showToast("Sorry, all volunteer spots for this activity are full.", "error");
      refreshActiveViews();
      return;
    }

    const registrations = getRegistrations();
    registrations.push({
      id: generateId("reg"),
      activityId: act.id,
      userId: user.id,
      userName: user.fullName,
      userEmail: user.email,
      userPhone: user.phone,
      registeredAt: new Date().toISOString(),
    });
    saveRegistrations(registrations);

    showToast(`You're registered for "${act.title}"! View it in My Activities.`, "success");
    refreshActiveViews();
    if (openDetailsActivityId === activityId) {
      openDetailsModal(activityId);
    }
  }

  function handleCancelRegistration(activityId) {
    const user = getCurrentUser();
    if (!user) return;
    const act = getActivities().find((a) => a.id === activityId);
    const title = act ? act.title : "this activity";

    openConfirmModal({
      title: "Cancel Registration?",
      message: `Are you sure you want to cancel your spot for "${title}"? Your spot will reopen for other volunteers.`,
      confirmText: "Yes, Cancel Spot",
      keepText: "Keep My Spot",
      onConfirm: () => {
        const updated = getRegistrations().filter((r) => !(r.activityId === activityId && r.userId === user.id));
        saveRegistrations(updated);
        closeDetailsModal();
        showToast(`Registration cancelled for "${title}".`, "info");
        refreshActiveViews();
      },
    });
  }

  function handleDeleteActivity(activityId) {
    const user = getCurrentUser();
    if (!user || user.role !== "admin") {
      showToast("Only admins can delete activities.", "error");
      return;
    }
    const act = getActivities().find((a) => a.id === activityId);
    if (!act) return;

    const regCount = getActivityRegistrations(activityId).length;
    openConfirmModal({
      title: "Delete Activity?",
      message: `Delete "${act.title}" at ${act.homeName}? ${
        regCount > 0 ? `${regCount} volunteer registration${regCount === 1 ? "" : "s"} will also be removed.` : ""
      } This action cannot be undone.`,
      confirmText: "Delete Activity",
      keepText: "Keep Activity",
      onConfirm: () => {
        saveActivities(getActivities().filter((a) => a.id !== activityId));
        saveRegistrations(getRegistrations().filter((r) => r.activityId !== activityId));
        if (lastCreatedActivityId === activityId) lastCreatedActivityId = null;
        closeDetailsModal();
        showToast(`Deleted "${act.title}".`, "info");
        refreshActiveViews();
      },
    });
  }

  function refreshActiveViews() {
    renderHomeStats();
    if (currentRoute === "opportunities") {
      populateFilterOptions();
      renderOpportunities();
    } else if (currentRoute === "my-activities") {
      renderMyActivities();
    } else if (currentRoute === "admin") {
      renderAdminDashboard();
    }
  }

  // ---------------------- FORM HANDLERS ----------------------
  function handleLoginSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    clearFormErrors(form);
    hideFormAlert("login-error");

    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;

    let valid = true;
    if (!email) {
      setFieldError("login-email", "Please enter your email address.");
      valid = false;
    } else if (!isValidEmail(email)) {
      setFieldError("login-email", "Please enter a valid email address.");
      valid = false;
    }

    if (!password) {
      setFieldError("login-password", "Please enter your password.");
      valid = false;
    }

    if (!valid) {
      showFormAlert("login-error", "Please fix the highlighted fields before logging in.", "error");
      return;
    }

    const user = getUsers().find((u) => u.email.toLowerCase() === email);
    if (!user || user.passwordHash !== hashPassword(password)) {
      showFormAlert("login-error", "Invalid email or password. Please try again or use a demo account below.", "error");
      return;
    }

    setSessionUser(user);
    updateNavAuth();
    form.reset();
    hideFormAlert("login-notice");
    showToast(`Welcome back, ${user.fullName}!`, "success");

    if (pendingActivityId) {
      const targetId = pendingActivityId;
      pendingActivityId = null;
      navigate("opportunities");
      window.setTimeout(() => openDetailsModal(targetId), 120);
      return;
    }

    navigate(user.role === "admin" ? "admin" : "opportunities");
  }

  function handleRegisterSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    clearFormErrors(form);
    hideFormAlert("register-error");

    const fullName = document.getElementById("reg-name").value.trim();
    const email = document.getElementById("reg-email").value.trim().toLowerCase();
    const phone = document.getElementById("reg-phone").value.trim();
    const password = document.getElementById("reg-password").value;
    const confirmPassword = document.getElementById("reg-confirm-password").value;

    let valid = true;

    if (fullName.length < 2) {
      setFieldError("reg-name", "Please enter your full name (at least 2 characters).");
      valid = false;
    }
    if (!email) {
      setFieldError("reg-email", "Please enter your email address.");
      valid = false;
    } else if (!isValidEmail(email)) {
      setFieldError("reg-email", "Please enter a valid email address.");
      valid = false;
    }
    if (!phone) {
      setFieldError("reg-phone", "Please enter your phone number.");
      valid = false;
    } else if (!isValidPhone(phone)) {
      setFieldError("reg-phone", "Please enter a valid 10-digit phone number.");
      valid = false;
    }
    if (password.length < 6) {
      setFieldError("reg-password", "Password must be at least 6 characters long.");
      valid = false;
    }
    if (!confirmPassword) {
      setFieldError("reg-confirm-password", "Please confirm your password.");
      valid = false;
    } else if (password !== confirmPassword) {
      setFieldError("reg-confirm-password", "Passwords do not match.");
      valid = false;
    }

    if (!valid) {
      showFormAlert("register-error", "Please fix the errors below to complete registration.", "error");
      return;
    }

    const users = getUsers();
    if (users.some((u) => u.email.toLowerCase() === email)) {
      setFieldError("reg-email", "An account with this email already exists.");
      showFormAlert("register-error", "This email is already registered. Please log in instead.", "error");
      return;
    }

    const newUser = {
      id: generateId("user"),
      fullName,
      email,
      phone,
      passwordHash: hashPassword(password),
      role: "volunteer",
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    saveUsers(users);
    setSessionUser(newUser);
    updateNavAuth();
    form.reset();
    hideFormAlert("register-notice");
    showToast(`Account created! Welcome to NEXORA, ${newUser.fullName}.`, "success");

    if (pendingActivityId) {
      const targetId = pendingActivityId;
      pendingActivityId = null;
      navigate("opportunities");
      window.setTimeout(() => openDetailsModal(targetId), 120);
      return;
    }

    navigate("opportunities");
  }

  function handleAddHomeSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    clearFormErrors(form);
    hideFormAlert("add-home-feedback");

    const coordinatorName = document.getElementById("home-coordinator-name").value.trim();
    const phone = document.getElementById("home-phone").value.trim();
    const homeName = document.getElementById("home-name").value.trim();
    const city = document.getElementById("home-city").value.trim();
    const address = document.getElementById("home-address").value.trim();
    const residentsRaw = document.getElementById("home-residents").value.trim();
    const activityType = document.getElementById("home-activity-type").value;
    const description = document.getElementById("home-description").value.trim();
    const requiredRaw = document.getElementById("home-volunteers-required").value.trim();
    const date = document.getElementById("home-date").value;
    const startTime = document.getElementById("home-start-time").value;
    const endTime = document.getElementById("home-end-time").value;
    const languages = document.getElementById("home-languages").value.trim();
    const instructions = document.getElementById("home-instructions").value.trim();

    let valid = true;

    if (coordinatorName.length < 2) {
      setFieldError("home-coordinator-name", "Please enter the coordinator's name.");
      valid = false;
    }
    if (!isValidPhone(phone)) {
      setFieldError("home-phone", "Please enter a valid 10-digit phone number.");
      valid = false;
    }
    if (homeName.length < 2) {
      setFieldError("home-name", "Please enter the old-age home name.");
      valid = false;
    }
    if (city.length < 2) {
      setFieldError("home-city", "Please enter the town or city.");
      valid = false;
    }
    if (address.length < 6) {
      setFieldError("home-address", "Please enter the complete address.");
      valid = false;
    }

    const residents = Number(residentsRaw);
    if (!residentsRaw || !Number.isInteger(residents) || residents < 1 || residents > 500) {
      setFieldError("home-residents", "Enter a whole number between 1 and 500.");
      valid = false;
    }

    if (!activityType) {
      setFieldError("home-activity-type", "Please select an activity type.");
      valid = false;
    }
    if (description.length < 10) {
      setFieldError("home-description", "Please describe what volunteers will do (at least 10 characters).");
      valid = false;
    }

    const volunteersRequired = Number(requiredRaw);
    if (!requiredRaw || !Number.isInteger(volunteersRequired) || volunteersRequired < 1 || volunteersRequired > 100) {
      setFieldError("home-volunteers-required", "Enter a whole number between 1 and 100.");
      valid = false;
    }

    const today = getTodayISO();
    if (!date) {
      setFieldError("home-date", "Please select a date.");
      valid = false;
    } else if (date < today) {
      setFieldError("home-date", "Past dates are not allowed. Choose today or a future date.");
      valid = false;
    }

    if (!startTime) {
      setFieldError("home-start-time", "Please select a start time.");
      valid = false;
    }
    if (!endTime) {
      setFieldError("home-end-time", "Please select an end time.");
      valid = false;
    } else if (startTime && endTime <= startTime) {
      setFieldError("home-end-time", "End time must be later than start time.");
      valid = false;
    }

    if (!valid) {
      showFormAlert("add-home-feedback", "Please check and fix the highlighted fields above.", "error");
      const firstInvalid = form.querySelector(".invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const newActivity = {
      id: generateId("act"),
      title: activityType,
      homeName,
      city,
      address,
      coordinatorName,
      phone,
      residents,
      activityType,
      description,
      volunteersRequired,
      date,
      startTime,
      endTime,
      languages,
      instructions,
      createdAt: new Date().toISOString(),
    };

    const activities = getActivities();
    activities.push(newActivity);
    saveActivities(activities);

    lastCreatedActivityId = newActivity.id;
    form.reset();

    // Clear filters so the newly added activity is immediately visible
    const searchInput = document.getElementById("filter-search-input");
    const citySelect = document.getElementById("filter-city");
    const typeSelect = document.getElementById("filter-type");
    if (searchInput) searchInput.value = "";
    if (citySelect) citySelect.value = "";
    if (typeSelect) typeSelect.value = "";

    showToast(`Saved! "${newActivity.homeName}" is now live in Opportunities.`, "success", 5200);
    navigate("opportunities");
  }

  function handleResetDemoData() {
    openConfirmModal({
      title: "Reset Demo Data?",
      message:
        "This will restore the original 4 sample opportunities, sample volunteer registrations, and demo accounts. Any added homes or new accounts will be cleared.",
      confirmText: "Reset Data",
      keepText: "Cancel",
      onConfirm: () => {
        saveUsers(createSeedUsers());
        saveActivities(createSeedActivities());
        saveRegistrations(createSeedRegistrations());
        lastCreatedActivityId = null;
        // Keep current admin logged in
        const admin = getUsers().find((u) => u.email === "admin@nexora.com");
        setSessionUser(admin || null);
        updateNavAuth();
        showToast("Demo data restored to default sample records.", "success");
        refreshActiveViews();
      },
    });
  }

  // ---------------------- EVENT BINDING ----------------------
  function bindEvents() {
    // Mobile nav toggle
    const navToggle = document.getElementById("nav-toggle");
    const primaryNav = document.getElementById("primary-nav");
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Global delegated clicks for navigation and actions
    document.addEventListener("click", (event) => {
      const routeEl = event.target.closest("[data-route]");
      if (routeEl) {
        event.preventDefault();
        navigate(routeEl.dataset.route);
        return;
      }

      const demoBtn = event.target.closest("[data-fill-demo]");
      if (demoBtn) {
        const type = demoBtn.dataset.fillDemo;
        document.getElementById("login-email").value =
          type === "admin" ? "admin@nexora.com" : "volunteer@nexora.com";
        document.getElementById("login-password").value =
          type === "admin" ? "admin123" : "volunteer123";
        clearFormErrors(document.getElementById("login-form"));
        hideFormAlert("login-error");
        document.getElementById("login-email").focus();
        return;
      }

      const actionBtn = event.target.closest("[data-action]");
      if (actionBtn) {
        const action = actionBtn.dataset.action;
        const id = actionBtn.dataset.id;
        if (action === "details") openDetailsModal(id);
        if (action === "register") handleJoinActivity(id);
        if (action === "cancel") handleCancelRegistration(id);
        if (action === "delete-activity") handleDeleteActivity(id);
        return;
      }

      if (event.target.closest("[data-modal-close='details']")) {
        closeDetailsModal();
      }
    });

    // User pill opens My Activities (or Admin for admin)
    document.getElementById("nav-user-pill").addEventListener("click", () => {
      const user = getCurrentUser();
      if (!user) return;
      navigate(user.role === "admin" ? "admin" : "my-activities");
    });

    // Logout
    document.getElementById("logout-btn").addEventListener("click", () => {
      setSessionUser(null);
      pendingActivityId = null;
      updateNavAuth();
      showToast("You have been logged out.", "info");
      navigate("home");
    });

    // Reset demo data button (Admin)
    document.getElementById("reset-demo-btn").addEventListener("click", handleResetDemoData);

    // Forms
    document.getElementById("login-form").addEventListener("submit", handleLoginSubmit);
    document.getElementById("register-form").addEventListener("submit", handleRegisterSubmit);
    document.getElementById("add-home-form").addEventListener("submit", handleAddHomeSubmit);
    document.getElementById("add-home-form").addEventListener("reset", () => {
      window.setTimeout(() => {
        clearFormErrors(document.getElementById("add-home-form"));
        hideFormAlert("add-home-feedback");
      }, 0);
    });

    // Filters
    const searchInput = document.getElementById("filter-search-input");
    const citySelect = document.getElementById("filter-city");
    const typeSelect = document.getElementById("filter-type");

    searchInput.addEventListener("input", renderOpportunities);
    citySelect.addEventListener("change", renderOpportunities);
    typeSelect.addEventListener("change", renderOpportunities);

    function clearAllFilters() {
      searchInput.value = "";
      citySelect.value = "";
      typeSelect.value = "";
      renderOpportunities();
    }

    document.getElementById("filter-clear-btn").addEventListener("click", clearAllFilters);
    document.getElementById("empty-clear-filters-btn").addEventListener("click", clearAllFilters);

    // Modal close buttons & backdrop clicks
    document.getElementById("details-modal-close").addEventListener("click", closeDetailsModal);
    document.getElementById("details-modal").addEventListener("click", (e) => {
      if (e.target.id === "details-modal") closeDetailsModal();
    });

    document.getElementById("confirm-modal-close").addEventListener("click", closeConfirmModal);
    document.getElementById("confirm-cancel-btn").addEventListener("click", closeConfirmModal);
    document.getElementById("confirm-modal").addEventListener("click", (e) => {
      if (e.target.id === "confirm-modal") closeConfirmModal();
    });
    document.getElementById("confirm-ok-btn").addEventListener("click", () => {
      const fn = confirmCallback;
      closeConfirmModal();
      if (typeof fn === "function") fn();
    });

    // Escape closes active modal
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!document.getElementById("confirm-modal").classList.contains("hidden")) {
          closeConfirmModal();
        } else if (!document.getElementById("details-modal").classList.contains("hidden")) {
          closeDetailsModal();
        }
      }
    });

    // Browser hash navigation
    window.addEventListener("hashchange", () => {
      const hashRoute = window.location.hash.replace(/^#/, "").trim() || "home";
      navigate(hashRoute, { skipHash: true, instant: true });
    });
  }

  // ---------------------- BOOTSTRAP ----------------------
  function init() {
    initializeStore();
    updateNavAuth();
    renderHomeStats();
    populateFilterOptions();

    const dateInput = document.getElementById("home-date");
    if (dateInput) dateInput.min = getTodayISO();

    bindEvents();

    const initialHash = window.location.hash.replace(/^#/, "").trim();
    if (initialHash) {
      navigate(initialHash, { skipHash: true, instant: true });
    } else {
      setActiveNavLink("home");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
