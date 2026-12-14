const PROFANITY_PARTIAL = [
  /n+i+g+g+/i,
  /n+e+g+r+o+/i,
  /c+h+i+n+k+/i,
  /k+i+k+e+/i,
  /s+p+i+c+/i,
  /f+a+g+g+/i,
  /f+a+g+o+t+/i,
  /r+e+t+a+r+d+/i,
  /n+a+z+i+/i,
  /h+i+t+l+e+r+/i,
  /j+i+h+a+d+/i,
  /t+e+r+r+o+r+i+s+t+/i,
  /g+e+n+o+c+i+d+e+/i,
  /f+u+c+k+/i,
  /f+u+k+/i,
  /f+v+c+k+/i,
  /f+c+k+/i,
  /p+h+u+c+k+/i,
  /s+h+i+t+/i,
  /b+i+t+c+h+/i,
  /c+u+n+t+/i,
  /w+h+o+r+e+/i,
  /s+l+u+t+/i,
  /p+e+n+i+s+/i,
  /v+a+g+i+n+a+/i,
  /p+u+s+s+y+/i,
  /d+i+l+d+o+/i,
  /b+a+s+t+a+r+d+/i,
  /d+o+u+c+h+e+/i,
  /p+o+r+n+/i,
  /h+e+n+t+a+i+/i,
  /b+l+o+w+j+o+b+/i,
  /h+a+n+d+j+o+b+/i,
  /r+a+p+i+s+t+/i,
  /s+u+i+c+i+d+e+/i,
];

const PROFANITY_WHOLE = [
  /\b(?:a+s+s+|a+s+s+h+o+l+e+|a+r+s+e+|a+r+s+e+h+o+l+e+|j+a+c+k+a+s+s+|d+i+c+k+h+e+a+d+)\b/i,
  /\b(?:d+i+c+k+|c+o+c+k+|t+i+t+s+|b+o+o+b+s+|n+i+p+p+l+e+|a+n+u+s+)\b/i,
  /\b(?:c+u+m+|j+i+z+z+|s+e+x+|x+x+x+|n+u+d+e+)\b/i,
  /\b(?:kill\s*yourself|kys|rape)\b/i,
];

const PLACEHOLDER_NAMES = new Set([
  "test",
  "tese",
  "testing",
  "tester",
  "tested",
  "sample",
  "demo",
  "dummy",
  "asdf",
  "asdfgh",
  "asdfjkl",
  "qwerty",
  "zxcvbn",
  "abc",
  "xyz",
  "123",
  "1234",
  "12345",
  "123456",
  "foo",
  "bar",
  "baz",
  "temp",
  "fake",
  "none",
  "null",
  "undefined",
  "nan",
  "admin",
  "administrator",
  "root",
  "guest",
  "user",
  "visitor",
  "someone",
  "anyone",
  "nobody",
  "me",
  "myself",
  "you",
  "your_name",
  "yourname",
  "anonymous",
  "unknown",
  "blank",
  "aaaa",
  "zzzz",
  "xxx",
  "yyy",
  "blah",
  "random",
  "bot",
]);

const KEYBOARD_SMASH =
  /(?:asdf|qwer|zxcv|ghjk|hjkl|dfgh|fghj|sdfg|tyui|yuio|uiop|wert|erty|rtyu)/i;

function normalizeLeet(str?: string): string {
  if (!str) return "";
  return str
    .toLowerCase()
    .replace(/[@4]/g, "a")
    .replace(/[$5]/g, "s")
    .replace(/[1!|]/g, "i")
    .replace(/[0]/g, "o")
    .replace(/[3]/g, "e")
    .replace(/[7+]/g, "t")
    .replace(/[8]/g, "b")
    .replace(/[^a-z0-9\s]/g, "");
}

