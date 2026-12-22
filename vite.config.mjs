// Cache stable course data and dependencies across UI-only changes.
export default ({isSsrBuild})=>isSsrBuild?{}:({
 build:{rollupOptions:{output:{manualChunks(id){
  if(id.includes('/node_modules/katex/'))return 'math'
  if(id.includes('/node_modules/react-dom/'))return 'react-dom'
  if(/\/curriculum\/(reasoning|transfer|readiness|mastery)\.json$/.test(id))return "guided"
  if(/\/curriculum\/(inventory|partitions|demos)\.json$/.test(id))return 'chapters'
  if(/\/curriculum\/(scheduled|\w*[Pp]ractice)\.ts$/.test(id))return 'exercises'
 }}}}
})
