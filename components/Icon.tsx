import type { ReactNode, SVGProps } from 'react';

export type IconName =
  | 'bot'
  | 'box'
  | 'check'
  | 'cloud'
  | 'code'
  | 'coffee'
  | 'discord'
  | 'github'
  | 'mail'
  | 'moon'
  | 'pickaxe'
  | 'plug'
  | 'puzzle'
  | 'server'
  | 'spark'
  | 'terminal';

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
}

export default function Icon({ name, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {paths[name]}
    </svg>
  );
}

const paths: Record<IconName, ReactNode> = {
  bot: (
    <>
      <rect x="5" y="8" width="14" height="11" rx="3" />
      <path d="M12 4v4" />
      <path d="M9 14h.01M15 14h.01" />
      <path d="M9.5 18h5" />
    </>
  ),
  box: (
    <>
      <path d="M21 8.5 12 3 3 8.5l9 5.5 9-5.5Z" />
      <path d="M3 8.5V16l9 5 9-5V8.5" />
      <path d="M12 14v7" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  cloud: (
    <>
      <path d="M17.5 18H8a5 5 0 1 1 .9-9.92A6.5 6.5 0 0 1 21 11.5 3.5 3.5 0 0 1 17.5 18Z" />
    </>
  ),
  code: (
    <>
      <path d="m9 18-6-6 6-6" />
      <path d="m15 6 6 6-6 6" />
    </>
  ),
  coffee: (
    <>
      <path d="M4 8h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z" />
      <path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16" />
      <path d="M7 4v1M11 3v2M15 4v1" />
    </>
  ),
  discord: (
    <>
      <path d="M8 17c-2.6-.8-4-2.2-4-2.2.4-4.9 2.4-7.8 2.4-7.8A9.4 9.4 0 0 1 10 6l.4.8a10.5 10.5 0 0 1 3.2 0L14 6a9.4 9.4 0 0 1 3.6 1S19.6 9.9 20 14.8c0 0-1.4 1.4-4 2.2l-.9-1.4c.8-.2 1.5-.6 2.1-1.1A11 11 0 0 1 6.8 14.5c.6.5 1.3.9 2.1 1.1L8 17Z" />
      <path d="M9.5 12.5h.01M14.5 12.5h.01" />
    </>
  ),
  github: (
    <>
      <path d="M9 19c-4 1.2-4-2-5.6-2.4" />
      <path d="M15 22v-3.5c0-1 .1-1.8-.5-2.5 2-.2 4.1-1 4.1-4.5a3.5 3.5 0 0 0-1-2.5 3.2 3.2 0 0 0-.1-2.5s-.8-.2-2.5 1a8.4 8.4 0 0 0-4.5 0c-1.7-1.2-2.5-1-2.5-1a3.2 3.2 0 0 0-.1 2.5 3.5 3.5 0 0 0-1 2.5c0 3.5 2.1 4.3 4.1 4.5-.3.3-.5.8-.5 1.5V22" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  moon: <path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 7 7 0 1 0 20 15.5Z" />,
  pickaxe: (
    <>
      <path d="M14 5c2.5.2 4.3 1.4 6 3.2" />
      <path d="M13 6 4 15l5 5 9-9" />
      <path d="m3 16 5 5" />
    </>
  ),
  plug: (
    <>
      <path d="M12 22v-5" />
      <path d="M9 8V2M15 8V2" />
      <path d="M7 8h10v4a5 5 0 0 1-10 0V8Z" />
    </>
  ),
  puzzle: (
    <>
      <path d="M9 3h6v4a2 2 0 1 0 0 4v10H9v-4a2 2 0 1 1 0-4V3Z" />
      <path d="M9 7H5a2 2 0 0 0-2 2v4h4" />
    </>
  ),
  server: (
    <>
      <rect x="4" y="4" width="16" height="6" rx="2" />
      <rect x="4" y="14" width="16" height="6" rx="2" />
      <path d="M8 7h.01M8 17h.01M12 7h4M12 17h4" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3 10 10l-7 2 7 2 2 7 2-7 7-2-7-2-2-7Z" />
    </>
  ),
  terminal: (
    <>
      <path d="m4 7 5 5-5 5" />
      <path d="M12 17h8" />
    </>
  ),
};
