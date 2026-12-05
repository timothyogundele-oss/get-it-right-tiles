import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import type { User } from "@supabase/supabase-js";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";
import {
  isCdkUserRole,
  isValidCdkUserEmail,
  normalizeCdkUserEmail,
  type CdkUserRole,
  type ManagedCdkUser,
} from "@/lib/cdk-user-access";

const USERS_PER_PAGE = 1000;
const MAX_USER_PAGES = 100;

export const listCdkUsers = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<ManagedCdkUser[]> => {
    const { data: isSuperAdmin, error: accessError } = await context.supabase.rpc("is_cdk_super_admin");
    if (accessError || !isSuperAdmin) throw new Error("Only Super Admins can view team access.");

    const { data: roleRows, error: rolesError } = await context.supabase
      .from("user_roles")
      .select("user_id, role");
    if (rolesError) throw new Error("Team access could not be loaded.");

    const roleByUser = new Map<string, CdkUserRole>();
    for (const row of roleRows ?? []) roleByUser.set(row.user_id, row.role);
    if (roleByUser.size === 0) return [];

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const members = new Map<string, ManagedCdkUser>();

    for (let page = 1; page <= MAX_USER_PAGES; page += 1) {
      const { data, error } = await supabaseAdmin.auth.admin.listUsers({ page, perPage: USERS_PER_PAGE });
      if (error) {
        console.error("Could not load CDK team account details.");
        throw new Error("Team access could not be loaded.");
      }

      for (const account of data.users) {
        const role = roleByUser.get(account.id);
        if (role && account.email) members.set(account.id, { id: account.id, email: account.email, role });
      }

      if (members.size >= roleByUser.size || data.users.length < USERS_PER_PAGE) break;
    }

    return [...members.values()].sort((first, second) => first.email.localeCompare(second.email));
  });

export const inviteOrSetCdkUserRole = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => {
    if (typeof input !== "object" || input === null) throw new Error("Enter a valid email address and role.");
    const candidate = input as Record<string, unknown>;
    if (typeof candidate.email !== "string") throw new Error("Enter a valid email address.");
    const email = normalizeCdkUserEmail(candidate.email);
    if (!isValidCdkUserEmail(email)) throw new Error("Enter a valid email address.");
    const role = candidate.role;
    if (!isCdkUserRole(role)) throw new Error("Choose Admin or Super Admin.");
    return { email, role };
  })
  .handler(async ({ data, context }) => {
    const { data: isSuperAdmin, error: accessError } = await context.supabase.rpc("is_cdk_super_admin");
    if (accessError || !isSuperAdmin) throw new Error("Only Super Admins can manage team access.");

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    let targetUser: User | null = null;

    for (let page = 1; page <= MAX_USER_PAGES; page += 1) {
      const { data: pageData, error } = await supabaseAdmin.auth.admin.listUsers({ page, perPage: USERS_PER_PAGE });
      if (error) {
        console.error("Could not find the CDK account for a role change.");
        throw new Error("The account could not be checked. Please try again.");
      }

      targetUser = pageData.users.find(
        (account) => normalizeCdkUserEmail(account.email ?? "") === data.email,
      ) ?? null;
      if (targetUser || pageData.users.length < USERS_PER_PAGE) break;
    }

    let invited = false;
    if (!targetUser) {
      const request = getRequest();
      if (!request) throw new Error("The invitation could not be prepared. Please try again.");
      const redirectTo = new URL("/admin/projects", request.url).toString();
      const { data: invitation, error } = await supabaseAdmin.auth.admin.inviteUserByEmail(data.email, { redirectTo });
      if (error || !invitation.user) {
        console.error("Could not send a CDK team invitation.");
        throw new Error("The invitation could not be sent. Check the email address and try again.");
      }
      targetUser = invitation.user;
      invited = true;
    }

    const role: Database["public"]["Enums"]["app_role"] = data.role;
    const { error: roleError } = await context.supabase.rpc("set_cdk_user_role", {
      _target_user_id: targetUser.id,
      _role: role,
    });

    if (roleError) {
      if (invited) {
        const { error: cleanupError } = await supabaseAdmin.auth.admin.deleteUser(targetUser.id);
        if (cleanupError) console.error("An unassigned CDK invitation could not be removed.");
      }
      console.error("Could not save a CDK team role.");
      throw new Error("The role could not be saved. Refresh the team list and try again.");
    }

    return { email: targetUser.email ?? data.email, role, invited };
  });