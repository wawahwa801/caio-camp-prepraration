import type {Problem,Attempt,Grade,Run,Backup} from './contracts'

export const problem:Problem = {
  id:'sample.shape', type:'calculation', sourceLabel:'Priority', priority:'Priority', minutes:35,
  difficulty:'Introductory', prompt:'Sample only. Map 12 rows of 6 features to 4 outputs. Count weights and biases.', answerSchema:{shape:'text',weights:'number',biases:'number'},
  hints:['Each sample gets one output vector.'],solutionId:'sample.shape.v1',runtime:'none',
  rubric:[{id:'shape',criterion:'Preserve the batch dimension and give the output width.',max:1},
    {id:'count',criterion:'Count both parameter groups.',max:1}]
}
export const attempt:Attempt = {id:'sample',problemId:problem.id,response:{shape:'12 × 4',weights:'24',biases:'4'},assisted:false,submittedAt:'2000-01-01T00:00:00Z'}
export const grade:Grade = {attemptId:attempt.id,rubricVersion:1,max:2,credit:{shape:1,count:1}}
export const run:Run = {id:'demo',projectId:'D05.2',codeVersion:'demo-1',datasetVersion:'toy-1',seed:42,split:'80/20',parameters:{epochs:1},metric:{name:'accuracy',direction:'max',value:0.6,baseline:0.5},artifacts:[]}
// SHA-256 of the two UTF-8 bytes {}
export const backup:Backup = {schema:1,revision:'demo',parents:[],bytes:2,sha256:'44136fa355b3678a1146ad16f7e8649e94fb4fc21fe77e8310c060f61caaff8a'}
