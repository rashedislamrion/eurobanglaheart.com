(() => {
  'use strict';

  const REVIEW_ORIGIN = 'http://127.0.0.1:4173';
  const CONNECTOR_X = {
    consultations: '140',
    diagnostics: '600',
    directions: '1060'
  };

  /**
   * Single contact data adapter for safe public defaults vs. private localhost review.
   * Keep publishContacts = false until the clinic owner confirms assets and preferred inbox.
   */
  const ContactAdapter = {
    publishContacts: false,
    isLocalReview: false,
    lead: null,
    defaults: {
      phoneMasked: {
        en: '019XX XXX500',
        bn: '০১৯XX XXX৫০০'
      },
      addressMasked: {
        en: 'Block D, Lalmatia, Mohammadpur, Dhaka 1207 (street number masked in public build)',
        bn: 'ব্লক ডি, লালমাটিয়া, মোহাম্মদপুর, ঢাকা ১২০৭ (পাবলিক প্রিভিউতে হোল্ডিং নম্বর গোপন রাখা হয়েছে)'
      },
      phoneContactMasked: {
        en: '019XX XXX500 (masked · no live dialling)',
        bn: '০১৯XX XXX৫০০ (গোপনকৃত · সরাসরি কল যুক্ত নয়)'
      },
      emailMasked: {
        en: 'eurobangla•••••@gmail.com (two Gmail variants found in directories — confirm preferred inbox)',
        bn: 'eurobangla•••••@gmail.com (ডিরেক্টরিতে দুটি জিমেইল পাওয়া গেছে — সঠিক ইনবক্স নিশ্চিত করুন)'
      },
      socialMasked: {
        en: 'Directory Facebook & map lookup masked in deployed preview (publishContacts = false)',
        bn: 'ডেপ্লয়েড প্রিভিউতে ফেসবুক ও ম্যাপ লিংক গোপন রাখা হয়েছে (publishContacts = false)'
      }
    }
  };

  const I18N = {
    en: {
      docTitle: 'Euro-Bangla Heart Hospital Ltd. · Block D, Lalmatia · Concept Demo',
      skipLink: 'Skip to main content',
      conceptBarLabel: 'Concept status',
      conceptArea: 'Block D · Lalmatia · Dhaka',
      brandHomeAria: 'Euro-Bangla Heart Hospital Ltd. home',
      brandName: 'Euro-Bangla Heart Hospital Ltd.',
      primaryNavAria: 'Primary navigation',
      navOverview: 'Overview',
      navEnquiry: 'Enquiry',
      navVisit: 'Visit guide',
      navFaq: 'FAQ',
      navContact: 'Contact',
      langSwitchAria: 'Language switch',
      planVisit: 'Plan a visit',
      openMenuAria: 'Open navigation menu',
      mobileNavAria: 'Mobile navigation',
      mobileDestAria: 'Mobile destinations',
      drawerTitle: 'Navigation',
      closeMenuAria: 'Close navigation menu',
      drawerNote: 'Concept demo only · Confirm times by phone before travelling.',
      heroTag: 'Block D · Dhaka',
      heroHeadline: 'Heart care<br><span>in Lalmatia.</span>',
      heroSub: 'Find the right enquiry for a consultation, diagnostic visit or directions to Block D.',
      heroCta: 'Choose an enquiry',
      heroPhoneAria: 'View reception number status in Contact section',
      heroImgAlt: 'Blue-toned medical stethoscope close-up (illustrative stock photo only, not a photograph of the hospital)',
      reviewLogoLabel: 'Euro-Bangla (Directory ref)',
      ticketLabel: 'Visit guide',
      ticketTitle: 'লালমাটিয়ায় হৃদরোগ সেবা',
      stripTitle: 'Three reception enquiry paths · One main line',
      mainLineLabel: 'Main reception:',
      enquiryTablistAria: 'Reception enquiry options',
      choiceConsultations: 'Consultations',
      choiceDiagnostics: 'Diagnostics',
      choiceDirections: 'Directions',
      detailKicker: 'Selected receptionist enquiry',
      detailHeading: 'Prepared call script & reception check',
      detailSubnote: 'All three options confirm details through the same hospital reception number. No call is placed automatically.',
      p1Title: 'Consultations · Doctor chamber timing',
      p1Body: 'Ask reception which cardiologists or visiting consultants are available on your intended day, and confirm the afternoon or evening serial desk before leaving home.',
      sharedPhoneLabel: 'Same reception line',
      phoneScopeLabel: 'Scope',
      phoneScopeValue: 'Hospital general reception (not a personal doctor line)',
      banglaQuestionLabel: 'Prepared Bangla question',
      noDialNote: 'Copy text only · No auto-dial',
      p1EnQuestion: 'English reference: "Hello, I would like to ask Euro-Bangla Heart Hospital Ltd. about consultation schedules. Which hours and reception desk should I confirm before visiting?"',
      copyConsultAria: 'Copy Bangla consultation enquiry question',
      copyBnBtn: 'Copy Bangla question',
      p2Title: 'Diagnostics · Test desk & preparation',
      p2Body: 'Confirm test availability, fasting or preparation instructions, and report collection times directly with reception before scheduling your trip to Lalmatia.',
      p2ScopeValue: 'Same main hospital desk for diagnostic schedules',
      p2EnQuestion: 'English reference: "Hello, I would like to ask Euro-Bangla Heart Hospital Ltd. about diagnostic test timings and preparation. When should I confirm before visiting?"',
      copyDiagAria: 'Copy Bangla diagnostics enquiry question',
      p3Title: 'Directions · Block D, Lalmatia entry',
      p3Body: 'Confirm the exact Block D gate and current reception floor before travelling through Mohammadpur traffic. Public previews mask the house number until owner review.',
      areaLabel: 'Area',
      p3EnQuestion: 'English reference: "Hello, I would like to ask Euro-Bangla Heart Hospital Ltd. about exact directions and entry to Block D, Lalmatia. When should I confirm arrival?"',
      copyDirAria: 'Copy Bangla directions enquiry question',
      visitKicker: 'Visit guide · Before you travel',
      visitHeading: 'Before setting out, confirm the address and visiting hours by phone.',
      visitDirectoryWarning: 'Directory listings do not imply emergency coverage. Confirm regular opening hours and holiday closures directly with the hospital desk.',
      locHospitalTag: 'Hospital Building · Block D',
      locHospitalTitle: 'Euro-Bangla Heart Hospital Ltd.',
      locHospitalDesc: 'General hospital reception, diagnostic desk, and wayfinding enquiries route through one listed reception number.',
      locDoctorTag: 'Separate · Doctors’ profiles',
      locDoctorTitle: 'Individual consulting doctor listings',
      locDoctorDesc: 'External consulting doctor pages are separate from the hospital’s main administrative listing and sometimes show a different Gmail address. Always confirm an individual doctor’s room and sitting days via hospital reception.',
      copyEnquiryLabel: 'Copyable general enquiry',
      visitEnquiryTemplate: 'Hello, I would like to ask Euro-Bangla Heart Hospital Ltd. about visiting hours and Block D directions. Which location and time should I confirm?',
      copyVisitAria: 'Copy general Bangla enquiry message',
      copyVisitBtn: 'Copy Bangla visit enquiry',
      faqKicker: 'Logistics FAQ',
      faqHeading: 'Three quick checks before calling',
      faq1Q: 'How should I confirm consultation or test timings?',
      faq1A: 'Call the hospital’s single listed reception line to verify whether a specific doctor or test counter is open on that day. Directory listings do not imply emergency or 24-hour coverage.',
      faq2Q: 'Why are hospital location details separated from doctors’ profiles?',
      faq2A: 'Public directories and individual doctors’ pages list different contact emails and schedules. Separating the hospital’s Block D reception block from individual doctor profiles avoids outdated chamber assumptions.',
      faq3Q: 'Why are phone, email and bookings masked in the public preview?',
      faq3A: 'This is an independent design concept with publishContacts disabled. Full directory phone, email, Facebook link, and street address appear only on the private local review server until the hospital confirms its preferred inbox and assets.',
      contactKicker: 'Contact & verification state',
      contactHeading: 'Branch contact details (safe preview)',
      reviewModeBadge: 'Private localhost review mode active',
      contactBranchLabel: 'Branch & locality',
      scopeHospital: 'Block D · Lalmatia',
      contactPhoneLabel: 'Reception phone',
      scopeMasked: 'Public masked preview',
      scopeListed: 'Listed organisation contact',
      contactEmailLabel: 'Email inbox',
      scopePending: 'Needs owner inbox confirmation',
      contactSocialLabel: 'Social & map reference',
      scopeDomain: 'eurobanglaheart.com · proposal only',
      copyTextBtn: 'Copy',
      copyAddrAria: 'Copy hospital address',
      copyPhoneAria: 'Copy reception phone number',
      copyEmailAria: 'Copy directory email address',
      copySocialAria: 'Copy Facebook directory URL',
      refsKicker: 'Localhost review only · Excluded from public builds',
      refsHeading: 'Client directory references (unconfirmed)',
      refsNote: 'These files are loaded strictly from /__review/images/ on 127.0.0.1:4173 for owner verification. Small historic photos are unsuitable as proof of the current building, and no staff roles are inferred.',
      refLogoDesc: 'Moumachi listing logo — request official vector/SVG before launch.',
      refBannerDesc: 'Moumachi address banner (may be outdated).',
      refExtDesc: 'Historic exterior thumbnail — unconfirmed facade; not enlarged.',
      refIntDesc: 'Waiting area thumbnail — not enlarged; request current photos.',
      creditCaption: 'Illustrative photo only (./media/editorial.jpg): Jet Stouten / Unsplash (unsplash.com/license). This does not depict, identify or endorse the clinic or its personnel.',
      creditFonts: 'Local typography: Plus Jakarta Sans & Noto Sans Bengali (SIL OFL licences in ./fonts/). Proposed domain: eurobanglaheart.com (unverified proposal only).',
      footLeft: 'Concept only · No bookings',
      footRight: 'Illustrative photo · 09',
      copiedDone: 'Copied to clipboard.',
      copiedFallback: 'Text selected — press Ctrl/Cmd+C to copy.'
    },
    bn: {
      docTitle: 'ইউরো-বাংলা হার্ট হসপিটাল লি. · ব্লক ডি, লালমাটিয়া · ডিজাইন ডেমো',
      skipLink: 'মূল অংশে যান',
      conceptBarLabel: 'ডেমোর অবস্থা',
      conceptArea: 'ব্লক ডি · লালমাটিয়া · ঢাকা',
      brandHomeAria: 'ইউরো-বাংলা হার্ট হসপিটাল লি. হোম',
      brandName: 'ইউরো-বাংলা হার্ট হসপিটাল লি.',
      primaryNavAria: 'মূল নেভিগেশন',
      navOverview: 'সংক্ষিপ্ত পরিচিতি',
      navEnquiry: 'যোগাযোগের কারণ',
      navVisit: 'ভিজিট গাইড',
      navFaq: 'সাধারণ প্রশ্ন',
      navContact: 'যোগাযোগ',
      langSwitchAria: 'ভাষা পরিবর্তন',
      planVisit: 'ভিজিট পরিকল্পনা',
      openMenuAria: 'নেভিগেশন মেনু খুলুন',
      mobileNavAria: 'মোবাইল নেভিগেশন',
      mobileDestAria: 'মোবাইল মেনু লিংকসমূহ',
      drawerTitle: 'মেনু',
      closeMenuAria: 'নেভিগেশন মেনু বন্ধ করুন',
      drawerNote: 'এটি শুধুমাত্র ডিজাইন ডেমো · রওনা হওয়ার আগে ফোনে সময় নিশ্চিত করুন।',
      heroTag: 'ব্লক ডি · ঢাকা',
      heroHeadline: 'লালমাটিয়ায় <span>হৃদরোগ সেবা</span>',
      heroSub: 'ডাক্তার দেখানো, পরীক্ষার তথ্য বা ঠিকানার জন্য যোগাযোগের পথ বেছে নিন।',
      heroCta: 'যোগাযোগের কারণ',
      heroPhoneAria: 'যোগাযোগ অংশে রিসেপশন নম্বরের তথ্য দেখুন',
      heroImgAlt: 'নীল পটভূমিতে স্টেথোস্কোপের ক্লোজ-আপ ছবি (শুধুমাত্র নমুনা স্টক ছবি, হাসপাতালের ছবি নয়)',
      reviewLogoLabel: 'ইউরো-বাংলা (ডিরেক্টরি তথ্য)',
      ticketLabel: 'ভিজিট গাইড',
      ticketTitle: 'লালমাটিয়ায় হৃদরোগ সেবা',
      stripTitle: 'রিসেপশনে কথা বলার তিনটি পথ · একই মূল নম্বর',
      mainLineLabel: 'মূল রিসেপশন:',
      enquiryTablistAria: 'রিসেপশন যোগাযোগের বিকল্পসমূহ',
      choiceConsultations: 'পরামর্শ',
      choiceDiagnostics: 'পরীক্ষা',
      choiceDirections: 'দিকনির্দেশনা',
      detailKicker: 'নির্বাচিত রিসেপশন বার্তা',
      detailHeading: 'ফোনে কথা বলার প্রস্তুত বাংলা প্রশ্ন',
      detailSubnote: 'তিনটি বিষয়ের জন্যই হাসপাতালের একই রিসেপশন নম্বরে যোগাযোগ করা হয়। কোনো কল স্বয়ংক্রিয়ভাবে যুক্ত হবে না।',
      p1Title: 'পরামর্শ · ডাক্তারের চেম্বারের সময়সূচি',
      p1Body: 'বাড়ি থেকে রওনা হওয়ার আগে রিসেপশনে কল করে নির্দিষ্ট দিনে কোন কার্ডিওলজিস্ট বা কনসালট্যান্ট বসবেন এবং সিরিয়ালের সময় জেনে নিন।',
      sharedPhoneLabel: 'একই রিসেপশন নম্বর',
      phoneScopeLabel: 'পরিধি',
      phoneScopeValue: 'হাসপাতালের সাধারণ রিসেপশন (ব্যক্তিগত ডাক্তারের নম্বর নয়)',
      banglaQuestionLabel: 'প্রস্তুতকৃত বাংলা প্রশ্ন',
      noDialNote: 'শুধুমাত্র কপি করুন · অটো-ডায়াল নয়',
      p1EnQuestion: 'ইংরেজি সারসংক্ষেপ: "Hello, I would like to ask Euro-Bangla Heart Hospital Ltd. about consultation schedules. Which hours and reception desk should I confirm before visiting?"',
      copyConsultAria: 'পরামর্শ সংক্রান্ত বাংলা প্রশ্ন কপি করুন',
      copyBnBtn: 'বাংলা প্রশ্ন কপি করুন',
      p2Title: 'পরীক্ষা · ডায়াগনস্টিক ডেস্ক ও প্রস্তুতি',
      p2Body: 'লালমাটিয়ায় আসার আগে পরীক্ষার সময়সূচি, খালি পেটে আসার নিয়ম এবং রিপোর্ট সংগ্রহের সময় সরাসরি রিসেপশন থেকে নিশ্চিত হয়ে নিন।',
      p2ScopeValue: 'পরীক্ষার সময়ের জন্য একই মূল হাসপাতাল ডেস্ক',
      p2EnQuestion: 'ইংরেজি সারসংক্ষেপ: "Hello, I would like to ask Euro-Bangla Heart Hospital Ltd. about diagnostic test timings and preparation. When should I confirm before visiting?"',
      copyDiagAria: 'পরীক্ষা সংক্রান্ত বাংলা প্রশ্ন কপি করুন',
      p3Title: 'দিকনির্দেশনা · লালমাটিয়া ব্লক ডি-তে প্রবেশ',
      p3Body: 'মোহাম্মদপুরের যানজটে বের হওয়ার আগে ব্লক ডি-এর সঠিক গেট ও রিসেপশনের তলা ফোনে জেনে নিন। মালিকানার অনুমোদন ছাড়া পাবলিক প্রিভিউতে হোল্ডিং নম্বর গোপন রাখা হয়েছে।',
      areaLabel: 'এলাকা',
      p3EnQuestion: 'ইংরেজি সারসংক্ষেপ: "Hello, I would like to ask Euro-Bangla Heart Hospital Ltd. about exact directions and entry to Block D, Lalmatia. When should I confirm arrival?"',
      copyDirAria: 'দিকনির্দেশনা সংক্রান্ত বাংলা প্রশ্ন কপি করুন',
      visitKicker: 'ভিজিট গাইড · রওনা হওয়ার আগে',
      visitHeading: 'রওনা হওয়ার আগে ফোনে ঠিকানা ও সময় জেনে নিন।',
      visitDirectoryWarning: 'অনলাইন ডিরেক্টরির সময়সূচি জরুরি বা ২৪ ঘণ্টা সেবা নির্দেশ করে না। নিয়মিত খোলা থাকার সময় সরাসরি রিসেপশন থেকে জেনে নিন।',
      locHospitalTag: 'হাসপাতাল ভবন · ব্লক ডি',
      locHospitalTitle: 'ইউরো-বাংলা হার্ট হসপিটাল লি.',
      locHospitalDesc: 'হাসপাতালের সাধারণ রিসেপশন, পরীক্ষার ডেস্ক ও ঠিকানা সংক্রান্ত সব তথ্য একই তালিকাভুক্ত নম্বরের মাধ্যমে পাওয়া যায়।',
      locDoctorTag: 'পৃথক তথ্য · ডাক্তারদের প্রোফাইল',
      locDoctorTitle: 'স্বতন্ত্র কনসালটিং ডাক্তারদের তালিকা',
      locDoctorDesc: 'বাইরের ডাক্তারদের ব্যক্তিগত প্রোফাইল পেজ হাসপাতালের মূল তালিকার থেকে আলাদা এবং সেখানে ভিন্ন জিমেইল থাকতে পারে। নির্দিষ্ট ডাক্তারের কক্ষ ও বসার দিন সবসময় হাসপাতাল রিসেপশন থেকে যাচাই করুন।',
      copyEnquiryLabel: 'কপি করার জন্য সাধারণ বার্তা',
      visitEnquiryTemplate: 'ইংরেজি সংস্করণ: "Hello, I would like to ask Euro-Bangla Heart Hospital Ltd. about visiting hours and Block D directions. Which location and time should I confirm?"',
      copyVisitAria: 'সাধারণ বাংলা ভিজিট প্রশ্ন কপি করুন',
      copyVisitBtn: 'বাংলা বার্তা কপি করুন',
      faqKicker: 'যাতায়াত ও তথ্য বিষয়ক প্রশ্ন',
      faqHeading: 'কল করার আগে তিনটি জরুরি তথ্য',
      faq1Q: 'পরামর্শ বা পরীক্ষার সঠিক সময় কীভাবে নিশ্চিত করব?',
      faq1A: 'রওনা হওয়ার আগে হাসপাতালের একই রিসেপশন নম্বরে ফোন করে নির্দিষ্ট ডাক্তার বা ডায়াগনস্টিক ডেস্ক খোলা আছে কি না জেনে নিন। ডিরেক্টরির সময়সূচি জরুরি সেবা নির্দেশ করে না।',
      faq2Q: 'হাসপাতালের ঠিকানা ও ডাক্তারদের প্রোফাইল কেন আলাদা দেখানো হয়েছে?',
      faq2A: 'বিভিন্ন ডিরেক্টরি ও ডাক্তারদের আলাদা পেজে ভিন্ন ইমেইল ও সময় পাওয়া যায়। হাসপাতালের ব্লক ডি রিসেপশনকে ব্যক্তিগত ডাক্তারের তালিকা থেকে আলাদা রাখায় বিভ্রান্তি এড়ানো যায়।',
      faq3Q: 'পাবলিক প্রিভিউতে ফোন, ইমেইল ও বুকিং কেন বন্ধ বা গোপন রাখা হয়েছে?',
      faq3A: 'এটি অনুমোদন-পূর্ববর্তী একটি স্বতন্ত্র ডেমো (publishContacts = false)। প্রতিষ্ঠান সঠিক ইমেইল ও তথ্য নিশ্চিত না করা পর্যন্ত পূর্ণাঙ্গ নম্বর, ইমেইল ও ঠিকানা কেবল প্রাইভেট লোকাল রিভিউ সার্ভারে দেখা যাবে।',
      contactKicker: 'যোগাযোগ ও যাচাইয়ের অবস্থা',
      contactHeading: 'শাখার যোগাযোগের তথ্য (নিরাপদ প্রিভিউ)',
      reviewModeBadge: 'প্রাইভেট লোকালহোস্ট রিভিউ মোড চালু আছে',
      contactBranchLabel: 'শাখা ও এলাকা',
      scopeHospital: 'ব্লক ডি · লালমাটিয়া',
      contactPhoneLabel: 'রিসেপশন ফোন',
      scopeMasked: 'পাবলিক গোপনকৃত প্রিভিউ',
      scopeListed: 'তালিকাভুক্ত প্রাতিষ্ঠানিক যোগাযোগ',
      contactEmailLabel: 'ইমেইল ইনবক্স',
      scopePending: 'মালিকপক্ষের নিশ্চিতকরণ প্রয়োজন',
      contactSocialLabel: 'সোশ্যাল ও ম্যাপ রেফারেন্স',
      scopeDomain: 'eurobanglaheart.com · প্রস্তাবিত ডোমেইন মাত্র',
      copyTextBtn: 'কপি',
      copyAddrAria: 'হাসপাতালের ঠিকানা কপি করুন',
      copyPhoneAria: 'রিসেপশন ফোন নম্বর কপি করুন',
      copyEmailAria: 'ডিরেক্টরি ইমেইল কপি করুন',
      copySocialAria: 'ফেসবুক ডিরেক্টরি লিংক কপি করুন',
      refsKicker: 'শুধুমাত্র লোকালহোস্ট রিভিউ · পাবলিক সাইটে যুক্ত নয়',
      refsHeading: 'ডিরেক্টরি থেকে প্রাপ্ত রেফারেন্স (অযাচাইকৃত)',
      refsNote: 'এই ছবিগুলো শুধুমাত্র 127.0.0.1:4173-এ /__review/images/ থেকে মালিকের যাচাইয়ের জন্য দেখানো হচ্ছে। ছোট পুরোনো ছবি বর্তমান ভবনের প্রমাণ হিসেবে উপযুক্ত নয় এবং এখান থেকে কোনো কর্মীর পদবি অনুমান করা হয়নি।',
      refLogoDesc: 'মৌমাছি ডিরেক্টরির লোগো — প্রকাশের আগে অফিশিয়াল SVG/PNG লোগো সংগ্রহ করুন।',
      refBannerDesc: 'মৌমাছি ঠিকানা ব্যানার (পুরোনো হতে পারে)।',
      refExtDesc: 'ভবনের পুরোনো থাম্বনেইল — সম্মুখভাগ নিশ্চিত নয়; বড় করা হয়নি।',
      refIntDesc: 'অপেক্ষা কক্ষের ছোট থাম্বনেইল — বড় করা হয়নি; নতুন ছবি প্রয়োজন।',
      creditCaption: 'নমুনা ছবি মাত্র (./media/editorial.jpg): Jet Stouten / Unsplash (unsplash.com/license)। এটি ক্লিনিক বা এর কোনো কর্মীকে চিহ্নিত বা প্রতিনিধিত্ব করে না।',
      creditFonts: 'লোকাল ফন্ট: Plus Jakarta Sans ও Noto Sans Bengali (./fonts/ ফোল্ডারে SIL OFL লাইসেন্স)। প্রস্তাবিত ডোমেইন: eurobanglaheart.com (যাচাইকৃত নয়)।',
      footLeft: 'শুধুমাত্র ডেমো · বুকিং চালু নেই',
      footRight: 'নমুনা ছবি · ০৯',
      copiedDone: 'ক্লিপবোর্ডে কপি হয়েছে।',
      copiedFallback: 'টেক্সট নির্বাচিত হয়েছে — কপি করতে Ctrl/Cmd+C চাপুন।'
    }
  };

  let currentLang = 'en';
  let currentChoice = 'consultations';
  let lastFocusedBeforeDrawer = null;

  const langButtons = Array.from(document.querySelectorAll('.lang-btn'));
  const choiceTabs = Array.from(document.querySelectorAll('[role="tab"][data-choice]'));
  const detailPanels = Array.from(document.querySelectorAll('[role="tabpanel"][data-panel]'));
  const connectorDot = document.getElementById('connector-dot');
  const faqTriggers = Array.from(document.querySelectorAll('.faq-trigger'));
  const navToggle = document.getElementById('nav-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerClose = document.getElementById('drawer-close');
  const drawerLinks = Array.from(document.querySelectorAll('[data-drawer-link]'));

  function applyContactValues() {
    const lang = currentLang;
    const isReview = ContactAdapter.isLocalReview && ContactAdapter.lead;
    const lead = ContactAdapter.lead;

    const phoneText = isReview ? lead.phoneDisplay : ContactAdapter.defaults.phoneMasked[lang];
    const addrText = isReview ? lead.addressListing : ContactAdapter.defaults.addressMasked[lang];

    document.querySelectorAll('[data-contact-phone]').forEach((el) => {
      el.textContent = phoneText;
    });

    document.querySelectorAll('[data-contact-address]').forEach((el) => {
      el.textContent = addrText;
    });

    const addrVal = document.getElementById('contact-address-val');
    const phoneVal = document.getElementById('contact-phone-val');
    const emailVal = document.getElementById('contact-email-val');
    const socialVal = document.getElementById('contact-social-val');
    const phonePill = document.getElementById('phone-role-pill');

    if (isReview) {
      if (addrVal) addrVal.textContent = lead.addressListing;
      if (phoneVal) phoneVal.textContent = `${lead.phoneDisplay} (${lead.phone})`;
      if (emailVal) emailVal.textContent = lead.email;
      if (socialVal) socialVal.textContent = lead.facebook;
      if (phonePill) phonePill.textContent = I18N[lang].scopeListed;
    } else {
      if (addrVal) addrVal.textContent = ContactAdapter.defaults.addressMasked[lang];
      if (phoneVal) phoneVal.textContent = ContactAdapter.defaults.phoneContactMasked[lang];
      if (emailVal) emailVal.textContent = ContactAdapter.defaults.emailMasked[lang];
      if (socialVal) socialVal.textContent = ContactAdapter.defaults.socialMasked[lang];
      if (phonePill) phonePill.textContent = I18N[lang].scopeMasked;
    }
  }

  function setLanguage(lang, preserveScroll = true) {
    if (!I18N[lang]) return;
    const scrollY = window.scrollY;
    currentLang = lang;
    document.documentElement.lang = lang;
    document.title = I18N[lang].docTitle;

    const dict = I18N[lang];

    document.querySelectorAll('[data-i18n-text]').forEach((el) => {
      const key = el.getAttribute('data-i18n-text');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      if (dict[key] !== undefined) el.setAttribute('alt', dict[key]);
    });

    langButtons.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    applyContactValues();

    if (preserveScroll) {
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: scrollY, behavior: 'instant' });
      });
    }
  }

  function selectChoice(choice, moveFocus = false) {
    if (!CONNECTOR_X[choice]) return;
    currentChoice = choice;

    choiceTabs.forEach((tab) => {
      const active = tab.getAttribute('data-choice') === choice;
      tab.classList.toggle('is-selected', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.tabIndex = active ? 0 : -1;
      if (active && moveFocus) tab.focus();
    });

    detailPanels.forEach((panel) => {
      const active = panel.getAttribute('data-panel') === choice;
      panel.classList.toggle('is-active', active);
    });

    if (connectorDot) {
      connectorDot.setAttribute('cx', CONNECTOR_X[choice]);
    }
  }

  async function copyTextFromElement(targetEl, statusEl) {
    if (!targetEl) return;
    const text = targetEl.textContent.trim();
    const dict = I18N[currentLang];

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        if (statusEl) statusEl.textContent = dict.copiedDone;
        return;
      }
    } catch (_) {
      // Fall through to legacy selection copy
    }

    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.top = '0';
    helper.style.left = '-9999px';
    document.body.appendChild(helper);
    helper.select();

    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch (_) {
      copied = false;
    }
    document.body.removeChild(helper);

    if (statusEl) {
      statusEl.textContent = copied ? dict.copiedDone : dict.copiedFallback;
    }
  }

  function openDrawer() {
    if (!drawer || !drawerBackdrop || !navToggle) return;
    lastFocusedBeforeDrawer = document.activeElement;
    drawer.hidden = false;
    drawerBackdrop.hidden = false;
    navToggle.setAttribute('aria-expanded', 'true');
    if (drawerClose) drawerClose.focus();
  }

  function closeDrawer(restoreFocus = true) {
    if (!drawer || !drawerBackdrop || !navToggle) return;
    if (drawer.hidden) return;
    drawer.hidden = true;
    drawerBackdrop.hidden = true;
    navToggle.setAttribute('aria-expanded', 'false');
    if (restoreFocus) {
      const target = lastFocusedBeforeDrawer &&
        lastFocusedBeforeDrawer !== document.body &&
        lastFocusedBeforeDrawer !== document.documentElement &&
        typeof lastFocusedBeforeDrawer.focus === 'function'
        ? lastFocusedBeforeDrawer
        : navToggle;
      target.focus();
    }
  }

  function initReviewMode() {
    if (window.location.origin !== REVIEW_ORIGIN) return;

    fetch('/__review/lead.json', { cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error('Review data unavailable');
        return res.json();
      })
      .then((lead) => {
        if (!lead || !lead.phoneDisplay || !lead.email) return;
        ContactAdapter.isLocalReview = true;
        ContactAdapter.lead = lead;

        const banner = document.getElementById('review-banner');
        const noteText = document.getElementById('review-note-text');
        if (banner && noteText) {
          noteText.textContent = lead.reviewBeforeUse || '';
          banner.hidden = false;
        }

        ['copy-address-btn', 'copy-phone-btn', 'copy-email-btn', 'copy-social-btn'].forEach((id) => {
          const btn = document.getElementById(id);
          if (btn) btn.hidden = false;
        });

        const heroBadge = document.getElementById('review-hero-badge');
        const heroLogo = document.getElementById('review-hero-logo');
        if (heroBadge && heroLogo) {
          heroLogo.src = '/__review/images/directory-logo.jpg';
          heroBadge.hidden = false;
        }

        const refsSection = document.getElementById('review-refs');
        const refImages = {
          'ref-img-logo': '/__review/images/directory-logo.jpg',
          'ref-img-banner': '/__review/images/directory-banner.jpg',
          'ref-img-exterior': '/__review/images/exterior-preview.jpg',
          'ref-img-interior': '/__review/images/interior-preview.jpg'
        };
        Object.entries(refImages).forEach(([id, src]) => {
          const img = document.getElementById(id);
          if (img) img.src = src;
        });
        if (refsSection) refsSection.hidden = false;

        applyContactValues();
      })
      .catch(() => {
        // Silently retain safe masked defaults when loopback review endpoint is absent.
      });
  }

  function initRevealMotion() {
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = Array.from(document.querySelectorAll('.reveal-item'));
    if (prefersReduced || !('IntersectionObserver' in window) || items.length === 0) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    document.documentElement.classList.add('motion-ready');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    items.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    });
  }

  // Event listeners
  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      if (lang && lang !== currentLang) setLanguage(lang, true);
    });
  });

  choiceTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      selectChoice(tab.getAttribute('data-choice'), false);
    });

    tab.addEventListener('keydown', (event) => {
      let nextIndex = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        nextIndex = (index + 1) % choiceTabs.length;
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        nextIndex = (index - 1 + choiceTabs.length) % choiceTabs.length;
      } else if (event.key === 'Home') {
        nextIndex = 0;
      } else if (event.key === 'End') {
        nextIndex = choiceTabs.length - 1;
      }
      if (nextIndex !== null) {
        event.preventDefault();
        const targetTab = choiceTabs[nextIndex];
        selectChoice(targetTab.getAttribute('data-choice'), true);
      }
    });
  });

  document.querySelectorAll('[data-copy-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-copy-target');
      const targetEl = document.getElementById(targetId);
      const localStatus = btn.parentElement ? btn.parentElement.querySelector('.copy-status') : null;
      const statusEl = localStatus || document.getElementById('contact-copy-status');
      copyTextFromElement(targetEl, statusEl);
    });
  });

  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', expanded ? 'false' : 'true');
    });
  });

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      if (isOpen) closeDrawer(true);
      else openDrawer();
    });
  }

  if (drawerClose) drawerClose.addEventListener('click', () => closeDrawer(true));
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', () => closeDrawer(true));
  drawerLinks.forEach((link) => link.addEventListener('click', () => closeDrawer(false)));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer && !drawer.hidden) {
      closeDrawer(true);
    }
  });

  // Expose minimal adapter reference for owner inspection
  window.EuroBanglaAdapter = ContactAdapter;

  // Initialize
  selectChoice(currentChoice, false);
  setLanguage('en', false);
  initRevealMotion();
  initReviewMode();
})();
