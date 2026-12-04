import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  IoBookmarkOutline,
  IoCloseOutline,
  IoFilmOutline,
  IoHappyOutline,
  IoHomeOutline,
  IoMenuOutline,
  IoPersonOutline,
  IoPlay,
  IoSearchOutline,
  IoSettingsOutline,
  IoTvOutline,
} from "react-icons/io5";
import { NavLink, useLocation } from "react-router-dom";
import SearchPanel from "../../features/search/components/SearchPanel";

const navItems = [
  { key: "home", label: "Home", to: "/", icon: IoHomeOutline, end: true },
  { key: "movie", label: "Movies", to: "/movie", icon: IoFilmOutline },
  { key: "series", label: "TV Series", to: "/series", icon: IoTvOutline },
  { key: "kids", label: "Kids", to: "/kids", icon: IoHappyOutline },
];

const utilityItems = [
  { key: "search", label: "Search", icon: IoSearchOutline, action: "search" },
  {
    key: "watchlist",
    label: "Watchlist",
    icon: IoBookmarkOutline,
    action: "watchlist",
  },
  { key: "profile", label: "Profile", icon: IoPersonOutline, action: "profile" },
  {
    key: "settings",
    label: "Settings",
    icon: IoSettingsOutline,
    action: "settings",
  },
];

const COLLAPSED_WIDTH = 72;
const EXPANDED_WIDTH = 248;

