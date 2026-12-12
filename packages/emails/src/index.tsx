import { render } from "react-email";
import MagicLink, { type MagicLinkProps } from "./magic-link";
import { Resend } from "resend";

export async function sendMagicLink({
  apiKey,
  props,
}: {
  apiKey: string;
  props: Required<MagicLinkProps>;
}) {
  const resend = new Resend(apiKey);
  return await resend.emails.send({
    from: "Support <no-reply@mail.efobi.dev>",
    to: props.email,
    subject: "Sign in to your account",
    html: await render(<MagicLink {...props} />),
  });
}
