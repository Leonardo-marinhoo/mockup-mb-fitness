interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  variant?: 'full' | 'icon'
}

const sizes = {
  sm: { width: 100, height: 32, fontSize: 13, iconSize: 28 },
  md: { width: 130, height: 40, fontSize: 16, iconSize: 36 },
  lg: { width: 180, height: 56, fontSize: 22, iconSize: 50 },
}

export default function Logo({ size = 'md', variant = 'full' }: LogoProps) {
  const s = sizes[size]

  if (variant === 'icon') {
    return (
      <svg width={s.iconSize} height={s.iconSize} viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="50" height="50" rx="12" fill="#22c55e" />
        <text x="8" y="35" fontFamily="Inter, system-ui, sans-serif" fontWeight="900" fontSize="26" fill="white" letterSpacing="-1">MB</text>
      </svg>
    )
  }

  return (
    <svg width={s.width} height={s.height} viewBox="0 0 130 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Icon block */}
      <rect width="38" height="38" rx="9" fill="#22c55e" />
      <text x="5" y="27" fontFamily="Inter, system-ui, sans-serif" fontWeight="900" fontSize="20" fill="white" letterSpacing="-1">MB</text>

      {/* Text: FITNESS */}
      <text x="46" y="16" fontFamily="Inter, system-ui, sans-serif" fontWeight="800" fontSize="14" fill="#ffffff" letterSpacing="0.5">MB Fitness</text>
      <text x="46" y="30" fontFamily="Inter, system-ui, sans-serif" fontWeight="400" fontSize="9" fill="#22c55e" letterSpacing="2">PERFORMANCE</text>
    </svg>
  )
}
