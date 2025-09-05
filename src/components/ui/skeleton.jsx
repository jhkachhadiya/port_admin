import { cn } from "@/lib/utils"

function Skeleton({
  className,
  ...props
} = {cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  )
}

export { Skeleton }
