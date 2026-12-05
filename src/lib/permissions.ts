export const PERMISSIONS = [
  {
    key: "entries.read.own",
    name: "Read own margin",
    description: "View the signed-in person's sites, scores, notes, and week insights.",
  },
  {
    key: "entries.write.own",
    name: "Edit own margin",
    description: "Add, update, and remove the signed-in person's margin lines.",
  },
  {
    key: "entries.read.all",
    name: "Read every margin",
    description: "View entries and week insights for every person on this install.",
  },
  {
    key: "entries.write.all",
    name: "Edit every margin",
    description: "Add, update, and remove margin lines for any person.",
  },
  {
    key: "users.read",
    name: "Read accounts",
    description: "View the account directory.",
  },
  {
    key: "users.write",
    name: "Edit accounts",
    description: "Create accounts and update names, contact details, and role assignment.",
  },
  {
    key: "users.delete",
    name: "Delete accounts",
    description: "Remove an account and its margin. Admins only.",
  },
  {
    key: "roles.write",
    name: "Edit roles",
    description: "Change which permissions a role holds. Admins only.",
  },
  {
    key: "jobs.read",
    name: "Read jobs",
    description: "View the PAIN_WEEK queue.",
  },
  {
    key: "jobs.process",
    name: "Process jobs",
    description: "Run due PAIN_WEEK jobs and enqueue a week.",
  },
  {
    key: "settings.write",
    name: "Edit settings",
    description: "Change install settings, including the insightEnabled flag.",
  },
  {
    key: "blog.write",
    name: "Edit the journal",
    description: "Publish and edit journal posts.",
  },
  {
    key: "content.write",
    name: "Edit site content",
    description: "Edit pricing tiers, quotes, and the media register.",
  },
  {
    key: "notifications.read",
    name: "Read all notices",
    description: "View in-app notices across accounts.",
  },
  {
    key: "audit.read",
    name: "Read the audit log",
    description: "View the audit trail.",
  },
  {
    key: "export.entries",
    name: "Export every margin",
    description: "Download a CSV of every person's entries.",
  },
  {
    key: "messages.read",
    name: "Read contact messages",
    description: "View messages sent from the public contact form.",
  },
] as const;

export type PermissionKey = (typeof PERMISSIONS)[number]["key"];

export const STAFF_EXCLUDED: PermissionKey[] = ["users.delete", "roles.write"];

export const USER_PERMISSIONS: PermissionKey[] = ["entries.read.own", "entries.write.own"];

export function can(user: { role: string; permissions: string[] }, permission: string) {
  return user.role === "ADMIN" || user.permissions.includes(permission);
}

export function isDeskRole(role: string) {
  return role === "ADMIN" || role === "STAFF";
}

export function isAdmin(user: { role: string }) {
  return user.role === "ADMIN";
}
