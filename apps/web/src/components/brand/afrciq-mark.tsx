interface AfrciqMarkProps {
  readonly size?: number;
  readonly variant?: 'forest' | 'terracotta' | 'light';
}

export function AfrciqMark({ size = 34, variant = 'forest' }: AfrciqMarkProps) {
  const bgFill =
    variant === 'terracotta' ? '#E05A2B' : variant === 'light' ? '#FAF6F0' : '#14332B';
  const letterFill = variant === 'light' ? '#14332B' : '#FAF6F0';
  const apexFill = variant === 'terracotta' ? '#F4B942' : '#E05A2B';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill={bgFill} />
      <path
        d="M19 46L30.2 18H34.4L45.6 46H40.1L37.4 39H27.1L24.4 46H19ZM28.9 34.4H35.6L32.3 25.4L28.9 34.4Z"
        fill={letterFill}
      />
      <path d="M40 16H48V24L40 16Z" fill={apexFill} />
    </svg>
  );
}
