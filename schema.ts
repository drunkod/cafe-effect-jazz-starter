import { schema as s } from "jazz-tools";

export const schema = s.defineSchema({
  tasks: s.table({ title: s.string(), completed: s.boolean() }),
});

// Immutable system creator, not a mutable owner supplied by a client.
const ownRow = { "$createdBy.account": schema.session.user };
export const permissions = schema.definePermissions({
  tasks: { read: ownRow, insert: true, update: ownRow, delete: false },
});
