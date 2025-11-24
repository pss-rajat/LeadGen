import { pgTable, serial, text, varchar, timestamp } from "drizzle-orm/pg-core";

export const lubricant_companies = pgTable("lubricant_companies", {
  id: serial("id").primaryKey(),
  company_name: text("company_name"),
  location: text("location"),
  source: text("source"),
  industry_type: text("industry_type"),
  mobile_number: varchar("mobile_number", { length: 100 }),
  email_id: varchar("email_id", { length: 255 }),
  raw_payload: text("raw_payload"),
  created_at: timestamp("created_at").defaultNow(),
});

