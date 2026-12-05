"use client";

import { useActionState } from "react";
import { updateProfile, changePassword } from "@/server/account-actions";
import { savePost, saveUser } from "@/server/admin-actions";
import { login, register } from "@/server/auth-actions";
import { sendMessage } from "@/server/contact-actions";
import { saveEntry } from "@/server/entry-actions";
import { SITES, needsClinician } from "@/lib/pain";
import type { FormState } from "@/lib/types";

const initial: FormState = { error: "" };

function Alert({ error }: { error: string }) {
  if (!error) return null;
  return (
    <p className="note-bad" role="alert">
      {error}
    </p>
  );
}

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(login, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <input type="hidden" name="next" value={next} />
      <label>
        Email
        <input name="email" type="email" autoComplete="username" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="current-password" required minLength={8} />
      </label>
      <button className="btn btn-rust" type="submit" disabled={pending}>
        {pending ? "Checking…" : "Sign in"}
      </button>
    </form>
  );
}

export function RegisterForm() {
  const [state, action, pending] = useActionState(register, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Name
        <input name="name" required minLength={2} maxLength={80} />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="new-password" required minLength={8} maxLength={72} />
      </label>
      <button className="btn btn-rust" type="submit" disabled={pending}>
        {pending ? "Opening…" : "Open a margin"}
      </button>
    </form>
  );
}

