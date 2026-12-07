
"use client";

import { FormEvent, useState } from "react";
import { useAuth, useRequireAuth } from "../../lib/auth";

const API =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://quantuminsight-backend.onrender.com";

const cardStyle: React.CSSProperties = {
  boxSizing: "border-box",
  width: "100%",
  maxWidth: "100%",
  minWidth: 0,
  padding: "24px",
  overflow: "hidden",
};

const inputClass =
  "block w-full min-w-0 max-w-full box-border rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/10";

const labelClass =
  "mb-2 block text-sm font-medium text-slate-300";

export default function SettingsPage() {
  useRequireAuth();

  const { user, token, logout } = useAuth();

  const [name, setName] = useState(user?.name || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [nameLoading, setNameLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);

  const [nameMessage, setNameMessage] = useState("");
  const [nameError, setNameError] = useState("");

  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [showDeleteAccount, setShowDeleteAccount] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  async function handleNameChange(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setNameMessage("");
    setNameError("");

    const trimmedName = name.trim();

    if (trimmedName.length < 2) {
      setNameError("Name must contain at least 2 characters.");
      return;
    }

    setNameLoading(true);

    try {
      const response = await fetch(
        `${API}/api/auth/profile/name`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: trimmedName,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.detail || "Unable to update your name."
        );
      }

      setNameMessage("Name updated successfully.");
      setName(data.user?.name || trimmedName);

      window.location.reload();
    } catch (error) {
      setNameError(
        error instanceof Error
          ? error.message
          : "Unable to update your name."
      );
    } finally {
      setNameLoading(false);
    }
  }

  async function handlePasswordChange(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setPasswordMessage("");
    setPasswordError("");

    if (newPassword.length < 8) {
      setPasswordError(
        "New password must contain at least 8 characters."
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }

    setPasswordLoading(true);

    try {
      const response = await fetch(
        `${API}/api/auth/profile/password`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            current_password: currentPassword,
            new_password: newPassword,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.detail || "Unable to change password."
        );
      }

      setPasswordMessage("Password changed successfully.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      setPasswordError(
        error instanceof Error
          ? error.message
          : "Unable to change password."
      );
    } finally {
      setPasswordLoading(false);
    }
  }

  async function handleDeleteAccount() {
    setDeleteError("");

    if (!deletePassword) {
      setDeleteError("Please enter your current password.");
      return;
    }

    setDeleteLoading(true);

    try {
      const response = await fetch(
        `${API}/api/auth/account`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            password: deletePassword,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.detail || "Unable to delete your account."
        );
      }

      localStorage.removeItem("qi_token");
      sessionStorage.clear();

      await logout();

      window.location.href = "/login";
    } catch (error) {
      setDeleteError(
        error instanceof Error
          ? error.message
          : "Unable to delete your account."
      );
    } finally {
      setDeleteLoading(false);
    }
  }

  if (!user) {
    return null;
  }

  return (
    <main
      className="settings-page mx-auto flex w-full min-w-0 max-w-5xl flex-col gap-6"
      style={{
        boxSizing: "border-box",
        width: "100%",
        maxWidth: "1024px",
        minWidth: 0,
        padding: "0 12px",
        overflowX: "clip",
      }}
    >
      {/* PAGE HEADER */}
      <section className="w-full min-w-0">
        <div className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
          Account
        </div>

        <h1 className="mt-2 text-3xl font-semibold text-white">
          Settings
        </h1>

        <p className="mt-2 max-w-full break-words text-sm leading-6 text-slate-400">
          Manage your QuantumInsight profile and account security.
        </p>
      </section>

      {/* PROFILE CARD */}
      <section
        className="card w-full min-w-0 max-w-full rounded-2xl"
        style={cardStyle}
      >
        <div className="flex w-full min-w-0 flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-cyan-500/15 text-2xl font-semibold text-cyan-300 ring-1 ring-cyan-400/20">
            {user.name?.charAt(0)?.toUpperCase() || "U"}
          </div>

          <div className="w-full min-w-0 flex-1">
            <h2 className="max-w-full break-words text-xl font-semibold text-white">
              {user.name}
            </h2>

            <p className="mt-1 max-w-full break-all text-sm leading-6 text-slate-400">
              {user.email}
            </p>
          </div>
        </div>
      </section>

      {/* PROFILE INFORMATION */}
      <section
        className="card w-full min-w-0 max-w-full rounded-2xl"
        style={cardStyle}
      >
        <div className="mb-6 min-w-0">
          <h2 className="break-words text-xl font-semibold text-white">
            Profile Information
          </h2>

          <p className="mt-1 break-words text-sm leading-6 text-slate-400">
            Update the name displayed across QuantumInsight.
          </p>
        </div>

        <form
          onSubmit={handleNameChange}
          className="flex w-full min-w-0 flex-col gap-5"
        >
          <div className="w-full min-w-0">
            <label htmlFor="name" className={labelClass}>
              Name
            </label>

            <input
              id="name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={80}
              className={inputClass}
              placeholder="Enter your name"
              autoComplete="name"
            />
          </div>

          {nameError && (
            <div className="w-full min-w-0 break-words rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm leading-6 text-red-500">
              {nameError}
            </div>
          )}

          {nameMessage && (
            <div className="w-full min-w-0 break-words rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm leading-6 text-emerald-500">
              {nameMessage}
            </div>
          )}

          <div>
            <button
              type="submit"
              disabled={nameLoading}
              className="max-w-full rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {nameLoading ? "Saving..." : "Save Name"}
            </button>
          </div>
        </form>
      </section>

      {/* CHANGE PASSWORD */}
      <section
        className="card w-full min-w-0 max-w-full rounded-2xl"
        style={cardStyle}
      >
        <div className="mb-6 min-w-0">
          <h2 className="break-words text-xl font-semibold text-white">
            Change Password
          </h2>

          <p className="mt-1 break-words text-sm leading-6 text-slate-400">
            Update your password to keep your account secure.
          </p>
        </div>

        <form
          onSubmit={handlePasswordChange}
          className="flex w-full min-w-0 flex-col gap-5"
        >
          <div className="w-full min-w-0">
            <label
              htmlFor="current-password"
              className={labelClass}
            >
              Current Password
            </label>

            <input
              id="current-password"
              type="password"
              value={currentPassword}
              onChange={(event) =>
                setCurrentPassword(event.target.value)
              }
              maxLength={128}
              className={inputClass}
              placeholder="Enter current password"
              autoComplete="current-password"
            />
          </div>

          <div className="w-full min-w-0">
            <label
              htmlFor="new-password"
              className={labelClass}
            >
              New Password
            </label>

            <input
              id="new-password"
              type="password"
              value={newPassword}
              onChange={(event) =>
                setNewPassword(event.target.value)
              }
              minLength={8}
              maxLength={128}
              className={inputClass}
              placeholder="Enter new password"
              autoComplete="new-password"
            />
          </div>

          <div className="w-full min-w-0">
            <label
              htmlFor="confirm-password"
              className={labelClass}
            >
              Confirm New Password
            </label>

            <input
              id="confirm-password"
              type="password"
              value={confirmPassword}
              onChange={(event) =>
                setConfirmPassword(event.target.value)
              }
              minLength={8}
              maxLength={128}
              className={inputClass}
              placeholder="Confirm new password"
              autoComplete="new-password"
            />
          </div>

          {passwordError && (
            <div className="w-full min-w-0 break-words rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm leading-6 text-red-500">
              {passwordError}
            </div>
          )}

          {passwordMessage && (
            <div className="w-full min-w-0 break-words rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm leading-6 text-emerald-500">
              {passwordMessage}
            </div>
          )}

          <div>
            <button
              type="submit"
              disabled={passwordLoading}
              className="max-w-full rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {passwordLoading
                ? "Changing..."
                : "Change Password"}
            </button>
          </div>
        </form>
      </section>

      {/* SIGN OUT */}
      <section
        className="card w-full min-w-0 max-w-full rounded-2xl"
        style={cardStyle}
      >
        <div className="flex w-full min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-semibold text-white">
              Sign Out
            </h2>

            <p className="mt-1 break-words text-sm leading-6 text-slate-400">
              Sign out of your QuantumInsight account on this device.
            </p>
          </div>

          <button
            type="button"
            onClick={logout}
            className="w-fit max-w-full shrink-0 rounded-xl border border-red-400/20 bg-red-400/10 px-5 py-3 text-sm font-semibold text-red-300 transition hover:bg-red-400/20"
          >
            Log out
          </button>
        </div>
      </section>

      {/* DANGER ZONE */}
      <section
        className="w-full min-w-0 max-w-full rounded-2xl border border-red-500/30 bg-red-500/[0.04] shadow-lg shadow-red-950/10"
        style={{
          ...cardStyle,
          padding: "24px",
        }}
      >
        <div className="mb-6 min-w-0">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-red-400/20 bg-red-400/10 text-red-300">
              !
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="break-words text-xl font-semibold text-red-300">
                Danger Zone
              </h2>

              <p className="mt-1 break-words text-sm leading-6 text-slate-400">
                Permanent account and data actions.
              </p>
            </div>
          </div>
        </div>

        {!showDeleteAccount ? (
          <div className="flex w-full min-w-0 flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 flex-1">
              <h3 className="break-words text-base font-semibold text-white">
                Delete Account
              </h3>

              <p className="mt-1 max-w-2xl break-words text-sm leading-6 text-slate-400">
                Permanently delete your QuantumInsight account.
                This action cannot be undone.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowDeleteAccount(true);
                setDeleteError("");
              }}
              className="w-fit max-w-full shrink-0 rounded-xl border border-red-400/30 bg-red-500/10 px-5 py-3 text-sm font-semibold text-red-300 transition hover:bg-red-500/20"
            >
              Delete Account
            </button>
          </div>
        ) : (
          <div className="w-full min-w-0 rounded-2xl border border-red-400/20 bg-slate-950/50 p-5">
            <h3 className="break-words text-lg font-semibold text-white">
              Permanently delete your account?
            </h3>

            <p className="mt-2 break-words text-sm leading-6 text-slate-400">
              This will permanently remove your QuantumInsight
              account. You will be signed out and will not be able
              to recover the account after deletion.
            </p>

            <div className="mt-5 w-full min-w-0">
              <label
                htmlFor="delete-password"
                className={labelClass}
              >
                Confirm your current password
              </label>

              <input
                id="delete-password"
                type="password"
                value={deletePassword}
                onChange={(event) =>
                  setDeletePassword(event.target.value)
                }
                maxLength={128}
                className={inputClass}
                placeholder="Enter your current password"
                autoComplete="current-password"
              />
            </div>

            {deleteError && (
              <div className="mt-4 w-full min-w-0 break-words rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm leading-6 text-red-400">
                {deleteError}
              </div>
            )}

            <div className="mt-5 flex w-full min-w-0 flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  setShowDeleteAccount(false);
                  setDeletePassword("");
                  setDeleteError("");
                }}
                disabled={deleteLoading}
                className="max-w-full rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDeleteAccount}
                disabled={deleteLoading}
                className="max-w-full rounded-xl bg-red-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {deleteLoading
                  ? "Deleting Account..."
                  : "Yes, Delete My Account"}
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
