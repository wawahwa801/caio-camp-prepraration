import {lesson} from './lesson'
import {folds,comparison,submission} from './starters'

export const tabular = [
  lesson('D06.1','Leakage audit',35,'Priority','Intermediate',{
    step: "Refitting after a leaking split",
    walkthrough: "Imputation fills a missing value. A one-hot encoder gives each known category its own indicator column. Suppose training has [2,4,missing] and validation has [100,missing]. Fitting on both sets yields median 4, so a validation value changes a training row. Fit on training alone to get 3. Transform training to [2,4,3] and validation to [100,3] without learning again. If 100 later moves into training, recompute the median for that fold. GridSearchCV compares candidate settings by repeating this process. Selecting settings on the final test rows would make their score optimistic.",
    prerequisites: "D05.3 held-out evaluation",
    objective:'Decide which rows each operation is allowed to see.',
    refresher:'Fit learns a rule from data. Transform applies a frozen rule. In cross-validation (CV), each fold takes a turn as validation while the other folds train.',
    explanation:'A performance estimate should simulate what is known at prediction time. Even without labels, a median or category vocabulary can reveal information about unseen rows. A pipeline groups transformations with the predictor so CV can refit the whole sequence for each split.',
    example:'Training values [2, 4, missing] give a median of 3. Including validation value 100 gives 4 and changes a training row before validation even starts.',
    prompt:'Audit this workflow. Impute and one-hot encode all rows, split, run GridSearchCV, evaluate candidates on test, then choose the winner. Explain each risk. Put these actions in order and describe where transformations fit. A = final test evaluation, B = CV search over pipelines, C = reserve holdout, D = select and refit.',
    hints:['Mark the first time information crosses each split boundary.','Separate the outer holdout from the validation fold inside each search trial. Which score can guide selection?'],
    solution:'C → B → D → A. Reserve the holdout first. Within each CV training fold learn both fill values and category vocabulary, then apply them unchanged to its validation rows. GridSearchCV can perform this with a pipeline. Choose by CV, refit on all development rows and score the frozen choice once on holdout. Comparing test results to select a model would bias that final estimate.',
    mistake:'Splitting before preprocessing still leaks if you fit once on all development rows before CV.',
    criteria:{impute:'Identify which held-out values affect fill statistics.',encode:'Explain how global category discovery leaks information.',order:'Reserve holdout first and refit the full pipeline within CV.',selection:'Select by CV and use the holdout only once.'},
    exit:'If the imputer never saw a label, how could it still leak?',reading:'R17'
  }),
  lesson('D06.2','Preprocessing',55,'Priority','Advanced',{
    step: "Baseline and per-class counts",
    walkthrough: "On training labels [A,A,A,B], a majority rule predicts A for every validation row. For validation [A,A,B], class A gets two true positives, one false positive and zero missed positives. Its F1 is 4/(4+1+0)=.8. For B there are no correct B predictions, no false alarms and one miss, so F1 is 0/(0+0+1)=0. Macro F1 is (.8+0)/2=.4 despite accuracy 2/3. Treat each class in turn as positive. This comparison assumes independent rows. Repeated patients need grouped folds.\n\nFor a numeric branch, make_pipeline(SimpleImputer(strategy=\"median\"), StandardScaler()) first fills values and then subtracts the training mean and divides by training standard deviation. ColumnTransformer takes triples such as (\"size\", branch, [\"height\"]). Stack branches beside each other, then chain that transformer and a classifier. Pass the whole pipeline to cross_validate with cv=splits and scoring=metric. The returned dictionary stores one array per metric. The test_score array contains held-out fold scores. Use mean() and std(ddof=1) for their average and sample spread. Fitting branches before splitting leaks information.",
    prerequisites: "D06.1 split boundaries",
    objective:'Build a mixed-type pipeline and measure it against a simple baseline.',
    refresher:'Stratification roughly preserves class proportions. Use grouped folds for repeated entities and forward splits for future prediction. Five stratified folds need enough independent examples of each class. X.select_dtypes(include="number").columns lists numeric columns. Check whether any represent category codes. DummyClassifier(strategy="most_frequent") learns the majority label. For a categorical branch, SimpleImputer(strategy="most_frequent") fills gaps using the training mode. OneHotEncoder(handle_unknown="ignore", sparse_output=False) gives dense indicator columns and zeros for an unseen category. Use dense output only for small vocabularies.',
    explanation:'Inspect types, missing counts, class balance and possible target proxies. Exclude identifiers. A ColumnTransformer routes columns to separate pipelines. Numeric medians resist outliers. Standardization centers each feature and scales by its training spread so units do not dominate regularization. Fill categories with the training mode and encode one binary column per known level. Macro F1 averages 2TP/(2TP + FP + FN) across classes, giving rare classes equal weight. Higher is better.',
    example:'If training colors are blue and red, red maps to [0,1]. With unknowns ignored, a new green maps to [0,0] for that feature. The other columns still carry information.',
    prompt:'Inspect the supplied independent mixed-type rows. Build median then StandardScaler and most-frequent then OneHotEncoder branches. Handle new categories. Use logistic regression and five shuffled stratified folds with seed 42. Record a majority baseline, fold macro F1 scores, mean and spread. Keep test sealed.',
    starter:folds,
    hints:['Which columns are numeric quantities and which are codes?','Pass an unfitted ColumnTransformer and estimator together to cross_validate. Use the same split list for the baseline.'],
    solution:`After checking that the inferred types match the feature meanings, append this to the starter.

from sklearn.dummy import DummyClassifier
num = X.select_dtypes(include="number").columns
cat = X.columns.difference(num)
pre = ColumnTransformer([
    ("numbers", make_pipeline(SimpleImputer(strategy="median"), StandardScaler()), num),
    ("categories", make_pipeline(SimpleImputer(strategy="most_frequent"),
        OneHotEncoder(handle_unknown="ignore", sparse_output=False)), cat)
])
for clf in [DummyClassifier(strategy="most_frequent"), LogisticRegression(max_iter=1000)]:
    scores = cross_validate(make_pipeline(pre, clf), X, y, cv=splits,
                            scoring=metric, n_jobs=1, error_score="raise")["test_score"]
    print(type(clf).__name__, scores, scores.mean(), scores.std(ddof=1))

Here test_score means the held-out fold. Use dense encoding only for small vocabularies.`,
    mistake:'Calling fit_transform before cross_validate shares the validation statistics.',
    criteria:{inspect:'Justify feature roles, excluded columns and stratification.',numeric:'Fit median and scaling inside each training fold.',category:'Fit mode and encoding inside folds and handle unknowns.',score:'Report the seeded five folds, baseline, mean and spread.'},
    exit:'What changes if each customer appears on three rows?',reading:'R16'
  }),
  lesson('D06.3','Model comparison',80,'Core','Advanced',{
    step: "Deriving a paired selection threshold",
    walkthrough: "For three matched folds a leader scores [.77,.80,.83]. Its mean is .80. Squared deviations sum to .0018. Divide by 3−1 and take the square root for sample spread .03. Independent averages would have variance divided by three, giving standard error .03/√3≈.0173. The cutoff is .7827. A cheaper model averaging .79 qualifies unless its class errors are unacceptable. Training folds overlap, so this is a practical tie rule. A model with training .99 and validation .60 may be memorizing. In cross_validate request return_train_score=True. Compare train_score, test_score and fit_time at matching positions, keeping the split list fixed.",
    prerequisites: "D06.2 fold scoring",
    objective:'Make a defensible model choice from paired validation results.',
    refresher:'Regularized logistic regression learns linear score boundaries. A forest averages randomized trees. Gradient boosting adds trees sequentially to correct earlier errors.',
    explanation:'Reuse the exact row indices to make fold difficulty comparable. Training scores well above validation suggest overfitting. Inspect per-class errors to see who pays for the difference. A rough standard error is sample standard deviation divided by the square root of the fold count. Training folds overlap, so treat this as a selection heuristic.',
    example:'Suppose the top mean is 0.82 and its estimated standard error is 0.015. A faster model at 0.81 clears the 0.805 cutoff. Check rare-class errors before accepting that trade.',
    prompt:'Reuse D06.2 preprocessing, baseline, seed and folds. Compare logistic regression, random forest and gradient boosting on macro F1. Record training score, validation score and fit seconds per fold. Choose a model and explain what you would do within one standard error.',
    starter:comparison,
    hints:['Materialize split indices once. Decide which direction wins before running.','Request training scores in cross_validate. Compute a cutoff from the leading model and compare cost and class errors among qualifying candidates.'],
    solution:`Reuse pre from D06.2 and the starter splits. Leave all preprocessing inside the fitted object.

models = [LogisticRegression(max_iter=1000),
          RandomForestClassifier(random_state=42, n_jobs=1),
          GradientBoostingClassifier(random_state=42)]
for clf in models:
    result = cross_validate(make_pipeline(pre, clf), X, y, cv=splits,
        scoring=metric, return_train_score=True, n_jobs=1, error_score="raise")
    v = result["test_score"]
    print(type(clf).__name__, result["train_score"], v, result["fit_time"],
          v.mean(), v.std(ddof=1) / len(v)**0.5)

Subtract the leader’s standard error from its mean. Among candidates at or above that cutoff, prefer a simpler, stable, cheaper model if its class errors are acceptable. Inspect out-of-fold confusion matrices before deciding. There is no predetermined winner.`,
    mistake:'Different random splits can make the easiest validation sample look like the strongest model.',
    criteria:{controls:'Reuse all fold indices, metric, baseline and seed.',models:'Compare all three pipelines without test access.',log:'Report train and validation scores and fit times per fold.',choice:'Apply a justified uncertainty rule and discuss class errors or stability.'},
    exit:'Why might the fastest qualifying model still be a poor choice?',reading:'R16'
  }),
  lesson('D06.4','Prediction export',55,'Core','Intermediate',{
    step: "Round trip with unsorted IDs",
    walkthrough: "Suppose the source order is [\"09\",\"02\",\"11\"] and predictions are [0,1,1]. Pair by position to get 09,0 then 02,1 then 11,1. Construct columns from arrays of equal length with pd.DataFrame. Use to_csv with index=False to avoid an extra column and read back with dtype={\"ID\": str} so 09 survives. Compare the entire ID list against the source. Reversing the records keeps the set but fails at position zero. Also test uniqueness, exact column names, row count and membership in the allowed labels. Refit the selected pipeline once on labeled rows before calling predict on aligned features.",
    prerequisites: "D06.3 model selection",
    objective:'Produce a complete submission and catch row alignment errors.',
    refresher:'pandas aligns Series by index. A NumPy prediction array follows positional order. Keep an untouched copy of the source IDs.',
    explanation:'Freeze the selected model, refit preprocessing and classifier on all eligible labeled rows, and transform unseen rows in order. Align feature names to the training schema. Represent missing values in place and handle unknown levels with the fitted encoder. Validate the file after serialization because parsing can change identifiers.',
    example:'Given IDs [B7, A2] and predictions [1, 0], sorting IDs alone swaps the owners of both predictions. The count and set of IDs still match.',
    prompt:'Use the chosen pipeline to produce submission.csv with exactly ID,target. Preserve unique source IDs and order, even with missing features and unseen categories. Verify row count, IDs, header and complete predictions. Demonstrate a failed check on a corrupted copy.',
    starter:submission,
    hints:['Capture IDs before transforming any features. Which operation might remove rows?','Compare the entire ordered ID sequence with the original, then read the file back with explicit ID type.'],
    solution:`Read test.csv with dtype={"ID": str} to preserve leading zeros. Keep the starter feature order and use the selected pipeline as chosen.

chosen.fit(X, y)
out = pd.DataFrame({"ID": ids.to_numpy(), "target": chosen.predict(features)})
def check(frame):
    assert frame.columns.tolist() == ["ID", "target"]
    assert len(frame) == len(ids)
    assert frame.ID.notna().all() and frame.ID.is_unique
    assert frame.ID.tolist() == ids.tolist()
    assert frame.target.notna().all()
check(out)
out.to_csv("submission.csv", index=False)
check(pd.read_csv("submission.csv", dtype={"ID": str}))

On a separate copy, reverse rows. The ordered comparison fails even though length and uniqueness pass.`,
    mistake:'Dropping incomplete test rows or writing the DataFrame index breaks the submission.',
    criteria:{fit:'Refit only on eligible training rows and apply the frozen pipeline.',coverage:'Predict every row with missing and unseen inputs.',ids:'Check count, ID presence, uniqueness and exact order.',file:'Verify schema and predictions after export and reject a damaged copy.'},
    exit:'Which check would catch an accidental CSV index column?',reading:'R9'
  }),
  lesson('D06.5','Missing data study',45,'Extension','Advanced',{
    step: "Common denominator for missing rows",
    walkthrough: "Suppose eight of ten validation rows are complete. A deletion model gets seven of eight right. A fallback learned from training gets one of the two missing rows right, so the deployed system scores 8/10, not 7/8. Score every alternative on the same ten rows and separately on those two. A median fill makes genuine median values and missing readings indistinguishable. A binary absence flag separates them, but a new collection process could erase that signal.",
    prerequisites: "D06.2 imputation, D06.3 paired comparisons",
    objective:'Isolate the effect of missing-data handling without changing who gets scored.',
    refresher:'An ablation changes one design choice at a time. A missingness indicator is one when the original feature is absent and zero otherwise.',
    explanation:'The decision to measure a value can carry information. A missing field may also reflect a collection process that changes later. Compare both overall performance and performance on incomplete rows. Define a prediction rule for incomplete cases before seeing scores.',
    example:'A sensor skips readings in dim light. An absence flag may predict nighttime. A replacement sensor with better sensitivity could remove that relationship.',
    prompt:'Design a comparison of complete-case deletion, median/mode imputation and imputation with indicators. Specify training and validation populations, fallback predictions, controls and a plausible predictive missingness mechanism. Defer this study before cutting export checks.',
    fields:{protocol:'text',mechanism:'text'},
    hints:['Which strategy could improve its score by avoiding the hardest validation rows?','Drop rows only on the training side. Specify how that model will handle incomplete validation records.'],
    solution:'Freeze the D06.2 splits, seed, classifier and macro F1. In each fold train A on complete training rows, using its training majority class as a declared fallback for incomplete validation rows. Check that complete cases support training. For B fit medians and modes on training rows. For C add flags derived before those same fills. Score all three on every validation ID. Report fallback frequency, paired scores and incomplete-row errors. A compares a deletion-plus-fallback policy. B versus C isolates the flags. A skipped optional survey item could signal low engagement, but a changed form could erase that signal.',
    mistake:'Filtering validation to complete cases only for A prevents a fair comparison.',
    criteria:{controls:'Fix outer splits, model, metric and seed.',variants:'Define all three training rules with fold-local statistics.',coverage:'Score identical validation IDs and define a fallback.',interpret:'Explain a predictive mechanism and a limitation.'},
    exit:'Which pair isolates the value of adding indicators?',reading:'R17'
  })
]
