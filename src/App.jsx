// // import Navbar from "./components/Navbar"
// // import Hero from "./components/Hero"
// // import Problem from "./components/Problem"
// // import Solution from "./components/Solution"
// // import Features from "./components/Features"
// // import HowItWorks from "./components/HowItWorks"
// // import Enterprise from "./components/Enterpris"
// // import Footer from "./components/Footer"

// // export default function App() {
// //   return (
// //     <div className="bg-primary text-white overflow-x-hidden">
// //       <Navbar />
// //       <Hero />
// //       <Problem />
// //       <Solution />
// //       <Features />
// //       <HowItWorks />
// //       <Enterprise />
// //       <Footer />
// //     </div>
// //   )
// // }
// import { motion } from "framer-motion"

// export default function App() {
//   return (
//     <div className="relative min-h-screen text-white overflow-hidden bg-gradient-to-b from-slate-900 via-blue-950 to-black">

//       {/* GRID BACKGROUND */}
//       <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:60px_60px] opacity-20"></div>

//       {/* RADIAL GLOW */}
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.18),transparent_60%)]"></div>

//       {/* NAVBAR */}
//       <nav className="relative z-10 flex justify-between items-center px-8 py-6">
//         <h1 className="text-xl font-semibold tracking-wide text-blue-300">
//           Witness.AI
//         </h1>

//         <div className="hidden md:flex gap-8 text-blue-100/70 text-sm">
//           <a href="#problem" className="hover:text-white">Problem</a>
//           <a href="#solution" className="hover:text-white">Solution</a>
//           <a href="#features" className="hover:text-white">Features</a>
//           <a href="#enterprise" className="hover:text-white">Enterprise</a>
//         </div>
//       </nav>

//       {/* HERO */}
//       <section className="relative z-10 min-h-[85vh] flex flex-col justify-center items-center text-center px-6">

//         <motion.h1
//           initial={{ opacity: 0, y: 40 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1 }}
//           className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight bg-gradient-to-r from-blue-400 via-blue-200 to-white bg-clip-text text-transparent"
//         >
//           Capture Truth. Preserve Integrity.
//         </motion.h1>

//         <p className="mt-6 max-w-2xl text-lg text-blue-100/80">
//           A secure digital evidence and documentation platform designed to
//           protect authenticity, integrity, and accountability — from personal
//           safety to enterprise compliance.
//         </p>

//         <div className="mt-12 flex flex-col md:flex-row gap-6">
//           <button className="px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 transition shadow-lg shadow-blue-600/30">
//             Capture Securely
//           </button>

//           <button className="px-8 py-3 rounded-xl border border-blue-400/40 hover:bg-blue-500/10 transition">
//             Generate Integrity Report
//           </button>

//           <button className="px-8 py-3 rounded-xl text-blue-300 hover:text-white transition">
//             Enterprise Solutions
//           </button>
//         </div>
//       </section>

//       {/* PROBLEM SECTION */}
//       <section id="problem" className="relative z-10 py-24 px-6 max-w-6xl mx-auto">
//         <h2 className="text-3xl font-bold mb-12 text-center text-blue-300">
//           The Problem
//         </h2>

//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 text-blue-100/80">
//           {[
//             "Evidence gets altered",
//             "Screenshots get manipulated",
//             "Metadata is lost",
//             "Chain of custody is unclear",
//             "Courts question authenticity",
//             "Workplace incidents go undocumented",
//           ].map((item, i) => (
//             <div key={i} className="p-6 bg-white/5 backdrop-blur-lg rounded-xl border border-white/10">
//               {item}
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* SOLUTION SECTION */}
//       <section id="solution" className="relative z-10 py-24 px-6 max-w-6xl mx-auto text-center">
//         <h2 className="text-3xl font-bold mb-12 text-blue-300">
//           The Solution – WitnessAI
//         </h2>

//         <div className="grid md:grid-cols-2 gap-8 text-left text-blue-100/80">
//           <ul className="space-y-4">
//             <li>✔ System Timestamp</li>
//             <li>✔ SHA-256 Hash Binding</li>
//             <li>✔ Metadata Preservation</li>
//             <li>✔ Chain of Custody Log</li>
//           </ul>
//           <ul className="space-y-4">
//             <li>✔ Integrity PDF Report</li>
//             <li>✔ QR Verification</li>
//             <li>✔ Verification Link</li>
//             <li>✔ Enterprise Compliance Ready</li>
//           </ul>
//         </div>
//       </section>

//       {/* FEATURES SECTION */}
//       <section id="features" className="relative z-10 py-24 px-6 max-w-6xl mx-auto">
//         <h2 className="text-3xl font-bold mb-12 text-center text-blue-300">
//           Core Features
//         </h2>

