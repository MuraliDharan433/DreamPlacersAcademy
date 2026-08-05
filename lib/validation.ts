export interface EnquiryFormValues {
  name: string;
  mobile: string;
  email: string;
  course: string;
  message: string;
}

export type EnquiryFormErrors = Partial<Record<keyof EnquiryFormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d][\d\s-]{8,15}$/;

/**
 * Pure validator, deliberately free of React and of any transport concern —
 * the same function can validate the payload server-side in Phase 2.
 * Email is optional here because the original form only required a phone number.
 */
export function validateEnquiry(values: EnquiryFormValues): EnquiryFormErrors {
  const errors: EnquiryFormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }

  if (!PHONE_PATTERN.test(values.mobile.trim())) {
    errors.mobile = "Enter a valid phone number.";
  }

  if (values.email.trim() && !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Enter a valid email address, or leave this blank.";
  }

  if (!values.course) {
    errors.course = "Select the course you are interested in.";
  }

  return errors;
}

export const emptyEnquiry: EnquiryFormValues = {
  name: "",
  mobile: "",
  email: "",
  course: "",
  message: "",
};
