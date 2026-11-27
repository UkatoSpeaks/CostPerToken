CREATE TABLE "alerts" (
	"id" serial PRIMARY KEY NOT NULL,
	"email" text NOT NULL,
	"model_slug" text NOT NULL,
	"confirmed" boolean DEFAULT false NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "models" (
	"slug" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"vendor" text NOT NULL,
	"context_window" integer,
	"max_output" integer,
	"modalities" text[] DEFAULT '{}' NOT NULL,
	"released_at" timestamp
);
--> statement-breakpoint
CREATE TABLE "offers" (
	"model_slug" text NOT NULL,
	"provider_slug" text NOT NULL,
	"input" numeric NOT NULL,
	"output" numeric NOT NULL,
	"cache_read" numeric,
	"cache_write" numeric,
	"batch_discount" numeric,
	"source_url" text NOT NULL,
	"checked_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "offers_model_slug_provider_slug_pk" PRIMARY KEY("model_slug","provider_slug")
);
--> statement-breakpoint
CREATE TABLE "price_history" (
	"id" serial PRIMARY KEY NOT NULL,
	"model_slug" text NOT NULL,
	"provider_slug" text NOT NULL,
	"input" numeric NOT NULL,
	"output" numeric NOT NULL,
	"recorded_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "providers" (
	"slug" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"url" text,
	"official" boolean DEFAULT false NOT NULL,
	"verified" boolean DEFAULT false NOT NULL
);
--> statement-breakpoint
ALTER TABLE "alerts" ADD CONSTRAINT "alerts_model_slug_models_slug_fk" FOREIGN KEY ("model_slug") REFERENCES "public"."models"("slug") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "offers" ADD CONSTRAINT "offers_model_slug_models_slug_fk" FOREIGN KEY ("model_slug") REFERENCES "public"."models"("slug") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "offers" ADD CONSTRAINT "offers_provider_slug_providers_slug_fk" FOREIGN KEY ("provider_slug") REFERENCES "public"."providers"("slug") ON DELETE no action ON UPDATE no action;