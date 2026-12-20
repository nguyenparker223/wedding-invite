export default function ColorSwatch({ name, hex }: { name: string; hex: string }) {
  return <div className="swatch"><i style={{ background: hex }} /><span>{name}</span></div>
}
