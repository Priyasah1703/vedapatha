function UsersIcon({ className }) {
  return (
    <svg viewBox="0 0 32 24" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="users-main" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7d5bb7" />
          <stop offset="100%" stopColor="#4b2b73" />
        </linearGradient>
      </defs>
      <circle cx="11.5" cy="8" r="4.8" fill="url(#users-main)" />
      <circle cx="22.5" cy="8" r="4.8" fill="url(#users-main)" />
      <path
        d="M4.2 20c0-3.5 3.2-5.7 7.3-5.7s7.3 2.2 7.3 5.7v1H4.2V20Z"
        fill="url(#users-main)"
      />
      <path
        d="M13.2 20c0-3.5 3.2-5.7 7.3-5.7s7.3 2.2 7.3 5.7v1H13.2V20Z"
        fill="url(#users-main)"
        opacity="0.95"
      />
    </svg>
  );
}

function MeetingsIcon({ className }) {
  return (
    <svg viewBox="0 0 28 24" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="calendar-top" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#5f59d6" />
          <stop offset="100%" stopColor="#34b8ff" />
        </linearGradient>
        <linearGradient id="calendar-body" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ece8f6" />
          <stop offset="100%" stopColor="#d9d0e5" />
        </linearGradient>
      </defs>
      <rect x="1.5" y="2" width="25" height="20" rx="4.8" fill="url(#calendar-body)" />
      <path d="M1.5 6.2A4.2 4.2 0 0 1 5.7 2h16.6a4.2 4.2 0 0 1 4.2 4.2v2.2h-25V6.2Z" fill="url(#calendar-top)" />
      <g fill="#a59cb6">
        <rect x="5.3" y="10.2" width="2.8" height="2.8" rx="0.4" />
        <rect x="11.1" y="10.2" width="2.8" height="2.8" rx="0.4" />
        <rect x="16.9" y="10.2" width="2.8" height="2.8" rx="0.4" />
        <rect x="5.3" y="15.2" width="2.8" height="2.8" rx="0.4" />
        <rect x="11.1" y="15.2" width="2.8" height="2.8" rx="0.4" />
        <rect x="16.9" y="15.2" width="2.8" height="2.8" rx="0.4" />
      </g>
      <rect x="22" y="10.2" width="2.8" height="2.8" rx="0.4" fill="#38a7ff" />
    </svg>
  );
}

function CreateCourseIcon({ className }) {
  return (
    <svg viewBox="0 0 32 24" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="book-accent" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#57c4ff" />
          <stop offset="100%" stopColor="#5e78ff" />
        </linearGradient>
        <linearGradient id="book-page-left" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fbfbff" />
          <stop offset="100%" stopColor="#ddd8f1" />
        </linearGradient>
        <linearGradient id="book-page-right" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f8f8ff" />
          <stop offset="100%" stopColor="#e9e4f6" />
        </linearGradient>
      </defs>
      <path d="M4.5 18.4h23v2.4h-23z" fill="url(#book-accent)" />
      <path
        d="M5 6.4c0-1.7 1.4-3.1 3.1-3.1h6.7c1.4 0 2.7.6 3.7 1.6v13.3a5.2 5.2 0 0 0-3.7-1.4H5V6.4Z"
        fill="url(#book-page-left)"
      />
      <path
        d="M27 6.4c0-1.7-1.4-3.1-3.1-3.1h-6.7c-1.4 0-2.7.6-3.7 1.6v13.3a5.2 5.2 0 0 1 3.7-1.4H27V6.4Z"
        fill="url(#book-page-right)"
      />
      <path d="M16 4.7v12.9" stroke="#c9c3da" strokeWidth="0.9" />
      <path d="M7 7.2h6.8M7 9.6h6.8M18.2 7.2H25M18.2 9.6H25" stroke="#d9d5e8" strokeWidth="0.8" strokeLinecap="round" />
      <path d="M5 16.8h9.8c1.5 0 2.8.5 4 1.5 1.1-1 2.5-1.5 4-1.5H27" stroke="#aea7c6" strokeWidth="0.8" fill="none" />
    </svg>
  );
}

