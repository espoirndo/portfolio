import { Github, Linkedin, Mail, Server, Database, ShieldCheck, ExternalLink } from "lucide-react";
import { myProjects } from "@/data/projects"; // On importe tes données

export default function Portfolio() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 font-sans p-8 md:p-24 selection:bg-blue-500/30">
      
      {/* Hero Section */}
      <section className="max-w-4xl mx-auto mb-24">
        <div className="inline-block px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-mono mb-4">
          v1.0.0-stable
        </div>
        <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent">
                espoir ndo
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl leading-relaxed">
          Spécialiste <span className="text-blue-400">Backend TypeScript</span>. 
          Je construis des architectures scalables et des APIs haute performance.
        </p>
        <div className="flex gap-6 mt-8">
          <SocialLink href="https://github.com/espoirndo" icon={<Github size={22} />} label="GitHub" />
          <SocialLink href="#" icon={<Linkedin size={22} />} label="LinkedIn" />
          <SocialLink href="#" icon={<Mail size={22} />} label="Email" />
        </div>
      </section>

      {/* Stack Technique */}
      <section className="max-w-4xl mx-auto mb-24">
        <h2 className="text-sm font-mono uppercase tracking-[0.2em] text-slate-500 mb-8">Technical Stack</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <SkillBox icon={<Server size={20}/>} title="Runtime" list="Node.js, Bun, NestJS" />
          <SkillBox icon={<Database size={20}/>} title="Databases" list="PostgreSQL, Redis, Prisma" />
          <SkillBox icon={<ShieldCheck size={20}/>} title="Infrastructure" list="Docker, AWS, CI/CD" />
        </div>
      </section>

      {/* Projets - Boucle Dynamique */}
      <section className="max-w-4xl mx-auto">
        <h2 className="text-sm font-mono uppercase tracking-[0.2em] text-slate-500 mb-8">Featured Projects</h2>
        <div className="grid gap-8">
          {myProjects.map((project, index) => (
            <div key={index} className="group relative p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-blue-500/50 transition-all">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold group-hover:text-blue-400 transition-colors">{project.title}</h3>
                <a href={project.link} className="text-slate-500 hover:text-white transition-colors">
                  <ExternalLink size={20} />
                </a>
              </div>
              <p className="text-emerald-400 font-mono text-sm mb-3">{project.tech}</p>
              <p className="text-slate-400 leading-relaxed">{project.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

// Composants internes pour la propreté du code
function SocialLink({ href, icon, label }: { href: string; icon: any; label: string }) {
  return (
    <a href={href} className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors">
      {icon} <span className="text-sm font-medium">{label}</span>
    </a>
  );
}

function SkillBox({ icon, title, list }: { icon: any; title: string; list: string }) {
  return (
    <div className="p-6 rounded-xl bg-slate-900/30 border border-slate-800/50">
      <div className="text-blue-500 mb-3">{icon}</div>
      <h4 className="font-bold text-slate-200 mb-1">{title}</h4>
      <p className="text-sm text-slate-500">{list}</p>
    </div>
  );
}