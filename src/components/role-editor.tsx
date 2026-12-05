import { ActionForm } from "@/components/action-form";
import { SubmitButton } from "@/components/submit-button";
import { STAFF_DENIED } from "@/lib/constants";
import { saveRoleAction } from "@/server/admin-actions";

export function RoleEditor({
  role,
  permissions,
}: {
  role?: { id: string; name: string; description: string; system: boolean; permissionIds: string[] };
  permissions: { id: string; key: string; description: string }[];
}) {
  const selected = new Set(role?.permissionIds ?? []);
  return (
    <ActionForm action={saveRoleAction} className="stack card">
      {role ? <input type="hidden" name="id" value={role.id} /> : null}
      {role ? (
        <p>
          <span className="fine">Name</span>
          <br />
          <strong>{role.name}</strong>
          {role.system ? <span className="fine"> · built in</span> : null}
        </p>
      ) : (
        <label>
          <span>Name</span>
          <input name="name" placeholder="REVIEWER" required />
        </label>
      )}
      <label>
        <span>Description</span>
        <textarea name="description" defaultValue={role?.description ?? ""} required />
      </label>
      <fieldset className="stack" style={{ border: 0, padding: 0 }}>
        <legend className="kicker">Permissions</legend>
        {permissions.map((permission) => {
          const lockedStaff = role?.name === "STAFF" && STAFF_DENIED.has(permission.key as never);
          const lockedAdmin = role?.name === "ADMIN" && (permission.key === "users.delete" || permission.key === "roles.manage");
          return (
            <label key={permission.id} className="check">
              <input
                type="checkbox"
                name="permission"
                value={permission.key}
                defaultChecked={selected.has(permission.id) || lockedAdmin}
                disabled={lockedStaff}
              />
              <span>
                {permission.key}
                <span className="fine"> — {permission.description}</span>
                {lockedStaff ? <span className="fine"> Staff cannot hold this.</span> : null}
                {lockedAdmin ? <span className="fine"> Administrators keep this.</span> : null}
              </span>
            </label>
          );
        })}
      </fieldset>
      <SubmitButton>{role ? "Save role" : "Create role"}</SubmitButton>
    </ActionForm>
  );
}
