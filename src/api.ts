import { toEnglishMobile, normalizeOtpCode } from "./lib/phone";

const ACCESS_KEY = "car.access";
const REFRESH_KEY = "car.refresh";

export type User = {
  id: number;
  phone_number: string;
  first_name: string | null;
  last_name: string | null;
  username?: string | null;
  email?: string | null;
};

export type CarService = {
  id: string;
  service_type: string;
  service_date: string;
  service_mileage: number;
  service_cost: string;
  service_notes: string | null;
};

export type UserCar = {
  id: string;
  car: string;
  household?: string | null;
  created_by?: number | null;
  title: string | null;
  color: string;
  mileage: number;
  model_year: number;
  plate_number: string;
  serial_number: string | null;
  services?: CarService[];
};

export type CatalogCar = {
  id: string;
  company: string;
  model: string;
  trim: string | null;
  gearbox: string;
  fuel_capacity: number;
};

export type UserCarWrite = {
  car: string;
  title?: string;
  color?: string;
  mileage?: number;
  model_year: number;
  plate_number: string;
  serial_number?: string;
};

export type HouseholdMember = {
  id: string;
  user_id: number;
  phone_number: string;
  first_name: string | null;
  last_name: string | null;
  role: "owner" | "member";
};

export type Household = {
  id: string;
  name: string;
  owner: number;
  owner_phone_number: string;
  is_subscribed: boolean;
  my_member_id?: string | null;
  my_role: "owner" | "member" | null;
  members: HouseholdMember[];
};

export type HouseholdInvite = {
  id: string;
  household: string;
  household_name: string;
  owner_phone_number: string;
  invited_by_phone_number: string;
  phone_number: string;
  status: string;
  is_expired: boolean;
};

export type HouseholdInviteLink = {
  id: string;
  household: string;
  household_name: string;
  owner_phone_number: string;
  token: string;
  invite_url: string;
  qr_svg: string;
  status: string;
  is_expired: boolean;
  expires_at: string | null;
};

export type MechanicStaff = {
  id: number;
  user_id: number;
  phone_number: string;
  first_name: string | null;
  last_name: string | null;
  is_active: boolean;
  is_owner: boolean;
};

export type Mechanic = {
  id: number;
  title: string;
  address: string;
  phone_number: string;
  staff: MechanicStaff[];
};

export function getAccessToken() {
  return localStorage.getItem(ACCESS_KEY);
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH_KEY);
}

export function setSession(access: string, refresh: string) {
  localStorage.setItem(ACCESS_KEY, access);
  localStorage.setItem(REFRESH_KEY, refresh);
}

export function clearSession() {
  localStorage.removeItem(ACCESS_KEY);
  localStorage.removeItem(REFRESH_KEY);
}

function readError(data: unknown) {
  if (!data || typeof data !== "object") {
    return "درخواست انجام نشد";
  }
  const record = data as Record<string, unknown>;
  if (typeof record.detail === "string") {
    return record.detail;
  }
  const first = Object.values(record)[0];
  if (typeof first === "string") {
    return first;
  }
  if (Array.isArray(first) && typeof first[0] === "string") {
    return first[0];
  }
  return "درخواست انجام نشد";
}

let refreshPromise: Promise<boolean> | null = null;

async function refreshAccess() {
  const refresh = getRefreshToken();
  if (!refresh) {
    return false;
  }
  const response = await fetch("/api/account/token/refresh/", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ refresh }),
  });
  if (!response.ok) {
    clearSession();
    return false;
  }
  const data = (await response.json().catch(() => ({}))) as {
    access?: string;
    refresh?: string;
  };
  if (!data.access) {
    clearSession();
    return false;
  }
  localStorage.setItem(ACCESS_KEY, data.access);
  if (data.refresh) {
    localStorage.setItem(REFRESH_KEY, data.refresh);
  }
  return true;
}

async function request<T>(
  path: string,
  init: RequestInit = {},
  retry = true,
): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  const token = getAccessToken();
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(path, { ...init, headers });
  if (response.status === 401 && retry && getRefreshToken()) {
    refreshPromise ??= refreshAccess().finally(() => {
      refreshPromise = null;
    });
    const refreshed = await refreshPromise;
    if (refreshed) {
      return request<T>(path, init, false);
    }
  }
  if (response.status === 204) {
    return undefined as T;
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(readError(data));
  }
  return data as T;
}

export function requestOtp(phone_number: string) {
  const phone = toEnglishMobile(phone_number);
  return request<{ detail: string; is_new_user: boolean }>(
    "/api/account/request-otp/",
    {
      method: "POST",
      body: JSON.stringify({ phone_number: phone }),
    },
  );
}

export function verifyOtp(phone_number: string, code: string) {
  const phone = toEnglishMobile(phone_number);
  const otp = normalizeOtpCode(code);
  return request<{
    detail: string;
    access: string;
    refresh: string;
    user: User;
  }>("/api/account/verify-otp/", {
    method: "POST",
    body: JSON.stringify({ phone_number: phone, code: otp }),
  });
}

export function getMe() {
  return request<User>("/api/account/get-me/");
}

