import { type FormEvent, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import { getHouseholds, roleLabel, updateMe, type Household } from "../api";
import { useAuth } from "../auth";
import { AddCarForm } from "../components/AddCarForm";
import { GarageShell } from "../components/GarageShell";

export function Profile() {
  const navigate = useNavigate();
  const { user, signedIn, ready, setUser } = useAuth();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [households, setHouseholds] = useState<Household[]>([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [addingCar, setAddingCar] = useState(false);

  const ownedHousehold = households.find((item) => item.my_role === "owner");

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
    getHouseholds()
      .then(setHouseholds)
      .catch(() => undefined);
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
      <main className="garage-main">
        <div className="page-head">
          <div>
            <h1>پروفایل</h1>
            <p className="lead">نام و راه‌های تماس حساب را ویرایش کنید</p>
          </div>
          <button
            className="btn btn-primary"
            type="button"
            onClick={() => setAddingCar(true)}
          >
            <Plus size={16} strokeWidth={1.5} />
            افزودن خودرو
          </button>
        </div>
        {addingCar ? (
          <AddCarForm
            adderRole={roleLabel(ownedHousehold?.my_role ?? "owner")}
            onCancel={() => setAddingCar(false)}
            onCreated={() => navigate("/garage")}
          />
        ) : null}
        <form className="profile-card" onSubmit={onSubmit}>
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
          <button className="btn btn-primary" type="submit" disabled={pending}>
            {pending ? "در حال ذخیره" : "ذخیره تغییرات"}
          </button>
        </form>
      </main>
    </GarageShell>
  );
}
