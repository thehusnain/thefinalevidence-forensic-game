// =============================================================
// THE FINAL EVIDENCE — All Cases Data
// =============================================================

// ---- TUTORIAL CASE (id: 0) ----------------------------------
export const TUTORIAL_STEPS = [
  { step: 1, title: 'Welcome, Detective!', icon: '🕵️', body: 'You have been assigned to the Cyber Crimes Unit. Your job is to investigate digital crimes and arrest the right suspect.', highlight: 'none' },
  { step: 2, title: 'Step 1 — Read Evidence', icon: '📁', body: 'Tap any Evidence Card on the left panel to open it. Read it carefully — you must open at least 3 cards to unlock the Arrest button.', highlight: 'evidence' },
  { step: 3, title: 'Step 2 — Use Investigation Tools', icon: '🛠', body: 'Select an evidence card first, then tap a Tool at the bottom. Click "RUN ANALYSIS" inside the tool to count it toward your progress.', highlight: 'tools' },
  { step: 4, title: 'Step 3 — Watch Your Progress', icon: '📊', body: 'The green bar at the top shows your investigation progress (0–100%). You need at least 75% before you can analyze suspects.', highlight: 'progress' },
  { step: 5, title: 'Step 4 — Analyze Suspects', icon: '👤', body: 'Once you reach 75%, tap "Analyze Suspects". Review each person\'s Profile, Alibi, Behavior, and Contradictions carefully before accusing.', highlight: 'suspect' },
  { step: 6, title: 'Step 5 — Earn Stars ⭐', icon: '⭐', body: 'You earn up to 3 stars based on: finishing quickly, using fewer hints, and choosing the correct suspect. Good luck!', highlight: 'none' },
];

// Tool explanations shown in tutorial mode
export const TOOL_EXPLANATIONS = {
  scanner: {
    name: 'URL Scanner',
    icon: '🔍',
    what: 'Scans web links and email addresses for signs of fraud.',
    howTo: 'Select an Email or URL evidence card, then tap URL Scanner and click RUN.',
    realWorld: 'Criminals make fake websites that look real but have tiny spelling mistakes in the address.',
  },
  whois: {
    name: 'WHOIS Lookup',
    icon: '🌐',
    what: 'Checks when a website domain was created and who owns it.',
    howTo: 'Select a Domain or WHOIS evidence card, then tap WHOIS Tool and click RUN.',
    realWorld: 'Fake websites are usually created just days before an attack. Old, trusted sites exist for years.',
  },
  social: {
    name: 'Social Analyzer',
    icon: '👤',
    what: 'Checks a person\'s online activity on social media and GitHub.',
    howTo: 'Select a Social Profile evidence card, then tap Social Analyzer and click RUN.',
    realWorld: 'Cybercriminals often leave traces online — searching for hacking tools, posting suspicious content.',
  },
  ip: {
    name: 'IP Tracer',
    icon: '🌍',
    what: 'Finds the physical location of a computer based on its internet address.',
    howTo: 'Select an IP Address evidence card, then tap IP Tracer and click RUN.',
    realWorld: 'Every device connected to the internet has a unique IP address — like a postal address for computers.',
  },
};