export function containsProfanity(value?: string): boolean {
  if (!value || typeof value !== "string") return false;
  const trimmed = value.trim();
  const leet = normalizeLeet(trimmed);
  const compact = leet.replace(/[\s\d_]+/g, "");

  for (const re of PROFANITY_PARTIAL) {
    if (re.test(trimmed) || re.test(leet) || re.test(compact)) return true;
  }
  for (const re of PROFANITY_WHOLE) {
    if (re.test(trimmed) || re.test(leet)) return true;
  }

  const tokens = trimmed
    .toLowerCase()
    .split(/[\s,._\-+/\\|*~`!@#$%^&()]+/)
    .filter(Boolean);
  for (const tok of tokens) {
    const tLeet = normalizeLeet(tok);
    for (const re of PROFANITY_PARTIAL) {
      if (re.test(tok) || re.test(tLeet)) return true;
    }
    for (const re of PROFANITY_WHOLE) {
      if (re.test(tok) || re.test(tLeet)) return true;
    }
  }
  return false;
}

export function checkSpam(value?: string): { isSpam: boolean; reason?: string } {
  if (!value || typeof value !== "string") {
    return { isSpam: true, reason: "Text is empty." };
  }
  const trimmed = value.trim();
  if (/<[^>]*>|javascript:|data:text\/html/i.test(trimmed)) {
    return { isSpam: true, reason: "HTML tags and scripts are not allowed." };
  }
  if (
    /https?:\/\/|www\.|t\.me\/|wa\.me\/|discord\.gg\/|bit\.ly\/|tinyurl\.com|\.(?:com|org|net|xyz|io|app|co|ru|cn|top|site|online|live)\b/i.test(
      trimmed
    )
  ) {
    return {
      isSpam: true,
      reason: "Links, websites, and promotions are not allowed.",
    };
  }
  if (/(.)\1{4,}/i.test(trimmed)) {
    return { isSpam: true, reason: "Repeated character spam is not allowed." };
  }
  return { isSpam: false };
}

function isGibberishWord(word: string): boolean {
  const lower = word.trim().toLowerCase();
  if (lower.length < 2) return false;
  return (
    PLACEHOLDER_NAMES.has(lower) ||
    KEYBOARD_SMASH.test(lower) ||
    (/^[a-z'-]+$/i.test(lower) && !/[aeiouy]/i.test(lower)) ||
    /[bcdfghjklmnpqrstvwxz]{4,}/i.test(lower) ||
    /(.)\1{2,}/i.test(lower)
  );
}

export function validatePersonName(
  value: string | undefined,
  label: string
): { valid: boolean; error?: string } {
  if (!value || typeof value !== "string") {
    return { valid: false, error: `${label} is required.` };
  }
  const trimmed = value.trim();
  if (trimmed.length < 2) {
    return { valid: false, error: `${label} must be at least 2 characters.` };
  }
  if (trimmed.length > 15) {
    return { valid: false, error: `${label} cannot exceed 15 characters.` };
  }
  if (!/^[\p{L}\p{M}' -]+$/u.test(trimmed)) {
    return {
      valid: false,
      error: `${label} must contain letters only (no numbers or symbols).`,
    };
  }
  if (PLACEHOLDER_NAMES.has(trimmed.toLowerCase())) {
    return {
      valid: false,
      error: `Please enter your real ${label.toLowerCase()}, not a placeholder.`,
    };
  }
  if (containsProfanity(trimmed)) {
    return { valid: false, error: "Inappropriate language is not permitted." };
  }
  const spam = checkSpam(trimmed);
  if (spam.isSpam) {
    return {
      valid: false,
      error: spam.reason || `Please enter a valid ${label.toLowerCase()}.`,
    };
  }
  for (const part of trimmed.split(/[\s-]+/).filter(Boolean)) {
    if (isGibberishWord(part)) {
      return {
        valid: false,
        error: `Please enter a valid ${label.toLowerCase()}.`,
      };
    }
  }
  return { valid: true };
}

export function validatePassSubmission(input: {
  firstName?: string;
  lastName?: string;
  role?: string;
  comment?: string;
}): { valid: boolean; error?: string } {
  const firstCheck = validatePersonName(input.firstName, "First name");
  if (!firstCheck.valid) return firstCheck;

  if (input.lastName && input.lastName.trim()) {
    const lastCheck = validatePersonName(input.lastName, "Last name");
    if (!lastCheck.valid) return lastCheck;
  }

  if (input.role && input.role.trim()) {
    const role = input.role.trim();
    if (role.length < 2) {
      return { valid: false, error: "Role must be at least 2 characters." };
    }
    if (role.length > 25) {
      return { valid: false, error: "Role cannot exceed 25 characters." };
    }
    if (containsProfanity(role)) {
      return {
        valid: false,
        error: "Inappropriate language in role is not permitted.",
      };
    }
    const spam = checkSpam(role);
    if (spam.isSpam) {
      return { valid: false, error: spam.reason || "Invalid role text." };
    }
  }

  if (input.comment && input.comment.trim()) {
    const comment = input.comment.trim();
    if (comment.length < 2) {
      return { valid: false, error: "Message must be at least 2 characters." };
    }
    if (comment.length > 70) {
      return { valid: false, error: "Message cannot exceed 70 characters." };
    }
    if (containsProfanity(comment)) {
      return {
        valid: false,
        error: "Inappropriate or vulgar language in message is not permitted.",
      };
    }
    const spam = checkSpam(comment);
    if (spam.isSpam) {
      return {
        valid: false,
        error: spam.reason || "Spam or promotional text is not permitted.",
      };
    }
  }

  return { valid: true };
}

export function capitalizeWords(value?: string): string {
  return value ? value.replace(/\b[a-z]/gi, (ch) => ch.toUpperCase()) : "";
}

export function capitalizeFirstLetter(value?: string): string {
  return value
    ? value.replace(/^([^\p{L}]*)(\p{L})/u, (_, p1, p2) => p1 + p2.toUpperCase())
    : "";
}
