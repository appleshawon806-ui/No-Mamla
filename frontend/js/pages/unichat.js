/** UniChat Community Group Chat Page — Text, Photo Sharing, Messenger Reply, Unsend & Emoji Reactions. */

import { api } from "../api.js";
import { renderOfflineBanner, showToast } from "../components/navbar.js";
import { t } from "../i18n.js";
import { icon } from "../icons.js";
import { state } from "../state.js";

const REACTION_EMOJIS = [
  { emoji: "😂", labelBn: "হা হা", labelEn: "Haha" },
  { emoji: "❤️", labelBn: "লাভ", labelEn: "Love" },
  { emoji: "🤗", labelBn: "কেয়ার", labelEn: "Care" },
  { emoji: "😡", labelBn: "অ্যাংরি", labelEn: "Angry" },
  { emoji: "😢", labelBn: "স্যাড", labelEn: "Sad" },
];

let activePollTimer = null;

function escHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatChatTime(iso) {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  } catch {
    return "";
  }
}

function compressChatImage(file, maxSize = 720) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(maxSize / img.width, maxSize / img.height, 1);
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      img.onerror = reject;
      img.src = String(reader.result || "");
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function openImageLightbox(src) {
  const root = document.getElementById("vehicle-modal-root");
  if (!root || !src) return;
  root.innerHTML = `
    <div class="modal-backdrop" id="unichat-lightbox-backdrop" role="dialog" aria-modal="true" style="padding:1rem;">
      <div style="position:relative;max-width:92vw;max-height:86vh;display:flex;flex-direction:column;align-items:flex-end;gap:0.5rem;">
        <button type="button" class="icon-btn" id="close-unichat-lightbox" aria-label="${t("close")}" style="background:#0f172a;color:#fff;border:1px solid #334155;">${icon("x", 18)}</button>
        <img src="${escHtml(src)}" alt="Shared photo" style="max-width:100%;max-height:78vh;border-radius:14px;box-shadow:var(--shadow-lg);object-fit:contain;background:#0b1120;" />
      </div>
    </div>
  `;
  const close = () => { root.innerHTML = ""; };
  document.getElementById("close-unichat-lightbox")?.addEventListener("click", close);
  document.getElementById("unichat-lightbox-backdrop")?.addEventListener("click", (e) => {
    if (e.target.id === "unichat-lightbox-backdrop") close();
  });
}

