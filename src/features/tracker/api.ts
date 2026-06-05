import { createClient } from "@/lib/supabase/client";
import type { Expense, ExpenseCategory, ExpenseStats, CreateExpenseInput } from "./types";

function mapCategory(row: Record<string, unknown>): ExpenseCategory {
  return {
    id: row.id as string,
    name: row.name as string,
    icon: row.icon as string,
    color: row.color as string,
    isSystem: row.is_system as boolean,
    userId: row.user_id as string | null,
  };
}

function mapExpense(row: Record<string, unknown>): Expense {
  const cat = row.category as Record<string, unknown>;
  return {
    id: row.id as string,
    title: row.title as string,
    amount: Number(row.amount),
    currency: row.currency as Expense["currency"],
    categoryId: row.category_id as string,
    category: mapCategory(cat),
    note: row.note as string | null,
    date: row.date as string,
    transactionId: null,
    createdAt: row.created_at as string,
    updatedAt: row.updated_at as string,
  };
}

export async function listExpenses(
  filters: { month?: number; year?: number; categoryId?: string } = {}
): Promise<Expense[]> {
  const supabase = createClient();
  let query = supabase
    .from("expenses")
    .select("*, category:expense_categories(*)")
    .order("date", { ascending: false });

  if (filters.month !== undefined && filters.year !== undefined) {
    const y = filters.year;
    const m = filters.month;
    const start = `${y}-${String(m).padStart(2, "0")}-01`;
    const end = new Date(y, m, 0).toISOString().split("T")[0];
    query = query.gte("date", start).lte("date", end);
  }

  if (filters.categoryId) {
    query = query.eq("category_id", filters.categoryId);
  }

  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []).map((r) => mapExpense(r as Record<string, unknown>));
}

export async function getExpenseStats(
  month: number,
  year: number
): Promise<ExpenseStats> {
  const supabase = createClient();
  const start = `${year}-${String(month).padStart(2, "0")}-01`;
  const end = new Date(year, month, 0).toISOString().split("T")[0];

  const [{ data: currentData, error: currentErr }, { data: trendData, error: trendErr }] =
    await Promise.all([
      supabase
        .from("expenses")
        .select("amount, category:expense_categories(*)")
        .gte("date", start)
        .lte("date", end),
      supabase
        .from("expenses")
        .select("amount, date")
        .gte("date", new Date(year, month - 7, 1).toISOString().split("T")[0])
        .lte("date", end),
    ]);

  if (currentErr) throw currentErr;
  if (trendErr) throw trendErr;

  const catMap = new Map<string, { category: ExpenseCategory; amount: number }>();
  for (const row of currentData ?? []) {
    const cat = mapCategory(row.category as unknown as Record<string, unknown>);
    const existing = catMap.get(cat.id);
    if (existing) {
      existing.amount += Number(row.amount);
    } else {
      catMap.set(cat.id, { category: cat, amount: Number(row.amount) });
    }
  }

  const monthMap = new Map<string, number>();
  for (const row of trendData ?? []) {
    const d = new Date(row.date as string);
    const key = `${d.getFullYear()}-${d.getMonth() + 1}`;
    monthMap.set(key, (monthMap.get(key) ?? 0) + Number(row.amount));
  }

  const totalByCategory = Array.from(catMap.values());
  const grandTotal = totalByCategory.reduce((s, c) => s + c.amount, 0);
  const monthlyTotals = Array.from(monthMap.entries())
    .map(([key, total]) => {
      const [y, m] = key.split("-").map(Number);
      return { year: y, month: m, total };
    })
    .sort((a, b) => a.year - b.year || a.month - b.month);

  return { totalByCategory, monthlyTotals, grandTotal };
}

export async function createExpense(body: CreateExpenseInput): Promise<Expense> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { data, error } = await supabase
    .from("expenses")
    .insert({
      user_id: user.id,
      title: body.title,
      amount: body.amount,
      currency: body.currency,
      category_id: body.categoryId,
      note: body.note ?? null,
      date: body.date ? body.date.split("T")[0] : new Date().toISOString().split("T")[0],
    })
    .select("*, category:expense_categories(*)")
    .single();

  if (error) throw error;
  return mapExpense(data as Record<string, unknown>);
}

export async function updateExpense(
  id: string,
  body: Partial<CreateExpenseInput>
): Promise<Expense> {
  const supabase = createClient();
  const patch: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (body.title !== undefined) patch.title = body.title;
  if (body.amount !== undefined) patch.amount = body.amount;
  if (body.currency !== undefined) patch.currency = body.currency;
  if (body.categoryId !== undefined) patch.category_id = body.categoryId;
  if (body.note !== undefined) patch.note = body.note;
  if (body.date !== undefined) patch.date = body.date.split("T")[0];

  const { data, error } = await supabase
    .from("expenses")
    .update(patch)
    .eq("id", id)
    .select("*, category:expense_categories(*)")
    .single();

  if (error) throw error;
  return mapExpense(data as Record<string, unknown>);
}

export async function deleteExpense(id: string): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase.from("expenses").delete().eq("id", id);
  if (error) throw error;
}

export async function listCategories(): Promise<ExpenseCategory[]> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data, error } = await supabase
    .from("expense_categories")
    .select("*")
    .or(
      `is_system.eq.true,user_id.eq.${user?.id ?? "00000000-0000-0000-0000-000000000000"}`
    );

  if (error) throw error;
  return (data ?? []).map((r) => mapCategory(r as Record<string, unknown>));
}

export async function createCategory(body: {
  name: string;
  icon: string;
  color: string;
}): Promise<ExpenseCategory> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { data, error } = await supabase
    .from("expense_categories")
    .insert({ ...body, user_id: user.id, is_system: false })
    .select("*")
    .single();

  if (error) throw error;
  return mapCategory(data as Record<string, unknown>);
}

export async function deleteCategory(id: string): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase
    .from("expense_categories")
    .delete()
    .eq("id", id)
    .eq("is_system", false);
  if (error) throw error;
}
