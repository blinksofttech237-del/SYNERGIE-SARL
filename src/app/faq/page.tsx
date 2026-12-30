import { getFAQs } from "@/lib/data";
import { FAQClient } from "@/app/faq/faq-client";

export const metadata = {
  title: "FAQ — SYNERGIE SARL",
  description: "Questions fréquentes sur SYNERGIE, supermarché et boulangerie à Dschang.",
};

export default async function FAQPage() {
  const faqs = await getFAQs();
  return <FAQClient faqs={faqs} />;
}
