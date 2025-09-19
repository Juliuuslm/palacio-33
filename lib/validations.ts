import { z } from "zod";

export const ContactSchema = z.object({
  nombre: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  email: z.string().email("Ingresa un email válido"),
  tel: z.string().optional().or(z.literal("")),
  tipoEvento: z.string().min(1, "Selecciona un tipo de evento"),
  fecha: z.string().optional().or(z.literal("")),
  invitados: z.string()
    .optional()
    .refine((val) => {
      if (!val || val === "") return true;
      const num = parseInt(val);
      return !isNaN(num) && num > 0;
    }, "Debe ser un número válido mayor a 0")
    .or(z.literal("")),
  mensaje: z.string()
    .max(1000, "El mensaje no puede exceder 1000 caracteres")
    .optional()
    .or(z.literal(""))
});

export type ContactFormValues = z.infer<typeof ContactSchema>;