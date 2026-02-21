"use client";

const ContentOverlay = () => {
  return (
    <div className="relative z-10 flex flex-col justify-center p-12 text-white max-w-xl mx-auto">
      <div className="mb-12">
        <h2 className="text-4xl font-bold mb-6 text-center leading-tight">
          Welcome to the Future of HR Management
        </h2>
        <p className="text-lg text-blue-100 mb-10 leading-relaxed text-center">
          Streamline your workforce operations with powerful tools designed for
          modern HR professionals.
        </p>
        <div className="flex flex-col w-full justify-center items-center gap-3 bg-white/10 backdrop-blur-lg px-5 py-5 rounded mb-8 border border-white/20">
          <span className="font-semibold">💡 HR Tip of the Day</span>
          <p className="text-sm text-blue-100 leading-relaxed text-center">
            {
              "Tip: Schedule regular one-on-ones to boost employee engagement by 40%."
            }
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContentOverlay;
