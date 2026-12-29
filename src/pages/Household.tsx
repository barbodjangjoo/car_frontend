import { type FormEvent, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  acceptInvite,
  cancelHouseholdInvite,
  createHousehold,
  createHouseholdInvite,
  declineInvite,
  getHouseholdInvites,
  getHouseholds,
  getMyInvites,
  personName,
  removeHouseholdMember,
  roleLabel,
  updateHousehold,
  type Household as HouseholdType,
  type HouseholdInvite,
} from "../api";
import { useAuth } from "../auth";
import { GarageShell } from "../components/GarageShell";
import { normalizePhoneDigits } from "../lib/phone";

export function Household() {
  const navigate = useNavigate();
  const { user, signedIn, ready } = useAuth();
  const [households, setHouseholds] = useState<HouseholdType[]>([]);
  const [myInvites, setMyInvites] = useState<HouseholdInvite[]>([]);
  const [sentInvites, setSentInvites] = useState<Record<string, HouseholdInvite[]>>(
    {},
  );
  const [names, setNames] = useState<Record<string, string>>({});
  const [invitePhones, setInvitePhones] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  const [loading, setLoading] = useState(true);

  async function load() {
    const [nextHouseholds, nextInvites] = await Promise.all([
      getHouseholds(),
      getMyInvites(),
    ]);
    setHouseholds(nextHouseholds);
    setMyInvites(nextInvites);
    setNames(
      Object.fromEntries(nextHouseholds.map((item) => [item.id, item.name || ""])),
    );
    const owned = nextHouseholds.filter((item) => item.my_role === "owner");
    const inviteEntries = await Promise.all(
      owned.map(async (item) => [item.id, await getHouseholdInvites(item.id)] as const),
    );
    setSentInvites(Object.fromEntries(inviteEntries));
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

  const empty =
    !loading &&
    !error &&
    households.length === 0 &&
    myInvites.length === 0;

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
            {myInvites.length > 0 ? (
              <section className="profile-card household-card">
                <h2 className="card-title">دعوت‌های دریافتی</h2>
                <ul className="home-invite-list">
                  {myInvites.map((invite) => (
                    <li key={invite.id}>
                      <div>
                        <strong>{invite.household_name || "خانه مشترک"}</strong>
                        <p>
                          از <bdi>{invite.invited_by_phone_number}</bdi>
                        </p>
                      </div>
                      <div className="form-actions">
                        <button
                          className="btn btn-primary"
                          type="button"
                          disabled={pending}
                          onClick={() =>
                            runAction(async () => {
                              await acceptInvite(invite.id);
                            }, "دعوت پذیرفته شد")
                          }
                        >
                          پذیرش
                        </button>
                        <button
                          className="btn btn-secondary"
                          type="button"
                          disabled={pending}
                          onClick={() =>
                            runAction(async () => {
                              await declineInvite(invite.id);
                            }, "دعوت رد شد")
                          }
                        >
                          رد
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {households.map((household) => {
              const isOwner = household.my_role === "owner";
              const pendingInvites = (sentInvites[household.id] ?? []).filter(
                (invite) => invite.status === "pending",
              );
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
                                  member.user_id,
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

                  {isOwner ? (
                    <>
                      <form
                        className="home-household-form"
                        onSubmit={(event: FormEvent) => {
                          event.preventDefault();
                          runAction(async () => {
                            await createHouseholdInvite(
                              household.id,
                              normalizePhoneDigits(invitePhones[household.id] ?? ""),
                            );
                            setInvitePhones((current) => ({
                              ...current,
                              [household.id]: "",
                            }));
                          }, "دعوت ارسال شد");
                        }}
                      >
                        <label className="field">
                          <span>افزودن عضو با موبایل</span>
                          <input
                            dir="ltr"
                            inputMode="numeric"
                            placeholder="09120000000"
                            value={invitePhones[household.id] ?? ""}
                            onChange={(event) =>
                              setInvitePhones((current) => ({
                                ...current,
                                [household.id]: normalizePhoneDigits(
                                  event.target.value,
                                ),
                              }))
                            }
                            required
                          />
                        </label>
                        <button
                          className="btn btn-primary"
                          type="submit"
                          disabled={pending}
                        >
                          ارسال دعوت
                        </button>
                      </form>
                      {pendingInvites.length > 0 ? (
                        <ul className="home-invite-list">
                          {pendingInvites.map((invite) => (
                            <li key={invite.id}>
                              <div>
                                <strong>
                                  <bdi>{invite.phone_number}</bdi>
                                </strong>
                                <p>
                                  {invite.is_expired
                                    ? "منقضی شده"
                                    : "در انتظار پاسخ"}
                                </p>
                              </div>
                              <button
                                className="btn btn-secondary"
                                type="button"
                                disabled={pending}
                                onClick={() =>
                                  runAction(async () => {
                                    await cancelHouseholdInvite(
                                      household.id,
                                      invite.id,
                                    );
                                  }, "دعوت لغو شد")
                                }
                              >
                                لغو دعوت
                              </button>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </>
                  ) : household.my_role === "member" ? (
                    <button
                      className="btn btn-secondary"
                      type="button"
                      disabled={pending}
                      onClick={() =>
                        runAction(async () => {
                          if (!user) return;
                          await removeHouseholdMember(household.id, user.id);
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