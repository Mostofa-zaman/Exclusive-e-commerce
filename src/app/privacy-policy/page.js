import Container from "@/components/common/Container";
import BreadCrumb from "@/components/common/BreadCrumb";

export const metadata = {
  title: "Privacy Policy | Exclusive",
  description: "Learn how Exclusive collects, uses, and protects your personal information.",
};

const sections = [
  {
    title: "Information We Collect",
    body: "We collect information you provide when you create an account, place an order, subscribe to updates, or contact support. This may include your name, email address, phone number, shipping address, and order details.",
  },
  {
    title: "How We Use Your Information",
    body: "Your information is used to process orders, provide customer support, personalize your shopping experience, and send important service updates. We only use your data in ways that help us serve you better.",
  },
  {
    title: "Payments & Security",
    body: "Payments are handled through secure payment providers. Exclusive does not store full card details on its servers. We use reasonable technical and organizational measures to protect your personal information.",
  },
  {
    title: "Cookies",
    body: "We use cookies and similar technologies to keep your cart, remember preferences, and improve site performance. You can manage cookie settings in your browser at any time.",
  },
  {
    title: "Your Choices",
    body: "You can review and update your account information from your profile, opt out of marketing messages, or request help with your data by contacting our support team.",
  },
  {
    title: "Contact Us",
    body: "If you have questions about this Privacy Policy, contact us at exclusive@gmail.com or +88015-88888-9999.",
  },
];

export default function PrivacyPolicyPage() {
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
          Privacy Policy
        </h1>
        <p className="mt-4 text-gray-600 leading-relaxed">
          At Exclusive, we care about your privacy. This page explains what information we collect,
          how we use it, and the choices you have when shopping with us.
        </p>

        <div className="mt-10 min-w-0 space-y-8">
          {sections.map((section) => (
            <section key={section.title} className="min-w-0 border-b border-black/10 pb-8 last:border-b-0">
              <h2 className="text-lg font-semibold text-black sm:text-xl">{section.title}</h2>
              <p className="mt-3 text-sm md:text-base text-gray-600 leading-relaxed">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <p className="mt-10 text-sm text-gray-500">Last updated: March 2026</p>
      </Container>
    </div>
  );
}
