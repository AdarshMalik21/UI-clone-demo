import React from "react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Ravi Kumar",
      role: "Software Engineer",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      testimonial:
        "The financial advice I received was invaluable. It helped me to secure my future and make sound investment decisions. I highly recommend their services to anyone looking for expert financial guidance.",
    },
    {
      name: "Priya Sharma",
      role: "Marketing Manager",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      testimonial:
        "I was able to get a personal loan with a great interest rate, all thanks to their amazing team. The process was smooth and hassle-free. I am very satisfied with the service provided.",
    },
    {
      name: "Amit Singh",
      role: "Entrepreneur",
      avatar: "https://randomuser.me/api/portraits/men/36.jpg",
      testimonial:
        "Their team is extremely knowledgeable and professional. They helped me to understand the complexities of the stock market and make profitable investments. I am grateful for their support.",
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-800">
            What Our Clients Say
          </h2>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
            We are proud to have helped so many people achieve their financial
            goals. Here's what some of our clients have to say about our
            services.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-orange-50 rounded-lg shadow-lg p-8 flex flex-col items-center text-center transform transition duration-500 hover:scale-105"
            >
              <img
                src={testimonial.avatar}
                alt={testimonial.name}
                className="w-24 h-24 rounded-full mb-6"
              />
              <p className="text-slate-600 mb-6 italic">
                "{testimonial.testimonial}"
              </p>
              <h3 className="text-xl font-bold text-slate-800">
                {testimonial.name}
              </h3>
              <p className="text-slate-500">{testimonial.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
