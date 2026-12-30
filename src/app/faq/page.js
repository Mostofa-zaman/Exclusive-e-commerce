import BreadCrumb from "@/components/common/BreadCrumb";
import Container from "@/components/common/Container";

export const metadata = {
  title: "FAQ | Exclusive",
  description: "Answers to common questions about shopping with Exclusive.",
};

const questions = [
  {
    question: "How can I track my order?",
    answer:
      "Sign in and open My Account, then select My Orders to review orders saved in this browser.",
  },
  {
    question: "Can I change or cancel an order?",
    answer:
      "Contact customer support as soon as possible with your order number. Changes depend on the order status.",
  },
  {
    question: "What payment methods are available?",
    answer:
      "Checkout currently offers cash on delivery and a card payment demo. No real card payment is processed.",
  },
  {
    question: "How do returns work?",
    answer:
      "Contact support with your order details for help with a return. Return eligibility may depend on the product.",
  },
  {
    question: "How do I contact support?",
    answer:
      "Email exclusive@gmail.com or call +88015-88888-9999. The Contact page has direct links.",
  },
];

export default function FaqPage() {
  return (
    <div className="min-w-0 overflow-x-clip bg-white">
      <Container className="py-4">
        <BreadCrumb />
      </Container>

      <Container className="pb-20 max-w-4xl">
        <h1 className="text-2xl font-semibold font-inter text-black sm:text-3xl md:text-4xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-4 text-gray-600 leading-relaxed">
          Helpful information about orders, payments, and support.
        </p>

        <div className="mt-10 min-w-0 divide-y divide-black/10 border-y border-black/10">
          {questions.map(({ question, answer }) => (
            <section key={question} className="min-w-0 py-6">
              <h2 className="text-base font-semibold sm:text-lg">{question}</h2>
              <p className="mt-2 text-sm md:text-base leading-relaxed text-gray-600">
                {answer}
              </p>
            </section>
          ))}
        </div>
      </Container>
    </div>
  );
}
