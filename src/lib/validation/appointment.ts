import * as Yup from 'yup';

export const appointmentSchema = Yup.object({
  name: Yup.string().trim().required('Name is required'),

  email: Yup.string()
    .trim()
    .email('Please enter a valid email address')
    .required('Email is required'),

  phone: Yup.string()
    .trim()
    .matches(/^\+?[\d\s().-]{7,20}$/, 'Please enter a valid phone number')
    .test('phone-digits', 'Please enter a valid phone number', (value) => {
      if (!value) return false;

      const length = value.replace(/\D/g, '').length;

      return length >= 7 && length <= 15;
    })
    .required('Phone number is required'),

  date: Yup.string().required('Please select a date'),

  time: Yup.string().required('Please select a time'),
});
