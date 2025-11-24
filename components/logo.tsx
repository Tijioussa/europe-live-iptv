import { Tv } from "lucide-react"

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
          <Tv className="w-6 h-6 text-white" strokeWidth={2.5} />
        </div>
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full animate-pulse" />
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-xl font-bold text-foreground">Europe Live</span>
        <span className="text-xs font-semibold text-primary tracking-wide">IPTV</span>
      </div>
    </div>
  )
}
