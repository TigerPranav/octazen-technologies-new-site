export default function Card({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={`rounded-2xl text-base h-full bg-secondary p-6 md:p-8 flex flex-col items-start justify-start text-start gap-3 md:gap-4 ${className}`}>
      {children}
    </div>
  )
}