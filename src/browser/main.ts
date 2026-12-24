import { Effect, Layer } from "effect";
import { BrowserHost } from "effect/ui/html";
import { Jazz } from "jazz-tools/effect";
import { AddTask, CompleteTask, Tasks } from "../ui/Tasks.ts";
import "./style.css";

const appRoot = document.getElementById("app");
if (!appRoot) throw new Error("Missing #app");

const start = () => {
  const controller = new AbortController();
  appRoot.textContent = "Opening local Jazz…";
  const jazz = Jazz.layer({
    serverUrl: null,
    scope: "cafe-effect-jazz-starter-v1",
    initial: "device",
    driver: { type: "persistent" },
    client: () => import("jazz-tools/local-first"),
    localFirst: "now",
  });
  const commands = Layer.merge(AddTask.layer, CompleteTask.layer);
  // One Layer scope owns the Jazz session, Commands, and mounted UI.
  const layer = BrowserHost.mount(Tasks, {}, appRoot).pipe(
    Layer.provide(commands), Layer.provide(jazz),
  );
  void Effect.runPromise(Layer.launch(layer), { signal: controller.signal }).catch(() => {
    if (!controller.signal.aborted) {
      appRoot.textContent = "Could not open the local database. Reload to retry.";
    }
  });
  return () => controller.abort();
};
let stop = start();
window.addEventListener("pagehide", () => stop());
window.addEventListener("pageshow", ({ persisted }) => { if (persisted) stop = start(); });
if (import.meta.hot) import.meta.hot.dispose(() => stop());
