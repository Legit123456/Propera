import React from "react";

const SoftwareSection = () => {
  const icons = [
    {
      title: "Safe Storage",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-12 h-12 mb-3"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 7h18" />
          <rect x="3" y="7" width="18" height="11" rx="2" />
          <path d="M10 11h4" />
        </svg>
      ),
    },
    {
      title: "Secure",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-12 h-12 mb-3"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="11" width="18" height="10" rx="2" />
          <path d="M7 11V9a5 5 0 0 1 10 0v2" />
          <circle cx="12" cy="16" r="1" />
        </svg>
      ),
    },
    {
      title: "Earn Interest",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-12 h-12 mb-3"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="8" />
          <path d="M10 9.5a2 2 0 1 1 4 0c0 1.5-2 1.5-2 2.5s2 .5 2 2" />
        </svg>
      ),
    },
    {
      title: "Family Plans",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-12 h-12 mb-3"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="9" cy="8" r="2" />
          <path d="M7 14c0-1.5 1.5-2 2-2h2c.5 0 2 .5 2 2v2H7v-2z" />
          <circle cx="17" cy="10" r="1.5" />
        </svg>
      ),
    },
  ];

  return (
    <section className="px-10 py-20 bg-white text-center">
      <h2 className="text-3xl font-bold mb-4 text-purple-700">
        First Class Software
      </h2>
      <p className="text-gray-500 mb-10">
        Get a fast, reliable, and secure system experience for your financial
        needs.
      </p>

      <div className="grid md:grid-cols-4 gap-6 justify-center">
        {icons.map((item, i) => (
          <div
            key={i}
            className="bg-purple-700 text-white rounded-xl py-10 px-4 flex flex-col items-center"
          >
            <div className="text-4xl mb-3">{item.icon}</div>
            <p>{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SoftwareSection;
