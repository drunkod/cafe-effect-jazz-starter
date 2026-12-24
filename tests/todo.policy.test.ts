import { createPolicyTestApp } from "jazz-tools/testing";
import { expect, it } from "vitest";
import { app } from "../jazz.generated.ts";
import permissions from "../jazz.permissions.json" with { type: "json" };

it("the actual serving authority accepts the creator's update and denies a second identity's read and update", async () => {
  const policy = await createPolicyTestApp(app, permissions, expect);
  try {
    const user = () => policy.as({
      issuer: "https://starter.test.invalid",
      user_id: crypto.randomUUID(), account_id: crypto.randomUUID(),
      claims: {}, authMode: "external",
    });
    const creator = user(), other = user();
    const row = await creator.insert(app.tasks, { title: "Fixture", completed: false }).wait({ tier: "global" });
    await creator.update(app.tasks, row.id, { completed: true }).wait({ tier: "global" });
    expect(await other.all(app.tasks.where({ id: row.id }), { tier: "remote" })).toEqual([]);
    await other.expectDenied(db => db.update(app.tasks, row.id, { completed: false }));
    await creator.expectDenied(db => db.delete(app.tasks, row.id));
    expect(await creator.one(app.tasks.where({ id: row.id }), { tier: "remote" })).toMatchObject({
      id: row.id, title: "Fixture", completed: true,
    });
  } finally {
    await policy.shutdown();
  }
});
