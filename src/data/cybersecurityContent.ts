export interface ThreatTopic {
  id: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  commonTactics: string[];
  defenseSteps: string[];
  legalContext: string;
}

export interface CyberTip {
  id: string;
  domain: 'Passwords & MFA' | 'Scam Defense' | 'Device & Wi-Fi' | 'Online Conduct';
  title: string;
  guidance: string;
  priority: 'Essential' | 'Recommended';
}

export interface PasswordRuleComparison {
  practice: string;
  recommendedStandard: string;
  outdatedMyth: string;
}

export interface PhishingSample {
  id: string;
  channel: 'Email' | 'SMS' | 'Direct Message';
  label: string;
  senderDisplay: string;
  senderActual: string;
  subjectOrHeader: string;
  bodyText: string;
  linkDisplay: string;
  linkActual: string;
  isScam: boolean;
  clues: {
    senderCheck: string;
    linkCheck: string;
    urgencyCheck: string;
    requestCheck: string;
  };
  verdictExplanation: string;
}

export interface CyberQuizQuestion {
  id: string;
  domain: 'Phishing & Scams' | 'Password Security' | 'Cyberbullying & Conduct' | 'Identity & Ethics';
  scenario: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  referenceNote: string;
}

export interface EthicsPrincipleItem {
  number: string;
  principle: string;
  implementation: string;
}

export interface CitationEntry {
  number: string;
  authorOrOrg: string;
  year: string;
  title: string;
  source: string;
  note: string;
}

export const THREAT_TOPICS: ThreatTopic[] = [
  {
    id: 'phishing',
    number: '01',
    title: 'Phishing & Credential Spoofing',
    category: 'Deceptive Messages',
    summary:
      'Attackers impersonate universities, banks, or cloud services through lookalike emails and SMS messages to steal login credentials or one-time passcodes.',
    commonTactics: [
      'Urgent deadlines claiming your student or bank account will be locked in two hours',
      'Lookalike domains replacing letters (e.g., "univeristy-portal.info" instead of ".edu")',
      'Shortened URLs or QR codes ("quishing") masking an unverified external login page'
    ],
    defenseSteps: [
      'Inspect the full sender email domain and hover over links before clicking',
      'Navigate to portals only via trusted bookmarks rather than message links',
      'Use phishing-resistant MFA (passkeys or FIDO2 security keys) whenever supported'
    ],
    legalContext: 'RA 10175 (Cybercrime Prevention Act) · Sec. 4(a)(1) Illegal Access & Computer-Related Fraud'
  },
  {
    id: 'scams',
    number: '02',
    title: 'Online Scams & Social Engineering',
    category: 'Financial & Marketplace Fraud',
    summary:
      'Scammers exploit urgency, false authority, or too-good-to-be-true offers—including fake parcel deliveries, job-task scams, and fraudulent marketplace sellers.',
    commonTactics: [
      'Fake courier SMS messages demanding a small "customs or redelivery fee" via card link',
      'Advance-fee or "task reward" group chats promising easy daily commissions after deposits',
      'Sellers pressuring buyers to move off-platform and pay via untraceable transfers'
    ],
    defenseSteps: [
      'Verify delivery tracking numbers directly on the official courier website',
      'Refuse unsolicited remote-access tool installs or "verification fee" transfers',
      'Keep marketplace payments inside verified escrow systems with dispute protection'
    ],
    legalContext: 'RA 10175 · Sec. 4(b)(2) Computer-Related Fraud · DTI & NPC Advisories'
  },
  {
    id: 'identity-theft',
    number: '03',
    title: 'Identity Theft & Account Takeover',
    category: 'Personal Data Exploitation',
    summary:
      'Unauthorized acquisition of government IDs, academic records, photos, or reused passwords allows criminals to open loans, impersonate victims, or hijack social profiles.',
    commonTactics: [
      'Credential stuffing using passwords leaked from unrelated breached websites',
      'Harvesting birthdates, ID numbers, and barcodes from unredacted social media photos',
      'SIM-swapping attacks intercepting SMS two-factor codes through carrier social engineering'
    ],
    defenseSteps: [
      'Never reuse a password across email, banking, academic, or gaming accounts',
      'Blur or conceal ID numbers, QR codes, and barcodes before sharing milestone photos',
      'Place a carrier PIN on your mobile SIM and prefer authenticator apps over SMS codes'
    ],
    legalContext: 'RA 10175 · Sec. 4(b)(3) Computer-Related Identity Theft · RA 10173 Data Privacy Act'
  },
  {
    id: 'cyberbullying',
    number: '04',
    title: 'Cyberbullying & Digital Harassment',
    category: 'Online Harm & Conduct',
    summary:
      'Repeated digital intimidation, doxxing, non-consensual image sharing, or impersonation accounts inflict real psychological and academic harm on targeted individuals.',
    commonTactics: [
      'Doxxing: publishing private home addresses, phone numbers, or schedules without consent',
      'Coordinated pile-on harassment, rumor campaigns, or manipulated media in group chats',
      'Creating parody or impersonation profiles to damage a classmate or colleague reputation'
    ],
    defenseSteps: [
      'Do not retaliate in public threads; preserve timestamps, URLs, and full screenshots',
      'Use platform block/mute tools and restrict who can tag or message your account',
      'Report severe harassment or threats to school student-affairs offices, HR, or PNP-ACG / NBI'
    ],
    legalContext: 'RA 10627 (Anti-Bullying Act) · RA 11313 (Safe Spaces Act) · RA 10175 Cyberlibel & Threats'
  }
];

