// A paper is permanent once started. Its version keeps old answers paired with the same prompts.
export function validMini(value){
  return value && Number.isSafeInteger(value.deadline) && value.deadline>0 &&
    typeof value.submitted==='boolean' && Array.isArray(value.answers) &&
    value.answers.length===3 && value.answers.every(a=>typeof a==='string')
}
