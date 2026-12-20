import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";
const db = new MongoClient(process.env.MONGODB_URI).db(process.env.DB_NAME || "pizzahub");
export const auth = betterAuth({
  database: mongodbAdapter(db),
  baseURL: process.env.BETTER_AUTH_URL, // must equal the server's CLIENT_URL (JWT issuer)
  emailAndPassword: { enabled: true, minPasswordLength: 6 },
  socialProviders: { google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET } },
  user: { additionalFields: {
    role: { type: "string", defaultValue: "customer", input: true },
    isBlocked: { type: "boolean", defaultValue: false, input: false },
    businessName: { type: "string", required: false },
    subscriptionPlan: { type: "string", defaultValue: "free", input: false },
    subscriptionExpiresAt: { type: "date", required: false, input: false } } },
  databaseHooks: { user: {
    // public signup can never create an admin
    create: { before: async (u) => ({ data: { ...u, role: ["vendor", "customer"].includes(u.role) ? u.role : "customer" } }) },
    // profile updates can never touch role / block / subscription
    update: { before: async (u) => { const { role, isBlocked, subscriptionPlan, subscriptionExpiresAt, ...rest } = u; return { data: rest }; } } } },
  plugins: [jwt()],
});