export const CYBER_TIPS: CyberTip[] = [
  {
    id: 'pw-1',
    domain: 'Passwords & MFA',
    title: 'Use a unique 14+ character passphrase for every important account',
    guidance:
      'Combine four or five unrelated words or use a reputable password manager so a leak on one forum never compromises your email or banking.',
    priority: 'Essential'
  },
  {
    id: 'pw-2',
    domain: 'Passwords & MFA',
    title: 'Protect your primary email with app-based MFA or a hardware key',
    guidance:
      'Your email inbox resets passwords for nearly every other service. Securing it with an authenticator app or passkey stops most takeovers.',
    priority: 'Essential'
  },
  {
    id: 'pw-3',
    domain: 'Passwords & MFA',
    title: 'Store backup recovery codes offline in a secure place',
    guidance:
      'If you lose your phone, printed or encrypted offline backup codes prevent permanent lockout without falling back to weak SMS recovery.',
    priority: 'Recommended'
  },
  {
    id: 'scam-1',
    domain: 'Scam Defense',
    title: 'Pause whenever a message demands urgent action within minutes or hours',
    guidance:
      'Artificial panic ("account suspended today!") is the signature tool of phishing and payment scams designed to bypass careful verification.',
    priority: 'Essential'
  },
  {
    id: 'scam-2',
    domain: 'Scam Defense',
    title: 'Never share One-Time Passwords (OTPs) with callers or chat support',
    guidance:
      'Legitimate bank agents, school IT staff, and couriers will never ask you to read back an OTP or security code sent to your phone.',
    priority: 'Essential'
  },
  {
    id: 'scam-3',
    domain: 'Scam Defense',
    title: 'Verify shortened links and unexpected file attachments independently',
    guidance:
      'Treat unsolicited .zip, .exe, or macro-enabled documents from unknown senders as high risk; confirm via a separate trusted channel.',
    priority: 'Recommended'
  },
  {
    id: 'dev-1',
    domain: 'Device & Wi-Fi',
    title: 'Apply operating system and browser security updates promptly',
    guidance:
      'Most automated malware exploits known software flaws that vendors have already patched in recent updates.',
    priority: 'Essential'
  },
  {
    id: 'dev-2',
    domain: 'Device & Wi-Fi',
    title: 'Avoid sensitive banking or portal logins on unencrypted public Wi-Fi',
    guidance:
      'Verify HTTPS padlock indicators, disable automatic public Wi-Fi joining, or switch to mobile data when accessing financial accounts.',
    priority: 'Recommended'
  },
  {
    id: 'cond-1',
    domain: 'Online Conduct',
    title: 'Refuse to forward unverified rumors, private screenshots, or doxxing posts',
    guidance:
      'Sharing private contact details or humiliating media amplifies cyberbullying and can carry legal liability under anti-harassment laws.',
    priority: 'Essential'
  },
  {
    id: 'cond-2',
    domain: 'Online Conduct',
    title: 'Report impersonation accounts and document evidence before blocking',
    guidance:
      'Capture full URLs and timestamps first so school administrators or cybercrime investigators can act even if the perpetrator deletes posts.',
    priority: 'Recommended'
  }
];

