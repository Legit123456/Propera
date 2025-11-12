import React from "react";
import Benefit1 from "../assets/Benefitimage-1.png";
import Benefit2 from "../assets/Benefitimage-2.png";
import ManWithPhone from "../assets/Image.png";

const ReliableSection = () => {
  const features = [
    {
      title: "The Most Reliable App",
      text: "Quick transfers and top-tier experience built for convenience.",
      img: Benefit1,
    },
    {
      title: "Fast Card Experience",
      text: "Use your Etran card anywhere, anytime seamlessly.",
      img: Benefit2,
    },
  ];

  return (
    <section className="px-10 py-20 bg-white">
      <h2 className="text-3xl font-bold text-center mb-8">
        The Most Reliable App
      </h2>
      <div className="grid md:grid-cols-2 gap-8">
        {features.map((f, i) => (
          <div
            key={i}
            className="rounded-2xl overflow-hidden shadow hover:-translate-y-2 transition"
          >
            <img
              src={f.img}
              alt={f.title}
              className="w-full h-60 object-cover"
            />
            <div className="p-6">
              <h3 className="font-semibold text-xl mb-2">{f.title}</h3>
              <p className="text-gray-600 text-sm">{f.text}</p>
            </div>
          </div>
        ))}
      </div>
      <img className="w-full my-20 rounded-md" src={ManWithPhone} alt="" />
    </section>
  );
};

export default ReliableSection;
