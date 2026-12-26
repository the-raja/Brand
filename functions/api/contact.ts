interface ContactPayload {
  name?: string;
  email?: string;
  company?: string;
  interest?: string;
  message?: string;
  consent?: boolean;
}

function jsonResponse(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

export async function onRequestPost(context: { request: Request }): Promise<Response> {
  try {
    const body = (await context.request.json()) as ContactPayload;

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const interest = typeof body.interest === "string" ? body.interest.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    const errors: Record<string, string> = {};

    if (name.length < 2) {
      errors.name = "Please enter your full name.";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      errors.email = "Please enter a valid business email address.";
    }

    if (!interest) {
      errors.interest = "Please select what you would like to discuss.";
    }

    if (message.length < 15) {
      errors.message =
        "Please share a brief overview of your business and goals (at least 15 characters).";
    }

    if (body.consent !== true) {
      errors.consent =
        "Please confirm consent so we may respond to your enquiry.";
    }

    if (Object.keys(errors).length > 0) {
      return jsonResponse(
        {
          ok: false,
          message: "Please review the highlighted fields below.",
          errors,
        },
        400
      );
    }

    // Production note: connect your email transport (e.g. Resend) or n8n webhook here.
    return jsonResponse(
      {
        ok: true,
        message:
          "Thank you. Your enquiry has been received and we will respond within one business day.",
      },
      200
    );
  } catch {
    return jsonResponse(
      {
        ok: false,
        message: "Invalid request payload. Please try again.",
      },
      400
    );
  }
}
