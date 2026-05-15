export default function CrashfreeIndiaPage() {
  const programmes = [
    {
      title: 'Gig Rider Safety',
      desc: 'Protecting India's delivery riders through behavioural nudges, training modules, and platform partnerships.'
    },
    {
      title: 'Project Rakshak',
      desc: 'Mobilising engineering and planning talent to identify road hazards and redesign vulnerable corridors.'
    },
    {
      title: 'Crash Claim Compensation',
      desc: 'Helping crash victims and families access legal aid, compensation guidance, and support systems.',
      image:
        'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop'
    }
  ];

  const storiesData = [
    {
      title: 'The Pothole Man of Hyderabad',
      image:
        'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=1200&auto=format&fit=crop'
    },
    {
      title: 'Why Helmet Standards Matter',
      image:
        'https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1200&auto=format&fit=crop'
    },
    {
      title: 'Anyone Can Be a Lifesaver',
      image:
        'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop'
    },
    {
      title: 'Understanding Bharat NCAP',
      image:
        'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1200&auto=format&fit=crop'
    }
  ];

  const integrations = [
    {
      title: 'Insurance',
      desc: 'Accident prevention resources integrated into motor insurance journeys.',
      icon: '🛡️'
    },
    {
      title: 'Challan',
      desc: 'Safe driving awareness integrated with traffic compliance tools.',
      icon: '🚦'
    },
    {
      title: 'Used Bike Buyers',
      desc: 'Helmet safety recommendations while purchasing two-wheelers.',
      icon: '🏍️'
    },
    {
      title: 'Vehicle Ownership',
      desc: 'Seasonal driving checklists and emergency preparedness resources.',
      icon: '🚗'
    }
  ];

  // FIX 1: Added missing `initiatives` array (was used but never defined)
  const initiatives = [
    {
      title: 'AI-Based Enforcement',
      desc: 'Leveraging computer vision and AI to detect traffic violations and reduce enforcement gaps on Indian roads.'
    },
    {
      title: 'Road Black Spot Elimination',
      desc: 'Identifying and redesigning the most dangerous road segments using crash data and engineering expertise.'
    },
    {
      title: 'School Safety Zones',
      desc: 'Creating safer environments around schools through infrastructure changes, signage, and awareness programs.'
    },
    {
      title: 'First Responder Training',
      desc: 'Equipping citizens and traffic personnel with life-saving first-aid skills for road crash emergencies.'
    }
  ];

  // FIX 2: Added missing `tools` array (was used but never defined)
  const tools = [
    {
      title: 'Helmet Checker',
      desc: 'Verify if your helmet meets ISI and BIS standards to ensure maximum protection.'
    },
    {
      title: 'Speed Limit Map',
      desc: 'Interactive map showing speed limits and accident-prone zones across major Indian cities.'
    },
    {
      title: 'Emergency Guide',
      desc: 'Step-by-step instructions on what to do immediately after a road crash.'
    },
    {
      title: 'Safety Pledge',
      desc: 'Join thousands of Indians committed to responsible driving and riding behaviour.'
    }
  ];

  return (
    <div className="bg-white text-gray-900 min-h-screen font-sans">
      {/* Navbar */}
      <div className="bg-gradient-to-r from-indigo-700 to-blue-600 text-white sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <div className="text-3xl font-black tracking-tight">Cars24</div>
            <div className="hidden md:flex gap-6 text-sm font-medium">
              <span>Buy used car</span>
              <span>Sell car</span>
              <span>Loans</span>
              <span>Challan</span>
              <span>Insurance</span>
              <span className="font-bold border-b-2 border-white pb-1">Road Safety</span>
            </div>
          </div>

          <button className="bg-white text-black px-5 py-2 rounded-full font-semibold text-sm">
            Login
          </button>
        </div>
      </div>

      {/* FIX 3: Was `{{/* Hero */}` (double brace) — corrected to `{/* Hero */}` */}
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="rounded-[42px] overflow-hidden bg-gradient-to-r from-indigo-700 via-blue-600 to-indigo-500 text-white grid lg:grid-cols-2 items-center shadow-2xl min-h-[620px]">
          <div className="p-10 lg:p-16">
            <div className="inline-flex items-center gap-3 bg-white/15 px-5 py-2 rounded-full text-sm mb-8 backdrop-blur-sm">
              <span>Cars24 Commitment</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-black leading-[0.95] mb-8">
              Making Indian Roads Safer, Together.
            </h1>

            <p className="text-xl text-blue-100 mb-8 leading-relaxed max-w-xl">
              Crashfree India is a road safety commitment by Cars24 focused on creating safer mobility systems across India through Policy Development, Infrastructure Improvement, Technology Integration, and Behavioral Change.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <button className="bg-white text-black px-7 py-4 rounded-full font-bold shadow-lg">
                Explore Initiatives
              </button>
              <button className="border border-white px-7 py-4 rounded-full font-bold">
                Learn Safe Driving
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-4 border-t border-white/20">
              <div>
                <div className="text-4xl font-black">172K+</div>
                <div className="text-sm text-blue-100">Lives lost annually</div>
              </div>
              <div>
                <div className="text-4xl font-black">11%</div>
                <div className="text-sm text-blue-100">Global road crash share</div>
              </div>
              <div>
                <div className="text-4xl font-black">3%</div>
                <div className="text-sm text-blue-100">GDP economic cost</div>
              </div>
            </div>
          </div>

          <div className="relative h-full min-h-[620px] overflow-hidden">
            <img
              src="https://www.crashfreeindia.org/_next/image?url=%2Fimages%2Fhero%2Fmsd.webp&w=1920&q=75"
              alt="MS Dhoni"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-8 right-8 text-right">
              <div className="text-2xl font-bold">MS Dhoni</div>
              <div className="text-blue-100 text-sm">
                Goodwill Ambassador, Crashfree India
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Road Safety */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-14 items-center mb-14">
          <div>
            <div className="text-indigo-600 font-bold mb-4 uppercase tracking-wide">
              Why Crashfree India
            </div>
            <h2 className="text-5xl font-black leading-tight mb-6">
              We love driving and riding across India. But are our roads safe enough?
            </h2>

            <p className="text-xl text-gray-600 leading-relaxed mb-6">
              Millions of Indians travel daily with their families, friends, and loved ones using cars and two-wheelers. Many of these journeys begin through platforms like Cars24.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed">
              But behind every journey lies a growing road safety crisis. Crashfree India is a Gurugram-based, technology and research-driven non-profit committed to achieving zero road fatalities in India by 2040 through behavioural science, systems thinking, civic collaboration, and data-led interventions.
            </p>
          </div>

          <div className="rounded-[36px] overflow-hidden shadow-2xl h-[500px]">
            <img
              src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1200&auto=format&fit=crop"
              className="w-full h-full object-cover"
              alt="Road Safety"
            />
          </div>
        </div>

        <div className="bg-gray-50 rounded-[36px] p-10 border border-gray-100">
          <div className="text-center mb-10">
            <div className="text-indigo-600 font-bold uppercase tracking-wide mb-3">
              Our Partners
            </div>
            <h3 className="text-3xl font-black mb-3">
              Trusted by Institutions and Government Bodies
            </h3>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Working together to save lives lost every year on Indian roads and support citizens after accidents through education, infrastructure, and legal assistance.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center opacity-70">
            <div className="text-center font-bold text-gray-500">Indian Road Safety Council</div>
            <div className="text-center font-bold text-gray-500">MoRTH</div>
            <div className="text-center font-bold text-gray-500">IIT Delhi</div>
            <div className="text-center font-bold text-gray-500">Delhi Police</div>
            <div className="text-center font-bold text-gray-500">IIT Madras</div>
            <div className="text-center font-bold text-gray-500">Delhi Traffic Police</div>
          </div>
        </div>
      </section>

      {/* Programmes */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="mb-12">
          <div className="text-indigo-600 font-bold uppercase tracking-wide mb-3">
            Programmes Driving Change
          </div>
          <h2 className="text-5xl font-black mb-5">
            Building Safer Roads Through Action
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl">
            Crashfree India works across road safety, gig rider protection, legal support, policy interventions, and AI-led enforcement systems to reduce fatalities and create safer mobility for everyone.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {programmes.map((item) => (
            <div
              key={item.title}
              className="rounded-[36px] overflow-hidden bg-black text-white shadow-2xl group"
            >
              <div className="h-72 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-8">
                <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm mb-5">
                  🚦 Crashfree India Initiative
                </div>

                <h3 className="text-4xl font-black mb-5 leading-tight">
                  {item.title}
                </h3>

                <p className="text-gray-300 text-lg leading-relaxed mb-8">
                  {item.desc}
                </p>

                <button className="bg-white text-black px-6 py-3 rounded-full font-bold">
                  Discover Initiative →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Impact Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="text-indigo-600 font-bold uppercase tracking-wide mb-3">
              Impact Created
            </div>
            <h2 className="text-6xl font-black leading-tight mb-5">
              Transforming Meaningful Ideas Into
              <span className="text-blue-500"> Impact</span>
            </h2>
          </div>

          <div className="space-y-10">
            <div className="rounded-[40px] overflow-hidden bg-gradient-to-r from-slate-900 to-blue-950 text-white grid lg:grid-cols-2 items-center">
              <div className="p-12">
                <div className="text-sm tracking-[0.4em] text-blue-300 mb-6">
                  01 / 02
                </div>

                <h3 className="text-5xl font-black mb-6 leading-tight">
                  National Road Safety Month
                </h3>

                <p className="text-gray-300 text-xl leading-relaxed mb-8">
                  A nationwide campaign mobilising communities, schools, and institutions to raise awareness about road safety through workshops, pledges, and on-ground activations.
                </p>

                <div className="flex gap-10">
                  <div>
                    <div className="text-5xl font-black text-blue-400">7L+</div>
                    <div className="text-gray-400">People reached</div>
                  </div>
                  <div>
                    <div className="text-5xl font-black text-blue-400">60+</div>
                    <div className="text-gray-400">Activities</div>
                  </div>
                  <div>
                    <div className="text-5xl font-black text-blue-400">9+</div>
                    <div className="text-gray-400">Cities</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 p-8">
                <img src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop" className="rounded-3xl h-60 w-full object-cover" alt="Campaign 1" />
                <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop" className="rounded-3xl h-60 w-full object-cover" alt="Campaign 2" />
                <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop" className="rounded-3xl h-60 w-full object-cover" alt="Campaign 3" />
                <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop" className="rounded-3xl h-60 w-full object-cover" alt="Campaign 4" />
              </div>
            </div>

            <div className="rounded-[40px] overflow-hidden bg-gradient-to-r from-purple-950 to-fuchsia-950 text-white grid lg:grid-cols-2 items-center">
              <div className="p-12">
                <div className="text-sm tracking-[0.4em] text-purple-300 mb-6">
                  02 / 02
                </div>

                <h3 className="text-5xl font-black mb-6 leading-tight">
                  Policy Ideathon
                </h3>

                <p className="text-gray-300 text-xl leading-relaxed mb-8">
                  India's first road safety policy ideathon bringing together students, researchers, and policymakers to co-create actionable policy solutions.
                </p>

                <div className="flex gap-10">
                  <div>
                    <div className="text-5xl font-black text-purple-300">2000+</div>
                    <div className="text-gray-400">Participants</div>
                  </div>
                  <div>
                    <div className="text-5xl font-black text-purple-300">250+</div>
                    <div className="text-gray-400">Concept Notes</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 p-8">
                <img src="https://images.unsplash.com/photo-1515169067868-5387ec356754?q=80&w=1200&auto=format&fit=crop" className="rounded-3xl h-60 w-full object-cover" alt="Ideathon 1" />
                <img src="https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop" className="rounded-3xl h-60 w-full object-cover" alt="Ideathon 2" />
                <img src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=1200&auto=format&fit=crop" className="rounded-3xl h-60 w-full object-cover" alt="Ideathon 3" />
                <img src="https://images.unsplash.com/photo-1540317580384-e5d43867caa6?q=80&w=1200&auto=format&fit=crop" className="rounded-3xl h-60 w-full object-cover" alt="Ideathon 4" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FIX 4: Was `{/* Stories */} */}` — removed the stray `*/}` that broke JSX */}
      {/* Road Safety Cards */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-10">
          <h2 className="text-4xl font-black mb-3">Road Safety is Everyone's Responsibility</h2>
          <p className="text-gray-600 text-lg max-w-3xl">
            Crashfree India combines technology, policy, infrastructure, and behavioral change to reduce road fatalities across India.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Safer Helmets',
              desc: 'Understanding helmet quality and safety standards for Indian riders.'
            },
            {
              title: 'Black Spot Mapping',
              desc: 'Identifying accident-prone zones to improve road infrastructure.'
            },
            {
              title: 'Emergency Response',
              desc: 'Helping citizens respond effectively during road emergencies.'
            },
            {
              title: 'Behavioral Change',
              desc: 'Awareness programs designed to improve road discipline.'
            }
          ].map((item) => (
            <div
              key={item.title}
              className="bg-gray-50 border border-gray-100 rounded-3xl p-6 hover:shadow-xl transition"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-500 mb-5" />
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Initiatives */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="text-indigo-600 font-semibold mb-2">OUR INITIATIVES</div>
            <h2 className="text-4xl font-black">How Crashfree India is Building Safer Roads</h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {initiatives.map((item) => (
            <div
              key={item.title}
              className="bg-white border border-gray-100 rounded-[30px] p-8 shadow-sm hover:shadow-2xl transition"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-500" />
                <div className="text-sm font-semibold text-indigo-600">Learn More →</div>
              </div>

              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-gray-600 text-lg leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Safety Tools */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12 text-center">
            <div className="text-indigo-600 font-semibold mb-2">TOOLS BUILT FOR SAFER ROADS</div>
            <h2 className="text-4xl font-black mb-4">
              Safety Tools for Everyday Drivers & Riders
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              Actionable resources designed to help citizens participate in making Indian roads safer.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tools.map((tool) => (
              <div
                key={tool.title}
                className="bg-white rounded-[28px] p-7 shadow-sm hover:shadow-2xl transition"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 mb-6" />
                <h3 className="text-2xl font-bold mb-4">{tool.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{tool.desc}</p>
                <button className="text-indigo-600 font-semibold">Learn More →</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stories */}
      <section className="bg-black text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <div className="text-blue-400 font-semibold mb-2">FROM THE FIELD</div>
            <h2 className="text-5xl font-black">Stories from Safer Roads</h2>
          </div>

          {/* FIX 5: Was mapping `story` as a string (key={story}, h3>{story}<) — now uses story.title */}
          <div className="grid md:grid-cols-2 gap-8">
            {storiesData.map((story) => (
              <div
                key={story.title}
                className="border border-white/10 rounded-[30px] overflow-hidden bg-white/5 hover:bg-white/10 transition"
              >
                <div className="h-64 bg-gray-700" />
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4">{story.title}</h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    Real stories, initiatives, and learnings shaping the future of road safety in India.
                  </p>
                  <button className="text-blue-400 font-semibold">Read Story →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <div className="text-indigo-600 font-semibold mb-2">CARS24 ECOSYSTEM</div>
          <h2 className="text-5xl font-black mb-4">Road Safety Across Your Journey</h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            Bringing road safety awareness into everyday mobility experiences across the Cars24 ecosystem.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {integrations.map((item) => (
            <div
              key={item.title}
              className="bg-gradient-to-br from-indigo-600 to-blue-500 text-white rounded-[30px] p-8 shadow-xl"
            >
              <div className="text-3xl font-black mb-5">{item.title}</div>
              <p className="text-blue-100 leading-relaxed text-lg">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="rounded-[40px] overflow-hidden bg-gradient-to-r from-indigo-700 via-blue-600 to-indigo-500 text-white p-10 lg:p-16 shadow-2xl">
          <div className="max-w-4xl">
            <div className="text-blue-100 font-semibold mb-4">JOIN THE MOVEMENT</div>
            <h2 className="text-5xl font-black leading-tight mb-6">
              Join India's Movement for Safer Roads
            </h2>

            <p className="text-xl text-blue-100 leading-relaxed mb-10">
              Together with citizens, policymakers, and mobility platforms, Crashfree India is working toward zero road fatalities by 2040.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-white text-black px-7 py-4 rounded-full font-bold shadow-lg">
                Take the Safety Pledge
              </button>
              <button className="border border-white px-7 py-4 rounded-full font-bold">
                Explore Resources
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-4 gap-10">
            <div>
              <div className="text-3xl font-black text-indigo-700 mb-4">Cars24</div>
              <p className="text-gray-600 leading-relaxed">
                Crashfree India — A Cars24 commitment toward building safer mobility systems for India.
              </p>
            </div>

            <div>
              <div className="font-bold mb-4">Road Safety</div>
              <div className="space-y-3 text-gray-600">
                <div>Campaigns</div>
                <div>Stories</div>
                <div>Safety Tools</div>
                <div>Knowledge Hub</div>
              </div>
            </div>

            <div>
              <div className="font-bold mb-4">Cars24 Services</div>
              <div className="space-y-3 text-gray-600">
                <div>Buy Used Car</div>
                <div>Insurance</div>
                <div>Challan</div>
                <div>Car Check</div>
              </div>
            </div>

            <div>
              <div className="font-bold mb-4">Stay Updated</div>
              <div className="flex gap-3">
                <input
                  className="flex-1 px-4 py-3 rounded-xl border border-gray-300"
                  placeholder="Your email"
                />
                <button className="bg-indigo-600 text-white px-5 rounded-xl font-semibold">
                  Join
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 mt-12 pt-8 text-sm text-gray-500 flex flex-col md:flex-row justify-between gap-4">
            <div>© 2026 Crashfree India × Cars24</div>
            <div className="flex gap-6">
              <span>Privacy Policy</span>
              <span>Terms</span>
              <span>Contact</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}