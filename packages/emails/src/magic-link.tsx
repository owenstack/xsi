import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Section,
  Tailwind,
  Text,
} from "react-email";

export interface MagicLinkProps {
  email: string;
  url: string;
}

export const MagicLink = ({ email, url }: MagicLinkProps) => {
  return (
    <Html>
      <Head />
      <Tailwind>
        <Body className="mx-auto my-auto bg-white px-2 font-sans">
          <Preview>Sign in to your account</Preview>
          <Container className="mx-auto my-[40px] max-w-[465px] rounded border border-[#eaeaea] border-solid p-[20px]">
            <Heading className="mx-0 my-[30px] p-0 text-center font-normal text-[24px] text-black">
              Sign in to your account
            </Heading>
            <Text className="text-[14px] text-black leading-[24px]">Hello!</Text>
            <Text className="text-[14px] text-black leading-[24px]">
              We received a request to sign in to your account associated with{" "}
              <span className="text-black">{email}</span>. Click the button below to sign in.
            </Text>
            <Section className="mt-[32px] mb-[32px] text-center">
              <Button
                className="rounded bg-[#000000] px-5 py-3 text-center font-semibold text-[12px] text-white no-underline"
                href={url}
              >
                Sign in
              </Button>
            </Section>
            <Text className="text-[14px] text-black leading-[24px]">
              If the button doesn't work, copy and paste this URL into your browser:{" "}
              <Link href={url} className="text-blue-600 no-underline">
                {url}
              </Link>
            </Text>
            <Hr className="mx-0 my-[26px] w-full border border-[#eaeaea] border-solid" />
            <Text className="text-[#666666] text-[12px] leading-[24px]">
              If you didn't request this email, you can safely ignore it. This link will expire
              shortly.
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

MagicLink.PreviewProps = {
  email: "alanturing@example.com",
  url: "https://example.com/api/auth/magic-link/verify?token=preview-token",
} as MagicLinkProps;

export default MagicLink;
