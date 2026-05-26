import { z } from 'zod';

export const registerSchema = z.object({
  username: z.string().min(3).max(100),
  password: z.string().min(6),
  userrole: z.enum(['manager', 'customer']).default('customer')
});
export const loginSchema = z.object({ username: z.string().min(3), password: z.string().min(6) });
export const busSchema = z.object({ platenumber: z.string().min(2).max(30), totalseats: z.coerce.number().int().positive(), bustype: z.string().min(2).max(80) });
export const scheduleSchema = z.object({
  busid: z.coerce.number().int().positive(), routename: z.string().min(2), departurepoint: z.string().min(2), destination: z.string().min(2),
  departuretime: z.string().min(10), estimatedarrivaltime: z.string().min(10), ticketprice: z.coerce.number().nonnegative(),
  schedulestatus: z.enum(['active', 'cancelled', 'completed']).default('active')
});
export const bookingSchema = z.object({
  scheduleid: z.coerce.number().int().positive(), passengername: z.string().min(2), passengergender: z.enum(['male','female','other']),
  passengerphone: z.string().min(7).max(30), seatnumber: z.coerce.number().int().positive(), paymentstatus: z.enum(['pending','paid']).default('pending')
});
