import {lesson} from './lesson'
import {tensors,fashion,debug,stopping} from './starters'

export const pytorch = [
  lesson('D05.1','Tensor shapes',35,'Priority','Introductory',{
    objective:'Trace a batch through two affine layers and count trainable scalars.',
    refresher:'In (m × k)(k × n), each row meets each column in a length-k dot product. The result has m rows and n columns.',
    explanation:'Each example occupies one row. An affine layer multiplies by a shared matrix and broadcasts the same bias vector across rows. ReLU replaces negative entries with zero without changing the dimensions. The final scores are logits. Cross-entropy computes log probabilities internally, so feed it raw scores.',
    example:'With 5 rows of 4 features and 2 outputs, the matrix has 8 entries and the bias has 2. Doubling the batch gives 10 rows of scores and still just 10 parameters.',
    prompt:'X is (32,20). Compute H = ReLU(XW₁ + b₁) and Z = HW₂ + b₂ shapes for weights (20,16) and (16,3), with one bias per output unit. Count all parameters and explain how Z represents three classes.',
    fields:{hidden:'text',output:'text',parameters:'number',reason:'text'},
    hints:['Start by cancelling the matching dimensions in XW₁.','Count one matrix and one vector for each affine layer. Which axis indexes examples?'],
    solution:'The 20 inner coordinates contract to give H of shape (32,16). ReLU preserves it. Multiplication over 16 gives Z of shape (32,3). The layers use 320 + 16 and 48 + 3 scalars, or 387 total. Each row gives three competing scores for one example. Argmax across columns predicts its class.',
    mistake:'Multiplying the parameter count by 32 counts the same learned weights repeatedly.',
    criteria:{hidden:'Derive the hidden shape.',output:'Derive the logits shape.',count:'Show both weight and bias counts and their sum.',reason:'Explain the example and class axes.'},
    exit:'If the last batch has seven rows, which dimensions and parameter counts change?',reading:'R7'
  }),
  lesson('D05.2','Training loop',50,'Priority','Intermediate',{
    objective:'Write one update from memory and verify it changes the network.',
    refresher:'A Dataset yields one input and label. A DataLoader stacks them into batches. A module registers layers assigned in __init__ and calls forward when invoked.',
    explanation:'Autograd records operations from weights to loss. Backward accumulates derivatives into each parameter’s grad. Adam uses those gradients and running estimates of their scale to update weights. Clear gradients before the next independent step. train() and eval() control layers such as dropout. no_grad() separately disables graph recording. Keep inputs, integer labels and model on the same device.',
    example:'For loss (w − 4)² at w = 1 the derivative is −6. One plain gradient step of size 0.1 gives 1.6. Compare a cloned weight before and after a real step to test the same idea with Adam.',
    prompt:'Use the 200 random examples in Editor. Build a 20 → 16 → 3 nn.Module with ReLU. Train in mini-batches with Adam and CrossEntropyLoss. Show an update and report accuracy on the reserved examples with gradients off.',
    starter:tensors,
    hints:['Define layers once, outside the batch loop. Which tensor needs one integer per row?','Clone a weight before step(). Sum correct predictions across validation batches and divide by the total number of examples.'],
    solution:`Use the starter split. The class is the index of the largest of three features, so there is a pattern to learn.

class Net(nn.Module):
    def __init__(self):
        super().__init__()
        self.layers = nn.Sequential(nn.Linear(20,16), nn.ReLU(), nn.Linear(16,3))
    def forward(self, x):
        return self.layers(x)

model = Net()
opt = torch.optim.Adam(model.parameters(), lr=0.001)
criterion = nn.CrossEntropyLoss()
model.train()
for i, (x, yb) in enumerate(batches):
    opt.zero_grad()
    loss = criterion(model(x), yb)
    loss.backward()
    if i == 0:
        before = model.layers[0].weight.detach().clone()
    opt.step()
    if i == 0:
        assert not torch.equal(before, model.layers[0].weight)
model.eval()
with torch.no_grad():
    hits = sum((model(x).argmax(1) == yb).sum().item() for x, yb in validation)
print(hits / len(valid))`,
    mistake:'A reference to the live parameter changes with it. Clone the snapshot.',
    criteria:{network:'Use registered layers with the specified widths and raw logits.',data:'Use disjoint batches with long class indices.',step:'Clear gradients, backpropagate and step Adam in training mode. Verify a change.',validation:'Use eval and no_grad and weight batches by size.'},
    exit:'What would accumulate if you removed zero_grad()?',reading:'R24'
  }),
  lesson('D05.3','FashionMNIST',75,'Core','Intermediate',{
    objective:'Train an image classifier and reload a validation-selected checkpoint.',
    refresher:'ToTensor converts each grayscale image to a channel-first float tensor. Flatten keeps the leading batch axis and joins the remaining dimensions.',
    explanation:'Reserve validation rows from the training pool before fitting. Shuffle training batches only. Multiply each mean batch loss by the number of rows before averaging across the epoch. Report validation performance on the same split after each epoch. A state_dict contains learned tensors. Recreate the architecture to load them.',
    example:'Two batches of sizes 4 and 1 with mean losses 0.5 and 2 have overall loss (4 × 0.5 + 2) / 5 = 0.8. Averaging batch means would give 1.25.',
    prompt:'Use ToTensor for FashionMNIST. Train a 784 → 128 → 10 MLP for three epochs. Save per-epoch training loss, validation accuracy, sample predictions and the best state_dict. Reserve the official test split for final evaluation. Rebuild the loop unaided in a fresh draft.',
    starter:fashion,
    hints:['Trace one batch from [B,1,28,28] to one row per image.','Reuse the previous update loop. Compare validation accuracy to the best so far before saving each epoch.'],
    solution:`Use the seeded training-only split in Editor. Keep the test loader unopened during selection.

model = nn.Sequential(nn.Flatten(), nn.Linear(784,128), nn.ReLU(), nn.Linear(128,10))
opt = torch.optim.Adam(model.parameters(), lr=0.001)
criterion = nn.CrossEntropyLoss()
best = -1
for epoch in range(3):
    model.train()
    total = 0
    for x, y in batches:
        opt.zero_grad()
        loss = criterion(model(x), y)
        loss.backward()
        opt.step()
        total += loss.item() * len(y)
    model.eval()
    hits = 0
    with torch.no_grad():
        for x, y in validation:
            pred = model(x).argmax(1)
            hits += (pred == y).sum().item()
    acc = hits / len(valid)
    print(epoch+1, total/len(train), acc, pred[:5].tolist())
    if acc > best:
        best = acc
        torch.save(model.state_dict(), "model.pt")
model.load_state_dict(torch.load("model.pt", weights_only=True))

Use the same ToTensor transform on the official test split after all choices are frozen. Scores depend on the run.`,
    mistake:'Selecting an epoch on the official test set makes the reported score depend on test labels.',
    criteria:{split:'Use ToTensor and a seeded validation split drawn only from training.',model:'Flatten per image and produce ten raw logits through 128 hidden units.',run:'Record three epochs of weighted loss, validation accuracy and sample predictions.',save:'Save and restore a selected state and rebuild the update unaided.'},
    exit:'Which rows influenced the checkpoint choice, and which remain unseen?',reading:'R8'
  }),
  lesson('D05.4','Debug the output layer',60,'Core','Intermediate',{
    objective:'Detect an invalid classifier even on a batch that runs successfully.',
    refresher:'Class indices start at zero. A score tensor with C columns can address indices 0 through C − 1.',
    explanation:'Check the label vocabulary against the task specification before computing loss. Then check batch size, dtype and range. A batch can omit a rare class. Passing a range check on that batch alone cannot certify the architecture.',
    example:'A four-class task with a three-column head can process labels [1, 0]. It cannot assign any probability to class 3.',
    prompt:'Run the deliberately broken Linear(128,8) head. Predict which FashionMNIST labels can fail and explain why a successful batch could still be wrong. Repair it, add assertions, retest both cases and write a short postmortem.',
    starter:debug,
    hints:['What is the largest legal column index?','Test an all-low batch and another containing the highest class. Check width against a constant from the task.'],
    solution:`Eight scores cover only indices 0–7. Labels 8 and 9 are out of bounds. Even for lower labels the softmax denominator omits two classes. Replace the head before creating the optimizer and recompute logits.

model[-1] = nn.Linear(128,10)
for y in (torch.tensor([0,1,2,3]), labels):
    z = model(images)
    assert z.shape == (len(y),10)
    assert y.dtype == torch.long and y.ndim == 1
    assert ((0 <= y) & (y < 10)).all()
    print(nn.CrossEntropyLoss()(z,y).item())`,
    mistake:'Clipping labels to seven silently changes the classification task.',
    criteria:{failure:'Identify both failing indices and explain the range.',silent:'Explain why a low-label batch can mask the defect.',repair:'Repair the layer and recompute outputs.',checks:'Assert shape and label type and test both batches.'},
    exit:'Why can a head with eleven outputs also pass the loss call?',reading:'R7'
  }),
  lesson('D05.5','Early stopping',50,'Extension','Advanced',{
    objective:'Choose a learning rate and stopping epoch without using test labels.',
    refresher:'The learning rate scales each update. Large steps can overshoot. Small steps may need more epochs. Early stopping limits fitting once validation performance stalls.',
    explanation:'Use a fixed maximum epoch count and patience measured in consecutive non-improvements. Track validation loss because it responds to confidence even when accuracy stays flat. Save independent weights on improvement. Repeatedly consulting test results turns the test set into another tuning set.',
    example:'For losses [0.8, 0.6, 0.7, 0.65] and patience two, stop after epoch four and restore epoch two. The last loss improved over epoch three but missed the best.',
    prompt:'Implement patience three for validation loss. Compare Adam rates 1e−4, 1e−3 and 1e−2 under matched conditions. Tabulate rate, seed, best epoch, minimum loss and stopping epoch. Explain test leakage. Defer the sweep if the core build needs more time.',
    starter:stopping,
    hints:['Which state must reset between rates and which split must stay fixed?','Reset the failure counter only on a new minimum. Deep-copy weights so later updates cannot overwrite the minimum.'],
    solution:`For each rate reset torch.manual_seed(42), rebuild the D05.3 network and Adam with that rate, and reuse the same split and batch order. Start best = float("inf") and stale = 0. After each training epoch compute mean validation cross-entropy under eval and no_grad, weighted by batch size. Insert this block inside the epoch loop, with copy imported.

if val_loss < best:
    best, best_epoch, stale = val_loss, epoch, 0
    state = copy.deepcopy(model.state_dict())
else:
    stale += 1
    if stale >= 3:
        break

Restore state after the loop and record (rate, 42, best_epoch, best, epoch). Select the row with minimum best, then evaluate that checkpoint once on test. Picking the best test score instead rewards chance agreement with those test labels.`,
    mistake:'A shallow state dictionary still points at changing tensors.',
    criteria:{design:'Match initialization, split, batch order and epoch cap across all three rates.',stop:'Count consecutive misses and reset on improvement.',restore:'Snapshot and restore the best weights.',report:'Report observed rows and justify validation-only selection.'},
    exit:'Does a tie reset patience under your rule?',reading:'R8'
  })
]
