import type {Problem} from './contracts'

// Keep the original source label, question IDs and timed rosters intact.
export const campPriority:Partial<Record<string,Problem['priority']>>={
  'D02.P7':'Core','D04.P4':'Core','D04.P6':'Core','D06.P2':'Core','D06.P3':'Core',
  'D09.P5':'Core','D10.P7':'Core','D14.P9':'Core','D20.P3':'Core','D21.P8':'Core',
  'D14.P7':'Core','D15.P4':'Core','D20.P4':'Core','D21.P5':'Core','D24.P2':'Priority',
  'D03.3':'Core','D05.5':'Core','D07.3':'Core','D08.3':'Core',
  'D17.5':'Core','D22.5':'Core','D26.6':'Core',
  'D12.5':'Priority','D19.5':'Priority','D23.5':'Priority'
}

export const practicalEvidence:Record<string,string>={
  'D12.5':'Read the exported CSV back. Record the file name, expected and actual row counts, ordered ID match and allowed labels. Check for missing predictions.',
  'D19.5':'Name the final report, run and saved pipeline. Record the split, seed and label mapping. Reload in a clean session and compare predictions on two fixed inputs.',
  'D23.5':'Name the backup artifact. Record the reload command, verification result and elapsed time to regenerate the submission. Check the recovered labels and row order.'
}

export const shortRoutes:Record<string,[string,string]>={
  D14:['EM bound','Try two component contributions 0.2 and 0.6. Their sum is 0.8. Divide each by its share of that total, 0.25 and 0.75. Both ratios are 0.8, so their weighted log average equals log(0.8). Equal shares instead give the average of log(0.4) and log(1.2), which is smaller. Concavity makes this a lower bound. The E-step picks shares that make the bound tight.'],
  D15:['Bellman contraction','Two forecasts differ by at most 10 points in every state. With the same rewards and discount 0.9, even the largest expected difference after one backup is at most 9. Taking the best action cannot increase that maximum gap. Repeat once to get 8.1. What fails at discount 1? The bound no longer guarantees shrinkage.'],
  D16:['Network capacity','Compare two hidden widths on the same split, seed, optimizer, learning rate and training budget. Suppose width 8 gives train/validation accuracy 86/83% and width 64 gives 98/80%. The larger model fits training data better but loses three validation points. Prefer width 8 for now. A second seed could change this conclusion.'],
  D18:['Word representations','With vocabulary [cat, kitten, rain], the first two one-hot vectors have dot product zero. Try dense vectors (1, 0) and (0.8, 0.6). Both have length 1, so cosine similarity is 0.8. A learned representation can reflect shared contexts. Check a rare word before assuming that similarity transfers.'],
  D24:['Small-data choice','For 300 labelled support requests, compare TF-IDF plus logistic regression against a frozen encoder plus a linear classifier on identical grouped folds. Suppose macro F1 is 0.76 versus 0.77 but latency is 4 ms versus 90 ms. Under a 20 ms limit choose the sparse model. Reconsider if latency changes and the gain survives repeated splits.']
}