const NavItem = ({ to, end, icon, label, expanded, onNavigate }) => {
  const Icon = icon;
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onNavigate}
      title={!expanded ? label : undefined}
      className={({ isActive }) =>
        `group/item relative flex h-11 w-full items-center overflow-hidden rounded-xl transition-[background-color,color] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-color-primary ${
          isActive
            ? "bg-white/[0.1] text-white"
            : "text-white/65 hover:bg-white/[0.06] hover:text-white"
        }`
      }
    >
      {({ isActive }) => (
        <>
          <span
            aria-hidden="true"
            className={`absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-color-primary transition-opacity duration-200 ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
          />
          <span className="flex h-11 w-[56px] shrink-0 items-center justify-center">
            <Icon
              size={22}
              className={`transition-colors duration-200 ${
                isActive
                  ? "text-color-primary"
                  : "text-white/70 group-hover/item:text-white"
              }`}
            />
          </span>
          <span
            className={`whitespace-nowrap pr-4 text-sm font-medium tracking-[0.01em] transition-all duration-200 ${
              expanded ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
            }`}
          >
            {label}
          </span>
        </>
      )}
    </NavLink>
  );
};

const ActionItem = ({
  icon,
  label,
  expanded,
  active,
  onClick,
  ariaControls,
  ariaExpanded,
}) => {
  const Icon = icon;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-controls={ariaControls}
      aria-expanded={ariaExpanded}
      title={!expanded ? label : undefined}
      className={`group/item relative flex h-11 w-full items-center overflow-hidden rounded-xl transition-[background-color,color] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-color-primary ${active ? "bg-white/[0.1] text-white" : "text-white/65 hover:bg-white/[0.06] hover:text-white"}`}
    >
      <span
        aria-hidden="true"
        className={`absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-color-primary transition-opacity duration-200 ${
          active ? "opacity-100" : "opacity-0"
        }`}
      />
      <span className="flex h-11 w-[56px] shrink-0 items-center justify-center">
        <Icon
          size={22}
          className={`transition-colors duration-200 ${
            active ? "text-color-primary" : "text-white/70 group-hover/item:text-white"
          }`}
        />
      </span>
      <span
        className={`whitespace-nowrap pr-4 text-sm font-medium tracking-[0.01em] transition-all duration-200 ${
          expanded ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
        }`}
      >
        {label}
      </span>
    </button>
  );
};

const NavBar = () => {
  const location = useLocation();
  const [desktopExpanded, setDesktopExpanded] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [utilityMessage, setUtilityMessage] = useState("");
  const collapseTimerRef = useRef(null);
  const sidebarRef = useRef(null);

  const clearCollapseTimer = useCallback(() => {
    if (collapseTimerRef.current) {
      clearTimeout(collapseTimerRef.current);
      collapseTimerRef.current = null;
    }
  }, []);

  const openDesktop = useCallback(() => {
    clearCollapseTimer();
    setDesktopExpanded(true);
  }, [clearCollapseTimer]);

  const closeDesktop = useCallback(() => {
    clearCollapseTimer();
    collapseTimerRef.current = setTimeout(() => {
      setDesktopExpanded(false);
    }, 120);
  }, [clearCollapseTimer]);

  useEffect(() => () => clearCollapseTimer(), [clearCollapseTimer]);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
    setDesktopExpanded(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setSearchOpen(false);
      setMobileOpen(false);
      setDesktopExpanded(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!utilityMessage) return undefined;
    const timer = setTimeout(() => setUtilityMessage(""), 2200);
    return () => clearTimeout(timer);
  }, [utilityMessage]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  const handleUtilityAction = (action) => {
    if (action === "search") {
      setSearchOpen((open) => !open);
      setMobileOpen(false);
      return;
    }

    const labels = {
      watchlist: "Watchlist is coming soon.",
      profile: "Profile is coming soon.",
      settings: "Settings are coming soon.",
    };
    setUtilityMessage(labels[action] || "Coming soon.");
    setSearchOpen(false);
  };

  const closeSearch = useCallback(() => setSearchOpen(false), []);

  const handleBlurCapture = (event) => {
    const next = event.relatedTarget;
    if (!sidebarRef.current?.contains(next)) {
      closeDesktop();
    }
  };

  const navContent = (expanded, mobile = false) => (
    <>
      <div className="flex h-[72px] items-center px-2">
        <NavLink
          to="/"
          aria-label="CineStreams home"
          onClick={() => {
            setMobileOpen(false);
            setSearchOpen(false);
          }}
          className="group flex h-11 items-center rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-color-primary"
        >
          <span className="flex h-11 w-[56px] shrink-0 items-center justify-center">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-color-primary text-color-bg shadow-lg shadow-color-primary/15 transition duration-200 group-hover:scale-105">
              <IoPlay size={17} className="ml-0.5" />
            </span>
          </span>
          <span
            className={`whitespace-nowrap pr-3 text-base font-extrabold tracking-[0.16em] text-white transition-all duration-200 ${
              expanded ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
            }`}
          >
            CINESTREAM
          </span>
        </NavLink>
        {mobile && (
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMobileOpen(false)}
            className="ml-auto mr-2 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/75 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-color-primary"
          >
            <IoCloseOutline size={22} />
          </button>
        )}
      </div>

      <nav aria-label="Primary navigation" className="flex flex-col gap-1 px-2">
        {navItems.map((item) => (
          <NavItem
            key={item.key}
            to={item.to}
            end={item.end}
            icon={item.icon}
            label={item.label}
            expanded={expanded}
            onNavigate={() => {
              setMobileOpen(false);
              setSearchOpen(false);
            }}
          />
        ))}
      </nav>

      <div className="mt-4 border-t border-white/[0.08] px-2 pt-4">
        <nav aria-label="Utility navigation" className="flex flex-col gap-1">
          {utilityItems.map((item) => (
            <ActionItem
              key={item.key}
              icon={item.icon}
              label={item.label}
              expanded={expanded}
              active={item.action === "search" && searchOpen}
              ariaControls={item.action === "search" ? "site-search-overlay" : undefined}
              ariaExpanded={item.action === "search" ? searchOpen : undefined}
              onClick={() => handleUtilityAction(item.action)}
            />
          ))}
        </nav>
      </div>

      <div className="mt-auto px-2 pb-4 pt-4">
        <div
          className={`overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.03] transition-all duration-200 ${
            expanded ? "max-h-20 opacity-100" : "max-h-0 border-transparent opacity-0"
          }`}
        >
          <p className="px-3 py-3 text-xs text-white/45">
            {utilityMessage || "Browse films and series across CineStreams."}
          </p>
        </div>
      </div>
    </>
  );

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-color-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-color-bg"
      >
        Skip to content
      </a>

      <aside
        ref={sidebarRef}
        onMouseEnter={openDesktop}
        onMouseLeave={closeDesktop}
        onFocusCapture={openDesktop}
        onBlurCapture={handleBlurCapture}
        className="fixed inset-y-0 left-0 z-40 hidden md:flex"
        aria-label="CineStreams sidebar"
      >
        <div
          className="relative flex h-full flex-col overflow-hidden border-r border-white/[0.08] bg-color-bg shadow-[0_20px_60px_rgba(0,0,0,0.45)] transition-[width] duration-300 ease-out motion-reduce:transition-none"
          style={{ width: desktopExpanded ? EXPANDED_WIDTH : COLLAPSED_WIDTH }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent"
          />
          {navContent(desktopExpanded)}
        </div>
</aside>

      <div className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-color-bg/95 backdrop-blur-xl md:hidden">
        <div className="flex h-16 items-center justify-between px-4 sm:px-6">
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-sidebar"
            onClick={() => setMobileOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/80 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-color-primary"
          >
            <IoMenuOutline size={22} />
          </button>

          <NavLink
            to="/"
            aria-label="CineStreams home"
            className="flex items-center gap-2 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-color-primary"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-color-primary text-color-bg">
              <IoPlay size={15} className="ml-0.5" />
            </span>
            <span className="text-sm font-extrabold tracking-[0.14em] text-white">
              CINESTREAM
            </span>
          </NavLink>

          <button
            type="button"
            aria-label={searchOpen ? "Close search" : "Search"}
            aria-expanded={searchOpen}
            aria-controls="site-search-overlay"
            onClick={() => setSearchOpen((open) => !open)}
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition focus:outline-none focus-visible:ring-2 focus-visible:ring-color-primary ${
              searchOpen
                ? "border-color-primary bg-color-primary text-color-bg"
                : "border-white/10 bg-white/[0.04] text-white/80 hover:text-white"
            }`}
          >
            {searchOpen ? <IoCloseOutline size={20} /> : <IoSearchOutline size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <button
            type="button"
            aria-label="Close navigation menu"
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div
            id="mobile-sidebar"
            className="absolute inset-y-0 left-0 flex w-[min(86vw,300px)] flex-col border-r border-white/[0.08] bg-color-bg shadow-2xl"
          >
            {navContent(true, true)}
          </div>
        </div>
      )}

      {searchOpen && (
        <div
          id="site-search-overlay"
          className="fixed inset-0 z-[55] bg-black/65 px-4 pb-6 pt-20 backdrop-blur-sm sm:px-6 md:pl-[96px] md:pr-8 md:pt-8"
          role="dialog"
          aria-modal="true"
          aria-label="Search"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeSearch();
          }}
        >
          <div className="mx-auto w-full max-w-3xl rounded-3xl border border-white/10 bg-color-bg/95 p-4 shadow-2xl sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-white/80">Search</p>
              <button
                type="button"
                aria-label="Close search"
                onClick={closeSearch}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-color-primary"
              >
                <IoCloseOutline size={20} />
              </button>
            </div>
            <SearchPanel onClose={closeSearch} />
          </div>
        </div>
      )}

      {utilityMessage && !desktopExpanded && (
        <div className="pointer-events-none fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 rounded-full border border-white/10 bg-[#121518]/95 px-4 py-2 text-xs text-white/80 shadow-xl backdrop-blur md:left-[88px] md:translate-x-0">
          {utilityMessage}
        </div>
      )}
    </>
  );
};

export default NavBar;








