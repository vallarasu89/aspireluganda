import { notifySubmissionSuccess } from '../components/common/SubmissionSuccessModal';

export interface FormSubmissionPayload {
  formType: string;
  fields: Record<string, string | string[] | undefined>;
  attachment?: File | null;
}

export interface FormSubmissionResult {
  ok: boolean;
  error?: string;
}

const FORM_ENDPOINT = (import.meta.env.VITE_FORM_ENDPOINT as string | undefined)?.trim();

/**
 * Unified form submission helper.
 * Never reports success unless a configured backend endpoint responds with HTTP 2xx.
 */
export async function submitInquiryForm(
  payload: FormSubmissionPayload,
): Promise<FormSubmissionResult> {
  if (!FORM_ENDPOINT) {
    return {
      ok: false,
      error:
        'Online form endpoint is not configured yet. Please contact us directly via WhatsApp (+256 782 726 275) or email info@aspireluganda.com.',
    };
  }

  try {
    let response: Response;

    if (payload.attachment) {
      const body = new FormData();
      body.append('formType', payload.formType);
      body.append('submittedAt', new Date().toISOString());
      for (const [key, value] of Object.entries(payload.fields)) {
        if (value !== undefined) {
          body.append(key, Array.isArray(value) ? value.join(', ') : value);
        }
      }
      body.append('attachment', payload.attachment);

      response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body,
      });
    } else {
      response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          formType: payload.formType,
          submittedAt: new Date().toISOString(),
          ...payload.fields,
        }),
      });
    }

    if (!response.ok) {
      const data = (await response.json().catch(() => null)) as { error?: string } | null;
      return {
        ok: false,
        error:
          data?.error ||
          `Submission failed (HTTP ${response.status}). Please try again or contact info@aspireluganda.com.`,
      };
    }

    const recipient =
      payload.fields.company ??
      payload.fields.organization ??
      payload.fields.fullName ??
      payload.fields.name;
    notifySubmissionSuccess({
      formType: payload.formType,
      recipientName: Array.isArray(recipient) ? recipient[0] : recipient,
    });

    return { ok: true };
  } catch {
    return {
      ok: false,
      error:
        'Network error while sending your request. Please check your connection or use WhatsApp / email directly.',
    };
  }
}