//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {[
//             "Secure Video Mode",
//             "Tamper-Resistant Photo Mode",
//             "Audio Evidence Mode",
//             "Truth Mode (Instant Report)",
//             "Personal Documentation Mode",
//             "Downloadable Integrity PDF",
//           ].map((feature, i) => (
//             <div key={i} className="p-8 bg-white/5 rounded-xl border border-white/10 hover:bg-blue-500/10 transition">
//               {feature}
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ENTERPRISE SECTION */}
//       <section id="enterprise" className="relative z-10 py-24 px-6 max-w-6xl mx-auto text-center">
//         <h2 className="text-3xl font-bold mb-8 text-blue-300">
//           Enterprise & Compliance
//         </h2>

//         <p className="max-w-3xl mx-auto text-blue-100/80 mb-8">
//           WitnessAI enables structured POSH documentation, HR misconduct
//           reporting, internal investigations, audit trails, and compliance-ready
//           integrity documentation.
//         </p>

//   <div className="grid md:grid-cols-3 gap-8 text-blue-100/80">
//     <div className="p-6 bg-white/5 rounded-xl border border-white/10">
//       Tamper-Evident Records
//     </div>
//     <div className="p-6 bg-white/5 rounded-xl border border-white/10">
//       Structured Audit Logs
//     </div>
//     <div className="p-6 bg-white/5 rounded-xl border border-white/10">
//       Legal Defensibility Support
//     </div>
//   </div>
// </section>

// {/* WOMEN SAFETY SECTION */}
// <section className="relative z-10 py-24 px-6 max-w-6xl mx-auto text-center">
//   <h2 className="text-3xl font-bold mb-8 text-blue-300">
//     Women Safety & Documentation
//   </h2>

//   <p className="max-w-3xl mx-auto text-blue-100/80">
//     Secure digital diary with timestamp binding, location capture, media
//     storage, and downloadable integrity reports — designed to support
//     workplace safety and personal protection documentation.
//   </p>
// </section>

// {/* LEGAL SECTION */}
// <section className="relative z-10 py-24 px-6 max-w-6xl mx-auto text-center">
//   <h2 className="text-3xl font-bold mb-8 text-blue-300">
//     Legal & Investigation Ready
//   </h2>

//   <p className="max-w-3xl mx-auto text-blue-100/80">
//     Evidence structured with metadata preservation, SHA-256 hashing,
//     chain of custody records, and verification system for judicial and
//     internal review reference.
//   </p>
// </section>

//       {/* FOOTER */}
//       <footer className="relative z-10 py-12 text-center text-blue-300/40 text-sm border-t border-white/10">
//         Witness.AI — Capture. Protect. Verify.
//       </footer>

//     </div>
//   )
// }


// import { useEffect, useState } from "react"
// import { motion, AnimatePresence } from "framer-motion"
// import logo from "./assets/icon.png"

// export default function App() {
//   const [loading, setLoading] = useState(true)

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setLoading(false)
//     }, 2500)

//     return () => clearTimeout(timer)
//   }, [])

//   return (
//     <div className="relative min-h-screen overflow-hidden">
//       <AnimatePresence mode="wait">
//         {loading ? <SplashScreen /> : <MainWebsite />}
//       </AnimatePresence>
//     </div>
//   )
// }

// /* ================= SPLASH SCREEN ================= */

// function SplashScreen() {
//   return (
//     <motion.div
//       initial={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//       transition={{ duration: 0.8 }}
//       className="fixed inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-slate-900 via-blue-950 to-black"
//     >
//       {/* Background Glow */}
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.35),transparent_60%)]"></div>

//       {/* Animated Icon */}
//       <motion.img
//         src="/src/assets/icon.png"
//         alt="Witness Icon"
//         initial={{ scale: 0.6, opacity: 0 }}
//         animate={{ scale: 1 }}
//         transition={{ duration: 1 }}
//         className="w-24 md:w-32 relative z-10"
//       />

//       {/* Glow Pulse Effect */}
//       <motion.div
//         animate={{
//           boxShadow: [
//             "0 0 0px rgba(59,130,246,0.4)",
//             "0 0 40px rgba(59,130,246,0.8)",
//             "0 0 0px rgba(59,130,246,0.4)"
//           ]
//         }}
//         transition={{ repeat: Infinity, duration: 2 }}
//         className="absolute w-32 h-32 rounded-full"
//       />

//       {/* Static Text */}
//       <h1 className="mt-6 text-3xl md:text-4xl font-semibold tracking-wide text-blue-300">
//         Witness.AI
//       </h1>

//       <p className="mt-3 text-blue-200/70 text-sm tracking-widest">
//         Integrity Engine Initializing...
//       </p>
//     </motion.div>
//   )
// }


// /* ================= MAIN WEBSITE ================= */

