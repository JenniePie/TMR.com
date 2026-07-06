// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import type { Plugin } from "vite";

/**
 * In SSR dev, the initial HTML is rendered against one snapshot of the
 * route tree. If a route file changes (or `routeTree.gen.ts` is
 * regenerated), TanStack Router hot-swaps the client modules — but the
 * already-streamed HTML is now stale. Hydration then bails with
 * "Expected to find a match below the root match in SPA mode" and React
 * unmounts the whole tree, leaving the preview blank.
 *
 * Force a full page reload whenever the route surface changes so the
 * browser re-requests SSR HTML that matches the new tree.
 */
function reloadOnRouteChange(): Plugin {
  // Coalesce bursts of saves (formatter writes, multi-file refactors,
  // routeTree.gen.ts regenerating right after a route file edit) into a
  // single full-reload so the preview doesn't loop through refreshes.
  const DEBOUNCE_MS = 250;
  let timer: ReturnType<typeof setTimeout> | undefined;

  return {
    name: "lovable:reload-on-route-change",
    apply: "serve",
    handleHotUpdate({ file, server }) {
      const isRouteFile =
        file.includes("/src/routes/") ||
        file.endsWith("/src/routeTree.gen.ts") ||
        file.endsWith("/src/router.tsx");
      if (!isRouteFile) return;

      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        timer = undefined;
        server.ws.send({ type: "full-reload", path: "*" });
      }, DEBOUNCE_MS);

      return [];
    },
  };
}

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: {
    plugins: [reloadOnRouteChange()],
  },
});
