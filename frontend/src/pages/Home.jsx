import {
  ShieldCheck,
  Brain,
  HeartPulse,
  AlertTriangle,
  FileText,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Activity,
} from "lucide-react";

{/* DESIGN IS STILL A WORK IN PROGRESS */}

export default function Home() {
  const features = [
    {
      icon: <HeartPulse size={34} />,
      title: "Medical Record Timeline",
      desc: "Store annual medical checkups securely in one centralized digital timeline.",
    },
    {
      icon: <Brain size={34} />,
      title: "AI Risk Assessment",
      desc: "Analyze medical trends and workplace hazards to identify occupational risks early.",
    },
    {
      icon: <AlertTriangle size={34} />,
      title: "Hazard Reporting",
      desc: "Report unsafe conditions with photos, voice notes, and precise locations.",
    },
    {
      icon: <ShieldCheck size={34} />,
      title: "Emergency Response",
      desc: "Instant SOS notifications and AI-generated incident reports for faster response.",
    },
    {
      icon: <FileText size={34} />,
      title: "Digital Evidence Timeline",
      desc: "Automatically connect medical records, incidents, and workplace history.",
    },
    {
      icon: <BarChart3 size={34} />,
      title: "Predictive Safety Analytics",
      desc: "Monitor accident trends and identify high-risk departments before incidents happen.",
    },
  ];



  return (
    <main className="bg-slate-50 text-slate-900">

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 min-h-screen flex items-center">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}

          <div>

            <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
              AI-Powered Occupational Safety Platform
            </span>

            <h1 className="mt-6 text-5xl lg:text-7xl font-black leading-tight">
              Protect Workers.
              <br />
              Preserve Evidence.
              <br />
              Prevent Accidents.
            </h1>

            <p className="mt-8 text-lg text-slate-600 leading-8">
              A modern Occupational Safety & Health platform that combines AI,
              medical records, hazard reporting, and digital evidence into one
              secure system—helping companies prevent workplace accidents while
              protecting workers' rights.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-4 rounded-xl font-semibold transition">
                Get Started
              </button>

              <button className="border border-slate-300 px-7 py-4 rounded-xl font-semibold hover:bg-white transition">
                Book Demo
              </button>
            </div>

            <div className="grid grid-cols-2 gap-5 mt-12">

              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-green-500" />
                <span>AI Risk Detection</span>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-green-500" />
                <span>Medical Timeline</span>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-green-500" />
                <span>Digital Evidence</span>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-green-500" />
                <span>Predictive Analytics</span>
              </div>

            </div>

          </div>

          {/* RIGHT */}

          <div className="relative">

            <div className="bg-white rounded-3xl shadow-2xl p-8">

              <div className="flex justify-between items-center">

                <div>
                  <p className="text-slate-500">Safety Score</p>
                  <h2 className="text-5xl font-bold mt-2">94%</h2>
                </div>

                <Activity className="text-green-500" size={60} />

              </div>

              <div className="mt-10 space-y-6">

                <div className="bg-slate-100 rounded-xl p-5">
                  <div className="flex justify-between">
                    <span>Medical Checkups</span>
                    <span className="font-bold text-green-600">96%</span>
                  </div>
                </div>

                <div className="bg-slate-100 rounded-xl p-5">
                  <div className="flex justify-between">
                    <span>Hazard Reports</span>
                    <span className="font-bold text-orange-500">12 Open</span>
                  </div>
                </div>

                <div className="bg-slate-100 rounded-xl p-5">
                  <div className="flex justify-between">
                    <span>High Risk Area</span>
                    <span className="font-bold text-red-500">
                      Chemical Storage
                    </span>
                  </div>
                </div>

                <div className="bg-slate-100 rounded-xl p-5">
                  <div className="flex justify-between">
                    <span>Accident Trend</span>
                    <span className="font-bold text-green-600">
                      ↓ 28%
                    </span>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* PROBLEM */}

      <section className="bg-slate-900 text-white py-24">

        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-4xl font-bold">
            The Problem
          </h2>

          <p className="mt-6 text-slate-300 text-lg max-w-3xl leading-8">
            Workers often struggle to prove that an illness or injury is
            work-related because medical records, incident reports, attendance,
            and workplace history are stored separately. Missing documentation
            leads to delayed compensation, rejected insurance claims, and
            difficult investigations.
          </p>

          <div className="grid md:grid-cols-4 gap-6 mt-14">

            {[
              "Delayed Compensation",
              "Rejected Insurance Claims",
              "Scattered Medical Records",
              "Difficult Legal Evidence",
            ].map((item) => (
              <div
                key={item}
                className="bg-slate-800 rounded-2xl p-6 border border-slate-700"
              >
                <AlertTriangle className="text-orange-400 mb-4" />
                <p>{item}</p>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* FEATURES */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center">

            <h2 className="text-5xl font-bold">
              Everything Needed for Workplace Safety
            </h2>

            <p className="mt-6 text-slate-600 max-w-3xl mx-auto">
              From prevention to recovery, our AI-powered platform provides
              every tool needed to improve workplace safety and protect workers.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">

            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-3xl p-8 shadow hover:shadow-xl transition duration-300 hover:-translate-y-2"
              >
                <div className="text-blue-600">
                  {feature.icon}
                </div>

                <h3 className="text-2xl font-bold mt-6">
                  {feature.title}
                </h3>

                <p className="mt-4 text-slate-600 leading-7">
                  {feature.desc}
                </p>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* HOW IT WORKS */}

      <section className="bg-white py-24">

        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-center text-5xl font-bold">
            How It Works
          </h2>

          <div className="grid md:grid-cols-5 gap-8 mt-20">

            {[
              "Upload Medical Records",
              "Report Hazards",
              "AI Risk Analysis",
              "Incident Recording",
              "Digital Evidence Timeline",
            ].map((step, index) => (
              <div key={step} className="text-center">

                <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center mx-auto text-xl font-bold">
                  {index + 1}
                </div>

                <p className="mt-5 font-medium">
                  {step}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="py-24">

        <div className="max-w-6xl mx-auto px-6">

          <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white p-16">

            <h2 className="text-5xl font-bold">
              Build a Safer Workplace with AI
            </h2>

            <p className="mt-6 text-blue-100 max-w-2xl leading-8">
              Prevent workplace accidents, simplify compliance, and create
              trusted digital evidence that protects both workers and employers.
            </p>

            <button className="mt-10 bg-white text-blue-700 px-8 py-4 rounded-xl font-semibold flex items-center gap-3 hover:scale-105 transition">
              Get Started
              <ArrowRight />
            </button>

          </div>

        </div>

      </section>

    </main>
  );
}