import { isDisposable } from "./disposable";
import { isRoleEmail } from "./role";
import { hasValidMX } from "./mx";
import { isPublicProvider } from "./provider";

export function isValidEmailFormat(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export interface EmailAnalysisResult {
  input: string;
  validFormat: boolean;
  disposable: boolean;
  roleBased: boolean;
  publicProvider: boolean;
  hasMx: boolean;
}

export async function analyzeEmail(
  email: string
): Promise<EmailAnalysisResult> {
  const result: EmailAnalysisResult = {
    input: email,
    validFormat: isValidEmailFormat(email),
    disposable: false,
    roleBased: false,
    publicProvider: false,
    hasMx: false,
  };

  if (!result.validFormat) return result;

  result.disposable = isDisposable(email);
  result.roleBased = isRoleEmail(email);
  result.publicProvider = isPublicProvider(email);
  result.hasMx = await hasValidMX(email);

  return result;
}

export { isDisposable, isRoleEmail, hasValidMX, isPublicProvider };
