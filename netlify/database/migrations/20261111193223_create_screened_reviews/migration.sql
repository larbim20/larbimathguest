CREATE TABLE "reviews" (
	"id" uuid PRIMARY KEY,
	"message" text NOT NULL,
	"reply" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
