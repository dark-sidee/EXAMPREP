import { ExamCategory, SolutionPDF } from "./types";

export const EXAM_CATEGORIES: ExamCategory[] = [
  {
    id: "jee-main",
    name: "JEE Main",
    fullName: "Joint Entrance Examination (Main) Vault",
    icon: "GraduationCap",
    description: "Highly focused year-by-year papers with step-by-step solutions, test series, standard formulas, and revision books.",
    badge: "Most Popular",
    subjectStreams: ["Physics", "Chemistry", "Mathematics", "All Subjects"],
    bundlePrice: 299
  },
  {
    id: "jee-advanced",
    name: "JEE Advanced",
    fullName: "Joint Entrance Examination (Advanced) Master Vault",
    icon: "Award",
    description: "Rigorous, deeply explained multi-correct and numerical solutions featuring detailed conceptual proofs and handbooks.",
    badge: "Elite Level",
    subjectStreams: ["Physics", "Chemistry", "Mathematics", "All Subjects"],
    bundlePrice: 399
  },
  {
    id: "neet",
    name: "NEET",
    fullName: "NEET Medical Prep Complete Vault",
    icon: "HeartPulse",
    description: "Complete chapter-wise and year-wise solutions with NCERT page references, mock exams, and cheat codes for high scores.",
    badge: "100% NCERT",
    subjectStreams: ["Physics", "Chemistry", "Biology", "All Subjects"],
    bundlePrice: 299
  },
  {
    id: "cuet",
    name: "CUET",
    fullName: "Common University Entrance Test Vault",
    icon: "BookOpen",
    description: "Lighter, speed-focused solution booklets, chapter-wise mock tests, and concise shortcut files matching CBT patterns.",
    badge: "Central Univ",
    subjectStreams: ["Physics", "Chemistry", "Mathematics", "Biology", "All Subjects"],
    bundlePrice: 249
  },
  {
    id: "cee",
    name: "CEE",
    fullName: "Common Entrance Examination Vault",
    icon: "Compass",
    description: "State-level competitive engineering solver manuals, full mocks, and handy tricks books emphasizing speed math.",
    badge: "State Level",
    subjectStreams: ["Physics", "Chemistry", "Mathematics", "All Subjects"],
    bundlePrice: 199
  },
  {
    id: "isi-cmi",
    name: "ISI & CMI",
    fullName: "ISI B.Stat/B.Math & CMI Entrance Vault",
    icon: "Calculator",
    description: "Proof-focused solutions for B.Stat/B.Math & CMI entrances, featuring intensive real analysis, combinatorics, modular algebra, logic proofs, and advanced probability secrets.",
    badge: "Olympiad Level",
    subjectStreams: ["Mathematics", "Computer Science", "All Subjects"],
    bundlePrice: 349
  }
];

