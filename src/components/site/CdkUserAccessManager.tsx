import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CDK_PROJECT_ADMIN_EMAIL } from "@/lib/projects-admin";
import {
  canChangeCdkUserRole,
  isCdkUserRole,
  isValidCdkUserEmail,
  type CdkUserRole,
  type ManagedCdkUser,
} from "@/lib/cdk-user-access";
import { inviteOrSetCdkUserRole, listCdkUsers } from "@/lib/cdk-users.functions";

type Feedback = { kind: "success" | "error"; message: string };

function roleLabel(role: CdkUserRole): string {
  return role === "super_admin" ? "Super Admin" : "Admin";
}

export function CdkUserAccessManager({ currentUserId }: { currentUserId: string }) {
  const loadUsers = useServerFn(listCdkUsers);
  const saveRole = useServerFn(inviteOrSetCdkUserRole);
  const [members, setMembers] = useState<ManagedCdkUser[]>([]);
  const [roleEdits, setRoleEdits] = useState<Record<string, CdkUserRole>>({});
  const [email, setEmail] = useState("");
  const [newRole, setNewRole] = useState<CdkUserRole>("admin");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [busyUserId, setBusyUserId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const superAdminCount = members.filter((member) => member.role === "super_admin").length;

  const refreshUsers = useCallback(async () => {
    setLoading(true);
    try {
      setMembers(await loadUsers());
    } catch {
      setFeedback({ kind: "error", message: "Team access could not be loaded. Please refresh and try again." });
    } finally {
      setLoading(false);
    }
  }, [loadUsers]);

  useEffect(() => {
    void refreshUsers();
  }, [refreshUsers]);

  async function handleAddOrUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);
    const normalizedEmail = email.trim().toLowerCase();
    if (!isValidCdkUserEmail(normalizedEmail)) {
      setFeedback({ kind: "error", message: "Enter a valid email address." });
      return;
    }

    setSaving(true);
    try {
      const result = await saveRole({ data: { email: normalizedEmail, role: newRole } });
      setFeedback({
        kind: "success",
        message: result.invited
          ? `Invitation sent to ${result.email} as ${roleLabel(result.role)}.`
          : `Access updated for ${result.email}.`,
      });
      setEmail("");
      setNewRole("admin");
      await refreshUsers();
    } catch (error) {
      setFeedback({
        kind: "error",
        message: error instanceof Error ? error.message : "Access could not be saved. Please try again.",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleRoleSave(member: ManagedCdkUser) {
    const role = roleEdits[member.id] ?? member.role;
    if (role === member.role) return;

    setBusyUserId(member.id);
    setFeedback(null);
    try {
      const result = await saveRole({ data: { email: member.email, role } });
      setFeedback({ kind: "success", message: `Access updated for ${result.email} to ${roleLabel(result.role)}.` });
      setRoleEdits((current) => {
        const next = { ...current };
        delete next[member.id];
        return next;
      });
      await refreshUsers();
    } catch (error) {
      setFeedback({
        kind: "error",
        message: error instanceof Error ? error.message : "The role could not be saved. Please try again.",
      });
    } finally {
      setBusyUserId(null);
    }
  }

  return (
    <section className="mt-16 border-t border-border pt-10" aria-labelledby="team-access-title">
      <div className="grid gap-10 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <p className="eyebrow">Super Admin</p>
          <h3 id="team-access-title" className="mt-3 font-display text-3xl">Team access</h3>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
            New email addresses receive an invitation. Existing accounts can be assigned Admin or Super Admin access.
          </p>
          <form onSubmit={handleAddOrUpdate} className="mt-7 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="team-member-email">Email address</Label>
              <Input
                id="team-member-email"
                type="email"
                autoComplete="off"
                maxLength={255}
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="team-member-role">Role</Label>
              <Select value={newRole} onValueChange={(value) => { if (isCdkUserRole(value)) setNewRole(value); }}>
                <SelectTrigger id="team-member-role" aria-label="Role for new team member">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="super_admin">Super Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {feedback && <FeedbackMessage feedback={feedback} />}
            <Button type="submit" disabled={saving}>
              <UserPlus aria-hidden /> {saving ? "Saving…" : "Add or update access"}
            </Button>
          </form>
        </div>

        <div>
          <div className="flex items-baseline justify-between gap-4">
            <div>
              <p className="eyebrow">CDK accounts</p>
              <h4 className="mt-3 font-display text-2xl">{members.length} {members.length === 1 ? "account" : "accounts"}</h4>
            </div>
            {loading && <span className="text-xs text-muted-foreground">Loading…</span>}
          </div>
          {!loading && members.length === 0 ? (
            <p className="mt-6 border-y border-border py-8 text-sm text-muted-foreground">No accounts with a CDK role yet.</p>
          ) : (
            <div className="mt-6 divide-y divide-border border-y border-border">
              {members.map((member) => {
                const selectedRole = roleEdits[member.id] ?? member.role;
                const protectedAccount = member.email.toLowerCase() === CDK_PROJECT_ADMIN_EMAIL;
                const isCurrentUser = member.id === currentUserId;
                const roleLocked = protectedAccount || isCurrentUser;
                const canAssignAdmin = canChangeCdkUserRole({
                  actorUserId: currentUserId,
                  targetUserId: member.id,
                  targetEmail: member.email,
                  targetCurrentRole: member.role,
                  requestedRole: "admin",
                  superAdminCount,
                });
                const canSaveSelectedRole = canChangeCdkUserRole({
                  actorUserId: currentUserId,
                  targetUserId: member.id,
                  targetEmail: member.email,
                  targetCurrentRole: member.role,
                  requestedRole: selectedRole,
                  superAdminCount,
                });
                return (
                  <div key={member.id} className="grid gap-3 py-4 sm:grid-cols-[minmax(0,1fr)_180px_auto] sm:items-center">
                    <div className="min-w-0">
                      <p className="break-all text-sm">{member.email}</p>
                      {roleLocked && (
                        <p className="mt-1 text-xs text-muted-foreground">
                          {protectedAccount ? "Designated Super Admin" : "Your own access cannot be changed here"}
                        </p>
                      )}
                    </div>
                    <Select
                      value={selectedRole}
                      disabled={roleLocked || busyUserId === member.id}
                      onValueChange={(value) => {
                        if (isCdkUserRole(value)) setRoleEdits((current) => ({ ...current, [member.id]: value }));
                      }}
                    >
                      <SelectTrigger aria-label={`Role for ${member.email}`}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="admin" disabled={!canAssignAdmin}>Admin</SelectItem>
                        <SelectItem value="super_admin">Super Admin</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button
                      type="button"
                      variant="outline"
                      disabled={roleLocked || busyUserId === member.id || selectedRole === member.role || !canSaveSelectedRole}
                      onClick={() => void handleRoleSave(member)}
                    >
                      {busyUserId === member.id ? "Saving…" : "Save role"}
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function FeedbackMessage({ feedback }: { feedback: Feedback }) {
  return (
    <p aria-live="polite" className={feedback.kind === "error" ? "text-sm text-destructive" : "text-sm text-foreground"}>
      {feedback.message}
    </p>
  );
}