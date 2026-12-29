"use client";

import HCaptcha from "@hcaptcha/react-hcaptcha";

const WEB3FORMS_HCAPTCHA_SITE_KEY = "50b2fe65-b00b-4b9e-ad62-3ba471098be2";

interface Web3FormsCaptchaProps {
  onTokenChange: (token: string) => void;
}

export function Web3FormsCaptcha({
  onTokenChange,
}: Web3FormsCaptchaProps) {
  return (
    <div className="space-y-2">
      <p className="font-archivo text-xs text-body">
        Complete this check to help prevent spam.
      </p>
      <HCaptcha
        sitekey={WEB3FORMS_HCAPTCHA_SITE_KEY}
        reCaptchaCompat={false}
        onVerify={onTokenChange}
        onExpire={() => onTokenChange("")}
        onError={() => onTokenChange("")}
      />
    </div>
  );
}