export const SOLUTION_PDFS: SolutionPDF[] = [
  // ========================================================
  // --- JEE MAIN - PYQs (Fully Cleaned of Years) -----------
  // ========================================================
  {
    id: "jm-pyq-1",
    examId: "jee-main",
    title: "Physics Master Archive Collection",
    subject: "Physics",
    categoryFolder: "pyq",
    yearRange: "Master Edition",
    rating: 4.9,
    reviewCount: 382,
    pages: 184,
    size: "4.8 MB",
    description: "Step-by-step solutions for several cycles of top Physics questions. Includes visual circuit diagrams, mechanics vector translations, and clear explanation shortcuts.",
    highlights: [
      "Covers intensive shifts across premium target release cycles",
      "NCERT references for core semiconductor and modern physics",
      "Includes alternative shortcut methods for fast mechanics solver",
      "Completely ad-free and structured chapter-by-chapter"
    ],
    samplePages: [
      "[SAMPLE PREVIEW MODE]\n\nPAGE 1: MECHANICS & ROTATIONAL DYNAMICS\n\nQuestion:\nA solid sphere of mass M and radius R rolls down a rough inclined plane of angle θ without slipping. Calculate the minimum coefficient of static friction μ_s required.\n\nExplanation Preview:\nWe apply Newton's second law for translational motion: Mg sinθ - f_s = Ma.\nAnd rotational motion about the center of mass: f_s * R = I * α.\nFor rolling without slipping: a = R * α.\nThe moment of inertia of a solid sphere is I = (2/5)MR^2...\n\n[🔒 Upgrade to view full solutions with diagrams, steps, and formulas]"
    ],
    solutionPages: [
      "PAGE 1: MECHANICS & ROTATIONAL DYNAMICS\n\nQuestion:\nA solid sphere of mass M and radius R rolls down a rough inclined plane of angle θ without slipping. Calculate the minimum coefficient of static friction μ_s required.\n\nStep-by-Step Solution:\n1. Write down force equations along the incline:\n   Mg sinθ - f_s = Ma  --- (Equation 1)\n\n2. Write down torque equation about center of mass:\n   τ = f_s * R = I * α  --- (Equation 2)\n\n3. Relate parameter variables for pure rolling (no slipping):\n   a = R * α  =>  α = a / R\n\n4. Substitute moment of inertia of solid sphere (I = 2/5 M R^2) into Eq 2:\n   f_s * R = (2/5)MR^2 * (a / R)\n   f_s = (2/5)Ma\n\n5. Substitute friction f_s back into Equation 1:\n   Mg sinθ - (2/5)Ma = Ma\n   Mg sinθ = (7/5)Ma  =>  a = (5/7)g sinθ\n\n6. Find the required friction force:\n   f_s = (2/5)M * (5/7)g sinθ = (2/7)Mg sinθ\n\n7. The normal force N = Mg cosθ.\n   To avoid slipping: f_s ≤ μ_s * N\n   (2/7)Mg sinθ ≤ μ_s * Mg cosθ\n   μ_s ≥ (2/7) tanθ\n\n★ KEY SHORTCUT: For any rolling body with parameter k (where I = kMR^2), the critical friction coefficient is μ_s ≥ [k / (k + 1)] * tanθ. For a solid sphere, k = 2/5, giving (2/5)/(7/5) * tanθ = (2/7) * tanθ."
    ]
  },
  {
    id: "jm-pyq-2",
    examId: "jee-main",
    title: "Chemistry Elite PYQ Set",
    subject: "Chemistry",
    categoryFolder: "pyq",
    yearRange: "Elite Archive",
    rating: 4.8,
    reviewCount: 294,
    pages: 156,
    size: "3.9 MB",
    description: "Detailed analysis of Physical, Inorganic, and Organic Chemistry shifts. Focuses on reaction mechanisms and coordination theory stereochemistry tables.",
    highlights: [
      "Inorganic blocks styled with table properties",
      "Organic reaction steps annotated with attack vectors",
      "Excel-grade decimal arithmetic calculations"
    ],
    samplePages: [
      "[SAMPLE PREVIEW MODE]\n\nPAGE 1: ORGANIC MECHANISMS (NUCLEOPHILIC SUBSTITUTION)\n\nQuestion:\nArrange key substrates in decreasing rate of S_N1 solvolysis...\n\n[🔒 Upgrade to unlock all detailed mechanisms, calculations and coordination compound answers!]"
    ],
    solutionPages: [
      "PAGE 1: ORGANIC MECHANISMS (NUCLEOPHILIC SUBSTITUTION)\n\nQuestion:\nArrange key substrates in decreasing rate of S_N1 solvolysis...\n\nStep-by-Step Reaction Mechanism:\n1. S_N1 reaction rates depend heavily on Carbocation stability: 3° > 2° > 1° > Methyl.\n2. 2-Bromo-2-methylpropane completes a highly stable tertiary carbocation because of 9 alpha-hydrogens providing hyperconjugation stabilization.\n3. Rate Order: 3° Substrate > 2° Substrate > Methyl."
    ]
  },

  // ========================================================
  // --- JEE MAIN - MOCKS (1 to 4) --------------------------
  // ========================================================
  {
    id: "jm-mock-1",
    examId: "jee-main",
    title: "Mock Test 01 - Alpha Series",
    subject: "All Subjects",
    categoryFolder: "mock",
    yearRange: "Premium Tier",
    rating: 4.95,
    reviewCount: 512,
    pages: 45,
    size: "1.5 MB",
    description: "First-tier mock test configured precisely on the computer-based test template. Includes Section A multiple choice and Section B numerical value grids.",
    highlights: [
      "30 questions per subject with dual section parameters",
      "Perfect simulation with precise marking keys (+4, -1)",
      "High yield questions curated from top technical coaching faculties"
    ],
    samplePages: [
      "[SAMPLE PREVIEW MODE]\n\nNTA FULL-LENGTH MOCK\n\nSection A: Mathematics MCQ (Q1 to Q20)\nSection B: Mathematics Numerical Value (Q21 to Q30)\n\nQuestion 1: Let f: R -> R be defined as f(x) = x^3 + 5. Find the value of f^-1(13)...\n\n[🔒 Unlock the full Mock Exam to access high-yield question grids!]"
    ],
    solutionPages: [
      "MOCK TEST 01 SOLUTIONS\n\nQuestion 1:\nLet f(x) = x^3 + 5. Find the value of f^-1(13).\n\nStep-by-step Solution:\n1. Set y = f(x) => y = x^3 + 5.\n2. Rearrange x in terms of y:\n   x^3 = y - 5  => x = (y - 5)^(1/3)\n3. Therefore, f^-1(y) = (y - 5)^(1/3).\n4. Substitute y = 13:\n   f^-1(13) = (13 - 5)^(1/3) = 8^(1/3) = 2.\n\n★ FINAL ANSWER: 2"
    ]
  },
  {
    id: "jm-mock-2",
    examId: "jee-main",
    title: "Mock Test 02 - Beta Series",
    subject: "All Subjects",
    categoryFolder: "mock",
    yearRange: "Gold Series",
    rating: 4.98,
    reviewCount: 312,
    pages: 52,
    size: "2.1 MB",
    description: "Extremely high-intensity mock paper optimized for rapid-deployment solving strategies. Focuses heavily on high-yield kinematics and ionic equilibria.",
    highlights: [
      "Features high-speed elimination matrices",
      "Detailed organic conversion roadmap steps",
      "Simulates elevated stress levels with hard numerical blocks"
    ],
    samplePages: [
      "[PREMIUM MOCK PREVIEW]\n\nMOCK VOLUME\n\nQ1. A particle of mass m executes non-harmonic potential motion. Calculate kinetic ratios..."
    ],
    solutionPages: [
      "MOCK TEST 02 SOLUTIONS\n\nApplying energy conservation: E = K + U. At extrema, K = 0. Solving the potential gradient derivative yields local extrema with highly stable orbits."
    ]
  },
  {
    id: "jm-mock-3",
    examId: "jee-main",
    title: "Mock Test 03 - Gamma Series",
    subject: "All Subjects",
    categoryFolder: "mock",
    yearRange: "Titanium Block",
    rating: 4.96,
    reviewCount: 220,
    pages: 48,
    size: "1.9 MB",
    description: "Designed strictly to push the candidate's solving velocity. Emphasizes fast mental calculation shortcuts and math matrix shortcuts.",
    highlights: [
      "Curates time-saving trigonometry substitutions",
      "Calculates complex reaction rates in single equations",
      "100% compliant with CBT screen parameters"
    ],
    samplePages: [
      "[PREMIUM MOCK PREVIEW]\n\nSPEED BLOCK\n\nQ1. Compute the inverse limit of the following recursive polynomial sequence..."
    ],
    solutionPages: [
      "MOCK TEST 03 SOLUTIONS\n\nUsing Taylor Series expansion: ln(1+x) approx x - x^2/2. Eliminating second-order infinitesimal factors solves the system instantly under 30 seconds."
    ]
  },
  {
    id: "jm-mock-4",
    examId: "jee-main",
    title: "Mock Test 04 - Delta Series",
    subject: "Physics",
    categoryFolder: "mock",
    yearRange: "Velocity Elite",
    rating: 4.97,
    reviewCount: 185,
    pages: 40,
    size: "1.7 MB",
    description: "A hyper-focused physics mock paper aimed at conquering heat transfer, thermodynamic processes, and complex electromagnetic inductions.",
    highlights: [
      "Dual-loop LC circuit calculations illustrated",
      "Rigorous blackbody radiation heat gradients proofs",
      "Vector resolution of planetary orbits"
    ],
    samplePages: [
      "[PHYSICS EXPERT PREVIEW]\n\nQ1. Identify thermal conductivity transitions in three concentric conducting shells..."
    ],
    solutionPages: [
      "MOCK TEST 04 SOLUTIONS\n\nApplying Fourier's thermal conduction law: dQ/dt = -kA (dT/dx). Since the shells are in series, the thermal flux remains equivalent across boundary gradients."
    ]
  },

  // ========================================================
  // --- JEE MAIN - Books & Tips (Unmodified Structures) ----
  // ========================================================
  {
    id: "jm-book-1",
    examId: "jee-main",
    title: "Master JEE Main Mathematics: Concept Bible & Solved Core Examples",
    subject: "Mathematics",
    categoryFolder: "book",
    yearRange: "Comprehensive Edition",
    rating: 4.92,
    reviewCount: 180,
    pages: 420,
    size: "18.2 MB",
    description: "Comprehensive study book outlining the entire syllabus of JEE Main mathematics. Features deep theory nodes, NCERT alignments, and 500+ solved conceptual examples.",
    highlights: [
      "Complete calculus theorems and coordinate geo pathways",
      "Handwritten margins containing tips for critical algebraic substitutions",
      "Step-by-step vector projections and 3D plane configurations"
    ],
    samplePages: [
      "[SAMPLE STUDY BOOK PREVIEW]\n\nCHAPTER 03: LIMITS & CONTINUITY\n\nWe define the limit of a real function f(x) as x approaches a using the rigorous epsilon-delta structure...\nWe also list standard L'Hospital evaluations...\n\n[🔒 Upgrade to unlock the full 420-Page Mathematics Prep Textbook!]"
    ],
    solutionPages: [
      "CHAPTER 03 LIMITS: CONCEPT SOLUTIONS\n\nCore Standard Theorems:\n1. Squeeze Theorem (Sandwich Theorem):\n   If f(x) ≤ g(x) ≤ h(x) near point a, and lim_{x->a} f(x) = lim_{x->a} h(x) = L, then lim_{x->a} g(x) = L.\n\n2. Key Limits:\n   lim_{x->0} (sin x / x) = 1\n   lim_{x->0} ((e^x - 1) / x) = 1\n   lim_{x->0} (ln(1+x) / x) = 1"
    ]
  },
  {
    id: "jm-tips-1",
    examId: "jee-main",
    title: "High-Speed JEE Main Formulas, Tricks & Flash Cheat Sheets",
    subject: "All Subjects",
    categoryFolder: "tips",
    yearRange: "NTA Cheat-sheet",
    rating: 4.97,
    reviewCount: 615,
    pages: 35,
    size: "1.1 MB",
    description: "Micro-compendium summarizing every key equation, direct formula, and high-speed solving trick for Physics, Chemistry, and Mathematics in JEE Main.",
    highlights: [
      "Saves valuable time during final weekly revisions",
      "Supercharge solving efficiency by replacing long derivations with direct properties",
      "100% memory-friendly structural layout charts"
    ],
    samplePages: [
      "[SAMPLE REVISION SHEET PREVIEW]\n\nSUPER TRICK 01 (COORDINATE GEOMETRY):\nThe length of the intercept made by the circle x^2 + y^2 + 2gx + 2fy + c = 0 on X-axis is given by 2 * sqrt(g^2 - c). On Y-axis, it is 2 * sqrt(f^2 - c)...\n\n[🔒 Upgrade to unlock the full high-speed mathematical cheatsheet packet!]"
    ],
    solutionPages: [
      "FORMULA VAULT & CHEAT CODES\n\n★ MATH SHORTCUT (INTEGRATION):\n∫ [from 0 to π/2] (sin^n x) / (sin^n x + cos^n x) dx = π / 4  (holds true for ANY real number n!).\n\n★ PHYSICS SHORTCUT (CAPACITANCE):\nEquivalent capacitance of N identical capacitors in series is C_eq = C / N. In parallel, it is C_eq = N * C."
    ]
  },

  // ========================================================
  // --- JEE ADVANCED - PYQs (Fully Cleaned of Years) -------
  // ========================================================
  {
    id: "ja-pyq-1",
    examId: "jee-advanced",
    title: "Grand-Master Advanced Legacy Collection",
    subject: "All Subjects",
    categoryFolder: "pyq",
    yearRange: "Legacy Set",
    rating: 4.99,
    reviewCount: 220,
    pages: 310,
    size: "14.5 MB",
    description: "Deep conceptual solutions for core Papers 1 and 2. Fully handles multi-correct options, numerical grids, and comprehensive matrix matching.",
    highlights: [
      "Multi-correct logical reasoning and negative marking parameters explained",
      "Rigorous thermodynamics proofs and coordinate geo derivations",
      "Completely verified by top physics professors"
    ],
    samplePages: [
      "[SAMPLE PREVIEW]\n\nPAGE 1: ADVANCED THERMODYNAMICS (PAPER 1)\n\nQuestion (Multiple Correct):\nMonoatomic gas adiabatic expansion reversibility check...\n\n[🔒 Upgrade to reveal all advanced multi-correct solutions!]"
    ],
    solutionPages: [
      "JEE ADVANCED PYQ BREAKDOWN\n\nReversible Adiabatic Expansion:\nPV^(5/3) = Constant. T*V^(2/3) = Constant.\nW = (3/2)*R*(T1 - T2) for one mole of ideal monoatomic gas because Cv = (3/2)R.\nEntropy change of the universe represents ΔS_univ = 0."
    ]
  },

  // ========================================================
  // --- JEE ADVANCED - MOCKS (5 to 8) ----------------------
  // ========================================================
  {
    id: "ja-mock-1",
    examId: "jee-advanced",
    title: "Mock Test 05 - Epsilon Series",
    subject: "All Subjects",
    categoryFolder: "mock",
    yearRange: "Championship Tier",
    rating: 4.93,
    reviewCount: 145,
    pages: 58,
    size: "2.4 MB",
    description: "Highly rigorous test simulated strictly on current IIT-level frameworks. Covers advanced partial fractions, physics field vectors, and coordination compounds.",
    highlights: [
      "Comprehensive multi-correct structures",
      "Uniquely formatted logical reasoning integer grids",
      "Complete comprehensive passage questions mapping"
    ],
    samplePages: [
      "[SAMPLE MOCK PREVIEW]\n\nSECTION 1: PHYSICS MULTI-CORRECT\n\nQ1. A charged particle moves inside a combined magnetic and electric field vector zone...\n\n[🔒 Unlock the JEE Advanced high-difficulty mock set!]"
    ],
    solutionPages: [
      "MOCK TEST 05 SOLUTIONS\n\nLorentz Force Formula is F = q(E + v x B).\nIf velocity v remains constant, net force sum must equal zero => E = - (v x B).\nThis requires electric field vector to be perpendicular to both velocity and magnetic fields."
    ]
  },
  {
    id: "ja-mock-2",
    examId: "jee-advanced",
    title: "Mock Test 06 - Zeta Series",
    subject: "All Subjects",
    categoryFolder: "mock",
    yearRange: "Pinnacle Score",
    rating: 4.99,
    reviewCount: 198,
    pages: 64,
    size: "2.8 MB",
    description: "Brainstorming questions in atomic modern physics, physical thermo matrices, and exquisite multi-step organic sequence pathways.",
    highlights: [
      "Challenging nuclear collision models",
      "Matrix matching grids with dual-level dependencies",
      "Olympiad style coordinate calculus parameters"
    ],
    samplePages: [
      "[QUANTUM MOCK PREVIEW]\n\nQ1. An electron experiences potential barrier tunneling in a finite square-well. Solve wave boundaries..."
    ],
    solutionPages: [
      "MOCK TEST 06 SOLUTIONS\n\nSolving Schrödinger's independent boundary equations: Psi_I(x) = A sin(kx) + B cos(kx). Setting continuity coefficients leads to trans-barrier projection patterns."
    ]
  },
  {
    id: "ja-mock-3",
    examId: "jee-advanced",
    title: "Mock Test 07 - Eta Series",
    subject: "All Subjects",
    categoryFolder: "mock",
    yearRange: "Super-Elite Core",
    rating: 4.98,
    reviewCount: 167,
    pages: 72,
    size: "3.2 MB",
    description: "An intensive paper set featuring highly technical multi-modular calculus limits, coordination geometry, and chemical pathway logics.",
    highlights: [
      "Fierce multivariable systems of algebra",
      "Complex salt analysis and coordination pathway logic",
      "Intense partial differential mechanics sets"
    ],
    samplePages: [
      "[TITAN EXTREME PREVIEW]\n\nQ1. Find the path of an oscillatory mass bound with a non-linear spring with dissipative terms..."
    ],
    solutionPages: [
      "MOCK TEST 07 SOLUTIONS\n\nIntegrating the vector field: F_net = -kx - cx^3 - b(dx/dt). The state-space trajectories are solved using non-linear phase transitions."
    ]
  },
  {
    id: "ja-mock-4",
    examId: "jee-advanced",
    title: "Mock Test 08 - Theta Series",
    subject: "All Subjects",
    categoryFolder: "mock",
    yearRange: "Grand Summit",
    rating: 4.97,
    reviewCount: 112,
    pages: 60,
    size: "2.7 MB",
    description: "Apex mock test consisting of comprehensive passage queries, dual-matrix match tables, and advanced multi-correct variables.",
    highlights: [
      "Multi-dimensional integral equations solved",
      "Inorganic crystalline matrices packing ratios",
      "100% simulated partial credit scoring systems"
    ],
    samplePages: [
      "[APEX MOCK PREVIEW]\n\nQ1. Let A_n be a series of self-associative matrices of dimension 3. Extract the trace invariants..."
    ],
    solutionPages: [
      "MOCK TEST 08 SOLUTIONS\n\nUsing Cayley-Hamilton theorem: A^3 - Tr(A)A^2 + M(A)A - det(A)I = 0. Diagonalizing the systems yields eigenvalues of beautiful rational fractions."
    ]
  },

  // ========================================================
  // --- JEE ADVANCED - Books & Tips (Unmodified) -----------
  // ========================================================
  {
    id: "ja-book-1",
    examId: "jee-advanced",
    title: "Advanced Organic Chemistry Mechanisms Handbook (Olympiad-IIT)",
    subject: "Chemistry",
    categoryFolder: "book",
    yearRange: "Specialist Master",
    rating: 4.96,
    reviewCount: 192,
    pages: 280,
    size: "9.8 MB",
    description: "Comprehensive organic mechanisms workbook designed precisely for JEE Advanced and chemical Olympiads. Fully outlines electrophilic additions, rearrangements, and name reactions.",
    highlights: [
      "Features colored electron orbital transition maps",
      "Exhaustive coverage of carbon-carbon bond forming methods",
      "Includes practice exercises with hints and complete explanations"
    ],
    samplePages: [
      "[SAMPLE CHEMISTRY HANDBOOK PREVIEW]\n\nPINACOL-PINACOLONE REARRANGEMENT\nWhen 1,2-diols are treated with acids, they undergo dehydration accompanied by rearrangement to yield ketones or aldehydes...\n\n[🔒 Upgrade to unlock the full Chemistry mechanism handbook!]"
    ],
    solutionPages: [
      "ORGANIC MECHANISMS BREAKDOWN\n\nPinacol Rearrangement Steps:\n1. Protonation of one of the hydroxyl (-OH) groups by H+.\n2. Loss of H2O to form a highly stable, tertiary carbocation.\n3. 1,2-methyl shift to yield a highly stabilized oxocarbocation.\n4. Deprotonation to yield Pinacolone: (CH3)3C-CO-CH3."
    ]
  },
  {
    id: "ja-tips-1",
    examId: "jee-advanced",
    title: "JEE Advanced Grandmaster Calculus Shortcuts & Speed Proofs",
    subject: "Mathematics",
    categoryFolder: "tips",
    yearRange: "Elite Tips",
    rating: 4.98,
    reviewCount: 320,
    pages: 42,
    size: "1.4 MB",
    description: "Quick reference strategies for resolving lengthy calculus limits, tricky infinite sequences, and complex area integrations within minutes.",
    highlights: [
      "Taylor series expansions for eliminating long L'Hospital steps",
      "Leibniz integration rule shortcuts summarized",
      "Visual graphs for evaluating definite bounds limits"
    ],
    samplePages: [
      "[SAMPLE CALCULUS SHORTCUT PREVIEW]\n\nLEIBNIZ RULE METHODOLOGY:\nIf we have a variable-bound integral function F(x) = ∫[u(x) to v(x)] f(t) dt, then the derivative F'(x) is given by f(v(x)) * v'(x) - f(u(x)) * u'(x)...\n\n[🔒 Unlock the full calculus cheat code booklet!]"
    ],
    solutionPages: [
      "CALCULUS SPEED SOLUTIONS\n\nApplying Leibniz Rule to evaluate lim_{x->0} (∫₀^{x^2} cos(t^2) dt) / (x sin x):\n1. Use Leibniz on numerator: Derivative is cos(x^4) * 2x.\n2. Derivative of denominator: sin x + x cos x.\n3. Limit evaluates to 2/(1+1) = 1 as x approaches 0."
    ]
  },

  // ========================================================
  // --- NEET - PYQs (Fully Cleaned of Years) ---------------
  // ========================================================
  {
    id: "nt-pyq-1",
    examId: "neet",
    title: "Biology Foundation Legacy Series",
    subject: "Biology",
    categoryFolder: "pyq",
    yearRange: "Gold Tier",
    rating: 4.88,
    reviewCount: 489,
    pages: 245,
    size: "6.2 MB",
    description: "Detailed botany and zoology segments. Features exact NCERT biology textbook page references and concise memory charts.",
    highlights: [
      "100% NCERT class 11th and 12th aligned explanations",
      "Genetics monohybrid and dihybrid cross ratios decoded step-by-step",
      "Key diagnostic tags and scientific nomenclature breakdowns"
    ],
    samplePages: [
      "[SAMPLE PREVIEW MODE]\n\nPAGE 1: MOLECULAR BASIS OF INHERITANCE\n\nQuestion:\nDuring DNA replication, which enzyme is responsible for breaking hydrogen bonds between nitrogenous bases to unwind the double helix?\n\n[🔒 Upgrade to access full NCERT-matched solutions!]"
    ],
    solutionPages: [
      "NEET BIOLOGY PYQ EXPLANATION\n\nDNA Helicase is responsible for breaking hydrogen bonds between nucleotide lanes. \nTopoisomerase cuts and rejoins the backbone to relieve torsional strain.\nDNA Ligase glues Okazaki fragments on the lagging strand."
    ]
  },

  // ========================================================
  // --- NEET - MOCKS (9 to 12) -----------------------------
  // ========================================================
  {
    id: "nt-mock-1",
    examId: "neet",
    title: "Mock Test 09 - Iota Series",
    subject: "All Subjects",
    categoryFolder: "mock",
    yearRange: "Vanguard Med",
    rating: 4.91,
    reviewCount: 312,
    pages: 120,
    size: "3.2 MB",
    description: "Offline OMR template simulator focused purely on NTA botany and zoology distribution with assertion-reason checkpoints.",
    highlights: [
      "Correct OMR layout grids template included",
      "Focuses deeply on assertion-reason questions",
      "High relevance rate of biology NCERT lines"
    ],
    samplePages: [
      "[SAMPLE TEST PREVIEW]\n\nBIOLOGY BOOSTER SECTION (Zoology & Botany)\n\nQ1. Which of the following is correct regarding the anatomical structure of dicot stem?\n(A) Endodermis has casparian strips\n(B) Vascular bundles are open and conjoint...\n\n[🔒 Upgrade to unlock the full OMR Mock Set with Solutions!]"
    ],
    solutionPages: [
      "MOCK TEST 09 SOLUTIONS\n\nIn a dicot stem, vascular bundles are arranged in a ring, and they are conjoint, collateral, and open (implying cambium is present to facilitate secondary growth). Casparian strips are a signature of the root endodermis (made of suberin)."
    ]
  },
  {
    id: "nt-mock-2",
    examId: "neet",
    title: "Mock Test 10 - Kappa Series",
    subject: "Biology",
    categoryFolder: "mock",
    yearRange: "Pharma Elite",
    rating: 4.94,
    reviewCount: 242,
    pages: 45,
    size: "1.4 MB",
    description: "Highly aligned botany and physiology revision targets mapping floral diagrams and molecular pedigree charts.",
    highlights: [
      "100% aligned with standard medical formats",
      "Features beautiful floral diagrams mapping",
      "Tricky genetic cross calculations summarized"
    ],
    samplePages: [
      "[BIO-GENESIS PREVIEW]\n\nQ1. In a cross between double heterozygous tall round seeded pea plants, predict the proportion of dwarf wrinkled seeds..."
    ],
    solutionPages: [
      "MOCK TEST 10 SOLUTIONS\n\nUsing the dihybrid ratio (9:3:3:1), the proportion of double recessive homozygous plants (dwarf wrinkled offspring) is exactly 1/16 of the total progeny."
    ]
  },
  {
    id: "nt-mock-3",
    examId: "neet",
    title: "Mock Test 11 - Lambda Series",
    subject: "Biology",
    categoryFolder: "mock",
    yearRange: "Surgical Mastery",
    rating: 4.95,
    reviewCount: 198,
    pages: 42,
    size: "1.3 MB",
    description: "Special biological memory metrics assessing hormone pathways, taxonomic hierarchy, and renal filtration mechanisms.",
    highlights: [
      "Hormone feedback loops beautifully explained",
      "Detailed classification trees for taxonomic units",
      "Features direct NCERT-extracted charts and matrices"
    ],
    samplePages: [
      "[ANATOMY CORE PREVIEW]\n\nQ1. Identify the matching sequence of cranial nerves with their structural impulses..."
    ],
    solutionPages: [
      "MOCK TEST 11 SOLUTIONS\n\nThe cranial nerves sequence: Vargus (X) delivers parasympathetic fibers slowing resting coronary rhythms, while Glossopharyngeal (IX) handles posterior taste markers."
    ]
  },
  {
    id: "nt-mock-4",
    examId: "neet",
    title: "Mock Test 12 - Mu Series",
    subject: "All Subjects",
    categoryFolder: "mock",
    yearRange: "Surgical Mastery",
    rating: 4.96,
    reviewCount: 147,
    pages: 82,
    size: "2.9 MB",
    description: "High-level integration of medical physics kinematics, liquid organic mixtures, and human neural synapses.",
    highlights: [
      "Complex numerical physics vectors simplified",
      "Extensive buffer chemical equilibria solved",
      "High correlation to recent pattern changes"
    ],
    samplePages: [
      "[PATHFINDER GRAND PREVIEW]\n\nQ1. Calculate the focal shift in a compound microscope if the liquid immersion index scales to 1.34..."
    ],
    solutionPages: [
      "MOCK TEST 12 SOLUTIONS\n\nUsing the Lensmaker's Equation: 1/f = (n_rel - 1)(1/R1 - 1/R2). Dilution and fluid adjustment scales refraction bounds, modifying effective focal lengths proportionally."
    ]
  },

  // ========================================================
  // --- NEET - Books & Tips (Unmodified) -------------------
  // ========================================================
  {
    id: "nt-book-1",
    examId: "neet",
    title: "NCERT Biology Core Cheat Handbook (Perfect 360/360 Guide)",
    subject: "Biology",
    categoryFolder: "book",
    yearRange: "Gold Companion",
    rating: 4.97,
    reviewCount: 789,
    pages: 164,
    size: "5.5 MB",
    description: "Exhaustive class 11 & 12 NCERT summary mapping. Every diagram, table, highlighted word, and scientist footnote compressed into high-yield, quick learning pages.",
    highlights: [
      "All plant and animal kingdom classification tables included",
      "Concisely formatted hormone functions index",
      "Proven to fetch perfect 360 scores in Biology section"
    ],
    samplePages: [
      "[SAMPLE HANDBOOK PREVIEW]\n\nCHAPTER 08: CELL: THE UNIT OF LIFE\n\nRobert Hooke first observed dead cell cork structures. Anton von Leeuwenhoek first observed live active cells. Robert Brown discovered the nucleus inside orchids cells...\n\n[🔒 Upgrade to unlock the complete 360/360 NCERT Biology Bible!]"
    ],
    solutionPages: [
      "BIOLOGY SUMMARY REFERENCE\n\nFluid Mosaic Model:\nProposed by S.J. Singer and G.L. Nicolson in 1972.\nMembrane is quasi-fluid where lipids coordinate lateral movement of proteins.\nContains 52% proteins and 40% lipids inside human erythrocyte membranes."
    ]
  },
  {
    id: "nt-tips-1",
    examId: "neet",
    title: "NEET Medical Mnemonics & Biological Terminology Cheat Sheets",
    subject: "Biology",
    categoryFolder: "tips",
    yearRange: "Quick Memory",
    rating: 4.93,
    reviewCount: 412,
    pages: 28,
    size: "0.8 MB",
    description: "Creative system tricks and word mnemonics to memorize complex biological kingdoms classification, Krebs cycle pathways, and anatomical sequences instantly.",
    highlights: [
      "Covers 80+ high-yield taxonomic mnemonics",
      "Simplifies tough bio pathway sequences",
      "100% diagrammatically optimized memory maps"
    ],
    samplePages: [
      "[SAMPLE MNEMONIC PREVIEW]\n\nKREBS CYCLE CHEAT MNEMONIC:\n'Our Kitchen Is Spiced cleanly, So For Dinner, order Pizza'\nStands for: Oxaloacetate, Citrate, Isocitrate, alpha-Ketoglutarate, Succinyl-CoA, Succinate, Fumarate, Malate...\n\n[🔒 Upgrade to unlock all medical biology classifying trick codes!]"
    ],
    solutionPages: [
      "TAXONOMY MNEMONIC BREAKDOWN\n\nAnimal Taxonomy classes (Vertebrata):\n'FARM-B'\nF = Fishes (Pisces)\nA = Amphibians\nR = Reptiles\nM = Mammals\nB = Birds (Aves)"
    ]
  },

  // ========================================================
  // --- CUET - PYQs (Fully Cleaned of Years) ---------------
  // ========================================================
  {
    id: "ct-pyq-1",
    examId: "cuet",
    title: "Mathematics Elite PYQ Set",
    subject: "Mathematics",
    categoryFolder: "pyq",
    yearRange: "Elite Archive",
    rating: 4.75,
    reviewCount: 120,
    pages: 130,
    size: "3.5 MB",
    description: "Revision guides containing quick questions and solutions tailored to the single-minute question structure of the CBT CUET exam.",
    highlights: [
      "Speed manipulation matrices and direct calculus integrations",
      "Shortcuts for Linear Programming and probability scenarios",
      "Formulated for Computer-Based-Testing constraints"
    ],
    samplePages: [
      "[SAMPLE PREVIEW MODE]\n\nPAGE 1: MATRIX REPRESENTATION SOLUTIONS\n\nQuestion:\nIf A is symmetric and B is skew-symmetric, verify if (AB - BA) is symmetric...\n\n[🔒 Upgrade to unlock all CUET solution sets!]"
    ],
    solutionPages: [
      "CUET PYQ MATH SOLUTIONS\n\n(AB - BA)^T = (AB)^T - (BA)^T = B^T*A^T - A^T*B^T.\nSubstituting symmetric conditions A^T = A and B^T = -B results in (-B)(A) - (A)(-B) = AB - BA.\nTherefore (AB - BA) is a Symmetric Matrix."
    ]
  },

  // ========================================================
  // --- CUET - MOCKS (13 to 15) ----------------------------
  // ========================================================
  {
    id: "ct-mock-1",
    examId: "cuet",
    title: "Mock Test 13 - Nu Series",
    subject: "All Subjects",
    categoryFolder: "mock",
    yearRange: "CBT Challenger",
    rating: 4.8,
    reviewCount: 96,
    pages: 35,
    size: "1.2 MB",
    description: "Strict computer-based interface mock simulation. Focuses on speed solving 40 questions out of 50 within 45 minutes limit.",
    highlights: [
      "Includes precise domain subject patterns",
      "General Test aptitude grids added as supplementary review",
      "Accurate timer tips and question tagging metrics"
    ],
    samplePages: [
      "[SAMPLE MOCK PREVIEW]\n\nCUET DOMAIN TEST: PHYSICS\n\nQ1. An electric dipole is placed in a non-uniform electric field. It experiences:\n(A) Only torque\n(B) Only net force\n(C) Both net force and torque...\n\n[🔒 Unlock the CUET computerized mock set!]"
    ],
    solutionPages: [
      "MOCK TEST 13 SOLUTIONS\n\nCorrect Answer: (C) Both net force and torque.\nIn a non-uniform electric field, the unequal forces acting on the positive and negative poles of the dipole fail to balance, creating a net translating force in addition to rotational torque."
    ]
  },
  {
    id: "ct-mock-2",
    examId: "cuet",
    title: "Mock Test 14 - Xi Series",
    subject: "All Subjects",
    categoryFolder: "mock",
    yearRange: "CBT Challenger",
    rating: 4.91,
    reviewCount: 110,
    pages: 45,
    size: "1.5 MB",
    description: "Designed for high percentiles in modern college eligibility. Heavy concentration of high frequency linear equations, and standard electrostatics puzzles.",
    highlights: [
      "Excellent practice of CBT-style navigation layouts",
      "Special triggers for prompt analytical deduction",
      "Provides alternate formulas for standard calculus problems"
    ],
    samplePages: [
      "[TERMINATOR CBT MD PREVIEW]\n\nQ1. In a group of 30 items, the standard deviation is 4. Calculate variance ratios instantly..."
    ],
    solutionPages: [
      "MOCK TEST 14 SOLUTIONS\n\nVariance = SD^2 = 4^2 = 16. Diluting individual terms scales variance factors by square intervals (k^2)."
    ]
  },
  {
    id: "ct-mock-3",
    examId: "cuet",
    title: "Mock Test 15 - Omicron Series",
    subject: "All Subjects",
    categoryFolder: "mock",
    yearRange: "CBT Elite",
    rating: 4.93,
    reviewCount: 88,
    pages: 40,
    size: "1.4 MB",
    description: "Premium assessment designed to conquer the General Test. Challenges reasoning patterns, coding-decoding structures, and quick profit-loss percentages.",
    highlights: [
      "Covers 60 challenging logic questions",
      "Step-by-step blood relation matrix diagrams",
      "Proven to increase speed efficiency by 30%"
    ],
    samplePages: [
      "[VANGUARD PREVIEW]\n\nQ1. If A tells B that their father is the sibling of C's son, trace the direct lineage..."
    ],
    solutionPages: [
      "MOCK TEST 15 SOLUTIONS\n\nGraphing the relational grid reveals C is the maternal grandfather of B, indicating beautifully mapped inheritance pathways."
    ]
  },

  // ========================================================
  // --- CUET - Books & Tips (Unmodified) -------------------
  // ========================================================
  {
    id: "ct-book-1",
    examId: "cuet",
    title: "CUET General Test Quantitative Aptitude & Reasoning textbook",
    subject: "All Subjects",
    categoryFolder: "book",
    yearRange: "Central Standard",
    rating: 4.87,
    reviewCount: 220,
    pages: 260,
    size: "8.4 MB",
    description: "Ultimate study guide for the high-weightage CUET General Test Section III. Comprehensive coverage of numbers systems, speed distance, percentage, blood relationships, and analytical logic.",
    highlights: [
      "Contains 1500+ solved arithmetic coding queries",
      "Speed solving techniques bypassing algebraic equations",
      "Special mock papers for visual mental maths"
    ],
    samplePages: [
      "[SAMPLE REASONING BOOK PREVIEW]\n\nCHAPTER 02: CODING & DECODING TECHNIQUES\n\nIf 'HEALTH' is written as 'IFBMEI' in a custom coding mechanism, what will be the coded expression for 'DOCTOR'...\n\n[🔒 Upgrade to unlock the full Section III General Test Guide!]"
    ],
    solutionPages: [
      "GENERAL TEST REASONING SOLUTIONS\n\nLet's analyze letters shift in HEALTH -> IFBMEI:\nH(+1)->I, E(+1)->F, A(+1)->B, L(+1)->M, T(+1)->U, H(+1)->I. It is a simple forward increment of +1 letter.\nTherefore for DOCTOR:\nD(+1)->E, O(+1)->P, C(+1)->D, T(+1)->U, O(+1)->P, R(+1)->S. The coded word is EPDUPS."
    ]
  },
  {
    id: "ct-tips-1",
    examId: "cuet",
    title: "CUET General Test GK, Current Affairs & Logic Flash Cards",
    subject: "All Subjects",
    categoryFolder: "tips",
    yearRange: "Revision Flash",
    rating: 4.9,
    reviewCount: 180,
    pages: 18,
    size: "0.5 MB",
    description: "Concise chronological reference book summarizing key static GK facts, country capitals, scientific achievements, and reasoning abbreviations required for the General Test.",
    highlights: [
      "Easy, color-coded revision layout files",
      "Up-to-date awards, summits, and history facts indexes",
      "Aptitude tricks for fast calculations"
    ],
    samplePages: [
      "[SAMPLE APITUDE FLASHCARD PREVIEW]\n\nTRICK TO MULTIPLY ANY NUMBER BY 11 INSTANTLY:\nWrite down the ends. Add consecutive adjacent digits and place in between. e.g. 52 * 11: End points are 5 and 2. Middle is 5+2=7. Ans: 572...\n\n[🔒 Upgrade to unlock the complete General Test flash compendium!]"
    ],
    solutionPages: [
      "GENERAL APTITUDE SHORTCUTS\n\nTo find the number of triangles in a symmetrical grid divide loop:\nUse formula: N * (N + 2) * (2N + 1) / 8 where N is the number of base layers. Truncate decimal values."
    ]
  },

  // ========================================================
  // --- CEE - PYQs (Fully Cleaned of Years) ----------------
  // ========================================================
  {
    id: "ce-pyq-1",
    examId: "cee",
    title: "Engineering Foundation Legacy Series",
    subject: "All Subjects",
    categoryFolder: "pyq",
    yearRange: "Legacy Set",
    rating: 4.65,
    reviewCount: 88,
    pages: 142,
    size: "4.1 MB",
    description: "State Engineering Entrance solved shifts. Covers standard physics circuit boards, maths coordinate lanes, and organic nomenclature sheets.",
    highlights: [
      "Optimized formula booklets with quick references",
      "Saves weeks of collection and verification time",
      "100% state curriculum aligned"
    ],
    samplePages: [
      "[SAMPLE PREVIEW]\n\nPAGE 1: STATE CEE MECHANICAL IMPACTS\n\nQuestion:\nA force F = 3t^2 + 2t is acting on a particle. Change in momentum limit...\n\n[🔒 Upgrade to unlock full state-wise CEE manuals!]"
    ],
    solutionPages: [
      "CEE PYQ CLASSICAL PHYSICS\n\nForce is dp/dt. dp = F dt.\nChange in momentum is integral of F dt from t=0 to t=3.\nIntegral(3t^2 + 2t) dt = [t^3 + t^2] from 0 to 3 => 3^3 + 3^2 = 27 + 9 = 36 kg m/s."
    ]
  },

  // ========================================================
  // --- CEE - MOCKS (16 to 18) -----------------------------
  // ========================================================
  {
    id: "ce-mock-1",
    examId: "cee",
    title: "Mock Test 16 - Pi Series",
    subject: "All Subjects",
    categoryFolder: "mock",
    yearRange: "State Apex",
    rating: 4.72,
    reviewCount: 54,
    pages: 38,
    size: "1.1 MB",
    description: "Authentic competitive state mock test. Rigorous 120 questions layout designed over speed, geometry, and descriptive logic.",
    highlights: [
      "Matches exact marking protocols of board systems",
      "Balanced chemistry and physics numeric portions",
      "Handwritten feedback guides included"
    ],
    samplePages: [
      "[SAMPLE MOCK PREVIEW]\n\nCEE PRACTICE SHEET\n\nCHEMISTRY MODULE\n\nQ1. The half-life of a first order reaction is 100 minutes. Calculate the rate constant of the reaction...\n\n[🔒 Upgrade to unlock all detailed state entrance mock sets!]"
    ],
    solutionPages: [
      "MOCK TEST 16 SOLUTIONS\n\nFor a first-order chemical reaction, the relationship between half-life (t_1/2) and rate constant (k) is k = 0.693 / t_1/2.\nk = 0.693 / 100 min = 0.00693 min^-1 = 6.93 * 10^-3 min^-1."
    ]
  },
  {
    id: "ce-mock-2",
    examId: "cee",
    title: "Mock Test 17 - Rho Series",
    subject: "All Subjects",
    categoryFolder: "mock",
    yearRange: "Regional Master",
    rating: 4.88,
    reviewCount: 94,
    pages: 42,
    size: "1.3 MB",
    description: "Highly polished regional curriculum engineering mock test. Concentrated on high-yield electromagnetic torque and matrix geometry.",
    highlights: [
      "Tailored for local engineering guidelines",
      "Includes formula charts for speed matching",
      "Detailed visual coordinate proofs"
    ],
    samplePages: [
      "[CEE APEX PREVIEW]\n\nQ1. A magnetic field runs through a rectangular wire loop. Find inducive parameters..."
    ],
    solutionPages: [
      "MOCK TEST 17 SOLUTIONS\n\nUsing Faraday's Law: Emf = -d(Phi)/dt. Flux integration over surface boundaries delivers clean harmonic oscillations."
    ]
  },
  {
    id: "ce-mock-3",
    examId: "cee",
    title: "Mock Test 18 - Sigma Series",
    subject: "Mathematics",
    categoryFolder: "mock",
    yearRange: "Regional Elite",
    rating: 4.89,
    reviewCount: 72,
    pages: 40,
    size: "1.2 MB",
    description: "Intense mathematics practice sprint focusing on vector algebra, 3D coordinate geometry, and fast integral calculus matrices.",
    highlights: [
      "Handy shortcuts for quick determinant analysis",
      "Visual vector projections explained",
      "Reduces structural equations into speedy ratios"
    ],
    samplePages: [
      "[CEE MATHEMATICS PREVIEW]\n\nQ1. Identify the shortest distance between skew lines mapped in coordinates..."
    ],
    solutionPages: [
      "MOCK TEST 18 SOLUTIONS\n\nDistance = |(a2 - a1) . (b1 x b2)| / |b1 x b2|. Calculating vector cross products returns rational coordinate parameters."
    ]
  },

  // ========================================================
  // --- CEE - Books & Tips (Unmodified) --------------------
  // ========================================================
  {
    id: "ce-book-1",
    examId: "cee",
    title: "The Ultimate state Engineering Entrance Handbook & Solver Guide",
    subject: "All Subjects",
    categoryFolder: "book",
    yearRange: "State Syllabus",
    rating: 4.79,
    reviewCount: 110,
    pages: 310,
    size: "11.2 MB",
    description: "Detailed textbook covering essential state syllabus, highlighting key high-yield mathematical derivations and organic reagent charts.",
    highlights: [
      "Curates 800+ solved conceptual textbook equations",
      "Reagent roadmap tables for Organic conversions",
      "Highly legible display typography mapping"
    ],
    samplePages: [
      "[SAMPLE HANDBOOK PREVIEW]\n\nCHAPTER 05: REAGENTS IN ORGANIC CONVERSIONS\n\nGrignard reagents (RMgX) act as extremely strong nucleophiles and strong bases. They coordinate nucleophilic additions with carbonyl compounds...\n\n[🔒 Upgrade to unlock the full 310-page State Solver handbook!]"
    ],
    solutionPages: [
      "CEE CHEMISTRY CONVERSIONS\n\nReaction of CH3MgBr with Methanal (HCHO):\n1. Nucleophilic attack of methyl group carbanion (CH3-) onto carbonyl carbon.\n2. Protonating the intermediate yields Ethanol (CH3CH2OH), a primary alcohol."
    ]
  },
  {
    id: "ce-tips-1",
    examId: "cee",
    title: "CEE Speed Formulas, Shortcuts & Revision Trick Booklet",
    subject: "All Subjects",
    categoryFolder: "tips",
    yearRange: "Quick Revision",
    rating: 4.88,
    reviewCount: 165,
    pages: 24,
    size: "0.6 MB",
    description: "Quick reference card deck illustrating high-speed calculus derivatives, coordination nomenclature shortcuts, and optics calculations tricks.",
    highlights: [
      "Comprehensive color-coded cheat layouts",
      "Algebra quadratic roots instant solving rules",
      "100% optimized for final hour study revisions"
    ],
    samplePages: [
      "[SAMPLE MATH REVISION CARD]\n\nTRICK FOR LOGICAL LIMITS:\nIf absolute bounds limit evaluates to 1^∞ form, such as lim_{x->a} [f(x)]^g(x), we evaluate using the exponent form: e^{lim_{x->a} (f(x) - 1) * g(x)}...\n\n[🔒 Unlock the full state exam formula cheatsheet set!]"
    ],
    solutionPages: [
      "CEE TRICKS & cheat codes\n\nEvaluating lim_{x->0} (1 + x)^(1/x):\nSince it is a 1^∞ case, we write it as e^{lim_{x->0} (1 + x - 1) * (1/x)} = e^{lim_{x->0} x/x} = e^1 = e.\n\n★ STATUS: Evaluated instantly using the base scale trick."
    ]
  },

  // ========================================================
  // --- ISI & CMI COMBINED - PYQs (Fully Cleaned of Years) -
  // ========================================================
  {
    id: "isi-pyq-1",
    examId: "isi-cmi",
    title: "Pure Mathematics Master Archive Collection",
    subject: "Mathematics",
    categoryFolder: "pyq",
    yearRange: "Master Edition",
    rating: 4.95,
    reviewCount: 142,
    pages: 210,
    size: "7.4 MB",
    description: "Detailed subjective proofs and objective keys for the national ISI entrance test. Highlights include modular arithmetic, combinatorics, and geometry arguments.",
    highlights: [
      "Step-by-step rigorous induction and algebraic proofs",
      "Comprehensive answers for UGA (objective) and UGB (subjective) sections",
      "Alternative solution pathways using advanced mathematical models"
    ],
    samplePages: [
      "[SAMPLE PREVIEW MODE]\n\nQuestion & Proof:\nProve that there are no integers x, y such that x^2 + y^2 = 2027.\n\n[🔒 Upgrade to reveal all ISI subject proofs and objective solution keys!]"
    ],
    solutionPages: [
      "ISI PYQ DEEP PROOF SOLUTION\n\nQuestion:\nProve that there are no integers x, y such that x^2 + y^2 = 2027.\n\nProof:\n1. Consider the equation modulo 4.\n2. Any perfect integer square must be congruent to either 0 or 1 modulo 4.\n   - If a is even (a = 2k), a^2 = 4k^2 ≡ 0 (mod 4).\n   - If a is odd (a = 2k+1), a^2 = 4k^2 + 4k + 1 ≡ 1 (mod 4).\n3. Therefore, the sum of two squares x^2 + y^2 can only be congruent to 0, 1, or 2 modulo 4.\n   (0+0=0, 0+1=1, 1+1=2).\n4. Now evaluate the target integer 2027 modulo 4:\n   2027 = 2024 + 3 = 4 * 506 + 3 ≡ 3 (mod 4).\n5. Since the sum of two squares can never be congruent to 3 mod 4, there are no integer solutions to x^2 + y^2 = 2027.\n\n★ Q.E.D."
    ]
  },
  {
    id: "cmi-pyq-1",
    examId: "isi-cmi",
    title: "Theoretical Mathematics Elite PYQ Set",
    subject: "Mathematics",
    categoryFolder: "pyq",
    yearRange: "Gold Tier",
    rating: 4.97,
    reviewCount: 98,
    pages: 195,
    size: "6.8 MB",
    description: "Complete elegant solutions for Chennai Mathematical Institute entrance. Heavily features rigorous proofs of real analysis, groups, polynomials, and logical computing.",
    highlights: [
      "Rigorous explanations for both Part A (objective) and Part B (subjective)",
      "Deeply annotated proofs highlighting necessary and sufficient conditions",
      "Includes computer science domain section codes and solutions"
    ],
    samplePages: [
      "[SAMPLE PREVIEW MODE]\n\nQuestion Part B:\nLet p(x) be a polynomial with integer coefficients such that p(1) = 2 and p(2) = 5. Can p(5) equal 12? Explain.\n\n[🔒 Upgrade to view CMI complete rigorous solutions!]"
    ],
    solutionPages: [
      "CMI ENTRANCE PYQ EXPLICIT SOLUTION\n\nQuestion:\nLet p(x) be a polynomial with integer coefficients. p(1) = 2 and p(2) = 5. Can p(5) equal 12?\n\nProof:\n1. A fundamental property of polynomials with integer coefficients states that for any two integers a and b, the difference (a - b) must divide the difference (p(a) - p(b)).\n2. Let's apply this condition to our points:\n   - (2 - 1) divides (p(2) - p(1)) => 1 divides (5 - 2) = 3 (Trivial).\n   - Let's check for x = 5 and x = 1:\n     (5 - 1) must divide (p(5) - p(1)).\n     Thus, 4 must divide (p(5) - 2).\n   - Let's check for x = 5 and x = 2:\n     (5 - 2) must divide (p(5) - p(2)).\n     Thus, 3 must divide (p(5) - 5).\n3. If p(5) = 12:\n   - Check first condition: (12 - 2) = 10. Does 4 divide 10? No.\n4. Since p(5) = 12 violates the polynomial integer coefficient divisibility rule, p(5) CANNOT equal 12.\n\n★ FINAL CONCLUSION: No, p(5) cannot equal 12."
    ]
  },

  // ========================================================
  // --- ISI & CMI COMBINED - MOCKS (19 to 20) --------------
  // ========================================================
  {
    id: "isi-mock-1",
    examId: "isi-cmi",
    title: "Mock Test 19 - Tau Series",
    subject: "All Subjects",
    categoryFolder: "mock",
    yearRange: "Olympiad Standard",
    rating: 4.91,
    reviewCount: 74,
    pages: 45,
    size: "1.8 MB",
    description: "Deep olympiad-style entrance test simulation with UGA single choice and UGB extreme structural proofs.",
    highlights: [
      "30 UGA single-choice algebraic and logic-based problems",
      "8 robust UGB subjective proofs covering coordinate, sequence, and systems",
      "Extremely high-quality answers with grading criteria"
    ],
    samplePages: [
      "[SAMPLE MOCK PREVIEW]\n\nQ1. Let f: R -> R be a continuous function such that f(x+y) = f(x) + f(y) + x*y. If f(1) = 2, find f(10)...\n\n[🔒 Upgrade to unlock full ISI Olympiad mock papers with keys!]"
    ],
    solutionPages: [
      "MOCK TEST 19 SOLUTIONS\n\nQ1 Solution:\n1. The given equation is f(x+y) = f(x) + f(y) + xy.\n2. Rearrange the relation: f(x+1) - f(x) = f(1) + x = x + 2.\n3. By cascading values from x = 1 to 9:\n   f(10) = f(1) + ∑_{x=1}^{9} (x + 2) = 2 + (1+2+...+9) + 9*2.\n4. Since sum(1 to 9) = 45, f(10) = 2 + 45 + 18 = 65.\n\n★ CORRECT ANSWER: 65"
    ]
  },
  {
    id: "cmi-mock-1",
    examId: "isi-cmi",
    title: "Mock Test 20 - Upsilon Series",
    subject: "All Subjects",
    categoryFolder: "mock",
    yearRange: "CMI Vanguard",
    rating: 4.89,
    reviewCount: 52,
    pages: 36,
    size: "1.4 MB",
    description: "Specialized Part A and Part B training sets matching computational theory and rigorous algebraic quotient ring proofs.",
    highlights: [
      "10 multi-correct or integer-fill Part A questions",
      "6 rigorous subjective proofs for Part B covering ring homomorphisms and algorithm analysis",
      "Fully typed solutions with alternative mathematical methodologies"
    ],
    samplePages: [
      "[SAMPLE PREVIEW MODE]\n\nPart A, Q1: Find the number of real solutions of the equation x^6 - x^5 + x^4 - x^3 + x^2 - x + 1 = 0...\n\n[🔒 Upgrade to unlock the full CMI theoretical mock sets!]"
    ],
    solutionPages: [
      "MOCK TEST 20 SOLUTIONS\n\nPart A, Q1 Solution:\n1. The equation is geometric series sum: P(x) = (x^7 + 1) / (x + 1) = 0 for x ≠ -1.\n2. The roots of x^7 + 1 = 0 are 7th roots of -1, which are all complex numbers because x = -1 is excluded from P(x) definition.\n3. Therefore, the equation has NO real roots.\n\n★ FINAL ANSWER: 0 real solutions."
    ]
  },

  // ========================================================
  // --- ISI & CMI COMBINED - Books & Tips (Unmodified) -----
  // ========================================================
  {
    id: "isi-book-1",
    examId: "isi-cmi",
    title: "Test of Mathematics at the 10+2 Level (TOMATO) Master Solver",
    subject: "Mathematics",
    categoryFolder: "book",
    yearRange: "Ultimate Compendium",
    rating: 4.98,
    reviewCount: 289,
    pages: 380,
    size: "14.2 MB",
    description: "Deep conceptual hints and step-by-step subjective layouts for the famous TOMATO book (the official ISI training syllabus). Includes geometry, trigonometry, and calculus subsets.",
    highlights: [
      "Covers all algebraic, combinatorial, and trigonometric questions",
      "Explicit proofs for hard polynomial inequalities and induction bases",
      "Invaluable self-study handbook for extreme competitive mathematics"
    ],
    samplePages: [
      "[SAMPLE HANDBOOK PREVIEW]\n\nCHAPTER CARDINALITY & COMBINATORICS\n\nHint for Problem 214 of TOMATO:\nUse the principle of inclusion-exclusion (PIE) to calculate the number of surjective mappings from a set of size n to a set of size k...\n\n[🔒 Upgrade to unlock the full TOMATO Solver Textbook!]"
    ],
    solutionPages: [
      "TOMATO BOOK CONCEPT SOLUTIONS\n\nSurjection (onto mappings) Formula:\nNumber of onto functions from set A (|A|=n) to set B (|B|=k) is:\nS(n, k) = ∑_{r=0}^{k} (-1)^r * C(k, r) * (k - r)^n.\nFor n=4, k=3, this evaluates to:\n3^4 - C(3,1)*2^4 + C(3,2)*1^4 = 81 - 3*16 + 3*1 = 81 - 48 + 3 = 36."
    ]
  },
  {
    id: "isi-tips-1",
    examId: "isi-cmi",
    title: "ISI Combinatorics, Permutation & Number Theory Cheat Sheets",
    subject: "All Subjects",
    categoryFolder: "tips",
    yearRange: "Stat Secrets",
    rating: 4.96,
    reviewCount: 165,
    pages: 28,
    size: "0.9 MB",
    description: "Compact formulas, recurrence relation templates, and Euler totient shortcuts allowing rapid resolution of complex combinatorial problems.",
    highlights: [
      "Euler's Totient function and Fermat's Little Theorem rules",
      "Linear Diophantine equations solution steps explained",
      "Stirling numbers, partition models, and generating functions"
    ],
    samplePages: [
      "[SAMPLE REVISION PREVIEW]\n\nEULER TOTIENT SHORTCUT:\nFor any positive integer N with prime factorization p1^a1 * p2^a2 ..., phi(N) = N * (1 - 1/p1) * (1 - 1/p2)...\n\n[🔒 Upgrade to unlock full ISI Number Theory cheatsheets!]"
    ],
    solutionPages: [
      "ISI TIPS & SHORTCUTS\n\n★ TO FIND LAST DIGITS:\nTo find the last digit of 7^222, we analyze modulo 10 (since the last digit is simply 7^222 mod 10).\n- Since phi(10) = 4, by Euler's Theorem, 7^4 ≡ 1 (mod 10).\n- We divide exponent: 222 = 4 * 55 + 2.\n- Therefore: 7^222 = (7^4)^55 * 7^2 ≡ 1^55 * 49 ≡ 9 (mod 10).\n\n★ THE LAST DIGIT IS: 9"
    ]
  },
  {
    id: "cmi-book-1",
    examId: "isi-cmi",
    title: "CMI Masterclass: Group Theory & Abstract Algebra Prep",
    subject: "Mathematics",
    categoryFolder: "book",
    yearRange: "B.Sc Prep",
    rating: 4.93,
    reviewCount: 81,
    pages: 320,
    size: "12.5 MB",
    description: "An intensive text covering group homomorphisms, cyclic fields, modular rings, and linear algebra basics. Handcrafted for CMI B.Sc candidates and advanced undergraduates.",
    highlights: [
      "Dozens of solved proofs of Lagrange's theorem, quotient groups, and kernel bounds",
      "Concise explanations with custom vector space diagrams",
      "Comprehensive matrices and systems training arrays"
    ],
    samplePages: [
      "[SAMPLE HANDBOOK PREVIEW]\n\nCHAPTER 02: KERNELS OF HOMOMORPHISMS\n\nWe define a group homomorphism phi: G -> H. The kernel of phi (denoted Ker phi) is the set of all elements in G mapped to the identity element of H...\n\n[🔒 Upgrade to unlock the full CMI Abstract Algebra master textbook!]"
    ],
    solutionPages: [
      "CMI GROUP THEORY REFERENCE\n\nProof of Kernel Subgroup Property:\nLet phi: G -> H be a group homomorphism.\n1. Identity: phi(e_G) = e_H, so e_G ∈ Ker phi.\n2. Closure: If a, b ∈ Ker phi, then phi(ab) = phi(a)*phi(b) = e_H * e_H = e_H, so ab ∈ Ker phi.\n3. Inverses: If a ∈ Ker phi, then phi(a^-1) = [phi(a)]^-1 = [e_H]^-1 = e_H, so a^-1 ∈ Ker phi.\nHence, Ker phi is a normal subgroup of G."
    ]
  },
  {
    id: "cmi-tips-1",
    examId: "isi-cmi",
    title: "CMI Proof Writing Patterns & Modern Algebra Cheat Sheets",
    subject: "All Subjects",
    categoryFolder: "tips",
    yearRange: "Academic Tips",
    rating: 4.97,
    reviewCount: 112,
    pages: 22,
    size: "0.5 MB",
    description: "Critical advice on structure, notation, and avoiding pitfalls in writing subjective math proofs. Synthesizes key modularity and algorithm logic shortcuts.",
    highlights: [
      "Standard structures for proofs by contradiction and mathematical induction",
      "Key formulas for graph theory vertex bounds and recurrence algorithms",
      "Common mathematical shorthands guide (e.g., w.l.o.g., iff, etc.)"
    ],
    samplePages: [
      "[SAMPLE GUIDE PREVIEW]\n\nPROOF WRITING PATTERN (CONTRADICTION):\nTo prove statement P implies Q by contradiction, we assume both P and NOT Q are true, and derive a logical contradiction (e.g., 0 = 1 or a prime divisibility violate)...\n\n[🔒 Upgrade to unlock the full CMI proof-writing cheat guide!]"
    ],
    solutionPages: [
      "CMI MATH PROOF CHEAT SHEET\n\n★ GRAPH THEORY SHORTCUT:\nHandshaking Lemma: In any graph, the sum of degrees of all vertices is twice the number of edges: ∑ v(deg) = 2E.\n- Consequently, any graph has an even number of vertices of odd degree."
    ]
  }
];
