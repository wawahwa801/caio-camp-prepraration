// Short patterns use the starter's imports where available. Keep solutions,
// grading keys and complete training loops out of the reference.
export const syntax:Record<string,[string,string][]>={
 'D13.7':[
  ['rows = raw.drop_duplicates().copy()', 'Remove identical rows and work on a copy. Specify a subset only when that subset defines a genuine duplicate.'],
  ['parts = s.str.strip().str.lower().str.extract(r"^([+-]?\\d*\\.?\\d+)\\s*([a-z]+)$")','Parentheses capture number and unit into columns 0 and 1. Unmatched strings become missing values.'],
  ['v = pd.to_numeric(parts[0], errors="coerce")\nv = v.mask(v < 0)','Convert malformed numbers into missing values and explicitly invalidate negative readings when the field requires it.'],
  ['flag = v.isna().astype(int)\nfilled = v.fillna(v[train_mask].median())','Keep the original flags. Estimate a replacement only from observations selected by the training mask.']
 ],
 'D13.9':[
  ['features = df[["a", "b"]].copy()\nfeatures["joint"] = features["a"] * features["b"]','Multiplication pairs entries by row index. Keep the original columns to compare against the augmented model.'],
  ['mask = df["site"] == site\nmodel = LinearRegression().fit(X.loc[~mask], y.loc[~mask])','A Boolean Series selects rows. The tilde selects its complement, so the current site stays out of training.'],
  ['pred = model.predict(X.loc[mask])\nout.loc[mask, name] = pred','Assign the predictions to their original positions even when groups are interleaved.'],
  ['error = mean_absolute_error(y.loc[mask], pred)','The mean absolute error has the units of the target. Compare models on the same held-out rows.']
 ],
 'D02.P8':[["errors.mean()", "For a vector containing one loss per row, mean divides by the row count. Track which terms are inside that average."]],
 'D03.3':[
  ['make_pipeline(StandardScaler(), SVC(C=c, gamma=g))','Pass estimator objects in execution order. Each fit learns a new scaler from the training rows.'],
  ['clf.fit(train, yt)\naccuracy = clf.score(valid, yv)','fit learns from rows and labels. For SVC, score returns the fraction classified correctly.'],
  ['table[c, g] = accuracy','A comma inside the brackets makes a tuple key. Start with an empty dictionary and use the same pair to read one result.']
 ],
 'D05.1':[
  ['x.shape\nx.flatten(start_dim=1)','Read the dimensions before merging axes. Starting at 1 keeps axis 0 for the batch.'],
  ['layer = nn.Linear(d_in, d_out)','The last axis changes from input width to output width. Each output has its own bias by default.']
 ],
 'D05.2':[
  ['nn.Sequential(nn.Linear(4, 6), nn.ReLU())','Sequential passes each output to the next layer. This miniature block maps a batch of four-feature rows to six activations per row. A classifier needs a final linear layer for class scores.'],
  ['xb, yb = next(iter(batches))\nlogits = model(xb)','A loader yields a pair per batch. This inspects one pair. Use for xb, yb in batches to visit the whole loader.'],
  ['loss = nn.CrossEntropyLoss()(logits, yb)','The first parentheses create the loss function. The second supply raw scores [B, C] and integer class indices [B].'],
  ['opt = torch.optim.Adam(model.parameters(), lr=0.001)','The optimizer holds references to this model’s parameters. Create it once per training run.'],
  ['opt.zero_grad()\nloss.backward()\nopt.step()','Clear old gradients, compute new ones from a scalar loss, then update weights. Only the last call changes the parameters.'],
  ['(logits.argmax(dim=1) == yb).sum().item()','Choose one class per row, count correct rows and extract a Python number. Add counts across batches before dividing by the total number of examples.']
 ],
 'D05.3':[
  ['nn.Flatten(start_dim=1)','Keep the batch dimension. Each image becomes one row of pixel values.'],
  ['model.eval()\nwith torch.no_grad():\n    scores = model(images)','Evaluation mode changes layers such as dropout. The context manager separately switches off gradient recording. Call model.train() before the next training pass.'],
  ['torch.save(model.state_dict(), "best.pt")','Write a snapshot when validation improves. This filename is illustrative. Use the exact filename requested by the task.'],
  ['model.load_state_dict(torch.load("best.pt", weights_only=True))','Rebuild the same architecture first. Load your own saved weights and compare predictions on a fixed batch in evaluation mode.']
 ],
 'D05.4':[
  ['logits.shape[-1]\ny.max().item()','The last dimension counts available scores. The maximum observed label only describes this batch.'],
  ['assert y.dtype == torch.long\nassert logits.size(0) == y.numel()','For one class index per image, check integer labels and one output row per target. Check class coverage separately.']
 ],
 'D05.5':[
  ['for epoch in range(1, limit + 1):\n    print(epoch)','The upper endpoint is excluded. This numbers epochs from 1 through limit.'],
  ['best_state = copy.deepcopy(model.state_dict())','An ordinary assignment can share live parameter storage. A deep copy freezes this point in training.'],
  ['history.append((rate, epoch, val_loss))','Append one tuple per observation. Reset the model, optimizer and patience counter before another rate.']
 ],
 'D05.P1':[['x.detach()','The returned tensor shares data but has no gradient history. Trace which branch still depends on the original tensor.']],
 'D05.P3':[['x = x.to(device)','Keep the returned tensor. Check inputs, labels and parameters with .device before calling the model.']],
 'D05.P5':[['y[:, None]','Index every row and insert a size-one dimension. Compare the resulting axes before subtracting.']],
 'D05.P6':[['nn.ModuleList(layers)','Registers the contained modules so parameters appear in model.parameters(). You still choose the order of calls in forward.']],
 'D06.2':[
  ['X.select_dtypes(include="number").columns','Get the names of numeric columns after excluding labels and identifiers. Check that each remaining column belongs to the intended branch.'],
  ['numeric = make_pipeline(SimpleImputer(strategy="median"), StandardScaler())','Transformers run left to right on the same columns. Fit this branch inside each training fold.'],
  ['OneHotEncoder(handle_unknown="ignore")','An unseen category produces zeros in that feature’s indicator columns. The output keeps the training width.'],
  ['ColumnTransformer([("num", numeric, numeric_cols)])','Each tuple names a branch, its transformer and its columns. Add other branches to the list. Unlisted columns are dropped by default.'],
  ['result = cross_validate(pipe, X, y, cv=splits, scoring=metric)["test_score"]','Pass the entire pipeline, including the classifier. The dictionary holds one validation score per fold.']
 ],
 'D06.3':[
  ['result = cross_validate(pipe, X, y, cv=splits, scoring=metric, return_train_score=True)','Use the same stored splits for each candidate. Ask for training scores explicitly.'],
  ['result["train_score"].mean()\nresult["test_score"].std()\nresult["fit_time"].sum()','These arrays describe folds. Here test means validation. Fit times are in seconds and exclude scoring.']
 ],
 'D06.4':[
  ['features = test.loc[:, X.columns]','Select all rows and exactly the feature columns used in training, in training order. Keep the IDs separately.'],
  ['out = pd.DataFrame({"ID": ids.to_numpy(), "target": pred})','Array inputs are paired by position. Series with different indexes may instead be aligned by label.'],
  ['out.to_csv("preview.csv", index=False)\nloaded = pd.read_csv("preview.csv")','Exclude the DataFrame index. Test a round trip under a practice name before writing the required file.'],
  ['loaded.ID.equals(test.ID.reset_index(drop=True))','Compare the full ID sequence. A set comparison alone loses order and duplicate counts.']
 ],
 'D08.P8':[["saved is domain", "This checks whether two names point to the same object. Equality alone only compares the values they currently contain."]],
 'D10.P6':[["probabilities.sum(dim=1)", "For a PyTorch matrix with examples in rows, this gives one total per example. Check the shape and each total."]],
 'D11.1':[["model.training, torch.is_grad_enabled()", "Inspect module mode and gradient recording independently. Compare the pair before and inside a no_grad block."], ["next(model.parameters()).grad", "Inspect the first parameter’s stored gradient. It may be None before a backward pass or after clearing gradients."]],
 'D11.2':[
  ['torch.nn.Linear(inputs, classes)','Use the full name with the starter’s import torch. A batch with B rows produces B rows of class scores.'],
  ['model.train()\nloss.backward()','Training mode configures the layers. Backward accumulates derivatives. A fresh update also needs cleared gradients and an optimizer step.'],
  ['pred.eq(labels).float().mean().item()','For matching vectors, convert correct flags to ones and average them. This gives accuracy over the rows supplied.']
 ],
 'D12.1':[
  ['y_train.value_counts(normalize=True)','Inspect class fractions on the training subset. Drop normalize=True to see raw counts.'],
  ['train_test_split(X, y, stratify=y, random_state=7)','Split aligned arrays together while approximately preserving class frequencies. Keep the seed and row assignment fixed.'],
  ['from sklearn.dummy import DummyClassifier\nDummyClassifier(strategy="most_frequent")','Fit on the training partition, then predict on validation inputs. The baseline must not inspect validation labels when choosing a class.']
 ],
 'D12.2':[
  ['from sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import make_pipeline','Use parallel branches for different column types and a pipeline for successive operations.'],
  ['from sklearn.impute import SimpleImputer\nSimpleImputer(strategy="most_frequent")','Choose a fill value using only the training rows for each feature.'],
  ['from sklearn.preprocessing import OneHotEncoder\nOneHotEncoder(handle_unknown="ignore", sparse_output=False)','Dense output works with estimators that reject sparse input. Check memory before choosing it for a wide vocabulary.']
 ],
 'D12.3':[
  ['from sklearn.model_selection import StratifiedKFold, cross_validate\nfolds = list(StratifiedKFold(4).split(X, y))','Materialize the index pairs once so each model sees the same held-out rows. Match the requested fold count.'],
  ['metrics = ["f1_macro", "balanced_accuracy"]\ncv = cross_validate(pipe, X, y, scoring=metrics, cv=folds)','With several metrics, validation keys begin with test_ followed by the metric name.'],
  ['list(zip(cv["test_f1_macro"], cv["test_balanced_accuracy"]))','Pair the two measurements from each fold before summarizing.']
 ],
 'D12.4':[
  ['from sklearn.base import clone\ntrial = clone(pipe)','Start from the same hyperparameters without carrying fitted statistics into a new experiment.'],
  ['from time import perf_counter\nt0 = perf_counter()\nelapsed = perf_counter() - t0','Put the measured operation between the two clock reads. Use identical timing boundaries for both runs.'],
  ['from sklearn.metrics import recall_score\nrecall_score(truth, pred, pos_label=minority)','Specify which class is the minority and compare on the same rows.']
 ],
 'D12.5':[
  ['out = sample.copy()\nout["target"] = pred','Use an array of predictions in template order. If orders differ, align by ID first.'],
  ['out.to_csv("preview.csv", index=False)\ncheck = pd.read_csv("preview.csv")','Reload from disk so you check the serialized columns and values.'],
  ['assert check.ID.equals(sample.ID)\nassert check.target.isin([0, 1]).all()','A single unexpected row makes all() false. Also verify uniqueness, row count and the required headers.']
 ],
 'D14.3':[
  ['from sklearn.preprocessing import StandardScaler\nZ = StandardScaler().fit_transform(X)','Compute one standardized point cloud for all three methods.'],
  ['from sklearn.cluster import KMeans, DBSCAN\nfrom sklearn.mixture import GaussianMixture','KMeans uses n_clusters, GaussianMixture uses n_components and DBSCAN uses eps and min_samples.'],
  ['labels = estimator.fit_predict(Z)','Returns one cluster ID per input row. Cluster numbers are arbitrary. DBSCAN reserves −1 for noise.'],
  ['from sklearn.metrics import silhouette_score\nsilhouette_score(Z[keep], labels[keep])','Use the same Boolean mask on points and labels. You need between two and n−1 distinct retained clusters for n retained points.']
 ],
 'D15.3':[
  ['r, c = state\nneighbor = (r + dr, c + dc)','Unpack a coordinate and rebuild a tuple suitable for a dictionary key. Handle walls and boundaries before looking up values.'],
  ['previous = values.copy()','For a synchronous sweep read from the old dictionary. A shallow copy suffices for numeric entries.'],
  ['max(actions, key=lambda a: score(state, a))','The key function ranks actions. max returns the action itself, with ties going to the first in iteration order.']
 ],
 'D15.4':[
  ['import random\nrng = random.Random(7)\nrng.choice(actions)','A seeded generator gives repeatable draws. Use rng.random() for a uniform draw from zero up to, but excluding, one.'],
  ['Q.get((state, action), 0.0)','Look up a state and action together. The fallback supplies an initial value without inserting an entry.'],
  ['sum(history[-k:]) / len(history[-k:])','For a nonempty history and positive k, the slice contains at most the last k returns. Divide by its actual length.']
 ],
 'D16.2':[["np.outer(u, v).shape", "For two vectors of lengths m and n, the outer product has m rows and n columns. Compare its shape with the parameter you differentiate."]],
 'D16.3':[
  ['Z = X @ W + b','The @ operator multiplies matrices. For X shaped [B, d] and W shaped [d, h], a bias of length h is added to every row.'],
  ['np.maximum(Z, 0)\nZ.max(axis=1, keepdims=True)','maximum compares elements. max reduces an axis. Keeping a singleton axis gives a separate shift for each row.'],
  ['prob[np.arange(len(y)), y]','Pair each row number with its target class to gather one probability per example.'],
  ['dZ.sum(axis=0)','Collapse the batch to accumulate the derivative of a shared bias. Apply the batch averaging factor only once.']
 ],
 'D16.4':[
  ['plus = W.copy()\nplus[i, j] += epsilon','Perturb an independent copy so both evaluations start from the same weights. Keep the minibatch fixed.'],
  ['np.isclose(estimate, analytic, rtol=1e-4, atol=1e-7)','The absolute tolerance matters near zero. If a gate switches sides, repeat away from the kink.']
 ],
 'D16.5':[
  ['rng = np.random.default_rng(seed)','Recreate the generator for a repeatable trial. Initialize new arrays for each width.'],
  ['curves[width] = (train_history.copy(), valid_history.copy())','Freeze two sequences at the same checkpoints. Reusing a mutable list can overwrite an earlier run.']
 ],
 'D16.P6':[['cached = activation.copy()','A NumPy slice may share memory. Copy the activation before any in-place edit.']],
 'D16.P7':[['P[np.arange(P.shape[0]), labels]','Two equal-length index arrays select paired entries, one per row.']],
 'D17.3':[
  ['nn.Conv2d(1, 8, kernel_size=3, padding=1)','An example with one input channel and eight learned filters. The batch is [B, channels, height, width].'],
  ['nn.MaxPool2d(2)\nnn.Flatten(start_dim=1)','Pooling uses stride 2 by default here. Flatten after the spatial layers to get one feature vector per image.'],
  ['xb, _ = next(iter(batches))\nprint(features(xb[:2]).shape)','Probe the feature extractor with just two images before choosing the linear layer’s input width.']
 ],
 'D17.4':[
  ['from torchvision import transforms as T\naugment = T.Compose([T.RandomHorizontalFlip(), T.RandomRotation(5)])','Compose applies the transforms in order. The loader already returns image tensors. Apply augmentation only on the training path.'],
  ['changed = augment(image)\nprint(image.shape, changed.shape)','Compare the same sample before and after the transformation. A matching shape alone cannot tell you whether its label still fits.']
 ],
 'D17.5':[
  ['print(model.training)\nprint(logits.shape, labels.shape)','Inspect the mode and axes at the loss boundary. A classifier should preserve the batch axis.'],
  ['assert torch.isfinite(logits).all()','Reject infinities and NaNs. This check alone cannot distinguish raw scores from normalized probabilities.']
 ],
 'D18.3':[
  ['TfidfVectorizer(ngram_range=(1, 2), min_df=2)','The tuple includes both endpoints. An integer min_df counts documents, not occurrences within one document.'],
  ['from sklearn.linear_model import LogisticRegression\nmake_pipeline(vectorizer, LogisticRegression(max_iter=1000))','Pass raw strings to the pipeline. Fit the vocabulary only on training text.'],
  ['from sklearn.metrics import f1_score\nf1_score(y_valid, pred, average="macro")','Compute one score per class and average them with equal weight.']
 ],
 'D18.4':[
  ['K.transpose(-2, -1)','Swap the final two axes while preserving the batch. For [B, L, d] keys the result is [B, d, L].'],
  ['torch.triu(torch.ones(L, L, dtype=torch.bool), diagonal=1)','Build a Boolean mask strictly above the diagonal. True marks future positions. Use the same device as the scores.'],
  ['masked = scores.masked_fill(blocked, -torch.inf)\ntorch.softmax(masked, dim=-1)','The last dimension contains competing keys. Blocked positions receive zero probability. Keep at least one key available in each row.']
 ],
 'D19.1':[
  ['train.target.value_counts()\ntrain.text.str.len().describe()','Check class support and string lengths separately. The local task uses text, with one document per row.'],
  ['set(train.template).intersection(valid.template)','A nonempty intersection indicates a template family on both sides. Template IDs describe the split and stay out of the input text.']
 ],
 'D19.2':[
  ['from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.pipeline import make_pipeline','Build a text representation and classifier in one pipeline so each fit learns its own vocabulary.'],
  ['from sklearn.metrics import confusion_matrix\nconfusion_matrix(y_valid, pred, labels=classes)','Specify the class order. Each row contains one true class and each column one predicted class.']
 ],
 'D19.3':[
  ['TfidfVectorizer(analyzer="char", ngram_range=(3, 4))','This example counts overlapping sequences of three or four characters. Hold the split constant when comparing with words.'],
  ['import joblib\njoblib.dump(pipe, "trial.joblib")','Save the entire fitted pipeline, including the vocabulary. Use the requested filename for the final artifact.'],
  ['joblib.load("trial.joblib").predict(X_valid)','Reload only a file you created and trust. Compare the predictions to the in-memory version on the same rows.']
 ],
 'D19.4':[
  ['import random\nrng = random.Random(42)\nwords = sentence.split()','Create one seeded generator for the experiment. Split a copy into tokens before selecting positions.'],
  ['rng.sample(range(len(words)), k)\n" ".join(words)','sample chooses k distinct positions without replacement. Edit the selected tokens, then join the words for prediction.']
 ],
 'D20.3':[
  ['from sklearn.linear_model import LogisticRegression\nLogisticRegression(C=c, max_iter=1000)','A larger C weakens regularization. Keep the scaler inside each fitted pipeline.'],
  ['from sklearn.model_selection import cross_validate\ncross_validate(pipe, X_train, y_train, cv=folds, return_train_score=True)','Use the same folds at every strength. Compare train_score and test_score without consulting the reserved split.']
 ],
 'D21.4':[
  ['for a, b, c, d in assignments:\n    print((a, b), c, d)','Tuple unpacking names each node’s state. Keep a consistent axis order in factor tables.'],
  ['mass[a] = mass.get(a, 0.0) + weight','Accumulate contributions with the same retained value. Use weights from assignments consistent with the evidence.'],
  ['sum(mass.values())','Check that evidence has positive mass before dividing to form a conditional distribution.']
 ],
 'D21.P8':[["T.sum(axis=1)", "For a NumPy transition matrix, axis 1 sums across each row. Check which index is the starting state before multiplying."]],
 'D22.3':[
  ['heapq.heappush(frontier, (priority, tie, node))','Python compares tuples from left to right. A unique counter makes equal priorities deterministic.'],
  ['priority, tie, node = heapq.heappop(frontier)','Remove the smallest entry. If cheaper paths can arrive later, also keep the queued path cost to detect stale entries.'],
  ['best.get(neighbor, float("inf"))','An unseen node starts with infinite known cost. Compare the candidate path cost before inserting a replacement.']
 ],
 'D22.4':[
  ['min(unassigned, key=lambda cell: len(domains[cell]))','Return the cell with the smallest number of legal values. Check for completion before calling min on an empty collection.'],
  ['trial = {cell: options.copy() for cell, options in domains.items()}','Copy the mutable set for every cell. Copying only the dictionary would let a failed branch change its siblings.'],
  ['trial[neighbor].discard(value)','Remove a value if present. An empty domain signals that this branch cannot work.']
 ],
 'D23.2':[
  ['from sklearn.impute import SimpleImputer\nfrom sklearn.pipeline import make_pipeline','Use a pipeline so missing-value statistics are learned only from the rows used for fitting.'],
  ['test.loc[:, features]','Select the same ordered feature columns used for development. Keep site and ID separate from the measurement columns.'],
  ['assert out.ID.is_unique\nassert out.ID.equals(test.ID)','Check uniqueness and order independently. Inspect target values and missing entries on a reloaded copy too.']
 ],
 'D23.3':[
  ['from sklearn.model_selection import GroupKFold\nfolds = list(GroupKFold(3).split(X_train, y_train, groups=train.site))','This example holds out sites together. Reuse the index pairs to compare two candidates fairly.'],
  ['from sklearn.metrics import f1_score\nf1_score(y_valid, pred, average="macro")','Use the same class set and averaging convention for both experiments.'],
  ['from time import perf_counter\nstart = perf_counter()','Subtract the starting reading from a second call after the operation. Record seconds alongside score and spread.']
 ],
 'D23.4':[
  ['from sklearn.metrics import confusion_matrix\nconfusion_matrix(y_valid, valid_pred, labels=[0, 1])','Rows are actual labels. Compare row totals to the class counts before interpreting error rates.'],
  ['audit = valid.assign(missed=valid_pred != y_valid)\naudit.groupby("site").missed.agg(["mean", "size"])','The mean of Boolean errors is an error rate. Keep group size beside it so a tiny subgroup is visible.'],
  ['audit.nlargest(3, "severity")["ID"]','After defining a numeric severity column, use nlargest to rank rows. Preserve the original ID, not the DataFrame index.']
 ],
 'D24.4':[
  ['nn.Linear(d_model, d_key, bias=False)','The last input axis is projected at each token. Use distinct modules for each learned projection.'],
  ['torch.triu(weights, diagonal=1).abs().max()','This probes future-key weight above the main diagonal across every batch. Check row sums separately.'],
  ['loss.backward()\nprint(layer.weight.grad)','Inspect gradients on the layer’s parameters after a scalar objective. A missing gradient and a tensor full of zeros have different causes.']
 ],
 'D25.3':[
  ['checks = {}\nchecks["finite"] = bool(np.isfinite(output).all())','For a NumPy rebuild, import numpy as np first. Store a Boolean per check so failures have names.'],
  ['assert checks and all(checks.values())','An empty dictionary passes all() vacuously. Require at least one entry as well as successful results.']
 ]
}
