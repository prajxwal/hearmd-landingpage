export default function Home() {
  return (
    <main>
      <nav className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-slate-100 px-6 lg:px-20 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-3xl font-bold">add_box</span>
            <h1 className="font-playfair text-2xl font-bold tracking-tight text-slate-900">hearMD</h1>
          </div>
          <div className="hidden md:flex items-center gap-10">
            <a className="text-sm font-medium hover:text-primary transition-colors" href="#features">Features</a>
            <a className="text-sm font-medium hover:text-primary transition-colors" href="#how-it-works">How it Works</a>
            <a className="text-sm font-medium hover:text-primary transition-colors" href="#who-for">Who it's For</a>
            <a className="text-sm font-medium hover:text-primary transition-colors" href="#contact">Contact</a>
          </div>
          <button className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-lg text-sm font-bold transition-all">
            Get Early Access
          </button>
        </div>
      </nav>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 lg:pt-32 lg:pb-40 px-6 lg:px-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="flex flex-col gap-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-3 py-1 rounded-full w-fit">
              <span className="material-symbols-outlined text-primary text-sm">auto_awesome</span>
              <span className="text-primary text-xs font-bold uppercase tracking-wider">AI-Powered Clinical Documentation</span>
            </div>
            <h1 className="font-playfair text-5xl lg:text-7xl font-bold leading-[1.1] text-slate-900">
              Your OPD consultations, <span className="text-primary italic">documented</span> automatically.
            </h1>
            <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
              hearMD listens to doctor-patient conversations in real time and generates structured SOAP notes,
              prescriptions, and branded visit summaries — so you can focus on the patient, not paperwork.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-primary/20 transition-all">
                Get Early Access
              </button>
              <button className="border-2 border-slate-200 hover:border-primary/30 hover:bg-primary/5 text-slate-700 px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center gap-2">
                <span className="material-symbols-outlined">play_circle</span>
                See How It Works
              </button>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500">
              <span className="flex items-center gap-1.5"><span className="text-primary font-bold">✓</span> No AI diagnosis</span>
              <span className="flex items-center gap-1.5"><span className="text-primary font-bold">✓</span> Doctor stays in control</span>
              <span className="flex items-center gap-1.5"><span className="text-primary font-bold">✓</span> White-label ready</span>
            </div>
          </div>
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 p-4 relative z-10">
              <div className="rounded-xl overflow-hidden bg-slate-50 border border-slate-100 aspect-[4/3] flex flex-col">
                <div className="bg-white p-4 border-b border-slate-100 flex justify-between items-center">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                    <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                    <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">SOAP Note Interface</span>
                </div>
                <div className="p-6 flex flex-col gap-4">
                  <div className="h-4 w-1/3 bg-slate-200 rounded-full"></div>
                  <div className="space-y-2">
                    <div className="h-3 w-full bg-slate-100 rounded-full"></div>
                    <div className="h-3 w-5/6 bg-slate-100 rounded-full"></div>
                    <div className="h-3 w-4/6 bg-slate-100 rounded-full"></div>
                  </div>
                  <div className="h-4 w-1/4 bg-primary/20 rounded-full mt-4"></div>
                  <div className="space-y-2">
                    <div className="h-3 w-full bg-slate-100 rounded-full"></div>
                    <div className="h-3 w-3/4 bg-slate-100 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"></div>
          </div>
        </div>
      </section>
      {/* Scrolling Ticker */}
      <div className="bg-primary-dark py-6 overflow-hidden">
        <div className="ticker-scroll flex items-center gap-20">
          <div className="flex items-center gap-20 text-white/90 font-bold uppercase tracking-widest text-sm shrink-0">
            <span className="flex items-center gap-3"><span className="text-primary text-2xl">•</span> 500+ Consultations Documented</span>
            <span className="flex items-center gap-3"><span className="text-primary text-2xl">•</span> 30 Minutes Saved Per Patient</span>
            <span className="flex items-center gap-3"><span className="text-primary text-2xl">•</span> 98% Accuracy in Note Generation</span>
            <span className="flex items-center gap-3"><span className="text-primary text-2xl">•</span> 100% Doctor Control</span>
            <span className="flex items-center gap-3"><span className="text-primary text-2xl">•</span> Zero AI Diagnoses</span>
            <span className="flex items-center gap-3"><span className="text-primary text-2xl">•</span> White-Label Ready</span>
          </div>
          <div className="flex items-center gap-20 text-white/90 font-bold uppercase tracking-widest text-sm shrink-0">
            <span className="flex items-center gap-3"><span className="text-primary text-2xl">•</span> 500+ Consultations Documented</span>
            <span className="flex items-center gap-3"><span className="text-primary text-2xl">•</span> 30 Minutes Saved Per Patient</span>
            <span className="flex items-center gap-3"><span className="text-primary text-2xl">•</span> 98% Accuracy in Note Generation</span>
            <span className="flex items-center gap-3"><span className="text-primary text-2xl">•</span> 100% Doctor Control</span>
            <span className="flex items-center gap-3"><span className="text-primary text-2xl">•</span> Zero AI Diagnoses</span>
            <span className="flex items-center gap-3"><span className="text-primary text-2xl">•</span> White-Label Ready</span>
          </div>
        </div>
      </div>
      {/* Features Section */}
      <section className="py-24 bg-background-light px-6 lg:px-20" id="features">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-4">
            <h2 className="font-playfair text-4xl font-bold text-slate-900">Everything you need to<br />run a paperless OPD</h2>
            <p className="text-slate-600">From live recording to patient-ready PDFs, hearMD handles the documentation so you don't have to.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined">mic</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Live Consultation Recording</h3>
              <p className="text-slate-600 leading-relaxed text-sm">Record OPD sessions via phone or desktop. hearMD captures every word in real time.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined">description</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Structured SOAP Notes</h3>
              <p className="text-slate-600 leading-relaxed text-sm">Automatically converts conversations into organized clinical documentation with Chief Complaint, HPI, Assessment &amp; Plan.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined">medical_services</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Smart Prescriptions</h3>
              <p className="text-slate-600 leading-relaxed text-sm">Build, review, and manage prescriptions with a clean interface. Add medications, dosage, and instructions effortlessly.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined">picture_as_pdf</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Branded PDF Exports</h3>
              <p className="text-slate-600 leading-relaxed text-sm">Generate professional visit summaries and prescriptions as PDFs with your clinic's logo and branding.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined">corporate_fare</span>
              </div>
              <h3 className="text-xl font-bold mb-3">White-Label Ready</h3>
              <p className="text-slate-600 leading-relaxed text-sm">Your clinic's name, your branding, your identity. Patients never see hearMD — they see you.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined">verified_user</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Doctor in Control</h3>
              <p className="text-slate-600 leading-relaxed text-sm">No AI diagnosis. No automated decisions. hearMD documents — the doctor decides. Always.</p>
            </div>
          </div>
        </div>
      </section>
      {/* How It Works Section */}
      <section className="py-24 px-6 lg:px-20 overflow-hidden" id="how-it-works">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-20 flex flex-col gap-4">
            <h2 className="font-playfair text-4xl font-bold text-slate-900">Three steps to a<br />paperless consultation</h2>
            <p className="text-slate-600">Integrate hearMD into your workflow without changing how you consult.</p>
          </div>
          <div className="relative grid md:grid-cols-3 gap-12 text-center">
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 border-t-2 border-dashed border-slate-200 -z-10"></div>
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-white border-4 border-primary/10 flex items-center justify-center mb-8 shadow-xl">
                <span className="material-symbols-outlined text-4xl text-primary">record_voice_over</span>
              </div>
              <h4 className="text-xl font-bold mb-4">1. Record</h4>
              <p className="text-slate-600 text-sm">Start a consultation session. hearMD listens via your phone or desktop mic.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-white border-4 border-primary/10 flex items-center justify-center mb-8 shadow-xl">
                <span className="material-symbols-outlined text-4xl text-primary">rate_review</span>
              </div>
              <h4 className="text-xl font-bold mb-4">2. Review</h4>
              <p className="text-slate-600 text-sm">AI generates structured SOAP notes and a prescription draft. Review and edit as needed.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-white border-4 border-primary/10 flex items-center justify-center mb-8 shadow-xl">
                <span className="material-symbols-outlined text-4xl text-primary">ios_share</span>
              </div>
              <h4 className="text-xl font-bold mb-4">3. Export</h4>
              <p className="text-slate-600 text-sm">Download a branded PDF summary for the patient. Done in seconds.</p>
            </div>
          </div>
        </div>
      </section>
      {/* Who It's For Section */}
      <section className="py-24 bg-background-light px-6 lg:px-20" id="who-for">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-4">
            <h2 className="font-playfair text-4xl font-bold text-slate-900">Built for doctors who<br />value their time</h2>
            <p className="text-slate-600">From solo practitioners to multi-specialty hospitals, hearMD scales with you.</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-3xl border border-slate-100 flex flex-col items-start gap-6 shadow-sm">
              <div className="p-4 bg-primary/5 rounded-2xl">
                <span className="material-symbols-outlined text-3xl text-primary">person_check</span>
              </div>
              <h3 className="text-2xl font-bold">OPD Doctors</h3>
              <p className="text-slate-600 text-sm leading-relaxed">See 40+ patients a day? hearMD documents each consultation automatically, so you never fall behind.</p>
              <ul className="space-y-3 mt-2">
                <li className="flex items-center gap-3 text-slate-600 text-sm">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  Eliminate manual data entry
                </li>
                <li className="flex items-center gap-3 text-slate-600 text-sm">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  Reduce consultation burnout
                </li>
              </ul>
            </div>
            <div className="bg-white p-10 rounded-3xl border border-slate-100 flex flex-col items-start gap-6 shadow-sm">
              <div className="p-4 bg-primary/5 rounded-2xl">
                <span className="material-symbols-outlined text-3xl text-primary">storefront</span>
              </div>
              <h3 className="text-2xl font-bold">Clinic Owners</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Modernize your practice with AI-powered documentation. White-label it to match your brand.</p>
              <ul className="space-y-3 mt-2">
                <li className="flex items-center gap-3 text-slate-600 text-sm">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  Standardize clinical notes
                </li>
                <li className="flex items-center gap-3 text-slate-600 text-sm">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  Improve patient throughput
                </li>
              </ul>
            </div>
            <div className="bg-white p-10 rounded-3xl border border-slate-100 flex flex-col items-start gap-6 shadow-sm">
              <div className="p-4 bg-primary/5 rounded-2xl">
                <span className="material-symbols-outlined text-3xl text-primary">domain</span>
              </div>
              <h3 className="text-2xl font-bold">Small Hospitals</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Streamline OPD workflows across departments. Reduce paperwork, improve records.</p>
              <ul className="space-y-3 mt-2">
                <li className="flex items-center gap-3 text-slate-600 text-sm">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  Enterprise-grade security
                </li>
                <li className="flex items-center gap-3 text-slate-600 text-sm">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  Seamless team collaboration
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-24 px-6 lg:px-20 bg-white">
        <div className="max-w-5xl mx-auto bg-primary rounded-[2.5rem] p-12 lg:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2"></div>
          <div className="relative z-10 flex flex-col items-center gap-8">
            <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-white leading-tight">Ready to stop writing notes?</h2>
            <p className="text-white/80 text-lg max-w-xl mx-auto">Join the waitlist and be among the first clinics to experience AI-powered OPD documentation.</p>
            <p className="text-white/50 text-sm mt-2">Free during beta · No credit card required</p>
            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center mt-4">
              <input className="px-6 py-4 rounded-xl border-none w-full sm:max-w-xs text-slate-900 focus:ring-2 focus:ring-white" placeholder="Enter your email address" type="email" />
              <button className="bg-primary-dark hover:bg-slate-900 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-xl">
                Get Early Access
              </button>
            </div>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-primary-dark text-white pt-20 pb-10 px-6 lg:px-20" id="contact">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <span className="material-symbols-outlined text-white text-3xl font-bold">add_box</span>
                <h1 className="font-playfair text-2xl font-bold tracking-tight">hearMD</h1>
              </div>
              <p className="text-white/60 text-sm leading-relaxed mb-6">
                Empowering clinicians with artificial intelligence to reclaim their time and focus on what truly matters: patient care.
              </p>
              <div className="flex gap-4">
                <a className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors" href="#">
                  <span className="material-symbols-outlined text-xl">public</span>
                </a>
                <a className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors" href="#">
                  <span className="material-symbols-outlined text-xl">mail</span>
                </a>
              </div>
            </div>
            <div>
              <h5 className="font-bold mb-6 uppercase tracking-widest text-xs">Product</h5>
              <ul className="space-y-4 text-white/60 text-sm">
                <li><a className="hover:text-white transition-colors" href="#">Features</a></li>
                <li><a className="hover:text-white transition-colors" href="#">SOAP Engine</a></li>
                <li><a className="hover:text-white transition-colors" href="#">Security</a></li>
                <li><a className="hover:text-white transition-colors" href="#">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-6 uppercase tracking-widest text-xs">Company</h5>
              <ul className="space-y-4 text-white/60 text-sm">
                <li><a className="hover:text-white transition-colors" href="#">About Us</a></li>
                <li><a className="hover:text-white transition-colors" href="#">Our Vision</a></li>
                <li><a className="hover:text-white transition-colors" href="#">Contact</a></li>
                <li><a className="hover:text-white transition-colors" href="#">Press Kit</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-6 uppercase tracking-widest text-xs">Legal</h5>
              <ul className="space-y-4 text-white/60 text-sm">
                <li><a className="hover:text-white transition-colors" href="#">Privacy Policy</a></li>
                <li><a className="hover:text-white transition-colors" href="#">Terms of Service</a></li>
                <li><a className="hover:text-white transition-colors" href="#">HIPAA Compliance</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
            <p>© 2025 hearMD. All rights reserved.</p>
            <div className="flex gap-8">
              <p>Designed with medical precision.</p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
