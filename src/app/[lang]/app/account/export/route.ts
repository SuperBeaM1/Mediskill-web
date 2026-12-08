import { requireUser } from "@/lib/supabase/server";

/** PDPA data copy: everything stored about the signed-in account, as one JSON file. */
export async function GET() {
  const { supabase } = await requireUser();
  const { data, error } = await supabase.rpc("export_my_data");
  if (error) return new Response(error.message, { status: 500 });
  return new Response(JSON.stringify(data, null, 2), {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "content-disposition": 'attachment; filename="meditskill-my-data.json"',
      "cache-control": "no-store",
    },
  });
}
