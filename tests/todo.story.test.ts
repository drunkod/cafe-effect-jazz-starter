import { Effect } from "effect";
import { Story } from "effect/ui/testing";
import { expect, it } from "vitest";
import { AddTask, CompleteTask, Message, Tasks } from "../src/ui/Tasks.ts";

it("issues a trimmed Add command without pretending the row was read, then clears draft on success", () =>
  Effect.runPromise(Effect.scoped(Effect.gen(function* () {
    const s = yield* Story.make(Tasks, {});
    s.send(Message.ObservedTasks({ tasks: [] }));
    s.send(Message.ChangedTitle({ title: "  Draft  " }));
    s.send(Message.Submitted()).expectExact(AddTask.make({ title: "Draft" }));
    expect(s.model.pending).toBe(true);
    expect(s.model.tasks).toEqual([]);
    s.resolve(AddTask, Message.WriteSucceeded());
    expect(s.model.title).toBe("");
    expect(s.model.tasks).toEqual([]);
    s.send(Message.ObservedTasks({ tasks: [{ id: "one", title: "Draft", completed: false }] }));
    expect(s.model.tasks).toHaveLength(1);
  }))));
it("sets the intended value on the existing row and keeps confirmed projection on failure", () =>
  Effect.runPromise(Effect.scoped(Effect.gen(function* () {
    const s = yield* Story.make(Tasks, {});
    s.send(Message.ObservedTasks({ tasks: [{ id: "one", title: "Draft", completed: false }] }));
    s.send(Message.SetCompleted({ id: "one", completed: true }))
      .expectExact(CompleteTask.make({ id: "one", completed: true }));
    s.resolve(CompleteTask, Message.WriteFailed({ reason: "Write rejected" }));
    expect(s.model.tasks[0]?.completed).toBe(false);
    expect(s.model.error).toBe("Write rejected");
  }))));

it("blank input and stale row IDs do not issue commands", () =>
  Effect.runPromise(Effect.scoped(Effect.gen(function* () {
    const s = yield* Story.make(Tasks, {});
    s.send(Message.ObservedTasks({ tasks: [] }));
    s.send(Message.ChangedTitle({ title: " " }));
    s.send(Message.Submitted());
    s.send(Message.SetCompleted({ id: "absent", completed: true }));
    expect(s.pending).toEqual([]);
  }))));
it("completing an existing task does not erase the next draft", () =>
  Effect.runPromise(Effect.scoped(Effect.gen(function* () {
    const s = yield* Story.make(Tasks, {});
    s.send(Message.ObservedTasks({ tasks: [{ id: "one", title: "Draft", completed: false }] }));
    s.send(Message.ChangedTitle({ title: "Next task" }));
    s.send(Message.SetCompleted({ id: "one", completed: true }))
      .expectExact(CompleteTask.make({ id: "one", completed: true }));
    s.resolve(CompleteTask, Message.WriteSucceeded());
    expect(s.model.title).toBe("Next task");
  }))));

it("late write success cannot hide the stopped read stream or clear an unconfirmed draft", () =>
  Effect.runPromise(Effect.scoped(Effect.gen(function* () {
    const s = yield* Story.make(Tasks, {});
    s.send(Message.ObservedTasks({ tasks: [] }));
    s.send(Message.ChangedTitle({ title: "Keep draft" }));
    s.send(Message.Submitted()).expectExact(AddTask.make({ title: "Keep draft" }));
    s.keepPending(AddTask).subscription("tasks", Message.ReadFailed());
    s.resolve(AddTask, Message.WriteSucceeded());
    expect(s.model.ready).toBe(false);
    expect(s.model.pending).toBe(false);
    expect(s.model.tasks).toEqual([]);
    expect(s.model.title).toBe("Keep draft");
    expect(s.model.error).toBe("Tasks unavailable. Reload to reconnect.");
  }))));
it("late write failure cannot replace the stopped read stream recovery state", () =>
  Effect.runPromise(Effect.scoped(Effect.gen(function* () {
    const s = yield* Story.make(Tasks, {});
    s.send(Message.ObservedTasks({ tasks: [{ id: "one", title: "Original", completed: false }] }));
    s.send(Message.SetCompleted({ id: "one", completed: true }))
      .expectExact(CompleteTask.make({ id: "one", completed: true }));
    s.keepPending(CompleteTask).subscription("tasks", Message.ReadFailed());
    s.resolve(CompleteTask, Message.WriteFailed({ reason: "Write rejected" }));
    expect(s.model.ready).toBe(false);
    expect(s.model.pending).toBe(false);
    expect(s.model.error).toBe("Tasks unavailable. Reload to reconnect.");
  }))));
