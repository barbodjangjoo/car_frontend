import { type FormEvent, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserRound } from "lucide-react";
import { updateMe } from "../api";
import { useAuth } from "../auth";
import { GarageShell } from "../components/GarageShell";

function profileInitials(
  firstName: string,
  lastName: string,
  phone: string | undefined,
): string | null {
  const a = firstName.trim().charAt(0);
  const b = lastName.trim().charAt(0);
  if (a && b) {
    return `${a}${b}`;
  }
  if (a) {
    return a;
  }
  const digits = phone?.replace(/\D/g, "") ?? "";
  if (digits.length >= 2) {
    return digits.slice(-2);
  }
  return null;
}

export function Profile() {
  const navigate = useNavigate();
  const { user, signedIn, ready, setUser } = useAuth();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const initials = useMemo(
    () =>
      profileInitials(
        user?.first_name ?? firstName,
        user?.last_name ?? lastName,
        user?.phone_number,
      ),
    [user?.first_name, user?.last_name, user?.phone_number, firstName, lastName],
  );

  const displayName = useMemo(() => {
    const full = [firstName.trim(), lastName.trim()].filter(Boolean).join(" ");
    if (full) {
      return full;
    }
    if (user?.username?.trim()) {
      return user.username.trim();
    }
    return user?.phone_number ?? "";
  }, [firstName, lastName, user?.username, user?.phone_number]);

  useEffect(() => {
    if (!ready) {
      return;
    }
    if (!signedIn) {
      navigate("/login");
      return;
    }
    setFirstName(user?.first_name ?? "");
    setLastName(user?.last_name ?? "");
    setUsername(user?.username ?? "");
    setEmail(user?.email ?? "");
  }, [ready, signedIn, user, navigate]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setMessage("");
    setPending(true);
    try {
      const next = await updateMe({
        first_name: firstName,
        last_name: lastName,
        username: username || null,
        email: email || null,
      });
      setUser(next);
      setMessage("تغییرات ذخیره شد");
    } catch (err) {
      setError(err instanceof Error ? err.message : "ذخیره انجام نشد");
    } finally {
      setPending(false);
    }
  }

  return (
    <GarageShell>
      <main className="garage-main profile-page">
        <header className="profile-page__hero">
          <div className="profile-avatar" aria-hidden>
            {initials ? (
              <span className="profile-avatar__initials">{initials}</span>
            ) : (
              <UserRound size={40} strokeWidth={1.5} />
            )}
          </div>
          <p className="profile-page__name">{displayName}</p>
        </header>

        <form className="profile-page__form" onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="phone">موبایل</label>
            <input id="phone" dir="ltr" value={user?.phone_number ?? ""} readOnly />
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="first-name">نام</label>
              <input
                id="first-name"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="last-name">نام خانوادگی</label>
              <input
                id="last-name"
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
              />
            </div>
          </div>
          <div className="field">
            <label htmlFor="username">نام کاربری</label>
            <input
              id="username"
              dir="ltr"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="email">ایمیل</label>
            <input
              id="email"
              dir="ltr"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
          {message ? <p className="hint">{message}</p> : null}
          {error ? <p className="error">{error}</p> : null}
          <button className="garage-add-btn profile-page__save" type="submit" disabled={pending}>
            {pending ? "در حال ذخیره" : "ذخیره تغییرات"}
          </button>
        </form>
      </main>
    </GarageShell>
  );
}