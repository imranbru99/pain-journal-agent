export type AppRole = "ADMIN" | "STAFF" | "USER";

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  phone: string;
  address: string;
  notifyOnInsight: boolean;
  role: AppRole;
  permissions: string[];
};

export type FormState = { error: string };

export type EntryRow = {
  id: string;
  loggedOn: Date;
  site: string;
  score: number;
  note: string;
  userId: string;
  user?: { name: string; email: string };
};
