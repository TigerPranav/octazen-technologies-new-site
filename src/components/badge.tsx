export default function Badge({ number, text }: { number: number, text: string }) {
  return (
    <div className="flex items-center h-8 text-black text-xs md:text-sm bg-muted w-fit rounded-full mx-auto">
      <div className="h-8 w-8 flex items-center justify-center bg-black/10 rounded-full font-medium text-sm">{number}</div>
      <div className="uppercase tracking-wider py-2 px-4 w-fit">{text}</div>
    </div>
  )
}