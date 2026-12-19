/* =====================================================================
   EDIT THIS FILE ONLY — everything on the site is generated from it.
   Empty or delete a section and it disappears from the page and nav.
   Publication stats (counts, first-author, etc.) are computed
   automatically from the `publications` list below.
   ===================================================================== */

window.SITE = {
  profile: {
    name: "Osama Wehbi",
    degrees: "Ph.D.",
    role: "Trustworthy AI Consultant · AI Security",
    affiliation: "IVADO",
    location: "Montréal, Canada",
    avatar: "assets/me.webp",            // 640x640, metadata stripped
    cv: "assets/Osama_Wehbi_CV.pdf",      // rebuild from cv-source/ when it changes
    email: "osama.wehbi97@outlook.com",
    citations: "220+",
    tagline:
      "I help organizations build AI they can trust. My research defends distributed AI against backdoors and poisoning across the whole federated learning lifecycle, from client selection to post-deployment sanitization.",
    socials: [
      { label: "Google Scholar", icon: "scholar",  url: "https://scholar.google.com/citations?user=6AMEO3cAAAAJ&hl=en" },
      { label: "GitHub",         icon: "github",   url: "https://github.com/OsamaWehbi" },
      { label: "LinkedIn",       icon: "linkedin", url: "https://www.linkedin.com/in/osama-wehbi" },
      { label: "Email",          icon: "mail",     url: "mailto:osama.wehbi97@outlook.com" }
    ]
  },

  about: [
    "I am a <b>Trustworthy AI Consultant at IVADO</b> and hold a Ph.D. in Computer Engineering from <b>Polytechnique Montréal</b> (2026, <b>Mention d'excellence</b>). I specialize in <b>AI security</b>, <b>adversarial machine learning</b> and <b>federated learning security</b>. At IVADO I lead the end-to-end build of a secure, trustworthy AI agent for a public-sector client, from the data pipeline and agent harness to the UI/UX.",
    "My dissertation, <i>Detecting and Mitigating Backdoor Attacks in Federated Learning</i>, develops a multi-layer defense that covers every stage of training, from trust-aware client selection and pre-training data sanitization to in-training detection and post-training model cleansing.",
    "Before Polytechnique, I was a research assistant at <b>MBZUAI</b> working on trustworthy and fair federated learning for IoT and smart cities (IEEE ICSC 2024 Best Paper Award), and a part-time faculty member at the <b>Lebanese American University</b>.",
    "Lately I also build open-source security tooling for LLM applications and AI agents, including prompt-injection benchmarks, MCP and skill scanners, and agent trace forensics."
  ],

  interests: [
    "AI Security",
    "Adversarial Machine Learning",
    "Federated Learning Security",
    "Backdoor & Poisoning Defenses",
    "Trustworthy AI",
    "Game-Theoretic Security",
    "Intrusion Detection",
    "LLM & Agent Security"
  ],

  education: [
    { degree: "Ph.D., Computer Engineering (Cybersecurity for AI)", school: "Polytechnique Montréal, Canada", year: "Jan 2023 – Dec 2026", note: "Mention d'excellence" },
    { degree: "M.S., Computer Science", school: "Lebanese American University, Lebanon", year: "Jan 2020 – Aug 2022" },
    { degree: "Professional Master's, Information Systems Management", school: "Université Libanaise, Lebanon", year: "2020" },
    { degree: "B.S., Business Administration (Business Computer)", school: "Université Libanaise, Lebanon", year: "2017 – 2019" }
  ],

  news: [
    { date: "Dec 2026", text: "🎓 Graduated with a <b>Ph.D. in Computer Engineering</b> from Polytechnique Montréal, with the <b>mention d'excellence</b>." },
    { date: "Nov 2026", text: "Joined <b>IVADO</b> as a <b>Trustworthy AI Consultant</b>, leading a secure, trustworthy AI agent project for a public-sector client." },
    { date: "2026", text: "<i>Mitigating one-to-N backdoor attacks in federated learning</i> published at <b>IEEE FLICS 2026</b>." },
    { date: "2026", text: "<i>Designing federated learning marketplaces</i> published in <b>IEEE TNSE</b>." },
    { date: "2024", text: "🏆 <b>Best Paper Award</b> at the Intelligent Cybersecurity Conference (ICSC 2024), Valencia." }
  ],

  /* Thesis pipeline — each stage lists the `short` names of its papers */
  research: {
    intro: "My thesis secures federated learning at every stage of training. Each stage is a separate defense, and together they form one pipeline.",
    stages: [
      { n: 1, name: "Selection",     color: "#a16207", desc: "Choose trustworthy clients with mutual trust, reputation and matching games.", papers: ["CTF", "Mutual Trust", "FedMint"] },
      { n: 2, name: "Pre-training",  color: "#0f766e", desc: "Each client finds and removes poisoned samples from its own data before local training.", papers: ["FL-PBM", "One-to-N"] },
      { n: 3, name: "In-training",   color: "#1d4ed8", desc: "Track client behaviour with reputation, incentives and game theory to suppress malicious clients during training.", papers: ["FedBBA"] },
      { n: 4, name: "Post-training", color: "#6d28d9", desc: "Remove backdoors from the converged global model through machine unlearning, without knowing the trigger.", papers: ["SCRUB-FL"] }
    ]
  },

  experience: [
    {
      role: "Trustworthy AI Consultant",
      org: "IVADO", url: "https://ivado.ca/",
      date: "Nov 2026 – Present", location: "Montréal, Canada",
      // Government project: keep the client unnamed.
      desc: "Leading the end-to-end development of a <b>secure, trustworthy AI agent</b> that automates academic credential-equivalence assessments for a public-sector client.",
      points: [
        "<b>Data:</b> designed the full data pipeline to ingest, extract, normalize and validate credential documents and equivalence rules.",
        "<b>Agent:</b> designed the agent architecture and its harness (tools, guardrails and evaluation), with grounded, traceable decisions.",
        "<b>Security &amp; trust:</b> built in protection against prompt injection and data leakage, with auditable outputs.",
        "<b>UI/UX:</b> designed the user interface and experience for the people who review the agent's decisions."
      ],
      tags: ["LLM Agents", "Agent Harness", "Data Pipelines", "AI Security", "Trustworthy AI", "UI/UX"]
    },
    {
      role: "Doctoral Researcher, AI Security & Federated Learning",
      org: "Polytechnique Montréal", url: "https://www.polymtl.ca/",
      date: "Jan 2023 – Dec 2026", location: "Montréal, Canada",
      desc: "Built a multi-layer defense against backdoor and poisoning attacks covering client selection, pre-, in- and post-training, plus a decentralized mutual-trust framework. Ran large experiment campaigns on Digital Research Alliance of Canada clusters.",
      tags: ["PyTorch", "Federated Learning", "Game Theory", "Slurm / HPC"]
    },
    {
      role: "Research Assistant",
      org: "Mohamed bin Zayed University of Artificial Intelligence (MBZUAI)", url: "https://mbzuai.ac.ae/",
      date: "Nov 2022 – May 2024", location: "Abu Dhabi, UAE",
      desc: "Trustworthy, fair and secure federated learning for IoT and smart cities. Designed ensemble-based detection of free-riders and malicious participants, which won the IEEE ICSC 2024 Best Paper Award.",
      tags: ["Trust & Reputation", "Client Selection", "IoT"]
    },
    {
      role: "Research Assistant & Teaching Assistant",
      org: "Lebanese American University", url: "https://www.lau.edu.lb/",
      date: "2020 – 2022", location: "Beirut, Lebanon",
      desc: "Led research on intelligent IoT client selection for federated learning using matching game theory (IEEE GLOBECOM 2022, IEEE IoT Journal 2023). Taught the practical part of four undergraduate CS courses as a teaching assistant.",
      tags: ["Matching Games", "IoT", "Teaching"]
    },
    {
      role: "Part-Time Faculty Member, Computer Science",
      org: "Lebanese American University", url: "https://www.lau.edu.lb/",
      date: "2020 – 2022", location: "Beirut, Lebanon",
      desc: "Taught CSC201 Computer Applications, preparing the material, giving the sessions, and setting and grading exams for classes of 30–40 students, mostly hybrid during the pandemic. Co-supervised undergraduate capstone projects.",
      tags: ["Teaching", "Capstone Supervision"]
    }
  ],

  /* ----------------------------------------------------------------
     status: "published" | "review" (preprints must already be public on arXiv)
     type:   "journal" | "conference"
     first:  true if you are first author
     short:  short name used by the research pipeline above
     BibTeX is generated automatically for every entry.
     ---------------------------------------------------------------- */
  publications: [
    // Papers under review appear only once they are public on arXiv.
    {
      short: "SCRUB-FL", first: true, type: "journal", status: "review", year: 2026,
      title: "SCRUB-FL: Sanitizing and Cleansing Representations via Unlearning of Backdoors",
      authors: "O. Wehbi, S. Arisdakessian, O. Abdel Wahab, A. Mourad, H. Otrok",
      venue: "arXiv preprint arXiv:2606.22700",
      links: { arxiv: "https://arxiv.org/abs/2606.22700" }
    },
    {
      short: "FL-PBM", first: true, type: "journal", status: "review", year: 2026,
      title: "FL-PBM: Pre-Training Backdoor Mitigation for Federated Learning",
      authors: "O. Wehbi, S. Arisdakessian, O. Abdel Wahab, A. Mourad, H. Otrok, J. Bentahar",
      venue: "arXiv preprint arXiv:2603.28673",
      links: { arxiv: "https://arxiv.org/abs/2603.28673" }
    },
    {
      short: "FedBBA", first: true, type: "journal", status: "review", year: 2026,
      title: "Mitigating Backdoor Attacks in Federated Learning Using PPA and MiniMax Game Theory",
      authors: "O. Wehbi, S. Arisdakessian, O. Abdel Wahab, A. Avila, A. Mourad, H. Otrok",
      venue: "arXiv preprint arXiv:2603.28652",
      links: { arxiv: "https://arxiv.org/abs/2603.28652" }
    },
    {
      short: "One-to-N", first: true, type: "conference", status: "published", year: 2026,
      title: "Mitigating One-to-N Backdoor Attacks in Federated Learning",
      authors: "O. Wehbi, S. Arisdakessian, O. Abdel Wahab, A. Mourad, H. Otrok",
      venue: "IEEE Int. Conf. on Federated Learning and Intelligent Computing Systems (FLICS)", pages: "72–80",
      links: { doi: "https://doi.org/10.1109/FLICS70075.2026.11621963" }
    },
    {
      short: "CTF", first: true, type: "journal", status: "published", year: 2024,
      title: "Enhancing Mutual Trustworthiness in Federated Learning for Data-Rich Smart Cities",
      authors: "O. Wehbi, S. Arisdakessian, M. Guizani, O. Abdel Wahab, A. Mourad, H. Otrok, H. Al Khzaimi, B. Ouni",
      venue: "IEEE Internet of Things Journal", volume: "12", number: "3", pages: "3105–3117", links: {}
    },
    {
      short: "FedMint", first: true, type: "journal", status: "published", year: 2023,
      title: "FedMint: Intelligent Bilateral Client Selection in Federated Learning with Newcomer IoT Devices",
      authors: "O. Wehbi, S. Arisdakessian, O. Abdel Wahab, H. Otrok, S. Otoum, A. Mourad, M. Guizani",
      venue: "IEEE Internet of Things Journal", volume: "10", number: "23", pages: "20884–20898", links: {}
    },
    {
      short: "Mutual Trust", first: true, type: "conference", status: "published", year: 2023,
      title: "Towards Mutual Trust-Based Matching for Federated Learning Client Selection",
      authors: "O. Wehbi, O. Abdel Wahab, A. Mourad, H. Otrok, H. Alkhzaimi, M. Guizani",
      venue: "IEEE Int. Wireless Communications and Mobile Computing Conf. (IWCMC)", pages: "1112–1117", links: {}
    },
    {
      short: "Bilateral", first: true, type: "conference", status: "published", year: 2022,
      title: "Towards Bilateral Client Selection in Federated Learning Using Matching Game Theory",
      authors: "O. Wehbi, S. Arisdakessian, O. Abdel Wahab, H. Otrok, S. Otoum, A. Mourad",
      venue: "IEEE Global Communications Conference (GLOBECOM)", pages: "1–6", links: {}
    },
    {
      type: "journal", status: "published", year: 2026,
      title: "Designing Federated Learning Marketplaces: Incentives, Network Dynamics, and Decentralized Learning",
      authors: "S. Arisdakessian, O. Wehbi, O. Abdel Wahab, A. Mourad, H. Otrok, M. Guizani",
      venue: "IEEE Transactions on Network Science and Engineering", links: {}
    },
    {
      type: "journal", status: "published", year: 2025,
      title: "Towards Vox Populi in Federated Learning: A Fair and Inclusive Client Selection Framework",
      authors: "S. Arisdakessian, O. Wehbi, O. Abdel Wahab, A. Mourad, H. Otrok",
      venue: "IEEE Transactions on Artificial Intelligence", links: {}
    },
    {
      type: "journal", status: "published", year: 2025,
      title: "A Two-Level Dirichlet Framework for Heterogeneous Federated Network",
      authors: "S. Arisdakessian, O. Wehbi, O. Abdel Wahab, A. Mourad, H. Otrok, M. Guizani",
      venue: "IEEE Transactions on Network Science and Engineering", links: {}
    },
    {
      type: "conference", status: "published", year: 2025,
      title: "Improving Class-Level Fairness Under Non-IID Data Distributions in Federated Learning",
      authors: "S. Arisdakessian, O. Abdel Wahab, O. Wehbi, A. Mourad, H. Otrok",
      venue: "IEEE Int. Conf. on Distributed Computing Systems Workshops (ICDCSW)", pages: "740–747", links: {}
    },
    {
      type: "conference", status: "published", year: 2024, award: "Best Paper Award",
      title: "Detecting Free-Riders in Federated Learning Using an Ensemble of Similarity Distance Metrics",
      authors: "S. Arisdakessian, O. Abdel Wahab, O. Wehbi, A. Mourad, H. Otrok",
      venue: "Intelligent Cybersecurity Conference (ICSC)", pages: "245–252", links: {}
    },
    {
      type: "conference", status: "published", year: 2024,
      title: "Trustworthy Hierarchical Federated Learning for Digital Healthcare",
      authors: "S. Arisdakessian, O. Abdel Wahab, O. Wehbi, A. Mourad, H. Otrok",
      venue: "IEEE Annual Congress on Artificial Intelligence of Things (AIoT)", pages: "60–62", links: {}
    },
    {
      type: "journal", status: "published", year: 2024,
      title: "The Metaverse: Survey, Trends, Novel Pipeline Ecosystem & Future Directions",
      authors: "H. Sami, A. Hammoud, M. Arafeh, M. Wazzeh, S. Arisdakessian, M. Chahoud, O. Wehbi, M. Ajaj, A. Mourad, H. Otrok, et al.",
      venue: "IEEE Communications Surveys & Tutorials", volume: "26", number: "4", pages: "2914–2960", links: {}
    }
  ],

  projects: [
    { title: "SecureAIOps", desc: "Agentic SOC copilot with a guarded multi-agent graph, AI firewall, MITRE ATT&CK mapping, explainable risk scoring and policy-grounded RAG.", tags: ["Multi-agent", "SOC", "RAG"], url: "https://github.com/OsamaWehbi/SecureAIOps" },
    { title: "agent-replay", desc: "Flight recorder and security checker for AI agents that finds prompt injection and data exfiltration in agent traces and replays runs with an injected tool result.", tags: ["Agents", "Forensics"], url: "https://github.com/OsamaWehbi/agent-replay" },
    { title: "llm-tripwire", desc: "Canary tokens for LLM apps that catch system-prompt leaks, RAG exfiltration and agent misuse, even when the model reformats or encodes what it leaks.", tags: ["LLM", "Detection"], url: "https://github.com/OsamaWehbi/llm-tripwire" },
    { title: "mcp-vet", desc: "Security scanner for MCP servers that detects tool poisoning, over-permissioned tools, rug pulls and shadowing.", tags: ["MCP", "Scanner"], url: "https://github.com/OsamaWehbi/mcp-vet" },
    { title: "prompt-shield-bench", desc: "Benchmark that measures how many attacks a prompt-injection defense stops, how much legitimate input it blocks, and how much latency it adds.", tags: ["Benchmark", "Prompt Injection"], url: "https://github.com/OsamaWehbi/prompt-shield-bench" },
    { title: "injection-range", desc: "Test pages that hide prompt injections from people but not from browsing agents, with a canary server and a scorer.", tags: ["Browsing Agents", "Red Team"], url: "https://github.com/OsamaWehbi/injection-range" },
    { title: "rag-vet", desc: "Scan documents for hidden instructions, exfiltration links, secrets and personal data before they enter a RAG index.", tags: ["RAG", "Scanner"], url: "https://github.com/OsamaWehbi/rag-vet" },
    { title: "skill-vet", desc: "Security scanner for agent skills that flags hidden instructions, dangerous scripts, broad permissions and unapproved changes.", tags: ["Agents", "Supply Chain"], url: "https://github.com/OsamaWehbi/skill-vet" },
    { title: "vuln-review-bench", desc: "Pull requests with planted security vulnerabilities, and clean look-alikes, for benchmarking AI code reviewers.", tags: ["Benchmark", "Code Review"], url: "https://github.com/OsamaWehbi/vuln-review-bench" }
  ],

  awards: [
    { title: "Mention d'excellence", detail: "Ph.D. in Computer Engineering, Polytechnique Montréal, 2026 (the jury's special recommendation for thesis excellence)" },
    { title: "Best Paper Award", detail: "Intelligent Cybersecurity Conference (ICSC 2024), Valencia, Spain" },
    { title: "Session Chair", detail: "IEEE IWCMC 2023, Marrakech, Morocco" },
    { title: "Peer Reviewer Recognition", detail: "IEEE Transactions on Services Computing, 2024" }
  ],

  teaching: [
    { course: "Part-Time Faculty, CSC201 Computer Applications", place: "Lebanese American University", date: "2020 – 2022" },
    { course: "Teaching Assistant, CSC243 Intro to OOP, CSC326 Operating Systems, CSC375 Database Management Systems, CSC447 Parallel Programming for Multicore and Cluster Systems", place: "Lebanese American University", date: "2020 – 2022" },
    { course: "Co-supervisor, undergraduate capstone projects", place: "Lebanese American University", date: "2020 – 2022" }
  ],

  service: [
    "Reviewer, <i>IEEE Transactions on Services Computing</i> (2023 – present)",
    "Reviewer, <i>IEEE Transactions on Network and Service Management</i> (2023 – present)",
    "Session Chair, IEEE IWCMC 2023"
  ],

  skills: [
    { group: "AI Security", items: ["Adversarial ML", "Backdoor Detection", "Data Poisoning Defense", "Machine Unlearning", "Trustworthy AI"] },
    { group: "Machine Learning", items: ["PyTorch", "TensorFlow", "Scikit-learn", "FedML", "PySyft", "NumPy", "Pandas"] },
    { group: "Cybersecurity", items: ["Intrusion Detection", "Threat Intelligence", "SIEM / ELK", "Wireshark", "Snort", "Metasploit"] },
    { group: "Systems & Languages", items: ["Python", "Bash", "C/C++", "Java", "SQL", "Linux", "Docker", "Kubernetes", "Slurm / HPC"] },
    { group: "Spoken Languages", items: ["English (fluent)", "French (intermediate)", "Arabic (native)"] }
  ],

  certificates: [
    { name: "Foundations of Cybersecurity", issuer: "Google Cybersecurity Professional Certificate · Coursera", date: "2026", url: "" }
  ],

  talks: [],
  posts: []
};
