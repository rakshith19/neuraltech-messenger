import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

function wrap(
  size: number,
  children: ReactNode,
  props: Omit<IconProps, "children" | "width" | "height" | "viewBox">,
) {
  const { className, ...rest } = props;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
      {...rest}
    >
      {children}
    </svg>
  );
}

export function DashboardIcon({
  name,
  size = 20,
  className,
  filled = false,
}: {
  name: string;
  size?: number;
  className?: string;
  filled?: boolean;
}) {
  const stroke = "currentColor";
  const sw = 1.75;
  const cn = className;

  switch (name) {
    case "dashboard":
      return wrap(
        size,
        <>
          <rect x="3" y="3" width="7" height="7" rx="1" stroke={stroke} strokeWidth={sw} />
          <rect x="14" y="3" width="7" height="7" rx="1" stroke={stroke} strokeWidth={sw} />
          <rect x="3" y="14" width="7" height="7" rx="1" stroke={stroke} strokeWidth={sw} />
          <rect x="14" y="14" width="7" height="7" rx="1" stroke={stroke} strokeWidth={sw} />
        </>,
        { className: cn },
      );
    case "description":
      return wrap(
        size,
        filled ? (
          <path
            fill={stroke}
            d="M6 2h9l5 5v15a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm8 1.5V8h4.5L14 3.5zM8 12h8v1.5H8V12zm0 3.5h8V17H8v-1.5zm0 3.5h5.5V20H8v-1z"
          />
        ) : (
          <>
            <path
              d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"
              stroke={stroke}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            <path d="M14 2v6h6M8 13h8M8 17h8M8 9h4" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
          </>
        ),
        { className: cn },
      );
    case "campaign":
      return wrap(
        size,
        <>
          <path
            d="M3 11V9a2 2 0 0 1 2-2h2M21 11V9a2 2 0 0 0-2-2h-2M7 10v4a5 5 0 0 0 10 0v-4"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
          />
          <path d="M12 19v3M8 22h8" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
        </>,
        { className: cn },
      );
    case "assessment":
      return wrap(
        size,
        <>
          <path d="M4 19V5M8 19v-6M12 19V9M16 19v-4M20 19v-9" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
        </>,
        { className: cn },
      );
    case "forum":
      return wrap(
        size,
        <>
          <path
            d="M7 8h6M7 12h4M5 4h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-4l-4 3v-3H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
        </>,
        { className: cn },
      );
    case "chat":
      return wrap(
        size,
        <>
          <path
            d="M4 5h16v10H9l-4 3v-3H4V5z"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
        </>,
        { className: cn },
      );
    case "event":
      return wrap(
        size,
        <>
          <rect x="3" y="4" width="18" height="18" rx="2" stroke={stroke} strokeWidth={sw} />
          <path d="M16 2v4M8 2v4M3 10h18" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
        </>,
        { className: cn },
      );
    case "analytics":
      return wrap(
        size,
        <>
          <path d="M4 19h16M7 16l3-4 3 3 4-6" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M17 9v7h-7" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
        </>,
        { className: cn },
      );
    case "block":
      return wrap(
        size,
        <>
          <circle cx="12" cy="12" r="9" stroke={stroke} strokeWidth={sw} />
          <path d="M6 18 18 6" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
        </>,
        { className: cn },
      );
    case "api":
      return wrap(
        size,
        <>
          <path d="M8 16 4 12l4-4M16 8l4 4-4 4M14 6l-4 12" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
        </>,
        { className: cn },
      );
    case "settings":
      return wrap(
        size,
        <>
          <circle cx="12" cy="12" r="3" stroke={stroke} strokeWidth={sw} />
          <path
            d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
          />
        </>,
        { className: cn },
      );
    case "lan":
      return wrap(
        size,
        <>
          <circle cx="6" cy="8" r="2" stroke={stroke} strokeWidth={sw} />
          <circle cx="18" cy="8" r="2" stroke={stroke} strokeWidth={sw} />
          <circle cx="12" cy="16" r="2" stroke={stroke} strokeWidth={sw} />
          <path d="M7.5 9.5 10.5 14M16.5 9.5 13.5 14" stroke={stroke} strokeWidth={sw} />
        </>,
        { className: cn },
      );
    case "schedule":
      return wrap(
        size,
        <>
          <circle cx="12" cy="12" r="9" stroke={stroke} strokeWidth={sw} />
          <path d="M12 7v5l3 2" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
        </>,
        { className: cn },
      );
    case "wallet":
      return wrap(
        size,
        <>
          <path
            d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"
            stroke={stroke}
            strokeWidth={sw}
          />
          <path d="M17 12h3v3h-3a1.5 1.5 0 1 1 0-3z" stroke={stroke} strokeWidth={sw} />
        </>,
        { className: cn },
      );
    case "add":
      return wrap(
        size,
        <>
          <path d="M12 5v14M5 12h14" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
        </>,
        { className: cn },
      );
    case "fact_check":
      return wrap(
        size,
        <>
          <rect x="4" y="3" width="16" height="18" rx="2" stroke={stroke} strokeWidth={sw} />
          <path d="M8 15h8M8 18h5" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
          <path
            d="M9 10.5 11 12.5l4-4"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>,
        { className: cn },
      );
    case "group_add":
      return wrap(
        size,
        <>
          <circle cx="9" cy="8" r="3" stroke={stroke} strokeWidth={sw} />
          <path d="M3 19v-1a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v1" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
          <path d="M18 8v6M21 11h-6" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
        </>,
        { className: cn },
      );
    case "upload_file":
      return wrap(
        size,
        <>
          <path d="M12 15V3m0 0 4 4m-4-4L8 7" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
        </>,
        { className: cn },
      );
    case "send":
      return wrap(
        size,
        <>
          <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
        </>,
        { className: cn },
      );
    case "expand_more":
      return wrap(
        size,
        <>
          <path d="M6 9l6 6 6-6" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
        </>,
        { className: cn },
      );
    case "arrow_back":
      return wrap(
        size,
        <>
          <path d="M15 18l-6-6 6-6" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
        </>,
        { className: cn },
      );
    case "more_vert":
      return wrap(
        size,
        <>
          <circle cx="12" cy="5" r="1.5" fill={stroke} />
          <circle cx="12" cy="12" r="1.5" fill={stroke} />
          <circle cx="12" cy="19" r="1.5" fill={stroke} />
        </>,
        { className: cn },
      );
    case "mood":
      return wrap(
        size,
        <>
          <circle cx="12" cy="12" r="9" stroke={stroke} strokeWidth={sw} />
          <circle cx="8" cy="10" r="1" fill={stroke} />
          <circle cx="16" cy="10" r="1" fill={stroke} />
          <path d="M8.5 15a3.5 3.5 0 0 0 7 0" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
        </>,
        { className: cn },
      );
    case "attach_file":
      return wrap(
        size,
        <>
          <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
        </>,
        { className: cn },
      );
    case "mic":
      return wrap(
        size,
        <>
          <path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3z" stroke={stroke} strokeWidth={sw} />
          <path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4M8 22h8" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
        </>,
        { className: cn },
      );
    case "done_all":
      return wrap(
        size,
        <>
          <path d="M18 6 7 17l-5-5M22 10l-9 9" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
        </>,
        { className: cn },
      );
    case "error":
      return wrap(
        size,
        <>
          <circle cx="12" cy="12" r="9" stroke={stroke} strokeWidth={sw} />
          <path d="M12 8v5M12 16h.01" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
        </>,
        { className: cn },
      );
    case "pending":
      return wrap(
        size,
        <>
          <circle cx="12" cy="12" r="9" stroke={stroke} strokeWidth={sw} />
          <path d="M12 7v5l3 2" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
        </>,
        { className: cn },
      );
    case "eye":
      return wrap(
        size,
        <>
          <path
            d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="3" stroke={stroke} strokeWidth={sw} />
        </>,
        { className: cn },
      );
    case "edit":
      return wrap(
        size,
        <>
          <path
            d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>,
        { className: cn },
      );
    case "delete":
      return wrap(
        size,
        <>
          <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" stroke={stroke} strokeWidth={sw} />
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M10 11v6M14 11v6" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
        </>,
        { className: cn },
      );
    case "download":
      return wrap(
        size,
        <>
          <path d="M12 3v12M8 11l4 4 4-4" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 21h14" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
        </>,
        { className: cn },
      );
    case "search":
      return wrap(
        size,
        <>
          <circle cx="11" cy="11" r="6" stroke={stroke} strokeWidth={sw} />
          <path d="M20 20l-4.3-4.3" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
        </>,
        { className: cn },
      );
    case "signal":
      return wrap(
        size,
        <>
          <path d="M5 18v-3M9 18V8M13 18v-6M17 18V5" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
        </>,
        { className: cn },
      );
    case "list":
      return wrap(
        size,
        <>
          <path d="M9 6h12M9 12h12M9 18h12" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
          <circle cx="5" cy="6" r="1.5" fill={stroke} />
          <circle cx="5" cy="12" r="1.5" fill={stroke} />
          <circle cx="5" cy="18" r="1.5" fill={stroke} />
        </>,
        { className: cn },
      );
    case "moon":
      return wrap(
        size,
        <path
          d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
          stroke={stroke}
          strokeWidth={sw}
          strokeLinecap="round"
          strokeLinejoin="round"
        />,
        { className: cn },
      );
    case "help":
      return wrap(
        size,
        <>
          <circle cx="12" cy="12" r="9" stroke={stroke} strokeWidth={sw} />
          <path
            d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"
            stroke={stroke}
            strokeWidth={sw}
            strokeLinecap="round"
          />
        </>,
        { className: cn },
      );
    case "chevron_right":
      return wrap(
        size,
        <path
          d="M9 18l6-6-6-6"
          stroke={stroke}
          strokeWidth={sw}
          strokeLinecap="round"
          strokeLinejoin="round"
        />,
        { className: cn },
      );
    case "chevron_left":
      return wrap(
        size,
        <path
          d="M15 18l-6-6 6-6"
          stroke={stroke}
          strokeWidth={sw}
          strokeLinecap="round"
          strokeLinejoin="round"
        />,
        { className: cn },
      );
    case "chevron_down":
      return wrap(
        size,
        <path
          d="M6 9l6 6 6-6"
          stroke={stroke}
          strokeWidth={sw}
          strokeLinecap="round"
          strokeLinejoin="round"
        />,
        { className: cn },
      );
    default:
      return wrap(
        size,
        <circle cx="12" cy="12" r="4" stroke={stroke} strokeWidth={sw} />,
        { className: cn },
      );
  }
}
