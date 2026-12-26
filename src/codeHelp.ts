// Small offline catalogue. Suggestions never inspect another file or a previous attempt.
const signatures:Record<string,string>={
  print:'print(*objects, sep=" ", end="\\n")',range:'range(start, stop, step) · stop is excluded',
  enumerate:'enumerate(iterable, start=0)',zip:'zip(*iterables, strict=False)',len:'len(object)',
  sorted:'sorted(iterable, key=None, reverse=False)',sum:'sum(iterable, start=0)',
  'np.array':'np.array(object, dtype=None)', 'np.arange':'np.arange(start, stop, step)',
  'np.mean':'np.mean(a, axis=None, keepdims=False)', 'np.zeros':'np.zeros(shape, dtype=float)',
  'np.reshape':'np.reshape(a, shape)', 'np.argmax':'np.argmax(a, axis=None)',
  'torch.tensor':'torch.tensor(data, dtype=None, device=None, requires_grad=False)',
  'torch.randn':'torch.randn(*size)', 'torch.softmax':'torch.softmax(input, dim)',
  'torch.stack':'torch.stack(tensors, dim=0)', 'torch.cat':'torch.cat(tensors, dim=0)',
  'nn.Linear':'nn.Linear(in_features, out_features, bias=True)',
  'nn.Conv2d':'nn.Conv2d(in_channels, out_channels, kernel_size, stride=1, padding=0)',
  'nn.CrossEntropyLoss':'nn.CrossEntropyLoss(weight=None, reduction="mean") · takes logits',
  'train_test_split':'train_test_split(*arrays, test_size=None, random_state=None, stratify=None)',
  'pd.read_csv':'pd.read_csv(filepath_or_buffer, sep=",", header="infer")'
}
export function suggestions(text:string,position:number){
 const left=text.slice(0,position)
 const prefix=left.match(/[A-Za-z_]\w*(?:\.\w*)?$/)?.[0]??''
 const local=left.slice(-5000).match(/\b[A-Za-z_]\w{2,}\b/g)??[]
 const names=Array.from(new Set([...Object.keys(signatures),...local])).filter(x=>x.startsWith(prefix)&&x!==prefix).slice(0,8)
 const call=left.match(/([\w.]+)\([^()\n]*$/)?.[1]
 return {prefix,names,signature:call&&Object.hasOwn(signatures,call)?signatures[call]:''}
}