// function MainWebsite() {
//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       transition={{ duration: 1 }}
//       className="relative min-h-screen text-white overflow-hidden bg-gradient-to-b from-slate-900 via-blue-950 to-black"
//     >
//       {/* GRID */}
//       <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:60px_60px] opacity-20"></div>

//       {/* GLOW */}
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.18),transparent_60%)]"></div>

//       {/* HERO */}
//       <section className="relative z-10 min-h-screen flex flex-col justify-center items-center text-center px-6">

//         <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-blue-400 via-blue-200 to-white bg-clip-text text-transparent">
//           Capture Truth. Preserve Integrity.
//         </h1>

//         <p className="mt-6 max-w-2xl text-lg text-blue-100/80">
//           A secure digital evidence and documentation platform designed to
//           protect authenticity, integrity, and accountability.
//         </p>

//         <div className="mt-12 flex flex-col md:flex-row gap-6">
//           <button className="px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 transition shadow-lg shadow-blue-600/30">
//             Capture Securely
//           </button>

//           <button className="px-8 py-3 rounded-xl border border-blue-400/40 hover:bg-blue-500/10 transition">
//             Generate Integrity Report
//           </button>
//         </div>

//       </section>
//     </motion.div>
//   )
// }
import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import icon from "./assets/icon.png"

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="relative min-h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        {loading ? <SplashScreen key="splash" /> : <MainWebsite key="main" />}
      </AnimatePresence>
    </div>
  )
}

/* ================= SPLASH SCREEN ================= */

function SplashScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-slate-900 via-blue-950 to-black"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.35),transparent_60%)]"></div>

      {/* Animated Icon */}
      <motion.img
        src="/src/assets/icon.png"
        alt="Witness Icon"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1 }}
        className="w-24 md:w-32 relative z-10"
      />

      {/* Glow Pulse Effect */}
      <motion.div
        animate={{
          boxShadow: [
            "0 0 0px rgba(59,130,246,0.4)",
            "0 0 40px rgba(59,130,246,0.8)",
            "0 0 0px rgba(59,130,246,0.4)"
          ]
        }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute w-32 h-32 rounded-full"
      />

      {/* Static Text */}
      <h1 className="mt-6 text-3xl md:text-4xl font-semibold tracking-wide text-blue-300">
        Witness.AI
      </h1>

      <p className="mt-3 text-blue-200/70 text-sm tracking-widest">
        Integrity Engine Initializing...
      </p>
    </motion.div>
  )
}


/* ================= MAIN WEBSITE ================= */

