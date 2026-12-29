const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_FIELD_LENGTH = 5_000;

export interface Web3FormsSubmission {
  email: string;
  subject: string;
  message: string;
  captchaToken: string;
  name?: string;
  fields?: Record<string, string>;
}

interface Web3FormsResponse {
  success?: boolean;
}

export async function submitWeb3Forms(
  submission: Web3FormsSubmission
): Promise<void> {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
  if (!accessKey) {
    throw new Error(
      "The contact form is not configured yet. Please email vsunilkumarvzg@gmail.com."
    );
  }

  const email = submission.email.trim();
  const subject = submission.subject.trim();
  const message = submission.message.trim();
  const captchaToken = submission.captchaToken.trim();

  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    throw new Error("Please enter a valid email address.");
  }
  if (
    !subject ||
    subject.length > 120 ||
    !message ||
    message.length > MAX_FIELD_LENGTH
  ) {
    throw new Error("Please check the form details and try again.");
  }
  if (!captchaToken || captchaToken.length > MAX_FIELD_LENGTH) {
    throw new Error("Please complete the spam-protection check.");
  }

  const extraFields = submission.fields ?? {};
  if (
    Object.keys(extraFields).length > 20 ||
    Object.entries(extraFields).some(
      ([key, value]) =>
        !/^[a-zA-Z0-9_-]{1,60}$/.test(key) ||
        typeof value !== "string" ||
        value.length > MAX_FIELD_LENGTH
    )
  ) {
    throw new Error("Some form details are too long. Please shorten them.");
  }

  let response: Response;
  try {
    response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        ...extraFields,
        access_key: accessKey,
        name: submission.name?.trim(),
        email,
        subject,
        message,
        "h-captcha-response": captchaToken,
        botcheck: false,
      }),
    });
  } catch {
    throw new Error(
      "Could not reach the contact service. Check your connection and try again."
    );
  }

  let result: Web3FormsResponse;
  try {
    result = (await response.json()) as Web3FormsResponse;
  } catch {
    throw new Error(
      "The contact service returned an invalid response. Please try again."
    );
  }

  if (!response.ok || result.success !== true) {
    throw new Error(
      "The contact service could not send your request. Please check the captcha and try again."
    );
  }
}
