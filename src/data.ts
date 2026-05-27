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
  }
];

export const SOLUTION_PDFS: SolutionPDF[] = [
  // --- JEE MAIN FILES ---
  {
    id: "jm-pyq-1",
    examId: "jee-main",
    title: "JEE Main Physics Chapter-wise Solved PYQs (2020 - 2026)",
    subject: "Physics",
    categoryFolder: "pyq",
    yearRange: "2020 - 2026",
    rating: 4.9,
    reviewCount: 382,
    pages: 184,
    size: "4.8 MB",
    description: "Step-by-step solutions for 6 years of JEE Main Physics questions. Includes visual circuit diagrams, mechanics vector translations, and clear explanation shortcuts.",
    highlights: [
      "Covers 32 shifts across recent target years",
      "NCERT references for core semiconductor and modern physics",
      "Includes alternative shortcut methods for fast mechanics solver",
      "Completely ad-free and structured chapter-by-chapter"
    ],
    samplePages: [
      "[SAMPLE PREVIEW MODE]\n\nPAGE 1: MECHANICS & ROTATIONAL DYNAMICS\n\nQuestion 1:\nA solid sphere of mass M and radius R rolls down a rough inclined plane of angle θ without slipping. Calculate the minimum coefficient of static friction μ_s required.\n\nExplanation Preview:\nWe apply Newton's second law for translational motion: Mg sinθ - f_s = Ma.\nAnd rotational motion about the center of mass: f_s * R = I * α.\nFor rolling without slipping: a = R * α.\nThe moment of inertia of a solid sphere is I = (2/5)MR^2...\n\n[🔒 Upgrade to view full solutions with diagrams, steps, and formulas]"
    ],
    solutionPages: [
      "PAGE 1: MECHANICS & ROTATIONAL DYNAMICS\n\nQuestion 1:\nA solid sphere of mass M and radius R rolls down a rough inclined plane of angle θ without slipping. Calculate the minimum coefficient of static friction μ_s required.\n\nStep-by-Step Solution:\n1. Write down force equations along the incline:\n   Mg sinθ - f_s = Ma  --- (Equation 1)\n\n2. Write down torque equation about center of mass:\n   τ = f_s * R = I * α  --- (Equation 2)\n\n3. Relate parameter variables for pure rolling (no slipping):\n   a = R * α  =>  α = a / R\n\n4. Substitute moment of inertia of solid sphere (I = 2/5 M R^2) into Eq 2:\n   f_s * R = (2/5)MR^2 * (a / R)\n   f_s = (2/5)Ma\n\n5. Substitute friction f_s back into Equation 1:\n   Mg sinθ - (2/5)Ma = Ma\n   Mg sinθ = (7/5)Ma  =>  a = (5/7)g sinθ\n\n6. Find the required friction force:\n   f_s = (2/5)M * (5/7)g sinθ = (2/7)Mg sinθ\n\n7. The normal force N = Mg cosθ.\n   To avoid slipping: f_s ≤ μ_s * N\n   (2/7)Mg sinθ ≤ μ_s * Mg cosθ\n   μ_s ≥ (2/7) tanθ\n\n★ KEY SHORTCUT: For any rolling body with parameter k (where I = kMR^2), the critical friction coefficient is μ_s ≥ [k / (k + 1)] * tanθ. For a solid sphere, k = 2/5, giving (2/5)/(7/5) * tanθ = (2/7) * tanθ."
    ]
  },
  {
    id: "jm-pyq-2",
    examId: "jee-main",
    title: "JEE Main Chemistry Shift-wise Answer Breakdown (2021 - 2026)",
    subject: "Chemistry",
    categoryFolder: "pyq",
    yearRange: "2021 - 2026",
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
  {
    id: "jm-mock-1",
    examId: "jee-main",
    title: "JEE Main National Level Full Syllabus Mock Test 01",
    subject: "All Subjects",
    categoryFolder: "mock",
    yearRange: "2026 Pattern",
    rating: 4.95,
    reviewCount: 512,
    pages: 45,
    size: "1.5 MB",
    description: "Full length mock test configured precisely on the computer-based test NTA template. Includes Section A multiple choice and Section B numerical value grids.",
    highlights: [
      "30 questions per subject with dual section parameters",
      "Perfect simulation with precise marking keys (+4, -1)",
      "High yield questions curated by top IIT coaching faculties"
    ],
    samplePages: [
      "[SAMPLE PREVIEW MODE]\n\nNTA JEE MAIN FULL-LENGTH MOCK 01\n\nSection A: Mathematics MCQ (Q1 to Q20)\nSection B: Mathematics Numerical Value (Q21 to Q30)\n\nQuestion 1: Let f: R -> R be defined as f(x) = x^3 + 5. Find the value of f^-1(13)...\n\n[🔒 Unlock the full Mock Exam to access high-yield question grids!]"
    ],
    solutionPages: [
      "JEE MAIN MOCK 01 SOLUTIONS\n\nQuestion 1:\nLet f(x) = x^3 + 5. Find the value of f^-1(13).\n\nStep-by-step Solution:\n1. Set y = f(x) => y = x^3 + 5.\n2. Rearrange x in terms of y:\n   x^3 = y - 5  => x = (y - 5)^(1/3)\n3. Therefore, f^-1(y) = (y - 5)^(1/3).\n4. Substitute y = 13:\n   f^-1(13) = (13 - 5)^(1/3) = 8^(1/3) = 2.\n\n★ FINAL ANSWER: 2"
    ]
  },
  {
    id: "jm-book-1",
    examId: "jee-main",
    title: "Master JEE Main Mathematics: Concept Bible & Solved Core Examples",
    subject: "Mathematics",
    categoryFolder: "book",
    yearRange: "2026 Edition",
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

  // --- JEE ADVANCED FILES ---
  {
    id: "ja-pyq-1",
    examId: "jee-advanced",
    title: "JEE Advanced Grand-Master Resolved Papers 1 & 2 (2020 - 2026)",
    subject: "All Subjects",
    categoryFolder: "pyq",
    yearRange: "2020 - 2026",
    rating: 4.99,
    reviewCount: 220,
    pages: 310,
    size: "14.5 MB",
    description: "Deep conceptual solutions for JEE Advanced Paper 1 and 2. Fully handles multi-correct options, numerical grids, and comprehensive matrix matching.",
    highlights: [
      "Multi-correct logical reasoning and negative marking parameters explained",
      "Rigorous thermodynamics proofs and coordinate geo derivations",
      "Completely verified by top physics professors"
    ],
    samplePages: [
      "[SAMPLE PREVIEW]\n\nPAGE 1: ADVANCED THERMODYNAMICS (PAPER 1)\n\nQuestion 1 (Multiple Correct):\nMonoatomic gas adiabatic expansion reversibility check...\n\n[🔒 Upgrade to reveal all advanced multi-correct solutions!]"
    ],
    solutionPages: [
      "JEE ADVANCED PYQ BREAKDOWN\n\nReversible Adiabatic Expansion:\nPV^(5/3) = Constant. T*V^(2/3) = Constant.\nW = (3/2)*R*(T1 - T2) for one mole of ideal monoatomic gas because Cv = (3/2)R.\nEntropy change of the universe represents ΔS_univ = 0."
    ]
  },
  {
    id: "ja-mock-1",
    examId: "jee-advanced",
    title: "JEE Advanced Elite Target Test Series: Mock 01 (NTA Portal)",
    subject: "All Subjects",
    categoryFolder: "mock",
    yearRange: "2026 Pattern",
    rating: 4.93,
    reviewCount: 145,
    pages: 58,
    size: "2.4 MB",
    description: "Simulated JEE Advanced Test Paper including partial marking logic grids and highly brainstorming problem series.",
    highlights: [
      "Comprehensive multi-correct structures",
      "Uniquely formatted logical reasoning integer grids",
      "Complete comprehensive passage questions mapping"
    ],
    samplePages: [
      "[SAMPLE MOCK PREVIEW]\n\nSECTION 1: PHYSICS MULTI-CORRECT\n\nQ1. A charged particle moves inside a combined magnetic and electric field vector zone...\n\n[🔒 Unlock the JEE Advanced high-difficulty mock set!]"
    ],
    solutionPages: [
      "JEE ADVANCED MOCK 01 SOLUTIONS\n\nLorentz Force Formula is F = q(E + v x B).\nIf velocity v remains constant, net force sum must equal zero => E = - (v x B).\nThis requires electric field vector to be perpendicular to both velocity and magnetic fields."
    ]
  },
  {
    id: "ja-book-1",
    examId: "jee-advanced",
    title: "Advanced Organic Chemistry Mechanisms Handbook (Olympiad-IIT)",
    subject: "Chemistry",
    categoryFolder: "book",
    yearRange: "Specialist series",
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

  // --- NEET FILES ---
  {
    id: "nt-pyq-1",
    examId: "neet",
    title: "NEET Biology Chapter-wise Solved PYQs (2020 - 2026)",
    subject: "Biology",
    categoryFolder: "pyq",
    yearRange: "2020 - 2026",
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
  {
    id: "nt-mock-1",
    examId: "neet",
    title: "NEET National Standard OMR Mock Exam Series (5 Full Papers)",
    subject: "All Subjects",
    categoryFolder: "mock",
    yearRange: "2026 Edition",
    rating: 4.91,
    reviewCount: 312,
    pages: 120,
    size: "3.2 MB",
    description: "5 high fidelity, latest-pattern offline OMR style full mock sets centering strict NTA distribution (180 Questions to attempt out of 200).",
    highlights: [
      "Correct OMR layout grids template included",
      "Focuses deeply on assertion-reason questions",
      "High relevance rate of biology NCERT lines"
    ],
    samplePages: [
      "[SAMPLE TEST PREVIEW]\n\nNEET MOCK PAPER 01\n\nBIOLOGY BOOSTER SECTION (Zoology & Botany)\n\nQ1. Which of the following is correct regarding the anatomical structure of dicot stem?\n(A) Endodermis has casparian strips\n(B) Vascular bundles are open and conjoint...\n\n[🔒 Upgrade to unlock the full OMR Mock Set with Solutions!]"
    ],
    solutionPages: [
      "NEET MOCK 01 SOLUTIONS\n\nIn a dicot stem, vascular bundles are arranged in a ring, and they are conjoint, collateral, and open (implying cambium is present to facilitate secondary growth). Casparian strips are a signature of the root endodermis (made of suberin)."
    ]
  },
  {
    id: "nt-book-1",
    examId: "neet",
    title: "NCERT Biology Core Cheat Handbook (Perfect 360/360 Guide)",
    subject: "Biology",
    categoryFolder: "book",
    yearRange: "Best seller",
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
      "[SAMPLE HANDBOOK PREVIEW]\n\nCHAPTER 08: CELL: THE UNIT OF LIFE\n\nRobert Hooke first observed dead cell cork structures. Anton von Leeuwenhoek first observed live active cells. Robert Brown discovered the nucleus inside orchids cells...\n\n[🔒 Unlock the complete 360/360 NCERT Biology Bible!]"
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

  // --- CUET FILES ---
  {
    id: "ct-pyq-1",
    examId: "cuet",
    title: "CUET Mathematics Solution Booster Pack & PYQs (2022 - 2026)",
    subject: "Mathematics",
    categoryFolder: "pyq",
    yearRange: "2022 - 2026",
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
      "[SAMPLE PREVIEW MODE]\n\nPAGE 1: MATRIX REPRESENTATION SOLUTIONS\n\nQuestion 1:\nIf A is symmetric and B is skew-symmetric, verify if (AB - BA) is symmetric...\n\n[🔒 Upgrade to unlock all CUET solution sets!]"
    ],
    solutionPages: [
      "CUET PYQ MATH SOLUTIONS\n\n(AB - BA)^T = (AB)^T - (BA)^T = B^T*A^T - A^T*B^T.\nSubstituting symmetric conditions A^T = A and B^T = -B results in (-B)(A) - (A)(-B) = AB - BA.\nTherefore (AB - BA) is a Symmetric Matrix."
    ]
  },
  {
    id: "ct-mock-1",
    examId: "cuet",
    title: "CUET CBT Shift-wise Computer Mock Test Series 01 & 02",
    subject: "All Subjects",
    categoryFolder: "mock",
    yearRange: "CBT Mock",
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
      "CUET MOCK SOLUTIONS\n\nCorrect Answer: (C) Both net force and torque.\nIn a non-uniform electric field, the unequal forces acting on the positive and negative poles of the dipole fail to balance, creating a net translating force in addition to rotational torque."
    ]
  },
  {
    id: "ct-book-1",
    examId: "cuet",
    title: "CUET General Test Quantitative Aptitude & Reasoning textbook",
    subject: "All Subjects",
    categoryFolder: "book",
    yearRange: "CBT Guide",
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

  // --- CEE FILES ---
  {
    id: "ce-pyq-1",
    examId: "cee",
    title: "Common Entrance Exam (CEE) Engineering PYQ Booklet (2020 - 2026)",
    subject: "All Subjects",
    categoryFolder: "pyq",
    yearRange: "2020 - 2026",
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
  {
    id: "ce-mock-1",
    examId: "cee",
    title: "State College Entrance Exam (CEE) Full Mock Test 01 & 02",
    subject: "All Subjects",
    categoryFolder: "mock",
    yearRange: "Curriculum test",
    rating: 4.72,
    reviewCount: 54,
    pages: 38,
    size: "1.1 MB",
    description: "Authentic curriculum state mock test. Rigorous 120 questions layout designed over speed, geometry, and descriptive logic.",
    highlights: [
      "Matches exact marking protocols of board systems",
      "Balanced chemistry and physics numeric portions",
      "Handwritten feedback guides included"
    ],
    samplePages: [
      "[SAMPLE MOCK PREVIEW]\n\nCEE PRACTICE SHEET 01\n\nCHEMISTRY MODULE\n\nQ1. The half-life of a first order reaction is 100 minutes. Calculate the rate constant of the reaction...\n\n[🔒 Upgrade to unlock all detailed state entrance mock sets!]"
    ],
    solutionPages: [
      "CEE MOCK 01 SOLUTIONS\n\nFor a first-order chemical reaction, the relationship between half-life (t_1/2) and rate constant (k) is k = 0.693 / t_1/2.\nk = 0.693 / 100 min = 0.00693 min^-1 = 6.93 * 10^-3 min^-1."
    ]
  },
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
    yearRange: "Quick revision",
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
  }
];
