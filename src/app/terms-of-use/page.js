import BreadCrumb from "@/components/common/BreadCrumb";
import Container from "@/components/common/Container";

export const metadata = {
  title: "Terms of Use | Exclusive",
  description: "Review the terms for using the Exclusive shopping website.",
};

const sections = [
  {
    title: "Using this website",
    body:
      "Use the website lawfully and provide accurate information when creating an account or placing an order. You are responsible for keeping your account details secure.",
  },
  {
    title: "Products and orders",
    body:
      "Product information, availability, and prices may change. An order is subject to confirmation and availability. Contact support if you need help with an order.",
  },
  {
    title: "Payments and demonstrations",
    body:
      "The current checkout is a frontend demonstration. Card details are not sent to a payment provider, and placing an order does not create a real purchase.",
  },
  {
    title: "Returns and support",
    body:
      "For assistance with a return or other shopping question, contact customer support. Return options depend on the item and order.",
  },
  {
    title: "Contact",
    body:
      "Questions about these terms can be sent to exclusive@gmail.com or discussed with support at +88015-88888-9999.",
  },
];

export default function TermsOfUsePage() {
  return (
    <div className="min-w-0 overflow-x-clip bg-white">
      <Container className="py-4">
        <BreadCrumb />
      </Container>

      <Container className="pb-20 max-w-4xl">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#DB4444]">
          Legal
        </p>
        <h1 className="mt-3 text-2xl font-semibold font-inter text-black sm:text-3xl md:text-4xl">
          Terms of Use
        </h1>
        <p className="mt-4 text-gray-600 leading-relaxed">
          These terms describe the basic conditions for using the Exclusive
          shopping website.
        </p>

        <div className="mt-10 min-w-0 space-y-8">
          {sections.map((section) => (
            <section
              key={section.title}
              className="min-w-0 border-b border-black/10 pb-8 last:border-b-0"
            >
              <h2 className="text-lg font-semibold text-black sm:text-xl">{section.title}</h2>
              <p className="mt-3 text-sm md:text-base text-gray-600 leading-relaxed">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </Container>
    </div>
  );
}
