import Link from "next/link";
import { getLocale } from "@/lib/locale";
import { createClient } from "@/lib/supabase/server";

const T = {
  th: { admin: "หลังบ้าน", teacher: "หน้าครู" },
  en: { admin: "Admin", teacher: "Teacher" },
  zh: { admin: "管理后台", teacher: "老师页面" },
};

/** Shortcuts to /admin and/or /teacher, shown only to staff. The pages themselves still check the role. */
export async function StaffLink() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
  const role = data?.role;
  if (role !== "admin" && role !== "teacher") return null;

  const t = T[await getLocale()];
  // Admins can also be a class teacher, so they get both shortcuts.
  return role === "admin" ? (
    <>
      <Link href="/admin" className="btn-primary min-h-10 px-3.5 text-sm">{t.admin}</Link>
      <Link href="/teacher" className="btn-ghost min-h-10 px-3.5 text-sm">{t.teacher}</Link>
    </>
  ) : (
    <Link href="/teacher" className="btn-primary min-h-10 px-3.5 text-sm">{t.teacher}</Link>
  );
}
