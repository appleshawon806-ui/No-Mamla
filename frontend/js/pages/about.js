/** About, Legal Disclaimer, Terms & Privacy Policy, and Official Government Sources Page. */

import { api } from "../api.js";
import { pick, t } from "../i18n.js";
import { icon } from "../icons.js";
import { state } from "../state.js";

export async function renderAbout(container) {
  const [sources, health] = await Promise.all([
    api.getOfficialSources(),
    api.getHealth().catch(() => ({ lastVerifiedAt: "2026-12-01" })),
  ]);

  const isBn = state.lang === "bn";

  const policies = isBn
    ? [
        {
          badge: "আইনি সতর্কতা ও দায়মুক্তি",
          title: "শিক্ষামূলক ব্যবহার ও সরকারি তথ্য যাচাই",
          body:
            "এই অ্যাপটি আইন ও সড়ক নিরাপত্তাবিষয়ক শিক্ষামূলক তথ্য প্রদানের জন্য তৈরি। এটি সরকারি নির্দেশনা বা আইনি পরামর্শের বিকল্প নয়। গুরুত্বপূর্ণ বিষয়ে সর্বশেষ সরকারি তথ্য যাচাই করুন।",
        },
        {
          badge: "ব্যবহারের শর্তাবলি (Terms of Use)",
          title: "সেবা ব্যবহারের শর্ত ও সীমাবদ্ধতা",
          body:
            "PathSathi BD-তে প্রদত্ত সকল ধারা, জরিমানা, গতিসীমা ও ফিটনেস/ট্যাক্স টোকেন নির্দেশিকা প্রচলিত আইন অনুযায়ী উপস্থাপিত। চূড়ান্ত আইনি সিদ্ধান্ত, মামলা বা বিআরটিএ ফি পরিশোধের পূর্বে সরকারি গেজেট এবং bsp.brta.gov.bd পোর্টাল থেকে তথ্য মিলিয়ে নেওয়া ব্যবহারকারীর দায়িত্ব।",
        },
        {
          badge: "গোপনীয়তা নীতি (Privacy Policy)",
          title: "লোকাল স্টোরেজ, লোকেশন ও ব্যক্তিগত তথ্য সুরক্ষা",
          body:
            "আপনার প্রোফাইলের নাম/ছবি, সংরক্ষিত গাড়ির তথ্য, রক্ষণাবেক্ষণ রেকর্ড, ডকুমেন্টের মেয়াদ ও বুকমার্ক শুধুমাত্র আপনার ডিভাইসের ব্রাউজারে (বা লোকাল ডাটাবেসে) সংরক্ষিত থাকে। সংবেদনশীল ডকুমেন্ট নম্বর কখনোই কোনো AI বা পাবলিক সার্ভারে পাঠানো হয় না। ম্যাপ ও আশেপাশের সেবার জন্য লোকেশন অনুমতি কেবল আপনার সম্মতিতেই নেওয়া হয়।",
        },
        {
          badge: "অফলাইন ও যাচাইকরণ নীতি",
          title: "আইন বনাম পরামর্শ ও সংশোধনী পার্থক্য",
          body:
            "প্রণীত আইন, প্রকাশিত বিধিমালা, প্রস্তাবিত খসড়া সংশোধনী (যেমন ধারা ৬০ বীমা নোট) এবং সাধারণ সড়ক নিরাপত্তা পরামর্শ আলাদা ব্যাজে চিহ্নিত করা হয়েছে। অফলাইন অবস্থায় সংরক্ষিত তথ্যের সর্বশেষ যাচাই তারিখ স্পষ্টভাবে প্রদর্শিত হয়।",
        },
      ]
    : [
        {
          badge: "Legal Disclaimer",
          title: "Educational Purpose & Official Verification",
          body:
            "This application is an educational information platform. It does not replace official BRTA instructions, the applicable laws, or professional legal advice. Always verify important legal requirements through official sources.",
        },
        {
          badge: "Terms of Use",
          title: "Scope of Application & User Responsibility",
          body:
            "All sections, fines, speed guidelines, and licensing procedures in PathSathi BD are compiled for road safety education. Users must verify active Bangladesh Gazette notifications and official fees on bsp.brta.gov.bd before taking legal or regulatory action.",
        },
        {
          badge: "Privacy Policy",
          title: "Local-First Data, Location & Document Protection",
          body:
            "Your profile details, garage vehicles, maintenance logs, document expiry dates, and bookmarks remain local to your device/instance. Sensitive registration or document numbers are never transmitted to external AI services or public feeds. Geolocation is requested only on explicit user action.",
        },
        {
          badge: "Accuracy & Offline Policy",
          title: "Enacted Laws vs. Draft Amendments",
          body:
            "Enacted legislation, published rules, draft amendment notes (such as Section 60 insurance proposals), and general safety advice are clearly distinguished. Offline cached legal content always displays its last verified date.",
        },
      ];

  container.innerHTML = `
    <div class="page-enter" style="display:flex;flex-direction:column;gap:1.15rem;">
      <div>
        <h1>${t("aboutPageTitle")}</h1>
        <p style="margin:0;">${t("aboutPageSub")}</p>
      </div>

      <!-- Primary Legal Disclaimer Box -->
      <div class="disclaimer-box">
        <strong>${t("disclaimerTitle")}:</strong> ${t("disclaimerText")}
      </div>

      <!-- Terms, Privacy & Accuracy Policies -->
      <section class="card">
        <div class="chip-row" style="margin-bottom:0.55rem;">
          <span class="badge badge-emerald">${icon("check", 13)} ${t("labelVerifiedAt")} ${health.lastVerifiedAt || "2026-12-01"}</span>
        </div>
        <h2 style="margin-bottom:0.85rem;">${isBn ? "টার্মস, গোপনীয়তা ও ব্যবহার নীতিমালা" : "Terms of Use, Privacy & Legal Policy"}</h2>
        <div class="grid-2">
          ${policies
            .map(
              (p) => `
            <div class="detail-box">
              <span class="badge badge-teal" style="margin-bottom:0.35rem;">${p.badge}</span>
              <div style="font-weight:700;color:var(--text-primary);margin-bottom:0.25rem;">${p.title}</div>
              <div style="font-size:0.86rem;color:var(--text-secondary);line-height:1.55;">${p.body}</div>
            </div>`
            )
            .join("")}
        </div>
      </section>

      <!-- Official Government Sources -->
      <section>
        <h2 style="margin-bottom:0.85rem;">${t("aboutSourcesTitle")}</h2>
        <div class="grid-2">
          ${sources
            .map(
              (s) => `
            <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:0.75rem;">
              <div>
                <span class="badge badge-teal" style="margin-bottom:0.4rem;">${s.category}</span>
                <h3>${pick(s, "nameBn", "nameEn")}</h3>
                <p style="font-size:0.88rem;margin:0;">${pick(s, "descriptionBn", "descriptionEn")}</p>
              </div>
              <div>
                <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                  ${s.url} ${icon("external", 14)}
                </a>
              </div>
            </div>`
            )
            .join("")}
        </div>
      </section>
    </div>
  `;
}
