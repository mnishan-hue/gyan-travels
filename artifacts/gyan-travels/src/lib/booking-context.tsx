import { createContext, useContext, useState, useRef, useEffect, type ReactNode } from "react";
import { useToast } from "@/hooks/use-toast";
import { resolveCityOption, buildRouteSelectionNotice } from "./booking";

interface BookingContextValue {
  fromCity: string;
  setFromCity: (city: string) => void;
  toCity: string;
  setToCity: (city: string) => void;
  date: Date;
  setDate: (date: Date) => void;
  passengers: string;
  setPassengers: (count: string) => void;
  highlightBooking: boolean;
  selectRoute: (from: string, to: string) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const { toast } = useToast();
  const [fromCity, setFromCity] = useState("Bangalore");
  const [toCity, setToCity] = useState("Kochi");
  const [date, setDate] = useState(() => new Date());
  const [passengers, setPassengers] = useState("1");
  const [highlightBooking, setHighlightBooking] = useState(false);
  const highlightTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const selectRoute = (from: string, to: string) => {
    const resolvedFrom = resolveCityOption(from);
    const resolvedTo = resolveCityOption(to);
    setFromCity(resolvedFrom);
    setToCity(resolvedTo);

    const widget = document.getElementById("booking-widget");
    if (widget) {
      widget.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    setHighlightBooking(true);
    if (highlightTimerRef.current !== null) {
      window.clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = window.setTimeout(() => {
      setHighlightBooking(false);
    }, 1500);

    toast(buildRouteSelectionNotice(resolvedFrom, resolvedTo));
  };

  return (
    <BookingContext.Provider
      value={{
        fromCity,
        setFromCity,
        toCity,
        setToCity,
        date,
        setDate,
        passengers,
        setPassengers,
        highlightBooking,
        selectRoute,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return ctx;
}
