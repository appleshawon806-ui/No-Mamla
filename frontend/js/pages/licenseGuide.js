/** Driving License Guide Page (Bangladesh BRTA & BSP Workflow). */

import { api } from "../api.js";
import { pick, t } from "../i18n.js";
import { icon } from "../icons.js";
import { state } from "../state.js";

export async function renderLicenseGuide(container) {
  const isBn = state.lang === "bn";
  const licenseLaws = await api.getLaws({ vehicleType: "license" }).catch(() => []);

  const steps = isBn
    ? [
        {
          step: "ধাপ ১",
          title: "যোগ্যতা ও ন্যূনতম বয়স যাচাই",
          desc: "অপেশাদার (মোটরসাইকেল/হালকা কার) লাইসেন্সের জন্য ন্যূনতম ১৮ বছর, পেশাদার লাইসেন্সের জন্য ২১ বছর এবং ন্যূনতম অষ্টম শ্রেণি বা সমমান পাস সনদ থাকতে হবে।",
        },
        {
          step: "ধাপ ২",
          title: "BSP পোর্টালে শিক্ষানবিশ (লার্নার) আবেদন",
          desc: "bsp.brta.gov.bd পোর্টালে অ্যাকাউন্ট খুলে এনআইডি, মেডিকেল সার্টিফিকেট, শিক্ষাগত সনদ ও ছবি আপলোড করে অনলাইনে নির্ধারিত ফি জমা দিন এবং তাৎক্ষণিক ই-লার্নার প্রিন্ট নিন (মেয়াদ ৬ মাস)।",
        },
        {
          step: "ধাপ ৩",
          title: "লিখিত, মৌখিক ও ব্যবহারিক পরীক্ষা",
          desc: "লার্নারে উল্লিখিত নির্ধারিত তারিখ ও বিআরটিএ সার্কেলে গিয়ে ট্রাফিক আইন ও রোড সাইন নিয়ে লিখিত/মৌখিক পরীক্ষা এবং মোটরসাইকেল বা প্রাইভেট কারের প্র্যাকটিক্যাল টেস্টে অংশ নিন।",
        },
        {
          step: "ধাপ ৪",
          title: "স্মার্ট কার্ড ফি ও বায়োমেট্রিক",
          desc: "পরীক্ষায় উত্তীর্ণ হওয়ার পর স্মার্ট কার্ড ড্রাইভিং লাইসেন্সের নির্ধারিত ফি জমা দিন এবং বায়োমেট্রিক (আঙুলের ছাপ, ছবি ও স্বাক্ষর) প্রদান করুন। প্রক্রিয়া সম্পন্ন হলে e-DL ও স্মার্ট কার্ড পাওয়া যায়।",
        },
      ]
    : [
        {
          step: "Step 1",
          title: "Verify Eligibility & Minimum Age",
          desc: "Minimum age is 18 years for Non-Professional licenses (Motorcycle / Light Car) and 21 years for Professional licenses, with at least a Class 8 (or equivalent) education certificate.",
        },
        {
          step: "Step 2",
          title: "Apply Online for Learner License (BSP)",
          desc: "Register at bsp.brta.gov.bd, upload NID, medical fitness form, educational certificate, and photo, pay the official fee online, and download your e-Learner Permit (valid for 6 months).",
        },
        {
          step: "Step 3",
          title: "Written, Viva & Practical Driving Test",
          desc: "Appear at the assigned BRTA Circle office on the scheduled test date for traffic rules/signs written & viva exams and the practical motorcycle or car driving test.",
        },
        {
          step: "Step 4",
          title: "Smart Card Fee & Biometrics",
          desc: "After passing, pay the Smart Card Driving License fee via BSP and complete biometric enrollment (photo, fingerprints, signature) to receive your e-DL and Smart Card.",
        },
      ];

  const categories = isBn
    ? [
        { code: "মোটরসাইকেল", age: "১৮+ (অপেশাদার) / ২১+ (পেশাদার)", note: "শুধু দুই চাকার মোটরসাইকেল চালনার জন্য অনুমোদিত।" },
        { code: "হালকা (Light)", age: "১৮+ (অপেশাদার) / ২১+ (পেশাদার)", note: "প্রাইভেট কার, জিপ ও হালকা মোটরযান চালনার জন্য (বাইক ও কার আলাদাভাবে অনুমোদিত হতে হয়)।" },
        { code: "মধ্যম / ভারী", age: "ধাপে ধাপে অভিজ্ঞতাসহ ২১+", note: "বাস, ট্রাক ও বাণিজ্যিক ভারী যানবাহনের জন্য নির্দিষ্ট অভিজ্ঞতা সাপেক্ষে।" },
      ]
    : [
        { code: "Motorcycle", age: "18+ (Non-Pro) / 21+ (Pro)", note: "Authorizes two-wheeler motorcycles only." },
        { code: "Light Motor Vehicle", age: "18+ (Non-Pro) / 21+ (Pro)", note: "Authorizes private cars, jeeps, and light vehicles (separate endorsement from motorcycle)." },
        { code: "Medium / Heavy", age: "21+ with prior experience", note: "For buses, trucks, and heavy transport vehicles after qualifying periods." },
      ];

  container.innerHTML = `
    <div class="page-enter">
      <div style="margin-bottom:1.25rem;">
        <h1>${t("licensePageTitle")}</h1>
        <p>${t("licensePageSub")}</p>
      </div>

      <div class="grid-2" style="margin-bottom:1.5rem;">
        ${steps
          .map(
            (s) => `
          <div class="card">
            <span class="badge badge-emerald" style="margin-bottom:0.5rem;">${s.step}</span>
            <h3>${s.title}</h3>
            <p style="margin:0;font-size:0.9rem;">${s.desc}</p>
          </div>`
          )
          .join("")}
      </div>

      <div class="card" style="margin-bottom:1.5rem;">
        <h2 style="margin-bottom:0.85rem;">${isBn ? "লাইসেন্সের প্রধান শ্রেণি ও বয়সসীমা" : "License Categories & Age Requirements"}</h2>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>${isBn ? "শ্রেণি" : "Category"}</th>
                <th>${isBn ? "ন্যূনতম বয়স" : "Minimum Age"}</th>
                <th>${isBn ? "প্রযোজ্য যানবাহন" : "Scope"}</th>
              </tr>
            </thead>
            <tbody>
              ${categories
                .map(
                  (c) => `
                <tr>
                  <td><strong>${c.code}</strong></td>
                  <td>${c.age}</td>
                  <td>${c.note}</td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card" style="margin-bottom:1.5rem;" id="license-laws-section">
        <h2 style="margin-bottom:0.85rem;">${isBn ? "ড্রাইভিং লাইসেন্স সংক্রান্ত আইন ও জরিমানা (BRTA)" : "Driving License Laws & BDT Fines (BRTA)"}</h2>
        <div class="grid-3">
          ${licenseLaws
            .map(
              (law) => `
            <article class="detail-box" style="display:flex;flex-direction:column;justify-content:space-between;gap:0.45rem;">
              <div>
                <div class="chip-row" style="margin-bottom:0.35rem;">
                  <span class="badge badge-emerald">${law.sectionNumber}</span>
                </div>
                <h3 style="font-size:0.96rem;margin-bottom:0.25rem;">${pick(law, "titleBn", "titleEn")}</h3>
                <p style="font-size:0.82rem;margin:0;">${pick(law, "descriptionBn", "descriptionEn")}</p>
              </div>
              <div style="font-size:0.78rem;font-weight:700;color:var(--danger);padding-top:0.4rem;border-top:1px solid var(--border-color);">
                ${pick(law, "penaltyBn", "penaltyEn")}
              </div>
            </article>`
            )
            .join("")}
        </div>
      </div>

      <div class="card">
        <div class="chip-row" style="margin-bottom:0.5rem;">
          <span class="badge badge-red">${isBn ? "১২-পয়েন্ট ডিমেরিট সিস্টেম" : "12-Point Demerit System"}</span>
        </div>
        <h2>${isBn ? "ড্রাইভিং লাইসেন্সে ১২টি ক্রেডিট পয়েন্ট কীভাবে কাজ করে?" : "How the 12-Point Demerit System Works"}</h2>
        <p style="font-size:0.92rem;">
          ${
            isBn
              ? "সড়ক পরিবহন আইন ২০১৮ ও বিধিমালা ২০২২ অনুযায়ী প্রতিটি বৈধ ড্রাইভিং লাইসেন্সে ১২টি পয়েন্ট বরাদ্দ থাকে। গতিসীমা অতিক্রম (ধারা ৮৭), হেলমেট বা সিটবেল্ট না পরা, সিগন্যাল অমান্য বা উল্টো পথে চালানোর (ধারা ৯২) মতো অপরাধে জরিমানার পাশাপাশি পয়েন্ট কাটা হয়। সব পয়েন্ট শূন্য হয়ে গেলে লাইসেন্স স্থগিত বা বাতিল হতে পারে।"
              : "Under RTA 2018 & RTR 2022, every license starts with 12 points. Offenses like speeding (Sec 87), missing helmet/seat belt, or running signals/wrong-way driving (Sec 92) deduct demerit points alongside fines. Reaching 0 points triggers suspension or revocation."
          }
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:0.65rem;margin-top:0.75rem;">
          <a href="https://bsp.brta.gov.bd/" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            ${isBn ? "BRTA সার্ভিস পোর্টালে (BSP) যান" : "Open BRTA Service Portal (BSP)"} ${icon("external", 16)}
          </a>
          <a href="https://brta.gov.bd/" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
            ${isBn ? "BRTA মূল ওয়েবসাইট" : "BRTA Official Website"} ${icon("external", 16)}
          </a>
        </div>
      </div>
    </div>
  `;
}
