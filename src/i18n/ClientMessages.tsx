import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { CLIENT_MESSAGE_SPECS, pickClientMessages, type ClientMessageSpecId } from "@/i18n/clientMessages";

// One provider per route, with only the namespaces that route's client tree
// actually calls. A root provider that forwards getMessages() would ship the
// full catalog on every page, including the long FAQ bodies.
export default async function ClientMessages({
  spec,
  children,
}: {
  spec: ClientMessageSpecId;
  children: React.ReactNode;
}) {
  const messages = await getMessages();
  return (
    <NextIntlClientProvider messages={pickClientMessages(messages, CLIENT_MESSAGE_SPECS[spec])}>
      {children}
    </NextIntlClientProvider>
  );
}
