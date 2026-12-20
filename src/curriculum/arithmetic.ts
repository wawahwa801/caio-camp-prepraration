// A bounded arithmetic grammar. No variable lookup or JavaScript evaluation.
export function arithmetic(input:string){
  if(!input.trim()||input.length>160)return NaN
  const tokens=input.replaceAll('−','-').replaceAll('×','*').replaceAll('÷','/')
    .match(/\d+\.?\d*|\.\d+|[a-z]+|\S/g)??[]
  let pos=0
  function take(s:string){
    if(tokens[pos]!==s)return false
    pos++
    return true
  }
  function group():number{
    if(!take('('))return NaN
    const value=sum()
    return take(')')?value:NaN
  }
  function atom():number{
    if(take('sqrt')||take('√'))return Math.sqrt(group())
    if(take('ln'))return Math.log(group())
    if(take('exp'))return Math.exp(group())
    if(take('pi')||take('π'))return Math.PI
    if(tokens[pos]==='(')return group()
    return Number(tokens[pos++])
  }
  function power():number{
    if(take('-'))return -power()
    if(take('+'))return power()
    const value=atom()
    if(!Number.isFinite(value))return NaN
    if(!take('^'))return value
    const exponent=power()
    return Number.isFinite(exponent)&&Math.abs(exponent)<=100?value**exponent:NaN
  }
  function product(){
    let value=power(),divided=false
    while(tokens[pos]==='*'||tokens[pos]==='/'){
      const divide=tokens[pos++]==='/'
      // Nested fractions need parentheses to make their grouping explicit.
      if(divide&&divided)return NaN
      divided=divide
      const next=power()
      if(!Number.isFinite(next)||(divide&&next===0))return NaN
      value=divide?value/next:value*next
    }
    return value
  }
  function sum(){
    let value=product()
    while(tokens[pos]==='+'||tokens[pos]==='-'){
      const sign=tokens[pos++]==='+'?1:-1
      value+=sign*product()
    }
    return value
  }
  const value=sum()
  return pos===tokens.length&&Number.isFinite(value)?value:NaN
}