export const PASSWORD_COMPARISONS: PasswordRuleComparison[] = [
  {
    practice: 'Primary Strength Factor',
    recommendedStandard:
      'Length (14+ characters) using memorable multi-word passphrases or randomly generated strings.',
    outdatedMyth:
      'Short 8-character passwords with forced symbols like "P@ssw0rd!" that attackers crack in seconds.'
  },
  {
    practice: 'Account Uniqueness',
    recommendedStandard:
      'One unique password per service managed via an encrypted password manager.',
    outdatedMyth:
      'Reusing one "strong" password across school, shopping, and social accounts with minor year tweaks.'
  },
  {
    practice: 'Rotation Policy',
    recommendedStandard:
      'Change passwords immediately upon suspected compromise or breach notification (NIST SP 800-63B).',
    outdatedMyth:
      'Mandatory 30-day rotation schedules that push users toward predictable incremental patterns.'
  },
  {
    practice: 'Second-Factor Verification',
    recommendedStandard:
      'FIDO2 hardware keys, passkeys, or TOTP authenticator apps.',
    outdatedMyth:
      'Relying solely on security questions ("mother maiden name") or unencrypted SMS codes.'
  }
];

export const PHISHING_SAMPLES: PhishingSample[] = [
  {
    id: 'sample-1',
    channel: 'Email',
    label: 'Case 01 · Urgent IT Account Suspension',
    senderDisplay: 'University IT Helpdesk',
    senderActual: 'support@campus-verify-portal.com',
    subjectOrHeader: 'FINAL WARNING: Email Deactivation in 2 Hours',
    bodyText:
      'Dear Student, our system detected irregular login activity. Confirm your student ID, current password, and birth date immediately using the verification link below or your academic records will be locked.',
    linkDisplay: 'https://portal.university.edu/verify',
    linkActual: 'http://198.51.100.42/login-campus-verify',
    isScam: true,
    clues: {
      senderCheck: 'Domain is "campus-verify-portal.com", not the official ".edu" institutional domain.',
      linkCheck: 'Displayed text pretends to be ".edu", while actual destination points to an unencrypted IP address.',
      urgencyCheck: 'Threatens record lockout within 2 hours to force rushed action.',
      requestCheck: 'Demands current password and birthdate—legitimate IT teams never request your password.'
    },
    verdictExplanation:
      'This is a classic credential phishing email. Notice the mismatched external sender domain, fake hyperlink target, artificial deadline pressure, and request for your password.'
  },
  {
    id: 'sample-2',
    channel: 'SMS',
    label: 'Case 02 · Courier Customs Fee',
    senderDisplay: '+63 917 555 0194',
    senderActual: 'Unregistered personal mobile number',
    subjectOrHeader: 'SMS Parcel Hold Notice',
    bodyText:
      '[ExpressPost] Your package PH-8821 cannot be delivered due to incomplete address. Update details & pay PHP 28.00 handling fee here: bit.ly/exp-ph-pay28 within 12h.',
    linkDisplay: 'bit.ly/exp-ph-pay28',
    linkActual: 'https://express-pay-verify.top/card-entry',
    isScam: true,
    clues: {
      senderCheck: 'Sent from an ordinary mobile number rather than an official verified sender.',
      linkCheck: 'Uses a shortened URL redirecting to a suspicious ".top" domain requesting card details.',
      urgencyCheck: 'Creates a 12-hour countdown over a tiny PHP 28 fee to lower your guard.',
      requestCheck: 'Harvests credit/debit card numbers and OTPs under the guise of a small redelivery fee.'
    },
    verdictExplanation:
      'This is an SMS phishing ("smishing") scam. Even a tiny payment request is used to capture full payment card credentials and one-time passcodes.'
  },
  {
    id: 'sample-3',
    channel: 'Email',
    label: 'Case 03 · Scheduled Library Maintenance',
    senderDisplay: 'Campus Library Systems',
    senderActual: 'noreply@library.university.edu.ph',
    subjectOrHeader: 'Notice: Digital Catalog Maintenance This Sunday (02:00–04:00)',
    bodyText:
      'Hello students, our online journal catalog will undergo scheduled maintenance on Sunday from 2:00 AM to 4:00 AM. No action is required from your account. For assistance, visit the main library desk or check the official announcement board on our homepage.',
    linkDisplay: 'https://library.university.edu.ph/notices',
    linkActual: 'https://library.university.edu.ph/notices',
    isScam: false,
    clues: {
      senderCheck: 'Originates directly from the verified ".edu.ph" university subdomain.',
      linkCheck: 'Displayed URL matches the exact official HTTPS destination.',
      urgencyCheck: 'Informational tone with zero threats, countdowns, or panic triggers.',
      requestCheck: 'Requests no passwords, OTPs, payments, or file downloads.'
    },
    verdictExplanation:
      'This message is legitimate. Every technical signal aligns: authentic domain, matching HTTPS link, calm informational tone, and zero credential harvesting.'
  },
  {
    id: 'sample-4',
    channel: 'Direct Message',
    label: 'Case 04 · Marketplace Off-Platform Payment',
    senderDisplay: 'TechDeals_Seller99',
    senderActual: 'Account created 3 days ago · 0 verified reviews',
    subjectOrHeader: 'Marketplace Chat Offer',
    bodyText:
      'Hi! I can give you 45% off this brand-new laptop if we finish payment outside the app right now. Another buyer is waiting, so send a 50% deposit to my e-wallet and I will ship immediately.',
    linkDisplay: 'No escrow link — personal e-wallet number provided',
    linkActual: 'Off-platform transfer outside buyer protection',
    isScam: true,
    clues: {
      senderCheck: 'Newly created account with zero transaction history offering steep unrealistic discounts.',
      linkCheck: 'Moves the buyer away from platform-protected checkout and escrow.',
      urgencyCheck: 'Uses artificial scarcity ("another buyer is waiting right now").',
      requestCheck: 'Demands an irreversible direct deposit before any verified shipment.'
    },
    verdictExplanation:
      'This is an online marketplace advance-fee scam. Leaving official checkout platforms voids buyer protection and leaves no recourse once funds are sent.'
  }
];

