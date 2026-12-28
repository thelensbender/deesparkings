import nodemailer from "nodemailer";
import { createClient } from "@supabase/supabase-js";

const fields = [
  "name",
  "email",
  "phone",
  "address",
  "service",
  "date",
  "bedrooms",
  "bathrooms",
  "notes",
];

const required = ["name", "email", "phone", "address"];

const labels: Record<string, string> = {
  name: "Full Name",
  email: "Email Address",
  phone: "Phone Number",
  address: "Address",
  service: "Service Requested",
  date: "Preferred Date",
  bedrooms: "Bedrooms",
  bathrooms: "Bathrooms",
};

const escapeHtml = (value: unknown): string =>
  String(value ?? "-").replace(
    /[&<>"']/g,
    (char) =>
      (
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        }) as Record<string, string>
      )[char],
  );

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  const valid =
    body &&
    typeof body === "object" &&
    !Array.isArray(body) &&
    required.every(
      (key) => typeof body[key] === "string" && body[key].trim(),
    ) &&
    fields.every(
      (key) =>
        body[key] === undefined ||
        (typeof body[key] === "string" && body[key].length <= 2000),
    );

  if (!valid) {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const supabase = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SECRET_KEY!,
  );
  const row = Object.fromEntries(fields.map((key) => [key, body[key] || null]));
  const { error: saveError } = await supabase.from("quotes").insert(row);

  if (saveError) {
    console.error("Saving quote failed", saveError);
    return Response.json({ error: "Save failed" }, { status: 500 });
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });

  // Customer information
  const customerDetails = ["name", "email", "phone", "address"]
    .map(
      (key) => `
        <tr>
          <td style="padding:12px;background:#F5F7FA;border-bottom:4px solid #FFFFFF;width:35%;color:#667085;font-size:13px;">
            ${labels[key]}
          </td>
          <td style="padding:12px;background:#F5F7FA;border-bottom:4px solid #FFFFFF;color:#14213D;font-weight:600;font-size:14px;">
            ${escapeHtml(body[key])}
          </td>
        </tr>
      `,
    )
    .join("");

  // Service information
  const serviceDetails = ["service", "date", "bedrooms", "bathrooms"]
    .map(
      (key) => `
        <tr>
          <td style="padding:12px;border-bottom:1px solid #E5E7EB;color:#667085;font-size:13px;">
            ${labels[key]}
          </td>
          <td style="padding:12px;border-bottom:1px solid #E5E7EB;color:#14213D;font-weight:600;font-size:14px;">
            ${escapeHtml(body[key])}
          </td>
        </tr>
      `,
    )
    .join("");

  // HTML email template
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>

      <body style="margin:0;padding:30px 12px;background:#F2F4F7;font-family:Arial,Helvetica,sans-serif;">

        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
          <tr>
            <td align="center">

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"
                style="max-width:600px;background:#FFFFFF;border-radius:12px;overflow:hidden;">

                <!-- Header -->
                <tr>
                  <td style="background:#14213D;padding:35px 30px;">

                    <p style="margin:0 0 15px;color:#FFC857;font-size:12px;font-weight:bold;letter-spacing:2px;">
                      NEW QUOTE REQUEST
                    </p>

                    <h1 style="margin:0;color:#FFFFFF;font-size:26px;line-height:1.4;">
                      You've got a new lead.
                    </h1>

                    <p style="margin:12px 0 0;color:#D5DCE8;font-size:14px;line-height:1.6;">
                      A customer has submitted a quote request.
                      Here are the details.
                    </p>

                  </td>
                </tr>

                <!-- Gold accent -->
                <tr>
                  <td style="height:5px;background:#FFC857;"></td>
                </tr>

                <!-- Main content -->
                <tr>
                  <td style="padding:30px;">

                    <h2 style="margin:0 0 18px;color:#14213D;font-size:18px;">
                      Customer Information
                    </h2>

                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                      ${customerDetails}
                    </table>

                    <h2 style="margin:30px 0 18px;color:#14213D;font-size:18px;">
                      Service Details
                    </h2>

                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                      ${serviceDetails}
                    </table>

                    <!-- Additional notes -->
                    <h2 style="margin:30px 0 15px;color:#14213D;font-size:18px;">
                      Additional Notes
                    </h2>

                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td style="padding:18px;background:#FFF8E8;border-left:4px solid #FFC857;color:#475467;font-size:14px;line-height:1.7;">
                          ${escapeHtml(body.notes || "No additional notes provided.").replace(/\n/g, "<br>")}
                        </td>
                      </tr>
                    </table>

                    <!-- Follow-up section -->
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top:30px;">
                      <tr>
                        <td align="center" style="background:#14213D;border-radius:8px;padding:20px;">

                          <p style="margin:0;color:#FFFFFF;font-size:15px;font-weight:bold;">
                            Ready to follow up?
                          </p>

                          <p style="margin:8px 0 0;color:#FFC857;font-size:13px;">
                            Reply directly to this email to contact the customer.
                          </p>

                        </td>
                      </tr>
                    </table>

                  </td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td style="padding:22px 30px;background:#F5F7FA;text-align:center;">

                    <p style="margin:0;color:#14213D;font-size:13px;font-weight:bold;">
                      Quote Management System
                    </p>

                    <p style="margin:8px 0 0;color:#98A2B3;font-size:11px;">
                      This is an automated notification.
                    </p>

                  </td>
                </tr>

              </table>

            </td>
          </tr>
        </table>

      </body>
    </html>
  `;

try {
  await transporter.sendMail({
    from: process.env.GMAIL_USER,
    to: process.env.QUOTE_TO,
    replyTo: body.email,
    subject: "New Quote Request",
    text: fields.map((key) => `${key}: ${body[key] || "-"}`).join("\n"),
    html,
  });
} catch (error) {
  console.error("Quote email failed", error); // already saved
}

return Response.json({ ok: true });
}