export function updateMe(payload: Partial<User>) {
  return request<User>("/api/account/update/", {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export function getUserCars() {
  return request<UserCar[]>("/api/car/user-cars/");
}

export function getCatalogCars() {
  return request<CatalogCar[]>("/api/car/cars/");
}

export function createUserCar(payload: UserCarWrite) {
  return request<UserCar>("/api/car/user-cars/create/", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateUserCar(id: string, payload: Partial<UserCarWrite>) {
  return request<UserCar>(`/api/car/user-cars/${id}/update/`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export function deleteUserCar(id: string) {
  return request<void>(`/api/car/user-cars/${id}/delete/`, {
    method: "DELETE",
  });
}

export type CarServiceWrite = {
  service_type: string;
  service_date: string;
  service_mileage: number;
  service_cost: string;
  service_notes?: string | null;
};

export function createCarService(carId: string, payload: CarServiceWrite) {
  return request<CarService>(`/api/car/services/${carId}/create/`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getCarService(serviceId: string) {
  return request<CarService>(`/api/car/services/${serviceId}/detail/`);
}

export function updateCarService(serviceId: string, payload: Partial<CarServiceWrite>) {
  return request<CarService>(`/api/car/services/${serviceId}/update/`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export function deleteCarService(serviceId: string) {
  return request<void>(`/api/car/services/${serviceId}/delete/`, {
    method: "DELETE",
  });
}

export function getHouseholds() {
  return request<Household[]>("/api/households/");
}

export function getHousehold(id: string) {
  return request<Household>(`/api/households/${id}/`);
}

export function getHouseholdInvite(householdId: string) {
  return request<HouseholdInviteLink>(`/api/households/${householdId}/invite/`);
}

export function createHousehold(name = "") {
  return request<Household>("/api/households/", {
    method: "POST",
    body: JSON.stringify({ name }),
  });
}

export function updateHousehold(id: string, payload: { name: string }) {
  return request<Household>(`/api/households/${id}/update/`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export function getHouseholdMembers(id: string) {
  return request<HouseholdMember[]>(`/api/households/${id}/members/`);
}

export function removeHouseholdMember(householdId: string, memberId: string) {
  return request<void>(
    `/api/households/${householdId}/members/${memberId}/delete/`,
    {
      method: "DELETE",
    },
  );
}

export function getHouseholdInvites(householdId: string) {
  return request<HouseholdInvite[]>(`/api/households/${householdId}/invites/`);
}

export function createHouseholdInvite(householdId: string, phone_number: string) {
  return request<HouseholdInvite>(`/api/households/${householdId}/invites/`, {
    method: "POST",
    body: JSON.stringify({ phone_number }),
  });
}

export function cancelHouseholdInvite(householdId: string, inviteId: string) {
  return request<HouseholdInvite>(
    `/api/households/${householdId}/invites/${inviteId}/cancel/`,
    { method: "POST" },
  );
}

export function getMyInvites() {
  return request<HouseholdInvite[]>("/api/households/invites/");
}

export function acceptInvite(inviteId: string) {
  return request<Household>(`/api/households/invites/${inviteId}/accept/`, {
    method: "POST",
  });
}

export function declineInvite(inviteId: string) {
  return request<HouseholdInvite>(
    `/api/households/invites/${inviteId}/decline/`,
    { method: "POST" },
  );
}

export function getMechanics() {
  return request<Mechanic[]>("/api/mechanics/");
}

export function getMechanic(id: number) {
  return request<Mechanic>(`/api/mechanics/${id}/`);
}

export function personName(
  firstName?: string | null,
  lastName?: string | null,
  fallback = "بدون نام",
) {
  return [firstName, lastName].filter(Boolean).join(" ") || fallback;
}

export function roleLabel(role?: string | null) {
  if (role === "owner") {
    return "مالک";
  }
  if (role === "member") {
    return "عضو";
  }
  return "نامشخص";
}

export function carAdder(
  car: UserCar,
  households: Household[],
): { name: string; phone: string; role: string } | null {
  if (!car.created_by) {
    return null;
  }
  const household =
    households.find((item) => item.id === car.household) ??
    households.find((item) =>
      item.members.some((member) => member.user_id === car.created_by),
    );
  const member = household?.members.find(
    (item) => item.user_id === car.created_by,
  );
  if (!member) {
    return {
      name: "ثبت‌کننده",
      phone: "",
      role: "نامشخص",
    };
  }
  return {
    name: personName(member.first_name, member.last_name, member.phone_number),
    phone: member.phone_number,
    role: roleLabel(member.role),
  };
}

export function householdForCar(car: UserCar, households: Household[]) {
  return households.find((item) => item.id === car.household) ?? null;
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat("fa-IR").format(value);
}

export function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function formatMoney(value: string | number) {
  const amount = typeof value === "string" ? Number(value) : value;
  if (!Number.isFinite(amount)) {
    return String(value);
  }
  return new Intl.NumberFormat("fa-IR").format(amount);
}

export const GEARBOX_LABELS: Record<string, string> = {
  manual: "دستی",
  automatic: "اتوماتیک",
  cvt: "CVT",
  dct: "DCT",
  amt: "AMT",
  single_speed: "تک‌سرعته",
  other: "سایر",
};
