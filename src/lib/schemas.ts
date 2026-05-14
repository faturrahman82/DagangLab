import { z } from "zod";

export const authFormSchema = z.object({
  email: z.email("Email tidak valid."),
  password: z.string().min(6, "Password minimal 6 karakter."),
});

export const registerFormSchema = authFormSchema.extend({
  fullName: z.string().min(2, "Nama minimal 2 karakter."),
  role: z.enum(["pelajar", "mahasiswa", "umkm_pemula", "mentor_guru", "lainnya"]),
});

export const forgotPasswordSchema = z.object({
  email: z.email("Email tidak valid."),
});

export const onboardingSchema = z.object({
  fullName: z.string().min(2),
  role: z.enum(["pelajar", "mahasiswa", "umkm_pemula", "mentor_guru", "lainnya"]),
  experienceLevel: z.enum(["pemula", "menengah", "lanjut"]),
  preferredBusinessType: z.string().min(2),
  goal: z.string().min(2),
});

export const simulationSetupSchema = z.object({
  scenarioId: z.uuid().optional(),
  scenarioSlug: z.string().min(2).optional(),
  name: z.string().min(3),
  difficulty: z.enum(["mudah", "sedang", "sulit"]),
  mode: z.enum(["santai", "tantangan"]),
  mentorIntensity: z.enum(["ringkas", "normal", "detail"]),
  totalDays: z.coerce.number().int().min(7).max(30),
  startingCapital: z.coerce.number().int().min(100000).max(5000000),
});

export const dailyDecisionSchema = z.object({
  sellingPrice: z.coerce.number().int().nonnegative(),
  restockQuantity: z.coerce.number().int().nonnegative(),
  promoBudget: z.coerce.number().int().nonnegative(),
  discountPercent: z.coerce.number().min(0).max(100),
  productQuality: z.coerce.number().int().min(1).max(5),
  packagingQuality: z.coerce.number().int().min(1).max(5).default(3),
  serviceLevel: z.coerce.number().int().min(1).max(5),
  strategyNotes: z.string().optional(),
});

export const mentorChatSchema = z.object({
  message: z.string().min(3),
  simulationId: z.uuid().optional(),
  dayNumber: z.number().int().positive().optional(),
});

export const profileUpdateSchema = z.object({
  fullName: z.string().min(2),
  role: z.enum(["pelajar", "mahasiswa", "umkm_pemula", "mentor_guru", "lainnya"]),
  experienceLevel: z.enum(["pemula", "menengah", "lanjut"]),
  preferredBusinessType: z.string().min(2),
  goal: z.string().min(2),
});

export const settingsUpdateSchema = z.object({
  mentorIntensity: z.enum(["ringkas", "normal", "detail"]),
  themePreference: z.enum(["cerah", "fokus"]),
  notificationEnabled: z.boolean(),
});
