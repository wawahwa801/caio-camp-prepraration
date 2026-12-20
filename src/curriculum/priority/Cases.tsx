import {Check} from '../stage/Tools'

type Scenario = {
 id:number; anchor:string; title:string; decision:string; evidence:string; compare:string; risk:string; change:string; answer:string
}
export const cases:Scenario[]=[
 {id:185,anchor:'D06-2',title:'Health · repeat visits',
 decision:'A clinic can offer ten reminder calls per day. At booking, decide whom to offer a call. One row is an appointment. The target is a missed visit.',
 evidence:'Use booking lead time and past attendance known at booking. The check-in timestamp reveals the outcome. A patient with four appointments can appear on both sides of a random split.',
 compare:'Compare with calling the ten longest waits. For a new-patient service, test on later first visits by unseen patients. Report missed visits captured per ten offers, before any calls are made. For returning patients use a time cutoff and only earlier history.',
 risk:'New arrivals have no attendance record. Monitor their share of offers and false alarms. Offer opt-in reminders to everyone if a targeted service would exclude them.',
 change:'A model catches eight of ten misses on repeat visits. The pilot clinic serves only first visits. Can you promise the same result?',
 answer:'No. Prior visits disappear and the population changes. Collect a prospective first-visit sample and compare the history-free rule. Even a good ranking needs a separate evaluation of whether calls help.'},
 {id:186,anchor:'D09-2',title:'Economics · a changing market',
 decision:'Choose staffing for a community market. Forecast next week’s footfall for each market from counts through Sunday and announced events.',
 evidence:'The actual weather and final sales for the forecast week arrive too late. A new transit line changes the proportion of commuters. Even the same calendar week may have a different demand distribution.',
 compare:'Carry last week forward. Train on weeks 1–8, predict 9, expand through 9 and predict 10. For truth 90 and 150 against predictions 100 and 120, MAE is (10 + 30)/2 = 20 visits.',
 risk:'Understaffing increases queues for visitors and work for staff. Monitor signed error by route after opening. Use a staffed reserve if persistent underprediction appears.',
 change:'You now forecast four weeks ahead. Can you use the actual previous week at each of the four horizons?',
 answer:'Only observations available at the forecast origin qualify. Backtest four-step blocks, compare a seasonal baseline, report MAE by horizon and revise if the post-opening segment is poorly represented.'},
 {id:187,anchor:'D20-2',title:'Education · a noisy proxy',
 decision:'Suggest a revision concept to a volunteer. One row is a pseudonymous learner–concept pair this week. Predict a missed unaided check next week.',
 evidence:'Count earlier attempts, hint use and time since practice. Exclude the next answer. Hint use can reflect curiosity or access needs. It cannot establish ability.',
 compare:'Compare to revisiting the oldest topic. Reserve later weeks and hold out learners for a new cohort. Measure the fraction of suggestions followed by a miss on a common diagnostic before revision.',
 risk:'Repeated suggestions can crowd out new topics. Let learners decline. Monitor error by access mode and suggestion frequency. A learner-selected review list is a viable alternative.',
 change:'Only clicks on “show answer” are logged. A school asks for a definitive ranking of ability. What should you do?',
 answer:'Abstain. Clicks do not measure unaided knowledge. Request consent and comparable diagnostic evidence, and keep any recommendations private and reversible.'},
 {id:188,anchor:'D17-2',title:'Vision · a new camera',
 decision:'Reuse the D17.5 failure audit to flag damaged library covers for inspection. One example is a book photograph. Predict a confirmed tear using pixels visible on arrival.',
 evidence:'Exclude the later repair sticker. A different crop of a training book can make the test deceptively easy.',
 compare:'Compare the CNN with an edge-count threshold. Hold out whole books and a camera site. Report recall at a fixed inspection budget.',
 risk:'Missed tears affect borrowers. Monitor missed damage on random manual inspections per camera. Fall back to manual triage for unfamiliar devices.',
 change:'The repair team now needs a pixel mask. Does your best image classifier meet that contract?',
 answer:'No. Obtain annotated masks and compare with a simple threshold mask on unseen books. Report intersection over union, define the empty-mask convention and inspect thin tears before deployment.'},
 {id:189,anchor:'D18-2',title:'Language · unanswered searches',
 decision:'Use D18.1 document weights to route a query to a help article. A row consists of the question at arrival and the articles then published. The target is a relevant article judged independently.',
 evidence:'A final staff reply is unavailable. Fit document frequencies on the frozen collection and group paraphrases of a ticket together.',
 compare:'Compare exact phrase matching with cosine ranking on later tickets. Measure recall at three for answerable queries and separately count wrong suggestions on unanswerable ones.',
 risk:'A misleading answer can delay support, particularly in a new language. Track unanswered rates by language and offer a staff handoff.',
 change:'A new collection contains no correct article for half the queries. What changes?',
 answer:'Allow abstention. Set a threshold on validation queries including negatives. On a separate set report coverage and error among answered queries alongside recall. Retain human routing if confident errors persist.'},
 {id:191,anchor:'D22-1',title:'Game play · a shorter clock',
 decision:'From a legal board and remaining time choose a move. One row is a turn and the target is eventual game utility. Start from the D22.2 cutoff evaluation.',
 evidence:'Future opponent moves are unknown. Positions from the same game are related, so separate whole games, openings and opponents for evaluation.',
 compare:'Compare one-ply greedy play with deeper minimax under equal time. Swap starting sides and report wins plus half the draws divided by games, including timeout losses.',
 risk:'Players face stalled games if a deep search overruns. Track tail latency and timeout rate by device. Return the best move from the last completed depth.',
 change:'The opponent is replaced by a fair die selecting outcomes worth 6 or −2. Another move guarantees 1. Which backup fits?',
 answer:'With known chance probabilities and risk-neutral utility, expectimax gives (6 − 2)/2 = 2, beating 1. A strategic opponent could force −2. Verify the rule and retest latency on the shorter clock.'},
 {id:192,anchor:'D12-1',title:'Data mining · shared identifiers',
 decision:'Prioritize duplicate catalogue entries for a librarian. One row is a candidate pair. Predict whether the entries represent the same edition from titles and publication dates.',
 evidence:'Exclude the final merge ID. Reusing a record across pairs leaks its identity. Group connected pairs as in D12.P2 before fitting.',
 compare:'Compare exact normalized titles with a similarity ranking on unseen groups. Count verified duplicates in the first 20 suggestions. Audit missed duplicates on a random sample too.',
 risk:'Incorrect merges hide editions from readers. Track reversals by language and require human confirmation. Retain the exact rule if ranking adds little.',
 change:'All previous labels came from exact title matches. Can that sample establish recall for spelling variants?',
 answer:'Abstain from a recall claim. Sample beyond the old filter and label variants independently. Evaluate candidate generation as well as ranking before expanding the service.'}
]

export function Case({item}:{item:Scenario}){
 return <>
 <p>Fictional case · Before reading the evaluation, sketch the decision, row, target and information cutoff.</p>
 <p>{item.decision}</p>
 <h3>What can you know in time?</h3><p>{item.evidence}</p>
 <h3>How would you test it?</h3><p>{item.compare}</p><p>{item.risk}</p>
 <Check ask={item.change+' Justify a baseline, split, metric, unavailable feature and a decision to deploy, revise or abstain. Defend an alternative.'}>{item.answer}</Check>
 </>
}
