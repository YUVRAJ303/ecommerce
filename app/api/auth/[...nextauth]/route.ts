import { handlers } from "@/lib/auth";

// ✅ NextAuth v5 — GET aur POST dono export karo
export const { GET, POST } = handlers;

// ✅ Yeh important hai Vercel/Edge ke liye
export const runtime = "nodejs";