function MediaLibraryIcon({ className }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center text-[15px] leading-none ${className}`}
    >
      {"\u{1F5C2}"}
    </span>
  );
}

function EpisodeControlIcon({ className }) {
  return (
    <svg
      viewBox="0 0 28 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="3.5"
        y="2.5"
        width="21"
        height="35"
        rx="1.8"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M14 8.5V31" stroke="currentColor" strokeWidth="2.8" strokeLinecap="square" />
      <path d="M9.5 16.5h9" stroke="currentColor" strokeWidth="2.8" strokeLinecap="square" />
    </svg>
  );
}

function InitiateIcon({ className }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M10 3.4 11.35 7.9 15.9 9.25 11.35 10.6 10 15.1 8.65 10.6 4.1 9.25 8.65 7.9 10 3.4Z"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="9.25" r="1.55" fill="currentColor" stroke="none" />
    </svg>
  );
}

const menuItems = [
  {
    label: "Users",
    icon: UsersIcon,
    iconColor: "text-[#5d347e]",
  },
  {
    label: "Meetings",
    icon: MeetingsIcon,
    badge: 6,
    iconColor: "text-[#6a85f8]",
  },
  {
    label: "Initiate",
    icon: InitiateIcon,
    badge: 7,
    iconColor: "text-[#8a7a67]",
  },
  {
    label: "Create Course",
    icon: CreateCourseIcon,
    iconColor: "text-[#6e8ff0]",
  },
  {
    label: "Media Library",
    icon: MediaLibraryIcon,
    iconColor: "text-[#8a7a67]",
  },
  {
    label: "Episode Control",
    icon: EpisodeControlIcon,
    iconColor: "text-[#8a7a67]",
  },
];

function Navbar({ active, onTabChange }) {
  return (
    <header className="w-full bg-[#f7f4ee]">
      <nav className="flex w-full flex-col gap-4 border border-[#ddd4c7] bg-white px-4 py-3 shadow-[0_2px_10px_rgba(121,88,38,0.04)] lg:min-h-[72px] lg:flex-row lg:items-center lg:justify-between lg:px-6 lg:py-3">
        <div className="flex w-full items-center justify-between gap-3 lg:w-auto lg:justify-start">
          <div className="flex items-center gap-3">
            <div className="flex h-[42px] w-[42px] items-center justify-center rounded-[13px] bg-[#bf9157]">
              <span className="text-[23px] font-semibold leading-none text-white">
                &#2384;
              </span>
            </div>

            <div className="leading-none">
              <h2 className="font-serif text-[15px] font-semibold text-[#201a14] sm:text-[16px]">
                <span className="text-[#1f1b16]">Vedas </span>
                <span className="text-[#b78a54]">LMS</span>
              </h2>

              <p className="mt-2 text-[9px] font-semibold uppercase tracking-[3px] text-[#b7ab9d] sm:text-[11px] sm:tracking-[3.6px]">
                Guru Administration
              </p>
            </div>
          </div>

          <div className="flex items-center lg:hidden">
            <div className="flex h-[40px] w-[40px] items-center justify-center rounded-[13px] bg-[#bf9157] text-[15px] font-semibold text-white">
              RK
            </div>
          </div>
        </div>

        <div className="w-full overflow-x-auto lg:flex-1">
          <ul className="flex min-w-max items-center gap-1.5 pb-1 lg:justify-center">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.label;

              return (
                <li
                  key={item.label}
                  onClick={() => onTabChange(item.label)}
                  className={`flex h-[40px] cursor-pointer items-center gap-2 rounded-[13px] px-4 transition-all duration-200 ${
                    isActive
                      ? "border border-[#d39f60] bg-[#fffaf4] text-[#a55d14]"
                      : "text-[#6f6458]"
                  }`}
                >
                  <Icon
                    className={`h-[18px] w-[18px] ${isActive ? "text-[#5d347e]" : item.iconColor}`}
                  />

                  <span className={`whitespace-nowrap text-[13px] ${isActive ? "font-semibold" : "font-medium"}`}>
                    {item.label}
                  </span>

                  {item.badge && (
                    <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-[#eee9e3] px-1.5 text-[11px] font-semibold text-[#7d7267]">
                      {item.badge}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="hidden items-center lg:flex">
          <div className="flex h-[42px] w-[42px] items-center justify-center rounded-[13px] bg-[#bf9157] text-[16px] font-semibold text-white">
            RK
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
