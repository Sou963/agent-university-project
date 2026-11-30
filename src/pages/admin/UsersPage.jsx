import React, { useEffect, useMemo, useState } from "react";
import { Eye, Search, ShieldCheck, Trash2, UserX, UserCheck } from "lucide-react";
import { toast } from "sonner";
import PageHeader from "../../components/common/PageHeader";
import Card from "../../components/common/Card";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import Badge from "../../components/common/Badge";
import Avatar from "../../components/common/Avatar";
import Modal from "../../components/common/Modal";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import EmptyState from "../../components/common/EmptyState";
import Skeleton from "../../components/common/Skeleton";
import { adminService } from "../../services/adminService";
import { USER_ROLES } from "../../utils/constants";
import { formatDate, formatRelative } from "../../utils/formatDate";
import { matchesSearch } from "../../utils/helpers";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [detail, setDetail] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      setUsers(await adminService.getUsers());
    } catch {
      toast.error("Could not load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(
    () => users.filter((user) => matchesSearch(user, search, ["name", "email", "role"])),
    [users, search]
  );

  const update = async (id, payload, message) => {
    setBusyId(id);
    try {
      const updated = await adminService.updateUser(id, payload);
      setUsers((current) =>
        current.map((user) => (user.id === id ? { ...user, ...updated } : user))
      );
      if (detail?.id === id) setDetail({ ...detail, ...updated });
      toast.success(message);
    } catch {
      toast.error("Could not update user");
    } finally {
      setBusyId(null);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setBusyId(deleteTarget.id);
    try {
      await adminService.deleteUser(deleteTarget.id);
      setUsers((current) => current.filter((user) => user.id !== deleteTarget.id));
      toast.success("User deleted");
    } catch {
      toast.error("Could not delete user");
    } finally {
      setBusyId(null);
      setDeleteTarget(null);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Administration"
        title="User management"
        description="View accounts, change roles and control access. Role changes are enforced by the backend."
      />

      <div className="mb-4 w-full sm:w-80">
        <Input
          icon={Search}
          placeholder="Search users…"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <Card className="overflow-hidden">
        {loading ? (
          <div className="space-y-2 p-4">
            {[0, 1, 2, 3, 4].map((index) => (
              <Skeleton key={index} className="h-14 w-full" />
            ))}
          </div>
        ) : filtered.length ? (
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full min-w-[720px] text-left">
              <thead>
                <tr className="border-b border-line bg-bg-elevated/60 text-[10px] uppercase tracking-wider text-faint">
                  <th className="px-4 py-3 font-semibold">User</th>
                  <th className="px-4 py-3 font-semibold">Role</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Usage</th>
                  <th className="px-4 py-3 font-semibold">Joined</th>
                  <th className="px-4 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filtered.map((user) => (
                  <tr key={user.id} className="transition hover:bg-surface-hover">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <Avatar name={user.name} size="sm" />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-fg">{user.name}</p>
                          <p className="truncate text-[10px] text-faint">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={user.role}
                        disabled={busyId === user.id}
                        onChange={(event) =>
                          update(user.id, { role: event.target.value }, "Role updated")
                        }
                        className="rounded-lg border border-line bg-bg-elevated px-2 py-1 text-[11px] text-fg outline-none focus:border-accent"
                      >
                        {[...new Set([...USER_ROLES, "moderator"])].map((role) => (
                          <option key={role} value={role}>
                            {role}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() =>
                          update(user.id, { active: !user.active }, "Access updated")
                        }
                        disabled={busyId === user.id}
                      >
                        <Badge tone={user.active ? "success" : "danger"} dot>
                          {user.active ? "Active" : "Inactive"}
                        </Badge>
                      </button>
                    </td>
                    <td className="px-4 py-3 text-[11px] text-muted">
                      {user.conversations} chats · {user.messages} msgs
                    </td>
                    <td className="px-4 py-3 text-[11px] text-muted">
                      {formatDate(user.createdAt)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-0.5">
                        <button
                          onClick={() => setDetail(user)}
                          className="rounded-lg p-2 text-faint hover:bg-surface-strong hover:text-fg"
                          aria-label="View user details"
                          title="Details"
                        >
                          <Eye className="size-3.5" />
                        </button>
                        <button
                          onClick={() =>
                            update(user.id, { active: !user.active }, "Access updated")
                          }
                          className="rounded-lg p-2 text-faint hover:bg-surface-strong hover:text-warning"
                          aria-label="Toggle active status"
                          title={user.active ? "Deactivate" : "Activate"}
                        >
                          {user.active ? (
                            <UserX className="size-3.5" />
                          ) : (
                            <UserCheck className="size-3.5" />
                          )}
                        </button>
                        <button
                          onClick={() => setDeleteTarget(user)}
                          className="rounded-lg p-2 text-faint hover:bg-danger/10 hover:text-danger"
                          aria-label="Delete user"
                          title="Delete"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState
            icon={ShieldCheck}
            title="No users found"
            description={search ? "Try another search term." : "No accounts are registered yet."}
          />
        )}
      </Card>

      <Modal
        open={Boolean(detail)}
        onClose={() => setDetail(null)}
        title="User details"
        size="sm"
      >
        {detail && (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Avatar name={detail.name} size="lg" />
              <div>
                <p className="text-sm font-semibold text-fg">{detail.name}</p>
                <p className="text-xs text-muted">{detail.email}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              {[
                ["Role", detail.role],
                ["Status", detail.active ? "Active" : "Inactive"],
                ["Conversations", detail.conversations],
                ["Messages", detail.messages],
                ["Joined", formatDate(detail.createdAt)],
                ["Last seen", formatRelative(detail.createdAt)],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-line bg-bg-elevated p-2.5">
                  <p className="text-faint">{label}</p>
                  <p className="mt-0.5 font-semibold capitalize text-fg">{value}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        loading={Boolean(busyId)}
        title="Delete user?"
        message={`${deleteTarget?.name || "This user"} and their data will be removed.`}
        confirmLabel="Delete"
      />
    </div>
  );
}
