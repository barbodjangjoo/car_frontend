import { type FormEvent, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  acceptInvite,
  cancelHouseholdInvite,
  carAdder,
  createHouseholdInvite,
  declineInvite,
  formatNumber,
  GEARBOX_LABELS,
  getCatalogCars,
  getHouseholdInvites,
  getHouseholds,
  getMyInvites,
  getUserCars,
  removeHouseholdMember,
  updateHousehold,
  type CatalogCar,
  type Household,
  type HouseholdInvite,
  type UserCar,
} from "../api";
import { useAuth } from "../auth";
import { Plate } from "../components/Plate";

type SearchState = {
  company: string;
  model: string;
  year: string;
  mileageFrom: string;
  mileageTo: string;
  color: string;
  gearbox: string;
};

const EMPTY_SEARCH: SearchState = {
  company: "",
  model: "",
  year: "",
  mileageFrom: "",
  mileageTo: "",
  color: "",
  gearbox: "",
};

function unique(values: string[]) {
  return [...new Set(values.filter(Boolean))];
}

function catalogLabel(car: CatalogCar) {
  return [car.company, car.model, car.trim].filter(Boolean).join(" ");
}

export function Home() {
  const { signedIn, ready, user } = useAuth();
  const [catalog, setCatalog] = useState<CatalogCar[]>([]);
  const [cars, setCars] = useState<UserCar[]>([]);
  const [households, setHouseholds] = useState<Household[]>([]);
  const [myInvites, setMyInvites] = useState<HouseholdInvite[]>([]);
  const [sentInvites, setSentInvites] = useState<HouseholdInvite[]>([]);
  const [draft, setDraft] = useState<SearchState>(EMPTY_SEARCH);
  const [filters, setFilters] = useState<SearchState>(EMPTY_SEARCH);
  const [searched, setSearched] = useState(false);
  const [householdName, setHouseholdName] = useState("");
  const [invitePhone, setInvitePhone] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);

  const catalogById = useMemo(() => {
    return new Map(catalog.map((item) => [item.id, item]));
  }, [catalog]);

  const household = households[0] ?? null;
  const isOwner = household?.my_role === "owner";

  async function loadPrivate() {
    const [nextCars, nextHouseholds, nextInvites] = await Promise.all([
      getUserCars(),
      getHouseholds(),
      getMyInvites(),
    ]);
    setCars(nextCars);
    setHouseholds(nextHouseholds);
    setMyInvites(nextInvites);
    const owned = nextHouseholds.find((item) => item.my_role === "owner");
    setHouseholdName(owned?.name || nextHouseholds[0]?.name || "");
    if (owned) {
      setSentInvites(await getHouseholdInvites(owned.id));
    } else {
      setSentInvites([]);
    }
  }

  useEffect(() => {
    if (!ready) {
      return;
    }
    setLoading(true);
    setError("");
    const tasks: Promise<unknown>[] = [
      getCatalogCars().then(setCatalog),
    ];
    if (signedIn) {
      tasks.push(loadPrivate());
    } else {
      setCars([]);
      setHouseholds([]);
      setMyInvites([]);
      setSentInvites([]);
    }
    Promise.all(tasks)
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "بارگذاری انجام نشد");
      })
      .finally(() => setLoading(false));
  }, [ready, signedIn]);

  const companies = unique(catalog.map((item) => item.company));
  const models = unique(
    catalog
      .filter((item) => !draft.company || item.company === draft.company)
      .map((item) => item.model),
  );
  const gearboxes = unique(catalog.map((item) => item.gearbox));
  const years = unique(cars.map((item) => String(item.model_year))).sort();
  const colors = unique(cars.map((item) => item.color));

  const catalogResults = useMemo(() => {
    return catalog.filter((item) => {
      if (filters.company && item.company !== filters.company) return false;
      if (filters.model && item.model !== filters.model) return false;
      if (filters.gearbox && item.gearbox !== filters.gearbox) return false;
      return true;
    });
  }, [catalog, filters]);

  const garageResults = useMemo(() => {
    return cars.filter((item) => {
      const spec = catalogById.get(item.car);
      if (filters.company && spec?.company !== filters.company) return false;
      if (filters.model && spec?.model !== filters.model) return false;
      if (filters.gearbox && spec?.gearbox !== filters.gearbox) return false;
      if (filters.year && String(item.model_year) !== filters.year) return false;
      if (filters.color && item.color !== filters.color) return false;
      if (filters.mileageFrom && item.mileage < Number(filters.mileageFrom)) {
        return false;
      }
      if (filters.mileageTo && item.mileage > Number(filters.mileageTo)) {
        return false;
      }
      return true;
    });
  }, [cars, catalogById, filters]);

  function onSearch(event: FormEvent) {
    event.preventDefault();
    setFilters(draft);
    setSearched(true);
    document.getElementById("home-results")?.scrollIntoView({ behavior: "smooth" });
  }

  async function runAction(action: () => Promise<void>, success: string) {
    setPending(true);
    setError("");
    setNotice("");
    try {
      await action();
      await loadPrivate();
      setNotice(success);
    } catch (err) {
      setError(err instanceof Error ? err.message : "انجام نشد");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="home">
      <section className="home-frame">
        <div className="home-hero">
          <img
            className="home-hero-photo"
            src="/hero-car.jpg"
            alt="خودرو سفید با چراغ روشن در پارکینگ سرپوشیده"
          />
          <div className="home-hero-copy">
            <h1>خودروهای خانه در یک دفتر مشترک</h1>
            <p>
              شرکت، مدل و پلاک را جستجو کنید. بعد از ورود، گاراژ، کارکرد و اعضای
              خانه هم از همین صفحه در دسترس است
            </p>
            <div className="home-hero-actions">
              {signedIn ? (
                <Link to="/garage" className="btn btn-hero">
                  رفتن به گاراژ
                </Link>
              ) : (
                <Link to="/login" className="btn btn-hero">
                  ورود با موبایل
                </Link>
              )}
            </div>
          </div>
        </div>

        <form className="home-search" onSubmit={onSearch}>
          <div className="home-search-grid">
            <label className="home-select">
              <span>شرکت</span>
              <select
                value={draft.company}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    company: event.target.value,
                    model: "",
                  }))
                }
              >
                <option value="">همه شرکت‌ها</option>
                {companies.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            <label className="home-select">
              <span>مدل</span>
              <select
                value={draft.model}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, model: event.target.value }))
                }
              >
                <option value="">همه مدل‌ها</option>
                {models.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            <label className="home-select">
              <span>سال</span>
              <select
                value={draft.year}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, year: event.target.value }))
                }
                disabled={!signedIn}
              >
                <option value="">{signedIn ? "همه سال‌ها" : "پس از ورود"}</option>
                {years.map((item) => (
                  <option key={item} value={item}>
                    {formatNumber(Number(item))}
                  </option>
                ))}
              </select>
            </label>
            <label className="home-range">
              <span>کارکرد</span>
              <div>
                <input
                  dir="ltr"
                  inputMode="numeric"
                  placeholder="از"
                  value={draft.mileageFrom}
                  disabled={!signedIn}
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      mileageFrom: event.target.value,
                    }))
                  }
                />
                <input
                  dir="ltr"
                  inputMode="numeric"
                  placeholder="تا"
                  value={draft.mileageTo}
                  disabled={!signedIn}
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      mileageTo: event.target.value,
                    }))
                  }
                />
              </div>
            </label>
            <label className="home-select">
              <span>رنگ</span>
              <select
                value={draft.color}
                disabled={!signedIn}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, color: event.target.value }))
                }
              >
                <option value="">{signedIn ? "همه رنگ‌ها" : "پس از ورود"}</option>
                {colors.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            <label className="home-select">
              <span>گیربکس</span>
              <select
                value={draft.gearbox}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    gearbox: event.target.value,
                  }))
                }
              >
                <option value="">همه گیربکس‌ها</option>
                {gearboxes.map((item) => (
                  <option key={item} value={item}>
                    {GEARBOX_LABELS[item] || item}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <button className="btn btn-search" type="submit">
            جستجو
          </button>
        </form>
      </section>

      <section className="home-body" id="home-results">
        {loading ? <p className="hint">در حال بارگذاری فهرست خودروها</p> : null}
        {error ? <p className="error">{error}</p> : null}
        {notice ? <p className="hint">{notice}</p> : null}

        {signedIn && myInvites.length > 0 ? (
          <div className="home-panel">
            <h2>دعوت‌های خانه</h2>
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
                        runAction(
                          async () => {
                            await acceptInvite(invite.id);
                          },
                          "دعوت پذیرفته شد",
                        )
                      }
                    >
                      پذیرش
                    </button>
                    <button
                      className="btn btn-secondary"
                      type="button"
                      disabled={pending}
                      onClick={() =>
                        runAction(
                          async () => {
                            await declineInvite(invite.id);
                          },
                          "دعوت رد شد",
                        )
                      }
                    >
                      رد
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {signedIn ? (
          <div className="home-panel">
            <div className="home-panel-head">
              <div>
                <h2>گاراژ خانه</h2>
                <p className="lead">
                  {user ? <bdi>{user.phone_number}</bdi> : null}
                  {garageResults.length
                    ? ` · ${formatNumber(garageResults.length)} خودرو`
                    : null}
                </p>
              </div>
              <Link to="/profile" className="btn btn-secondary">
                افزودن خودرو
              </Link>
            </div>
            {garageResults.length === 0 ? (
              <p className="hint">
                {searched
                  ? "خودرویی با این فیلتر در گاراژ نیست"
                  : "هنوز خودرویی در گاراژ ثبت نشده است"}
              </p>
            ) : (
              <div className="home-car-grid">
                {garageResults.map((car) => {
                  const spec = catalogById.get(car.car);
                  return (
                    <article className="car-card" key={car.id}>
                      <div className="car-card-top">
                        <div>
                          <p className="car-kicker">
                            {spec ? catalogLabel(spec) : formatNumber(car.model_year)}
                          </p>
                          <h3>{car.title || "خودرو بدون نام"}</h3>
                        </div>
                        <Plate value={car.plate_number} />
                      </div>
                      <dl className="car-meta">
                        <div>
                          <dt>سال</dt>
                          <dd>{formatNumber(car.model_year)}</dd>
                        </div>
                        <div>
                          <dt>کارکرد</dt>
                          <dd>{formatNumber(car.mileage)}</dd>
                        </div>
                        <div>
                          <dt>رنگ</dt>
                          <dd>{car.color || "—"}</dd>
                        </div>
                        <div>
                          <dt>ثبت‌کننده</dt>
                          <dd>
                            {(() => {
                              const adder = carAdder(car, households);
                              return adder
                                ? `${adder.name} · ${adder.role}`
                                : "نامشخص";
                            })()}
                          </dd>
                        </div>
                      </dl>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        ) : null}

        <div className="home-panel">
          <div className="home-panel-head">
            <div>
              <h2>فهرست خودروها</h2>
              <p className="lead">
                {formatNumber(searched ? catalogResults.length : catalog.length)} مدل
                در فهرست
              </p>
            </div>
          </div>
          <div className="home-catalog">
            {(searched ? catalogResults : catalog.slice(0, 8)).map((item) => (
              <article className="home-catalog-card" key={item.id}>
                <p className="car-kicker">{item.company}</p>
                <h3>
                  {item.model}
                  {item.trim ? ` ${item.trim}` : ""}
                </h3>
                <p>
                  {GEARBOX_LABELS[item.gearbox] || item.gearbox || "گیربکس نامشخص"}
                  {item.fuel_capacity
                    ? ` · باک ${formatNumber(item.fuel_capacity)} لیتر`
                    : ""}
                </p>
              </article>
            ))}
          </div>
          {!searched && catalog.length > 8 ? (
            <p className="hint">برای دیدن همه مدل‌ها جستجو کنید</p>
          ) : null}
          {searched && catalogResults.length === 0 ? (
            <p className="hint">مدلی با این مشخصات پیدا نشد</p>
          ) : null}
        </div>

        {signedIn && household ? (
          <div className="home-panel">
            <div className="home-panel-head">
              <div>
                <h2>اعضای خانه</h2>
                <p className="lead">
                  {household.my_role === "owner" ? "مالک خانه" : "عضو خانه"}
                </p>
              </div>
              <Link to="/household" className="btn btn-secondary">
                مدیریت خانوار
              </Link>
            </div>
            {isOwner ? (
              <form
                className="home-household-form"
                onSubmit={(event) => {
                  event.preventDefault();
                  runAction(
                    async () => {
                      await updateHousehold(household.id, {
                        name: householdName.trim(),
                      });
                    },
                    "نام خانه ذخیره شد",
                  );
                }}
              >
                <label className="field">
                  <span>نام خانه</span>
                    <input
                    value={householdName}
                    placeholder="خانه"
                    onChange={(event) => setHouseholdName(event.target.value)}
                  />
                </label>
                <button className="btn btn-secondary" type="submit" disabled={pending}>
                  ذخیره نام
                </button>
              </form>
            ) : (
              <p className="lead">{household.name || "خانه مشترک"}</p>
            )}
            <ul className="home-member-list">
              {household.members.map((member) => (
                <li key={member.id}>
                  <div>
                    <strong>
                      {[member.first_name, member.last_name]
                        .filter(Boolean)
                        .join(" ") || "بدون نام"}
                    </strong>
                    <p>
                      <bdi>{member.phone_number}</bdi>
                      {" · "}
                      {member.role === "owner" ? "مالک" : "عضو"}
                    </p>
                  </div>
                  {isOwner && member.role !== "owner" ? (
                    <button
                      className="btn btn-secondary"
                      type="button"
                      disabled={pending}
                      onClick={() =>
                        runAction(
                          async () => {
                            await removeHouseholdMember(
                              household.id,
                              member.user_id,
                            );
                          },
                          "عضو حذف شد",
                        )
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
                  onSubmit={(event) => {
                    event.preventDefault();
                    runAction(
                      async () => {
                        await createHouseholdInvite(household.id, invitePhone);
                        setInvitePhone("");
                      },
                      "دعوت ارسال شد",
                    );
                  }}
                >
                  <label className="field">
                    <span>دعوت با موبایل</span>
                    <input
                      dir="ltr"
                      inputMode="numeric"
                      placeholder="09120000000"
                      value={invitePhone}
                      onChange={(event) => setInvitePhone(event.target.value)}
                      required
                    />
                  </label>
                  <button className="btn btn-primary" type="submit" disabled={pending}>
                    ارسال دعوت
                  </button>
                </form>
                {sentInvites.filter((invite) => invite.status === "pending").length >
                0 ? (
                  <ul className="home-invite-list">
                    {sentInvites
                      .filter((invite) => invite.status === "pending")
                      .map((invite) => (
                        <li key={invite.id}>
                          <div>
                            <strong>
                              <bdi>{invite.phone_number}</bdi>
                            </strong>
                            <p>{invite.is_expired ? "منقضی شده" : "در انتظار پاسخ"}</p>
                          </div>
                          <button
                            className="btn btn-secondary"
                            type="button"
                            disabled={pending}
                            onClick={() =>
                              runAction(
                                async () => {
                                  await cancelHouseholdInvite(
                                    household.id,
                                    invite.id,
                                  );
                                },
                                "دعوت لغو شد",
                              )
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
                  runAction(
                    async () => {
                      if (!user) return;
                      await removeHouseholdMember(household.id, user.id);
                    },
                    "از خانه خارج شدید",
                  )
                }
              >
                خروج از خانه
              </button>
            ) : null}
          </div>
        ) : null}

        <p className="home-credit">
          عکس سرصفحه از Yoshi Lye در Pexels
        </p>
      </section>
    </main>
  );
}
