"use client";

import * as React from "react";

export function useKeyboardShortcut(
  key: string,
  handler: (event: KeyboardEvent) => void,
  options?: { metaOrCtrl?: boolean }
) {
  const metaOrCtrl = options?.metaOrCtrl ?? true;

  React.useEffect(() => {
    const listener = (event: KeyboardEvent) => {
      const modifierMatches = metaOrCtrl ? event.metaKey || event.ctrlKey : true;
      if (modifierMatches && event.key.toLowerCase() === key.toLowerCase()) {
        event.preventDefault();
        handler(event);
      }
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, [key, handler, metaOrCtrl]);
}
