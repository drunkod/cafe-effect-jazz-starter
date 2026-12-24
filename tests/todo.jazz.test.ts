import { Effect, Option, Stream } from "effect";
import { Jazz } from "jazz-tools/effect";
import { expect, it } from "vitest";
import { app } from "../jazz.generated.ts";
import { addTask, setCompleted } from "../src/domain/tasks.ts";

function localLayer() {
  let persisted: string | null = null;
  return Jazz.layer({
    serverUrl: null, initial: "device", driver: { type: "memory" },
    client: () => import("jazz-tools/local-first"), localFirst: "now",
    store: { read: async () => persisted, update: async f => { persisted = f(persisted); } },
  });
}

it("uses the real Jazz local-first Effect service to preserve exactly one row on repeated explicit sets", async () => {
  const result = await Effect.gen(function* () {
    const jazz = yield* Jazz;
    const task = yield* addTask("  Book train  ");
    yield* setCompleted(task.id, true);
    yield* setCompleted(task.id, true);
    const rows = yield* jazz.all(app.tasks);
    const snapshot = yield* Stream.runHead(jazz.stream(app.tasks));
    return { task, rows, observed: Option.getOrThrow(snapshot) };
  }).pipe(Effect.provide(localLayer()), Effect.runPromise);
  expect(result.rows).toEqual([{ id: result.task.id, title: "Book train", completed: true }]);
  expect(result.observed).toEqual(result.rows);
});

it("rejects blank domain input without creating a row", async () => {
  const result = await Effect.gen(function* () {
    const jazz = yield* Jazz;
    const error = yield* addTask("   ").pipe(Effect.flip);
    return { error, rows: yield* jazz.all(app.tasks) };
  }).pipe(Effect.provide(localLayer()), Effect.runPromise);
  expect(result.error).toMatchObject({ _tag: "InvalidTitle" });
  expect(result.rows).toEqual([]);
});