export const CYBER_QUIZ_QUESTIONS: CyberQuizQuestion[] = [
  {
    id: 'cq1',
    domain: 'Phishing & Scams',
    scenario:
      'An email appearing to come from your school registrar says your scholarship will be canceled in 3 hours unless you sign in at "registrar-check-portal.com" and type your password.',
    question: 'Which detail immediately reveals that this message is a phishing attempt?',
    options: [
      'It mentions the school registrar',
      'It combines an external lookalike domain with urgent pressure and a password request',
      'It was sent during a weekday afternoon',
      'It uses plain black font'
    ],
    correctIndex: 1,
    explanation:
      'Phishing attacks consistently pair lookalike external domains with artificial urgency and credential requests. Always verify directly through your official bookmarked portal.',
    referenceNote: 'Phishing Defense · Domain & Urgency Verification'
  },
  {
    id: 'cq2',
    domain: 'Password Security',
    scenario:
      'A student wants to create a memorable, resilient password for their primary university email account.',
    question: 'According to modern NIST SP 800-63B guidance, which approach offers the strongest practical protection?',
    options: [
      'A short 8-character word with a single exclamation mark ("Summer1!")',
      'Using your birthdate reversed so you never forget it',
      'A unique 15+ character multi-word passphrase paired with app-based MFA',
      'Using the same 10-character password across all school and social websites'
    ],
    correctIndex: 2,
    explanation:
      'Length and uniqueness outweigh predictable character substitutions. Pairing a long unique passphrase with app-based MFA or a passkey blocks both brute-force guessing and credential stuffing.',
    referenceNote: 'NIST SP 800-63B · Memorized Secrets & MFA'
  },
  {
    id: 'cq3',
    domain: 'Phishing & Scams',
    scenario:
      'You receive an SMS from an unknown mobile number stating a parcel requires a PHP 25 redelivery fee via a shortened link.',
    question: 'Why do scammers ask for such a small amount of money?',
    options: [
      'Shipping companies outsource billing to random mobile numbers',
      'Low amounts reduce suspicion while the fake checkout page steals your full card details and OTP',
      'Shortened links cannot process payments above PHP 50',
      'It is required by customs regulations'
    ],
    correctIndex: 1,
    explanation:
      'The small fee is bait. Once you enter your card number, CVV, and SMS OTP on the fraudulent checkout page, attackers immediately drain the account or make large unauthorized charges.',
    referenceNote: 'Smishing Awareness · Payment Harvesting'
  },
  {
    id: 'cq4',
    domain: 'Cyberbullying & Conduct',
    scenario:
      'A classmate shares private screenshots and another student home address in a public group chat to mock and intimidate them.',
    question: 'What is the most ethical and effective response?',
    options: [
      'Forward the screenshots to another group chat so more people know',
      'Ignore it completely because online messages are harmless',
      'Refuse to amplify the post, preserve evidence with timestamps, support the target, and report it to school authorities',
      'Create an anonymous fake account to insult the bully back'
    ],
    correctIndex: 2,
    explanation:
      'Doxxing and coordinated harassment violate dignity, privacy, and anti-bullying standards. Do not amplify harm; document evidence responsibly and report through institutional or legal channels.',
    referenceNote: 'RA 10627 & RA 10175 · Responsible Digital Conduct'
  },
  {
    id: 'cq5',
    domain: 'Identity & Ethics',
    scenario:
      'You win a student competition and want to celebrate online by posting a photo holding your official school ID card and flight boarding pass.',
    question: 'Why should you avoid posting unredacted IDs or boarding passes?',
    options: [
      'Printed barcodes, ID numbers, and birthdates can be scanned and misused for identity theft and account hijacking',
      'Camera lenses distort plastic cards',
      'Social media platforms automatically delete ID photos',
      'It consumes extra mobile storage'
    ],
    correctIndex: 0,
    explanation:
      'Visible barcodes and personal numbers expose booking references, student identifiers, and personal details commonly used in impersonation and social engineering.',
    referenceNote: 'Identity Theft Prevention · Metadata & Redaction'
  },
  {
    id: 'cq6',
    domain: 'Password Security',
    scenario:
      'Someone claiming to be from your bank security desk calls and asks you to read aloud the 6-digit OTP that just arrived on your phone to "cancel a suspicious transfer."',
    question: 'What should you do immediately?',
    options: [
      'Read the OTP quickly so the transfer stops',
      'Hang up immediately—OTPs authorize transactions and legitimate banks never ask for them—then call the official number on your card',
      'Give them only the first three digits',
      'Text the code back to verify it is working'
    ],
    correctIndex: 1,
    explanation:
      'Voice phishing ("vishing") attackers trigger an actual login or transfer and trick you into handing over the OTP needed to approve it. Hang up and contact your bank directly via official channels.',
    referenceNote: 'OTP Protection · Voice Phishing Defense'
  },
  {
    id: 'cq7',
    domain: 'Identity & Ethics',
    scenario:
      'While studying on free coffee-shop Wi-Fi without a VPN, you need to transfer tuition funds through your banking app.',
    question: 'Which action minimizes interception risk on untrusted public networks?',
    options: [
      'Turn off HTTPS warnings if a certificate error appears',
      'Switch temporarily to your cellular mobile data connection before accessing banking portals',
      'Share your Wi-Fi password with nearby strangers',
      'Disable your phone screen lock so the app stays open'
    ],
    correctIndex: 1,
    explanation:
      'Public hotspots can expose unencrypted traffic or host spoofed "evil twin" access points. Using cellular data for sensitive financial tasks prevents local network eavesdropping.',
    referenceNote: 'Network Hygiene · Public Wi-Fi Risk Mitigation'
  },
  {
    id: 'cq8',
    domain: 'Identity & Ethics',
    scenario:
      'You build a cybersecurity awareness website for a Professional Ethics class that includes a login gateway and a password checker.',
    question: 'What ethical safeguard must the developer uphold on those interactive features?',
    options: [
      'Log every visitor typed password in a database to study weak passwords',
      'Clearly warn users never to enter real personal passwords, process inputs strictly in local browser memory, and load zero third-party trackers',
      'Require users to upload a photo of their government ID to read tutorials',
      'Hide an advertising analytics script in the footer'
    ],
    correctIndex: 1,
    explanation:
      'Professional ethics requires practicing data minimization and honesty: never harvest real passwords or unnecessary personal data, keep demo tools strictly local, and avoid hidden tracking.',
    referenceNote: 'ACM Code of Ethics 1.6 & 2.5 · Privacy by Design'
  }
];

