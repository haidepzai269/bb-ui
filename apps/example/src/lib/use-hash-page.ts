import { useCallback, useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

const read = () => window.location.hash.replace(/^#\/?/, "");

/** The page id kept in the URL hash (`#/button`), so no router is needed. */
export function useHashPage(): [string, (id: string) => void] {
  const id = useSyncExternalStore(subscribe, read, () => "");
  const navigate = useCallback((next: string) => {
    window.location.hash = `/${next}`;
  }, []);
  return [id, navigate];
}
