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
    "intro": "Attempt the diagnostic before reading the walkthroughs. For a paper route choose two unseen R12 parts in place of the local attempts. Keep your work and name the five gaps that cost the most credit."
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
    "intro": "A gradient points toward steepest local increase. Gradient descent subtracts it. SGD estimates it from sampled rows. Large steps can oscillate across a minimum, while tiny ones may stall. Use a second manual step and a finite difference to distinguish a sign error from poor step size."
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
    "intro": "A separating plane has equation w·x+b=0. For labels ±1 the signed margin is y(w·x+b)/‖w‖. Scaling both parameters by a positive constant leaves the boundary fixed. The kernel trick uses similarities instead of building every feature explicitly. See R4 §4.6.4 p. 92."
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
    "intro": "A joint table allocates total mass one. To find a marginal sum over hidden states. To condition discard inconsistent cells and renormalize. A Bayesian network stores one conditional distribution per node given its parents. Multiply those factors to recover a complete assignment."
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
    "intro": "Push negations inward with De Morgan’s rules and distribute OR over AND. Resolution combines A∨B with ¬A∨C to give B∨C because one of the two clauses must be satisfied without A. For a third proof resolve the negation of a valid implication against its premises."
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
    "intro": "A queue explores by depth, a stack follows one branch and a priority queue selects the cheapest priority. Graph search must handle repeated states. In a game the other player chooses actions. In a constraint problem the order of assigning variables changes work but preserves the feasible solutions."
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
    "intro": "A threshold trades precision against recall. ROC plots true positive rate against false positive rate. A precision–recall curve makes false positives more visible when positives are rare. Neither curve alone establishes calibration. Match the validation unit, metric and threshold policy to deployment before fitting."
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
    "intro": "A computational graph records intermediate values. Reverse differentiation starts with loss derivative one and visits operations backward. Multiply by each local derivative and sum where paths meet. For Z=XW+b with upstream matrix G, gradients are XᵀG, GWᵀ and column sums of G."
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
    "title": "Scientific round",
    "resources": [
      "R12",
      "R4",
      "R13",
      "R6"
    ],
    "schedule": [
      [210, "Written attempts"],
      [60, "Analysis and corrections"]
    ],
    "passRule": "Attempt every part, mark unjustified steps and rewrite two weak arguments.",
    "refresher": "A sufficient condition proves the claim. A necessary condition alone may leave other possibilities.",
    "intro": "Choose one route only. For the external route open R12, attempt untouched parts for 210 minutes and spend 60 minutes marking assumptions and corrections. Record part numbers and marks in Notes as Official paper. For the local route use the five practice questions including their own review time. Keep scores separate."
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
      [45, "PCA and SVD"],
      [45, "Proof and review"]
    ],
    "passRule": "Trace two EM iterations, compare clustering methods and derive an update or PCA projection.",
    "refresher": "A weighted mean divides the weighted sum by total weight. A unit eigenvector changes only by scaling under its matrix.",
    "intro": "Unsupervised methods need an objective even without labels. K-means minimizes squared distances, mixtures maximize likelihood and PCA minimizes linear reconstruction error. For centered X, right singular vectors of X diagonalize XᵀX. Squared singular values divided by n−1 give sample covariance eigenvalues."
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
      [60, "Planning"],
      [45, "Q updates"],
      [60, "Grid lab"],
      [45, "Learning curves"]
    ],
    "passRule": "Reconcile hand updates with a planned policy and explain deviations in a learned policy.",
    "refresher": "A Markov state contains the information needed to predict the next reward and state given an action.",
    "intro": "A policy maps states to action choices. Its value averages current reward plus discounted continuation. Policy iteration evaluates a fixed policy before improving it greedily. Value iteration maximizes at every sweep. Q-learning estimates action values from sampled transitions without a transition table."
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
    "intro": "Use one NumPy workspace for D16.3–5. Choose input, hidden and output widths before touching data. Check one batch with no updates first. Inspect row sums, finite loss and gradient shapes. Verify coordinates numerically before running a controlled sweep."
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
    "intro": "Convolution reuses a local detector across positions. Pooling reduces spatial detail and expands the region visible to deeper layers. Compare against D05 on identical rows and report accuracy, parameter count and representative confusions. Test transformations separately from architecture."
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
    "intro": "Tokenization fixes the units a model sees. Counts ignore most order while embeddings put related tokens near one another. Attention mixes information between positions. Without a positional signal, order is hard to distinguish. The 90-minute core and compact 75-minute route cover D18.1–2 only. Defer the lab and synthesis."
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
    "intro": "Choose one modality and one project for all five parts. Reserve a final split before tuning. Compare a cheap representation against a stronger candidate, measure robustness on copies and submit the frozen choice. Record methodology and score separately."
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
      [60, "Risks"],
      [60, "PAC bounds"],
      [45, "Shattering"],
      [45, "Validation"],
      [60, "Review prior model"]
    ],
    "passRule": "Derive a simultaneous risk bound, prove a VC dimension and repair validation.",
    "refresher": "Empirical risk is average sample loss. Population risk is expected loss on a new draw.",
    "intro": "A PAC statement bounds how often the sampled data can mislead you beyond a specified tolerance. More flexible classes fit more labelings, so a training winner needs a simultaneous guarantee. Compare this worst-case view with the observed gap in your previous mock."
  },
  "D21": {
    "title": "Bayesian networks and HMMs",
    "resources": [
      "R6",
      "R4",
      "R13"
    ],
    "schedule": [
      [60, "Graphs"],
      [60, "Elimination"],
      [45, "Independence"],
      [60, "Filtering"],
      [45, "Numerical checks"]
    ],
    "passRule": "Compute a posterior by elimination and enumeration and normalize a forward message.",
    "refresher": "A conditional table sums to one across the child values for each fixed parent assignment.",
    "intro": "Graph structure lets us replace a huge joint table by smaller factors. Exact inference rearranges sums and products to avoid unnecessary work. A hidden Markov model repeats a transition factor and an observation factor over time. Filtering keeps only the current state distribution and the accumulated evidence."
  },
  "D22": {
    "title": "Planning and search",
    "resources": [
      "R6",
      "R4"
    ],
    "schedule": [
      [90, "Heuristics and games"],
      [60, "Constraints and plans"],
      [60, "Search lab"],
      [60, "Traces and proofs"]
    ],
    "passRule": "Verify optimal cost against Dijkstra, solve a constrained grid and justify a minimal plan.",
    "refresher": "A search node stores a state and its path cost. A plan is an ordered list of executable actions.",
    "intro": "Relaxation removes constraints to give an easier problem. Its optimal cost lower-bounds the original when every original solution remains feasible at equal cost. Use this idea for both movement heuristics and action preconditions. Distinguish a worst-case opponent from a stochastic environment."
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
    "intro": "Select your least reliable workflow and keep one project throughout. Use a fresh dataset and decide the split before fitting. Write the fallback first. Spend remaining budget on measurable changes, then freeze the best defensible result and document the largest unresolved risk."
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
      [45, "Attention shapes"],
      [45, "Recommenders"],
      [45, "Model families"],
      [45, "Attention code"],
      [45, "Fairness"],
      [45, "Review"]
    ],
    "passRule": "Verify masked attention, reconstruct missing ratings and interpret two fairness gaps.",
    "refresher": "In ABᵀ each entry compares one row of A with one row of B. Missing labels have no observed loss.",
    "intro": "Representation learning changes the features used for prediction. Matrix factorization learns short vectors for rows and columns. Attention learns which vectors should interact. Aggregate model quality can conceal group differences, so compare conditional rates with explicit denominators and discuss uncertainty."
  },
  "D25": {
    "title": "Targeted repair",
    "resources": [
      "R2",
      "R3"
    ],
    "schedule": [
      [75, "Highest loss"],
      [75, "Second skill"],
      [75, "Third skill"],
      [45, "Retest and consolidate"]
    ],
    "passRule": "Demonstrate three corrected recurring errors on independent retests.",
    "refresher": "Recoverable marks are points a specific feasible repair could restore. Group them by skill before ranking.",
    "intro": "Choose three skills from the error log. Allocate the audit, retakes, rebuild and proof work within those blocks. For 120 minutes spend 35 on the audit, 45 on two retakes and 40 starting the rebuild. Reserve another 20 later to finish it. Defer the proof sheet and remaining work. Extend D25.4 from 60 to 130 minutes only within the longer plan."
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
    "intro": "Review up to ten unresolved errors. Theory checklist covers linear algebra, derivatives, Bayes, kernels, metrics, logic, search, EM and decision rules. Practical checklist covers split, preprocessing, loop, debugging, per-class evaluation and export. For 90 minutes finish after five minutes of logistics. Extend only for corrections and preparation. Check current organizer rules and avoid new material."
  }
}
