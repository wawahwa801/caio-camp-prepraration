import {useState} from 'react'
import {Check,Lab,Slider} from './Tools'
import type {DemoControls} from '../TeachingBlocks'
import sample from './delivery.py?raw'

export function Metrics(){
 const [last,set]=useState(1)
 const sum=4+(3-last)**2
 return <><h3>How late was the delivery?</h3>
 <p>Start with one constant prediction in minutes. Moving it up hurts observations below it and helps those above. For absolute error, a median puts at most half the observations strictly on either side. For squared error, set the slope to zero. Twice the sum of prediction minus truth vanishes at the mean.</p>
 <p>Actual minutes are [1, 2, 3]. Predictions are [3, 2, 1]. Subtract prediction from actual to get [−2, 0, 2]. Here positive means late. D02 reverses the sign for differentiation. Absolute and squared errors stay the same.</p>
 <p><b>How large are the misses?</b> Average 2, 0 and 2 for MAE = 4/3 minutes. Average 4, 0 and 4 for MSE = 8/3 minutes². Take the square root to return to minutes. RMSE ≈ 1.633 minutes.</p>
 <p><b>Did we beat a constant?</b> Predicting the observed mean of 2 gives squared errors 1, 0 and 1. Our model spent 8 units of squared error against that baseline’s 2. So R² = 1 − 8/2 = −3. A negative score means the constant did better on these rows.</p>
 <Slider name="Last prediction in minutes" value={last} min={1} max={20} set={set}/>
 <p>MAE {((2+Math.abs(3-last))/3).toFixed(3)} min · MSE {(sum/3).toFixed(3)} min² · RMSE {Math.sqrt(sum/3).toFixed(3)} min · R² {1-sum/2}</p>
 <Check ask="Change the last prediction from 3 to 13. Which loss grows fastest? What happens to R² on a constant target?">The additional absolute error is 10 and the squared error rises by 100. A constant target gives zero in the denominator. Report R² as undefined here and use MAE instead.</Check></>
}
export function Audit(){
 return <><h3>Forward chaining for time-series validation</h3>
 <p>At dispatch you know distance and district. A signature timestamp may predict duration almost perfectly because it comes from the future. Remove it. Sort by day. For 60 days reserve days 49–60 for an audit. Train on 1–12, validate on 13–24, then expand training by 12 days twice. Unlike forward chaining in D07, this procedure moves the training cutoff through time.</p>
 <p>Fit the imputer, scaler and category vocabulary anew inside each training fold. Even a training row’s own target must be excluded from any target encoding used to predict that row. Use past-only summaries. For right-skewed times try log(1 + minutes), invert with exp(z) − 1 and compare errors in minutes. Inverting an average log can underestimate the arithmetic mean.</p>
 <p>A grid tries four chosen depths. A seeded random search samples four from a larger list. Each costs 4 × 3 = 12 fits. Add three linear fits, one audit fit and a final refit for 29. Reporting the best tuning score rewards lucky noise. Use the untouched audit once, then refit for delivery. Revisit D03.3 and D26.6.</p>
 <Check ask="Plot actual minus predicted minutes against the prediction. The residuals rise with predicted time. Hill deliveries cluster above zero. Identify two explanations and one controlled change.">Long journeys may be underestimated. Hills may add delay or simply have longer routes. Compare districts at matched distances, then test a distance-by-hill interaction on the same chronological folds.</Check></>
}
export function Delivery({controls}:{controls:DemoControls}){
 return <><h3>Alternative rehearsal · predict delivery minutes</h3>
 <p>Use this 270-minute untimed route in place of one sensor practice session. The original timed paper and grades stay separate. Spend 35 minutes inspecting, 55 on a baseline, 75 on models, 70 on residuals and 35 on delivery.</p>
 <p>Every run creates deterministic synthetic train.csv (60 dated trips), test.csv (8 future trips) and sample_submission.csv. Read them with pandas. ID is a key, day orders the rows, km has missing distances, district includes a new port category at test time. Exclude signed_after_minutes, recorded after arrival. Predict minutes. No real customer data is used.</p>
 <p>First copy the template and fill minutes with the training median. Write submission.csv with index=False and download it before tuning. Keep the header ID,minutes and T1 through T8 exactly once in order. The validator accepts finite trip times from 5 to 90 minutes. It catches binary labels and typical unit mistakes. Verify the unit yourself as well.</p>
 <p>Use the expanding folds from D09. Here residual means actual minus predicted minutes. A positive residual means a late arrival. Compare the linear and tree pipelines on the same folds. Run both searches and plot residuals against prediction, day and district. Explain the worst miss.</p>
 <p>Save the chosen pipeline. Reload it and compare predictions before scoring the final CSV. The local scorer reports only aggregate error. Tuning from repeated checks would turn the final set into validation data.</p>
 <Lab id="delivery" controls={controls} sample={sample}/>
 <Check ask="Record the baseline, selected settings, fit count, largest miss and a justified next experiment. Would you promise a fixed arrival time in the new district?">A valid report gives errors in minutes on identical splits. Check whether the worst row has missing distance before blaming the model. Test a missingness indicator if such rows show consistent errors. Unknown district effects need fresh data or a wider delivery window.</Check></>
}
