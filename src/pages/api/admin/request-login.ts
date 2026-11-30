export const prerender = false;

import { createMagicLink } from "../../../lib/adminAuth";
import { sendMagicLinkEmail } from "../../../lib/adminEmail";

export async function POST({ request }) {
  let volunteer = false;
  try {
    const form = await request.formData();
    volunteer = form.get("workspace") === "volunteer";
    const email = String(form.get("email") || "").trim();
    const magicLink = await createMagicLink(email, request);

    if (volunteer) { const link = new URL(magicLink.link); link.searchParams.set("workspace", "volunteer"); magicLink.link = link.toString(); }
    await sendMagicLinkEmail({
      to: magicLink.email,
      link: magicLink.link,
      expiresAt: magicLink.expiresAt,
    });

    return Response.redirect(new URL(volunteer ? "/volunteer/sign-in?sent=1" : "/admin?sent=1", request.url), 303);
  } catch (error) {
    return redirectWithError(request, error?.message || "Unable to send login link.", volunteer);
  }
}

function redirectWithError(request, message, volunteer = false) {
  const url = new URL(volunteer ? "/volunteer/sign-in" : "/admin", request.url);
  url.searchParams.set("error", message);
  return Response.redirect(url, 303);
}