export const CYBER_ETHICS_PRINCIPLES: EthicsPrincipleItem[] = [
  {
    number: '01',
    principle: 'Ethical Login & Zero Real-Credential Collection',
    implementation:
      'Our login gateway demonstrates portal access flow using a study alias or guest mode without collecting real passwords, personal emails, or financial details. Session state remains strictly inside temporary browser memory.'
  },
  {
    number: '02',
    principle: 'Cybersecurity & Zero Unauthorized Tracking',
    implementation:
      'This website executes zero third-party ad pixels, cross-site cookies, keyloggers, or hidden telemetry scripts. The Passphrase Lab evaluates inputs strictly in volatile client memory.'
  },
  {
    number: '03',
    principle: 'Intellectual Property & Proper Attribution',
    implementation:
      'All scam case studies, quiz scenarios, and instructional guides are originally authored for this project. External frameworks (NIST, OWASP, RA 10175, ACM, W3C) and generated visuals are explicitly cited.'
  },
  {
    number: '04',
    principle: 'Accuracy & Honesty',
    implementation:
      'Cybersecurity recommendations align with current NIST SP 800-63B password guidance, OWASP verification standards, and Philippine statutory frameworks (RA 10175 and RA 10627).'
  },
  {
    number: '05',
    principle: 'Digital Accessibility & Inclusion',
    implementation:
      'Features semantic landmarks, keyboard navigation support, WCAG AA contrast, reduced-motion respect, and an interactive Reading Comfort toolbar for font scaling and high-contrast viewing.'
  },
  {
    number: '06',
    principle: 'Responsible AI Use & Accountability',
    implementation:
      'AI tools assisted with UI code drafting and generating bespoke editorial illustrations. Every security claim, interactive evaluator rule, and legal citation was reviewed and verified for accuracy.'
  }
];