export async function renderUniChat(container) {
  if (activePollTimer) {
    clearInterval(activePollTimer);
    activePollTimer = null;
  }

  const isBn = state.lang === "bn";
  const myName = state.profile?.name?.trim() || (isBn ? "পথসাথী রাইডার" : "PathSathi Rider");
  const myCity = state.profile?.city?.trim() || "Dhaka";
  const myAvatar = state.profile?.photoDataUrl || "";

  let messages = await api.getUniChatMessages().catch(() => []);
  let pendingImageData = "";
  let replyTarget = null; // { id, senderName, previewText }
  let openPickerMsgId = null;
  let isSending = false;

  container.innerHTML = `
    <div class="page-enter unichat-shell">
      ${renderOfflineBanner()}

      <div class="card unichat-header-card">
        <div style="display:flex;align-items:center;gap:0.7rem;">
          <div class="vehicle-icon-box" style="width:42px;height:42px;">${icon("messageCircle", 22)}</div>
          <div>
            <h1 style="margin:0;font-size:1.18rem;">${isBn ? "ইউনিচ্যাট — সবার গ্রুপ চ্যাট" : "UniChat — Community Group"}</h1>
            <p style="margin:0;font-size:0.78rem;color:var(--text-muted);">
              ${isBn ? "রিপ্লাই, আনসেন্ড, রিঅ্যাকশন ও ছবি সবার সাথে শেয়ার করুন" : "Reply, unsend, react & share photos with everyone"}
            </p>
          </div>
        </div>
        <span class="badge badge-emerald" id="unichat-live-badge">${isBn ? "গ্রুপ সক্রিয়" : "Live Group"}</span>
      </div>

      <section class="card unichat-board">
        <div class="unichat-messages" id="unichat-messages" aria-live="polite"></div>

        <!-- Messenger-style Reply Preview Bar -->
        <div class="unichat-reply-bar" id="unichat-reply-bar" style="display:none;">
          <div class="unichat-reply-bar-copy">
            <strong id="unichat-reply-to-label"></strong>
            <div id="unichat-reply-to-snippet"></div>
          </div>
          <button type="button" class="icon-btn" id="unichat-cancel-reply" aria-label="${t("close")}">${icon("x", 15)}</button>
        </div>

        <!-- Photo Attachment Preview Bar -->
        <div class="unichat-preview-bar" id="unichat-preview-bar" style="display:none;">
          <img id="unichat-preview-img" src="" alt="Preview" />
          <span style="font-size:0.78rem;color:var(--text-secondary);flex:1;">${isBn ? "ছবি সংযুক্ত হয়েছে" : "Photo attached"}</span>
          <button type="button" class="btn btn-danger btn-sm" id="unichat-remove-img">${icon("x", 14)}</button>
        </div>

        <form class="unichat-composer" id="unichat-form">
          <label class="unichat-attach-btn" id="unichat-photo-btn" title="${isBn ? "ছবি যোগ করুন" : "Share Photo"}" style="cursor:pointer;">
            ${icon("image", 18)}
            <input type="file" id="unichat-photo-input" accept="image/*" style="display:none;" />
          </label>
          <input
            type="text"
            id="unichat-msg-input"
            maxlength="1200"
            placeholder="${isBn ? "আপনার সমস্যা বা মেসেজ লিখুন..." : "Write a message or road issue..."}"
            aria-label="${isBn ? "মেসেজ লিখুন" : "Write a message"}"
          />
          <button type="submit" class="btn btn-primary btn-sm unichat-send-btn" id="unichat-send-btn">
            ${icon("send", 15)} <span>${isBn ? "পাঠান" : "Send"}</span>
          </button>
        </form>
      </section>
    </div>
  `;

  const listEl = document.getElementById("unichat-messages");
  const replyBar = document.getElementById("unichat-reply-bar");
  const replyLabelEl = document.getElementById("unichat-reply-to-label");
  const replySnippetEl = document.getElementById("unichat-reply-to-snippet");
  const previewBar = document.getElementById("unichat-preview-bar");
  const previewImg = document.getElementById("unichat-preview-img");
  const msgInput = document.getElementById("unichat-msg-input");
  const photoInput = document.getElementById("unichat-photo-input");
  const sendBtn = document.getElementById("unichat-send-btn");

  function setReplyTarget(target) {
    replyTarget = target;
    if (!target) {
      replyBar.style.display = "none";
      return;
    }
    replyLabelEl.textContent = isBn ? `${target.senderName}-কে রিপ্লাই দিচ্ছেন` : `Replying to ${target.senderName}`;
    replySnippetEl.textContent = target.previewText;
    replyBar.style.display = "flex";
    msgInput?.focus();
  }

  function renderReactionsHtml(m) {
    const reactions = m.reactions && typeof m.reactions === "object" ? m.reactions : {};
    const pills = REACTION_EMOJIS.map(({ emoji }) => {
      const val = reactions[emoji];
      const users = Array.isArray(val) ? val : [];
      const count = Array.isArray(val) ? val.length : Number(val || 0);
      if (!count) return "";
      const active = users.includes(myName);
      return `<button type="button" class="unichat-react-pill ${active ? "active" : ""}" data-react-msg="${escHtml(m.id)}" data-react-emoji="${emoji}">${emoji} <span>${count}</span></button>`;
    }).filter(Boolean);
    return pills.length ? `<div class="unichat-reactions-row">${pills.join("")}</div>` : "";
  }

  function renderMessages(scrollBottom = false) {
    if (!listEl) return;
    if (!messages.length) {
      listEl.innerHTML = `<div style="text-align:center;padding:2rem 1rem;color:var(--text-muted);font-size:0.88rem;">${isBn ? "এখনো কোনো মেসেজ নেই — প্রথম মেসেজ দিয়ে শুরু করুন!" : "No messages yet — start the conversation!"}</div>`;
      return;
    }

    const profileHrefFor = (name) =>
      name && name !== myName ? `#profile?user=${encodeURIComponent(name)}` : "#profile";

    listEl.innerHTML = messages
      .map((m) => {
        const isMine = m.senderName === myName;
        const showPicker = openPickerMsgId === m.id;
        const senderHref = profileHrefFor(m.senderName);
        const replyHref = m.replyToSender ? profileHrefFor(m.replyToSender) : "#profile";
        const myMsgAvatar = m.senderAvatar || myAvatar;
        const avatarHtml = !isMine
          ? `<a href="${senderHref}" class="unichat-avatar unichat-profile-link" data-profile-href="${senderHref}" title="${escHtml(m.senderName)} — ${isBn ? "প্রোফাইল দেখুন" : "View profile"}" aria-label="${escHtml(m.senderName)}">
              ${
                m.senderAvatar
                  ? `<img src="${escHtml(m.senderAvatar)}" alt="${escHtml(m.senderName)}" />`
                  : icon("user", 16)
              }
            </a>`
          : "";
        const myAvatarHtml = isMine
          ? `<a href="#profile" class="unichat-avatar unichat-profile-link" data-profile-href="#profile" title="${isBn ? "আমার প্রোফাইল দেখুন" : "View my profile"}" aria-label="${isBn ? "আমার প্রোফাইল" : "My profile"}">
              ${
                myMsgAvatar
                  ? `<img src="${escHtml(myMsgAvatar)}" alt="${escHtml(m.senderName)}" />`
                  : icon("user", 16)
              }
            </a>`
          : "";
        const senderNameHtml = `<a href="${senderHref}" class="unichat-sender-link" data-profile-href="${senderHref}" title="${isBn ? "প্রোফাইল দেখুন" : "View profile"}"><strong>${escHtml(m.senderName)}</strong></a>`;
        const replySenderHtml = m.replyToSender
          ? `<a href="${replyHref}" class="unichat-sender-link" data-profile-href="${replyHref}"><strong>${escHtml(m.replyToSender)}</strong></a>`
          : "";

        return `
          <div class="unichat-row ${isMine ? "mine" : ""}" data-msg-row="${escHtml(m.id)}">
            ${avatarHtml}
            <div class="unichat-msg-col ${isMine ? "mine" : ""}">
              <div class="unichat-bubble ${isMine ? "mine" : ""}">
                <div class="unichat-meta">
                  ${senderNameHtml}
                  <span>${escHtml(m.senderCity || "Dhaka")} • ${formatChatTime(m.createdAt)}</span>
                </div>

                ${
                  m.replyToSender
                    ? `<div class="unichat-reply-quote">
                        ${replySenderHtml}
                        <span>${escHtml(m.replyToText || (isBn ? "ছবি" : "Photo"))}</span>
                      </div>`
                    : ""
                }

                ${m.message ? `<div class="unichat-text">${escHtml(m.message)}</div>` : ""}
                ${
                  m.imageData
                    ? `<img src="${escHtml(m.imageData)}" alt="Shared photo" class="unichat-img-thumb" data-zoom-img="1" />`
                    : ""
                }

                <div class="unichat-msg-actions">
                  <button type="button" class="unichat-act-btn" data-reply-msg="${escHtml(m.id)}" title="${isBn ? "রিপ্লাই" : "Reply"}">
                    ${isBn ? "রিপ্লাই" : "Reply"}
                  </button>
                  <button type="button" class="unichat-act-btn" data-react-toggle="${escHtml(m.id)}" title="${isBn ? "রিঅ্যাক্ট" : "React"}">
                    😊+
                  </button>
                  ${
                    isMine
                      ? `<button type="button" class="unichat-act-btn danger" data-unsend-msg="${escHtml(m.id)}" title="${isBn ? "আনসেন্ড" : "Unsend"}">
                          ${isBn ? "আনসেন্ড" : "Unsend"}
                        </button>`
                      : ""
                  }
                </div>
              </div>

              ${
                showPicker
                  ? `<div class="unichat-react-picker" role="group" aria-label="Reactions">
                      ${REACTION_EMOJIS.map(
                        (r) => `<button type="button" class="unichat-picker-emoji" data-react-msg="${escHtml(m.id)}" data-react-emoji="${r.emoji}" title="${isBn ? r.labelBn : r.labelEn}">${r.emoji}</button>`
                      ).join("")}
                    </div>`
                  : ""
              }

              ${renderReactionsHtml(m)}
            </div>
            ${myAvatarHtml}
          </div>
        `;
      })
      .join("");

    // Bind profile links on every user's name and avatar
    listEl.querySelectorAll("[data-profile-href]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        const targetHash = el.getAttribute("data-profile-href") || "#profile";
        window.location.hash = targetHash;
      });
    });

    // Bind image zoom
    listEl.querySelectorAll("[data-zoom-img]").forEach((img) => {
      img.addEventListener("click", () => openImageLightbox(img.getAttribute("src")));
    });

    // Bind Reply
    listEl.querySelectorAll("[data-reply-msg]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = messages.find((x) => x.id === btn.getAttribute("data-reply-msg"));
        if (!target) return;
        setReplyTarget({
          id: target.id,
          senderName: target.senderName,
          previewText: target.message || (isBn ? "📷 ছবি" : "📷 Photo"),
        });
      });
    });

    // Bind Reaction picker toggle
    listEl.querySelectorAll("[data-react-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mid = btn.getAttribute("data-react-toggle");
        openPickerMsgId = openPickerMsgId === mid ? null : mid;
        renderMessages(false);
      });
    });

    // Bind Reaction click (picker + existing pills)
    listEl.querySelectorAll("[data-react-msg]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const mid = btn.getAttribute("data-react-msg");
        const emoji = btn.getAttribute("data-react-emoji");
        const msg = messages.find((x) => x.id === mid);
        if (!msg || !emoji) return;

        const reactions = { ...(msg.reactions || {}) };
        const users = Array.isArray(reactions[emoji]) ? [...reactions[emoji]] : [];
        const idx = users.indexOf(myName);
        if (idx >= 0) users.splice(idx, 1);
        else users.push(myName);
        if (users.length) reactions[emoji] = users;
        else delete reactions[emoji];

        msg.reactions = reactions;
        openPickerMsgId = null;
        renderMessages(false);
        await api.reactUniChatMessage(mid, emoji, myName, reactions).catch(() => {});
      });
    });

    // Bind Unsend
    listEl.querySelectorAll("[data-unsend-msg]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const mid = btn.getAttribute("data-unsend-msg");
        messages = messages.filter((x) => x.id !== mid);
        if (replyTarget?.id === mid) setReplyTarget(null);
        renderMessages(false);
        await api.deleteUniChatMessage(mid).catch(() => {});
        showToast(isBn ? "মেসেজ আনসেন্ড করা হয়েছে" : "Message unsent");
      });
    });

    if (scrollBottom) {
      listEl.scrollTop = listEl.scrollHeight;
    }
  }

  renderMessages(true);

  document.getElementById("unichat-cancel-reply")?.addEventListener("click", () => setReplyTarget(null));

  photoInput?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      pendingImageData = await compressChatImage(file, 720);
      previewImg.src = pendingImageData;
      previewBar.style.display = "flex";
    } catch {
      showToast(t("errorLoad"));
    }
  });

  document.getElementById("unichat-remove-img")?.addEventListener("click", () => {
    pendingImageData = "";
    previewImg.src = "";
    previewBar.style.display = "none";
  });

  document.getElementById("unichat-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (isSending) return;
    const text = msgInput.value.trim();
    if (!text && !pendingImageData) return;

    isSending = true;
    sendBtn.disabled = true;
    try {
      const created = await api.sendUniChatMessage({
        senderName: myName,
        senderCity: myCity,
        senderAvatar: myAvatar,
        message: text,
        imageData: pendingImageData,
        replyToId: replyTarget?.id || "",
        replyToSender: replyTarget?.senderName || "",
        replyToText: replyTarget?.previewText || "",
      });
      messages.push(created);
      msgInput.value = "";
      pendingImageData = "";
      previewImg.src = "";
      previewBar.style.display = "none";
      setReplyTarget(null);
      renderMessages(true);
    } catch {
      showToast(t("errorLoad"));
    } finally {
      isSending = false;
      sendBtn.disabled = false;
    }
  });

  // Auto-poll every 5 seconds while on #unichat
  activePollTimer = setInterval(async () => {
    try {
      const latest = await api.getUniChatMessages();
      if (Array.isArray(latest) && JSON.stringify(latest) !== JSON.stringify(messages)) {
        const grew = latest.length > messages.length;
        messages = latest;
        renderMessages(grew);
      }
    } catch {
      // Ignore background poll failures
    }
  }, 5000);

  const stopPolling = () => {
    if (activePollTimer) {
      clearInterval(activePollTimer);
      activePollTimer = null;
    }
  };
  window.addEventListener("hashchange", stopPolling, { once: true });
}
