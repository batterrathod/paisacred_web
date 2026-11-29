import { motion } from "framer-motion";

export default function Comparison() {
  return (
    <section className="bg-white py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ===== HEADING ===== */}
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Compare Our Offerings
          </h2>
          <p className="text-gray-500 text-sm sm:text-base max-w-2xl mx-auto">
            See how PaisaCredstands out from traditional financial services
          </p>
        </div>

        {/* ===== TABLE ===== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="overflow-x-auto"
        >
          <div className="min-w-[900px] bg-white border border-blue-100 rounded-2xl shadow-lg overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gradient-to-r from-blue-50 to-indigo-50">
                  <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                    Features
                  </th>
                  <th className="px-6 py-4 text-sm font-semibold text-blue-600">
                    PaisaCred
                  </th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                    Traditional Banks
                  </th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                    Other Aggregators
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {[
                  {
                    feature: "Number of Partners",
                    PaisaCred: "90+ Banks",
                    bank: "Single Bank",
                    other: "20–30 Banks",
                  },
                  {
                    feature: "Approval Time",
                    PaisaCred: "24–48 Hours",
                    bank: "7–15 Days",
                    other: "3–7 Days",
                  },
                  {
                    feature: "Interest Rates",
                    PaisaCred: "Best in Market",
                    bank: "Fixed Rates",
                    other: "Competitive",
                  },
                  {
                    feature: "Documentation",
                    PaisaCred: "100% Digital",
                    bank: "Physical Paperwork",
                    other: "Partial Digital",
                  },
                  {
                    feature: "Customer Support",
                    PaisaCred: "24/7 Available",
                    bank: "Banking Hours",
                    other: "Business Hours",
                  },
                  {
                    feature: "Service Charges",
                    PaisaCred: "Zero Fees",
                    bank: "Processing Fees",
                    other: "Variable Fees",
                  },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition duration-200">
                    <td className="px-6 py-4 text-sm font-medium text-gray-800">
                      {row.feature}
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-blue-600">
                      <div className="flex items-center gap-2">
                        {row.PaisaCred}
                        <span className="inline-flex items-center justify-center w-5 h-5 bg-green-100 rounded-full">
                          <svg className="w-3 h-3 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {row.bank}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {row.other}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* ===== CTA ===== */}
        <div className="text-center mt-12">
          <a
            href="https://demo.com"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full font-semibold shadow-md hover:bg-blue-700 hover:shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            Experience the PaisaCredAdvantage →
          </a>
        </div>
      </div>
    </section>
  );
}