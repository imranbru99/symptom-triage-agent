import { ActionForm } from "@/components/action-form";
import { SubmitButton } from "@/components/submit-button";
import { updateProfileAction, changePasswordAction } from "@/server/account-actions";

export function ProfileForms({ user }: { user: { name: string; email: string; title: string; phone: string } }) {
  return (
    <div className="grid-2">
      <ActionForm action={updateProfileAction} className="stack card">
        <h2>Profile</h2>
        <label>
          <span>Name</span>
          <input name="name" defaultValue={user.name} required />
        </label>
        <label>
          <span>Email</span>
          <input value={user.email} readOnly />
        </label>
        <label>
          <span>Title</span>
          <input name="title" defaultValue={user.title} />
        </label>
        <label>
          <span>Phone</span>
          <input name="phone" defaultValue={user.phone} />
        </label>
        <SubmitButton>Save profile</SubmitButton>
      </ActionForm>
      <ActionForm action={changePasswordAction} className="stack card">
        <h2>Password</h2>
        <label>
          <span>Current password</span>
          <input name="current" type="password" autoComplete="current-password" required />
        </label>
        <label>
          <span>New password</span>
          <input name="next" type="password" autoComplete="new-password" required />
        </label>
        <label>
          <span>Confirm</span>
          <input name="confirm" type="password" autoComplete="new-password" required />
        </label>
        <SubmitButton>Update password</SubmitButton>
      </ActionForm>
    </div>
  );
}
