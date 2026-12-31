import ContactClient from "@/app/contact/contact-client";
import { getBusinessInfo } from "@/lib/business";

export const metadata = {
  title: "Contact",
  description: "Contactez SYNERGIE, supermarché et boulangerie à Dschang : téléphone, WhatsApp, adresse, horaires.",
};

export default async function ContactPage() {
  return <ContactClient info={await getBusinessInfo()} />;
}