export const CYBER_CITATIONS: CitationEntry[] = [
  {
    number: '01',
    authorOrOrg: 'National Institute of Standards and Technology (NIST)',
    year: '2020',
    title: 'NIST Special Publication 800-63B: Digital Identity Guidelines — Authentication and Lifecycle Management',
    source: 'U.S. Department of Commerce',
    note: 'Primary technical standard supporting length-over-complexity passphrases, breach-driven rotation, and phishing-resistant multi-factor authentication.'
  },
  {
    number: '02',
    authorOrOrg: 'Congress of the Philippines',
    year: '2012',
    title: 'Republic Act No. 10175: Cybercrime Prevention Act of 2012',
    source: 'Official Gazette of the Republic of the Philippines',
    note: 'Statutory reference for illegal access, computer-related fraud, phishing-related offenses, and computer-related identity theft.'
  },
  {
    number: '03',
    authorOrOrg: 'Congress of the Philippines',
    year: '2013',
    title: 'Republic Act No. 10627: Anti-Bullying Act of 2013 & RA 11313 Safe Spaces Act (2019)',
    source: 'Official Gazette of the Republic of the Philippines',
    note: 'Referenced for online harassment, cyberbullying prevention, and institutional reporting protections.'
  },
  {
    number: '04',
    authorOrOrg: 'Open Worldwide Application Security Project (OWASP)',
    year: '2023',
    title: 'OWASP Authentication & Password Storage Cheat Sheets',
    source: 'OWASP Foundation',
    note: 'Used to inform credential hygiene, phishing resistance, and secure session handling standards.'
  },
  {
    number: '05',
    authorOrOrg: 'Association for Computing Machinery (ACM)',
    year: '2018',
    title: 'ACM Code of Ethics and Professional Conduct',
    source: 'ACM Committee on Professional Ethics',
    note: 'Governing ethical standard for avoiding harm (1.2), honesty (1.3), respecting privacy (1.6), and upholding security competence (2.5 & 2.9).'
  },
  {
    number: '06',
    authorOrOrg: 'Pateros Technological College & PTC Multimedia Network',
    year: '2026',
    title: 'Institutional Seal, Campus Entrance Photograph, and Student Assembly Documentation',
    source: 'Pateros Technological College · Taguig City, Philippines · WCAG 2.2 W3C WAI',
    note: 'Attribution for the official PTC seal, campus building entrance and student assembly photography (PTC Multimedia Network), hardware-key security illustration, and W3C WCAG 2.2 accessibility standards.'
  }
];
