import Dompurify from "dompurify"

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  body: string
}

function RichTextRender({ body, className }: Props) {
  const sanitizedContent = Dompurify.sanitize(body)
  return (
    <div
      dangerouslySetInnerHTML={{ __html: sanitizedContent }}
      className={className}
    />
  )
}

export default RichTextRender
