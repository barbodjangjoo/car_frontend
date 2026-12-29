import { type FormEvent, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  createHousehold,
  getHouseholds,
  personName,
  removeHouseholdMember,
  roleLabel,
  updateHousehold,
  type Household as HouseholdType,
} from "../api";
import { useAuth } from "../auth";
import { GarageShell } from "../components/GarageShell";

export function Household() {
  const navigate = useNavigate();
  const { user, signedIn, ready } = useAuth();
  const [households, setHouseholds] = useState<HouseholdType[]>([]);
  const [names, setNames] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  const [loading, setLoading] = useState(true);

  async function load() {
    const nextHouseholds = await getHouseholds();
    setHouseholds(nextHouseholds);
    setNames(
      Object.fromEntries(nextHouseholds.map((item) => [item.id, item.name || ""])),
    );
  }

  useEffect(() => {
    if (!ready) {
      return;
    }
    if (!signedIn) {
      navigate("/login");
      return;
    }
    setLoading(true);
    load()
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "بارگذاری انجام نشد");
      })
      .finally(() => setLoading(false));
  }, [navigate, ready, signedIn]);

  async function runAction(action: () => Promise<void>, success: string) {
    setPending(true);
    setError("");
    setNotice("");
    try {
      await action();
      await load();
      setNotice(success);
    } catch (err) {
      setError(err instanceof Error ? err.message : "انجام نشد");
    } finally {
      setPending(false);
    }
  }

  async function onCreateHousehold() {
    setPending(true);
    setError("");
    try {
      await createHousehold("");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "ایجاد خانه انجام نشد");
    } finally {
      setPending(false);
    }
  }

  const empty = !loading && !error && households.length === 0;

  return (
    <GarageShell>
      <main
        className={`garage-main household-main${empty ? " garage-main--empty" : ""}`}
      >
        {loading ? <p className="hint">در حال بارگذاری خانوار</p> : null}
        {error ? <p className="error">{error}</p> : null}
        {notice ? <p className="hint">{notice}</p> : null}

        {empty ? (
          <>
            <div className="garage-empty">
              <p className="garage-empty-text">هیچ خانه‌ای برای نمایش وجود ندارد</p>
            </div>
            <div className="garage-empty-dock">
              <button
                className="garage-add-btn"
                type="button"
                disabled={pending}
                onClick={onCreateHousehold}
              >
                {pending ? "در حال ایجاد" : "ایجاد خانه"}
              </button>
            </div>
          </>
        ) : (
          <div className="garage-list household-list">
            {households.map((household) => {
              const isOwner = household.my_role === "owner";
              const myMembership =
                household.members.find((member) => member.user_id === user?.id) ??
                (household.my_member_id
                  ? household.members.find(
                      (member) => member.id === household.my_member_id,
                    )
                  : null);

              return (
                <section className="profile-card household-card" key={household.id}>
                  <h2 className="card-title">{household.name || "خانه مشترک"}</h2>
                  <p className="hint household-card__meta">
                    نقش شما: {roleLabel(household.my_role)}
                  </p>

                  {isOwner ? (
                    <form
                      className="home-household-form"
                      onSubmit={(event: FormEvent) => {
                        event.preventDefault();
                        runAction(async () => {
                          await updateHousehold(household.id, {
                            name: (names[household.id] ?? "").trim(),
                          });
                        }, "نام خانه ذخیره شد");
                      }}
                    >
                      <label className="field">
                        <span>نام خانه</span>
                        <input
                          value={names[household.id] ?? ""}
                          placeholder="خانه"
                          onChange={(event) =>
                            setNames((current) => ({
                              ...current,
                              [household.id]: event.target.value,
                            }))
                          }
                        />
                      </label>
                      <button
                        className="btn btn-secondary"
                        type="submit"
                        disabled={pending}
                      >
                        ذخیره نام
                      </button>
                    </form>
                  ) : null}

                  <ul className="home-member-list">
                    {household.members.map((member) => (
                      <li key={member.id}>
                        <div>
                          <strong>
                            {personName(member.first_name, member.last_name)}
                          </strong>
                          <p>{roleLabel(member.role)}</p>
                        </div>
                        {isOwner && member.role !== "owner" ? (
                          <button
                            className="btn btn-secondary"
                            type="button"
                            disabled={pending}
                            onClick={() =>
                              runAction(async () => {
                                await removeHouseholdMember(
                                  household.id,
                                  member.id,
                                );
                              }, "عضو حذف شد")
                            }
                          >
                            حذف
                          </button>
                        ) : null}
                      </li>
                    ))}
                  </ul>

                  {household.my_role === "member" && myMembership ? (
                    <button
                      className="btn btn-secondary"
                      type="button"
                      disabled={pending}
                      onClick={() =>
                        runAction(async () => {
                          await removeHouseholdMember(
                            household.id,
                            myMembership.id,
                          );
                        }, "از خانه خارج شدید")
                      }
                    >
                      خروج از خانه
                    </button>
                  ) : null}
                </section>
              );
            })}
          </div>
        )}
      </main>
    </GarageShell>
  );
}