// These are separate from the assessed bank. Keep the alternatives plausible
// and explain the tempting error even when the learner picked correctly.
type Check={anchor:string;question:string;options:[string,string];correct:0|1;reason:string}
export const recall:Record<string,Check>={
  D01:{
    anchor:'D01-1',question:'A valid packing uses eight boxes. A capacity argument rules out six or fewer. What can you certify?',
    options:['Eight is optimal','The minimum is seven or eight'],correct:1,
    reason:'The packing supplies an upper bound of eight. The lower bound is seven. Construct a seven-box packing or prove seven impossible to close the gap.'
  },
  D02:{
    anchor:'D02-1',question:'For a linear prediction wx + b, prediction minus target is 3 and the input is −2. What is the slope of half the squared error with respect to the weight?',
    options:['−6','−12'],correct:0,
    reason:'The half cancels the factor of two from differentiating the square. Multiply the residual by the input to get 3 × (−2) = −6. Without the half, the slope would be −12.'
  },
  D03:{
    anchor:'D03-1',question:'A positive point has score 0.6. Double both the weights and the bias. Which quantity changes?',
    options:['Its geometric distance to the plane','Its hinge loss'],correct:1,
    reason:'The distance divides the score by the weight norm, so both factors of two cancel. The hinge loss falls from max(0, 1 − 0.6) = 0.4 to max(0, 1 − 1.2) = 0.'
  },
  D04:{
    anchor:'D04-2',question:'Prior odds for A against B are 1 to 3. A clue is six times as likely under A as under B. What is the posterior probability of A?',
    options:['2/3','6/7'],correct:0,
    reason:'Multiply the prior odds by six to obtain 6 to 3, then normalize to 6/9. The answer 6/7 would require equal prior odds.'
  },
  D05:{
    anchor:'D05-1',question:'A loader returns a final batch of three grayscale images, each 28 × 28. Which reshape preserves a separate example on each row?',
    options:['x.reshape(8, -1)','x.reshape(x.shape[0], -1)'],correct:1,
    reason:'The actual batch gives three rows of 784 pixels. A fixed eight also divides the 2,352 values, so the reshape can silently produce eight rows of 294 and break the label pairing.'
  },
  D06:{
    anchor:'D06-1',question:'The training fold contains 2, 4 and one missing value. The validation fold contains 99. Which mean should fill the training gap?',
    options:['3','35'],correct:0,
    reason:'Fit on the two observed training values, giving (2 + 4)/2 = 3. Including 99 gives 35 and lets a held-out observation change the fitted pipeline.'
  },
  D07:{
    anchor:'D07-2',question:'The variable x appears twice in Knows(x, x). Which fact can match it if Jo and Li are distinct constants?',
    options:['Knows(Jo, Li)','Knows(Li, Li)'],correct:1,
    reason:'The first position fixes a substitution. Applying x = Li to both positions gives Knows(Li, Li). The other fact would require two values for one variable.'
  },
  D08:{
    anchor:'D08-2',question:'MAX can already guarantee 6. Its other child is MIN, whose first leaf pays 4. Can the remaining leaves change the best value at MAX?',
    options:['No, the child is worth at most 4','Yes, an unseen 10 could win'],correct:0,
    reason:'MIN can always choose 4. Further leaves can lower that value but cannot raise it above 6. If the first leaf paid 7 instead, you would need to keep looking.'
  },
  D09:{
    anchor:'D09-1',question:'A detector finds 12 of 15 positives and flags eight negatives. A stricter threshold removes four false alarms and three true hits. What happens?',
    options:['Precision and recall both rise','Precision rises and recall falls'],correct:1,
    reason:'Precision goes from 12/20 to 9/13, about 69%. Recall goes from 12/15 to 9/15. The number of actual positives remains 15.'
  },
  D10:{
    anchor:'D10-2',question:'A shared activation feeds two branches. Their contributions to its gradient are +5 and −3. Which derivative goes back through that activation?',
    options:['2','−15'],correct:0,
    reason:'Add contributions from parallel paths to get 5 − 3 = 2. Multiply local derivatives along a single path. The two branches are parallel.'
  },
  D11:{
    anchor:'D11-1',question:'A batch is split into pieces of six rows and two rows. Each piece returns a mean loss. Which weights reproduce the eight-row mean?',
    options:['1/2 and 1/2','3/4 and 1/4'],correct:1,
    reason:'Each row should contribute 1/8. Multiplying by 6/8 and 2/8 cancels the two different averaging denominators. Equal weights would give each row in the smaller piece three times as much influence.'
  },
  D12:{
    anchor:'D12-2',question:'The required order is K, M. The model returned (M, 0.8) and (K, 0.3). What scores should the exported rows contain?',
    options:['0.3 then 0.8','0.8 then 0.3'],correct:0,
    reason:'Match predictions to the required IDs before writing rows. K keeps 0.3 and M keeps 0.8. Replacing just the ID column would silently swap both predictions.'
  },
  D13:{
    anchor:'D13-1',question:'At noon you predict a delivery time. A previous trip started at 11:30 and finished at 12:10. Can its duration enter the driver’s historical mean?',
    options:['Yes, the trip started earlier','No, the outcome was still unknown'],correct:1,
    reason:'Use an outcome only after it became available. At noon the trip was in progress. Filtering by start time alone would leak ten minutes of future information.'
  },
  D14:{
    anchor:'D14-2',question:'Two observations, 2 and 10, have responsibilities 0.75 and 0.25 for one component. What is its updated mean?',
    options:['6','4'],correct:1,
    reason:'The weighted sum is 0.75 × 2 + 0.25 × 10 = 4. Divide by the total responsibility of 1. A mean of 6 would give both points equal influence.'
  },
  D15:{
    anchor:'D15-1',question:'Take 4 now or 6 after one step, with no other rewards. At which discount are the choices equally valuable?',
    options:['2/3','1/3'],correct:0,
    reason:'The delayed return is 6 times the discount. Setting this equal to 4 gives 4/6. At a discount of 1/3, waiting is worth only 2.'
  },
  D16:{
    anchor:'D16-2',question:'A centered difference for ReLU at zero gives 0.5. Your implementation returns 0 there. What is the next useful check?',
    options:['Test away from zero on both sides','Keep halving the step at zero'],correct:0,
    reason:'The centered difference at zero is (h − 0)/(2h) for every positive h. The two one-sided slopes differ. Check at −1 and 1 with a step below 1 to test the smooth pieces.'
  },
  D17:{
    anchor:'D17-1',question:'A standard 3 × 3 convolution takes two input channels to four output channels with one bias per output channel. How many parameters are learned?',
    options:['22','76'],correct:1,
    reason:'Each output channel has 3 × 3 × 2 weights and one bias. Four filters give 4 × 19 = 76. Sharing applies across image positions, while each output channel learns its own filter.'
  },
  D18:{
    anchor:'D18-2',question:'Two equally scored tokens carry values 3 and 9. The second token is padding. What should the attention output be?',
    options:['3','6'],correct:0,
    reason:'Exclude padding before normalizing. The only valid token receives weight 1. Averaging to 6 would give the padding token half the weight.'
  },
  D19:{
    anchor:'D19-2',question:'A model scores 85% on 100 originals and 80% on their corrupted copies. Must exactly five formerly correct predictions have failed?',
    options:['Yes, the gap is five points','No, some original errors may have improved'],correct:1,
    reason:'Eight new errors and three recovered predictions also give a net drop of five. Match by source ID and count both directions of change.'
  },
  D20:{
    anchor:'D20-1',question:'Each of five fixed candidates has failure probability at most 0.01. Without assuming independence, what upper bound follows for at least one failure?',
    options:['0.05','0.01'],correct:0,
    reason:'Add the five individual bounds. Disjoint failure events can reach 0.05. A bound for a single candidate need not cover the candidate chosen after comparison.'
  },
  D21:{
    anchor:'D21-2',question:'Three mutually exclusive hidden paths have posterior masses 0.30, 0.25 and 0.45. The first two end in A and the last in B. Which final state is more likely?',
    options:['B','A'],correct:1,
    reason:'Sum all paths ending in A to get 0.55. The single most likely path ends in B with mass 0.45. Maximizing over paths answers a different question.'
  },
  D22:{
    anchor:'D22-1',question:'A grid now allows diagonal steps costing 1. Is Manhattan distance still a guaranteed lower bound?',
    options:['No, a diagonal can cost 1 instead of 2','Yes, the destination is unchanged'],correct:0,
    reason:'From (0, 0) to (1, 1) the estimate is 2 and one legal diagonal costs 1. For unit steps in eight directions, the larger coordinate gap is a lower bound.'
  },
  D23:{
    anchor:'D23-2',question:'Site A has 90 rows and a mean absolute error of 1. Site B has ten rows and a mean absolute error of 5. What is the error per row across both sites?',
    options:['1.4','3'],correct:0,
    reason:'The total absolute error is 90 × 1 + 10 × 5 = 140. Divide by 100 rows. Taking 3 gives equal weight to sites, which is a different evaluation goal.'
  },
  D24:{
    anchor:'D24-2',question:'A reader has rated two books, with prediction errors 1 and −3. Three other ratings are missing. What is the mean squared error on observed ratings?',
    options:['2','5'],correct:1,
    reason:'Square and sum to get 10, then divide by the two observations. Dividing by five silently treats the missing entries as perfect predictions.'
  },
  D25:{
    anchor:'D25-1',question:'A recurring sign error cost six marks and you expect to recover half. A missing export cost four and you can recover all four. With equal time, which repair comes first?',
    options:['The export','The sign error'],correct:0,
    reason:'The expected gains are four and three marks respectively. If only half the export marks were recoverable, the ranking would reverse.'
  },
  D26:{
    anchor:'D26-2',question:'A proof claims that a positive product implies both factors are positive. Which test actually challenges the implication?',
    options:['2 times 3','−2 times −3'],correct:1,
    reason:'Both products equal 6. The negative pair satisfies the premise and breaks the conclusion. One counterexample refutes the claim for arbitrary real factors.'
  },
  D27:{
    anchor:'D27-2',question:'A fallback file has the expected row count and IDs. Its two class names were loaded in reverse order. What is the fastest useful check?',
    options:['Count the rows again','Decode a known case using the saved class order'],correct:1,
    reason:'A valid shape can hide a swapped meaning. Check a known input with a non-tied prediction, compare its decoded label with the saved result and verify the mapping before export.'
  }
}
