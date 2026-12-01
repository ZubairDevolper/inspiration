import Image from "next/image";

const INDUSTRIES = [
  {
    image: "/imgi_24_1900-sm.png",
    title: "Photographer Portfolios",
    description:
      "Showcase your work online with professional layouts, engaging galleries, and simple contact forms.",
  },
  {
    image: "/imgi_26_1791-sm.png",
    title: "Life Coach Websites",
    description:
      "Build client trust with a professional online presence. Add a blog, testimonials and forms. Optimize with third-party integrations.",
  },
  {
    image: "/imgi_28_1809-sm.png",
    title: "Small Business Sites",
    description:
      "55% of consumers search online before making a purchase. Create a professional website with the features you need to grow your business.",
  },
  {
    image: "/imgi_30_1896-sm.png",
    title: "Online Stores",
    description:
      "Get the tools you need to power your online store. Beautiful product galleries, diverse payment methods, member checkouts, and more.",
  },
  {
    image: "/imgi_32_1815-sm.png",
    title: "Real Estate Websites",
    description:
      "More than 51% of buyers find their homes online. Create your real estate website with engaging galleries and professional features to gain trust.",
  },
  {
    image: "/imgi_34_1895-sm.png",
    title: "Therapy Sites",
    description:
      "Speak to your ideal client and express your therapy specialization with website designs loaded with industry-specific content.",
  },
];

export default function Industries() {
  return (
    <section>
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-0">
        <div data-aos="zoom-in-down">
          <h2 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
            Beautiful websites for any goal.
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Whatever the industry, make your online presence stand out.     
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-6">
          {INDUSTRIES.map((industry, index) => (
            <div
              key={industry.title}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="rounded-2xl bg-white p-6"
            >
              <Image
                src={industry.image}
                alt={industry.title}
                width={280}
                height={180}
                className="aspect-[16/10] w-full rounded-xl object-cover"
              />
              <h3 className="mt-4 text-lg font-bold text-gray-900">
                {industry.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 font-semibold">
                {industry.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}