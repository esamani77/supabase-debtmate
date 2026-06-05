-- ============================================================
-- DebtMate Supabase Schema
-- ============================================================

-- Expense Categories
CREATE TABLE expense_categories (
  id         UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id    UUID        REFERENCES auth.users(id) ON DELETE CASCADE,
  name       TEXT        NOT NULL,
  icon       TEXT        NOT NULL,
  color      TEXT        NOT NULL,
  is_system  BOOLEAN     NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Expenses
CREATE TABLE expenses (
  id          UUID           DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id     UUID           NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title       TEXT           NOT NULL,
  amount      DECIMAL(15,2)  NOT NULL,
  currency    TEXT           NOT NULL DEFAULT 'USD',
  category_id UUID           REFERENCES expense_categories(id) ON DELETE SET NULL,
  note        TEXT,
  date        DATE           NOT NULL DEFAULT CURRENT_DATE,
  created_at  TIMESTAMPTZ    NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ    NOT NULL DEFAULT NOW()
);

-- Indexes for common query patterns
CREATE INDEX expenses_user_date ON expenses (user_id, date DESC);
CREATE INDEX expenses_category   ON expenses (category_id);

-- Auto-update updated_at on every row modification
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

CREATE TRIGGER expenses_updated_at
  BEFORE UPDATE ON expenses
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================================
-- Row Level Security
-- ============================================================

ALTER TABLE expense_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE expenses            ENABLE ROW LEVEL SECURITY;

-- Categories: everyone can see system categories; users see their own custom ones
CREATE POLICY "categories_select" ON expense_categories
  FOR SELECT USING (is_system = true OR user_id = auth.uid());

-- Only users can insert their own non-system categories
CREATE POLICY "categories_insert" ON expense_categories
  FOR INSERT WITH CHECK (is_system = false AND user_id = auth.uid());

CREATE POLICY "categories_update" ON expense_categories
  FOR UPDATE USING (is_system = false AND user_id = auth.uid());

CREATE POLICY "categories_delete" ON expense_categories
  FOR DELETE USING (is_system = false AND user_id = auth.uid());

-- Expenses: each user sees and manages only their own rows
CREATE POLICY "expenses_select" ON expenses
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "expenses_insert" ON expenses
  FOR INSERT WITH CHECK (user_id = auth.uid());

CREATE POLICY "expenses_update" ON expenses
  FOR UPDATE USING (user_id = auth.uid());

CREATE POLICY "expenses_delete" ON expenses
  FOR DELETE USING (user_id = auth.uid());

-- ============================================================
-- Seed: System Categories
-- ============================================================

INSERT INTO expense_categories (name, icon, color, is_system, user_id) VALUES
  ('Food & Drink',   '🍔', '#E4572E', true, NULL),
  ('Transport',      '🚇', '#1F4D4D', true, NULL),
  ('Shopping',       '🛍️', '#E1B14C', true, NULL),
  ('Health',         '💊', '#5BA6A6', true, NULL),
  ('Entertainment',  '🎬', '#9B59B6', true, NULL),
  ('Housing',        '🏠', '#2ECC71', true, NULL),
  ('Education',      '📚', '#3498DB', true, NULL),
  ('Travel',         '✈️', '#E67E22', true, NULL),
  ('Utilities',      '💡', '#95A5A6', true, NULL),
  ('Other',          '💸', '#7F8C8D', true, NULL);