export function ContactForm({ name, email }: { name: string; email: string }) {
  const [state, action, pending] = useActionState(sendMessage, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Name
        <input name="name" defaultValue={name} required />
      </label>
      <label>
        Email
        <input name="email" type="email" defaultValue={email} required />
      </label>
      <label>
        Subject
        <input name="subject" required />
      </label>
      <label>
        Message
        <textarea name="message" required minLength={10} />
      </label>
      <button className="btn btn-rust" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

export function EntryForm({
  entry,
  owners,
  canAssign,
  defaultOwnerId,
  surface,
}: {
  entry?: { id: string; loggedOn: string; site: string; score: number; note: string; userId: string };
  owners: { id: string; name: string; email: string }[];
  canAssign: boolean;
  defaultOwnerId: string;
  surface: "desk" | "admin";
}) {
  const [state, action, pending] = useActionState(saveEntry, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      {entry ? <input type="hidden" name="id" value={entry.id} /> : null}
      <input type="hidden" name="surface" value={surface} />
      <div className="inline-fields">
        <label>
          Day
          <input name="loggedOn" type="date" required defaultValue={entry?.loggedOn ?? ""} />
        </label>
        <label>
          Site
          <select name="site" required defaultValue={entry?.site ?? "lower-back"}>
            {SITES.map((site) => (
              <option key={site.key} value={site.key}>
                {site.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Score, 0 to 10
        <select name="score" required defaultValue={String(entry?.score ?? 0)}>
          {Array.from({ length: 11 }, (_, score) => (
            <option key={score} value={score}>
              {score}
              {needsClinician(score) ? " — Contact your clinician." : ""}
            </option>
          ))}
        </select>
      </label>
      <p className="muted">A 9 or a 10 only adds the line “Contact your clinician.” This form does not prescribe pain medicine.</p>
      {canAssign ? (
        <label>
          Person
          <select name="ownerId" defaultValue={entry?.userId ?? defaultOwnerId}>
            {owners.map((owner) => (
              <option key={owner.id} value={owner.id}>
                {owner.name} · {owner.email}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <input type="hidden" name="ownerId" value={defaultOwnerId} />
      )}
      <label>
        Note
        <textarea name="note" maxLength={500} defaultValue={entry?.note ?? ""} placeholder="What you want to remember about this day. Not a treatment plan." />
      </label>
      <button className="btn btn-rust" type="submit" disabled={pending}>
        {pending ? "Saving…" : entry ? "Save line" : "Log line"}
      </button>
    </form>
  );
}

export function ProfileForm({
  name,
  phone,
  address,
  notifyOnInsight,
}: {
  name: string;
  phone: string;
  address: string;
  notifyOnInsight: boolean;
}) {
  const [state, action, pending] = useActionState(updateProfile, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Name
        <input name="name" defaultValue={name} required minLength={2} />
      </label>
      <label>
        Phone
        <input name="phone" defaultValue={phone} />
      </label>
      <label>
        Address
        <input name="address" defaultValue={address} />
      </label>
      <label className="check-list">
        <span style={{ display: "flex", gap: "0.5rem" }}>
          <input type="checkbox" name="notifyOnInsight" defaultChecked={notifyOnInsight} />
          Notify me when a week insight changes
        </span>
      </label>
      <button className="btn btn-rust" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save profile"}
      </button>
    </form>
  );
}

export function PasswordForm() {
  const [state, action, pending] = useActionState(changePassword, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Current password
        <input name="current" type="password" autoComplete="current-password" required />
      </label>
      <label>
        New password
        <input name="next" type="password" autoComplete="new-password" required minLength={8} maxLength={72} />
      </label>
      <button className="btn btn-rust" type="submit" disabled={pending}>
        {pending ? "Updating…" : "Change password"}
      </button>
    </form>
  );
}

export function UserForm({
  user,
  roles,
}: {
  user?: {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    roleId: string;
    active: boolean;
    notifyOnInsight: boolean;
  };
  roles: { id: string; name: string }[];
}) {
  const [state, action, pending] = useActionState(saveUser, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      {user ? <input type="hidden" name="id" value={user.id} /> : null}
      <label>
        Name
        <input name="name" defaultValue={user?.name ?? ""} required />
      </label>
      <label>
        Email
        <input name="email" type="email" defaultValue={user?.email ?? ""} required />
      </label>
      <div className="inline-fields">
        <label>
          Phone
          <input name="phone" defaultValue={user?.phone ?? ""} />
        </label>
        <label>
          Role
          <select name="roleId" defaultValue={user?.roleId ?? roles[0]?.id}>
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Address
        <input name="address" defaultValue={user?.address ?? ""} />
      </label>
      <label>
        {user ? "Replacement password (optional)" : "Password"}
        <input name="password" type="password" autoComplete="new-password" minLength={user ? undefined : 8} />
      </label>
      <label>
        <span style={{ display: "flex", gap: "0.5rem" }}>
          <input type="checkbox" name="active" defaultChecked={user?.active ?? true} /> Active
        </span>
      </label>
      <label>
        <span style={{ display: "flex", gap: "0.5rem" }}>
          <input type="checkbox" name="notifyOnInsight" defaultChecked={user?.notifyOnInsight ?? true} /> Week insight notices
        </span>
      </label>
      <button className="btn btn-rust" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save account"}
      </button>
    </form>
  );
}

export function PostForm({
  post,
}: {
  post?: { id: string; title: string; slug: string; excerpt: string; content: string; authorName: string; published: boolean };
}) {
  const [state, action, pending] = useActionState(savePost, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      {post?.id ? <input type="hidden" name="id" value={post.id} /> : null}
      <label>
        Title
        <input name="title" defaultValue={post?.title ?? ""} required />
      </label>
      <label>
        Slug
        <input name="slug" defaultValue={post?.slug ?? ""} placeholder="Leave blank to build it from the title" />
      </label>
      <label>
        Excerpt
        <textarea name="excerpt" defaultValue={post?.excerpt ?? ""} required />
      </label>
      <label>
        Body
        <textarea name="content" defaultValue={post?.content ?? ""} required style={{ minHeight: "16rem" }} />
      </label>
      <label>
        Author name
        <input name="authorName" defaultValue={post?.authorName ?? ""} />
      </label>
      <label>
        <span style={{ display: "flex", gap: "0.5rem" }}>
          <input type="checkbox" name="published" defaultChecked={post?.published ?? false} /> Published
        </span>
      </label>
      <button className="btn btn-rust" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save post"}
      </button>
    </form>
  );
}
