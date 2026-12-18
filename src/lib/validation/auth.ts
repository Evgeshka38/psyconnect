import * as Yup from 'yup';

const emailSchema = Yup.string()
  .trim()
  .email('Please enter a valid email address')
  .required('Email is required');

const passwordSchema = Yup.string().required('Password is required');

export const registrationSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(2, 'Name must contain at least 2 characters')
    .required('Name is required'),

  email: emailSchema,

  password: passwordSchema.min(8, 'Password must contain at least 8 characters'),
});

export const loginSchema = Yup.object({
  email: emailSchema,
  password: passwordSchema,
});
