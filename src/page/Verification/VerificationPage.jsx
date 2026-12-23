import { useState } from "react";
import { ShieldCheck, Search, AlertCircle, CheckCircle2 } from "lucide-react";
import { useApi } from "../../hooks/useApi";
import SectionTitle from "../../components/Common/SectionTitle";
import FAQSection from "../Home/components/FAQSection";

/**
 * VerificationPage ("/verification")
 * Demonstrates calling an async API helper (`verifyCertificate`) from ApiContext
 * and passing `faqs` down to the reusable FAQSection via props.
 */
const VerificationPage = ({ onOpenEnroll }) => {
  const { faqs, verifyCertificate } = useApi();

  const [code, setCode] = useState("");
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState(null);

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!code.trim()) return;

    setChecking(true);
    setResult(null);

    try {
      const response = await verifyCertificate(code);
      setResult(response);
    } catch (err) {
      setResult({
        found: false,
        message: err.message || "Verification failed. Please try again.",
      });
    } finally {
      setChecking(false);
    }
  };

  return (
    <>
      <section className="py-14 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <SectionTitle
            badge="VERIFICATION"
            title="Verify Student Certificate"
            subtitle="Enter a unique certificate code to validate student credentials instantly."
            tone="cyan"
          />

          <div className="mt-10 bg-[#f9f9ff] rounded-2xl p-6 sm:p-8 border border-[#eceef5] shadow-sm">
            <form onSubmit={handleVerify} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#667085]"
                />
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Enter code (e.g. EDS-2026-1001)"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-[#006ea6]"
                />
              </div>
              <button
                type="submit"
                disabled={checking}
                className="px-6 py-3 rounded-xl bg-[#006ea6] hover:bg-[#005885] disabled:opacity-60 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShieldCheck size={18} />
                {checking ? "Checking..." : "Verify"}
              </button>
            </form>

            <p className="mt-3 text-xs text-[#667085]">
              Demo codes to test:{" "}
              <button
                type="button"
                onClick={() => setCode("EDS-2026-1001")}
                className="font-semibold text-[#006ea6] hover:underline cursor-pointer"
              >
                EDS-2026-1001
              </button>
              ,{" "}
              <button
                type="button"
                onClick={() => setCode("EDS-2026-1002")}
                className="font-semibold text-[#006ea6] hover:underline cursor-pointer"
              >
                EDS-2026-1002
              </button>
              ,{" "}
              <button
                type="button"
                onClick={() => setCode("EDS-2026-1003")}
                className="font-semibold text-[#006ea6] hover:underline cursor-pointer"
              >
                EDS-2026-1003
              </button>
            </p>

            {result && result.found && (
              <div className="mt-6 bg-white rounded-xl p-5 border border-emerald-200 shadow-sm">
                <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm mb-4">
                  <CheckCircle2 size={20} />
                  Certificate Verified ({result.certificate.code})
                </div>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <dt className="text-xs text-[#667085]">Student Name</dt>
                    <dd className="font-semibold text-[#101828]">
                      {result.certificate.studentName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#667085]">Grade</dt>
                    <dd className="font-semibold text-[#101828]">
                      {result.certificate.grade}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#667085]">Course</dt>
                    <dd className="font-semibold text-[#006ea6]">
                      {result.certificate.course}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#667085]">Issue Date</dt>
                    <dd className="font-semibold text-[#101828]">
                      {result.certificate.issueDate}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#667085]">Status</dt>
                    <dd className="font-semibold text-emerald-600">
                      {result.certificate.status}
                    </dd>
                  </div>
                </dl>
              </div>
            )}

            {result && !result.found && (
              <div className="mt-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-2.5">
                <AlertCircle size={18} className="shrink-0 mt-0.5" />
                <div>
                  <p>{result.message}</p>
                  <button
                    type="button"
                    onClick={() => onOpenEnroll?.("Certificate Verification Help")}
                    className="mt-2 font-semibold underline cursor-pointer"
                  >
                    Need help? Contact Support
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <FAQSection faqItems={faqs} />
    </>
  );
};

export default VerificationPage;
