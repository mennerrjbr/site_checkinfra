import { company } from "../content/site.ts"

type LogoProps = {
  loading?: "eager" | "lazy"
}

export function Logo({ loading }: LogoProps) {
  return (
    <img
      src="/brand/logo.png"
      alt={company.wordmark}
      width={1815}
      height={283}
      decoding="async"
      loading={loading}
    />
  )
}
