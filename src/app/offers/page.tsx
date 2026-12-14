import { DbUnavailableNotice } from "@/components/db-unavailable-notice";
import { ListingSearchForm } from "@/components/listing-search-form";
import { ListingCard } from "@/components/listing-card";
import { firstImageUrl, formatRelativeTime } from "@/lib/image-urls";
import { parseListingSearchParams } from "@/lib/listing-search";
import {
  offerScheduleExpired,
  offerScheduleLines,
  type OfferSchedule,
} from "@/lib/schedule-dates";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

type OfferRow = {
  id: string;
  title: string;
  description: string | null;
  category: string | null;
  status: string;
  image_urls: unknown;
  created_at: string;
  shop_in_japan_on: string | null;
  heading_to_indonesia_on: string | null;
  order_cutoff_on: string | null;
  schedule_note: string | null;
  is_seed: boolean;
};

const OFFER_STATUSES = [
  { value: "active", label: "active" },
  { value: "paused", label: "paused" },
  { value: "closed", label: "closed" },
];

export default async function OffersPage({
  searchParams,
}: {
  searchParams: Promise<{
    deleted?: string;
    q?: string;
    category?: string;
    status?: string;
  }>;
}) {
  const params = await searchParams;
  const filters = parseListingSearchParams(params);

  let rows: OfferRow[] = [];
  let dbOk = true;
  try {
    const supabase = await createClient();
    let dbQuery = supabase
      .from("offers")
      .select(
        "id, title, description, category, status, image_urls, created_at, shop_in_japan_on, heading_to_indonesia_on, order_cutoff_on, schedule_note, is_seed",
      );

    if (filters.category) {
      dbQuery = dbQuery.ilike("category", `%${filters.category}%`);
    }
    if (filters.status) {
      dbQuery = dbQuery.eq("status", filters.status);
    }
    if (filters.q) {
      const pattern = `%${filters.q}%`;
      dbQuery = dbQuery.or(
        `title.ilike.${pattern},description.ilike.${pattern}`,
      );
    }

    const { data: offers, error } = await dbQuery.order("created_at", {
      ascending: false,
    });
    if (error) throw error;
    rows = (offers ?? []) as OfferRow[];
  } catch {
    dbOk = false;
  }

  return (
    <main className="mx-auto max-w-3xl space-y-8 px-4 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Offers / 買えます投稿</h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            日本で買える商品・代行可能な出品。Penawaran proxy dari Jepang.
          </p>
        </div>
        {dbOk ? (
          <Link
            href="/offers/new"
            className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
          >
            New offer / 投稿する
          </Link>
        ) : null}
      </div>
      {!dbOk ? <DbUnavailableNotice /> : null}
      {dbOk && params.deleted ? (
        <p className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-100">
          投稿を削除しました。
        </p>
      ) : null}

      {dbOk ? (
        <>
          <ListingSearchForm
            basePath="/offers"
            q={filters.q}
            category={filters.category}
            status={filters.status}
            statusOptions={OFFER_STATUSES}
          />

          <div className="space-y-4">
            {rows.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-zinc-300 bg-white px-4 py-10 text-center text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
                {filters.hasFilters
                  ? "条件に合う投稿がありません。別のキーワードを試してください。"
                  : "まだOffers投稿がありません。Belum ada offers, bagikan yang bisa kamu belikan."}
              </p>
            ) : (
              rows.map((o) => {
                const schedule: OfferSchedule = {
                  shop_in_japan_on: o.shop_in_japan_on,
                  heading_to_indonesia_on: o.heading_to_indonesia_on,
                  order_cutoff_on: o.order_cutoff_on,
                  schedule_note: o.schedule_note,
                };
                const lines = offerScheduleLines(schedule);
                return (
                  <ListingCard
                    key={o.id}
                    href={`/offers/${o.id}`}
                    title={o.title}
                    category={o.category}
                    status={o.status}
                    excerpt={o.description}
                    imageUrl={firstImageUrl(o.image_urls)}
                    scheduleLines={lines}
                    scheduleExpired={offerScheduleExpired(schedule)}
                    isSample={o.is_seed}
                    meta={`更新 / Diperbarui ${formatRelativeTime(o.created_at)}`}
                  />
                );
              })
            )}
          </div>
        </>
      ) : null}
    </main>
  );
}
