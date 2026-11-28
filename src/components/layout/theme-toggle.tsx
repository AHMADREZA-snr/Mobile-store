
"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";

function subscribe() {
  return () => {};
}

function getSnapshot() {
  return true;
}

function getServerSnapshot() {
  return false;
}

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const mounted = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const nextTheme =
    theme === "light" ? "dark" : theme === "dark" ? "system" : "light";

  const Icon = theme === "light" ? Sun : theme === "dark" ? Moon : Monitor;

  const label =
    theme === "light"
      ? "Light mode"
      : theme === "dark"
        ? "Dark mode"
        : "System mode";

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(nextTheme)}
      aria-label={
        mounted
          ? `Current theme: ${label}. Switch theme.`
          : "Change theme"
      }
      title={mounted ? `${label} — click to switch` : "Change theme"}
    >
      {mounted ? <Icon className="size-5" /> : <Monitor className="size-5" />}
    </Button>
  );
}
