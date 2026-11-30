import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronUp, LogOut, Settings, User as UserIcon } from "lucide-react";
import { toast } from "sonner";
import Avatar from "../common/Avatar";
import ConfirmDialog from "../common/ConfirmDialog";
import { useAuth } from "../../hooks/useAuth";

export default function UserMenu() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onClick = (event) => {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  if (!user) return null;

  const doLogout = async () => {
    setConfirmLogout(false);
    await logout();
    toast.success("Signed out successfully");
    navigate("/login");
  };

  return (
    <>
      <div className="relative" ref={ref}>
        {open && (
          <div className="absolute bottom-full left-0 right-0 z-40 mb-2 overflow-hidden rounded-xl border border-line bg-surface p-1.5 shadow-xl fade-in">
            <div className="border-b border-line px-2.5 py-2">
              <p className="truncate text-xs font-semibold text-fg">{user.name}</p>
              <p className="truncate text-[11px] text-muted">{user.email}</p>
            </div>
            <button
              onClick={() => {
                setOpen(false);
                navigate("/profile");
              }}
              className="mt-1 flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs text-muted transition hover:bg-surface-hover hover:text-fg"
            >
              <UserIcon className="size-4" /> Profile
            </button>
            <button
              onClick={() => {
                setOpen(false);
                navigate("/settings");
              }}
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs text-muted transition hover:bg-surface-hover hover:text-fg"
            >
              <Settings className="size-4" /> Settings
            </button>
            <button
              onClick={() => {
                setOpen(false);
                setConfirmLogout(true);
              }}
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs text-danger transition hover:bg-danger/10"
            >
              <LogOut className="size-4" /> Log out
            </button>
          </div>
        )}
        <button
          onClick={() => setOpen((value) => !value)}
          className="flex w-full items-center gap-2.5 rounded-xl p-2 text-left transition hover:bg-surface-hover"
        >
          <Avatar name={user.name} src={user.avatar} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-fg">{user.name}</p>
            <p className="truncate text-[10px] text-faint">{user.role}</p>
          </div>
          <ChevronUp className={`size-4 text-faint transition ${open ? "rotate-180" : ""}`} />
        </button>
      </div>
      <ConfirmDialog
        open={confirmLogout}
        onClose={() => setConfirmLogout(false)}
        onConfirm={doLogout}
        title="Sign out?"
        message="You will need to sign in again to continue."
        confirmLabel="Sign out"
      />
    </>
  );
}
