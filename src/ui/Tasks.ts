import { Effect, Schema, Stream } from "effect";
import { Command, Subscription, UiSchema } from "effect/ui";
import { Html } from "effect/ui/html";
import { Jazz } from "jazz-tools/effect";
import { app } from "../../jazz.generated.ts";
import { Task, addTask, normalizedTitle, setCompleted } from "../domain/tasks.ts";

export const Message = UiSchema.TaggedEnum({
  ChangedTitle: { title: Schema.String },
  Submitted: {},
  SetCompleted: { id: Schema.String, completed: Schema.Boolean },
  ObservedTasks: { tasks: Schema.Array(Task) },
  WriteSucceeded: {},
  WriteFailed: { reason: Schema.String },
  ReadFailed: {},
});

export class AddTask extends Command.Service<AddTask>()("Tasks.add", {
  args: { title: Schema.String }, success: Message,
}) {
  static readonly layer = this.toLayer(Effect.gen(function* () {
    const db = yield* Jazz;
    return ({ title }) => addTask(title).pipe(
      Effect.provideService(Jazz, db),
      Effect.match({
        onSuccess: () => Message.WriteSucceeded(),
        onFailure: () => Message.WriteFailed({ reason: "Task could not be saved" }),
      }),
    );
  }));
}

export class CompleteTask extends Command.Service<CompleteTask>()("Tasks.complete", {
  args: { id: Schema.String, completed: Schema.Boolean }, success: Message,
}) {
  static readonly layer = this.toLayer(Effect.gen(function* () {
    const db = yield* Jazz;
    return ({ id, completed }) => setCompleted(id, completed).pipe(
      Effect.provideService(Jazz, db),
      Effect.match({
        onSuccess: () => Message.WriteSucceeded(),
        onFailure: () => Message.WriteFailed({ reason: "Task could not be saved" }),
      }),
    );
  }));
}

/** The subscription owns its Jazz stream; scope closure cancels the subscription. */
const observeTasks = Stream.unwrap(Jazz.use(db => Effect.succeed(db.stream(app.tasks))))
  .pipe(
    Stream.map(tasks => Message.ObservedTasks({ tasks })),
    Stream.catch(() => Stream.make(Message.ReadFailed())),
  );

export const Tasks = Html.component({
  name: "Tasks",
  model: Schema.Struct({
    title: Schema.String, tasks: Schema.Array(Task), pending: Schema.Boolean,
    pendingKind: Schema.NullOr(Schema.Literals(["add", "set"])),
    ready: Schema.Boolean, error: Schema.NullOr(Schema.String),
  }),
  message: Message,
}).make({
  init: () => ({ title: "", tasks: [], pending: false, pendingKind: null, ready: false, error: null }),
  update: {
    ChangedTitle: ($, { title }) => $.model.pending ? $.model : $.evolve({ title }),
    ObservedTasks: ($, { tasks }) => $.evolve({ tasks, ready: true }),
    Submitted: ($) => {
      const title = normalizedTitle($.model.title);
      return !$.model.ready || $.model.pending || title === null ? $.model :
        $.evolve({ pending: true, pendingKind: "add", error: null }).run(AddTask.make({ title }));
    },
    SetCompleted: ($, { id, completed }) => {
      const task = $.model.tasks.find(row => row.id === id);
      return !$.model.ready || $.model.pending || !task || task.completed === completed ? $.model :
        $.evolve({ pending: true, pendingKind: "set", error: null }).run(CompleteTask.make({ id, completed }));
    },
    WriteSucceeded: ($) => !$.model.ready
      ? $.evolve({ pending: false, pendingKind: null })
      : $.evolve({
        pending: false, pendingKind: null, error: null,
        title: $.model.pendingKind === "add" ? "" : $.model.title,
      }),
    WriteFailed: ($, { reason }) => $.evolve({
      pending: false, pendingKind: null,
      error: $.model.ready ? reason : $.model.error,
    }),
    ReadFailed: ($) => $.evolve({ ready: false, tasks: [], error: "Tasks unavailable. Reload to reconnect." }),
  },
  subscriptions: () => [Subscription.make("tasks", observeTasks)],
  view: (h, model) => h.section(
    h.h1("Your tasks"),
    h.p("Device-local demo. Changes are saved on this browser, not shared."),
    h.form.on("submit", Message.Submitted()).children(
      h.label.attr("for", "task-title").children("Task"),
      h.input.attr("id", "task-title").attr("maxlength", "120")
        .value(model.title).disabled(model.pending || !model.ready)
        .on("input", ({ value }) => Message.ChangedTitle({ title: value })),
      h.button.attr("type", "submit")
        .disabled(!model.ready || model.pending || normalizedTitle(model.title) === null)
        .children("Add"),
    ),
    !model.ready && model.error === null && h.p.attr("role", "status").children("Opening local tasks…"),
    model.pending && h.p.attr("role", "status").children("Saving locally…"),
    model.error !== null && h.p.attr("role", "alert").children(model.error),
    model.ready && model.tasks.length === 0 && h.p("No tasks yet."),
    h.ul(model.tasks.map(task => h.li.key(task.id).children(
      h.span(task.title),
      h.button.attr("aria-pressed", task.completed ? "true" : "false")
        .disabled(model.pending || !model.ready)
        .on("click", Message.SetCompleted({ id: task.id, completed: !task.completed }))
        .children(task.completed ? "Reopen " + task.title : "Complete " + task.title),
    ))),
  ),
});
