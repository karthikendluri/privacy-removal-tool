export const BROKERS = [
  {
    name: "Spokeo", diff: "easy", time: "24–72h",
    optout: "https://www.spokeo.com/optout",
    search: "https://www.spokeo.com/{{FNE}}-{{LNE}}",
    emailNeeded: true,
    steps: [
      "Spokeo opt-out page opens automatically",
      "Search your name in the search box on their page",
      "Find your listing and copy the full page URL",
      "Paste the URL into the 'Enter URL' field on the opt-out form",
      "Enter your email and submit — confirm via inbox link"
    ],
    email: {
      sub: "Data removal request – {{FULL}}",
      body: "To Spokeo Privacy Team,\n\nI request immediate removal of my personal information.\n\nFull name: {{FULL}}\nCity/State: {{LOC}}\nEmail: {{EMAIL}}\n\nPlease remove all records under CCPA.\n\nRegards,\n{{FULL}}"
    },
    tip: "Spokeo re-adds data every 6 months — repeat twice a year."
  },
  {
    name: "WhitePages", diff: "easy", time: "1–3 days",
    optout: "https://www.whitepages.com/suppression_requests",
    search: "https://www.whitepages.com/name/{{FNE}}-{{LNE}}",
    emailNeeded: false,
    steps: [
      "WhitePages suppression page opens",
      "Search your name to find your listing",
      "Click 'Edit this listing' below your name",
      "Complete the suppression form",
      "Verify your phone number if prompted"
    ],
    email: {
      sub: "Suppression request – {{FULL}}",
      body: "To WhitePages Support,\n\nI request suppression of my personal listing.\n\nName: {{FULL}}\nLocation: {{LOC}}\n\nRegards,\n{{FULL}}"
    },
    tip: "WhitePages may require phone verification for some listings."
  },
  {
    name: "BeenVerified", diff: "easy", time: "24–48h",
    optout: "https://www.beenverified.com/app/optout/search",
    search: "https://www.beenverified.com/f/search/person?fname={{FNE}}&lname={{LNE}}",
    emailNeeded: true,
    steps: [
      "BeenVerified opt-out page opens",
      "Your name is pre-searched — find your listing",
      "Click 'Opt Out This Record'",
      "Your email is copied — paste into the email field",
      "Confirm via the link sent to your inbox"
    ],
    email: {
      sub: "Opt-out request – {{FULL}}",
      body: "To BeenVerified Privacy,\n\nPlease remove:\nName: {{FULL}}\nLocation: {{LOC}}\nEmail: {{EMAIL}}\n\nRegards,\n{{FULL}}"
    },
    tip: "BeenVerified owns PeopleSmart — one removal covers both."
  },
  {
    name: "Intelius", diff: "medium", time: "3–5 days",
    optout: "https://www.intelius.com/opt-out",
    search: "https://www.intelius.com/people-search/{{FNE}}-{{LNE}}",
    emailNeeded: true,
    steps: [
      "Intelius opt-out page opens",
      "Enter your name and state",
      "Find your listing and click opt out",
      "Your email is copied — paste it in",
      "Check inbox for confirmation link"
    ],
    email: {
      sub: "Privacy opt-out – {{FULL}}",
      body: "To Intelius Privacy,\n\nRemoval request:\nName: {{FULL}}\nLocation: {{LOC}}\n\nRegards,\n{{FULL}}"
    },
    tip: "Intelius and Spokeo share the same parent company."
  },
  {
    name: "PeopleFinder", diff: "easy", time: "24–48h",
    optout: "https://www.peoplefinders.com/opt-out",
    search: "https://www.peoplefinders.com/people/{{FNE}}-{{LNE}}",
    emailNeeded: false,
    steps: [
      "PeopleFinders opt-out page opens",
      "Search your full name",
      "Find and click your record",
      "Fill the removal form — no email needed",
      "Submit"
    ],
    email: {
      sub: "Data removal – {{FULL}}",
      body: "To PeopleFinders,\n\nRemoval request:\nName: {{FULL}}\nLocation: {{LOC}}\n\nRegards,\n{{FULL}}"
    },
    tip: "PeopleFinders also operates USSearch."
  },
  {
    name: "Instant Checkmate", diff: "easy", time: "24–72h",
    optout: "https://www.instantcheckmate.com/opt-out/",
    search: "https://www.instantcheckmate.com/people/{{FNE}}-{{LNE}}/",
    emailNeeded: false,
    steps: [
      "Opt-out page opens automatically",
      "Type your full name and state",
      "Locate your record",
      "Click opt out on your listing",
      "Submit the form"
    ],
    email: {
      sub: "Opt-out – {{FULL}}",
      body: "To Instant Checkmate,\n\nRemoval:\nName: {{FULL}}\nLocation: {{LOC}}\n\nRegards,\n{{FULL}}"
    },
    tip: "Shares infrastructure with TruthFinder — remove from both."
  },
  {
    name: "TruthFinder", diff: "easy", time: "24–72h",
    optout: "https://www.truthfinder.com/opt-out/",
    search: "https://www.truthfinder.com/people-search/?firstName={{FNE}}&lastName={{LNE}}",
    emailNeeded: false,
    steps: [
      "TruthFinder opt-out page opens",
      "Enter your full name",
      "Find and select your listing",
      "Click opt out and submit"
    ],
    email: {
      sub: "Removal – {{FULL}}",
      body: "To TruthFinder,\n\nRemoval:\nName: {{FULL}}\nLocation: {{LOC}}\n\nRegards,\n{{FULL}}"
    },
    tip: "TruthFinder and Instant Checkmate are the same company."
  },
  {
    name: "Radaris", diff: "medium", time: "3–7 days",
    optout: "https://radaris.com/page/how-to-remove",
    search: "https://radaris.com/p/{{FNE}}/{{LNE}}/",
    emailNeeded: true,
    steps: [
      "Radaris how-to page opens",
      "Create a free account (required)",
      "Search your name while logged in",
      "Open your profile and click 'Control information'",
      "Submit the removal request"
    ],
    email: {
      sub: "Data removal – {{FULL}}",
      body: "To Radaris Support,\n\nI request removal of my profile.\n\nName: {{FULL}}\nLocation: {{LOC}}\nEmail: {{EMAIL}}\n\nRegards,\n{{FULL}}"
    },
    tip: "You must have a Radaris account to submit removal."
  },
  {
    name: "MyLife", diff: "hard", time: "7–14 days",
    optout: "https://www.mylife.com/ccpa/index.pubview",
    search: "https://www.mylife.com/{{FNE}}-{{LNE}}",
    emailNeeded: true,
    steps: [
      "MyLife CCPA page opens",
      "Submit the removal form",
      "Email template is copied — paste if asked",
      "If no response in 5 days, call 1-888-704-1900",
      "Reference your full name and location"
    ],
    email: {
      sub: "CCPA deletion request – {{FULL}}",
      body: "To MyLife Privacy,\n\nFormal CCPA deletion request:\n\nFull name: {{FULL}}\nLocation: {{LOC}}\nEmail: {{EMAIL}}\n\nRemove all records and reputation scores.\n\nRegards,\n{{FULL}}"
    },
    tip: "MyLife may require a phone call — be persistent."
  },
  {
    name: "Pipl", diff: "medium", time: "5–10 days",
    optout: "https://pipl.com/personal-information-removal-request",
    search: "https://pipl.com/search/?q={{FULL_ENC}}",
    emailNeeded: true,
    steps: [
      "Pipl removal form opens",
      "Fill in your name and email",
      "Email template is copied — paste the body",
      "Describe the records to remove",
      "Submit and await confirmation"
    ],
    email: {
      sub: "Information removal – {{FULL}}",
      body: "To Pipl Privacy,\n\nRemoval request:\nName: {{FULL}}\nLocation: {{LOC}}\nEmail: {{EMAIL}}\n\nRegards,\n{{FULL}}"
    },
    tip: "Pipl indexes deep web profiles — takes up to 10 days."
  },
  {
    name: "ZabaSearch", diff: "easy", time: "24–48h",
    optout: "https://www.zabasearch.com/block_data.php",
    search: "https://www.zabasearch.com/people/{{FNE}}+{{LNE}}/",
    emailNeeded: false,
    steps: [
      "ZabaSearch block form opens",
      "Enter your name and address",
      "Select records to block",
      "Submit — no email needed",
      "Done within 48 hours"
    ],
    email: {
      sub: "Block request – {{FULL}}",
      body: "To ZabaSearch,\n\nBlock request:\nName: {{FULL}}\nLocation: {{LOC}}\n\nRegards,\n{{FULL}}"
    },
    tip: "ZabaSearch calls it 'blocking' — same effect as removal."
  },
  {
    name: "PeopleSmart", diff: "easy", time: "24–72h",
    optout: "https://www.peoplesmart.com/optout-go",
    search: "https://www.peoplesmart.com/people-search/{{FNE}}-{{LNE}}",
    emailNeeded: false,
    steps: [
      "PeopleSmart opt-out opens",
      "Search your name",
      "Find and click your record",
      "Click opt out and submit"
    ],
    email: {
      sub: "Opt-out – {{FULL}}",
      body: "To PeopleSmart,\n\nRemoval:\nName: {{FULL}}\nLocation: {{LOC}}\n\nRegards,\n{{FULL}}"
    },
    tip: "Owned by BeenVerified — same parent company."
  },
  {
    name: "FastPeopleSearch", diff: "easy", time: "24–48h",
    optout: "https://www.fastpeoplesearch.com/removal",
    search: "https://www.fastpeoplesearch.com/name/{{FNE}}-{{LNE}}",
    emailNeeded: false,
    steps: [
      "FastPeopleSearch removal page opens",
      "Find your listing",
      "Click 'Remove My Record'",
      "Complete CAPTCHA and submit",
      "Done in 24–48 hours"
    ],
    email: {
      sub: "Record removal – {{FULL}}",
      body: "To FastPeopleSearch,\n\nRemoval:\nName: {{FULL}}\nLocation: {{LOC}}\n\nRegards,\n{{FULL}}"
    },
    tip: "One of the fastest and easiest removals."
  },
  {
    name: "TruePeopleSearch", diff: "easy", time: "24–48h",
    optout: "https://www.truepeoplesearch.com/removal",
    search: "https://www.truepeoplesearch.com/results?name={{FNE}}+{{LNE}}",
    emailNeeded: false,
    steps: [
      "TruePeopleSearch removal page opens",
      "Enter your name to search",
      "Find your record",
      "Click 'Remove This Record'",
      "Solve CAPTCHA and submit"
    ],
    email: {
      sub: "Removal – {{FULL}}",
      body: "To TruePeopleSearch,\n\nRemoval:\nName: {{FULL}}\nLocation: {{LOC}}\n\nRegards,\n{{FULL}}"
    },
    tip: "Fastest removal on the entire list."
  },
  {
    name: "Acxiom", diff: "easy", time: "7–10 days",
    optout: "https://isapps.acxiom.com/optout/optout.aspx",
    search: "https://isapps.acxiom.com/optout/optout.aspx",
    emailNeeded: false,
    steps: [
      "Acxiom opt-out portal opens",
      "Select 'Opt out from Acxiom marketing'",
      "Fill in your name and address",
      "Submit — takes up to 10 days",
      "Also stops targeted ad data selling"
    ],
    email: {
      sub: "Marketing opt-out – {{FULL}}",
      body: "To Acxiom,\n\nOpt-out:\nName: {{FULL}}\nLocation: {{LOC}}\n\nRegards,\n{{FULL}}"
    },
    tip: "Acxiom sells your data to marketers — this stops targeted ads too."
  },
  {
    name: "LexisNexis", diff: "hard", time: "14–30 days",
    optout: "https://optout.lexisnexis.com/",
    search: "https://optout.lexisnexis.com/",
    emailNeeded: true,
    steps: [
      "LexisNexis opt-out page opens",
      "Complete the online form",
      "Prepare a copy of your government-issued ID",
      "Upload or mail your ID",
      "Wait up to 30 days"
    ],
    email: {
      sub: "Formal suppression request – {{FULL}}",
      body: "To LexisNexis Privacy,\n\nFormal CCPA/FCRA suppression request:\n\nFull name: {{FULL}}\nLocation: {{LOC}}\nEmail: {{EMAIL}}\n\nI will provide government ID as required.\n\nRegards,\n{{FULL}}"
    },
    tip: "Holds legal and financial records — worth the effort."
  },
  {
    name: "Equifax", diff: "hard", time: "14–30 days",
    optout: "https://www.equifax.com/personal/credit-report-services/",
    search: "https://www.equifax.com",
    emailNeeded: true,
    steps: [
      "Equifax credit services page opens",
      "Initiate a security freeze with SSN last 4",
      "Set up a freeze PIN",
      "File a dispute for inaccurate info",
      "Monitor your credit report regularly"
    ],
    email: {
      sub: "Credit freeze request – {{FULL}}",
      body: "To Equifax Privacy,\n\nCredit freeze and records review:\n\nFull name: {{FULL}}\nLocation: {{LOC}}\nEmail: {{EMAIL}}\n\nPlease confirm freeze applied.\n\nRegards,\n{{FULL}}"
    },
    tip: "A security freeze is the most powerful Equifax action."
  },
  {
    name: "Addresses.com", diff: "easy", time: "24–72h",
    optout: "https://www.addresses.com/optout.php",
    search: "https://www.addresses.com/people/{{FNE}}+{{LNE}}",
    emailNeeded: false,
    steps: [
      "Addresses.com opt-out opens",
      "Fill in your name and address details",
      "Submit the form — no email needed",
      "Check after 48 hours"
    ],
    email: {
      sub: "Opt-out – {{FULL}}",
      body: "To Addresses.com,\n\nRemoval:\nName: {{FULL}}\nLocation: {{LOC}}\n\nRegards,\n{{FULL}}"
    },
    tip: "Specialises in address history."
  },
  {
    name: "ClustrMaps", diff: "easy", time: "1–3 days",
    optout: "https://clustrmaps.com/bl/opt-out",
    search: "https://clustrmaps.com/person/{{FNE}}-{{LNE}}",
    emailNeeded: false,
    steps: [
      "ClustrMaps opt-out page opens",
      "Enter your name and email",
      "Submit the form — no account needed",
      "Done in 1–3 days"
    ],
    email: {
      sub: "Opt-out – {{FULL}}",
      body: "To ClustrMaps,\n\nOpt-out:\nName: {{FULL}}\nLocation: {{LOC}}\n\nRegards,\n{{FULL}}"
    },
    tip: "Aggregates location data from many sources."
  },
  {
    name: "Nuwber", diff: "easy", time: "24–72h",
    optout: "https://nuwber.com/removal/link",
    search: "https://nuwber.com/search?q={{FULL_ENC}}",
    emailNeeded: true,
    steps: [
      "Nuwber removal page opens",
      "Find your record and click remove",
      "Your email is copied — paste it in",
      "Click confirmation link in inbox"
    ],
    email: {
      sub: "Removal – {{FULL}}",
      body: "To Nuwber,\n\nRemoval:\nName: {{FULL}}\nLocation: {{LOC}}\nEmail: {{EMAIL}}\n\nRegards,\n{{FULL}}"
    },
    tip: "Check spam if confirmation email doesn't arrive."
  },
  {
    name: "Xlek", diff: "easy", time: "24–48h",
    optout: "https://xlek.com/optout.php",
    search: "https://xlek.com/search?q={{FNE}}+{{LNE}}",
    emailNeeded: false,
    steps: [
      "Xlek opt-out form opens",
      "Enter your name and address",
      "Submit — no email needed",
      "Processed in 24–48 hours"
    ],
    email: {
      sub: "Removal – {{FULL}}",
      body: "To Xlek,\n\nRemoval:\nName: {{FULL}}\nLocation: {{LOC}}\n\nRegards,\n{{FULL}}"
    },
    tip: "Indexes personal address data."
  },
  {
    name: "AnyWho", diff: "easy", time: "1–3 days",
    optout: "https://www.anywho.com/help/privacy",
    search: "https://www.anywho.com/people/{{FNE}}+{{LNE}}",
    emailNeeded: false,
    steps: [
      "AnyWho privacy page opens",
      "Find the opt-out section",
      "Submit your details",
      "Done in 1–3 days"
    ],
    email: {
      sub: "Privacy removal – {{FULL}}",
      body: "To AnyWho,\n\nRemoval:\nName: {{FULL}}\nLocation: {{LOC}}\n\nRegards,\n{{FULL}}"
    },
    tip: "Owned by Intelius — remove from both."
  },
  {
    name: "411.com", diff: "medium", time: "5–7 days",
    optout: "https://www.411.com/privacy",
    search: "https://www.411.com/name/{{FNE}}-{{LNE}}",
    emailNeeded: true,
    steps: [
      "411.com privacy page opens",
      "Find the removal email contact",
      "Email template is auto-copied",
      "Open your email client and paste",
      "Send to their privacy team"
    ],
    email: {
      sub: "Listing removal – {{FULL}}",
      body: "To 411.com Privacy Team,\n\nI request removal of my listing.\n\nFull name: {{FULL}}\nLocation: {{LOC}}\nEmail: {{EMAIL}}\n\nRegards,\n{{FULL}}"
    },
    tip: "411.com requires emailing their team directly."
  },
  {
    name: "PublicRecordsNow", diff: "easy", time: "24–48h",
    optout: "https://www.publicrecordsnow.com/static/view/optout",
    search: "https://www.publicrecordsnow.com/people/search?firstName={{FNE}}&lastName={{LNE}}",
    emailNeeded: false,
    steps: [
      "PublicRecordsNow opt-out opens",
      "Enter your name and find your record",
      "Select it and submit removal",
      "No email confirmation needed"
    ],
    email: {
      sub: "Data removal – {{FULL}}",
      body: "To PublicRecordsNow,\n\nRemoval:\nName: {{FULL}}\nLocation: {{LOC}}\n\nRegards,\n{{FULL}}"
    },
    tip: "Simple and fast removal."
  },
  {
    name: "USSearch", diff: "medium", time: "3–5 days",
    optout: "https://www.ussearch.com/consumer/raf/landing.do",
    search: "https://www.ussearch.com/search/person/?firstName={{FNE}}&lastName={{LNE}}",
    emailNeeded: true,
    steps: [
      "USSearch opt-out page opens",
      "Enter your name and state",
      "Select your listing and submit",
      "Your email is copied if needed",
      "Confirm via email link"
    ],
    email: {
      sub: "Removal request – {{FULL}}",
      body: "To USSearch Privacy,\n\nRemoval:\nName: {{FULL}}\nLocation: {{LOC}}\n\nRegards,\n{{FULL}}"
    },
    tip: "USSearch and PeopleFinders share a parent company."
  }
]
