import React from "react";
import SavingsFlex from "../assets/SavingsFlex.png";
import LockSavings from "../assets/LockSavings.png";

const SavingsSection = () => {
  const cards = [
    {
      title: "Savings Flex",
      text: "Earn 10% APY with full flexibility  withdraw anytime while your money keeps growing.",
      img: SavingsFlex,
    },
    {
      title: "Lock Savings",
      text: "Earn up to 15% APY when you lock your funds for a fixed period and enjoy higher returns.",
      img: LockSavings,
    },
    {
      title: "Ethical Savings",
      text: "Save with purpose. Earn 5% cashback on transaction fees every 30 days  100% ethical and transparent.",
      img: "https://via.placeholder.com/300x300.png?text=Target+Savings",
    },
  ];

  return (
    <section className="px-10 py-20 bg-white">
      <h2 className="text-3xl font-bold text-center mb-6">
        MoProsper Savings Plans
      </h2>
      <p className="text-center text-gray-500 mb-12">
        Smart ways to grow, save, and achieve your financial goals.
      </p>

      <div className="grid md:grid-cols-3 gap-8">
        {cards.map((card, i) => (
          <div
            key={i}
            className="rounded-2xl overflow-hidden shadow hover:-translate-y-2 transition"
          >
            <img
              src={card.img}
              alt={card.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <h3 className="font-semibold text-xl mb-2">{card.title}</h3>
              <p className="text-gray-600 text-sm">{card.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SavingsSection;
