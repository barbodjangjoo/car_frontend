import { useEffect, useState } from "react";
import { getMechanics, personName, type Mechanic } from "../api";
import { useAuth } from "../auth";
import { GarageShell } from "../components/GarageShell";

export function Mechanics() {
  const { signedIn } = useAuth();
  const [mechanics, setMechanics] = useState<Mechanic[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMechanics()
      .then(setMechanics)
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "بارگذاری انجام نشد");
      })
      .finally(() => setLoading(false));
  }, []);

  const content = (
    <main className={signedIn ? "garage-main" : "page"}>
      <h1>تعمیرگاه‌ها</h1>
      <p className="lead">فهرست تعمیرگاه‌های ثبت‌شده، نشانی و شماره تماس</p>
      {loading ? <p className="hint">در حال بارگذاری تعمیرگاه‌ها</p> : null}
      {error ? <p className="error">{error}</p> : null}
      {!loading && mechanics.length === 0 && !error ? (
        <div className="empty">
          <p>هنوز تعمیرگاهی ثبت نشده است</p>
        </div>
      ) : (
        <div className="car-list">
          {mechanics.map((mechanic) => (
            <article className="car-card" key={mechanic.id}>
              <p className="car-kicker">تعمیرگاه</p>
              <h2>{mechanic.title}</h2>
              <dl className="car-meta mechanic-meta">
                <div>
                  <dt>تلفن</dt>
                  <dd>
                    <bdi>{mechanic.phone_number}</bdi>
                  </dd>
                </div>
                <div>
                  <dt>نشانی</dt>
                  <dd>{mechanic.address}</dd>
                </div>
              </dl>
              {mechanic.staff.length > 0 ? (
                <ul className="home-member-list">
                  {mechanic.staff.map((member) => (
                    <li key={member.id}>
                      <div>
                        <strong>
                          {personName(member.first_name, member.last_name)}
                        </strong>
                        <p>
                          <bdi>{member.phone_number}</bdi>
                          {" · "}
                          {member.is_owner ? "مالک تعمیرگاه" : "کارمند"}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>
      )}
    </main>
  );

  if (signedIn) {
    return <GarageShell>{content}</GarageShell>;
  }
  return content;
}
