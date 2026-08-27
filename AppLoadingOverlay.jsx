import React from "react";
import TcsAiLoader from "./TcsAiLoader";

/**
 * AppLoadingOverlay
 * ------------------------------------------------------------------
 * Full-screen boot splash. Render it at the top of your app, gated by
 * whatever "still loading" condition you have (auth check, data fetch,
 * asset preload, etc.), and pass your app's current theme through.
 *
 * Example (in App.jsx, with an existing ThemeContext):
 *
 *   const { theme } = useTheme();       // "light" | "dark"
 *   const [booting, setBooting] = useState(true);
 *
 *   useEffect(() => {
 *     init().then(() => setBooting(false));
 *   }, []);
 *
 *   if (booting) return <AppLoadingOverlay mode={theme} />;
 *   return <RestOfApp />;
 * ------------------------------------------------------------------
 */
export default function AppLoadingOverlay({ mode, background }) {
  const bg = background ?? (mode === "dark" ? "#0a0a0a" : "#fff");

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: bg,
        zIndex: 9999,
      }}
    >
      <TcsAiLoader mode={mode} style={{ width: 269, height: "auto" }} />
    </div>
  );
}
