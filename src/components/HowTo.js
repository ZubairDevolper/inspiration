import { MdOutlineKeyboardArrowRight } from "react-icons/md";

const STEPS = [
  "1. Register your custom domain name with Inspirations.",
  "2. Log into the website builder - included free with your domain.",
  "3. Add your own images, logos, and text to build your brand.",
  "4. Add or remove sections to customize your web pages.",
  "5. Publish your website - you're now online with your professional domain name!",
  "6. Grow your online presence with custom domain email, SEO, social media and marketing.",
];

export default function HowTo() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-0">
        <div className="grid gap-12 lg:grid-cols-2">
          <div data-aos="fade-right">
            <h2 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
              How to make a free website
            </h2>
          </div>

          <div>
            <ol data-aos="fade-left" data-aos-delay="200">
              {STEPS.map((step, index) => (
                <li
                  key={step}
                  data-aos="fade-left"
                  data-aos-delay={200 + index * 100}
                  className="flex items-start gap-4 bg-white p-1"
                >
                  <p className="pt-1 text-lg font-medium text-gray-700">
                    {step}
                  </p>
                </li>
              ))}
            </ol>

            <div>
              <a
                href="#"
                className="inline-flex items-center justify-center gap-1 text-lg font-semibold text-blue-500 
                           underline decoration-dotted underline-offset-8 transition-colors my-10"
              >
                Make Free Website
                <MdOutlineKeyboardArrowRight size={25} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
