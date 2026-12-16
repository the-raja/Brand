import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  company?: string;
  interest?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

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

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted fields below.",
          errors,
        },
        { status: 400 }
      );
    }

    // Production note: connect your email transport or CRM webhook here.
    return NextResponse.json(
      {
        ok: true,
        message:
          "Thank you. Your enquiry has been received and we will respond within one business day.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Invalid request payload. Please try again.",
      },
      { status: 400 }
    );
  }
}
