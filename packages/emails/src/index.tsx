import { render } from "react-email";
import EmailSignIn, { type VercelInviteUserEmailProps } from "./vercel-invite-user";

export async function EmailSignInHtml(props: VercelInviteUserEmailProps) {
  return await render(<EmailSignIn {...props} />);
}
