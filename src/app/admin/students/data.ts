import type { SupabaseClient } from "@supabase/supabase-js";
import type { AgeGroup } from "@/lib/format";

export type Parent = {
  id: string;
  full_name: string;
  phone: string | null;
  pdpa_consent_at: string | null;
  created_at: string;
  children: {
    id: string;
    nickname: string;
    birth_year: number;
    age_group: AgeGroup;
    enrollments: { status: string; class: { title: string } | null }[];
  }[];
};

export const STATUS_FILTER = {
  active: "กำลังเรียน",
  pending: "รอชำระ",
  none: "ยังไม่ลงทะเบียน",
} as const;
export type StatusFilter = keyof typeof STATUS_FILTER;

export type Filters = { q: string; age: AgeGroup | ""; status: StatusFilter | "" };

export function readFilters(sp: Record<string, string | string[] | undefined>, ages: readonly string[]): Filters {
  const s = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : "");
  const age = s("age");
  const status = s("status");
  return {
    q: s("q").trim().slice(0, 60),
    age: ages.includes(age) ? (age as AgeGroup) : "",
    status: status in STATUS_FILTER ? (status as StatusFilter) : "",
  };
}

/** Parents matching the search, with children narrowed to the age/status filters. */
export async function loadParents(supabase: SupabaseClient, f: Filters, limit: number) {
  let query = supabase
    .from("profiles")
    .select("id, full_name, phone, pdpa_consent_at, created_at, children(id, nickname, birth_year, age_group, enrollments(status, class:classes(title)))")
    .eq("role", "parent")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (f.q) {
    const name = f.q.replace(/[%,()*\\]/g, "");
    const digits = f.q.replace(/\D/g, "");
    query = query.or([name && `full_name.ilike.%${name}%`, digits && `phone.ilike.%${digits}%`].filter(Boolean).join(",") || "full_name.eq.");
  }
  const parents = ((await query).data ?? []) as unknown as Parent[];
  if (!f.age && !f.status) return parents;

  return parents
    .map((p) => ({
      ...p,
      children: p.children.filter((c) => {
        if (f.age && c.age_group !== f.age) return false;
        if (f.status === "none") return c.enrollments.every((e) => e.status === "cancelled");
        if (f.status) return c.enrollments.some((e) => e.status === f.status);
        return true;
      }),
    }))
    .filter((p) => p.children.length > 0);
}

export function filterQuery(f: Filters) {
  const p = new URLSearchParams();
  if (f.q) p.set("q", f.q);
  if (f.age) p.set("age", f.age);
  if (f.status) p.set("status", f.status);
  const s = p.toString();
  return s ? `?${s}` : "";
}
