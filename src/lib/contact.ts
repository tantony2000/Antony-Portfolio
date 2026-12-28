export const limits = { name: 90, email: 254, subject: 140, message: 3000 };
export type FieldName = keyof typeof limits;
export type Contact = Record<FieldName, string>;
export type Errors = Partial<Contact>;

const oneLine = /[\u0000-\u001f\u007f\u2028\u2029]/;
const emailAddress = /^[^\s<>(),;:"\\@]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

export function validateContact(raw: unknown) {
  const record = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const data = {} as Contact;
  const errors: Errors = {};
  for (const key of Object.keys(limits) as FieldName[]) {
    const field = record[key];
    const value = typeof field === "string" ? field.trim() : "";
    data[key] = value;
    if (!value) errors[key] = "Enter your " + key + ".";
    else if (value.length > limits[key]) errors[key] = "Use at most " + limits[key] + " characters.";
    else if (key !== "message" && oneLine.test(value)) errors[key] = "Keep this field on one line.";
    else if (key === "email" && !emailAddress.test(value)) errors[key] = "Enter a valid email address.";
    else if (key === "message" && value.length < 10)
      errors[key] = "Please write at least 10 characters.";
  }
  return { data, errors, valid: !Object.keys(errors).length };
}

export function messageText(to: string, data: Contact) {
  return ["To: " + to, "Subject: " + data.subject, "", data.message, "", data.name, data.email].join(
    "\n",
  );
}

export function emailDraft(to: string, data: Contact) {
  return (
    "mailto:" +
    to +
    "?subject=" +
    encodeURIComponent(data.subject) +
    "&body=" +
    encodeURIComponent(data.message + "\r\n\r\n" + data.name + "\r\n" + data.email)
  );
}
