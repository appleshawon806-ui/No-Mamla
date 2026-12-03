/** Interactive Vehicle Documents Checklist & Motorcycle vs Car Comparison Page. */

import { t } from "../i18n.js";
import { icon } from "../icons.js";
import { state, toggleDocCheck } from "../state.js";

export async function renderDocumentsGuide(container) {
  const isBn = state.lang === "bn";
  let activeTab = "motorcycle";

  const checklists = {
    motorcycle: isBn
      ? [
          {
            key: "mc_rc",
            title: "রেজিস্ট্রেশন সার্টিফিকেট (ডিজিটাল ব্লু বুক)",
            note: "ধারা ১৬ — মোটরসাইকেল রাস্তায় চালানোর জন্য বাধ্যতামূলক।",
          },
          {
            key: "mc_tax",
            title: "হালনাগাদ ট্যাক্স টোকেন",
            note: "ধারা ২৬ — মেয়াদোত্তীর্ণ হলে ধারা ৭৬ অনুযায়ী অনধিক ১০,০০০ টাকা জরিমানা।",
          },
          {
            key: "mc_dl",
            title: "বৈধ ড্রাইভিং লাইসেন্স (মোটরসাইকেল শ্রেণি)",
            note: "ধারা ৪ ও ৬৬ — লাইসেন্স ছাড়া চালালে অনধিক ২৫,০০০ টাকা জরিমানা বা ৬ মাস জেল।",
          },
          {
            key: "mc_plate",
            title: "বিআরটিএ ডিজিটাল রেট্রো-রিফ্লেক্টিভ নম্বর প্লেট ও RFID",
            note: "বিধি ৩৬ — সামনে ও পেছনে সঠিকভাবে দৃশ্যমান থাকতে হবে।",
          },
        ]
      : [
          {
            key: "mc_rc",
            title: "Registration Certificate (Digital Blue Book)",
            note: "Section 16 — Mandatory before riding on any public road.",
          },
          {
            key: "mc_tax",
            title: "Up-to-date Tax Token",
            note: "Section 26 — Expired Tax Token attracts up to BDT 10,000 fine under Sec 76.",
          },
          {
            key: "mc_dl",
            title: "Valid Driving License (Motorcycle Class)",
            note: "Sections 4 & 66 — Riding without license: up to BDT 25,000 fine or 6 months jail.",
          },
          {
            key: "mc_plate",
            title: "BRTA Retro-Reflective Digital Number Plates & RFID",
            note: "Rule 36 — Must be visibly mounted front and rear.",
          },
        ],
    car: isBn
      ? [
          {
            key: "car_rc",
            title: "রেজিস্ট্রেশন সার্টিফিকেট (স্মার্ট কার্ড ব্লু বুক)",
            note: "ধারা ১৬ — গাড়ির বৈধ নিবন্ধন ও মালিকানার প্রমাণ।",
          },
          {
            key: "car_fit",
            title: "বৈধ ফিটনেস সার্টিফিকেট",
            note: "ধারা ২৫ ও ৭৫ — প্রাইভেট কারের জন্য বাধ্যতামূলক (প্রতি ২ বছর পর পর নবায়ন, নতুন গাড়িতে প্রাথমিক ৫ বছর); না থাকলে অনধিক ২৫,০০০ টাকা জরিমানা।",
          },
          {
            key: "car_tax",
            title: "হালনাগাদ ট্যাক্স টোকেন (বার্ষিক সড়ক কর)",
            note: "ধারা ২৬ ও ৭৬ — মেয়াদোত্তীর্ণ হলে অনধিক ১০,০০০ টাকা জরিমানা।",
          },
          {
            key: "car_dl",
            title: "বৈধ ড্রাইভিং লাইসেন্স (হালকা মোটরযান শ্রেণি)",
            note: "ধারা ৪ ও ৬৬ — শুধু বাইক লাইসেন্স দিয়ে কার চালানো অবৈধ।",
          },
          {
            key: "car_plate",
            title: "বিআরটিএ ডিজিটাল নম্বর প্লেট ও RFID ট্যাগ",
            note: "বিধি ৩৬ — সামনের ও পেছনের প্লেট ও উইন্ডশিল্ড RFID।",
          },
        ]
      : [
          {
            key: "car_rc",
            title: "Registration Certificate (Smart Card Blue Book)",
            note: "Section 16 — Proof of BRTA registration and ownership.",
          },
          {
            key: "car_fit",
            title: "Valid Fitness Certificate",
            note: "Sections 25 & 75 — Mandatory for Private Cars (2-year renewal cycle after initial 5-year period); fine up to BDT 25,000 if expired.",
          },
          {
            key: "car_tax",
            title: "Up-to-date Tax Token (Annual Road Tax)",
            note: "Sections 26 & 76 — Expired Tax Token carries up to BDT 10,000 fine.",
          },
          {
            key: "car_dl",
            title: "Valid Driving License (Light Motor Vehicle Class)",
            note: "Sections 4 & 66 — A motorcycle-only license is not valid for cars.",
          },
          {
            key: "car_plate",
            title: "BRTA Digital Number Plates & Windshield RFID Tag",
            note: "Rule 36 — Must be clearly affixed and unaltered.",
          },
        ],
  };

  function draw() {
    const items = checklists[activeTab];
    const doneCount = items.filter((i) => !!state.docChecks[i.key]).length;

    container.innerHTML = `
      <div class="page-enter">
        <div style="margin-bottom:1.25rem;">
          <h1>${t("docsPageTitle")}</h1>
          <p>${t("docsPageSub")}</p>
        </div>

        <div class="toolbar-card">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">
            <div class="filter-scroll">
              <button type="button" class="filter-pill ${activeTab === "motorcycle" ? "active" : ""}" id="tab-doc-bike">
                ${t("docsVehicleToggleBike")}
              </button>
              <button type="button" class="filter-pill ${activeTab === "car" ? "active" : ""}" id="tab-doc-car">
                ${t("docsVehicleToggleCar")}
              </button>
            </div>
            <span class="badge badge-emerald">${doneCount} / ${items.length} ${isBn ? "সম্পন্ন" : "Checked"}</span>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:0.65rem;margin-bottom:1.5rem;" id="doc-checklist-list">
          ${items
            .map((item) => {
              const checked = !!state.docChecks[item.key];
              return `
                <label class="checklist-item ${checked ? "checked" : ""}">
                  <input type="checkbox" data-doc-key="${item.key}" ${checked ? "checked" : ""} />
                  <div>
                    <div style="font-weight:700;color:var(--text-primary);">${item.title}</div>
                    <div style="font-size:0.85rem;color:var(--text-secondary);margin-top:0.15rem;">${item.note}</div>
                  </div>
                </label>
              `;
            })
            .join("")}
        </div>

        <div class="card">
          <h2 style="margin-bottom:0.85rem;">${t("docsComparisonTitle")}</h2>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${isBn ? "কাগজপত্র" : "Document"}</th>
                  <th>${isBn ? "মোটরসাইকেল" : "Motorcycle"}</th>
                  <th>${isBn ? "ব্যক্তিগত প্রাইভেট কার" : "Private Car (Personal)"}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>${isBn ? "রেজিস্ট্রেশন (ব্লু বুক)" : "Registration (Blue Book)"}</strong></td>
                  <td><span class="badge badge-emerald">${isBn ? "বাধ্যতামূলক" : "Mandatory"}</span></td>
                  <td><span class="badge badge-emerald">${isBn ? "বাধ্যতামূলক" : "Mandatory"}</span></td>
                </tr>
                <tr>
                  <td><strong>${isBn ? "ট্যাক্স টোকেন" : "Tax Token"}</strong></td>
                  <td><span class="badge badge-emerald">${isBn ? "বাধ্যতামূলক" : "Mandatory"}</span></td>
                  <td><span class="badge badge-emerald">${isBn ? "বাধ্যতামূলক" : "Mandatory"}</span></td>
                </tr>
                <tr>
                  <td><strong>${isBn ? "ফিটনেস সার্টিফিকেট" : "Fitness Certificate"}</strong></td>
                  <td><span class="badge badge-neutral">${isBn ? "প্রযোজ্য নয়" : "Not Required"}</span></td>
                  <td><span class="badge badge-emerald">${isBn ? "বাধ্যতামূলক (ধারা ২৫)" : "Mandatory (Sec 25)"}</span></td>
                </tr>
                <tr>
                  <td><strong>${isBn ? "রুট পারমিট" : "Route Permit"}</strong></td>
                  <td><span class="badge badge-neutral">${isBn ? "প্রযোজ্য নয় (ব্যক্তিগত)" : "Not Required (Personal)"}</span></td>
                  <td><span class="badge badge-neutral">${isBn ? "প্রযোজ্য নয় (অ-বাণিজ্যিক)" : "Not Required (Non-Commercial)"}</span></td>
                </tr>
                <tr>
                  <td><strong>${isBn ? "বীমা (ধারা ৬০)" : "Insurance (Sec 60)"}</strong></td>
                  <td colspan="2">${
                    isBn
                      ? "২০২০-এ বাধ্যতামূলক থার্ড-পার্টি বীমা শিথিল করা হয়; তবে সংশোধিত আইনে বীমা বাধ্যতামূলক করার প্রস্তাব রয়েছে। আর্থিক সুরক্ষার জন্য ঐচ্ছিকভাবে করা উত্তম।"
                      : "Compulsory third-party insurance was relaxed in 2020 in favor of the Assistance Fund, though draft amendments propose reinstating it."
                  }</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style="margin-top:0.85rem;">
            <a href="https://bsp.brta.gov.bd/" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
              ${isBn ? "BSP পোর্টালে ফি ও নবায়ন দেখুন" : "Check Fees & Renewal on BSP"} ${icon("external", 14)}
            </a>
          </div>
        </div>
      </div>
    `;

    document.getElementById("tab-doc-bike")?.addEventListener("click", () => {
      activeTab = "motorcycle";
      draw();
    });
    document.getElementById("tab-doc-car")?.addEventListener("click", () => {
      activeTab = "car";
      draw();
    });
    container.querySelectorAll("[data-doc-key]").forEach((cb) => {
      cb.addEventListener("change", () => {
        toggleDocCheck(cb.getAttribute("data-doc-key"));
        draw();
      });
    });
  }

  draw();
}
