// Route-based tests exercise one question plus the common day controls.
// Use page directly for checks spanning multiple problems.
export function current(page){
  const scope=page.locator(':not([data-step]:not(#active-problem),[data-step]:not(#active-problem) *)')
  const queries={}
  for(const method of ['getByRole','getByText','getByLabel','getByPlaceholder','locator']){
    queries[method]=(...args)=>page[method](...args).and(scope)
  }
  return queries
}
