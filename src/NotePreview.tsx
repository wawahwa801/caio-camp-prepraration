import Markdown from 'react-markdown'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'

export default function NotePreview({text,values}:{text:string;values:Map<string,string>}){
  return <div className="note-preview">
    <Markdown skipHtml remarkPlugins={[remarkMath]}
      rehypePlugins={[[rehypeKatex,{output:'mathml',trust:false,maxExpand:300,maxSize:20}]]}
      urlTransform={(url,property)=>{
        if(property==='src'&&/^attachment:[0-9a-f]{64}$/.test(url)){
          const data=values.get('v1/image/'+url.slice(11))??''
          if(/^data:image\/(png|jpeg|webp);base64,/.test(data)) return data
        }
        return property==='href'&&/^https?:\/\//i.test(url)?url:undefined
      }}
      components={{
        img:({src,alt})=>src?<img loading="lazy" src={src} alt={alt}/>:<em>{alt||'Image unavailable'}</em>,
        a:({href,children})=>href?<a href={href} target="_blank" rel="noreferrer">{children}</a>:<span>{children}</span>
      }}>{text}</Markdown>
  </div>
}
