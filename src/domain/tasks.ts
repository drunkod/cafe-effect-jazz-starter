import { Effect, Schema } from "effect";
import { Jazz } from "jazz-tools/effect";
import { app } from "../../jazz.generated.ts";

export const Task = Schema.Struct({
  id: Schema.String,
  title: Schema.String,
  completed: Schema.Boolean,
});
export type Task = typeof Task.Type;

/** A domain validation error is not a storage defect. */
export class InvalidTitle extends Schema.TaggedError<InvalidTitle>()("InvalidTitle", {}) {}
export const normalizedTitle = (input: string) => {
  const title = input.trim();
  return title.length >= 1 && title.length <= 120 ? title : null;
};
export const addTask = Effect.fn("Tasks.add")(function* (input: string) {
  const title = normalizedTitle(input);
  if (title === null) return yield* new InvalidTitle();
  return yield* Jazz.use(db => db.insert(app.tasks, { title, completed: false }, { wait: "local" }));
});
export const setCompleted = Effect.fn("Tasks.setCompleted")(function* (id: string, completed: boolean) {
  // Explicit intended value on the stable row; never blind remote toggle.
  yield* Jazz.use(db => db.update(app.tasks, id, { completed }, { wait: "local" }));
});
