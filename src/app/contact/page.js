import Link from "next/link";
import BreadCrumb from "@/components/common/BreadCrumb";
import Container from "@/components/common/Container";

export const metadata = {
  title: "Contact | Exclusive",
  description: "Get in touch with the Exclusive customer support team.",
};

export default function ContactPage() {
  return (
    <div className="min-w-0 overflow-x-clip bg-white">
      <Container className="py-4">
        <BreadCrumb />
      </Container>

      <Container className="pb-20 max-w-4xl">
        <h1 className="text-2xl font-semibold font-inter text-black sm:text-3xl md:text-4xl">
          Contact Us
        </h1>
        <p className="mt-4 text-gray-600 leading-relaxed">
          Our support team can help with orders, products, and account questions.
          Contact us using one of the options below.
        </p>

        <div className="mt-10 grid min-w-0 gap-6 sm:grid-cols-2">
          <section className="min-w-0 rounded-lg border border-black/10 p-5 sm:p-6">
            <h2 className="text-lg font-semibold">Email</h2>
            <p className="mt-2 text-sm text-gray-600">For general questions and order support.</p>
            <a
              href="mailto:exclusive@gmail.com"
              className="mt-4 inline-block max-w-full break-words text-sm font-medium text-[#DB4444] hover:underline"
            >
              exclusive@gmail.com
            </a>
          </section>
          <section className="min-w-0 rounded-lg border border-black/10 p-5 sm:p-6">
            <h2 className="text-lg font-semibold">Phone</h2>
            <p className="mt-2 text-sm text-gray-600">Call our customer support team.</p>
            <a
              href="tel:+8801588889999"
              className="mt-4 inline-block max-w-full break-words text-sm font-medium text-[#DB4444] hover:underline"
            >
              +88015-88888-9999
            </a>
          </section>
        </div>

        <p className="mt-8 text-sm text-gray-600">
          For common questions, visit our{" "}
          <Link href="/faq" className="font-medium text-[#DB4444] hover:underline">
            FAQ
          </Link>
          .
        </p>
      </Container>
    </div>
  );
}
