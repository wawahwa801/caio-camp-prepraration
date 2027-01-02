export const plans: Record<string, {
  title:string
  resources:string[]
  schedule:[number,string][]
  passRule:string
  refresher:string
  intro:string
}> = {
  "D01": {
    "title": "Diagnostic",
    "resources": [
      "R1",
      "R2",
      "R3",
      "R12",
      "R4"
    ],
    "schedule": [
      [20, "Format and scoring"],
      [40, "Two closed-book attempts"],
      [20, "Audit partial reasoning"],
      [10, "Organize notes"]
    ],
    "passRule": "Identify five weaknesses and save a justified partial solution with a verification plan.",
    "refresher": "A derivative measures local change. A path cost adds edge weights. A proof must cover every allowed input.",
    "intro": "Try the two diagnostics before opening the walkthroughs. If a derivative or queue is new, describe the task in your own words and mark the first unfamiliar step. D02 and D08 teach those skills. For a paper route choose two unseen R12 parts in place of the local attempts. Keep your work and name the five gaps that cost the most credit."
  },
  "D02": {
    "title": "Calculus and optimization",
    "resources": [
      "R4",
      "R13",
      "R14"
    ],
    "schedule": [
      [25, "Derive"],
      [45, "Manual updates"],
      [20, "Numerical checks"]
    ],
    "passRule": "Derive linear and logistic gradients unaided and verify a coordinate numerically.",
    "refresher": "The chain rule multiplies derivatives along a path and adds contributions across paths.",
    "intro": "Your model predicts too little. Should every weight increase? Follow one prediction error back to its inputs, then choose a step that actually reduces the loss."
  },
  "D03": {
    "title": "SVMs and kernels",
    "resources": [
      "R4",
      "R5",
      "R13",
      "R18"
    ],
    "schedule": [
      [25, "Gram matrix"],
      [30, "Support vectors"],
      [35, "RBF comparison"]
    ],
    "passRule": "Check four kernel or margin calculations and defend a validation-based choice.",
    "refresher": "The dot product u·v=Σuᵢvᵢ measures alignment. The norm is √(u·u).",
    "intro": "Several lines can separate the same two groups. Decide which line leaves the most room for measurement error, then handle a pattern that no single straight cut can separate."
  },
  "D04": {
    "title": "Bayesian reasoning",
    "resources": [
      "R4",
      "R6",
      "R13"
    ],
    "schedule": [
      [25, "Conditional rules"],
      [40, "Numerical posteriors"],
      [25, "Graph interpretation"]
    ],
    "passRule": "Normalize two posteriors and explain why conditioning can create dependence.",
    "refresher": "P(A given B)=P(A and B)/P(B) for positive evidence probability.",
    "intro": "A signal is common among defective parts. Is a part likely to be defective when you see the signal? Start by counting the cases that remain possible, then add a second clue."
  },
  "D07": {
    "title": "Logic and resolution",
    "resources": [
      "R4",
      "R6"
    ],
    "schedule": [
      [30, "CNF"],
      [35, "Refutation and unification"],
      [25, "Models and entailment"]
    ],
    "passRule": "Write three resolution arguments and distinguish entailment from satisfiability using countermodels.",
    "refresher": "A literal is an atom or its negation. AND requires both sides, OR at least one.",
    "intro": "Can every premise be true while the conclusion is false? Search for a counterexample, then learn how to prove there is none by combining rules."
  },
  "D08": {
    "title": "Search and constraints",
    "resources": [
      "R4",
      "R6"
    ],
    "schedule": [
      [30, "A* and Dijkstra"],
      [30, "Game trees"],
      [30, "CSP propagation"]
    ],
    "passRule": "Trace a frontier, justify a pruning decision and propagate domains without notes.",
    "refresher": "A search state describes what matters for future actions. A node also records the path taken to reach it.",
    "intro": "When is it safe to stop exploring a branch? Compare a route that looks cheap, a game an opponent can spoil and a puzzle whose remaining choices may be impossible."
  },
  "D09": {
    "title": "Evaluation and leakage",
    "resources": [
      "R16",
      "R17",
      "R9"
    ],
    "schedule": [
      [25, "Metrics"],
      [30, "Split design"],
      [35, "Failure diagnosis"]
    ],
    "passRule": "Repair three flawed evaluation designs and explain why each estimate was biased.",
    "refresher": "A false positive predicts yes for a negative example. A false negative misses a positive.",
    "intro": "A spam filter misses every spam message and still gets 90% accuracy. Work out what the score hides, then design a test that represents the messages you expect tomorrow."
  },
  "D10": {
    "title": "Neural network derivatives",
    "resources": [
      "R14",
      "R15",
      "R24"
    ],
    "schedule": [
      [25, "Forward pass"],
      [30, "Loss derivatives"],
      [35, "Gradient checks"]
    ],
    "passRule": "Compute all gradients of a small network and check shapes, signs and scale.",
    "refresher": "For z=ax+b the local derivatives with respect to a, x and b are x, a and 1.",
    "intro": "One prediction is wrong. Which connections helped cause the error? Trace a small network forward, then follow the loss backward to find the effect of each weight."
  },
  "D11": {
    "title": "PyTorch rebuild",
    "resources": [
      "R7",
      "R8",
      "R24"
    ],
    "schedule": [
      [20, "Skeleton"],
      [35, "Train and debug"],
      [20, "Controlled runs"],
      [15, "Explain and audit"]
    ],
    "passRule": "Rebuild an unaided loop and document which checkpoint skills need repair.",
    "refresher": "A parameter persists across batches. Its gradient buffer persists too until explicitly cleared.",
    "intro": "Before the next mock, recall an A* trace, a kernel test, a posterior, a gradient derivation and a validation diagnosis. Rebuild the D05 update and D06 preprocessing skeletons. Record failed steps for the next review window. Substitute this check for optional comparison work if needed."
  },
  "D12": {
    "title": "Tabular mock",
    "resources": [
      "R9",
      "R10",
      "R11",
      "R16",
      "R17"
    ],
    "schedule": [
      [25, "Inspect"],
      [45, "Preprocess"],
      [75, "Baselines"],
      [90, "Controlled trials"],
      [35, "Final export"]
    ],
    "passRule": "Submit a reproducible pipeline, two controlled changes and a verified full-length file.",
    "refresher": "A holdout stays outside model selection. A fold is a temporary evaluation subset inside development data.",
    "intro": "Use one project for the five tasks. Freeze IDs, target encoding and splits once. Treat macro F1 as primary and balanced accuracy as secondary. A valid simple submission comes first. Record the seed, preprocessing, metric, cost and failure case for each candidate. Keep final holdout scores separate."
  },
  "D13": {
    "title": "Data cleanup and feature engineering",
    "resources": ["R11", "R9", "R10", "R16", "R17"],
    "schedule": [
      [45, "Define a prediction and audit the rows"],
      [55, "Repair units and missing values in pandas"],
      [60, "Design and interpret features"],
      [60, "Compare representations on held-out depots"],
      [50, "Check deployment shift and review decisions"]
    ],
    "passRule": "Rebuild a cleaned table without leakage, justify each derived feature and measure its contribution on identical held-out groups.",
    "refresher": "A row is one example. A feature is an input available when making a prediction. A label is the outcome you learn later.",
    "intro": "A dispatcher needs an arrival estimate before a van leaves. Follow a parcel from a messy export to a prediction, then check whether the feature you designed still helps at a depot the model has never seen."
  },
  "D14": {
    "title": "Clustering and PCA",
    "resources": [
      "R19",
      "R20",
      "R13",
      "R4",
      "R15"
    ],
    "schedule": [
      [60, "K-means"],
      [60, "EM updates"],
      [60, "Clustering lab"],
      [45, "PCA and SVD including D14.P7"],
      [45, "Proof and review"]
    ],
    "passRule": "Trace two EM iterations, compare clustering methods and derive an update or PCA projection.",
    "refresher": "A weighted mean divides the weighted sum by total weight. A unit eigenvector changes only by scaling under its matrix.",
    "intro": "Given points without labels, you might want to find groups, describe overlap or preserve the variation in fewer coordinates. Fit each method to a small example and decide what its output means."
  },
  "D15": {
    "title": "Decisions and reinforcement learning",
    "resources": [
      "R23",
      "R6",
      "R4"
    ],
    "schedule": [
      [60, "MDP model"],
      [60, "Planning including D15.P4"],
      [45, "Q updates"],
      [60, "Grid lab"],
      [45, "Learning curves"]
    ],
    "passRule": "Reconcile hand updates with a planned policy and explain deviations in a learned policy.",
    "refresher": "A Markov state contains the information needed to predict the next reward and state given an action.",
    "intro": "A robot can take a small reward now or move toward a larger one. First solve the choice with a map. Then learn from individual moves when the map is missing."
  },
  "D16": {
    "title": "Networks from scratch",
    "resources": [
      "R15",
      "R14",
      "R24"
    ],
    "schedule": [
      [35, "Graph"],
      [55, "Stable forward"],
      [70, "Backpropagation"],
      [60, "Fit"],
      [40, "Gradient checks"],
      [10, "Review"]
    ],
    "passRule": "Demonstrate falling loss on easy data, verify three smooth coordinates and explain a failure mode.",
    "refresher": "Matrix multiplication contracts the shared dimension. An outer product keeps both axes.",
    "intro": "Build the D10 network in NumPy without automatic differentiation. Use one workspace for D16.3–5. Check one batch by hand before trusting the training curve."
  },
  "D17": {
    "title": "Computer vision",
    "resources": [
      "R21",
      "R7",
      "R8",
      "R15"
    ],
    "schedule": [
      [60, "Filter math"],
      [75, "CNN"],
      [45, "MLP comparison"],
      [30, "Augmentation"],
      [45, "Checkpoint"],
      [15, "Report"]
    ],
    "passRule": "Trace image shapes, compare to an MLP and reload a validated CNN.",
    "refresher": "In NCHW order the axes are examples, channels, height and width. Filters combine channels at each spatial location.",
    "intro": "Can the same few weights recognize an edge anywhere in an image? Slide a filter by hand, count its parameters and test which changes to an image preserve its label."
  },
  "D18": {
    "title": "Language and attention",
    "resources": [
      "R22",
      "R15",
      "R9"
    ],
    "schedule": [
      [60, "Sparse features"],
      [60, "Text model"],
      [45, "Embeddings"],
      [45, "Attention"],
      [30, "Errors"],
      [30, "Numerical checks"]
    ],
    "passRule": "Build a text classifier and compute TF-IDF, cosine similarity and masked attention correctly.",
    "refresher": "Cosine similarity divides a dot product by both vector lengths. It compares directions for nonzero vectors.",
    "intro": "Can a computer tell who chased whom if it only counts words? Build a simple text representation, test what it forgets and see how attention brings context back."
  },
  "D19": {
    "title": "Vision or text mock",
    "resources": [
      "R21",
      "R22",
      "R16",
      "R7",
      "R9",
      "R15"
    ],
    "schedule": [
      [35, "Brief"],
      [60, "Baseline"],
      [90, "Stronger model"],
      [65, "Stress test"],
      [50, "Export and report"]
    ],
    "passRule": "Produce one valid artifact and distinguish clean performance from robustness.",
    "refresher": "A paired evaluation changes the inputs or model while holding the examples fixed.",
    "intro": "Use the standard text project or choose the image variant. Stay with one project for all five parts. Reserve a final split before tuning. Compare a cheap representation against a stronger candidate, measure robustness on copies and submit the frozen choice. Record methodology and score separately."
  },
  "D20": {
    "title": "Statistical learning",
    "resources": [
      "R4",
      "R13",
      "R16",
      "R17"
    ],
    "schedule": [
      [15, "Recall expectation and variance"],
      [40, "Finite-class bound"],
      [65, "Shattering and the second interval"],
      [65, "Noise and model capacity"],
      [60, "Choose the evaluation unit"],
      [15, "Ranking and calibration"],
      [10, "Compare subgroup errors before D23"]
    ],
    "passRule": "Derive a simultaneous risk bound, prove a VC dimension and repair validation.",
    "refresher": "Empirical risk is average sample loss. Population risk is expected loss on a new draw.",
    "intro": "The best result on a sample can be a lucky one. Work out how uncertainty changes when you compare more models, then ask what even a perfect ranking leaves unanswered."
  },
  "D21": {
    "title": "Bayesian networks and HMMs",
    "resources": [
      "R6",
      "R4",
      "R13"
    ],
    "schedule": [
      [40, "Marginalize the joint"],
      [45, "Check active paths"],
      [85, "Elimination, enumeration and factor size"],
      [80, "Filtering and transition direction"],
      [20, "Check likelihoods and repair mistakes"]
    ],
    "passRule": "Compute a posterior by elimination and enumeration and normalize a forward message.",
    "refresher": "A conditional table sums to one across the child values for each fixed parent assignment.",
    "intro": "You can see the alarm but not what triggered it. Use a graph to reason about hidden causes, then update your belief as new observations arrive."
  },
  "D22": {
    "title": "Planning and search",
    "resources": [
      "R6",
      "R4"
    ],
    "schedule": [
      [40, "Prove a heuristic"],
      [70, "Benchmark it against Dijkstra"],
      [45, "Back up chance nodes"],
      [65, "Restore domains in backtracking"],
      [50, "Certify the shortest plan"]
    ],
    "passRule": "Verify optimal cost against Dijkstra, solve a constrained grid and justify a minimal plan.",
    "refresher": "A search node stores a state and its path cost. A plan is an ordered list of executable actions.",
    "intro": "A route planner runs out of memory. Which information can it discard and still find the best route? Then change who controls the next move and reconsider what “best” means."
  },
  "D23": {
    "title": "Unfamiliar practical",
    "resources": [
      "R9",
      "R16",
      "R17",
      "R10",
      "R11",
      "R15"
    ],
    "schedule": [
      [35, "Scope"],
      [55, "Baseline"],
      [75, "Experiments"],
      [70, "Error analysis"],
      [35, "Delivery"]
    ],
    "passRule": "Deliver a valid baseline and final artifact with two controlled comparisons and a recovery plan.",
    "refresher": "A primary metric orders candidates. A validity check determines whether an artifact can be scored at all.",
    "intro": "Use the sensor project or the delivery variant. Pick the less familiar split and decide how to hold out cases before fitting. Keep a table of errors by group for D24. Write the fallback first. Spend remaining budget on measurable changes, then freeze the best defensible result and document the largest unresolved risk."
  },
  "D24": {
    "title": "Modern machine learning",
    "resources": [
      "R15",
      "R22",
      "R9",
      "R4"
    ],
    "schedule": [
      [35, "Trace attention shapes"],
      [70, "Verify masking and gradients"],
      [80, "Group rates and access to review"],
      [40, "Recover missing ratings"],
      [45, "Debrief D23 and rehearse theory or revisit prerequisites"]
    ],
    "passRule": "Verify masked attention, reconstruct missing ratings and interpret two fairness gaps.",
    "refresher": "In ABᵀ each entry compares one row of A with one row of B. Missing labels have no observed loss.",
    "intro": "Trace an attention row and test the mask in code. Then use the errors from D23 to ask which group a good average might hide. Finish by reconstructing a missing rating."
  },
  "D25": {
    "title": "Targeted repair",
    "resources": [
      "R2",
      "R3"
    ],
    "schedule": [
      [35, "Rank errors by recoverable marks"],
      [45, "Retest two changed questions"],
      [60, "Rebuild one fragile workflow"],
      [60, "Optional proof and counterexample"],
      [70, "Check repairs and consolidate"]
    ],
    "passRule": "Demonstrate three corrected recurring errors on independent retests.",
    "refresher": "Recoverable marks are points a specific feasible repair could restore. Group them by skill before ranking.",
    "intro": "Choose two missed questions and one fragile workflow. Start with the first step you could not justify, change one condition and solve again without notes. Finish by reproducing a working pipeline or gradient check from a blank file."
  },
  "D26": {
    "title": "Theory mock",
    "resources": [
      "R4",
      "R12",
      "R13",
      "R6"
    ],
    "schedule": [
      [20, "Scan and rank"],
      [160, "Secure complete answers"],
      [90, "Hard parts"],
      [30, "Check"]
    ],
    "passRule": "Attempt all six parts, justify each proof and check signs, dimensions and response format.",
    "refresher": "A proof needs both a claim and a reason that covers all stated cases. Numerical checks can detect errors but rarely prove a general result.",
    "intro": "Use one 300-minute paper. Read all six tasks before selecting an order. Allocate time to recoverable partial credit. Reserve a final pass for signs, dimensions, normalization and missing hypotheses. Use explanations during study or postmortem only."
  },
  "D27": {
    "title": "Readiness review",
    "resources": [
      "R1",
      "R2",
      "R3"
    ],
    "schedule": [
      [25, "Recall"],
      [25, "File checks"],
      [35, "Derivation"],
      [65, "Light review and logistics"]
    ],
    "passRule": "Explain your workflow and execute the essential checks from memory.",
    "refresher": "A readiness check is a short retrieval task with an observable success criterion.",
    "intro": "Recall equations with their assumptions, check the backup export and redo one missed derivation. On the 90-minute plan, spend the last five minutes on logistics. Use any extra time for corrections and preparation. Check the current organizer rules and avoid new material."
  }
}
