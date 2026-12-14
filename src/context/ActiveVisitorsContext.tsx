"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export interface ActiveVisitor {
  id: string;
  country?: string;
  countryCode?: string;
  timezone?: string;
  lastSeen?: number;
}

interface ActiveVisitorsContextValue {
  visitors: ActiveVisitor[];
  visitorId: string;
  refreshVisitors: () => Promise<void>;
}

const DEFAULT_VISITOR: ActiveVisitor = {
  id: "local-visitor",
  country: "United States",
  countryCode: "US",
};

const ActiveVisitorsContext = createContext<ActiveVisitorsContextValue>({
  visitors: [DEFAULT_VISITOR],
  visitorId: "local-visitor",
  refreshVisitors: async () => {},
});

function detectCountryFromTimezone(): { country: string; countryCode: string } {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (
      tz.includes("Calcutta") ||
      tz.includes("Kolkata") ||
      tz.includes("India")
    ) {
      return { country: "India", countryCode: "IN" };
    }
    if (tz.includes("London")) return { country: "United Kingdom", countryCode: "GB" };
    if (tz.includes("Berlin")) return { country: "Germany", countryCode: "DE" };
    if (tz.includes("Tokyo")) return { country: "Japan", countryCode: "JP" };
    if (tz.includes("Paris")) return { country: "France", countryCode: "FR" };
    if (tz.includes("Toronto") || tz.includes("Vancouver")) {
      return { country: "Canada", countryCode: "CA" };
    }
    if (tz.includes("Sydney") || tz.includes("Melbourne")) {
      return { country: "Australia", countryCode: "AU" };
    }
    if (tz.includes("Sao_Paulo")) return { country: "Brazil", countryCode: "BR" };
  } catch {
    // Ignore Intl errors
  }
  return { country: "United States", countryCode: "US" };
}

export function ActiveVisitorsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [visitorId, setVisitorId] = useState<string>("local-visitor");
  const [visitors, setVisitors] = useState<ActiveVisitor[]>([DEFAULT_VISITOR]);

  const refreshVisitors = useCallback(async () => {
    // Pure client-side session state (no remote presence backend)
  }, []);

  useEffect(() => {
    let id = "local-visitor";
    try {
      const stored = sessionStorage.getItem("portfolio_visitor_id");
      if (stored) {
        id = stored;
      } else {
        id =
          typeof crypto !== "undefined" && crypto.randomUUID
            ? crypto.randomUUID()
            : `visitor-${Math.random().toString(36).slice(2, 10)}`;
        sessionStorage.setItem("portfolio_visitor_id", id);
      }
    } catch {
      // Ignore storage errors
    }

    const tz = (() => {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone || "Local";
      } catch {
        return "Local";
      }
    })();
    const { country, countryCode } = detectCountryFromTimezone();

    const initTimer = setTimeout(() => {
      setVisitorId(id);
      setVisitors([
        {
          id,
          country,
          countryCode,
          timezone: tz,
          lastSeen: Date.now(),
        },
      ]);
    }, 0);

    return () => clearTimeout(initTimer);
  }, []);

  return (
    <ActiveVisitorsContext.Provider
      value={{ visitors, visitorId, refreshVisitors }}
    >
      {children}
    </ActiveVisitorsContext.Provider>
  );
}

export function useActiveVisitors() {
  return useContext(ActiveVisitorsContext);
}
