export default function MessageCard({ name, text }: { name: string; text: string }) {
  return <blockquote className="msg"><p>{text}</p><b>— {name}</b></blockquote>
}
