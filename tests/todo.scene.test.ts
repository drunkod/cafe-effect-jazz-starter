import { Effect } from "effect";
import { HtmlLocator, HtmlScene } from "effect/ui/html/testing";
import { it } from "vitest";
import { AddTask, Message, Tasks } from "../src/ui/Tasks.ts";

it("a user enters a task, submits, and sees the unchanged draft on failure", () =>
  Effect.runPromise(Effect.scoped(Effect.gen(function* () {
    const s = yield* HtmlScene.make(Tasks, {});
    const title = HtmlLocator.role("textbox", { name: "Task" });
    const add = HtmlLocator.role("button", { name: "Add" });
    s.subscription("tasks", Message.ObservedTasks({ tasks: [] }));
    s.type(title, "Book train").expect(title).toHaveValue("Book train");
    s.click(add).expectExact(AddTask.make({ title: "Book train" }));
    s.resolve(AddTask, Message.WriteFailed({ reason: "Write rejected" }))
      .expect(HtmlLocator.role("alert")).toHaveText("Write rejected");
    s.expect(title).toHaveValue("Book train");
  }))));
