import {buildId} from './build-id.mjs'
// Cache stable course data and dependencies across UI-only changes.
export default ({isSsrBuild})=>isSsrBuild?{}:({
 define:{__BUILD_ID__:JSON.stringify(buildId)},
 build:{rollupOptions:{output:{manualChunks(id){
  if(id.includes('/node_modules/@lezer/')||id.includes('/node_modules/@codemirror/'))return 'editor'
  if(id.endsWith('/src/labs.json')||/\/curriculum\/(requiredCriteria|priority\/(topicChecks|syllabus-2026))\.json$/.test(id))return 'assessment-data'
  if(/\/(reviewSkills|concepts|notebookData|skills)\.ts$/.test(id))return 'study-data'
  if(id.includes('/node_modules/katex/'))return 'math'
  if(id.includes('/node_modules/react-dom/'))return 'react-dom'
  if(/\/curriculum\/(reasoning|transfer|readiness|mastery)\.json$/.test(id))return "guided"
  if(/\/curriculum\/(inventory|partitions|demos)\.json$/.test(id))return 'chapters'
  if(/\/curriculum\/(scheduled|\w*[Pp]ractice)\.ts$/.test(id))return 'exercises'
 }}}}
})
