export default function PServices() {
  return (
    <>
      <ca-comment data-v={"title: Care Associate Services | Hospital & Home Assistance"} />
      <ca-comment data-v={"description: Browse individual Care Associate hospital assistance and home support services. Learn who each service is for, what is included and how to request it."} />

      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">Service directory</span>
            <h1>Choose the help you actually need.</h1>
            <p>
              Care Associate helps patients and families with non-clinical hospital coordination and selected home-support arrangements. Each service page explains who it is for, what is included, benefits and important limits.
            </p>
            <div className="actions">
              <a className="btn" href="/dashboard/?next=book">Request assistance</a>
              <a className="btn secondary" href="/contact/">Talk to our team</a>
            </div>
          </div>
          <img
            className="w-full h-auto aspect-4/3 object-cover rounded-2xl shadow-sm"
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=900"
            alt="Care Associate service directory for hospital and home assistance"
            width="900"
            height="675"
            fetchPriority="high"
          />
        </div>
      </section>

      <section className="section white" id="hospital-assistance">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">During a hospital visit or stay</span>
            <h2>Hospital assistance</h2>
            <p>For appointments, queues, paperwork, reports, pharmacy and discharge logistics.</p>
          </div>
          <div className="svc-grid grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-5">
            <a className="svc-card group" href="/queue-assistance/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600" alt="Hospital waiting area for OPD and diagnostic queues" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Hospital Queue Assistance</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Queue and counter navigation for OPD, billing and diagnostics</p>
              </div>
            </a>
            <a className="svc-card group" href="/token-booking/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600" alt="Hospital token and registration counter" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Hospital Token Booking</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Administrative token collection where hospital rules allow</p>
              </div>
            </a>
            <a className="svc-card group" href="/opd-registration/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600" alt="Hospital OPD registration desk" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">OPD Registration Assistance</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Registration desk and patient document support</p>
              </div>
            </a>
            <a className="svc-card group" href="/doctor-appointment-assistance/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&q=80&w=600" alt="Outpatient clinic waiting area" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Doctor Appointment Assistance</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Appointment timing and visit preparation for an existing booking</p>
              </div>
            </a>
            <a className="svc-card group" href="/patient-companion/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600" alt="Patient accompanied through hospital corridors" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Hospital Patient Companion</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Non-clinical accompaniment between hospital departments</p>
              </div>
            </a>
            <a className="svc-card group" href="/diagnostic-coordination/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600" alt="Hospital laboratory and diagnostic area" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Hospital Lab & Diagnostic Coordination</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Navigation for tests already advised by a clinician</p>
              </div>
            </a>
            <a className="svc-card group" href="/reports-collection/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600" alt="Medical reports ready for authorised collection" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Medical Reports Collection</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Authorised collection of ready reports and scans</p>
              </div>
            </a>
            <a className="svc-card group" href="/admission-support/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600" alt="Hospital admission reception desk" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Hospital Admission Assistance</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Admission desk, documents and room coordination</p>
              </div>
            </a>
            <a className="svc-card group" href="/insurance-paperwork/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=600" alt="Insurance and hospital paperwork" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Health Insurance & Ayushman Paperwork Assistance</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">TPA and scheme document submission follow-up</p>
              </div>
            </a>
            <a className="svc-card group" href="/billing-assistance/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=600" alt="Hospital billing and payment documents" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Hospital Billing & Payment Desk Assistance</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Estimates, itemised bills, receipts and payment desk help</p>
              </div>
            </a>
            <a className="svc-card group" href="/pharmacy-collection/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&q=80&w=600" alt="Hospital pharmacy counter" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Pharmacy Queue & Prescription Collection</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Hospital pharmacy queue, bills and authorised handover</p>
              </div>
            </a>
            <a className="svc-card group" href="/medicine-pickup/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=600" alt="Prescription medicines from a licensed pharmacy" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Prescription Medicine Pickup</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Licensed pharmacy pickup against a valid prescription</p>
              </div>
            </a>
            <a className="svc-card group" href="/medical-records-collection/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=600" alt="Medical records ready for authorised collection" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Medical Records & Patient File Collection</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Patient-authorised copies of reports and discharge papers</p>
              </div>
            </a>
            <a className="svc-card group" href="/attendant-family-coordination/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=600" alt="Family coordinating hospital visit logistics" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Attendant & Family Coordination</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Visitor information and agreed non-clinical family updates</p>
              </div>
            </a>
            <a className="svc-card group" href="/meal-essentials-coordination/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=600" alt="Permitted meal and essentials for hospital stay" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Hospital Meal & Essentials Coordination</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Permitted meals, water and personal essentials</p>
              </div>
            </a>
            <a className="svc-card group" href="/wheelchair-porter-coordination/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600" alt="Hospital corridor wheelchair and porter coordination" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Wheelchair & Porter Coordination</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Coordinate hospital wheelchair or porter availability</p>
              </div>
            </a>
            <a className="svc-card group" href="/hospital-transport-coordination/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=600" alt="Planned non-emergency hospital transport" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Hospital Transport Coordination</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Planned, non-emergency hospital transport</p>
              </div>
            </a>
            <a className="svc-card group" href="/discharge-follow-up/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=600" alt="Discharge paperwork and follow-up coordination" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Hospital Discharge & Follow-up Coordination</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Discharge paperwork, pharmacy and follow-up logistics</p>
              </div>
            </a>
            <a className="svc-card group" href="/other-hospital-task/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600" alt="Administrative hospital errand coordination" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Other Hospital Administrative Task</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">A specific permitted non-clinical hospital errand</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section className="section" id="home-recovery-support">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Before, during and after a stay</span>
            <h2>Home & recovery support</h2>
            <p>Non-clinical support that helps families manage recovery at home and transitions from hospital.</p>
          </div>
          <div className="svc-grid grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-5">
            <a className="svc-card group" href="/bedside-attendant/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=600" alt="Non-medical bedside companionship" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Bedside Non-Medical Attendant</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Everyday bedside companionship and agreed practical help</p>
              </div>
            </a>
            <a className="svc-card group" href="/hospital-to-home-transfer/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=600" alt="Planned hospital-to-home transfer" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Hospital-to-Home Transfer Assistance</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Planned discharge journey and family handover</p>
              </div>
            </a>
            <a className="svc-card group" href="/post-hospital-home-preparation/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=600" alt="Home preparation before hospital discharge" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Post-Hospital Home Preparation</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Room setup and everyday essentials before discharge home</p>
              </div>
            </a>
            <a className="svc-card group" href="/family-attendant-relief/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=600" alt="Family caregiver relief shift support" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Family Attendant Relief Shift</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">A planned short break for a family caregiver</p>
              </div>
            </a>
            <a className="svc-card group" href="/patient-meal-tiffin/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=600" alt="Patient meal and tiffin coordination" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Patient Meal & Tiffin Subscription</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Recurring meal delivery using written dietary notes</p>
              </div>
            </a>
            <a className="svc-card group" href="/laundry-essentials-pickup/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&q=80&w=600" alt="Laundry and essentials pickup" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Laundry & Essentials Pickup</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Pickup and return of labelled laundry and approved items</p>
              </div>
            </a>
            <a className="svc-card group" href="/medical-equipment-rental/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=600" alt="Medical equipment rental coordination" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Medical Equipment Rental Coordination</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Supplier coordination for clinician-specified equipment</p>
              </div>
            </a>
            <a className="svc-card group" href="/elderly-companion-errands/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?auto=format&fit=crop&q=80&w=600" alt="Elderly companion and errands support" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Elderly Daily Companion & Errands</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Companionship and low-risk routine errands for older adults</p>
              </div>
            </a>
            <a className="svc-card group" href="/outstation-patient-travel/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=600" alt="Outstation patient travel assistance" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Outstation Patient Travel Assistance</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Planned intercity travel and local logistics</p>
              </div>
            </a>
            <a className="svc-card group" href="/blood-bank-availability/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1615461066159-fea0960485d5?auto=format&fit=crop&q=80&w=600" alt="Blood bank availability coordination" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Blood Bank Availability Coordination</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Contact authorised blood banks about component availability</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section className="section white" id="professional-healthcare">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Booked with verified providers</span>
            <h2>Professional home healthcare</h2>
            <p>Bookings with qualified providers for diagnostics, physiotherapy and related coordination — clinical care stays with licensed professionals.</p>
          </div>
          <div className="svc-grid grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-5">
            <a className="svc-card group" href="/home-diagnostic-booking/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600" alt="Home diagnostic sample collection booking" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Home Diagnostic Booking</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Authorised lab home collection for an existing test order</p>
              </div>
            </a>
            <a className="svc-card group" href="/home-physiotherapy-booking/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600" alt="Home physiotherapy appointment booking" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Home Physiotherapy Booking</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Appointment with a qualified physiotherapist</p>
              </div>
            </a>
            <a className="svc-card group" href="/prescription-refill-coordination/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=600" alt="Prescription refill coordination" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Prescription Refill Coordination</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Licensed pharmacy repeat-order coordination</p>
              </div>
            </a>
            <a className="svc-card group" href="/follow-up-reminder-coordination/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600" alt="Follow-up appointment reminder coordination" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Follow-up Reminder & Coordination</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Administrative reminders for appointments and reports</p>
              </div>
            </a>
            <a className="svc-card group" href="/medical-document-digitisation/">
              <div className="svc-card-media relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=600" alt="Medical document digitisation" loading="lazy" width="600" height="400" className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-4">
                <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">Medical Document Digitisation</h3>
                <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">Patient-authorised scanning and organisation of medical papers</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      
      <section className="section white" id="professional-healthcare">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Qualified healthcare partners</span>
            <h2>Professional home healthcare</h2>
            <p>Request nursing, doctor visits, diagnostics, vaccination and rehabilitation through appropriately qualified and authorised healthcare partners. Provider credentials and availability are confirmed before any service is accepted.</p>
          </div>
          {[
            { title: 'Home nursing & clinical care', items: [
              ['Home Nursing Visit','Qualified nurse visits for clinician-directed care plans.','home-nursing'],
              ['Post-Surgery Nursing Care','Qualified nursing support after surgery, based on the treating clinician’s instructions.','post-surgery-nursing'],
              ['Wound Dressing at Home','Wound assessment and dressing by an appropriately qualified professional.','wound-dressing'],
              ['Injection at Home','Prescribed injections administered by an appropriately qualified professional.','injection-at-home'],
              ['Catheter Care at Home','Catheter-related care by a qualified professional, as clinically directed.','catheter-care'],
              ['Vital Signs Monitoring','Blood pressure, pulse, temperature and other observations by trained staff.','vitals-monitoring'],
            ]},
            { title: 'Doctor & consultation services', items: [
              ['Doctor Home Visit','Request a home consultation from a verified registered medical practitioner.','doctor-home-visit'],
              ['Specialist Home Visit','Coordinate a home visit with an appropriate medical specialist.','specialist-home-visit'],
              ['Video Consultation Coordination','Arrange a teleconsultation with a verified healthcare professional.','video-consult'],
              ['Follow-up Consultation Booking','Arrange a follow-up consultation with the treating clinic or doctor.','followup-consult'],
            ]},
            { title: 'Home diagnostics', items: [
              ['ECG at Home','Home ECG appointment with a qualified technician and authorised diagnostic partner.','ecg-home'],
              ['Home Health Checkup','Book a home health checkup through an authorised diagnostic provider.','home-health-checkup'],
              ['Diagnostic Test Packages','Coordinate clinician-recommended diagnostic packages through partner labs.','diagnostic-packages'],
            ]},
            { title: 'Vaccination services', items: [
              ['Home Vaccination','Arrange vaccination at home through an authorised provider, subject to eligibility and availability.','home-vaccination'],
              ['Senior Citizen Vaccination','Coordinate age-appropriate vaccination through an authorised provider.','senior-vaccination'],
              ['Child Vaccination Coordination','Coordinate child vaccination appointments with an authorised provider and documented schedule.','child-vaccination'],
            ]},
            { title: 'Rehabilitation & therapy', items: [
              ['Occupational Therapy at Home','Home occupational therapy sessions with a qualified therapist.','occupational-therapy'],
              ['Speech Therapy at Home','Home speech and language therapy sessions with a qualified therapist.','speech-therapy'],
              ['Post-Stroke Rehabilitation','Coordinate rehabilitation sessions with appropriately qualified professionals.','stroke-rehab'],
              ['Mobility Rehabilitation','Home mobility and functional rehabilitation with a qualified professional.','mobility-rehab'],
            ]},
          ].map((group) => (
            <div className="mt-8" key={group.title}>
              <div className="section-head"><h3>{group.title}</h3></div>
              <div className="svc-grid grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-5">
                {group.items.map(([name, description, service]) => (
                  <article className="svc-card flex flex-col justify-between gap-4 p-5" key={service}>
                    <div><h3>{name}</h3><p>{description}</p></div>
                    <a className="btn" href={`/dashboard/?next=book&service=${service}`}>Request availability</a>
                  </article>
                ))}
              </div>
            </div>
          ))}
          <p className="appnotice mt-8">Clinical services are coordinated only with verified, appropriately qualified professionals and authorised partners. Care Associate does not diagnose, prescribe or replace emergency care. Provider availability and any additional clinical charges must be confirmed before service delivery.</p>
        </div>
      </section>

<section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Not sure what to choose?</span>
            <h2>Tell us your situation</h2>
            <p>
              Share the hospital task or home need and we will point you to the right service — without clinical claims or guaranteed outcomes.
            </p>
          </div>
          <div className="actions">
            <a className="btn" href="/dashboard/?next=book">Request assistance</a>
            <a className="btn secondary" href="/contact/">Talk to our team</a>
            <a className="btn secondary" href="/how-it-works/">How it works</a>
          </div>
        </div>
      </section>
    </>
  );
}
