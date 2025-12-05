import { zodResolver } from '@hookform/resolvers/zod'
import { UseFormProps, useForm as useReactForm, FieldValues } from 'react-hook-form'
import { z } from 'zod'

// Generic form hook with Zod validation
export function useForm<T extends FieldValues = FieldValues>(
  schema: z.ZodSchema<T>,
  options?: Omit<UseFormProps<T>, 'resolver'>
) {
  return useReactForm<T>({
    resolver: zodResolver(schema as any),
    mode: 'onBlur',
    ...options,
  })
}

// Common validation schemas
export const commonSchemas = {
  // Basic text field validation
  requiredText: (fieldName: string) =>
    z.string().min(1, { message: `${fieldName} is required` }),

  // Email validation
  email: z.string().email({ message: 'Invalid email address' }),

  // Phone validation (basic)
  phone: z.string().regex(/^\d{10}$/, { message: 'Phone number must be 10 digits' }),

  // Number validation
  positiveNumber: z.number().min(1, { message: 'Must be a positive number' }),

  // Date validation
  date: z.string().refine((date) => !isNaN(Date.parse(date)), {
    message: 'Invalid date format',
  }),

  // Select field validation
  requiredSelect: (fieldName: string) =>
    z.string().min(1, { message: `${fieldName} is required` }),
}

// Facility form schema
export const facilitySchema = z.object({
  name: commonSchemas.requiredText('Facility name'),
  type: z.enum(['correctional', 'rehabilitation', 'transitional'], {
    message: 'Facility type is required',
  }),
  location: commonSchemas.requiredText('Location'),
  capacity: commonSchemas.positiveNumber,
})

// Program form schema
export const programSchema = z.object({
  name: commonSchemas.requiredText('Program name'),
  type: z.enum(['Educational', 'Vocational', 'Mental_Health_Behavioral', 'Religious_Faith-Based', 'Re-Entry', 'Therapeutic', 'Life_Skills'], {
    message: 'Program type is required',
  }),
  facility_id: z.number().min(1, { message: 'Facility is required' }),
  capacity: commonSchemas.positiveNumber,
  description: z.string().optional(),
})

// Resident form schema
export const residentSchema = z.object({
  name: commonSchemas.requiredText('Resident name'),
  facility_id: z.number().min(1, { message: 'Facility is required' }),
  admission_date: commonSchemas.date,
  status: z.enum(['active', 'inactive', 'transferred', 'released'], {
    message: 'Status is required',
  }),
})

// Class form schema
export const classSchema = z.object({
  name: commonSchemas.requiredText('Class name'),
  program_id: z.number().min(1, { message: 'Program is required' }),
  instructor: commonSchemas.requiredText('Instructor'),
  schedule: commonSchemas.requiredText('Schedule'),
  room: commonSchemas.requiredText('Room'),
  capacity: commonSchemas.positiveNumber,
})

export type FacilityFormData = z.infer<typeof facilitySchema>
export type ProgramFormData = z.infer<typeof programSchema>
export type ResidentFormData = z.infer<typeof residentSchema>
export type ClassFormData = z.infer<typeof classSchema>