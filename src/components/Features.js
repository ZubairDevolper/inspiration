const FEATURES = [
  {
    title: "Easy Website Builder",
    price: "Free with Domain Registration",
  },
  {
    title: "Low Domain Prices",
    price: "$14.77/year",
  },
  {
    title: "Online Scheduling",
    price: "$4.00/mo",
  },
  {
    title: "Responsive Website Templates",
    price: "Start for Free",
  },
  {
    
    title: "Email @YourDomain",
    price: "Free with Domain Registration",
  },
  {
    title: "Online Store",
    price: "$15.00/mo",
  },
];

export default function Features() {


  return (   
    <section id="builder" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-0">
        <div className="grid gap- sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="group border border-gray-200 bg-white px-6 py-3 transition-shadow hover:shadow-lg"   
            >
             
              <h3 className="mt-4 text-lg font-semibold text-gray-900">   
                {feature.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-gray-600">
                {feature.price}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
