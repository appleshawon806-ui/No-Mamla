"""Verified Bangladesh Road Transport legal, road sign, and emergency seed data."""

VERIFIED_DATE = "2026-12-01"

LAWS_DATA = [
    # =========================================================================
    # MOTORCYCLE LAWS (Categories A - M)
    # =========================================================================
    {
        "id": "mc-reg-01",
        "category": "A",
        "categoryLabelBn": "A. মোটরসাইকেল রেজিস্ট্রেশন",
        "categoryLabelEn": "A. Motorcycle Registration",
        "vehicleType": "motorcycle",
        "titleBn": "মোটরসাইকেল রেজিস্ট্রেশন বাধ্যতামূলক",
        "titleEn": "Mandatory Motorcycle Registration",
        "descriptionBn": (
            "বাংলাদেশের যেকোনো পাবলিক সড়কে মোটরসাইকেল চালানোর আগে বিআরটিএ (BRTA) থেকে বৈধ রেজিস্ট্রেশন "
            "সম্পন্ন করা এবং রেজিস্ট্রেশন সার্টিফিকেট (ডিজিটাল ব্লু বুক) সংগ্রহ করা আইনত বাধ্যতামূলক। "
            "অন-টেস্ট বা রেজিস্ট্রেশনবিহীন মোটরসাইকেল সড়কে চালানো সম্পূর্ণ বেআইনি।"
        ),
        "descriptionEn": (
            "Before riding a motorcycle on any public road in Bangladesh, it must be registered with "
            "the Bangladesh Road Transport Authority (BRTA) and carry a valid Registration Certificate "
            "(Digital Blue Book). Riding an unregistered or 'On-Test' motorcycle on public roads is illegal."
        ),
        "legalAct": "Road Transport Act, 2018",
        "sectionNumber": "Section 16 & Section 72",
        "ruleNumber": "Rule 20-26 (RTR 2022)",
        "applicability": "all_motor_vehicles",
        "applicabilityBn": "সকল মোটরযানের জন্য প্রযোজ্য (সাধারণ বিধি)",
        "applicabilityEn": "Applicable to all motor vehicles (Common Rule)",
        "penaltyBn": "ধারা ৭২ অনুযায়ী অনধিক ৬ মাসের কারাদণ্ড, বা অনধিক ৫০,০০০ টাকা অর্থদণ্ড, বা উভয় দণ্ড। পুলিশ গাড়ি জব্দ করতে পারে।",
        "penaltyEn": "Under Section 72: Up to 6 months imprisonment, or fine up to BDT 50,000, or both. Police may seize the vehicle.",
        "demeritPoints": None,
        "ruleKind": "enacted_law",
        "sourceName": "Laws of Bangladesh — Road Transport Act, 2018",
        "sourceUrl": "https://bdlaws.minlaw.gov.bd/act-1175.html",
        "effectiveDate": "2019-11-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "mc-dl-01",
        "category": "B",
        "categoryLabelBn": "B. ড্রাইভিং লাইসেন্সের শর্ত",
        "categoryLabelEn": "B. Driving License Requirements",
        "vehicleType": "motorcycle",
        "titleBn": "মোটরসাইকেল চালনায় বৈধ ড্রাইভিং লাইসেন্স",
        "titleEn": "Valid Driving License for Motorcycles",
        "descriptionBn": (
            "সড়কে মোটরসাইকেল চালানোর জন্য বিআরটিএ প্রদত্ত বৈধ মোটরসাইকেল শ্রেণির ড্রাইভিং লাইসেন্স থাকা আবশ্যক। "
            "অপেশাদার লাইসেন্সের জন্য ন্যূনতম বয়স ১৮ বছর এবং পেশাদার লাইসেন্সের জন্য ২১ বছর হতে হবে। "
            "আবেদনকারীর ন্যূনতম শিক্ষাগত যোগ্যতা অষ্টম শ্রেণি বা সমমান পাস হতে হবে। নিজের লাইসেন্স অন্যকে হস্তান্তর করাও দণ্ডনীয়।"
        ),
        "descriptionEn": (
            "A valid BRTA-issued Driving License endorsed for the Motorcycle category is mandatory. "
            "Minimum age is 18 years for a Non-Professional license and 21 years for a Professional license, "
            "with at least Class 8 (or equivalent) educational qualification. Lending or transferring a license is also an offense."
        ),
        "legalAct": "Road Transport Act, 2018 & Road Transport Rules, 2022",
        "sectionNumber": "Section 4, 5, 66 & 67",
        "ruleNumber": "Rule 4-15 (RTR 2022)",
        "applicability": "all_motor_vehicles",
        "applicabilityBn": "সকল চালকের জন্য প্রযোজ্য (মোটরসাইকেল শ্রেণি অনুমোদনসহ)",
        "applicabilityEn": "Applicable to all drivers (with Motorcycle class endorsement)",
        "penaltyBn": "ধারা ৬৬: লাইসেন্স ছাড়া চালালে অনধিক ৬ মাসের কারাদণ্ড, বা অনধিক ২৫,০০০ টাকা অর্থদণ্ড, বা উভয় দণ্ড। ধারা ৬৭: লাইসেন্স হস্তান্তরে অনধিক ১ মাস জেল বা ৫,০০০ টাকা জরিমানা।",
        "penaltyEn": "Sec 66: Driving without license—up to 6 months jail, or up to BDT 25,000 fine, or both. Sec 67: Transferring license—up to 1 month jail or BDT 5,000 fine.",
        "demeritPoints": None,
        "ruleKind": "enacted_law",
        "sourceName": "BRTA & Road Transport Act, 2018",
        "sourceUrl": "https://brta.gov.bd/",
        "effectiveDate": "2019-11-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "mc-learner-01",
        "category": "C",
        "categoryLabelBn": "C. শিক্ষানবিশ (লার্নার) লাইসেন্স",
        "categoryLabelEn": "C. Learner Driving License",
        "vehicleType": "motorcycle",
        "titleBn": "মোটরসাইকেল লার্নার বা শিক্ষানবিশ লাইসেন্সের নিয়ম",
        "titleEn": "Motorcycle Learner Driving License Rules",
        "descriptionBn": (
            "মূল ড্রাইভিং লাইসেন্সের পরীক্ষার আগে বিআরটিএ সার্ভিস পোর্টাল (BSP)-এর মাধ্যমে শিক্ষানবিশ বা লার্নার "
            "লাইসেন্স নিতে হয়। এর প্রাথমিক মেয়াদ ৬ মাস (ফি দিয়ে পুনরায় নবায়নযোগ্য)। কেবল লার্নার কার্ড নিয়ে প্রশিক্ষক বা "
            "বৈধ লাইসেন্সধারী ছাড়া একা ব্যস্ত সড়কে চালানো বেআইনি, এবং গাড়ির সামনে ও পেছনে স্পষ্ট 'L' চিহ্ন প্রদর্শন করতে হয়।"
        ),
        "descriptionEn": (
            "Before taking the main driving test, applicants must obtain a Learner License via the BRTA Service "
            "Portal (BSP). Initial validity is 6 months (renewable on fee payment). Riding alone in traffic with only "
            "a learner permit without fulfilling training conditions is unlawful; an 'L' sign must be displayed."
        ),
        "legalAct": "Road Transport Act, 2018 & Road Transport Rules, 2022",
        "sectionNumber": "Section 4 & Section 66",
        "ruleNumber": "Learner Rules (RTR 2022)",
        "applicability": "all_motor_vehicles",
        "applicabilityBn": "সকল শিক্ষানবিশ চালকের জন্য প্রযোজ্য (সাধারণ বিধি)",
        "applicabilityEn": "Applicable to all learner drivers (Common Rule)",
        "penaltyBn": "মেয়াদোত্তীর্ণ লার্নার বা শর্ত ভঙ্গ করে একা চালালে লাইসেন্সবিহীন চালনার দায়ে ধারা ৬৬ অনুযায়ী শাস্তি হতে পারে (অনধিক ২৫,০০০ টাকা জরিমানা বা ৬ মাস জেল)।",
        "penaltyEn": "Riding with an expired learner permit or violating learner conditions may attract Section 66 penalties (up to BDT 25,000 fine or 6 months jail).",
        "demeritPoints": None,
        "ruleKind": "enacted_law",
        "sourceName": "BRTA Service Portal (BSP)",
        "sourceUrl": "https://bsp.brta.gov.bd/",
        "effectiveDate": "2022-12-27",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "mc-helmet-01",
        "category": "D",
        "categoryLabelBn": "D. হেলমেট বিধিমালা",
        "categoryLabelEn": "D. Helmet Regulations",
        "vehicleType": "motorcycle",
        "titleBn": "চালক ও আরোহীর জন্য মানসম্মত হেলমেট বাধ্যতামূলক",
        "titleEn": "Mandatory Standard Helmet for Rider & Pillion",
        "descriptionBn": (
            "মোটরসাইকেল চালক এবং পেছনে বসা আরোহী (পিলিয়ন) উভয়েরই বিএসটিআই (BSTI) বা স্বীকৃত মানদণ্ডের পূর্ণ-সুরক্ষামূলক "
            "হেলমেট শক্তভাবে চিবুকের ফিতা (chin strap) আটকে পরিধান করা বাধ্যতামূলক। হেলমেট হাতে ঝুলিয়ে রাখা বা "
            "স্ট্র্যাপ না আটকানো আইনত হেলমেট না পরার শামিল।"
        ),
        "descriptionEn": (
            "Both the motorcycle rider and the pillion passenger must wear a standard protective helmet (BSTI or "
            "recognized safety standard) with the chin strap securely fastened. Carrying a helmet in hand or leaving "
            "the strap unbuckled violates safety compliance."
        ),
        "legalAct": "Road Transport Act, 2018",
        "sectionNumber": "Section 49(1)(চ) & Section 92(1)",
        "ruleNumber": "Road Transport Rules, 2022",
        "applicability": "motorcycle",
        "applicabilityBn": "শুধুমাত্র মোটরসাইকেলের জন্য প্রযোজ্য",
        "applicabilityEn": "Specific to Motorcycles only",
        "penaltyBn": "ধারা ৯২(১) অনুযায়ী অনধিক ৩ মাসের কারাদণ্ড, বা অনধিক ১০,০০০ টাকা অর্থদণ্ড, বা উভয় দণ্ড এবং চালকের লাইসেন্স থেকে ১টি দোষসূচক পয়েন্ট কর্তন।",
        "penaltyEn": "Under Section 92(1): Up to 3 months imprisonment, or fine up to BDT 10,000, or both, plus 1 demerit point deduction.",
        "demeritPoints": 1,
        "ruleKind": "enacted_law",
        "sourceName": "Road Transport Act, 2018 (bdlaws)",
        "sourceUrl": "https://bdlaws.minlaw.gov.bd/act-1175.html",
        "effectiveDate": "2019-11-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "mc-pillion-01",
        "category": "E",
        "categoryLabelBn": "E. যাত্রী ও পিলিয়ন বিধি",
        "categoryLabelEn": "E. Passenger & Pillion Rules",
        "vehicleType": "motorcycle",
        "titleBn": "মোটরসাইকেলে চালকসহ সর্বোচ্চ ২ জন আরোহী",
        "titleEn": "Maximum Two Riders (Rider + 1 Pillion)",
        "descriptionBn": (
            "একটি মোটরসাইকেলে চালকসহ সর্বোচ্চ দুইজন ব্যক্তি (১ জন চালক ও ১ জন পিলিয়ন আরোহী) চলাচল করতে পারবেন। "
            "তিনজন বা তার বেশি যাত্রী বহন করা ('ট্রিপলিং') কিংবা শিশুসহ অতিরিক্ত আরোহী বহন করে ভারসাম্য নষ্ট করা আইনত দণ্ডনীয়।"
        ),
        "descriptionEn": (
            "A motorcycle may carry a maximum of two persons in total (one rider and one pillion passenger). "
            "Carrying three or more persons ('tripling') or overloading passengers in an unsafe manner is illegal."
        ),
        "legalAct": "Road Transport Act, 2018",
        "sectionNumber": "Section 49 & Section 92(1)",
        "ruleNumber": "RTR 2022 Safety Rules",
        "applicability": "motorcycle",
        "applicabilityBn": "শুধুমাত্র মোটরসাইকেলের জন্য প্রযোজ্য",
        "applicabilityEn": "Specific to Motorcycles only",
        "penaltyBn": "ধারা ৯২(১) অনুযায়ী অনধিক ৩ মাসের কারাদণ্ড, বা অনধিক ১০,০০০ টাকা অর্থদণ্ড, বা উভয় দণ্ড এবং ১টি দোষসূচক পয়েন্ট কর্তন।",
        "penaltyEn": "Under Section 92(1): Up to 3 months imprisonment, or fine up to BDT 10,000, or both, plus 1 demerit point.",
        "demeritPoints": 1,
        "ruleKind": "enacted_law",
        "sourceName": "Road Transport Act, 2018 (bdlaws)",
        "sourceUrl": "https://bdlaws.minlaw.gov.bd/act-1175.html",
        "effectiveDate": "2019-11-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "mc-plate-01",
        "category": "F",
        "categoryLabelBn": "F. নম্বর প্লেট বিধিমালা",
        "categoryLabelEn": "F. Number Plate Regulations",
        "vehicleType": "motorcycle",
        "titleBn": "মোটরসাইকেলে ডিজিটাল রেট্রো-রিফ্লেক্টিভ নম্বর প্লেট ও RFID",
        "titleEn": "Retro-Reflective Digital Number Plate & RFID Tag",
        "descriptionBn": (
            "বিআরটিএ নির্ধারিত মাপে মোটরসাইকেলের সামনে ও পেছনে রেট্রো-রিফ্লেক্টিভ ডিজিটাল নম্বর প্লেট এবং "
            "সংশ্লিষ্ট RFID ট্যাগ লাগানো বাধ্যতামূলক। নম্বর প্লেট ঢেকে রাখা, স্টিকার দিয়ে বিকৃত করা, বাঁকা করা বা ভুয়া "
            "নম্বর প্লেট ব্যবহার করা গুরুতর অপরাধ। সাম্প্রতিক বিধি সংশোধনীতে নকশা অনুযায়ী সামনের প্লেটের মাপের সমন্বয় রাখা হয়েছে।"
        ),
        "descriptionEn": (
            "Motorcycles must display BRTA-approved retro-reflective digital number plates on both the front and rear "
            "along with the official RFID tag. Obscuring, bending, altering with stickers, or displaying a fake plate "
            "is a serious offense. Recent rule amendments regulate front plate sizing by motorcycle design."
        ),
        "legalAct": "Road Transport Act, 2018 & Road Transport Rules, 2022",
        "sectionNumber": "Section 17, 72 & 73",
        "ruleNumber": "Rule 36 (RTR 2022)",
        "applicability": "all_motor_vehicles",
        "applicabilityBn": "সকল মোটরযানের জন্য প্রযোজ্য (মোটরসাইকেলের সম্মুখ প্লেট নির্দিষ্ট মাপসহ)",
        "applicabilityEn": "Applicable to all motor vehicles (with motorcycle front-plate sizing rules)",
        "penaltyBn": "নম্বর প্লেট না থাকলে ধারা ৭২-এ অনধিক ৫০,০০০ টাকা জরিমানা বা ৬ মাস জেল। ভুয়া প্লেট ব্যবহারে ধারা ৭৩-এ ৬ মাস থেকে ২ বছর জেল বা ১ থেকে ৫ লাখ টাকা জরিমানা।",
        "penaltyEn": "No plate (Sec 72): up to BDT 50,000 or 6 months jail. Fake plate (Sec 73): 6 months to 2 years jail or BDT 100,000–500,000 fine.",
        "demeritPoints": None,
        "ruleKind": "enacted_law",
        "sourceName": "BRTA & Road Transport Rules, 2022",
        "sourceUrl": "https://brta.gov.bd/",
        "effectiveDate": "2022-12-27",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "mc-speed-01",
        "category": "G",
        "categoryLabelBn": "G. মোটরসাইকেল গতিসীমা",
        "categoryLabelEn": "G. Motorcycle Speed Limits",
        "vehicleType": "motorcycle",
        "titleBn": "মোটরসাইকেলের সড়কভিত্তিক সর্বোচ্চ গতিসীমা (নির্দেশিকা ২০২৪)",
        "titleEn": "Motorcycle Speed Limits by Road Type (Guidelines 2024)",
        "descriptionBn": (
            "সড়ক পরিবহন আইন ২০১৮-এর ধারা ৪৪ এবং বিধিমালা ২০২২-এর বিধি ১২৫(৪) অনুযায়ী ২০২৪ সালে জারিকৃত "
            "মোটরযানের গতিসীমা নির্দেশিকায় মোটরসাইকেলের সর্বোচ্চ গতি নির্ধারিত হয়েছে: এক্সপ্রেসওয়ে ৬০ কিমি/ঘণ্টা; "
            "জাতীয় মহাসড়ক (ক্যাটাগরি এ ও বি), আঞ্চলিক মহাসড়ক ও জেলা সড়ক ৫০ কিমি/ঘণ্টা; সিটি কর্পোরেশন, পৌরসভা, "
            "জেলা শহর ও উপজেলা সড়ক ৩০ কিমি/ঘণ্টা; এবং গ্রামীণ বা শেয়ার্ড সড়ক ২০ কিমি/ঘণ্টা।"
        ),
        "descriptionEn": (
            "Under the Motor Vehicle Speed Limit Guidelines 2024 (pursuant to Sec 44 RTA 2018 & Rule 125(4) RTR 2022), "
            "maximum speeds for motorcycles are: Expressways 60 km/h; National Highways (Cat A & B), Regional Highways & "
            "District Roads 50 km/h; City Corporations, Municipalities, District Towns & Upazila Roads 30 km/h; Rural roads 20 km/h."
        ),
        "legalAct": "Road Transport Act, 2018 & Motor Vehicle Speed Limit Guidelines, 2024",
        "sectionNumber": "Section 44 & Section 87",
        "ruleNumber": "Rule 125(4) (RTR 2022)",
        "applicability": "motorcycle",
        "applicabilityBn": "মোটরসাইকেলের জন্য নির্ধারিত পৃথক গতিসীমা (প্রাইভেট কারের চেয়ে কম)",
        "applicabilityEn": "Motorcycle-specific speed limits (lower than Private Cars)",
        "penaltyBn": "ধারা ৮৭ অনুযায়ী অনধিক ৩ মাসের কারাদণ্ড, বা অনধিক ১০,০০০ টাকা অর্থদণ্ড, বা উভয় দণ্ড এবং ১টি ডিমেরিট পয়েন্ট কর্তন।",
        "penaltyEn": "Under Section 87: Up to 3 months jail, or fine up to BDT 10,000, or both, plus 1 demerit point deduction.",
        "demeritPoints": 1,
        "ruleKind": "enacted_law",
        "sourceName": "BRTA Speed Limit Guidelines 2024",
        "sourceUrl": "https://brta.gov.bd/",
        "effectiveDate": "2024-05-08",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "mc-lane-01",
        "category": "H",
        "categoryLabelBn": "H. লেন ও ওভারটেকিং নিয়ম",
        "categoryLabelEn": "H. Lane & Overtaking Rules",
        "vehicleType": "motorcycle",
        "titleBn": "মোটরসাইকেলের লেন শৃঙ্খলা ও নিরাপদ ওভারটেকিং",
        "titleEn": "Motorcycle Lane Discipline & Safe Overtaking",
        "descriptionBn": (
            "বড় যানবাহনের ব্লাইন্ড স্পট বা মাঝখানের সংকীর্ণ ফাঁক দিয়ে ('লেন স্প্লিটিং' বা 'জিগজ্যাগ') ঝুঁকিপূর্ণ ওভারটেকিং "
            "করা যাবে না। বাম দিকে সাধারণত ধীরগতির ও দুই চাকার যান চলাচলের লেন অনুসরণ করতে হবে এবং কেবল ডান দিক দিয়ে "
            "ইন্ডিকেটর ব্যবহার করে নিরাপদে ওভারটেক করতে হবে।"
        ),
        "descriptionEn": (
            "Zigzag riding or squeezing dangerously through narrow gaps and heavy vehicle blind spots is prohibited. "
            "Keep to the designated lane (generally left lane for slower/two-wheeler flow where marked) and overtake "
            "only from the right after signaling and verifying clear visibility."
        ),
        "legalAct": "Road Transport Act, 2018",
        "sectionNumber": "Section 49, 87 & 98",
        "ruleNumber": "Road Transport Rules, 2022",
        "applicability": "all_motor_vehicles",
        "applicabilityBn": "সকল মোটরযানের জন্য প্রযোজ্য (সাধারণ বিধি)",
        "applicabilityEn": "Applicable to all motor vehicles (Common Rule)",
        "penaltyBn": "বেপরোয়া চালনায় ধারা ৮৭-এ অনধিক ১০,০০০ টাকা জরিমানা বা ৩ মাস জেল। দুর্ঘটনায় ক্ষতি সাধিত হলে ধারা ৯৮-এ অনধিক ৩ বছর জেল বা ৩ লাখ টাকা জরিমানা।",
        "penaltyEn": "Reckless driving (Sec 87): up to BDT 10,000 or 3 months jail. Causing injury/damage via reckless overtaking (Sec 98): up to 3 years jail or BDT 300,000 fine.",
        "demeritPoints": 1,
        "ruleKind": "enacted_law",
        "sourceName": "Road Transport Act, 2018 (bdlaws)",
        "sourceUrl": "https://bdlaws.minlaw.gov.bd/act-1175.html",
        "effectiveDate": "2019-11-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "mc-signal-01",
        "category": "I",
        "categoryLabelBn": "I. ট্রাফিক সিগন্যাল বিধি",
        "categoryLabelEn": "I. Traffic Signal Regulations",
        "vehicleType": "motorcycle",
        "titleBn": "ট্রাফিক লাইট, রোড সাইন ও পুলিশের হাতের সংকেত মানা",
        "titleEn": "Obeying Traffic Signals, Signs & Police Directions",
        "descriptionBn": (
            "লাল বাতি জ্বললে জেব্রা ক্রসিংয়ের আগেই স্টপ লাইনের পেছনে মোটরসাইকেল থামাতে হবে। ট্রাফিক পুলিশের হাতের "
            "সংকেত সর্বদা স্বয়ংক্রিয় বাতির চেয়ে অগ্রাধিকার পাবে। ফুটপাত দিয়ে মোটরসাইকেল চালানো সম্পূর্ণ নিষিদ্ধ।"
        ),
        "descriptionEn": (
            "Stop behind the stop line before the zebra crossing on red signals. Traffic police hand signals always "
            "override automated traffic lights. Riding a motorcycle on footpaths/sidewalks is strictly illegal."
        ),
        "legalAct": "Road Transport Act, 2018",
        "sectionNumber": "Section 45, 49 & 92(1)",
        "ruleNumber": "Traffic Sign Schedules (RTR 2022)",
        "applicability": "all_motor_vehicles",
        "applicabilityBn": "সকল মোটরযানের জন্য প্রযোজ্য (সাধারণ বিধি)",
        "applicabilityEn": "Applicable to all motor vehicles (Common Rule)",
        "penaltyBn": "ধারা ৯২(১) অনুযায়ী অনধিক ৩ মাসের কারাদণ্ড, বা অনধিক ১০,০০০ টাকা অর্থদণ্ড, বা উভয় দণ্ড এবং ১টি ডিমেরিট পয়েন্ট কর্তন।",
        "penaltyEn": "Under Section 92(1): Up to 3 months jail, or fine up to BDT 10,000, or both, plus 1 demerit point deduction.",
        "demeritPoints": 1,
        "ruleKind": "enacted_law",
        "sourceName": "Road Transport Act, 2018 (bdlaws)",
        "sourceUrl": "https://bdlaws.minlaw.gov.bd/act-1175.html",
        "effectiveDate": "2019-11-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "mc-highway-01",
        "category": "J",
        "categoryLabelBn": "J. মহাসড়ক ও নিষিদ্ধ সড়ক বিধি",
        "categoryLabelEn": "J. Highway & Restricted Road Rules",
        "vehicleType": "motorcycle",
        "titleBn": "মহাসড়ক, এক্সপ্রেসওয়ে ও বিশেষ সেতুতে মোটরসাইকেল চালনার নিয়ম",
        "titleEn": "Motorcycles on Highways, Expressways & Restricted Bridges",
        "descriptionBn": (
            "মহাসড়ক আইন ২০২১ এবং সরকারি প্রজ্ঞাপন অনুযায়ী এক্সপ্রেসওয়ে বা মহাসড়কে নির্ধারিত সার্ভিস লেন থাকলে "
            "সেটি ব্যবহার করা ও সর্বোচ্চ গতিসীমা মেনে চলা বাধ্যতামূলক। এছাড়া কর্তৃপক্ষের প্রজ্ঞাপন অনুযায়ী নির্দিষ্ট "
            "উৎসব বা নিরাপত্তা সময়ে পদ্মা সেতু বা বিশেষ করিডোরে আরোপিত সাময়িক/স্থায়ী বিধি-নিষেধ মানতে হয়।"
        ),
        "descriptionEn": (
            "Under the Highways Act 2021 and government directives, motorcycles on expressways/highways must use "
            "designated service lanes where provided and obey speed caps. Riders must also follow active authority "
            "restrictions on specific bridges (such as Padma Bridge circulars) or expressway entry points."
        ),
        "legalAct": "Highways Act, 2021 & Road Transport Act, 2018",
        "sectionNumber": "Highways Act Sec 8-12 & RTA Sec 44, 92",
        "ruleNumber": "Government Notifications",
        "applicability": "motorcycle",
        "applicabilityBn": "মোটরসাইকেল সংক্রান্ত বিশেষ মহাসড়ক নির্দেশনা",
        "applicabilityEn": "Specific highway rules affecting motorcycles",
        "penaltyBn": "নিষেধাজ্ঞা অমান্য বা গতিসীমা লঙ্ঘনে ধারা ৮৭/৯২ অনুযায়ী অনধিক ১০,০০০ টাকা জরিমানা বা ৩ মাস জেল হতে পারে।",
        "penaltyEn": "Violating entry bans or highway speed limits may incur fines up to BDT 10,000 or 3 months jail under Sec 87/92.",
        "demeritPoints": 1,
        "ruleKind": "enacted_law",
        "sourceName": "Road Transport and Highways Division (RTHD)",
        "sourceUrl": "https://rthd.gov.bd/pages/laws",
        "effectiveDate": "2021-12-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "mc-docs-01",
        "category": "K",
        "categoryLabelBn": "K. মোটরসাইকেলের প্রয়োজনীয় কাগজপত্র",
        "categoryLabelEn": "K. Required Motorcycle Documents",
        "vehicleType": "motorcycle",
        "titleBn": "মোটরসাইকেলে যেসব কাগজপত্র সঙ্গে রাখতে হবে (ফিটনেস ও রুট পারমিট প্রযোজ্য নয়)",
        "titleEn": "Required Documents for Motorcycles (No Fitness or Route Permit Needed)",
        "descriptionBn": (
            "ব্যক্তিগত মোটরসাইকেল চালানোর সময় অবশ্যই ৩টি মূল কাগজপত্র সাথে রাখতে হবে: (১) রেজিস্ট্রেশন সার্টিফিকেট "
            "(ডিজিটাল ব্লু বুক), (২) হালনাগাদ ট্যাক্স টোকেন (ধারা ২৬), এবং (৩) বৈধ ড্রাইভিং লাইসেন্স। "
            "গুরুত্বপূর্ণ: ব্যক্তিগত মোটরসাইকেলের জন্য আলাদা ফিটনেস সার্টিফিকেট বা রুট পারমিটের প্রয়োজন হয় না। "
            "বীমা (ধারা ৬০): ২০২০ সালের পর বাধ্যতামূলক থার্ড-পার্টি বীমার বাধ্যবাধকতা শিথিল হলেও সংশোধিত আইনে বীমার বিধান পুনরায় যুক্ত করার প্রস্তাব রয়েছে।"
        ),
        "descriptionEn": (
            "Motorcycle riders must carry 3 core valid documents: (1) Registration Certificate (Digital Blue Book), "
            "(2) Up-to-date Tax Token (Sec 26), and (3) Valid Driving License. Important distinction: Private motorcycles "
            "do NOT require a Fitness Certificate or Route Permit. Insurance (Sec 60): Mandatory third-party insurance "
            "was relaxed post-2020 in favor of the Financial Assistance Fund, though amendment drafts propose reinstating insurance requirements."
        ),
        "legalAct": "Road Transport Act, 2018",
        "sectionNumber": "Section 16, 26, 28, 60 & 76",
        "ruleNumber": "BRTA Document Checklist",
        "applicability": "motorcycle",
        "applicabilityBn": "ব্যক্তিগত মোটরসাইকেলের জন্য প্রযোজ্য (প্রাইভেট কারের ফিটনেস নিয়ম থেকে ভিন্ন)",
        "applicabilityEn": "Specific to Private Motorcycles (differs from Private Car fitness rules)",
        "penaltyBn": "ট্যাক্স টোকেন মেয়াদোত্তীর্ণ হলে ধারা ৭৬ অনুযায়ী অনধিক ১০,০০০ টাকা জরিমানা। রেজিস্ট্রেশন ছাড়া অনধিক ৫০,০০০ টাকা ও লাইসেন্স ছাড়া অনধিক ২৫,০০০ টাকা জরিমানা।",
        "penaltyEn": "Expired Tax Token (Sec 76): up to BDT 10,000 fine. No Registration: up to BDT 50,000. No License: up to BDT 25,000.",
        "demeritPoints": None,
        "ruleKind": "enacted_law",
        "sourceName": "BRTA Official Portal & Road Transport Act, 2018",
        "sourceUrl": "https://brta.gov.bd/",
        "effectiveDate": "2019-11-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "mc-penalty-01",
        "category": "L",
        "categoryLabelBn": "L. ট্রাফিক আইন লঙ্ঘন ও জরিমানা",
        "categoryLabelEn": "L. Traffic Violations & Penalties",
        "vehicleType": "motorcycle",
        "titleBn": "মোটরসাইকেলের প্রধান অপরাধ ও শাস্তির তালিকা",
        "titleEn": "Summary of Major Motorcycle Offenses & Penalties",
        "descriptionBn": (
            "সড়ক পরিবহন আইন, ২০১৮ অনুযায়ী মোটরসাইকেলে প্রধান অপরাধগুলোর শাস্তি: লাইসেন্স ছাড়া (ধারা ৬৬): ২৫,০০০ টাকা বা ৬ মাস জেল; "
            "রেজিস্ট্রেশন/নম্বর প্লেট ছাড়া (ধারা ৭২): ৫০,০০০ টাকা বা ৬ মাস জেল; মেয়াদোত্তীর্ণ ট্যাক্স টোকেন (ধারা ৭৬): ১০,০০০ টাকা; "
            "হেলমেট না পরা, ৩ জন চড়া, ফুটপাতে বা উল্টো পথে চালানো (ধারা ৯২): ১০,০০০ টাকা বা ৩ মাস জেল ও ১ পয়েন্ট কর্তন; "
            "অননুমোদিত সাইলেন্সার/বডি মডিফিকেশন (ধারা ৮৪): অনধিক ৩ লাখ টাকা পর্যন্ত জরিমানা। প্রতিটি লাইসেন্সে মোট ১২টি পয়েন্ট থাকে।"
        ),
        "descriptionEn": (
            "Key motorcycle offenses under RTA 2018: No license (Sec 66): up to BDT 25,000 or 6 mo jail; No registration/plate "
            "(Sec 72): up to BDT 50,000 or 6 mo jail; Expired Tax Token (Sec 76): up to BDT 10,000; No helmet / 3 riders / wrong way / "
            "footpath riding (Sec 92): up to BDT 10,000 or 3 mo jail + 1 demerit point; Unauthorized silencer/body modification "
            "(Sec 84): up to BDT 300,000. Each license carries 12 demerit points."
        ),
        "legalAct": "Road Transport Act, 2018",
        "sectionNumber": "Sections 66, 72, 76, 84, 87 & 92",
        "ruleNumber": "BRTA RSPS 12-Point Demerit Framework",
        "applicability": "motorcycle",
        "applicabilityBn": "মোটরসাইকেল চালকদের জন্য প্রযোজ্য দণ্ডবিধি",
        "applicabilityEn": "Applicable to motorcycle riders",
        "penaltyBn": "অপরাধভেদে ৫,০০০ থেকে ৩,০০,০০০ টাকা পর্যন্ত অর্থদণ্ড, কারাদণ্ড এবং ১২ পয়েন্ট থেকে ডিমেরিট পয়েন্ট কর্তন (পয়েন্ট শূন্য হলে লাইসেন্স বাতিল)।",
        "penaltyEn": "Fines from BDT 5,000 to 300,000, imprisonment, and demerit point deductions out of 12 points (license suspended/revoked at 0).",
        "demeritPoints": 1,
        "ruleKind": "enacted_law",
        "sourceName": "Road Transport Act, 2018 (bdlaws)",
        "sourceUrl": "https://bdlaws.minlaw.gov.bd/act-1175.html",
        "effectiveDate": "2019-11-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "mc-safety-01",
        "category": "M",
        "categoryLabelBn": "M. মোটরসাইকেল নিরাপত্তা নির্দেশিকা",
        "categoryLabelEn": "M. Motorcycle Safety Guidelines",
        "vehicleType": "motorcycle",
        "titleBn": "নিরাপদ রাইডিং ও রক্ষণাবেক্ষণ পরামর্শ (নিরাপত্তা গাইড)",
        "titleEn": "Safe Riding & Maintenance Best Practices (Safety Guideline)",
        "descriptionBn": (
            "এটি আইনি বাধ্যবাধকতা নয়, বরং জীবনরক্ষাকারী নিরাপত্তা পরামর্শ: রাতে ও বর্ষায় রিফ্লেক্টিভ জ্যাকেট ব্যবহার করুন, "
            "রাইডিং গ্লাভস ও মজবুত জুতা (স্যান্ডেল নয়) পরুন, যাত্রার আগে উভয় ব্রেক, টায়ারের প্রেশার, চেইন ও হেডলাইট পরীক্ষা করুন, "
            "এবং বড় বাস বা ট্রাকের বাম পাশ ও ব্লাইন্ড স্পট এড়িয়ে চলুন।"
        ),
        "descriptionEn": (
            "This is a life-saving safety recommendation rather than a statutory penalty rule: wear reflective gear at "
            "night or in rain, use riding gloves and closed-toe shoes instead of sandals, inspect brakes, tire pressure, "
            "chain, and lights before every ride, and stay out of heavy vehicles' left-side blind spots."
        ),
        "legalAct": "Safety Recommendation (Non-Statutory)",
        "sectionNumber": "Best Practice Guideline",
        "ruleNumber": "BRTA Road Safety Awareness",
        "applicability": "motorcycle",
        "applicabilityBn": "সকল মোটরসাইকেল চালকের জন্য নিরাপত্তা পরামর্শ",
        "applicabilityEn": "Safety recommendation for all motorcycle riders",
        "penaltyBn": "আইনগত জরিমানা প্রযোজ্য নয় — এটি দুর্ঘটনা প্রতিরোধমূলক ব্যক্তিগত নিরাপত্তা নির্দেশিকা।",
        "penaltyEn": "No statutory fine — preventive personal safety recommendation.",
        "demeritPoints": None,
        "ruleKind": "safety_guideline",
        "sourceName": "BRTA Road Safety Portal",
        "sourceUrl": "https://brta.gov.bd/",
        "effectiveDate": "2024-01-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },

    # =========================================================================
    # PRIVATE CAR LAWS (Categories A - P)
    # =========================================================================
    {
        "id": "car-reg-01",
        "category": "A",
        "categoryLabelBn": "A. প্রাইভেট কার রেজিস্ট্রেশন",
        "categoryLabelEn": "A. Private Car Registration",
        "vehicleType": "car",
        "titleBn": "প্রাইভেট কারের বিআরটিএ রেজিস্ট্রেশন ও মালিকানা সনদ",
        "titleEn": "BRTA Registration & Ownership Certificate for Private Cars",
        "descriptionBn": (
            "বাংলাদেশে ব্যক্তিগত প্রাইভেট কার রাস্তায় চালানোর আগে বিআরটিএ হতে নিবন্ধন (Registration) এবং ডিজিটাল "
            "রেজিস্ট্রেশন সার্টিফিকেট (স্মার্ট কার্ড ব্লু বুক) ও রেট্রো-রিফ্লেক্টিভ নম্বর প্লেট গ্রহণ বাধ্যতামূলক। "
            "মালিকানা পরিবর্তন হলে নির্ধারিত সময়ে বিআরটিএ-তে মালিকানা বদলি সম্পন্ন করতে হয়।"
        ),
        "descriptionEn": (
            "Every private car must be registered with BRTA and hold a Smart Card Digital Registration Certificate "
            "(Blue Book) and retro-reflective number plates before operating on public roads. Ownership transfers must "
            "be updated through BRTA."
        ),
        "legalAct": "Road Transport Act, 2018",
        "sectionNumber": "Section 16, 17, 21 & 72",
        "ruleNumber": "Rule 20-36 (RTR 2022)",
        "applicability": "all_motor_vehicles",
        "applicabilityBn": "সকল মোটরযানের জন্য প্রযোজ্য (সাধারণ বিধি)",
        "applicabilityEn": "Applicable to all motor vehicles (Common Rule)",
        "penaltyBn": "ধারা ৭২: রেজিস্ট্রেশন ছাড়া চালালে অনধিক ৬ মাসের কারাদণ্ড, বা অনধিক ৫০,০০০ টাকা জরিমানা, বা উভয় দণ্ড। ভুয়া প্লেটে ধারা ৭৩-এ ১ থেকে ৫ লাখ টাকা জরিমানা।",
        "penaltyEn": "Sec 72: Driving unregistered vehicle—up to 6 months jail, or fine up to BDT 50,000, or both. Fake plate (Sec 73): BDT 100,000–500,000 fine.",
        "demeritPoints": None,
        "ruleKind": "enacted_law",
        "sourceName": "Road Transport Act, 2018 (bdlaws)",
        "sourceUrl": "https://bdlaws.minlaw.gov.bd/act-1175.html",
        "effectiveDate": "2019-11-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "car-dl-01",
        "category": "B",
        "categoryLabelBn": "B. ড্রাইভিং লাইসেন্সের শর্ত",
        "categoryLabelEn": "B. Driving License Requirements",
        "vehicleType": "car",
        "titleBn": "প্রাইভেট কার চালনায় বৈধ ড্রাইভিং লাইসেন্স বাধ্যতামূলক",
        "titleEn": "Mandatory Valid Driving License for Private Cars",
        "descriptionBn": (
            "প্রাইভেট কার বা হালকা মোটরযান চালানোর জন্য বিআরটিএ প্রদত্ত বৈধ স্মার্ট কার্ড ড্রাইভিং লাইসেন্স "
            "(হালকা শ্রেণি অনুমোদিত) থাকতে হবে। মোটরসাইকেল লাইসেন্স দিয়ে প্রাইভেট কার চালানো সম্পূর্ণ বেআইনি। "
            "গাড়ি চালানোর সময় মূল লাইসেন্স (বা সরকারিভাবে স্বীকৃত যাচাইকৃত ডিজিটাল কপি) সাথে রাখতে হবে।"
        ),
        "descriptionEn": (
            "Driving a private car requires a valid BRTA Driving License endorsed for Light Motor Vehicles. "
            "A motorcycle-only license does NOT authorize driving a car. The valid license must be carried while driving."
        ),
        "legalAct": "Road Transport Act, 2018",
        "sectionNumber": "Section 4, 5 & 66",
        "ruleNumber": "Rule 4-15 (RTR 2022)",
        "applicability": "private_car",
        "applicabilityBn": "হালকা মোটরযান/প্রাইভেট কার চালকদের জন্য প্রযোজ্য",
        "applicabilityEn": "Applicable to Light Motor Vehicle / Private Car drivers",
        "penaltyBn": "ধারা ৬৬ অনুযায়ী বৈধ বা সংশ্লিষ্ট শ্রেণির লাইসেন্স ছাড়া গাড়ি চালালে অনধিক ৬ মাসের কারাদণ্ড, বা অনধিক ২৫,০০০ টাকা জরিমানা, বা উভয় দণ্ড।",
        "penaltyEn": "Under Section 66: Driving without a valid or class-appropriate license carries up to 6 months jail, or up to BDT 25,000 fine, or both.",
        "demeritPoints": None,
        "ruleKind": "enacted_law",
        "sourceName": "BRTA & Road Transport Act, 2018",
        "sourceUrl": "https://brta.gov.bd/",
        "effectiveDate": "2019-11-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "car-learner-01",
        "category": "C",
        "categoryLabelBn": "C. শিক্ষানবিশ (লার্নার) লাইসেন্স",
        "categoryLabelEn": "C. Learner Driving License",
        "vehicleType": "car",
        "titleBn": "প্রাইভেট কারের শিক্ষানবিশ (লার্নার) লাইসেন্স ও প্রশিক্ষণ বিধি",
        "titleEn": "Private Car Learner License & Training Conditions",
        "descriptionBn": (
            "প্রাইভেট কার চালনা শেখার জন্য বিআরটিএ সার্ভিস পোর্টাল (BSP) থেকে লার্নার লাইসেন্স নিতে হয়, যার প্রাথমিক মেয়াদ "
            "৬ মাস। প্রশিক্ষণের সময় গাড়ির সামনে ও পেছনে লাল রঙে 'L' চিহ্ন থাকতে হবে এবং চালকের পাশের আসনে একজন "
            "বৈধ পেশাদার বা অভিজ্ঞ লাইসেন্সধারী প্রশিক্ষক থাকা আবশ্যক। একা লার্নার নিয়ে প্রাইভেট কার চালানো দণ্ডনীয়।"
        ),
        "descriptionEn": (
            "To learn driving a private car, a Learner License must be obtained via the BRTA Service Portal (BSP), "
            "valid initially for 6 months. During practice, 'L' signs must be displayed front and rear, and a licensed "
            "instructor/qualified driver must sit in the front passenger seat. Driving solo on a learner permit is illegal."
        ),
        "legalAct": "Road Transport Act, 2018 & Road Transport Rules, 2022",
        "sectionNumber": "Section 4 & Section 66",
        "ruleNumber": "Learner Rules (RTR 2022)",
        "applicability": "private_car",
        "applicabilityBn": "শিক্ষানবিশ প্রাইভেট কার চালকদের জন্য প্রযোজ্য",
        "applicabilityEn": "Applicable to learner private car drivers",
        "penaltyBn": "শর্ত ভঙ্গ করে প্রশিক্ষক ছাড়া বা মেয়াদোত্তীর্ণ লার্নারে গাড়ি চালালে ধারা ৬৬ অনুযায়ী অনধিক ২৫,০০০ টাকা জরিমানা বা ৬ মাস জেল হতে পারে।",
        "penaltyEn": "Driving solo or with an expired learner permit violates Sec 66 (up to BDT 25,000 fine or 6 months jail).",
        "demeritPoints": None,
        "ruleKind": "enacted_law",
        "sourceName": "BRTA Service Portal (BSP)",
        "sourceUrl": "https://bsp.brta.gov.bd/",
        "effectiveDate": "2022-12-27",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "car-dlcat-01",
        "category": "D",
        "categoryLabelBn": "D. ড্রাইভিং লাইসেন্সের শ্রেণি",
        "categoryLabelEn": "D. Driving License Categories",
        "vehicleType": "car",
        "titleBn": "অপেশাদার বনাম পেশাদার ড্রাইভিং লাইসেন্সের শ্রেণি ও বয়সসীমা",
        "titleEn": "Non-Professional vs Professional License Categories & Age",
        "descriptionBn": (
            "সড়ক পরিবহন আইন ও বিধিমালা ২০২২ অনুযায়ী প্রাইভেট কারের জন্য 'হালকা মোটরযান (Light)' শ্রেণির লাইসেন্স লাগে। "
            "ব্যক্তিগত ব্যবহারের জন্য অপেশাদার (Non-Professional) লাইসেন্সের ন্যূনতম বয়স ১৮ বছর (মেয়াদ ১০ বছর) এবং "
            "ভাড়ায় চালিত বা পেশাদার (Professional) লাইসেন্সের ন্যূনতম বয়স ২১ বছর (মেয়াদ ৫ বছর)। উভয়ের জন্য কমপক্ষে অষ্টম শ্রেণি পাস প্রয়োজন।"
        ),
        "descriptionEn": (
            "Private cars require a 'Light Motor Vehicle' category license. A Non-Professional (personal use) license "
            "requires minimum age 18 (10-year validity), while a Professional license requires minimum age 21 (5-year validity). "
            "Minimum Class 8 educational qualification applies to both."
        ),
        "legalAct": "Road Transport Act, 2018 & Road Transport Rules, 2022",
        "sectionNumber": "Section 5 & 7",
        "ruleNumber": "License Classification (RTR 2022)",
        "applicability": "private_car",
        "applicabilityBn": "হালকা মোটরযান চালকদের জন্য প্রযোজ্য",
        "applicabilityEn": "Applicable to Light Motor Vehicle drivers",
        "penaltyBn": "অপেশাদার লাইসেন্স দিয়ে বাণিজ্যিক বা ভাড়ায় চালিত গাড়ি চালানো লাইসেন্সের শর্ত ভঙ্গ হিসেবে দণ্ডনীয়।",
        "penaltyEn": "Driving a commercial/for-hire vehicle on a Non-Professional license violates licensing conditions.",
        "demeritPoints": None,
        "ruleKind": "enacted_law",
        "sourceName": "BRTA & Road Transport Rules, 2022",
        "sourceUrl": "https://brta.gov.bd/",
        "effectiveDate": "2022-12-27",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "car-fitness-01",
        "category": "E",
        "categoryLabelBn": "E. ফিটনেস সার্টিফিকেট",
        "categoryLabelEn": "E. Fitness Certificate Requirements",
        "vehicleType": "car",
        "titleBn": "প্রাইভেট কারের ফিটনেস সনদ ও নবায়ন বিধি",
        "titleEn": "Private Car Fitness Certificate & Renewal Rules",
        "descriptionBn": (
            "ধারা ২৫ অনুযায়ী প্রাইভেট কার রাস্তায় চালানোর জন্য বৈধ ফিটনেস সার্টিফিকেট থাকা বাধ্যতামূলক (যা মোটরসাইকেলের "
            "ক্ষেত্রে লাগে না)। নতুন ব্যক্তিগত প্রাইভেট কারের প্রথম ফিটনেস সাধারণত গাড়ির ধরন ও প্রবিধান অনুযায়ী ৫ বছর পর্যন্ত "
            "দেওয়া হয় এবং পরবর্তীতে প্রতি ২ বছর পর পর নবায়ন করতে হয়। ঢাকা ও চট্টগ্রামে BSP পোর্টালের মাধ্যমে অনলাইন অ্যাপয়েন্টমেন্ট নিতে হয়।"
        ),
        "descriptionEn": (
            "Under Section 25, private cars must hold a valid Fitness Certificate (unlike motorcycles). Brand new private cars "
            "generally receive initial fitness coverage (up to 5 years per BRTA registration norms) and must renew every 2 years "
            "thereafter. Online appointments via BSP are mandatory in Dhaka & Chattogram circles."
        ),
        "legalAct": "Road Transport Act, 2018",
        "sectionNumber": "Section 25 & Section 75",
        "ruleNumber": "BRTA Fitness Guidelines",
        "applicability": "private_car",
        "applicabilityBn": "প্রাইভেট কারের জন্য বাধ্যতামূলক (সাধারণ ব্যক্তিগত মোটরসাইকেলের জন্য প্রযোজ্য নয়)",
        "applicabilityEn": "Mandatory for Private Cars (NOT applicable to private motorcycles)",
        "penaltyBn": "ধারা ৭৫ অনুযায়ী ফিটনেস সনদ ছাড়া বা মেয়াদোত্তীর্ণ ফিটনেসে গাড়ি চালালে অনধিক ৬ মাসের কারাদণ্ড, বা অনধিক ২৫,০০০ টাকা জরিমানা, বা উভয় দণ্ড।",
        "penaltyEn": "Under Section 75: Driving without or with an expired Fitness Certificate carries up to 6 months jail, or up to BDT 25,000 fine, or both.",
        "demeritPoints": None,
        "ruleKind": "enacted_law",
        "sourceName": "BRTA & Road Transport Act, 2018",
        "sourceUrl": "https://brta.gov.bd/",
        "effectiveDate": "2019-11-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "car-tax-01",
        "category": "F",
        "categoryLabelBn": "F. ট্যাক্স টোকেন",
        "categoryLabelEn": "F. Tax Token",
        "vehicleType": "car",
        "titleBn": "প্রাইভেট কারের হালনাগাদ ট্যাক্স টোকেন (সড়ক কর)",
        "titleEn": "Valid Tax Token (Road Tax) for Private Cars",
        "descriptionBn": (
            "ধারা ২৬ অনুযায়ী অব্যাহতিপ্রাপ্ত যানবাহন ছাড়া কোনো প্রাইভেট কার বৈধ ও হালনাগাদ ট্যাক্স টোকেন ব্যতীত "
            "সড়কে চালানো যাবে না। ইঞ্জিন ক্যাপাসিটি (CC) অনুযায়ী নির্ধারিত বার্ষিক সড়ক কর ও প্রযোজ্য উৎসে আয়কর "
            "নির্ধারিত ব্যাংক বা অনলাইনের মাধ্যমে পরিশোধ করে ট্যাক্স টোকেন নবায়ন করতে হয়।"
        ),
        "descriptionEn": (
            "Under Section 26, no private car may operate on public roads without a valid, up-to-date Tax Token. "
            "Annual road tax (based on engine CC) and applicable advance income tax (AIT) must be paid via designated "
            "banks or online channels before expiry."
        ),
        "legalAct": "Road Transport Act, 2018",
        "sectionNumber": "Section 26 & Section 76",
        "ruleNumber": "Motor Vehicles Tax Rules",
        "applicability": "all_motor_vehicles",
        "applicabilityBn": "সকল মোটরযানের জন্য প্রযোজ্য (সাধারণ বিধি; CC অনুযায়ী ফি ভিন্ন)",
        "applicabilityEn": "Applicable to all motor vehicles (Common Rule; fee varies by CC)",
        "penaltyBn": "ধারা ৭৬ অনুযায়ী ট্যাক্স টোকেন ছাড়া বা মেয়াদোত্তীর্ণ ট্যাক্স টোকেনে গাড়ি চালালে অনধিক ১০,০০০ টাকা অর্থদণ্ড।",
        "penaltyEn": "Under Section 76: Driving without or with an expired Tax Token carries a fine of up to BDT 10,000.",
        "demeritPoints": None,
        "ruleKind": "enacted_law",
        "sourceName": "Road Transport Act, 2018 (bdlaws)",
        "sourceUrl": "https://bdlaws.minlaw.gov.bd/act-1175.html",
        "effectiveDate": "2019-11-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "car-docs-01",
        "category": "G",
        "categoryLabelBn": "G. গাড়ির প্রয়োজনীয় কাগজপত্র",
        "categoryLabelEn": "G. Vehicle Documents",
        "vehicleType": "car",
        "titleBn": "প্রাইভেট কারের আবশ্যক কাগজপত্র (রুট পারমিট ও বীমা প্রসঙ্গ)",
        "titleEn": "Required Private Car Documents (Route Permit & Insurance Note)",
        "descriptionBn": (
            "ব্যক্তিগত প্রাইভেট কারে সর্বদা ৪টি মূল কাগজপত্র রাখতে হবে: (১) রেজিস্ট্রেশন সার্টিফিকেট (ব্লু বুক), "
            "(২) বৈধ ফিটনেস সার্টিফিকেট, (৩) হালনাগাদ ট্যাক্স টোকেন, ও (৪) চালকের বৈধ ড্রাইভিং লাইসেন্স। "
            "গুরুত্বপূর্ণ: ব্যক্তিগত (নন-কমার্শিয়াল) প্রাইভেট কারের জন্য ধারা ২৮-এর রুট পারমিট প্রয়োজন হয় না (শুধু ভাড়ায় চালিত "
            "বা বাণিজ্যিক যানের জন্য লাগে)। বীমা (ধারা ৬০): ২০২০-এ থার্ড-পার্টি বীমা বাধ্যতামূলক না থাকলেও সংশোধনী খসড়ায় বীমা বাধ্যতামূলক করার প্রস্তাব রয়েছে।"
        ),
        "descriptionEn": (
            "Private cars must carry 4 core documents: (1) Registration Certificate (Blue Book), (2) Valid Fitness Certificate, "
            "(3) Up-to-date Tax Token, and (4) Driver's Valid Driving License. Note: Non-commercial personal private cars do NOT "
            "require a Route Permit under Sec 28 (required only for transport/commercial vehicles). Insurance (Sec 60): Mandatory "
            "third-party insurance was relaxed in 2020, though draft amendments propose reinstating compulsory vehicle insurance."
        ),
        "legalAct": "Road Transport Act, 2018",
        "sectionNumber": "Sections 16, 25, 26, 28 & 60",
        "ruleNumber": "BRTA Inspection Checklist",
        "applicability": "private_car",
        "applicabilityBn": "ব্যক্তিগত প্রাইভেট কারের জন্য প্রযোজ্য",
        "applicabilityEn": "Specific to Private Cars",
        "penaltyBn": "প্রতিটি অনুপস্থিত বা মেয়াদোত্তীর্ণ নথির জন্য সংশ্লিষ্ট ধারা অনুযায়ী (১০,০০০ থেকে ৫০,০০০ টাকা পর্যন্ত) পৃথক দণ্ড প্রযোজ্য হতে পারে।",
        "penaltyEn": "Separate penalties apply per missing/expired document under respective sections (BDT 10,000 to BDT 50,000).",
        "demeritPoints": None,
        "ruleKind": "enacted_law",
        "sourceName": "Road Transport Act, 2018 & BRTA",
        "sourceUrl": "https://brta.gov.bd/",
        "effectiveDate": "2019-11-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "amendment_note",
    },
    {
        "id": "car-seatbelt-01",
        "category": "H",
        "categoryLabelBn": "H. সিটবেল্ট বিধি",
        "categoryLabelEn": "H. Seat Belt Requirements",
        "vehicleType": "car",
        "titleBn": "গাড়ি চালনায় চালক ও সামনের যাত্রীর সিটবেল্ট বাঁধা বাধ্যতামূলক",
        "titleEn": "Mandatory Seat Belt Fastening in Private Cars",
        "descriptionBn": (
            "সড়ক পরিবহন আইন, ২০১৮-এর ধারা ৮১(২)(খ) অনুযায়ী চলন্ত প্রাইভেট কারের চালককে অবশ্যই সিটবেল্ট বেঁধে গাড়ি "
            "চালাতে হবে এবং সামনের আসনের যাত্রীর নিরাপত্তা নিশ্চিত করতেও সিটবেল্ট বাঁধা অপরিহার্য। এয়ারব্যাগ কেবল "
            "সিটবেল্ট বাঁধা অবস্থাতেই সঠিকভাবে সুরক্ষা দেয়।"
        ),
        "descriptionEn": (
            "Under Section 81(2)(b) of the Road Transport Act 2018, the driver must fasten the seat belt while driving. "
            "Front-seat passengers should also keep seat belts fastened at all times, as vehicle airbags only function safely "
            "when paired with a fastened seat belt."
        ),
        "legalAct": "Road Transport Act, 2018",
        "sectionNumber": "Section 81(2)(খ) & Section 81 Penalty",
        "ruleNumber": "RTR 2022 Safety Compliance",
        "applicability": "private_car",
        "applicabilityBn": "প্রাইভেট কার ও সিটবেল্টযুক্ত চার চাকার গাড়ির জন্য প্রযোজ্য",
        "applicabilityEn": "Applicable to Private Cars and four-wheel vehicles with seat belts",
        "penaltyBn": "ধারা ৮১ লঙ্ঘনে সর্বোচ্চ ৫,০০০ টাকা অর্থদণ্ডের বিধান রয়েছে।",
        "penaltyEn": "Violation of Section 81 carries a fine of up to BDT 5,000.",
        "demeritPoints": 1,
        "ruleKind": "enacted_law",
        "sourceName": "Road Transport Act, 2018 (bdlaws)",
        "sourceUrl": "https://bdlaws.minlaw.gov.bd/act-1175.html",
        "effectiveDate": "2019-11-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "car-speed-01",
        "category": "I",
        "categoryLabelBn": "I. প্রাইভেট কার গতিসীমা",
        "categoryLabelEn": "I. Speed Limit Regulations",
        "vehicleType": "car",
        "titleBn": "প্রাইভেট কারের সড়কভিত্তিক সর্বোচ্চ গতিসীমা (নির্দেশিকা ২০২৪)",
        "titleEn": "Private Car Speed Limits by Road Type (Guidelines 2024)",
        "descriptionBn": (
            "মোটরযানের গতিসীমা নির্দেশিকা ২০২৪ অনুযায়ী প্রাইভেট কার, জিপ ও মাইক্রোবাসের সর্বোচ্চ গতিসীমা: "
            "এক্সপ্রেসওয়ে ও জাতীয় মহাসড়ক (ক্যাটাগরি এ: ৪/৬ লেন ডিভাইডেড, সার্ভিস লেন ছাড়া) ৮০ কিমি/ঘণ্টা; "
            "জাতীয় মহাসড়ক (ক্যাটাগরি বি) ও আঞ্চলিক মহাসড়ক ৭০ কিমি/ঘণ্টা; জেলা সড়ক ৬০ কিমি/ঘণ্টা; "
            "সিটি কর্পোরেশন, পৌরসভা ও জেলা শহর ৪০ কিমি/ঘণ্টা; এবং উপজেলা/প্রাথমিক নগর সড়ক ৩০ কিমি/ঘণ্টা।"
        ),
        "descriptionEn": (
            "Under the Motor Vehicle Speed Limit Guidelines 2024, maximum speeds for Private Cars, Jeeps, and Microbuses are: "
            "Expressways & National Highways (Category A divided) 80 km/h; National Highways (Cat B) & Regional Highways 70 km/h; "
            "District Roads 60 km/h; City Corporations, Municipalities & District Towns 40 km/h; Upazila roads 30 km/h."
        ),
        "legalAct": "Road Transport Act, 2018 & Motor Vehicle Speed Limit Guidelines, 2024",
        "sectionNumber": "Section 44 & Section 87",
        "ruleNumber": "Rule 125(4) (RTR 2022)",
        "applicability": "private_car",
        "applicabilityBn": "প্রাইভেট কার, জিপ ও হালকা মোটরযানের জন্য নির্ধারিত গতিসীমা",
        "applicabilityEn": "Speed limits specific to Private Cars, Jeeps & Light Motor Vehicles",
        "penaltyBn": "ধারা ৮৭ অনুযায়ী অনধিক ৩ মাসের কারাদণ্ড, বা অনধিক ১০,০০০ টাকা অর্থদণ্ড, বা উভয় দণ্ড এবং ১টি ডিমেরিট পয়েন্ট কর্তন।",
        "penaltyEn": "Under Section 87: Up to 3 months jail, or fine up to BDT 10,000, or both, plus 1 demerit point deduction.",
        "demeritPoints": 1,
        "ruleKind": "enacted_law",
        "sourceName": "BRTA Speed Limit Guidelines 2024",
        "sourceUrl": "https://brta.gov.bd/",
        "effectiveDate": "2024-05-08",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "car-signal-01",
        "category": "J",
        "categoryLabelBn": "J. ট্রাফিক সিগন্যাল ও রোড মার্কিং",
        "categoryLabelEn": "J. Traffic Signals & Road Markings",
        "vehicleType": "car",
        "titleBn": "ট্রাফিক সিগন্যাল, জেব্রা ক্রসিং ও রোড মার্কিং অনুসরণ",
        "titleEn": "Obeying Traffic Signals, Zebra Crossings & Road Markings",
        "descriptionBn": (
            "মোড়ে লাল বাতি বা ট্রাফিক পুলিশের থামার সংকেত দেখলে স্টপ লাইনের পেছনে গাড়ি থামাতে হবে—জেব্রা ক্রসিংয়ের "
            "উপর গাড়ি দাঁড় করানো যাবে না। অবিচ্ছিন্ন সাদা/হলুদ লাইন অতিক্রম করে লেন পরিবর্তন বা ওভারটেক করা নিষিদ্ধ।"
        ),
        "descriptionEn": (
            "Stop behind the stop line on red lights or police stop signals—never block the zebra crossing. "
            "Crossing solid continuous white or yellow center/lane lines to overtake or change lanes is prohibited."
        ),
        "legalAct": "Road Transport Act, 2018",
        "sectionNumber": "Section 45 & Section 92(1)",
        "ruleNumber": "Road Marking Standards (RTR 2022)",
        "applicability": "all_motor_vehicles",
        "applicabilityBn": "সকল মোটরযানের জন্য প্রযোজ্য (সাধারণ বিধি)",
        "applicabilityEn": "Applicable to all motor vehicles (Common Rule)",
        "penaltyBn": "ধারা ৯২(১) অনুযায়ী অনধিক ৩ মাসের কারাদণ্ড, বা অনধিক ১০,০০০ টাকা অর্থদণ্ড, বা উভয় দণ্ড ও ১টি ডিমেরিট পয়েন্ট।",
        "penaltyEn": "Under Section 92(1): Up to 3 months jail, or fine up to BDT 10,000, or both, plus 1 demerit point.",
        "demeritPoints": 1,
        "ruleKind": "enacted_law",
        "sourceName": "Road Transport Act, 2018 (bdlaws)",
        "sourceUrl": "https://bdlaws.minlaw.gov.bd/act-1175.html",
        "effectiveDate": "2019-11-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "car-parking-01",
        "category": "K",
        "categoryLabelBn": "K. পার্কিং বিধিমালা",
        "categoryLabelEn": "K. Parking Regulations",
        "vehicleType": "car",
        "titleBn": "নির্ধারিত পার্কিং স্থান ও নো-পার্কিং নিষেধাজ্ঞা",
        "titleEn": "Designated Parking & No-Parking Restrictions",
        "descriptionBn": (
            "ধারা ৪৭ অনুযায়ী নির্ধারিত পার্কিং স্থান ব্যতীত যত্রতত্র রাস্তায় প্রাইভেট কার পার্ক করে যানজট বা প্রতিবন্ধকতা "
            "সৃষ্টি করা যাবে না। মোড়, জেব্রা ক্রসিং, হাসপাতাল/ফায়ার স্টেশন প্রবেশপথ, সেতু ও 'নো পার্কিং' সাইনযুক্ত "
            "স্থানে গাড়ি পার্ক করা আইনত দণ্ডনীয়; প্রয়োজনে রেকার দিয়ে গাড়ি সরিয়ে নেওয়া হতে পারে।"
        ),
        "descriptionEn": (
            "Under Section 47, private cars may not park indiscriminately where they obstruct traffic. Parking at "
            "intersections, zebra crossings, hospital/fire-station gates, bridges, or 'No Parking' zones is unlawful; "
            "traffic police may tow/wrecker-remove obstructing vehicles."
        ),
        "legalAct": "Road Transport Act, 2018",
        "sectionNumber": "Section 47, 90 & 92",
        "ruleNumber": "Urban Traffic & Parking Rules",
        "applicability": "all_motor_vehicles",
        "applicabilityBn": "সকল মোটরযানের জন্য প্রযোজ্য (প্রাইভেট কারে বিশেষভাবে প্রযোজ্য)",
        "applicabilityEn": "Applicable to all motor vehicles (commonly enforced on cars)",
        "penaltyBn": "ধারা ৯০/৯২ অনুযায়ী আর্থিক জরিমানা (১০,০০০ টাকা পর্যন্ত), রেকার চার্জ এবং ডিমেরিট পয়েন্ট কর্তন হতে পারে।",
        "penaltyEn": "Fines (up to BDT 10,000 under Sec 90/92), towing/wrecker charges, and demerit point deductions.",
        "demeritPoints": 1,
        "ruleKind": "enacted_law",
        "sourceName": "Road Transport Act, 2018 (bdlaws)",
        "sourceUrl": "https://bdlaws.minlaw.gov.bd/act-1175.html",
        "effectiveDate": "2019-11-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "car-overtaking-01",
        "category": "L",
        "categoryLabelBn": "L. লেন পরিবর্তন ও ওভারটেকিং",
        "categoryLabelEn": "L. Lane Changing & Overtaking",
        "vehicleType": "car",
        "titleBn": "নিরাপদ লেন পরিবর্তন, ইন্ডিকেটর ও ওভারটেকিং বিধি",
        "titleEn": "Safe Lane Changing, Indicators & Overtaking Rules",
        "descriptionBn": (
            "লেন পরিবর্তনের আগে সাইড মিরর ও ব্লাইন্ড স্পট দেখে কমপক্ষে কয়েক সেকেন্ড আগে টার্ন ইন্ডিকেটর চালু করতে হবে। "
            "বাঁক, পাহাড়ি উঁচু-নিচু পথ, সেতু বা 'ওভারটেকিং নিষেধ' চিহ্নযুক্ত স্থানে ওভারটেক করা যাবে না। কেবল ডান দিক দিয়ে "
            "এবং সামনের রাস্তা সম্পূর্ণ দৃশ্যমান ও ফাঁকা থাকলেই ওভারটেক করতে হবে।"
        ),
        "descriptionEn": (
            "Check mirrors and blind spots and signal early before changing lanes. Never overtake on curves, blind "
            "crests, bridges, or 'No Overtaking' zones. Overtake strictly from the right only when oncoming visibility "
            "is completely clear."
        ),
        "legalAct": "Road Transport Act, 2018",
        "sectionNumber": "Section 49, 87 & 98",
        "ruleNumber": "RTR 2022 Driving Conduct",
        "applicability": "all_motor_vehicles",
        "applicabilityBn": "সকল মোটরযানের জন্য প্রযোজ্য (সাধারণ বিধি)",
        "applicabilityEn": "Applicable to all motor vehicles (Common Rule)",
        "penaltyBn": "বেপরোয়া ওভারটেকিংয়ে ধারা ৮৭-এ ১০,০০০ টাকা জরিমানা। দুর্ঘটনা ঘটালে ধারা ৯৮-এ অনধিক ৩ বছর জেল বা ৩ লাখ টাকা জরিমানা।",
        "penaltyEn": "Reckless overtaking (Sec 87): up to BDT 10,000 fine. Causing accident/damage (Sec 98): up to 3 years jail or BDT 300,000 fine.",
        "demeritPoints": 1,
        "ruleKind": "enacted_law",
        "sourceName": "Road Transport Act, 2018 (bdlaws)",
        "sourceUrl": "https://bdlaws.minlaw.gov.bd/act-1175.html",
        "effectiveDate": "2019-11-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "car-mobile-01",
        "category": "M",
        "categoryLabelBn": "M. মোবাইল ফোন ও অমনোযোগী ড্রাইভিং",
        "categoryLabelEn": "M. Mobile Phone & Distracted Driving",
        "vehicleType": "car",
        "titleBn": "গাড়ি চালনাধীন অবস্থায় মোবাইল ফোন ব্যবহার নিষিদ্ধ",
        "titleEn": "Ban on Handheld Mobile Phone Use While Driving",
        "descriptionBn": (
            "ধারা ৮১(২)(ক) অনুযায়ী কোনো মোটরযান চালক চালনাধীন অবস্থায় মোবাইল ফোন বা অনুরূপ কোনো ডিভাইস ব্যবহার করতে "
            "পারবেন না। জরুরি কল বা মেসেজের প্রয়োজন হলে গাড়ি নিরাপদ স্থানে পুরোপুরি থামিয়ে তারপর ফোন ব্যবহার করতে হবে।"
        ),
        "descriptionEn": (
            "Under Section 81(2)(a), no driver may use a mobile phone or similar handheld device while operating a motor "
            "vehicle. Pull over safely and stop the vehicle before making calls or reading messages."
        ),
        "legalAct": "Road Transport Act, 2018",
        "sectionNumber": "Section 81(2)(ক) & Section 92",
        "ruleNumber": "Distracted Driving Prohibition",
        "applicability": "all_motor_vehicles",
        "applicabilityBn": "সকল মোটরযান চালকের জন্য প্রযোজ্য (সাধারণ বিধি)",
        "applicabilityEn": "Applicable to all drivers (Common Rule)",
        "penaltyBn": "ধারা ৮১ লঙ্ঘনে সর্বোচ্চ ৫,০০০ টাকা অর্থদণ্ড (ক্ষেত্রবিশেষে ধারা ৯২-এ অনধিক ১০,০০০ টাকা) ও ডিমেরিট পয়েন্ট কর্তন।",
        "penaltyEn": "Violation of Sec 81 carries a fine of up to BDT 5,000 (or up to BDT 10,000 under Sec 92 depending on charge) plus demerit points.",
        "demeritPoints": 1,
        "ruleKind": "enacted_law",
        "sourceName": "Road Transport Act, 2018 (bdlaws)",
        "sourceUrl": "https://bdlaws.minlaw.gov.bd/act-1175.html",
        "effectiveDate": "2019-11-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "car-highway-01",
        "category": "N",
        "categoryLabelBn": "N. মহাসড়ক বিধিমালা",
        "categoryLabelEn": "N. Highway Regulations",
        "vehicleType": "car",
        "titleBn": "জাতীয় মহাসড়ক ও এক্সপ্রেসওয়েতে প্রাইভেট কার চালনা বিধি",
        "titleEn": "Highway & Expressway Rules for Private Cars",
        "descriptionBn": (
            "মহাসড়ক আইন, ২০২১ ও গতিসীমা নির্দেশিকা ২০২৪ অনুযায়ী এক্সপ্রেসওয়েতে নির্ধারিত টোল প্লাজা ও লেন নীতি মেনে "
            "সর্বোচ্চ ৮০ কিমি/ঘণ্টা গতিতে প্রাইভেট কার চালাতে হবে। মহাসড়কে জরুরি হার্ড-শোল্ডার লেন অ্যাম্বুলেন্স/পুলিশের জন্য "
            "ফাঁকা রাখতে হবে এবং নির্ধারিত স্থান ছাড়া ইউ-টার্ন বা গাড়ি থামানো নিষিদ্ধ।"
        ),
        "descriptionEn": (
            "Under the Highways Act 2021 and Speed Limit Guidelines 2024, private cars on expressways must follow lane "
            "disciplines within the 80 km/h cap. Keep emergency hard shoulders clear for emergency vehicles, and never "
            "stop or make unauthorized U-turns on highways."
        ),
        "legalAct": "Highways Act, 2021 & Road Transport Act, 2018",
        "sectionNumber": "Highways Act 2021 & RTA Sec 44, 87",
        "ruleNumber": "Expressway & Highway Regulations",
        "applicability": "private_car",
        "applicabilityBn": "মহাসড়কে প্রাইভেট কার ও হালকা যানের জন্য প্রযোজ্য",
        "applicabilityEn": "Applicable to Private Cars on Highways & Expressways",
        "penaltyBn": "গতিসীমা বা মহাসড়ক বিধি ভঙ্গে অনধিক ১০,০০০ টাকা জরিমানা বা ৩ মাস জেল হতে পারে।",
        "penaltyEn": "Violating highway speed or lane laws may result in up to BDT 10,000 fine or 3 months jail.",
        "demeritPoints": 1,
        "ruleKind": "enacted_law",
        "sourceName": "Road Transport and Highways Division (RTHD)",
        "sourceUrl": "https://rthd.gov.bd/pages/laws",
        "effectiveDate": "2021-12-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "car-penalty-01",
        "category": "O",
        "categoryLabelBn": "O. প্রাইভেট কার জরিমানা ও শাস্তি",
        "categoryLabelEn": "O. Traffic Violations & Penalties",
        "vehicleType": "car",
        "titleBn": "প্রাইভেট কারের প্রধান অপরাধ ও জরিমানার সারসংক্ষেপ",
        "titleEn": "Summary of Private Car Violations & Penalties",
        "descriptionBn": (
            "সড়ক পরিবহন আইন ২০১৮ অনুযায়ী প্রাইভেট কারে প্রধান শাস্তিসমূহ: লাইসেন্স ছাড়া (ধারা ৬৬): ২৫,০০০ টাকা বা ৬ মাস জেল; "
            "রেজিস্ট্রেশন ছাড়া (ধারা ৭২): ৫০,০০০ টাকা বা ৬ মাস জেল; ফিটনেস ছাড়া (ধারা ৭৫): ২৫,০০০ টাকা বা ৬ মাস জেল; "
            "ট্যাক্স টোকেন ছাড়া (ধারা ৭৬): ১০,০০০ টাকা; সিটবেল্ট না বাঁধা বা মোবাইল ব্যবহার (ধারা ৮১): ৫,০০০ টাকা; "
            "অতিরিক্ত গতি/বেপরোয়া ড্রাইভিং (ধারা ৮৭) বা উল্টো পথ/সিগন্যাল অমান্য (ধারা ৯২): ১০,০০০ টাকা বা ৩ মাস জেল।"
        ),
        "descriptionEn": (
            "Private car penalties under RTA 2018: No License (Sec 66): up to BDT 25,000 or 6 mo jail; No Registration "
            "(Sec 72): up to BDT 50,000 or 6 mo jail; No Fitness (Sec 75): up to BDT 25,000 or 6 mo jail; Expired Tax Token "
            "(Sec 76): up to BDT 10,000; No Seat Belt / Mobile Phone (Sec 81): up to BDT 5,000; Speeding / Wrong Way / Signal "
            "Violation (Sec 87/92): up to BDT 10,000 or 3 mo jail."
        ),
        "legalAct": "Road Transport Act, 2018",
        "sectionNumber": "Sections 66, 72, 75, 76, 81, 87 & 92",
        "ruleNumber": "BRTA RSPS Penalty Schedule",
        "applicability": "private_car",
        "applicabilityBn": "প্রাইভেট কার ও চালকদের জন্য প্রযোজ্য",
        "applicabilityEn": "Applicable to Private Cars and drivers",
        "penaltyBn": "অপরাধভেদে ৫,০০০ থেকে ৫০,০০০ টাকা (অননুমোদিত মডিফিকেশনে ৩ লাখ পর্যন্ত) ও ডিমেরিট পয়েন্ট কর্তন।",
        "penaltyEn": "Fines BDT 5,000–50,000 (up to BDT 300,000 for illegal modification), jail terms, and demerit points.",
        "demeritPoints": 1,
        "ruleKind": "enacted_law",
        "sourceName": "Road Transport Act, 2018 (bdlaws)",
        "sourceUrl": "https://bdlaws.minlaw.gov.bd/act-1175.html",
        "effectiveDate": "2019-11-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "car-safety-01",
        "category": "P",
        "categoryLabelBn": "P. প্রাইভেট কার নিরাপত্তা নির্দেশিকা",
        "categoryLabelEn": "P. Road Safety Guidelines",
        "vehicleType": "car",
        "titleBn": "প্রাইভেট কারের প্রতিরোধমূলক নিরাপত্তা ও শিশু সুরক্ষা পরামর্শ",
        "titleEn": "Preventive Safety & Child Seat Guidelines (Safety Recommendation)",
        "descriptionBn": (
            "এটি আইনি বাধ্যবাধকতা নয়, বরং নিরাপত্তা গাইডলাইন: শিশুদের কখনোই সামনের আসনে না বসিয়ে পেছনের আসনে শিশু "
            "সিট (Child Restraint) বা সিটবেল্টসহ বসান। গাড়িতে সবসময় ফার্স্ট-এইড বক্স, সতর্কীকরণ ত্রিভুজ (Warning Triangle), "
            "অগ্নিনির্বাপক ও ভালো স্পেয়ার টায়ার রাখুন। দীর্ঘ যাত্রায় প্রতি ২ ঘণ্টায় বিরতি নিন।"
        ),
        "descriptionEn": (
            "Preventive safety recommendation (not a statutory fine provision): seat children in the rear with child "
            "restraints/seat belts, keep a first-aid kit, reflective warning triangle, fire extinguisher, and healthy "
            "spare tire in the trunk, and take breaks every 2 hours on highway trips."
        ),
        "legalAct": "Safety Recommendation (Non-Statutory)",
        "sectionNumber": "Best Practice Guideline",
        "ruleNumber": "BRTA Safe Driving Manual",
        "applicability": "private_car",
        "applicabilityBn": "সকল প্রাইভেট কার চালক ও পরিবারের জন্য নিরাপত্তা পরামর্শ",
        "applicabilityEn": "Safety recommendation for all Private Car drivers",
        "penaltyBn": "আইনগত জরিমানা প্রযোজ্য নয় — এটি সড়ক নিরাপত্তা ও জীবনরক্ষাকারী পরামর্শ।",
        "penaltyEn": "No statutory fine — preventive road safety recommendation.",
        "demeritPoints": None,
        "ruleKind": "safety_guideline",
        "sourceName": "BRTA Road Safety Awareness",
        "sourceUrl": "https://brta.gov.bd/",
        "effectiveDate": "2024-01-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },

    # =========================================================================
    # COMMON TRAFFIC RULES (Applicable to Both Vehicles)
    # =========================================================================
    {
        "id": "cm-dui-01",
        "category": "COMMON-01",
        "categoryLabelBn": "মাদক ও নেশাগ্রস্ত অবস্থায় চালনা",
        "categoryLabelEn": "Driving Under the Influence",
        "vehicleType": "common",
        "titleBn": "মদ বা নেশাজাতীয় দ্রব্য সেবন করে গাড়ি/বাইক চালানো নিষিদ্ধ",
        "titleEn": "Zero Tolerance for Driving Under Influence (Alcohol/Drugs)",
        "descriptionBn": (
            "কোনো ব্যক্তি অ্যালকোহল বা কোনো নেশাজাতীয় দ্রব্য সেবন করে মোটরসাইকেল বা প্রাইভেট কার চালাতে পারবেন না। "
            "ট্রাফিক পুলিশ সন্দেহ হলে ব্রেথ-অ্যানালাইজার বা মেডিকেল পরীক্ষার মাধ্যমে তা যাচাই করতে পারেন।"
        ),
        "descriptionEn": (
            "No person may operate a motorcycle or private car while intoxicated with alcohol or narcotics. "
            "Traffic police may conduct breathalyzer or medical tests on reasonable suspicion."
        ),
        "legalAct": "Road Transport Act, 2018",
        "sectionNumber": "Section 49 & Section 92(1)",
        "ruleNumber": "RTA 2018 Conduct Rules",
        "applicability": "all_motor_vehicles",
        "applicabilityBn": "সকল মোটরযানের জন্য প্রযোজ্য (সাধারণ বিধি)",
        "applicabilityEn": "Applicable to all motor vehicles (Common Rule)",
        "penaltyBn": "অনধিক ৩ মাসের কারাদণ্ড, বা অনধিক ১০,০০০ টাকা অর্থদণ্ড, বা উভয় দণ্ড এবং ডিমেরিট পয়েন্ট কর্তন।",
        "penaltyEn": "Up to 3 months imprisonment, or fine up to BDT 10,000, or both, plus demerit point deduction.",
        "demeritPoints": 2,
        "ruleKind": "enacted_law",
        "sourceName": "Road Transport Act, 2018 (bdlaws)",
        "sourceUrl": "https://bdlaws.minlaw.gov.bd/act-1175.html",
        "effectiveDate": "2019-11-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "cm-wrongway-01",
        "category": "COMMON-02",
        "categoryLabelBn": "উল্টো পথে চালনা নিষিদ্ধ",
        "categoryLabelEn": "Wrong-Way Driving Prohibited",
        "vehicleType": "common",
        "titleBn": "ডিভাইডার বা একমুখী সড়কে উল্টো পথে যান চালনা",
        "titleEn": "Driving Against Traffic Flow (Wrong Way)",
        "descriptionBn": (
            "একমুখী (One-way) সড়কে বা ডিভাইডারযুক্ত রাস্তার বিপরীত লেনে (উল্টো পথে) কোনোভাবেই মোটরসাইকেল বা "
            "প্রাইভেট কার চালানো যাবে না। এটি মারাত্মক মুখোমুখি সংঘর্ষের অন্যতম প্রধান কারণ।"
        ),
        "descriptionEn": (
            "Never drive a motorcycle or private car against oncoming traffic on one-way streets or divided roads. "
            "Wrong-way driving is a major cause of fatal head-on collisions."
        ),
        "legalAct": "Road Transport Act, 2018",
        "sectionNumber": "Section 45, 49 & Section 92(1)",
        "ruleNumber": "Traffic Discipline Rules",
        "applicability": "all_motor_vehicles",
        "applicabilityBn": "সকল মোটরযানের জন্য প্রযোজ্য (সাধারণ বিধি)",
        "applicabilityEn": "Applicable to all motor vehicles (Common Rule)",
        "penaltyBn": "ধারা ৯২(১) অনুযায়ী অনধিক ৩ মাসের কারাদণ্ড, বা অনধিক ১০,০০০ টাকা অর্থদণ্ড, বা উভয় দণ্ড এবং ১টি ডিমেরিট পয়েন্ট।",
        "penaltyEn": "Under Section 92(1): Up to 3 months jail, or fine up to BDT 10,000, or both, plus 1 demerit point.",
        "demeritPoints": 1,
        "ruleKind": "enacted_law",
        "sourceName": "Road Transport Act, 2018 (bdlaws)",
        "sourceUrl": "https://bdlaws.minlaw.gov.bd/act-1175.html",
        "effectiveDate": "2019-11-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "cm-pedestrian-01",
        "category": "COMMON-03",
        "categoryLabelBn": "পথচারী ও জেব্রা ক্রসিং অগ্রাধিকার",
        "categoryLabelEn": "Pedestrian & Zebra Crossing Priority",
        "vehicleType": "common",
        "titleBn": "জেব্রা ক্রসিংয়ে পথচারীকে রাস্তা পারাপারের অগ্রাধিকার দেওয়া",
        "titleEn": "Yielding to Pedestrians at Zebra Crossings",
        "descriptionBn": (
            "জেব্রা ক্রসিং ও স্কুল/হাসপাতাল এলাকার কাছে গাড়ি বা মোটরসাইকেলের গতি কমিয়ে পথচারীদের নিরাপদে পার হওয়ার "
            "সুযোগ দিতে হবে। জেব্রা ক্রসিংয়ের ওপর যানবাহন দাঁড় করানো বা পথচারীকে ভয় দেখিয়ে হর্ন বাজানো নিষিদ্ধ।"
        ),
        "descriptionEn": (
            "Slow down near zebra crossings, schools, and hospitals and yield right-of-way to crossing pedestrians. "
            "Never stop on a zebra crossing or aggressively honk at pedestrians."
        ),
        "legalAct": "Road Transport Act, 2018",
        "sectionNumber": "Section 49 & Section 92",
        "ruleNumber": "Pedestrian Priority Rules",
        "applicability": "all_motor_vehicles",
        "applicabilityBn": "সকল মোটরযানের জন্য প্রযোজ্য (সাধারণ বিধি)",
        "applicabilityEn": "Applicable to all motor vehicles (Common Rule)",
        "penaltyBn": "ধারা ৯২ অনুযায়ী অনধিক ১০,০০০ টাকা জরিমানা বা ৩ মাস জেল এবং ডিমেরিট পয়েন্ট কর্তন।",
        "penaltyEn": "Under Section 92: Up to BDT 10,000 fine or 3 months jail, plus demerit points.",
        "demeritPoints": 1,
        "ruleKind": "enacted_law",
        "sourceName": "Road Transport Act, 2018 (bdlaws)",
        "sourceUrl": "https://bdlaws.minlaw.gov.bd/act-1175.html",
        "effectiveDate": "2019-11-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "cm-emergency-01",
        "category": "COMMON-04",
        "categoryLabelBn": "জরুরি যানের অগ্রাধিকার",
        "categoryLabelEn": "Emergency Vehicle Right-of-Way",
        "vehicleType": "common",
        "titleBn": "অ্যাম্বুলেন্স, ফায়ার সার্ভিস ও পুলিশের জরুরি যানকে পথ ছেড়ে দেওয়া",
        "titleEn": "Giving Way to Ambulances, Fire Service & Police",
        "descriptionBn": (
            "সাইরেন বা ফ্ল্যাশিং লাইট চালু থাকা অ্যাম্বুলেন্স, ফায়ার সার্ভিস বা পুলিশের গাড়ি দেখামাত্র নিরাপদ বাম দিকে "
            "সরে গিয়ে তাৎক্ষণিক পথ ছেড়ে দিতে হবে। জরুরি যানের পথ রোধ করা দণ্ডনীয় অপরাধ।"
        ),
        "descriptionEn": (
            "Immediately pull safely to the left and clear a path whenever an ambulance, fire engine, or police "
            "vehicle approaches with active sirens or warning lights. Obstructing emergency vehicles is punishable."
        ),
        "legalAct": "Road Transport Act, 2018",
        "sectionNumber": "Section 49 & Section 92",
        "ruleNumber": "Emergency Priority Rules",
        "applicability": "all_motor_vehicles",
        "applicabilityBn": "সকল মোটরযানের জন্য প্রযোজ্য (সাধারণ বিধি)",
        "applicabilityEn": "Applicable to all motor vehicles (Common Rule)",
        "penaltyBn": "জরুরি সেবার যানকে বাধা দিলে ধারা ৯২ অনুযায়ী অনধিক ১০,০০০ টাকা জরিমানা বা ৩ মাস জেল হতে পারে।",
        "penaltyEn": "Obstructing emergency vehicles may incur up to BDT 10,000 fine or 3 months jail under Sec 92.",
        "demeritPoints": 1,
        "ruleKind": "enacted_law",
        "sourceName": "Road Transport Act, 2018 (bdlaws)",
        "sourceUrl": "https://bdlaws.minlaw.gov.bd/act-1175.html",
        "effectiveDate": "2019-11-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "cm-modify-01",
        "category": "COMMON-05",
        "categoryLabelBn": "অননুমোদিত মডিফিকেশন ও শব্দদূষণ",
        "categoryLabelEn": "Unauthorized Modification & Noise",
        "vehicleType": "common",
        "titleBn": "বিআরটিএ অনুমতি ছাড়া গাড়ির কাঠামো, রং বা উচ্চশব্দের হর্ন/সাইলেন্সার পরিবর্তন নিষিদ্ধ",
        "titleEn": "Ban on Unauthorized Vehicle Modifications & Hydraulic Horns",
        "descriptionBn": (
            "ধারা ৪০ অনুযায়ী বিআরটিএ-র লিখিত অনুমোদন ছাড়া মোটরসাইকেল বা প্রাইভেট কারের মূল কাঠামো, বডি, ইঞ্জিন, "
            "রং, বা উচ্চশব্দের আফটারমার্কেট এক্সজস্ট/হাইড্রোলিক হর্ন/এলইডি ফ্লাডলাইট সংযোজন সম্পূর্ণ নিষিদ্ধ। "
            "নীরব এলাকায় (হাসপাতাল, শিক্ষা প্রতিষ্ঠান) হর্ন বাজানোও দণ্ডনীয়।"
        ),
        "descriptionEn": (
            "Under Section 40, modifying vehicle dimensions, chassis, color, or installing loud aftermarket exhausts, "
            "hydraulic horns, or blinding auxiliary floodlights without BRTA approval is strictly prohibited. Honking in "
            "silent zones (hospitals, schools) is also an offense."
        ),
        "legalAct": "Road Transport Act, 2018",
        "sectionNumber": "Section 40, 84 & 88",
        "ruleNumber": "Noise Pollution & Vehicle Standards",
        "applicability": "all_motor_vehicles",
        "applicabilityBn": "সকল মোটরযানের জন্য প্রযোজ্য (সাধারণ বিধি)",
        "applicabilityEn": "Applicable to all motor vehicles (Common Rule)",
        "penaltyBn": "ধারা ৮৪ অনুযায়ী অননুমোদিত পরিবর্তনের জন্য অনধিক ১-৩ বছর কারাদণ্ড বা অনধিক ৩,০০,০০০ টাকা পর্যন্ত অর্থদণ্ড হতে পারে।",
        "penaltyEn": "Under Section 84: Unauthorized structural modifications carry up to 1–3 years jail or fine up to BDT 300,000.",
        "demeritPoints": 1,
        "ruleKind": "enacted_law",
        "sourceName": "Road Transport Act, 2018 (bdlaws)",
        "sourceUrl": "https://bdlaws.minlaw.gov.bd/act-1175.html",
        "effectiveDate": "2019-11-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
    {
        "id": "cm-demerit-01",
        "category": "COMMON-06",
        "categoryLabelBn": "১২-পয়েন্ট ডিমেরিট সিস্টেম",
        "categoryLabelEn": "12-Point Demerit System",
        "vehicleType": "common",
        "titleBn": "ড্রাইভিং লাইসেন্সের ১২-পয়েন্ট ডিমেরিট বা পয়েন্ট কর্তন ব্যবস্থা",
        "titleEn": "BRTA 12-Point Demerit System on Driving Licenses",
        "descriptionBn": (
            "সড়ক পরিবহন আইন ২০১৮ ও বিধিমালা ২০২২-এর অধীনে প্রত্যেক বৈধ ড্রাইভিং লাইসেন্সে মোট ১২টি ক্রেডিট পয়েন্ট থাকে। "
            "গতিসীমা লঙ্ঘন, হেলমেট/সিটবেল্ট না পরা, সিগন্যাল অমান্য বা উল্টো পথে গাড়ি চালালে জরিমানার পাশাপাশি "
            "পয়েন্ট কাটা হয়। সব পয়েন্ট শেষ হলে নির্দিষ্ট সময়ের জন্য লাইসেন্স স্থগিত বা বাতিল হতে পারে।"
        ),
        "descriptionEn": (
            "Under RTA 2018 and RTR 2022, every driving license starts with 12 credit points. Traffic violations such as "
            "speeding, missing helmet/seat belt, running red lights, or wrong-way driving deduct demerit points alongside "
            "fines. Exhausting all 12 points triggers license suspension or cancellation."
        ),
        "legalAct": "Road Transport Act, 2018 & Road Transport Rules, 2022",
        "sectionNumber": "Section 12 & Section 87-92",
        "ruleNumber": "BRTA Road Safety Penalty System (RSPS)",
        "applicability": "all_motor_vehicles",
        "applicabilityBn": "সকল লাইসেন্সধারী চালকের জন্য প্রযোজ্য (সাধারণ বিধি)",
        "applicabilityEn": "Applicable to all licensed drivers (Common Rule)",
        "penaltyBn": "১২ পয়েন্ট শূন্য হয়ে গেলে ড্রাইভিং লাইসেন্স সাময়িক স্থগিত বা বাতিল করা হয়।",
        "penaltyEn": "Reaching 0 points results in suspension or revocation of the driving license.",
        "demeritPoints": 12,
        "ruleKind": "enacted_law",
        "sourceName": "BRTA & Road Transport Rules, 2022",
        "sourceUrl": "https://brta.gov.bd/",
        "effectiveDate": "2022-12-27",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
    },
]

ROAD_SIGNS_DATA = [
    {
        "id": "sign-stop",
        "code": "R-01",
        "category": "regulatory",
        "categoryLabelBn": "বাধ্যতামূলক (Regulatory)",
        "categoryLabelEn": "Regulatory / Mandatory",
        "titleBn": "থামুন (STOP)",
        "titleEn": "STOP",
        "purposeBn": "চৌরাস্তা বা প্রধান সড়কের সংযোগস্থলে গাড়ি বা মোটরসাইকেল সম্পূর্ণ থামিয়ে ডানে-বামে দেখে নিরাপদ হলে তারপর এগোতে হবে।",
        "purposeEn": "Come to a complete halt at the stop line, check cross-traffic in all directions, and proceed only when safe.",
        "shape": "অষ্টভুজাকার লাল পটভূমি (Octagon)",
        "svgType": "stop",
        "reference": "BRTA Traffic Sign Manual / RTR 2022",
        "sourceUrl": "https://brta.gov.bd/",
        "lastVerifiedAt": VERIFIED_DATE,
    },
    {
        "id": "sign-yield",
        "code": "R-02",
        "category": "regulatory",
        "categoryLabelBn": "বাধ্যতামূলক (Regulatory)",
        "categoryLabelEn": "Regulatory / Mandatory",
        "titleBn": "পথ ছেড়ে দিন (GIVE WAY)",
        "titleEn": "GIVE WAY / YIELD",
        "purposeBn": "প্রধান সড়ক বা গোলচত্বরে প্রবেশের আগে সেখানে চলমান যানবাহনকে অগ্রাধিকার দিয়ে পথ ছেড়ে দিন।",
        "purposeEn": "Slow down and yield right-of-way to traffic already on the main road or roundabout.",
        "shape": "উল্টো ত্রিভুজ লাল বর্ডার (Inverted Triangle)",
        "svgType": "give_way",
        "reference": "BRTA Traffic Sign Manual / RTR 2022",
        "sourceUrl": "https://brta.gov.bd/",
        "lastVerifiedAt": VERIFIED_DATE,
    },
    {
        "id": "sign-no-entry",
        "code": "R-03",
        "category": "regulatory",
        "categoryLabelBn": "বাধ্যতামূলক (Regulatory)",
        "categoryLabelEn": "Regulatory / Mandatory",
        "titleBn": "প্রবেশ নিষেধ (NO ENTRY)",
        "titleEn": "NO ENTRY",
        "purposeBn": "সামনের সড়ক বা লেনে সকল যানবাহনের প্রবেশ সম্পূর্ণ নিষিদ্ধ (সাধারণত একমুখী রাস্তার বিপরীত প্রান্তে থাকে)।",
        "purposeEn": "Entry prohibited for all vehicles ahead (commonly placed at the exit end of one-way streets).",
        "shape": "লাল বৃত্তে সাদা অনুভূমিক দাগ",
        "svgType": "no_entry",
        "reference": "BRTA Traffic Sign Manual / RTA 2018 Sec 45",
        "sourceUrl": "https://brta.gov.bd/",
        "lastVerifiedAt": VERIFIED_DATE,
    },
    {
        "id": "sign-speed-40",
        "code": "R-04",
        "category": "regulatory",
        "categoryLabelBn": "বাধ্যতামূলক (Regulatory)",
        "categoryLabelEn": "Regulatory / Mandatory",
        "titleBn": "সর্বোচ্চ গতিসীমা ৪০ কিমি/ঘণ্টা",
        "titleEn": "Maximum Speed Limit 40 km/h",
        "purposeBn": "এই সাইন অতিক্রমের পর যানবাহনের গতি ঘণ্টায় ৪০ কিলোমিটারের বেশি তোলা আইনত নিষিদ্ধ (শহর এলাকায় প্রচলিত)।",
        "purposeEn": "Vehicles must not exceed 40 km/h beyond this sign (standard urban car limit in Bangladesh).",
        "shape": "লাল বর্ডারযুক্ত সাদা বৃত্ত",
        "svgType": "speed_40",
        "reference": "Speed Limit Guidelines 2024 / RTA Sec 44",
        "sourceUrl": "https://brta.gov.bd/",
        "lastVerifiedAt": VERIFIED_DATE,
    },
    {
        "id": "sign-speed-30",
        "code": "R-05",
        "category": "regulatory",
        "categoryLabelBn": "বাধ্যতামূলক (Regulatory)",
        "categoryLabelEn": "Regulatory / Mandatory",
        "titleBn": "সর্বোচ্চ গতিসীমা ৩০ কিমি/ঘণ্টা",
        "titleEn": "Maximum Speed Limit 30 km/h",
        "purposeBn": "শহরাঞ্চলে মোটরসাইকেল এবং স্কুল বা বাজার এলাকার সামনে সকল যানের জন্য ৩০ কিমি/ঘণ্টা গতিসীমা নির্দেশ করে।",
        "purposeEn": "Indicates a 30 km/h maximum speed limit (urban motorcycle cap and school/market zones).",
        "shape": "লাল বর্ডারযুক্ত সাদা বৃত্ত",
        "svgType": "speed_30",
        "reference": "Speed Limit Guidelines 2024 / RTA Sec 44",
        "sourceUrl": "https://brta.gov.bd/",
        "lastVerifiedAt": VERIFIED_DATE,
    },
    {
        "id": "sign-no-overtaking",
        "code": "R-06",
        "category": "regulatory",
        "categoryLabelBn": "বাধ্যতামূলক (Regulatory)",
        "categoryLabelEn": "Regulatory / Mandatory",
        "titleBn": "ওভারটেকিং নিষেধ (NO OVERTAKING)",
        "titleEn": "NO OVERTAKING",
        "purposeBn": "ঝুঁকিপূর্ণ বাঁক, সেতু বা সরু সড়কে সামনের গাড়িকে অতিক্রম বা ওভারটেক করা সম্পূর্ণ নিষিদ্ধ।",
        "purposeEn": "Overtaking ahead is strictly prohibited due to curves, bridges, or limited sight distance.",
        "shape": "লাল বৃত্তে দুটি গাড়ি ও ক্রস",
        "svgType": "no_overtaking",
        "reference": "RTA 2018 Sec 49",
        "sourceUrl": "https://brta.gov.bd/",
        "lastVerifiedAt": VERIFIED_DATE,
    },
    {
        "id": "sign-no-parking",
        "code": "R-07",
        "category": "regulatory",
        "categoryLabelBn": "বাধ্যতামূলক (Regulatory)",
        "categoryLabelEn": "Regulatory / Mandatory",
        "titleBn": "পার্কিং নিষেধ (NO PARKING)",
        "titleEn": "NO PARKING",
        "purposeBn": "এই চিহ্নযুক্ত স্থানে কোনো মোটরসাইকেল বা প্রাইভেট কার পার্ক করে রাখা যাবে না।",
        "purposeEn": "Waiting or parking vehicles in this zone is prohibited; violators risk fines or towing.",
        "shape": "লাল বর্ডার ও নীল বৃত্তে একক কোণাকুণি দাগ",
        "svgType": "no_parking",
        "reference": "RTA 2018 Sec 47 & 90",
        "sourceUrl": "https://brta.gov.bd/",
        "lastVerifiedAt": VERIFIED_DATE,
    },
    {
        "id": "sign-no-uturn",
        "code": "R-08",
        "category": "regulatory",
        "categoryLabelBn": "বাধ্যতামূলক (Regulatory)",
        "categoryLabelEn": "Regulatory / Mandatory",
        "titleBn": "ইউ-টার্ন নিষেধ (NO U-TURN)",
        "titleEn": "NO U-TURN",
        "purposeBn": "এই মোড় বা ডিভাইডার অংশে গাড়ি ঘুরিয়ে বিপরীত দিকে যাওয়া (ইউ-টার্ন) নিষিদ্ধ।",
        "purposeEn": "Making a U-turn at this intersection or median opening is prohibited.",
        "shape": "লাল বৃত্তে কাটা ইউ-টার্ন তীর",
        "svgType": "no_uturn",
        "reference": "BRTA Traffic Sign Manual",
        "sourceUrl": "https://brta.gov.bd/",
        "lastVerifiedAt": VERIFIED_DATE,
    },
    {
        "id": "sign-no-horn",
        "code": "R-09",
        "category": "regulatory",
        "categoryLabelBn": "বাধ্যতামূলক (Regulatory)",
        "categoryLabelEn": "Regulatory / Mandatory",
        "titleBn": "হর্ন বাজানো নিষেধ (SILENT ZONE)",
        "titleEn": "NO HORNS / SILENT ZONE",
        "purposeBn": "হাসপাতাল, শিক্ষাপ্রতিষ্ঠান বা নীরব এলাকায় অপ্রয়োজনীয় হর্ন বাজানো আইনত দণ্ডনীয়।",
        "purposeEn": "Horns prohibited in silent zones such as hospitals, schools, and courts.",
        "shape": "লাল বৃত্তে কাটা হর্ন প্রতীক",
        "svgType": "no_horn",
        "reference": "Noise Pollution (Control) Rules & RTA 2018",
        "sourceUrl": "https://brta.gov.bd/",
        "lastVerifiedAt": VERIFIED_DATE,
    },
    {
        "id": "sign-one-way",
        "code": "R-10",
        "category": "regulatory",
        "categoryLabelBn": "বাধ্যতামূলক (Regulatory)",
        "categoryLabelEn": "Regulatory / Mandatory",
        "titleBn": "একমুখী সড়ক (ONE WAY)",
        "titleEn": "ONE-WAY TRAFFIC",
        "purposeBn": "সড়কে যানবাহন কেবল তীর চিহ্নিত এক দিকেই চলাচল করতে পারবে।",
        "purposeEn": "Traffic may proceed only in the direction indicated by the arrow.",
        "shape": "নীল আয়তক্ষেত্রে সাদা তীর",
        "svgType": "one_way",
        "reference": "BRTA Traffic Sign Manual",
        "sourceUrl": "https://brta.gov.bd/",
        "lastVerifiedAt": VERIFIED_DATE,
    },
    {
        "id": "sign-curve",
        "code": "W-01",
        "category": "warning",
        "categoryLabelBn": "সতর্কতামূলক (Warning)",
        "categoryLabelEn": "Warning / Cautionary",
        "titleBn": "সামনে বিপজ্জনক বাঁক (SHARP CURVE)",
        "titleEn": "SHARP CURVE AHEAD",
        "purposeBn": "সামনে সড়কে ডানে বা বামে তীব্র বাঁক রয়েছে; গতি কমিয়ে নিজ লেনে থাকুন।",
        "purposeEn": "Warns of a sharp bend ahead; reduce speed before entering the turn.",
        "shape": "লাল বর্ডারযুক্ত ত্রিভুজ (Triangle)",
        "svgType": "sharp_curve",
        "reference": "BRTA Traffic Sign Manual",
        "sourceUrl": "https://brta.gov.bd/",
        "lastVerifiedAt": VERIFIED_DATE,
    },
    {
        "id": "sign-zebra",
        "code": "W-02",
        "category": "warning",
        "categoryLabelBn": "সতর্কতামূলক (Warning)",
        "categoryLabelEn": "Warning / Cautionary",
        "titleBn": "সামনে জেব্রা ক্রসিং (PEDESTRIAN CROSSING)",
        "titleEn": "PEDESTRIAN CROSSING AHEAD",
        "purposeBn": "সামনে পথচারী পারাপারের জেব্রা ক্রসিং আছে; সতর্ক হয়ে গতি কমান ও পথচারীকে অগ্রাধিকার দিন।",
        "purposeEn": "Warns drivers of a pedestrian crossing ahead; slow down and prepare to yield.",
        "shape": "লাল বর্ডারযুক্ত ত্রিভুজ",
        "svgType": "pedestrian_ahead",
        "reference": "BRTA Traffic Sign Manual / RTA Sec 49",
        "sourceUrl": "https://brta.gov.bd/",
        "lastVerifiedAt": VERIFIED_DATE,
    },
    {
        "id": "sign-school",
        "code": "W-03",
        "category": "warning",
        "categoryLabelBn": "সতর্কতামূলক (Warning)",
        "categoryLabelEn": "Warning / Cautionary",
        "titleBn": "সামনে শিক্ষাপ্রতিষ্ঠান (SCHOOL AHEAD)",
        "titleEn": "SCHOOL ZONE AHEAD",
        "purposeBn": "সামনে স্কুল বা কলেজ থাকায় শিশু-শিক্ষার্থীরা সড়ক পার হতে পারে; গতি অবশ্যই সীমিত রাখুন ও হর্ন পরিহার করুন।",
        "purposeEn": "Indicates a school ahead; expect children crossing, reduce speed, and avoid honking.",
        "shape": "লাল বর্ডারযুক্ত ত্রিভুজ",
        "svgType": "school_ahead",
        "reference": "BRTA Traffic Sign Manual",
        "sourceUrl": "https://brta.gov.bd/",
        "lastVerifiedAt": VERIFIED_DATE,
    },
    {
        "id": "sign-railway",
        "code": "W-04",
        "category": "warning",
        "categoryLabelBn": "সতর্কতামূলক (Warning)",
        "categoryLabelEn": "Warning / Cautionary",
        "titleBn": "সামনে রেল ক্রসিং (RAILWAY CROSSING)",
        "titleEn": "LEVEL / RAILWAY CROSSING",
        "purposeBn": "সামনে রেললাইন অতিক্রম করছে; গেট খোলা থাকলেও উভয় দিক দেখে ও গতি কমিয়ে পার হোন।",
        "purposeEn": "Railway crossing ahead; slow down, observe warning gates/lights, and check both directions.",
        "shape": "লাল বর্ডারযুক্ত ত্রিভুজ",
        "svgType": "railway",
        "reference": "BRTA Traffic Sign Manual",
        "sourceUrl": "https://brta.gov.bd/",
        "lastVerifiedAt": VERIFIED_DATE,
    },
    {
        "id": "sign-bump",
        "code": "W-05",
        "category": "warning",
        "categoryLabelBn": "সতর্কতামূলক (Warning)",
        "categoryLabelEn": "Warning / Cautionary",
        "titleBn": "সামনে স্পিড ব্রেকার / উঁচু ঢিবি (SPEED BREAKER)",
        "titleEn": "SPEED BREAKER / HUMP AHEAD",
        "purposeBn": "সামনে গতি-রোধক রয়েছে; মোটরসাইকেল বা প্রাইভেট কারের ভারসাম্য ও সাসপেনশন রক্ষায় গতি কমান।",
        "purposeEn": "Road hump / speed breaker ahead; decelerate smoothly to maintain control.",
        "shape": "লাল বর্ডারযুক্ত ত্রিভুজ",
        "svgType": "speed_bump",
        "reference": "BRTA Traffic Sign Manual",
        "sourceUrl": "https://brta.gov.bd/",
        "lastVerifiedAt": VERIFIED_DATE,
    },
    {
        "id": "sign-roundabout",
        "code": "W-06",
        "category": "warning",
        "categoryLabelBn": "সতর্কতামূলক (Warning)",
        "categoryLabelEn": "Warning / Cautionary",
        "titleBn": "সামনে গোলচত্বর (ROUNDABOUT)",
        "titleEn": "ROUNDABOUT AHEAD",
        "purposeBn": "সামনে গোলচত্বর রয়েছে; প্রবেশের আগে ডান দিক থেকে আসা চলমান গাড়িকে পথ দিন এবং বাম দিক দিয়ে ঘুরুন।",
        "purposeEn": "Roundabout ahead; yield to vehicles already circulating from the right.",
        "shape": "লাল বর্ডারযুক্ত ত্রিভুজ / নীল বৃত্ত",
        "svgType": "roundabout",
        "reference": "BRTA Traffic Sign Manual",
        "sourceUrl": "https://brta.gov.bd/",
        "lastVerifiedAt": VERIFIED_DATE,
    },
    {
        "id": "sign-hospital",
        "code": "I-01",
        "category": "informatory",
        "categoryLabelBn": "তথ্যমূলক (Informatory)",
        "categoryLabelEn": "Informatory",
        "titleBn": "হাসপাতাল / জরুরি চিকিৎসা কেন্দ্র (HOSPITAL)",
        "titleEn": "HOSPITAL",
        "purposeBn": "নিকটে হাসপাতাল বা চিকিৎসা কেন্দ্র রয়েছে; অ্যাম্বুলেন্সকে পথ ছাড়ুন এবং শব্দদূষণ এড়িয়ে চলুন।",
        "purposeEn": "Indicates a nearby hospital; keep clear for ambulances and refrain from unnecessary honking.",
        "shape": "নীল বা সবুজ বর্গাকার বোর্ড",
        "svgType": "hospital",
        "reference": "BRTA Traffic Sign Manual",
        "sourceUrl": "https://brta.gov.bd/",
        "lastVerifiedAt": VERIFIED_DATE,
    },
    {
        "id": "sign-parking",
        "code": "I-02",
        "category": "informatory",
        "categoryLabelBn": "তথ্যমূলক (Informatory)",
        "categoryLabelEn": "Informatory",
        "titleBn": "অনুমোদিত পার্কিং স্থান (PARKING)",
        "titleEn": "PARKING ZONE",
        "purposeBn": "এই স্থানে নির্ধারিত নিয়মে বৈধভাবে মোটরসাইকেল বা প্রাইভেট কার পার্ক করা যাবে।",
        "purposeEn": "Designates an authorized parking zone for motor vehicles.",
        "shape": "নীল বর্গক্ষেত্রে সাদা 'P'",
        "svgType": "parking",
        "reference": "BRTA Traffic Sign Manual",
        "sourceUrl": "https://brta.gov.bd/",
        "lastVerifiedAt": VERIFIED_DATE,
    },
]

EMERGENCY_CONTACTS_DATA = [
    {
        "id": "emg-999",
        "nameBn": "জাতীয় জরুরি সেবা",
        "nameEn": "National Emergency Service",
        "phone": "999",
        "category": "national",
        "descriptionBn": "পুলিশ, ফায়ার সার্ভিস ও অ্যাম্বুলেন্স—সড়ক দুর্ঘটনা, মহাসড়কে নিরাপত্তা বা যেকোনো জরুরি সহায়তার জন্য ২৪/৭ টোল-ফ্রি।",
        "descriptionEn": "Police, Fire Service, and Ambulance assistance — 24/7 toll-free nationwide for road accidents, highway emergencies, and rescue.",
        "availability": "24/7 Toll-Free",
        "sourceName": "Bangladesh National Portal (bangladesh.gov.bd)",
        "sourceUrl": "https://bangladesh.gov.bd/",
        "isOfficial": True,
        "isEditable": False,
        "lastVerifiedAt": VERIFIED_DATE,
    },
    {
        "id": "emg-102",
        "nameBn": "ফায়ার সার্ভিস ও সিভিল ডিফেন্স (সরাসরি হটলাইন)",
        "nameEn": "Fire Service & Civil Defence Direct Hotline",
        "phone": "102",
        "category": "fire",
        "descriptionBn": "যানবাহনে অগ্নিকাণ্ড, দুর্ঘটনায় আটকে পড়া যাত্রী উদ্ধার এবং অ্যাম্বুলেন্স/দুর্যোগ সহায়তার সরাসরি হটলাইন।",
        "descriptionEn": "Direct hotline for vehicle fires, accident extrication rescue, and emergency fire/rescue dispatch.",
        "availability": "24/7 Hotline",
        "sourceName": "Bangladesh Fire Service & Civil Defence",
        "sourceUrl": "https://fireservice.gov.bd/",
        "isOfficial": True,
        "isEditable": False,
        "lastVerifiedAt": VERIFIED_DATE,
    },
    {
        "id": "emg-16438",
        "nameBn": "বিআরটিএ সেবা হটলাইন (BRTA)",
        "nameEn": "BRTA Official Service Hotline",
        "phone": "16438",
        "category": "transport",
        "descriptionBn": "গাড়ির রেজিস্ট্রেশন, ড্রাইভিং লাইসেন্স, ফিটনেস, ট্যাক্স টোকেন এবং বিআরটিএ সংক্রান্ত তথ্য ও অভিযোগের জন্য।",
        "descriptionEn": "Official BRTA helpline for vehicle registration, driving licenses, fitness certificates, tax tokens, and inquiries.",
        "availability": "Office Hours / Helpline",
        "sourceName": "Bangladesh Road Transport Authority (BRTA)",
        "sourceUrl": "https://brta.gov.bd/",
        "isOfficial": True,
        "isEditable": False,
        "lastVerifiedAt": VERIFIED_DATE,
    },
]

OFFICIAL_SOURCES_DATA = [
    {
        "id": "src-bdlaws",
        "nameBn": "সড়ক পরিবহন আইন, ২০১৮ (বাংলাদেশ আইন ও বিচার বিভাগ)",
        "nameEn": "Road Transport Act, 2018 (Laws of Bangladesh — Ministry of Law)",
        "descriptionBn": "২০১৮ সনের ৪৭ নং আইন — বাংলাদেশে মোটরযান নিয়ন্ত্রণ, লাইসেন্স, রেজিস্ট্রেশন, ফিটনেস এবং ট্রাফিক অপরাধের মূল আইন।",
        "descriptionEn": "Act No. 47 of 2018 — Primary legislation governing motor vehicles, licensing, registration, fitness, and traffic penalties.",
        "url": "https://bdlaws.minlaw.gov.bd/act-1175.html",
        "category": "legislation",
    },
    {
        "id": "src-brta",
        "nameBn": "বাংলাদেশ সড়ক পরিবহন কর্তৃপক্ষ (BRTA)",
        "nameEn": "Bangladesh Road Transport Authority (BRTA)",
        "descriptionBn": "রেজিস্ট্রেশন, ফিটনেস, ট্যাক্স টোকেন, ড্রাইভিং লাইসেন্স, গতিসীমা নির্দেশিকা এবং বিআরটিএ বিজ্ঞপ্তির মূল সরকারি ওয়েবসাইট।",
        "descriptionEn": "Official portal for vehicle registration, fitness, tax tokens, driving licenses, speed limit guidelines, and circulars.",
        "url": "https://brta.gov.bd/",
        "category": "authority",
    },
    {
        "id": "src-bsp",
        "nameBn": "বিআরটিএ সার্ভিস পোর্টাল (BSP)",
        "nameEn": "BRTA Service Portal (BSP)",
        "descriptionBn": "অনলাইন লার্নার আবেদন, স্মার্ট কার্ড লাইসেন্স যাচাই, ফিটনেস অ্যাপয়েন্টমেন্ট এবং সরকারি ফি ক্যালকুলেটর।",
        "descriptionEn": "Online portal for learner permits, driving license status, fitness appointments, and official fee payments.",
        "url": "https://bsp.brta.gov.bd/",
        "category": "portal",
    },
    {
        "id": "src-rthd",
        "nameBn": "সড়ক পরিবহন ও মহাসড়ক বিভাগ (RTHD) — আইন ও বিধিমালা",
        "nameEn": "Road Transport and Highways Division (RTHD) — Laws",
        "descriptionBn": "সড়ক পরিবহন বিধিমালা ২০২২, মহাসড়ক আইন ২০২১ এবং সরকারি গেজেট প্রকাশনার অফিসিয়াল সংগ্রহশালা।",
        "descriptionEn": "Official repository for Road Transport Rules 2022, Highways Act 2021, and government gazettes.",
        "url": "https://rthd.gov.bd/pages/laws",
        "category": "ministry",
    },
]


LEGAL_UPDATES_DATA = [
    {
        "id": "upd-speed-2024",
        "titleBn": "মোটরযানের গতিসীমা নির্দেশিকা, ২০২৪ জারি",
        "titleEn": "Motor Vehicle Speed Limit Guidelines, 2024 Issued",
        "summaryBn": "এক্সপ্রেসওয়েতে প্রাইভেট কারের সর্বোচ্চ গতি ৮০ ও মোটরসাইকেলের ৬০ কিমি/ঘণ্টা এবং শহরাঞ্চলে কার ৪০ ও বাইক ৩০ কিমি/ঘণ্টা নির্ধারণ করা হয়েছে।",
        "summaryEn": "Caps expressway speed at 80 km/h for private cars and 60 km/h for motorcycles; urban city limits set at 40 km/h (cars) and 30 km/h (motorcycles).",
        "fullDetailsBn": (
            "সড়ক পরিবহন আইন, ২০১৮-এর ধারা ৪৪ এবং সড়ক পরিবহন বিধিমালা, ২০২২-এর বিধি ১২৫(৪)-এর ক্ষমতাবলে সরকার "
            "'মোটরযানের গতিসীমা নির্দেশিকা, ২০২৪' জারি করেছে। এতে এক্সপ্রেসওয়ে (কার ৮০, বাইক ৬০), ক্যাটাগরি-এ জাতীয় মহাসড়ক "
            "(কার ৮০, বাইক ৫০), ক্যাটাগরি-বি ও আঞ্চলিক মহাসড়ক (কার ৭০, বাইক ৫০), জেলা সড়ক (কার ৬০, বাইক ৫০), "
            "সিটি কর্পোরেশন/পৌরসভা (কার ৪০, বাইক ৩০) এবং গ্রামীণ সড়কে বাইকের জন্য ২০ কিমি/ঘণ্টা সর্বোচ্চ সীমা নির্ধারিত হয়েছে।"
        ),
        "fullDetailsEn": (
            "Issued pursuant to Section 44 of the Road Transport Act 2018 and Rule 125(4) of the Road Transport Rules 2022, "
            "the Motor Vehicle Speed Limit Guidelines 2024 establish distinct maximum speeds by road class: Expressways "
            "(Cars 80 km/h, Motorcycles 60 km/h), Category-A National Highways (Cars 80, Motorcycles 50), Category-B & "
            "Regional Highways (Cars 70, Motorcycles 50), District Roads (Cars 60, Motorcycles 50), City Corporations & "
            "Municipalities (Cars 40, Motorcycles 30), and Rural Roads (Motorcycles 20 km/h)."
        ),
        "category": "traffic_regulation",
        "categoryLabelBn": "নতুন ট্রাফিক বিধিমালা",
        "categoryLabelEn": "New Traffic Regulations",
        "ruleNature": "published_rules",
        "publicationDate": "2024-05-08",
        "effectiveDate": "2024-05-08",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
        "sourceName": "Bangladesh Road Transport Authority (BRTA)",
        "sourceUrl": "https://brta.gov.bd/",
    },
    {
        "id": "upd-rtr-2022",
        "titleBn": "সড়ক পরিবহন বিধিমালা, ২০২২ গেজেট আকারে কার্যকর",
        "titleEn": "Road Transport Rules, 2022 Enforced via Gazette",
        "summaryBn": "শিক্ষানবিশ লাইসেন্সের মেয়াদ (৬ মাস), ড্রাইভিং লাইসেন্সের বয়সসীমা (১৮/২১), নম্বর প্লেট বিধি এবং ১২-পয়েন্ট ডিমেরিট কাঠামো বিস্তারিতভাবে নির্ধারিত হয়েছে।",
        "summaryEn": "Operationalizes learner permit validity (6 months), licensing age (18/21), retro-reflective number plate rules, and the 12-point demerit framework.",
        "fullDetailsBn": (
            "সড়ক পরিবহন ও মহাসড়ক বিভাগ (RTHD) কর্তৃক ২৭ ডিসেম্বর ২০২২ তারিখে এস.আর.ও নং ৩৮৮-আইন/২০২২-এর মাধ্যমে "
            "সড়ক পরিবহন বিধিমালা, ২০২২ প্রকাশিত ও কার্যকর হয়। এতে মোটরসাইকেল ও হালকা মোটরযানের অপেশাদার (১৮ বছর) ও "
            "পেশাদার (২১ বছর) লাইসেন্সের শর্ত, শিক্ষানবিশ কার্ড, ডিজিটাল নম্বর প্লেট ও ১২-পয়েন্ট ডিমেরিট প্রক্রিয়া বর্ণিত হয়েছে।"
        ),
        "fullDetailsEn": (
            "Published by the Road Transport and Highways Division (RTHD) on 27 December 2022 via S.R.O. No. 388-Law/2022, "
            "the Road Transport Rules 2022 detail licensing eligibility (age 18 non-professional / 21 professional, minimum Class 8), "
            "6-month learner permit procedures, retro-reflective plate specifications, and demerit enforcement."
        ),
        "category": "legal_update",
        "categoryLabelBn": "সড়ক পরিবহন আইন আপডেট",
        "categoryLabelEn": "Road Transport Legal Updates",
        "ruleNature": "published_rules",
        "publicationDate": "2022-12-27",
        "effectiveDate": "2022-12-27",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
        "sourceName": "Road Transport and Highways Division (RTHD)",
        "sourceUrl": "https://rthd.gov.bd/pages/laws",
    },
    {
        "id": "upd-plate-rule36",
        "titleBn": "মোটরসাইকেলের সামনের নম্বর প্লেট সংক্রান্ত বিধি ৩৬ সংশোধনী",
        "titleEn": "Amendment to Rule 36 on Motorcycle Front Number Plates",
        "summaryBn": "মোটরসাইকেলের নকশা অনুযায়ী সামনের অংশে রেট্রো-রিফ্লেক্টিভ ডিজিটাল নম্বর প্লেট লাগানোর মাপে বিআরটিএ সমন্বয় ক্ষমতা লাভ করেছে।",
        "summaryEn": "Clarifies BRTA authority to specify retro-reflective front plate sizes tailored to motorcycle body designs.",
        "fullDetailsBn": (
            "সড়ক পরিবহন বিধিমালা, ২০২২-এর বিধি ৩৬-এর সংশোধনী অনুযায়ী মোটরসাইকেলের সামনের দিকের গঠন ও নকশা অনুযায়ী "
            "অনুভূমিকভাবে বা উপযোগী মাপে রেট্রো-রিফ্লেক্টিভ ডিজিটাল নম্বর প্লেট ব্যবহারের বিষয়ে বিআরটিএ নির্দেশনা প্রদানের "
            "অধিকার রাখে। পেছনের ও সামনের উভয় নম্বর প্লেট স্পষ্টভাবে প্রদর্শন বাধ্যতামূলক।"
        ),
        "fullDetailsEn": (
            "Under the amendment to Rule 36 of the Road Transport Rules 2022, BRTA is empowered to approve horizontal or "
            "model-compatible retro-reflective front number plate sizing while maintaining mandatory front and rear visibility."
        ),
        "category": "vehicle_registration",
        "categoryLabelBn": "গাড়ি রেজিস্ট্রেশন আপডেট",
        "categoryLabelEn": "Vehicle Registration Updates",
        "ruleNature": "published_rules",
        "publicationDate": "2023-10-15",
        "effectiveDate": "2023-10-15",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
        "sourceName": "Bangladesh Road Transport Authority (BRTA)",
        "sourceUrl": "https://brta.gov.bd/",
    },
    {
        "id": "upd-bsp-online",
        "titleBn": "বিআরটিএ সার্ভিস পোর্টাল (BSP) মাধ্যমে লার্নার ও ফিটনেস অ্যাপয়েন্টমেন্ট",
        "titleEn": "Online Learner Permits & Fitness Appointments via BRTA Service Portal (BSP)",
        "summaryBn": "নতুন লার্নার ড্রাইভিং লাইসেন্স আবেদন, ফি পরিশোধ এবং ঢাকা/চট্টগ্রামে ফিটনেস নবায়ন অ্যাপয়েন্টমেন্ট অনলাইনে BSP-তে সম্পন্ন করতে হয়।",
        "summaryEn": "Applications for Learner Driving Licenses, fee payments, and Dhaka/Chattogram fitness inspection appointments run online through BSP.",
        "fullDetailsBn": (
            "বিআরটিএ সার্ভিস পোর্টাল (bsp.brta.gov.bd) ব্যবহার করে ঘরে বসেই শিক্ষানবিশ (লার্নার) ড্রাইভিং লাইসেন্সের আবেদন, "
            "অনলাইন ফি প্রদান, স্মার্ট কার্ড স্ট্যাটাস যাচাই এবং ঢাকা ও চট্টগ্রাম বিভাগের সার্কেল অফিসগুলোতে মোটরযানের "
            "ফিটনেস সার্টিফিকেট নবায়নের অনলাইন অ্যাপয়েন্টমেন্ট নেওয়া যাচ্ছে।"
        ),
        "fullDetailsEn": (
            "Through the official BRTA Service Portal (bsp.brta.gov.bd), citizens can apply for Learner Permits, pay fees "
            "digitally, track Smart Card Driving License issuance, and book mandatory online vehicle fitness appointments "
            "for Dhaka and Chattogram division BRTA circles."
        ),
        "category": "driving_license",
        "categoryLabelBn": "ড্রাইভিং লাইসেন্স আপডেট",
        "categoryLabelEn": "Driving License Updates",
        "ruleNature": "announcement",
        "publicationDate": "2024-01-15",
        "effectiveDate": "2024-01-15",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
        "sourceName": "BRTA Service Portal (BSP)",
        "sourceUrl": "https://bsp.brta.gov.bd/",
    },
    {
        "id": "upd-highways-2021",
        "titleBn": "মহাসড়ক আইন, ২০২১ ও তিন চাকার যান নিয়ন্ত্রণ",
        "titleEn": "Highways Act, 2021 & Expressway/National Highway Enforcement",
        "summaryBn": "জাতীয় মহাসড়ক ও এক্সপ্রেসওয়েতে নির্ধারিত গতিসীমা ও লেন শৃঙ্খলা মানা বাধ্যতামূলক; তিন চাকার ধীরগতির যান মহাসড়কে নিষিদ্ধ।",
        "summaryEn": "Enforces lane discipline and speed compliance on national highways and expressways while prohibiting slow three-wheelers on highways.",
        "fullDetailsBn": (
            "মহাসড়ক আইন, ২০২১ এবং সরকারি প্রজ্ঞাপন অনুযায়ী এক্সপ্রেসওয়ে ও জাতীয় মহাসড়কে নিরাপত্তার স্বার্থে তিন চাকার যান "
            "চলাচল নিষিদ্ধ এবং প্রাইভেট কার ও মোটরসাইকেল চালকদের নির্ধারিত সার্ভিস লেন, টোল প্লাজা নিয়ম ও গতিসীমা মেনে চলতে হয়।"
        ),
        "fullDetailsEn": (
            "Under the Highways Act 2021, three-wheelers are prohibited on expressways and national/regional highways, while "
            "private car and motorcycle operators must use service lanes where provided and obey posted highway speed limits."
        ),
        "category": "gov_notification",
        "categoryLabelBn": "সরকারি প্রজ্ঞাপন",
        "categoryLabelEn": "Government Notifications",
        "ruleNature": "enacted_law",
        "publicationDate": "2021-12-01",
        "effectiveDate": "2021-12-01",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
        "sourceName": "Road Transport and Highways Division (RTHD)",
        "sourceUrl": "https://rthd.gov.bd/pages/laws",
    },
    {
        "id": "upd-insurance-sec60",
        "titleBn": "মোটরযান বীমা (ধারা ৬০) সংক্রান্ত প্রস্তাবিত সংশোধনী নোট",
        "titleEn": "Draft Amendment Note: Motor Vehicle Insurance (Section 60)",
        "summaryBn": "২০২০-এ বাধ্যতামূলক থার্ড-পার্টি বীমা শিথিল করা হলেও সড়ক পরিবহন আইন সংশোধনীর খসড়ায় বীমা বিধান পুনরায় বাধ্যতামূলক করার প্রস্তাব রয়েছে (এটি খসড়া প্রস্তাব, চূড়ান্ত গেজেট নয়)।",
        "summaryEn": "Note: While compulsory third-party insurance was relaxed in 2020 in favor of the Assistance Fund, draft amendments propose reinstating mandatory insurance (proposed amendment, verify latest Gazette).",
        "fullDetailsBn": (
            "সড়ক পরিবহন আইন, ২০১৮-এর ধারা ৬০ অনুযায়ী গাড়ির থার্ড-পার্টি বীমা বাধ্যতামূলক রাখার বিষয়টি ২০২০ সালে শিথিল করে "
            "ধারা ৫৩-এর আর্থিক সহায়তা তহবিল চালু করা হয়েছিল। পরবর্তীতে সরকার আইনটি সংশোধনের খসড়ায় ধারা ৬০(২) লঙ্ঘনে "
            "জরিমানার বিধান যুক্ত করার প্রস্তাব করে। এটি প্রস্তাবিত সংশোধনী হিসেবে চিহ্নিত—কার্যকর গেজেট প্রকাশিত হলে যাচাই করুন।"
        ),
        "fullDetailsEn": (
            "Following the 2020 relaxation of mandatory third-party insurance in favor of Section 53's Financial Assistance Fund, "
            "draft amendments to the Road Transport Act proposed reinstating mandatory vehicle insurance under Section 60(2). "
            "Clearly marked as a Proposed Amendment — always verify active Bangladesh Gazette status before relying on draft terms."
        ),
        "category": "legal_update",
        "categoryLabelBn": "সড়ক পরিবহন আইন আপডেট",
        "categoryLabelEn": "Road Transport Legal Updates",
        "ruleNature": "proposed_amendment",
        "publicationDate": "2024-03-20",
        "effectiveDate": "Pending Gazette / Draft",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "amendment_note",
        "sourceName": "Road Transport and Highways Division (RTHD)",
        "sourceUrl": "https://rthd.gov.bd/pages/laws",
    },
    {
        "id": "upd-safety-helmet-belt",
        "titleBn": "মোটরসাইকেল হেলমেট ও প্রাইভেট কার সিটবেল্ট সচেতনতা পরামর্শ",
        "titleEn": "BRTA Advisory: Standard Helmets & Seat Belt Compliance",
        "summaryBn": "চালক ও পিলিয়ন উভয়ের জন্য চিবুকের ফিতাসহ বিএসটিআই মানসম্মত হেলমেট এবং গাড়িতে সিটবেল্ট বাঁধা জীবনরক্ষাকারী ও আইনগতভাবে বাধ্যতামূলক।",
        "summaryEn": "BRTA reminds riders and pillions to fasten chin-strapped BSTI-grade helmets and car occupants to wear seat belts on all trips.",
        "fullDetailsBn": (
            "বিআরটিএ-র সড়ক নিরাপত্তা প্রচারণায় জানানো হয়েছে যে অধিকাংশ মোটরসাইকেল দুর্ঘটনায় মাথায় আঘাতে প্রাণহানি ঘটে। "
            "তাই স্ট্র্যাপ আটকানো পূর্ণ সুরক্ষামূলক হেলমেট পরা এবং প্রাইভেট কারে চালক ও সামনের যাত্রীর সিটবেল্ট বাঁধা "
            "অবশ্যই নিশ্চিত করতে হবে।"
        ),
        "fullDetailsEn": (
            "BRTA road safety advisories emphasize that fastened full-coverage helmets drastically lower head-injury fatalities "
            "on motorcycles, while fastened seat belts are essential for airbag safety in private cars."
        ),
        "category": "road_safety",
        "categoryLabelBn": "সড়ক নিরাপত্তা ঘোষণা",
        "categoryLabelEn": "Road Safety Announcements",
        "ruleNature": "safety_advice",
        "publicationDate": "2024-06-01",
        "effectiveDate": "Ongoing Advisory",
        "lastVerifiedAt": VERIFIED_DATE,
        "verificationStatus": "verified",
        "sourceName": "Bangladesh Road Transport Authority (BRTA)",
        "sourceUrl": "https://brta.gov.bd/",
    },
]
