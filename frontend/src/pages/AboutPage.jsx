import Hero from '../components/landingPage/About/Hero';
import { Challenges, StatsGrid } from '../components/landingPage/About/ContentGrids';
import SolutionHighlight from '../components/landingPage/About/SolutionHighlight';
// Added Footer component
import Footer from '../components/landingPage/About/Footer'; 
import Header from '../components/Header';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-[#050508] text-white selection:bg-indigo-500/30 overflow-x-hidden">
      {/* Background radial glow for the whole page */}
      <Header />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_-20%,#1e1b4b,transparent_50%)] pointer-events-none" />

      <Hero />
      
      <main className="relative z-10 max-w-6xl mx-auto px-6 space-y-32 py-20">
        
        {/* Section 1: Challenges */}
        <section className="animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="mb-12">
            <p className="text-indigo-500 font-bold text-xs uppercase tracking-widest mb-2 flex items-center gap-2">
              <span className="h-px w-4 bg-indigo-500"></span> ▲ The Challenge
            </p>
            <h2 className="text-4xl font-bold tracking-tight">Common Hackathon Struggles</h2>
          </div>
          <Challenges />
        </section>

        {/* Section 2: Solution */}
        <div className="animate-in fade-in zoom-in-95 duration-1000 delay-200">
          <SolutionHighlight />
        </div>

        {/* Section 3: Vision & Stats */}
        <section className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-6">
            <div>
              <p className="text-indigo-500 font-bold text-xs uppercase tracking-widest mb-2 flex items-center gap-2">
                <span className="h-px w-4 bg-indigo-500"></span> ◎ Our Vision
              </p>
              <h2 className="text-4xl font-bold tracking-tight mb-6">Empowering the Next Generation of Builders</h2>
              <p className="text-gray-400 leading-relaxed text-lg">
                We believe every developer has a great product in them. The only thing standing in the way is often the friction of the <span className="text-white">"first build."</span> 
                Our mission is to democratize high-level mentorship, ensuring no good idea is left behind.
              </p>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 w-fit">
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/20" />
              <div>
                <p className="font-bold text-white">Alex Rivera</p>
                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">Founder & Ex-Hackathon Lead</p>
              </div>
            </div>
          </div>
          <StatsGrid />
        </section>

        {/* Section 4: Final CTA */}
        <section className="text-center py-20 border-t border-white/5">
            <h2 className="text-4xl font-bold mb-4">Ready to build your next winner?</h2>
            <p className="text-gray-400 mb-10 max-w-md mx-auto">Join the waitlist for the next generation of hackathon mentorship and turn your ideas into functional demos.</p>
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-4 rounded-xl font-bold transition-all hover:scale-105 active:scale-95 shadow-xl shadow-indigo-600/20">
                Join the Beta
            </button>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;