// ---- MAIN CASES ARRAY ----------------------------------------
export const CASES = [
  // ============================================================
  // CASE 0 — ACADEMYVILLE — TRIAL LEVEL
  // ============================================================
  {
    id: 0, city: 'Academyville', country: '🎓',
    title: 'Trial Case: The Lost Key',
    category: 'Cyber Basics',
    difficulty: 1,
    comicScenes: [
      { id: 'c1', bg: '#0F172A', panelTime: '10:00 AM', speaker: 'Agent Wells', avatar: '🕵️', text: 'Welcome to the Academy, Detective. This is your trial case. A junior analyst lost her server key — and it looks like a simple phishing test.' },
      { id: 'c2', bg: '#1E293B', panelTime: '10:05 AM', speaker: 'Detective', avatar: '👤', text: 'I see a suspicious link in her inbox. Time to use my tools and find out who sent it.' },
    ],
    briefing: {
      location: 'CCU Academy Lab',
      summary: 'This is a practice case. Trace the source of a test phishing email sent to a trainee. Use every tool once to get familiar with the interface.',
      mentorQuote: 'This is your training. Tap the evidence cards, then use the URL Scanner, WHOIS, IP Tracer, and Social Analyzer. You need to understand your tools before the real cases begin.',
    },
    puzzleStages: [
      {
        type: 'TERMINAL',
        instruction: 'Look at the suspicious email header below. Tap on the domain name to collect it.',
        logText: 'From: training@ccu-academy.test\\nSubject: URGENT TEST\\n\\nLink: http://test-phish.academy\\nNote: This is a controlled test.',
        interactiveWords: ['test-phish.academy'],
        successMessage: 'Great! You collected the domain name.',
        requiredTool: null,
      },
      {
        type: 'TOOL_USAGE',
        instruction: 'Now open the TOOLS menu (⚙️). Select WHOIS Record, paste the domain you collected, and Execute.',
        requiredTool: 'whois',
        expectedInput: 'test-phish.academy',
        successMessage: 'WHOIS Record confirmed! The domain belongs to CCU Training Dept. The server IP is 127.0.0.1. (127.0.0.1 collected)',
      },
      {
        type: 'TOOL_USAGE',
        instruction: 'We need to trace the physical location. Open TOOLS, select IP Tracer, and input 127.0.0.1.',
        requiredTool: 'ip',
        expectedInput: '127.0.0.1',
        successMessage: 'IP Tracer confirms source is the local testing server. Test sender was @training_bot. (@training_bot collected)',
      },
      {
        type: 'TOOL_USAGE',
        instruction: 'Finally, let us identify the bot. Open TOOLS, select Sherlock (Social), and input @training_bot.',
        requiredTool: 'social',
        expectedInput: '@training_bot',
        successMessage: 'Social Analyzer confirms this account is used only for training simulations! You have all the evidence.',
      }
    ],
    evidence: [
      { id: 'ev1', type: 'EMAIL', title: 'Test Phishing Email', preview: 'From: training@ccu-academy.test', description: 'A practice email for training purposes.\nLink: http://test-phish.academy\n\nNote: This is a controlled test environment.', hint: 'Use the URL Scanner on this email to see if it is safe.', revealStep: 0, toolRequired: 'scanner', analysisNote: 'Url Scanner confirms: this is a simulated phishing link used for training.' },
      { id: 'ev2', type: 'WHOIS', title: 'Domain Info', preview: 'test-phish.academy', description: 'WHOIS Record for training domain.\nRegistered: Today\nOwner: CCU Training Dept', hint: 'Check the WHOIS info to see who owns the domain.', revealStep: 0, toolRequired: 'whois', analysisNote: 'WHOIS tool confirms the domain belongs to our own Training Department.' },
      { id: 'ev3', type: 'IP', title: 'Trainer IP', preview: 'IP: 127.0.0.1 (Localhost)', description: 'The email was sent from internal IP: 127.0.0.1\nThis is the local testing server.', hint: 'Use IP Tracer to find the location of the sender.', revealStep: 0, toolRequired: 'ip', analysisNote: 'IP Tracer confirms the source is our internal Lab Server.' },
      { id: 'ev4', type: 'SOCIAL', title: 'Trainer Profile', preview: '@training_bot', description: 'Social profile for the automated training bot.', hint: 'Use Social Analyzer to check the bot\'s online profile.', revealStep: 0, toolRequired: 'social', analysisNote: 'Social Analyzer confirms: this account is used only for training simulations.' },
    ],
    suspects: [
      { id: 's1', name: 'Agent 404', bio: 'A rouge script-kiddie bot often used in basic training scenarios.', avatar: 'https://images.unsplash.com/photo-1614064641913-6b7140414c71?w=400', isTarget: false, profile: 'A controlled AI used for teaching detectives. It sent the test email as part of the trial.', alibi: 'Always active in the training lab.', behavior: 'Programmed to test your skills.', contradiction: '● It is the only entity in the trial simulation' },
      { id: 's2', name: 'Training Bot', bio: 'The official CCU automated testing account used for phishing simulations.', avatar: 'https://images.unsplash.com/photo-1531297121283-3ebdd665b160?w=400', isTarget: true, profile: 'Your senior mentor. He is watching your progress, not testing the email.', alibi: 'At the briefing desk.', behavior: 'Observant.', contradiction: '● He is your instructor, not a suspect' },
      { id: 's3', name: 'Unknown User', bio: 'An unverified guest account created 4 minutes ago.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400', isTarget: false, profile: 'Your senior mentor. He is watching your progress, not testing the email.', alibi: 'At the briefing desk.', behavior: 'Observant.', contradiction: '● He is your instructor, not a suspect' },
    ],
    requiredCluesRead: 3, requiredTools: ['scanner', 'whois', 'ip', 'social'], correctSuspect: 's1',
    educationalTip: { emoji: '🎓', title: 'Trial Complete!', lesson: 'You have mastered the basic tools. Remember:\n1. Clues tell the story.\n2. Tools reveal the hidden truth.\n3. Suspect Analysis connects the dots.\n\nNow head to Karachi for your first real crime.' },
  },

  // ============================================================
  // CASE 1 — KARACHI — PHISHING ATTACK
  // ============================================================
  {
    id: 1, city: 'Karachi', country: '🇵🇰',
    title: 'The Phishing Trap',
    category: 'Phishing Attack',
    difficulty: 2,
    comicScenes: [
      { id: 'c1', bg: '#0D1B2A', panelTime: '09:30 PM', speaker: 'Agent Wells', avatar: '🕵️', text: 'We just got 47 reports from Karachi. Students at City University had their accounts drained — all after clicking a "scholarship" email.' },
      { id: 'c2', bg: '#1A0A2E', panelTime: '09:35 PM', speaker: 'Detective', avatar: '👤', text: 'The email looked real — university logo, formal tone. But the link inside redirected to a fake login page.' },
      { id: 'c3', bg: '#0A1628', panelTime: '09:40 PM', speaker: 'Agent Wells', avatar: '🕵️', text: 'Your mission: trace the fake domain, find who registered it, and arrest the attacker before they vanish.' },
    ],
    briefing: {
      location: 'City University, Karachi — Student Portal',
      summary: 'Students received a fake scholarship email. Clicking the link sent them to a clone of the university login page. 47 accounts compromised.',
      mentorQuote: 'Look at the domain name very carefully. Criminals change just one letter so you do not notice. The WHOIS tool will show you how new the fake domain is.',
    },
    puzzleStages: [
      {
        type: 'TERMINAL',
        instruction: 'Review the email snippet below. Tap the suspicious domain name to collect it as evidence.',
        logText: 'Return-Path: <admin@unlversity.edu.pk>\\nReceived: from unknown (45.33.112.79)\\nDate: Tue, 14 Oct 2024 21:30:11 +0500\\nSubject: URGENT — Scholarship Deadline Tonight\\n\\nDear Student, click the link to apply.\\nhttp://login.unlversity.edu.pk/auth',
        interactiveWords: ['unlversity.edu.pk'],
        successMessage: 'You found the spoofed domain! Take a look closely—it says "unLversity", substituting an L for an I.',
        requiredTool: null,
      },
      {
        type: 'TOOL_USAGE',
        instruction: 'We need to see who registered this fake domain. Open TOOLS, select WHOIS Record, and input the domain.',
        requiredTool: 'whois',
        expectedInput: 'unlversity.edu.pk',
        successMessage: 'WHOIS Record: Registered 2 days ago. Hosted on IP 45.33.112.79.',
        discoveredEvidence: ['45.33.112.79'],
      },
      {
        type: 'TOOL_USAGE',
        instruction: 'Open TOOLS, select IP Tracer, and input the server IP to find where it is hosted.',
        requiredTool: 'ip',
        expectedInput: '45.33.112.79',
        successMessage: 'IP Tracer: Frankfurt, Germany. Known VPS provider. Found user trace: m-rauf-tech.',
        discoveredEvidence: ['m-rauf-tech'],
      },
      {
        type: 'TOOL_USAGE',
        instruction: 'Let us see who m-rauf-tech is. Open TOOLS, select Sherlock (Social), and input the username.',
        requiredTool: 'social',
        expectedInput: 'm-rauf-tech',
        successMessage: 'Sherlock: Marcus Rauf (Former IT Intern). GitHub commit "phish-kit-v2" found. Evidence collected!',
      }
    ],
    evidence: [
      { id: 'ev1', type: 'EMAIL', title: 'Scholarship Email', preview: 'From: admin@unlversity.edu.pk', description: 'Subject: URGENT — Scholarship Deadline Tonight\n\nDear Student, you have been selected for a prize scholarship. Click the link to apply before midnight.\n\nFrom: admin@unlversity.edu.pk', hint: 'Spot the spelling: "unlversity" not "university" — one letter swapped.', revealStep: 0, toolRequired: 'scanner', analysisNote: 'Domain "unlversity.edu.pk" replaces "i" with "l". This is called typo-squatting — a classic phishing trick.' },
      { id: 'ev2', type: 'URL', title: 'Embedded Login Link', preview: 'http://login.unlversity.edu.pk/auth', description: 'The link inside the email goes to:\nhttp://login.unlversity.edu.pk/auth\n\nIt shows a perfect copy of the university login page.', hint: 'Real university portals use HTTPS (locked padlock), not HTTP.', revealStep: 0, toolRequired: 'scanner', analysisNote: 'HTTP means no encryption. The fake site collects passwords and sends them to the attacker.' },
      { id: 'ev3', type: 'WHOIS', title: 'Domain Registration', preview: 'unlversity.edu.pk — Registered 2 days ago', description: 'WHOIS Record:\nDomain: unlversity.edu.pk\nRegistered: 2 days ago\nOwner: Hidden (Privacy Guard)\nRegistrar: QuickDomains Ltd', hint: 'Any domain less than a week old pretending to be a university is extremely suspicious.', revealStep: 1, toolRequired: 'whois', analysisNote: 'Real institutions have domains registered for years. A 2-day-old domain used in an urgent email is a clear red flag.' },
      { id: 'ev4', type: 'IP', title: 'Server Location', preview: 'IP: 45.33.112.79 — Cloud VPS, Germany', description: 'Server trace:\nIP: 45.33.112.79\nLocation: Frankfurt, Germany\nHost: Generic cloud server (not university)', hint: 'A Karachi university would not host its student portal on a random EU cloud server.', revealStep: 1, toolRequired: 'ip', analysisNote: 'The server is a rented cloud machine, not linked to the university. Anyone can rent one anonymously.' },
      { id: 'ev5', type: 'SOCIAL', title: 'Social Profile — Marcus Rauf', preview: '@m_rauf_tech: GitHub commit "phish-kit cleanup"', description: 'GitHub: m-rauf-tech\nCommit 3 days before attack: "phish-kit-v2 cleanup"\n\nLinkedIn: Former IT intern at City University (TERMINATED)\nReddit: Posts about cloning login pages', hint: 'A deleted phishing kit + university insider knowledge = dangerous combination.', revealStep: 2, toolRequired: 'social', analysisNote: 'The commit timestamps match the attack window. Deleting work just before an attack is a classic cover-up.' },
    ],
    suspects: [
      { id: 's1', name: 'Marcus Rauf', role: 'Former IT Intern', avatar: '👨‍💻', isTarget: true, profile: 'Age 23. Worked at City University IT department. Fired 3 weeks ago for accessing staff emails without permission.', alibi: '"I was streaming on Twitch from 9 PM." Stream logs show his stream started at 10:47 PM — the attack began at 9:30 PM.', behavior: 'Refused to talk to police. Deleted his GitHub repos 6 hours after the incident.', contradiction: '● Stream alibi is false — logs prove 1 hour gap\n● His IP accessed the fake domain before it went live\n● Deleted evidence immediately after attack' },
      { id: 's2', name: 'Bilal Khan', role: 'Student (Failed Scholarship)', avatar: '🧑‍🎓', isTarget: false, profile: 'Age 20. Applied for the scholarship and was rejected. Active on student forums complaining about the selection process.', alibi: '"I was at the library until midnight." Library keycard logs confirm: entry 7 PM, exit 11:59 PM. Verified.', behavior: 'Cooperative in interview. Handed phone over voluntarily. No coding knowledge.', contradiction: '● Alibi confirmed by card logs\n● No technical skills to build a phishing site\n● Motive is frustration, not capability' },
      { id: 's3', name: 'Dr. Sara Malik', role: 'IT Administrator', avatar: '👩‍💼', isTarget: false, profile: 'Age 41. Head of IT at City University for 12 years. Has admin access to all systems.', alibi: '"I was at a HEC conference in Islamabad." Flight and hotel records confirmed.', behavior: 'Immediately helped trace the attack. Provided full server logs voluntarily.', contradiction: '● Travel alibi is airtight\n● No motive — respected and well-compensated\n● Actively cooperated from the start' },
    ],
    requiredCluesRead: 3, requiredTools: ['scanner', 'whois'], correctSuspect: 's1',
    educationalTip: { emoji: '🎓', title: 'What Is Phishing?', lesson: 'Phishing is when criminals send fake emails pretending to be trusted organizations. They create websites that look identical to real ones.\n\n✅ HOW TO STAY SAFE:\n• Always check the full email address — not just the display name\n• Look for HTTPS (padlock icon) in web addresses\n• Never click urgent links in emails — go to the official website directly\n• When in doubt, call the organization to verify' },
  },

  // ============================================================
  // CASE 2 — LONDON — RANSOMWARE
  // ============================================================
  {
    id: 2, city: 'London', country: '🇬🇧',
    title: 'The Ransom Note',
    category: 'Ransomware Attack',
    difficulty: 3,
    comicScenes: [
      { id: 'c1', bg: '#1A0A0A', panelTime: '08:00 AM', speaker: 'Agent Wells', avatar: '🕵️', text: 'MedCare London Hospital woke up to a nightmare. Every computer screen shows one message: "Your files are encrypted. Pay £50,000 in Bitcoin or you lose everything."' },
      { id: 'c2', bg: '#0A1628', panelTime: '08:15 AM', speaker: 'Detective', avatar: '👤', text: 'Patient records, surgery schedules, and medical equipment — all locked. A staff member opened a suspicious email attachment yesterday.' },
      { id: 'c3', bg: '#1A1A0A', panelTime: '08:30 AM', speaker: 'Agent Wells', avatar: '🕵️', text: 'Three people had access to the system at the time of infection. One of them either brought the ransomware in or opened the door for it.' },
    ],
    briefing: {
      location: 'MedCare Hospital, Central London',
      summary: 'Hospital systems locked by ransomware after a staff member opened a malicious PDF attachment. £50,000 Bitcoin ransom demanded. Patient safety at risk.',
      mentorQuote: 'Ransomware spreads through attachments. Find who opened the malicious file and trace the Bitcoin wallet to identify the attacker.',
    },
    evidence: [
      { id: 'ev1', type: 'EMAIL', title: 'Malicious PDF Email', preview: 'Attachment: Q4_Invoice_2024.pdf.exe', description: 'Subject: Outstanding Invoice — Action Required\nAttachment: Q4_Invoice_2024.pdf.exe\n\nSending from: billing@medcare-uk.support\nNote: File extension is .exe disguised as PDF', hint: 'Real PDF files end in .pdf — not .pdf.exe. The double extension is a classic trick.', revealStep: 0, toolRequired: 'scanner', analysisNote: 'The .exe extension means it is a program, not a document. Running it installed the ransomware silently.' },
      { id: 'ev2', type: 'URL', title: 'Command Server Contact', preview: 'http://185.220.101.47/cmd/update', description: 'After infection, the ransomware connected to:\nhttp://185.220.101.47/cmd/update\n\nThis is the attacker\'s command server — it sent the encryption keys.', hint: 'Ransomware always "phones home" to receive encryption instructions from the attacker.', revealStep: 0, toolRequired: 'scanner', analysisNote: 'The command server IP is known in cybercrime databases. It was used in 3 previous attacks.' },
      { id: 'ev3', type: 'IP', title: 'Attacker IP Log', preview: 'Login from 89.34.201.66 — Romania', description: 'Server access log shows login from IP: 89.34.201.66\nLocation: Bucharest, Romania\nTime: 2 hours before ransomware activated\nUser: sysadmin_temp (deleted after)', hint: 'The attacker created a temporary admin account to plant the ransomware.', revealStep: 1, toolRequired: 'ip', analysisNote: 'A VPN was used but the base IP traces to a known cybercrime network. This was not a random attack.' },
      { id: 'ev4', type: 'SOCIAL', title: 'Dark Web Bitcoin Wallet', preview: '@d4rk_enc: "London med job done"', description: 'Dark web forum post by user "d4rk_enc":\n"London med job done. Waiting for payment. Same wallet as Berlin gig."\n\nBitcoin wallet: 1A2b3C4d matched to previous extortion cases.', hint: 'Criminals brag on dark web forums. This post appeared 1 hour after the attack.', revealStep: 2, toolRequired: 'social', analysisNote: 'The post language and timing match an IT contractor who recently lost his hospital contract.' },
    ],
    suspects: [
      { id: 's1', name: 'James Holloway', role: 'Former IT Contractor', avatar: '👨‍💻', isTarget: true, profile: 'Age 31. IT security contractor. Contract terminated after budget cuts 1 month ago. Had admin credentials not yet revoked.', alibi: '"I was at a conference in Manchester." Ticket stub shows he attended — but train records show he returned early.', behavior: 'Nervous during questioning. Refused to hand over laptop.', contradiction: '● His admin credentials were used after contract ended\n● Train records prove he was back in London during the attack\n● Username "d4rk_enc" matches his forum alias' },
      { id: 's2', name: 'Nurse Rebecca', role: 'Hospital Staff', avatar: '👩‍⚕️', isTarget: false, profile: 'Age 28. ICU nurse. Opened suspicious email but has no technical knowledge. Has limited computer access.', alibi: 'Was on shift during attack. Confirmed by a dozen colleagues and security cameras.', behavior: 'Admitted opening the attachment by mistake. Very cooperative and visibly distressed.', contradiction: '● No technical ability to deploy ransomware\n● Verified alibi\n● She was the victim phished, not the attacker' },
      { id: 's3', name: 'Dr. Ahmed Raza', role: 'Chief Medical Officer', avatar: '👨‍⚕️', isTarget: false, profile: 'Age 52. CMO since 2015. Has executive credentials but no IT administration role.', alibi: 'In board meeting all morning. 12 witnesses.', behavior: 'Immediately authorized all cooperation with investigators.', contradiction: '● No IT knowledge or access to deploy encryption\n● Solid alibi with witnesses\n● No financial motive' },
    ],
    requiredCluesRead: 3, requiredTools: ['scanner', 'ip'], correctSuspect: 's1',
    educationalTip: { emoji: '🎓', title: 'What Is Ransomware?', lesson: 'Ransomware is a program that locks all your files and demands payment to unlock them. It usually arrives via email attachments.\n\n✅ HOW TO STAY SAFE:\n• Never open email attachments from unknown senders\n• Check file extensions — real PDFs never end in .exe\n• Keep regular backups of important files\n• Report suspicious emails to your IT department immediately' },
  },

  // ============================================================
  // CASE 3 — DUBAI — SOCIAL ENGINEERING
  // ============================================================
  {
    id: 3, city: 'Dubai', country: '🇦🇪',
    title: 'The Trusted Stranger',
    category: 'Social Engineering',
    difficulty: 3,
    comicScenes: [
      { id: 'c1', bg: '#1A1200', panelTime: '02:00 PM', speaker: 'Agent Wells', avatar: '🕵️', text: 'Al-Fardan Bank Dubai. A high-value client just discovered AED 2.4 million moved from her account. She never authorized it.' },
      { id: 'c2', bg: '#0A1628', panelTime: '02:20 PM', speaker: 'Detective', avatar: '👤', text: 'The client remembers a call from "bank security" last week. The caller knew her account number, birthday, and mother\'s name. She trusted him.' },
      { id: 'c3', bg: '#1A0A00', panelTime: '02:35 PM', speaker: 'Agent Wells', avatar: '🕵️', text: 'This is social engineering — manipulating humans instead of hacking computers. Someone on the inside provided personal data to the caller.' },
    ],
    briefing: {
      location: 'Al-Fardan Private Bank, Dubai Financial District',
      summary: 'A bank client was tricked by a phone call from someone claiming to be bank security. They knew her personal details. AED 2.4M transferred. An insider helped.',
      mentorQuote: 'Social engineering is about trust, not hacking. Someone inside the bank leaked the client\'s data. Find who accessed her account records just before the call.',
    },
    evidence: [
      { id: 'ev1', type: 'EMAIL', title: 'Internal Data Access Log', preview: 'Account records accessed by staff ID: BK-2291', description: 'Bank system log:\nStaff ID BK-2291 accessed client Fatima Al-Rashid\'s full profile on Tuesday 3:00 PM\nFields viewed: account number, DOB, mother\'s name, balance\nNote: This was 48 hours before the fraud call.', hint: 'Someone accessed every personal detail needed for the fraud call — 2 days before it happened.', revealStep: 0, toolRequired: 'scanner', analysisNote: 'Staff ID BK-2291 belongs to a relationship manager who had no business reason to view this account.' },
      { id: 'ev2', type: 'URL', title: 'Fake Bank Support Site', preview: 'http://al-fardan-verify.com — not the real bank', description: 'The caller sent the client an SMS with link:\nhttp://al-fardan-verify.com\n\nThe real bank domain is alfardan.ae', hint: 'The fraudsters set up a fake verification site to make the scam seem official.', revealStep: 0, toolRequired: 'scanner', analysisNote: 'The fake site captured the OTP (one-time password) the client entered, allowing the transfer.' },
      { id: 'ev3', type: 'WHOIS', title: 'Fake Domain Registration', preview: 'al-fardan-verify.com — 4 days old', description: 'WHOIS:\nDomain: al-fardan-verify.com\nRegistered: 4 days before fraud\nOwner: Protected privacy\nPayment: Cryptocurrency (anonymous)', hint: 'Created specifically for this attack. No innocent site needs anonymous payment.', revealStep: 1, toolRequired: 'whois', analysisNote: 'The domain was purchased using Bitcoin 4 days before the fraud — planned in advance.' },
      { id: 'ev4', type: 'SOCIAL', title: 'Staff BK-2291 Social Activity', preview: '@omar_bk: luxury spending after months of debt posts', description: 'Instagram: @omar_bk\nPaused complaining about debt → suddenly posts luxury car rental and dinners in same week as fraud\n\nPhone records: 3 calls with unknown overseas number day before fraud', hint: 'A sudden lifestyle change right after the crime is a major red flag.', revealStep: 2, toolRequired: 'social', analysisNote: 'Omar\'s financial situation changed overnight, matching the fraud date. Overseas calls suggest a partner.' },
    ],
    suspects: [
      { id: 's1', name: 'Omar Saleh', role: 'Relationship Manager (BK-2291)', avatar: '👨‍💼', isTarget: true, profile: 'Age 29. Bank staff for 2 years. Had access to all client records. Recently posted about debt online.', alibi: '"I was at my desk all day." CCTV shows he stepped out for 40 minutes during the key time window.', behavior: 'Defensive when asked about the system access. Claims he was "just checking" the account.', contradiction: '● BK-2291 is his staff ID\n● Sudden luxury spending matches fraud date\n● 40-minute gap in CCTV during access window' },
      { id: 's2', name: 'Lena Kowalski', role: 'IT Support', avatar: '👩‍💻', isTarget: false, profile: 'Age 32. IT staff. Can access system logs but not client financial details.', alibi: 'All day IT support tickets confirmed. No access to client personal data.', behavior: 'Helpful. Provided all access logs to investigators.', contradiction: '● No access to client personal data\n● Verified with ticket system\n● Actively helped expose the breach' },
      { id: 's3', name: 'Fatima Al-Rashid', role: 'Client (Victim)', avatar: '👩', isTarget: false, profile: 'Age 55. High-net-worth client. Did not initiate the transfer knowingly.', alibi: 'She IS the victim. The money was taken from her account.', behavior: 'Distraught and cooperative. Reported immediately.', contradiction: '● She is the victim, not the perpetrator\n● No motive\n● Reported it herself' },
    ],
    requiredCluesRead: 3, requiredTools: ['scanner', 'whois'], correctSuspect: 's1',
    educationalTip: { emoji: '🎓', title: 'What Is Social Engineering?', lesson: 'Social engineering means tricking people (not computers) into giving up sensitive information. The attacker uses knowledge about you to seem trustworthy.\n\n✅ HOW TO STAY SAFE:\n• Your bank will NEVER ask for your password or OTP over the phone\n• If you get a suspicious call, hang up and call the official number yourself\n• Do not trust callers who know your personal details — criminals buy this data\n• Enable two-factor authentication on bank accounts' },
  },

  // ============================================================
  // CASE 4 — BERLIN — DARK WEB IDENTITY THEFT
  // ============================================================
  {
    id: 4, city: 'Berlin', country: '🇩🇪',
    title: 'The Dark Web Leak',
    category: 'Identity Theft',
    difficulty: 4,
    comicScenes: [
      { id: 'c1', bg: '#0D0D1A', panelTime: '11:00 PM', speaker: 'Agent Wells', avatar: '🕵️', text: 'Berlin. A software startup had its entire user database — 180,000 emails, passwords, and credit card numbers — listed for sale on the dark web.' },
      { id: 'c2', bg: '#1A0A2E', panelTime: '11:15 PM', speaker: 'Detective', avatar: '👤', text: 'The data was from TechHub Berlin, a co-working platform. Only 3 people had database admin credentials. One of them sold it.' },
      { id: 'c3', bg: '#0A1628', panelTime: '11:30 PM', speaker: 'Agent Wells', avatar: '🕵️', text: 'Follow the money. The dataset was uploaded 6 hours after a disgruntled ex-employee was denied severance pay.' },
    ],
    briefing: {
      location: 'TechHub Berlin — Co-working Platform HQ',
      summary: '180,000 user records from TechHub Berlin appeared for sale on a dark web marketplace. The leak occurred from inside — only 3 people had database access.',
      mentorQuote: 'Database leaks from insiders are common. Check who accessed the database just before the leak, and trace the dark web seller\'s communication patterns.',
    },
    evidence: [
      { id: 'ev1', type: 'EMAIL', title: 'Dark Web Listing Screenshot', preview: 'Seller: "zer0day_bb" — 180K TechHub records €800', description: 'Dark web marketplace listing:\nSeller: zer0day_bb\nProduct: TechHub Berlin full database dump\nPrice: €800 in Monero\nSample: First 100 records included\nUploaded: 6 hours after access event', hint: 'The seller has a history — "zer0day_bb" appears in 2 previous breach sales.', revealStep: 0, toolRequired: 'scanner', analysisNote: 'Dark web seller account "zer0day_bb" was created 3 months ago — coinciding with the suspect\'s contract end date.' },
      { id: 'ev2', type: 'IP', title: 'Database Export Log', preview: 'Full DB export from IP 192.168.4.22 at 11:47 PM', description: 'Database audit log:\nEvent: FULL TABLE EXPORT — all users\nTime: 11:47 PM (2 days before leak posted)\nSource IP: 192.168.4.22 (internal VPN)\nAccount used: admin_kramer', hint: 'A full export of ALL 180,000 users — no legitimate reason to do this overnight.', revealStep: 0, toolRequired: 'ip', analysisNote: 'admin_kramer is the account of Felix Kramer, who still had VPN access despite being let go.' },
      { id: 'ev3', type: 'WHOIS', title: 'Monero Wallet Activity', preview: 'Wallet received payment same day leak was confirmed', description: 'Blockchain trace:\nMonero wallet received payment 8 hours after data leak confirmation\nWallet previously used: same wallet funded zer0day_bb forum account registration', hint: 'Monero is designed to be anonymous — but the wallet activity pattern reveals timing clues.', revealStep: 1, toolRequired: 'whois', analysisNote: 'The same wallet funded the dark web account used to post the stolen data. A clear operational link.' },
      { id: 'ev4', type: 'SOCIAL', title: 'Forum History — zer0day_bb', preview: '"Berlin job complete. Paying off rent." — dark web post', description: 'Dark web forum post by zer0day_bb:\n"Berlin job complete. Those cheap bastards should have paid my severance."\n\nPosted same night as the database export.', hint: 'The attacker mentioned "severance" — a personal grievance that matches a dismissed employee.', revealStep: 2, toolRequired: 'social', analysisNote: 'The anger about severance narrows suspects significantly. Only one DB admin was denied severance.' },
    ],
    suspects: [
      { id: 's1', name: 'John Doe', bio: 'A known spammer with a history of minor offenses. No known coding skills.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400', isTarget: false, profile: 'Age 31. IT security contractor. Contract terminated after budget cuts 1 month ago. Had admin credentials not yet revoked.', alibi: '"I was at a conference in Manchester." Ticket stub shows he attended — but train records show he returned early.', behavior: 'Nervous during questioning. Refused to hand over laptop.', contradiction: '● His admin credentials were used after contract ended\n● Train records prove he was back in London during the attack\n● Username "d4rk_enc" matches his forum alias' },
      { id: 's2', name: 'Marcus Rauf', bio: 'Former IT intern. Recently dismissed. Possesses advanced knowledge of the student portal architecture.', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400', isTarget: true, profile: 'Age 28. ICU nurse. Opened suspicious email but has no technical knowledge. Has limited computer access.', alibi: 'Was on shift during attack. Confirmed by a dozen colleagues and security cameras.', behavior: 'Admitted opening the attachment by mistake. Very cooperative and visibly distressed.', contradiction: '● No technical ability to deploy ransomware\n● Verified alibi\n● She was the victim phished, not the attacker' },
      { id: 's3', name: 'Alice Smith', bio: 'Student who reported the phishing email. Behavior matches a potential insider threat, but lacks technical expertise.', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400', isTarget: false, profile: 'Age 52. CMO since 2015. Has executive credentials but no IT administration role.', alibi: 'In board meeting all morning. 12 witnesses.', behavior: 'Immediately authorized all cooperation with investigators.', contradiction: '● No IT knowledge or access to deploy encryption\n● Solid alibi with witnesses\n● No financial motive' },
    ],
    requiredCluesRead: 3, requiredTools: ['ip', 'social'], correctSuspect: 's1',
    educationalTip: { emoji: '🎓', title: 'What Is Identity Theft?', lesson: 'Identity theft occurs when criminals steal your personal data (name, passwords, card numbers) to impersonate you or commit fraud.\n\n✅ HOW TO STAY SAFE:\n• Use unique passwords for every website\n• Enable two-factor authentication everywhere\n• Check if your data was leaked at haveibeenpwned.com\n• Monitor your bank statements regularly for unknown transactions' },
  },

  // ============================================================
  // CASE 5 — SINGAPORE — CRYPTOJACKING
  // ============================================================
  {
    id: 5, city: 'Singapore', country: '🇸🇬',
    title: 'The Hidden Miner',
    category: 'Cryptojacking',
    difficulty: 4,
    comicScenes: [
      { id: 'c1', bg: '#0A1A0A', panelTime: '10:00 AM', speaker: 'Agent Wells', avatar: '🕵️', text: 'FinTech Corp Singapore. Their cloud servers are running at 97% CPU. Electricity bills tripled. But their apps are barely getting any traffic.' },
      { id: 'c2', bg: '#0A1628', panelTime: '10:20 AM', speaker: 'Detective', avatar: '👤', text: 'Someone secretly installed a cryptocurrency miner on their servers. It uses the company\'s electricity and computing power to mine crypto — and the profit goes to the attacker.' },
      { id: 'c3', bg: '#1A1A0A', panelTime: '10:40 AM', speaker: 'Agent Wells', avatar: '🕵️', text: 'The miner was planted through a compromised developer account. Find who did it — it\'s someone who knew the server architecture.' },
    ],
    briefing: {
      location: 'FinTech Corp Singapore — Cloud Infrastructure',
      summary: 'Company servers secretly mining Monero for an unknown attacker. CPU at 97%, costing thousands in electricity. Access was gained via a compromised dev account.',
      mentorQuote: 'Cryptojacking leaves server-side traces. Check the deployment logs and cryptocurrency wallet addresses to follow the money trail to the attacker.',
    },
    evidence: [
      { id: 'ev1', type: 'IP', title: 'Miner Process Deployment', preview: 'Miner process started from dev account: jin_dev', description: 'Server deployment log:\nProcess: xmrig_miner (cryptocurrency miner)\nDeployed by: jin_dev account\nDeployment IP: 103.21.44.88 (VPN — Malaysia)\nTime: 2:30 AM Saturday', hint: 'The miner was deployed at 2:30 AM when no one would notice. But it left a user account trace.', revealStep: 0, toolRequired: 'ip', analysisNote: 'jin_dev is assigned to developer Jin Wei. The Malaysia VPN is suspicious — Jin lives and works in Singapore.' },
      { id: 'ev2', type: 'URL', title: 'Mining Pool Connection', preview: 'servers contacting moneropool.darkmine.net', description: 'Network traffic log:\nOutbound connections to: moneropool.darkmine.net:3333\nFrequency: Every 30 seconds since Saturday\nWallet: 49XmR7B2k... (Monero)', hint: 'The wallet address receiving the mined crypto is where the money goes.', revealStep: 0, toolRequired: 'scanner', analysisNote: 'Monero pool wallet 49XmR7B2k has received payments for the past 3 weeks — the attack started long before discovery.' },
      { id: 'ev3', type: 'WHOIS', title: 'Mining Pool Domain Age', preview: 'darkmine.net — registered 4 months ago', description: 'WHOIS:\nDomain: moneropool.darkmine.net\nRegistered: 4 months ago\nOwner: anonymous\nHosted: Netherlands', hint: 'Legitimate mining pools are publicly known. This one is hidden and anonymous.', revealStep: 1, toolRequired: 'whois', analysisNote: '4 months ago matches when a developer received a "performance improvement" side project assignment and gained extra server access.' },
      { id: 'ev4', type: 'SOCIAL', title: 'Developer Forum Posts', preview: '@jw_coder: "passive income setup finally working ✓"', description: 'Twitter/X post by @jw_coder (Jin Wei):\n"Passive income setup finally working ✓ Singapore electricity too expensive anyway"\n\nPosted: Saturday — same day as miner deployment', hint: 'Bragging about "passive income" on the same day corporate servers were hijacked is very suspicious.', revealStep: 2, toolRequired: 'social', analysisNote: 'The timing and "Singapore electricity" comment suggest someone using the company\'s resources — not their own.' },
    ],
    suspects: [
      { id: 's1', name: 'Jin Wei', role: 'Backend Developer', avatar: '👨‍💻', isTarget: true, profile: 'Age 27. Backend developer with server deployment access. Has personal interest in cryptocurrency and was recently denied a salary raise.', alibi: '"I was asleep at 2:30 AM." No verification — no alibi witnesses. His home internet was inactive during deployment window.', behavior: 'Nervous. Deleted post when informed of investigation. Refused device search.', contradiction: '● His account (jin_dev) deployed the miner\n● Post matches exact deployment time\n● Deleted tweet after questioning' },
      { id: 's2', name: 'Priya Nair', role: 'DevOps Lead', avatar: '👩‍💻', isTarget: false, profile: 'Age 34. Manages cloud infrastructure. Has higher access than Jin but no cryptocurrency interests.', alibi: 'System logs show her account was inactive from 9 PM to 8 AM. Home security camera confirms she was home.', behavior: 'Immediately shut down the miner when alerted. Provided all logs.', contradiction: '● Account inactive all night\n● Camera alibi confirmed\n● She was the one who discovered and stopped the attack' },
      { id: 's3', name: 'David Tan', role: 'CTO / Co-founder', avatar: '👨‍💼', isTarget: false, profile: 'Age 42. Founder. Has root access to everything but owns the company — losing money is against his interests.', alibi: 'Was at a Singapore fintech awards dinner. Photos, CCTV, and 50+ witnesses.', behavior: 'Furious about the attack. Offered full cooperation and a bounty for information.', contradiction: '● Solid public alibi\n● Losing company money hurts him most\n● He owns the electricity bill' },
    ],
    requiredCluesRead: 3, requiredTools: ['ip', 'scanner'], correctSuspect: 's1',
    educationalTip: { emoji: '🎓', title: 'What Is Cryptojacking?', lesson: 'Cryptojacking means secretly using someone else\'s computer to mine cryptocurrency. You pay the electricity bill — they get the profit.\n\n✅ HOW TO STAY SAFE:\n• If your computer suddenly runs very slow or hot for no reason, check running processes\n• Use strong unique passwords for all developer accounts\n• Monitor unusual outbound network connections\n• Enable alerts for high CPU usage on servers' },
  },

  // ============================================================
  // CASE 6 — ISTANBUL — DEEPFAKE FRAUD
  // ============================================================
  {
    id: 6, city: 'Istanbul', country: '🇹🇷',
    title: 'The Fake Face',
    category: 'Deepfake Fraud',
    difficulty: 5,
    comicScenes: [
      { id: 'c1', bg: '#1A0A1A', panelTime: '03:00 PM', speaker: 'Agent Wells', avatar: '🕵️', text: 'Istanbul. A manufacturing company\'s CFO received a video call from who appeared to be the company CEO ordering an emergency transfer of €900,000.' },
      { id: 'c2', bg: '#0A1628', panelTime: '03:20 PM', speaker: 'Detective', avatar: '👤', text: 'The CFO transferred the money. But the CEO was in a flight to Tokyo and never made any call. Someone created a deepfake video of the CEO\'s face in real-time.' },
      { id: 'c3', bg: '#2A0A00', panelTime: '03:40 PM', speaker: 'Agent Wells', avatar: '🕵️', text: 'This required inside information about the CEO\'s schedule and voice samples. Find who had access to both.' },
    ],
    briefing: {
      location: 'Boran Manufacturing, Istanbul HQ',
      summary: 'CFO was tricked by a real-time deepfake video call impersonating the CEO. €900,000 transferred. The attacker needed the CEO\'s schedule and video samples.',
      mentorQuote: 'Deepfakes require two things: video samples of the victim and knowledge of their schedule. Find who collected CEO video material and knew he would be unreachable.',
    },
    evidence: [
      { id: 'ev1', type: 'IP', title: 'Video Call Source IP', preview: 'Call from: 91.108.56.200 — Telegram server then VPN', description: 'Video call metadata:\nApp used: modified video call app\nEntry IP: 91.108.56.200 → routed through VPN\nCall duration: 4 minutes\nDeepfake software signature detected in video stream', hint: 'The call was made through a modified app designed to overlay a deepfake face in real-time.', revealStep: 0, toolRequired: 'ip', analysisNote: 'The VPN exit node is in the same city as the registered device. The attacker did not travel far.' },
      { id: 'ev2', type: 'EMAIL', title: 'CEO Video Library Access', preview: 'Internal file server: CEO_interviews_2023 folder accessed', description: 'File server log:\nFolder: /media/CEO_interviews_2023\nAccessed by: m.demir (Marketing dept)\nDownloaded: 8 video files (total 2.3 GB)\nTime: 3 weeks before fraud', hint: 'Deepfakes are trained on video samples. Someone downloaded hours of CEO footage weeks in advance.', revealStep: 0, toolRequired: 'scanner', analysisNote: 'Marketing has legitimate access but no reason to download 2.3GB of CEO video to a personal drive.' },
      { id: 'ev3', type: 'SOCIAL', title: 'Deepfake Tool Purchase', preview: 'Credit card: FaceSwap Pro license — €299 purchase', description: 'Bank records (obtained via warrant):\nPurchase: FaceSwap Pro — real-time deepfake software\nAmount: €299\nDate: 2 weeks before fraud\nCard: linked to suspect\'s personal account', hint: 'FaceSwap Pro is commercial deepfake software capable of real-time face replacement on video calls.', revealStep: 1, toolRequired: 'social', analysisNote: 'The software was purchased 2 weeks before the fraud — deliberate preparation, not coincidence.' },
      { id: 'ev4', type: 'WHOIS', title: 'CEO Tokyo Schedule Leak', preview: 'CEO flight details shared on internal chat — screenshot taken', description: 'Internal messaging log:\nUser m.demir accessed CEO travel schedule 1 week before fraud\nScreenshot saved: CEO_tokyo_dates.png\nFile transferred to personal cloud: unknown destination', hint: 'The attacker needed to know exactly when the CEO would be unreachable. This person checked.', revealStep: 2, toolRequired: 'whois', analysisNote: 'Knowing the CEO is mid-flight (no phone) is critical for the fraud — it prevents the CFO from calling to verify.' },
    ],
    suspects: [
      { id: 's1', name: 'Mert Demir', role: 'Marketing Executive', avatar: '👨‍💼', isTarget: true, profile: 'Age 31. Marketing exec with access to company media library. Recently denied promotion. Downloaded CEO videos and accessed his travel schedule.', alibi: '"Working from home that afternoon." Home internet shows very high network activity during call time — consistent with running deepfake rendering software.', behavior: 'Became pale when video access logs were shown. Denied downloading files despite log evidence.', contradiction: '● His account m.demir downloaded CEO videos\n● High network usage matches deepfake rendering\n● Software purchase 2 weeks before fraud' },
      { id: 's2', name: 'Ayse Korkmaz', role: 'CFO (Victim)', avatar: '👩‍💼', isTarget: false, profile: 'Age 48. CFO for 10 years. Made the transfer in good faith believing it was the real CEO.', alibi: 'She was the victim of the fraud.', behavior: 'Reported it immediately the moment she could not reach the CEO on his mobile.', contradiction: '● She is the victim\n● No motive\n● Reported it herself — losing the money was devastating' },
      { id: 's3', name: 'Kemal Yildiz', role: 'IT Infrastructure Manager', avatar: '👨‍🔧', isTarget: false, profile: 'Age 38. IT manager. Has server access but not the marketing media library.', alibi: 'Was doing server maintenance work confirmed by ticketing system with timestamps.', behavior: 'Helped trace the video call metadata immediately.', contradiction: '● No access to CEO media files\n● Work confirmed by system logs\n● Assisted actively in exposing the attack' },
    ],
    requiredCluesRead: 3, requiredTools: ['ip', 'social'], correctSuspect: 's1',
    educationalTip: { emoji: '🎓', title: 'What Is a Deepfake?', lesson: 'A deepfake is an AI-generated fake video where someone\'s face is replaced with another person\'s. Technology now makes this possible in real-time during video calls.\n\n✅ HOW TO STAY SAFE:\n• For large financial transfers, always verify via a separate channel (call back on a known number)\n• Establish a company code word for emergency money requests\n• Be suspicious of urgent requests with no time to verify\n• Real executives will not mind you taking 5 minutes to confirm' },
  },
];

// CASES 7-12 are in data/cases2.js — see data/casesIndex.js for the combined export
