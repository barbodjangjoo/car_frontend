import { type FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { ChevronRight, Copy } from "lucide-react";
import {
  getHousehold,
  getHouseholdInvite,
  getHouseholds,
  personName,
  removeHouseholdMember,
  roleLabel,
  updateHousehold,
  type Household as HouseholdType,
  type HouseholdInviteLink,
} from "../api";
import { useAuth } from "../auth";
import { GarageShell } from "../components/GarageShell";
import { useHorizontalSwipe } from "../hooks/useHorizontalSwipe";

export function HouseholdDetail() {
  const { householdId } = useParams<{ householdId: string }>();
  const navigate = useNavigate();
  const mainRef = useRef<HTMLElement>(null);
  const { user, signedIn, ready } = useAuth();
  const [household, setHousehold] = useState<HouseholdType | null>(null);
  const [householdIds, setHouseholdIds] = useState<string[]>([]);
  const [invite, setInvite] = useState<HouseholdInviteLink | null>(null);
  const [inviteError, setInviteError] = useState("");
  const [inviteLoading, setInviteLoading] = useState(false);
  const [inviteCopied, setInviteCopied] = useState(false);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [pending, setPending] = useState(false);
  const [mobileView, setMobileView] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 860px)").matches
      : false,
  );

  useEffect(() => {
    const media = window.matchMedia("(max-width: 860px)");
    const onChange = () => setMobileView(media.matches);
    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!ready) {
      return;
    }
    if (!signedIn) {
      navigate("/login");
      return;
    }
    if (!householdId) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError("");
    setHousehold(null);
    setInvite(null);
    getHouseholds()
      .then((list) => {
        setHouseholdIds(list.map((item) => item.id));
        return getHousehold(householdId);
      })
      .then((next) => {
        setHousehold(next);
        setName(next.name ?? "");
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "بارگذاری انجام نشد");
      })
      .finally(() => setLoading(false));
  }, [householdId, navigate, ready, signedIn]);

  const householdIndex = householdId ? householdIds.indexOf(householdId) : -1;
  const isOwner = household?.my_role === "owner";
  const myMembership =
    household?.members.find((member) => member.user_id === user?.id) ??
    (household?.my_member_id
      ? household.members.find((member) => member.id === household.my_member_id)
      : null);

  const heading = household?.name?.trim() || "خانه مشترک";
  const membersWithoutOwner =
    household?.members.filter((member) => member.role !== "owner") ?? [];

  async function copyInviteUrl() {
    if (!invite?.invite_url) {
      return;
    }
    try {
      await navigator.clipboard.writeText(invite.invite_url);
      setInviteCopied(true);
      window.setTimeout(() => setInviteCopied(false), 2000);
    } catch {
      setInviteError("کپی لینک انجام نشد");
    }
  }

  const goBack = useCallback(() => {
    navigate("/household");
  }, [navigate]);

  const goNext = useCallback(() => {
    if (householdIndex >= 0 && householdIndex < householdIds.length - 1) {
      navigate(`/household/${householdIds[householdIndex + 1]}`);
    }
  }, [householdIds, householdIndex, navigate]);

  const goPrev = useCallback(() => {
    if (householdIndex > 0) {
      navigate(`/household/${householdIds[householdIndex - 1]}`);
    } else {
      goBack();
    }
  }, [goBack, householdIds, householdIndex, navigate]);

  useHorizontalSwipe(mainRef, {
    enabled: mobileView && !loading && Boolean(household) && !editing,
    onSwipeLeft: goNext,
    onSwipeRight: goPrev,
  });

  async function loadInvite() {
    if (!householdId) {
      return;
    }
    setInviteLoading(true);
    setInviteError("");
    try {
      setInvite(await getHouseholdInvite(householdId));
    } catch (err) {
      setInviteError(err instanceof Error ? err.message : "دریافت لینک انجام نشد");
    } finally {
      setInviteLoading(false);
    }
  }

  async function onSaveName(event: FormEvent) {
    event.preventDefault();
    if (!householdId) {
      return;
    }
    setPending(true);
    setError("");
    setMessage("");
    try {
      const next = await updateHousehold(householdId, { name: name.trim() });
      setHousehold(next);
      setName(next.name ?? "");
      setEditing(false);
      setMessage("نام خانه ذخیره شد");
    } catch (err) {
      setError(err instanceof Error ? err.message : "ذخیره انجام نشد");
    } finally {
      setPending(false);
    }
  }

  async function onRemoveMember(memberId: string) {
    if (!householdId || !window.confirm("این عضو از خانه حذف شود؟")) {
      return;
    }
    setPending(true);
    setError("");
    try {
      await removeHouseholdMember(householdId, memberId);
      const next = await getHousehold(householdId);
      setHousehold(next);
      setMessage("عضو حذف شد");
    } catch (err) {
      setError(err instanceof Error ? err.message : "حذف انجام نشد");
    } finally {
      setPending(false);
    }
  }

  async function onLeave() {
    if (!householdId || !myMembership || !window.confirm("از این خانه خارج می‌شوید؟")) {
      return;
    }
    setPending(true);
    setError("");
    try {
      await removeHouseholdMember(householdId, myMembership.id);
      navigate("/household", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "خروج انجام نشد");
      setPending(false);
    }
  }

  if (!householdId) {
    return <Navigate to="/household" replace />;
  }

  return (
    <GarageShell>
      <main ref={mainRef} className="garage-main garage-car-detail household-detail">
        <header className="garage-car-detail__top">
          <div className="garage-car-detail__top-main">
            <Link to="/household" className="garage-car-detail__back" aria-label="بازگشت">
              <ChevronRight size={22} strokeWidth={2} aria-hidden />
            </Link>
            <h1 className="garage-car-detail__top-title">
              {loading ? "…" : heading}
            </h1>
          </div>
          {mobileView && householdIds.length > 1 && householdIndex >= 0 ? (
            <p className="garage-car-detail__pager">
              <bdi>
                {householdIndex + 1} / {householdIds.length}
              </bdi>
            </p>
          ) : null}
        </header>

        {loading ? <p className="hint">در حال بارگذاری</p> : null}
        {error ? <p className="error">{error}</p> : null}
        {message ? <p className="hint">{message}</p> : null}

        {!loading && household ? (
          <>
            {!editing ? (
              <>
                <section className="garage-car-detail__section" aria-labelledby="household-specs">
                  <h2 id="household-specs">مشخصات</h2>
                  <dl className="garage-car-detail__specs">
                    <div>
                      <dt>نام خانه</dt>
                      <dd>{household.name?.trim() || "—"}</dd>
                    </div>
                    <div>
                      <dt>نقش شما</dt>
                      <dd>{roleLabel(household.my_role)}</dd>
                    </div>
                    <div>
                      <dt>تلفن مالک</dt>
                      <dd>
                        <bdi>{household.owner_phone_number}</bdi>
                      </dd>
                    </div>
                    <div>
                      <dt>تعداد اعضا</dt>
                      <dd>{membersWithoutOwner.length}</dd>
                    </div>
                  </dl>
                </section>

                <section className="garage-car-detail__section" aria-labelledby="household-members">
                  <h2 id="household-members">اعضا</h2>
                  {membersWithoutOwner.length === 0 ? (
                    <p className="garage-car-detail__empty">هنوز عضوی جز مالک اضافه نشده است</p>
                  ) : (
                    <ul className="household-member-list">
                      {membersWithoutOwner.map((member) => (
                        <li key={member.id} className="household-member-card">
                          <dl className="garage-car-detail__specs household-member-card__specs">
                            <div>
                              <dt>نام</dt>
                              <dd>{personName(member.first_name, member.last_name)}</dd>
                            </div>
                            <div>
                              <dt>نقش</dt>
                              <dd>{roleLabel(member.role)}</dd>
                            </div>
                            <div>
                              <dt>موبایل</dt>
                              <dd>
                                <bdi>{member.phone_number}</bdi>
                              </dd>
                            </div>
                          </dl>
                          {isOwner ? (
                            <button
                              className="garage-btn-danger household-member-card__remove"
                              type="button"
                              disabled={pending}
                              onClick={() => onRemoveMember(member.id)}
                            >
                              حذف عضو
                            </button>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>

                <section className="garage-car-detail__section" aria-labelledby="household-invite">
                  <h2 id="household-invite">دعوت</h2>
                  {invite ? (
                    <div className="household-invite-panel">
                      <div className="household-invite-link">
                        <span className="household-invite-link__label" id="invite-url-label">
                          لینک دعوت
                        </span>
                        <div className="household-invite-link__row">
                          <input
                            id="invite-url"
                            className="household-invite-link__input"
                            dir="ltr"
                            readOnly
                            value={invite.invite_url}
                            aria-labelledby="invite-url-label"
                            onClick={() => {
                              void copyInviteUrl();
                            }}
                            onFocus={(event) => event.target.select()}
                          />
                          <button
                            type="button"
                            className="household-invite-copy"
                            onClick={() => {
                              void copyInviteUrl();
                            }}
                          >
                            <Copy size={16} strokeWidth={2} aria-hidden />
                            کپی
                          </button>
                        </div>
                        {inviteCopied ? (
                          <p className="household-invite-copy-hint">لینک کپی شد</p>
                        ) : null}
                      </div>
                      {invite.qr_svg ? (
                        <div className="household-invite-qr-frame">
                          <p className="household-invite-qr-caption">اسکن برای پیوستن</p>
                          <div
                            className="household-invite-qr"
                            aria-hidden
                            dangerouslySetInnerHTML={{ __html: invite.qr_svg }}
                          />
                        </div>
                      ) : null}
                    </div>
                  ) : (
                    <p className="garage-car-detail__empty household-invite-empty">
                      لینک دعوت را برای افزودن عضو بسازید
                    </p>
                  )}
                  {inviteError ? <p className="error">{inviteError}</p> : null}
                  <button
                    className="garage-car-detail__add-service"
                    type="button"
                    disabled={inviteLoading || pending}
                    onClick={loadInvite}
                  >
                    {inviteLoading
                      ? "در حال دریافت"
                      : invite
                        ? "بروزرسانی لینک"
                        : "دریافت لینک دعوت"}
                  </button>
                </section>

                <footer className="garage-service-detail__dock">
                  {isOwner ? (
                    <button
                      className="garage-add-btn"
                      type="button"
                      disabled={pending}
                      onClick={() => setEditing(true)}
                    >
                      ویرایش نام خانه
                    </button>
                  ) : null}
                  {household.my_role === "member" && myMembership ? (
                    <button
                      className="garage-btn-danger"
                      type="button"
                      disabled={pending}
                      onClick={onLeave}
                    >
                      خروج از خانه
                    </button>
                  ) : null}
                </footer>

                {mobileView && householdIds.length > 1 ? (
                  <p className="garage-car-detail__swipe-hint">برای خانه بعدی یا قبلی، افقی بکشید</p>
                ) : null}
              </>
            ) : (
              <form className="add-service-form add-service-form--page" onSubmit={onSaveName}>
                <div className="field">
                  <label htmlFor="household-name">نام خانه</label>
                  <input
                    id="household-name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="خانه"
                  />
                </div>
                <div className="garage-service-detail__dock">
                  <button className="garage-add-btn" type="submit" disabled={pending}>
                    {pending ? "در حال ذخیره" : "ذخیره تغییرات"}
                  </button>
                  <button
                    className="btn btn-secondary garage-service-detail__cancel"
                    type="button"
                    disabled={pending}
                    onClick={() => {
                      setName(household.name ?? "");
                      setEditing(false);
                    }}
                  >
                    انصراف
                  </button>
                </div>
              </form>
            )}
          </>
        ) : null}
      </main>
    </GarageShell>
  );
}