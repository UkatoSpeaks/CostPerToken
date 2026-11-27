import { boolean, integer, numeric, pgTable, primaryKey, serial, text, timestamp } from "drizzle-orm/pg-core";

export const providers = pgTable("providers", {
  slug: text("slug").primaryKey(),
  name: text("name").notNull(),
  url: text("url"),
  official: boolean("official").notNull().default(false),
  // Only verified providers are shown; this is our trust edge over tokenpricing.co.
  verified: boolean("verified").notNull().default(false),
});

export const models = pgTable("models", {
  slug: text("slug").primaryKey(), // e.g. "anthropic/claude-opus-5.5"
  name: text("name").notNull(),
  vendor: text("vendor").notNull(),
  contextWindow: integer("context_window"),
  maxOutput: integer("max_output"),
  modalities: text("modalities").array().notNull().default([]),
  releasedAt: timestamp("released_at"),
});

// Prices are USD per 1M tokens. Null means "not offered", never zero.
export const offers = pgTable(
  "offers",
  {
    modelSlug: text("model_slug").notNull().references(() => models.slug),
    providerSlug: text("provider_slug").notNull().references(() => providers.slug),
    input: numeric("input", { mode: "number" }).notNull(),
    output: numeric("output", { mode: "number" }).notNull(),
    cacheRead: numeric("cache_read", { mode: "number" }),
    cacheWrite: numeric("cache_write", { mode: "number" }),
    batchDiscount: numeric("batch_discount", { mode: "number" }), // 0.5 = 50% off
    sourceUrl: text("source_url").notNull(),
    checkedAt: timestamp("checked_at").notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.modelSlug, t.providerSlug] })],
);

// Every price change is appended here; it powers history charts and price-drop alerts.
export const priceHistory = pgTable("price_history", {
  id: serial("id").primaryKey(),
  modelSlug: text("model_slug").notNull(),
  providerSlug: text("provider_slug").notNull(),
  input: numeric("input", { mode: "number" }).notNull(),
  output: numeric("output", { mode: "number" }).notNull(),
  recordedAt: timestamp("recorded_at").notNull().defaultNow(),
});

export const alerts = pgTable("alerts", {
  id: serial("id").primaryKey(),
  email: text("email").notNull(),
  modelSlug: text("model_slug").notNull().references(() => models.slug),
  confirmed: boolean("confirmed").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