function MainWebsite() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="relative min-h-screen text-white overflow-hidden bg-gradient-to-b from-slate-900 via-blue-950 to-black"
    >

      {/* GRID BACKGROUND */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:60px_60px] opacity-20"></div>

      {/* RADIAL GLOW */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.18),transparent_60%)]"></div>

      {/* NAVBAR */}
      <nav className="relative z-10 flex justify-between items-center px-8 py-6">
        <h1 className="text-xl font-semibold tracking-wide text-blue-300">
          Witness.AI
        </h1>

        <div className="hidden md:flex gap-8 text-blue-100/70 text-sm">
          <a href="#problem" className="hover:text-white">Problem</a>
          <a href="#solution" className="hover:text-white">Solution</a>
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#enterprise" className="hover:text-white">Enterprise</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative z-10 min-h-[85vh] flex flex-col justify-center items-center text-center px-6">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight pb-4"
        >
          Capture Truth. Preserve Integrity.
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-blue-100/80">
          A secure digital evidence and documentation platform designed to
          protect authenticity, integrity, and accountability — from personal
          safety to enterprise compliance.
        </p>

        <div className="mt-12 flex flex-col md:flex-row gap-6">
          <button className="px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 transition shadow-lg shadow-blue-600/30">
            Capture Securely
          </button>

          <button className="px-8 py-3 rounded-xl border border-blue-400/40 hover:bg-blue-500/10 transition">
            Generate Integrity Report
          </button>

          <button className="px-8 py-3 rounded-xl text-blue-300 hover:text-white transition">
            Enterprise Solutions
          </button>
        </div>
      </section>

      {/* PROBLEM SECTION */}
      <section id="problem" className="relative z-10 py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center text-blue-300">
          The Problem
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 text-blue-100/80">
          {[
            "Evidence gets altered",
            "Screenshots get manipulated",
            "Metadata is lost",
            "Chain of custody is unclear",
            "Courts question authenticity",
            "Workplace incidents go undocumented",
          ].map((item, i) => (
            <div key={i} className="p-6 bg-white/5 backdrop-blur-lg rounded-xl border border-white/10">
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* SOLUTION SECTION */}
      <section id="solution" className="relative z-10 py-24 px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-12 text-blue-300">
          The Solution – WitnessAI
        </h2>

        <div className="grid md:grid-cols-2 gap-8 text-left text-blue-100/80">
          <ul className="space-y-4">
            <li>✔ System Timestamp</li>
            <li>✔ SHA-256 Hash Binding</li>
            <li>✔ Metadata Preservation</li>
            <li>✔ Chain of Custody Log</li>
          </ul>
          <ul className="space-y-4">
            <li>✔ Integrity PDF Report</li>
            <li>✔ QR Verification</li>
            <li>✔ Verification Link</li>
            <li>✔ Enterprise Compliance Ready</li>
          </ul>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="relative z-10 py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center text-blue-300">
          Core Features
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            "Secure Video Mode",
            "Tamper-Resistant Photo Mode",
            "Audio Evidence Mode",
            "Truth Mode (Instant Report)",
            "Personal Documentation Mode",
            "Downloadable Integrity PDF",
          ].map((feature, i) => (
            <div key={i} className="p-8 bg-white/5 rounded-xl border border-white/10 hover:bg-blue-500/10 transition">
              {feature}
            </div>
          ))}
        </div>
      </section>

      {/* ENTERPRISE */}
      <section id="enterprise" className="relative z-10 py-24 px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8 text-blue-300">
          Enterprise & Compliance
        </h2>

        <p className="max-w-3xl mx-auto text-blue-100/80 mb-8">
          WitnessAI enables structured POSH documentation, HR misconduct reporting,
          internal investigations, audit trails, and compliance-ready integrity documentation.
        </p>

        <div className="grid md:grid-cols-3 gap-8 text-blue-100/80">
          <div className="p-6 bg-white/5 rounded-xl border border-white/10">
            Tamper-Evident Records
          </div>
          <div className="p-6 bg-white/5 rounded-xl border border-white/10">
            Structured Audit Logs
          </div>
          <div className="p-6 bg-white/5 rounded-xl border border-white/10">
            Legal Defensibility Support
          </div>
        </div>
      </section>
            {/* WOMEN SAFETY */}
      <section className="relative z-10 py-24 px-6 max-w-6xl mx-auto text-center">

        <h2 className="text-3xl font-bold mb-8 text-blue-300">
          Women Safety & Documentation
        </h2>

        <p className="max-w-3xl mx-auto text-blue-100/80">
          Secure digital diary with timestamp binding, location capture, media
          storage, and downloadable integrity reports — designed to support
          workplace safety and personal protection documentation.
        </p>
      </section>

      {/* LEGAL SECTION */}
      <section className="relative z-10 py-24 px-6 max-w-6xl mx-auto text-center">

        <h2 className="text-3xl font-bold mb-8 text-blue-300">
          Legal & Investigation Ready
        </h2>

        <p className="max-w-3xl mx-auto text-blue-100/80">
          Evidence structured with metadata preservation, SHA-256 hashing,
          chain of custody records, and verification system for judicial and
          internal review reference.
        </p>
      </section>
      {/* CONTACT SECTION */}
      <section id="contact" className="relative z-10 py-24 px-6 max-w-6xl mx-auto">

        <h2 className="text-3xl font-bold mb-12 text-center text-blue-300">
          Contact Us
        </h2>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Contact Info */}
          <div className="space-y-6 text-blue-100/80">
            <p>
              For enterprise onboarding, compliance inquiries, partnership discussions,
              or investor communication — reach out to us directly.
            </p>

            <div>
              <p className="text-blue-300 font-semibold">Email</p>
              <p>contact@witnessai.in</p>
            </div>

            <div>
              <p className="text-blue-300 font-semibold">Enterprise Support</p>
              <p>enterprise@witnessai.in</p>
            </div>

            <div>
              <p className="text-blue-300 font-semibold">Location</p>
              <p>Kerala, India</p>
            </div>
          </div>

          {/* Contact Form */}
          <form className="space-y-6 bg-white/5 backdrop-blur-lg p-8 rounded-xl border border-white/10">

            <div>
              <label className="block text-sm text-blue-200 mb-2">Full Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full px-4 py-3 bg-transparent border border-white/20 rounded-lg focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm text-blue-200 mb-2">Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 bg-transparent border border-white/20 rounded-lg focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm text-blue-200 mb-2">Message</label>
              <textarea
                rows="4"
                placeholder="How can we help you?"
                className="w-full px-4 py-3 bg-transparent border border-white/20 rounded-lg focus:outline-none focus:border-blue-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 transition shadow-lg shadow-blue-600/30"
            >
              Send Message
            </button>

          </form>

        </div>
      </section>


      {/* FOOTER */}
      <footer className="relative z-10 py-12 text-center text-blue-300/40 text-sm border-t border-white/10">
        Witness.AI — Capture. Protect. Verify.
      </footer>

    </motion.div>
  )
}
