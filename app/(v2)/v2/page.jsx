import Link from 'next/link'
import EmailDraft from '@/app/EmailDraft'

// Adapted from the rendered public v2 homepage.
export default function Archive() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <div className="relative">
        <div className="fixed inset-0 bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20 pointer-events-none"></div>
        <div className="relative z-10">
          <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 ">
            <div className="max-w-7xl mx-auto px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="text-2xl font-bold">
                  <span className="text-white">PK</span>
                </div>
                <div className="hidden md:flex items-center bg-white/10 backdrop-blur-md rounded-full px-2 py-2 border border-white/20">
                  <Link
                    href="#hero"
                    className="px-4 py-2 rounded-full text-gray-300 hover:text-white hover:bg-white/20 transition-all duration-200"
                  >
                    Home
                  </Link>
                  <Link
                    href="#about"
                    className="px-4 py-2 rounded-full text-gray-300 hover:text-white hover:bg-white/20 transition-all duration-200"
                  >
                    About
                  </Link>
                  <Link
                    href="#projects"
                    className="px-4 py-2 rounded-full text-gray-300 hover:text-white hover:bg-white/20 transition-all duration-200"
                  >
                    Work
                  </Link>
                  <Link
                    href="#experience"
                    className="px-4 py-2 rounded-full text-gray-300 hover:text-white hover:bg-white/20 transition-all duration-200"
                  >
                    Experience
                  </Link>
                  <Link
                    href="#contact"
                    className="px-4 py-2 rounded-full text-gray-300 hover:text-white hover:bg-white/20 transition-all duration-200"
                  >
                    Contact
                  </Link>
                  <Link
                    href="#contact"
                    data-slot="button"
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive shadow-xs h-9 has-[&gt;svg]:px-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full ml-2"
                  >
                    Book a Call
                  </Link>
                </div>
                <Link href="#contact" className="md:hidden text-white">
                  Contact
                </Link>
              </div>
            </div>
          </nav>
          <section id="hero" className="min-h-screen flex items-center justify-center relative pt-20">
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
            </div>
            <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-green-500/20 border border-green-500/30 mb-8 transition-all duration-1000">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                <span className="text-green-400 text-sm font-medium">Available for hire</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 transition-all duration-1000 delay-200">
                I help startups build
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-blue-600">
                  seamless digital experiences
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto transition-all duration-1000 delay-400">
                Hello, I&#x27;m <span className="text-blue-400 font-semibold">Pavandeep Kumar</span>, a Full
                Stack Developer with 2+ years of experience crafting robust web applications using React,
                Node.js, NestJS, and modern databases.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-1000 delay-600">
                <Link
                  href="#contact"
                  data-slot="button"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive shadow-xs h-9 has-[&gt;svg]:px-3 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg rounded-full"
                >
                  Let&#x27;s Connect
                </Link>
                <Link
                  href="#projects"
                  data-slot="button"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive border bg-background shadow-xs hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 h-9 has-[&gt;svg]:px-3 border-gray-600 text-gray-300 hover:bg-gray-800 px-8 py-3 text-lg rounded-full"
                >
                  View My Work
                </Link>
              </div>
              <div className="flex justify-center items-center gap-8 mt-12 transition-all duration-1000 delay-800">
                <Link
                  href="mailto:pavandeepkumarmlk@gmail.com"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  pavandeepkumarmlk@gmail.com
                </Link>
                <Link
                  href="https://github.com/pavandeepkumar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  GitHub
                </Link>
                <Link
                  href="https://www.linkedin.com/in/pavandeepkumar/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  LinkedIn
                </Link>
              </div>
            </div>
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
              <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center">
                <div className="w-1 h-3 bg-gray-600 rounded-full mt-2 animate-pulse"></div>
              </div>
            </div>
          </section>
          <section id="about" className="py-20 relative">
            <div className="max-w-6xl mx-auto px-6">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-4xl md:text-5xl font-bold mb-6">
                    About <span className="text-blue-400">Me</span>
                  </h2>
                  <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
                    <p>
                      Hi, I&#x27;m <span className="text-white font-semibold">Pavandeep Kumar</span>, a
                      passionate Full Stack Developer with 2+ years of hands-on experience building scalable
                      web applications. I specialize in creating seamless user experiences backed by robust
                      server-side architecture.
                    </p>
                    <p>
                      My journey in web development has led me to master modern technologies like React for
                      dynamic frontends, Node.js and NestJS for powerful backends, and both SQL (PostgreSQL)
                      and NoSQL (MongoDB) databases for efficient data management.
                    </p>
                    <p>
                      I believe in writing clean, maintainable code and staying updated with the latest
                      industry trends. Every project I work on is an opportunity to solve real-world
                      problems through innovative technology solutions.
                    </p>
                    <div className="pt-4 space-y-2">
                      <p className="flex items-center gap-2">
                        <span className="text-blue-400">📧</span>
                        <Link
                          href="mailto:pavandeepkumarmlk@gmail.com"
                          className="hover:text-white transition-colors"
                        >
                          pavandeepkumarmlk@gmail.com
                        </Link>
                      </p>
                      <p className="flex items-center gap-2">
                        <span className="text-blue-400">📱</span>
                        <Link href="tel:9798949232" className="hover:text-white transition-colors">
                          +91 9798949232
                        </Link>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="relative">
                  <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl p-8 backdrop-blur-sm border border-white/10">
                    <div className="space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                          <span className="text-2xl">🚀</span>
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold">2+ Years Experience</h3>
                          <p className="text-gray-400">Building production-ready applications</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                          <span className="text-2xl">💻</span>
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold">Full Stack Expertise</h3>
                          <p className="text-gray-400">Frontend to backend mastery</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                          <span className="text-2xl">🎯</span>
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold">Problem Solver</h3>
                          <p className="text-gray-400">Turning ideas into reality</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section id="skills" className="py-20 relative">
            <div className="max-w-6xl mx-auto px-6">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  My <span className="text-blue-400">Skills</span>
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  Here are the technologies and tools I use to bring ideas to life
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="bg-gray-900/50 rounded-2xl p-6 backdrop-blur-sm border border-white/10">
                  <h3 className="text-2xl font-bold mb-6 text-center text-blue-400">Frontend</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 font-medium">React</span>
                        <span className="text-gray-400 text-sm">90%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                          style={{ width: '90%' }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 font-medium">Next.js</span>
                        <span className="text-gray-400 text-sm">85%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                          style={{ width: '85%' }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 font-medium">TypeScript</span>
                        <span className="text-gray-400 text-sm">88%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                          style={{ width: '88%' }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 font-medium">Tailwind CSS</span>
                        <span className="text-gray-400 text-sm">92%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                          style={{ width: '92%' }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 font-medium">JavaScript</span>
                        <span className="text-gray-400 text-sm">90%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                          style={{ width: '90%' }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-900/50 rounded-2xl p-6 backdrop-blur-sm border border-white/10">
                  <h3 className="text-2xl font-bold mb-6 text-center text-blue-400">Backend</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 font-medium">Node.js</span>
                        <span className="text-gray-400 text-sm">88%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                          style={{ width: '88%' }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 font-medium">NestJS</span>
                        <span className="text-gray-400 text-sm">85%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                          style={{ width: '85%' }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 font-medium">Express.js</span>
                        <span className="text-gray-400 text-sm">90%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                          style={{ width: '90%' }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 font-medium">REST APIs</span>
                        <span className="text-gray-400 text-sm">92%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                          style={{ width: '92%' }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 font-medium">GraphQL</span>
                        <span className="text-gray-400 text-sm">75%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                          style={{ width: '75%' }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-900/50 rounded-2xl p-6 backdrop-blur-sm border border-white/10">
                  <h3 className="text-2xl font-bold mb-6 text-center text-blue-400">Database</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 font-medium">PostgreSQL</span>
                        <span className="text-gray-400 text-sm">85%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                          style={{ width: '85%' }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 font-medium">MongoDB</span>
                        <span className="text-gray-400 text-sm">88%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                          style={{ width: '88%' }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 font-medium">Prisma</span>
                        <span className="text-gray-400 text-sm">80%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                          style={{ width: '80%' }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 font-medium">Mongoose</span>
                        <span className="text-gray-400 text-sm">85%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                          style={{ width: '85%' }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 font-medium">Redis</span>
                        <span className="text-gray-400 text-sm">70%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                          style={{ width: '70%' }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-900/50 rounded-2xl p-6 backdrop-blur-sm border border-white/10">
                  <h3 className="text-2xl font-bold mb-6 text-center text-blue-400">Tools &amp; Others</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 font-medium">Git</span>
                        <span className="text-gray-400 text-sm">90%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                          style={{ width: '90%' }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 font-medium">Docker</span>
                        <span className="text-gray-400 text-sm">75%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                          style={{ width: '75%' }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 font-medium">AWS</span>
                        <span className="text-gray-400 text-sm">70%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                          style={{ width: '70%' }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 font-medium">Vercel</span>
                        <span className="text-gray-400 text-sm">88%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                          style={{ width: '88%' }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 font-medium">Jest</span>
                        <span className="text-gray-400 text-sm">80%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                          style={{ width: '80%' }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section id="projects" className="py-20 relative">
            <div className="max-w-7xl mx-auto px-6">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  Featured <span className="text-blue-400">Projects</span>
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  Here are some of the projects I&#x27;ve built that showcase my full-stack development
                  skills
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-gray-900/50 rounded-2xl overflow-hidden backdrop-blur-sm border border-white/10 hover:border-blue-500/30 transition-all duration-300 group">
                  <div className="relative overflow-hidden">
                    <img
                      src="/v2/modern-ecommerce-platform.png"
                      alt="E-Commerce Platform"
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>
                  <div className="p-6">
                    <Link href="https://pavandeep-portfolio-v2.vercel.app/project/ecommerce-platform">
                      <h3 className="text-xl font-bold mb-3 text-white group-hover:text-blue-400 transition-colors cursor-pointer">
                        E-Commerce Platform
                      </h3>
                    </Link>
                    <p className="text-gray-300 mb-4 leading-relaxed">
                      Full-stack e-commerce solution with React frontend, NestJS backend, PostgreSQL
                      database, and Stripe integration for payments.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        React
                      </span>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        NestJS
                      </span>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        PostgreSQL
                      </span>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        Stripe
                      </span>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        Tailwind CSS
                      </span>
                    </div>
                    <div className="flex gap-3">
                      <Link
                        href="https://ecommerce-demo.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        data-slot="button"
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive shadow-xs h-9 px-4 py-2 has-[&gt;svg]:px-3 flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        Live Demo
                      </Link>
                      <Link
                        href="https://github.com/pavandeepkumar/ecommerce-platform"
                        target="_blank"
                        rel="noopener noreferrer"
                        data-slot="button"
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive border shadow-xs hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 h-9 px-4 py-2 has-[&gt;svg]:px-3 flex-1 border-gray-600 text-gray-300 hover:bg-gray-800 bg-transparent"
                      >
                        GitHub
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-900/50 rounded-2xl overflow-hidden backdrop-blur-sm border border-white/10 hover:border-blue-500/30 transition-all duration-300 group">
                  <div className="relative overflow-hidden">
                    <img
                      src="/v2/task-management-dashboard.png"
                      alt="Task Management App"
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>
                  <div className="p-6">
                    <Link href="https://pavandeep-portfolio-v2.vercel.app/project/task-management">
                      <h3 className="text-xl font-bold mb-3 text-white group-hover:text-blue-400 transition-colors cursor-pointer">
                        Task Management App
                      </h3>
                    </Link>
                    <p className="text-gray-300 mb-4 leading-relaxed">
                      Collaborative task management application with real-time updates, user authentication,
                      and team collaboration features.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        Next.js
                      </span>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        Node.js
                      </span>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        MongoDB
                      </span>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        Socket.io
                      </span>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        JWT
                      </span>
                    </div>
                    <div className="flex gap-3">
                      <Link
                        href="https://taskmanager-demo.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        data-slot="button"
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive shadow-xs h-9 px-4 py-2 has-[&gt;svg]:px-3 flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        Live Demo
                      </Link>
                      <Link
                        href="https://github.com/pavandeepkumar/task-manager"
                        target="_blank"
                        rel="noopener noreferrer"
                        data-slot="button"
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive border shadow-xs hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 h-9 px-4 py-2 has-[&gt;svg]:px-3 flex-1 border-gray-600 text-gray-300 hover:bg-gray-800 bg-transparent"
                      >
                        GitHub
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-900/50 rounded-2xl overflow-hidden backdrop-blur-sm border border-white/10 hover:border-blue-500/30 transition-all duration-300 group">
                  <div className="relative overflow-hidden">
                    <img
                      src="/v2/social-media-analytics-dashboard.png"
                      alt="Social Media Dashboard"
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>
                  <div className="p-6">
                    <Link href="https://pavandeep-portfolio-v2.vercel.app/project/social-media-dashboard">
                      <h3 className="text-xl font-bold mb-3 text-white group-hover:text-blue-400 transition-colors cursor-pointer">
                        Social Media Dashboard
                      </h3>
                    </Link>
                    <p className="text-gray-300 mb-4 leading-relaxed">
                      Analytics dashboard for social media management with data visualization, scheduling,
                      and performance tracking.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        React
                      </span>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        Express.js
                      </span>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        PostgreSQL
                      </span>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        Chart.js
                      </span>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        Redis
                      </span>
                    </div>
                    <div className="flex gap-3">
                      <Link
                        href="https://social-dashboard-demo.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        data-slot="button"
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive shadow-xs h-9 px-4 py-2 has-[&gt;svg]:px-3 flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        Live Demo
                      </Link>
                      <Link
                        href="https://github.com/pavandeepkumar/social-dashboard"
                        target="_blank"
                        rel="noopener noreferrer"
                        data-slot="button"
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive border shadow-xs hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 h-9 px-4 py-2 has-[&gt;svg]:px-3 flex-1 border-gray-600 text-gray-300 hover:bg-gray-800 bg-transparent"
                      >
                        GitHub
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-900/50 rounded-2xl overflow-hidden backdrop-blur-sm border border-white/10 hover:border-blue-500/30 transition-all duration-300 group">
                  <div className="relative overflow-hidden">
                    <img
                      src="/v2/modern-chat-app.png"
                      alt="Real-time Chat Application"
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>
                  <div className="p-6">
                    <Link href="https://pavandeep-portfolio-v2.vercel.app/project/chat-application">
                      <h3 className="text-xl font-bold mb-3 text-white group-hover:text-blue-400 transition-colors cursor-pointer">
                        Real-time Chat Application
                      </h3>
                    </Link>
                    <p className="text-gray-300 mb-4 leading-relaxed">
                      Modern chat application with real-time messaging, file sharing, group chats, and user
                      presence indicators.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        React
                      </span>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        NestJS
                      </span>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        MongoDB
                      </span>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        WebSocket
                      </span>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        AWS S3
                      </span>
                    </div>
                    <div className="flex gap-3">
                      <Link
                        href="https://chat-demo.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        data-slot="button"
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive shadow-xs h-9 px-4 py-2 has-[&gt;svg]:px-3 flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        Live Demo
                      </Link>
                      <Link
                        href="https://github.com/pavandeepkumar/chat-app"
                        target="_blank"
                        rel="noopener noreferrer"
                        data-slot="button"
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive border shadow-xs hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 h-9 px-4 py-2 has-[&gt;svg]:px-3 flex-1 border-gray-600 text-gray-300 hover:bg-gray-800 bg-transparent"
                      >
                        GitHub
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-900/50 rounded-2xl overflow-hidden backdrop-blur-sm border border-white/10 hover:border-blue-500/30 transition-all duration-300 group">
                  <div className="relative overflow-hidden">
                    <img
                      src="/v2/api-gateway-architecture.png"
                      alt="API Gateway Service"
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>
                  <div className="p-6">
                    <Link href="https://pavandeep-portfolio-v2.vercel.app/project/api-gateway">
                      <h3 className="text-xl font-bold mb-3 text-white group-hover:text-blue-400 transition-colors cursor-pointer">
                        API Gateway Service
                      </h3>
                    </Link>
                    <p className="text-gray-300 mb-4 leading-relaxed">
                      Microservices API gateway with rate limiting, authentication, request routing, and
                      comprehensive logging.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        Node.js
                      </span>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        Express.js
                      </span>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        Redis
                      </span>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        JWT
                      </span>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        Docker
                      </span>
                    </div>
                    <div className="flex gap-3">
                      <Link
                        href="https://api-gateway-docs.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        data-slot="button"
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive shadow-xs h-9 px-4 py-2 has-[&gt;svg]:px-3 flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        Live Demo
                      </Link>
                      <Link
                        href="https://github.com/pavandeepkumar/api-gateway"
                        target="_blank"
                        rel="noopener noreferrer"
                        data-slot="button"
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive border shadow-xs hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 h-9 px-4 py-2 has-[&gt;svg]:px-3 flex-1 border-gray-600 text-gray-300 hover:bg-gray-800 bg-transparent"
                      >
                        GitHub
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-900/50 rounded-2xl overflow-hidden backdrop-blur-sm border border-white/10 hover:border-blue-500/30 transition-all duration-300 group">
                  <div className="relative overflow-hidden">
                    <img
                      src="/v2/lms-interface.png"
                      alt="Learning Management System"
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>
                  <div className="p-6">
                    <Link href="https://pavandeep-portfolio-v2.vercel.app/project/lms-platform">
                      <h3 className="text-xl font-bold mb-3 text-white group-hover:text-blue-400 transition-colors cursor-pointer">
                        Learning Management System
                      </h3>
                    </Link>
                    <p className="text-gray-300 mb-4 leading-relaxed">
                      Educational platform with course management, video streaming, progress tracking, and
                      interactive quizzes.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        Next.js
                      </span>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        NestJS
                      </span>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        PostgreSQL
                      </span>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        AWS
                      </span>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
                        Prisma
                      </span>
                    </div>
                    <div className="flex gap-3">
                      <Link
                        href="https://lms-demo.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        data-slot="button"
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive shadow-xs h-9 px-4 py-2 has-[&gt;svg]:px-3 flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        Live Demo
                      </Link>
                      <Link
                        href="https://github.com/pavandeepkumar/lms-platform"
                        target="_blank"
                        rel="noopener noreferrer"
                        data-slot="button"
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive border shadow-xs hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 h-9 px-4 py-2 has-[&gt;svg]:px-3 flex-1 border-gray-600 text-gray-300 hover:bg-gray-800 bg-transparent"
                      >
                        GitHub
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section id="experience" className="py-20 relative">
            <div className="max-w-6xl mx-auto px-6">
              <div className="text-center mb-16">
                <p className="text-blue-400 font-medium mb-4 uppercase tracking-wider">THE EXPERIENCE</p>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  Experience That
                  <br />
                  Brings{' '}
                  <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Ideas to Life
                  </span>
                </h2>
              </div>
              <div className="relative">
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500"></div>
                <div className="space-y-12">
                  <div className="relative flex items-start gap-8">
                    <div className="relative z-10 flex-shrink-0">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        </div>
                      </div>
                    </div>
                    <div className="flex-1 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
                      <div className="mb-6">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                          <h3 className="text-2xl font-bold text-white">Full Stack Developer</h3>
                          <span className="text-blue-400 font-medium">Jan 2023 - Present</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-300">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0h4M9 7h6m-6 4h6m-6 4h6"
                            ></path>
                          </svg>
                          <span className="font-medium">Tech Solutions Inc</span>
                          <span className="text-gray-500">•</span>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                            ></path>
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                            ></path>
                          </svg>
                          <span>Remote</span>
                        </div>
                      </div>
                      <p className="text-gray-300 mb-6 leading-relaxed">
                        Architected enterprise-scale, CMS-driven reusable pagebuilder blocks with dynamic
                        configurability using Sanity and Contentful, enabling non-technical teams to manage
                        content across 60+ production websites. Designed custom schemas and optimized GROQ
                        queries, resulting in 40% faster content delivery.
                      </p>
                      <div className="mb-6">
                        <ul className="space-y-2">
                          <li className="flex items-start gap-3 text-gray-300">
                            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span>
                              Delivered high-performance web applications using Next.js, React, and Tailwind
                              CSS
                            </span>
                          </li>
                          <li className="flex items-start gap-3 text-gray-300">
                            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span>
                              Implemented TypeScript across full-stack codebases, reducing production
                              defects by 15%
                            </span>
                          </li>
                          <li className="flex items-start gap-3 text-gray-300">
                            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span>
                              Enhanced team productivity via a scalable Monorepo architecture (Turborepo)
                            </span>
                          </li>
                          <li className="flex items-start gap-3 text-gray-300">
                            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span>
                              Collaborated with cross-functional teams (Design, Product) to ship WCAG
                              2.1AA-compliant, user-centered interfaces using Agile methodologies
                            </span>
                          </li>
                        </ul>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-sm text-gray-300 hover:bg-white/20 transition-colors">
                          TypeScript
                        </span>
                        <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-sm text-gray-300 hover:bg-white/20 transition-colors">
                          Next.js
                        </span>
                        <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-sm text-gray-300 hover:bg-white/20 transition-colors">
                          React
                        </span>
                        <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-sm text-gray-300 hover:bg-white/20 transition-colors">
                          Tailwind CSS
                        </span>
                        <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-sm text-gray-300 hover:bg-white/20 transition-colors">
                          Sanity CMS
                        </span>
                        <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-sm text-gray-300 hover:bg-white/20 transition-colors">
                          Contentful
                        </span>
                        <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-sm text-gray-300 hover:bg-white/20 transition-colors">
                          Turborepo
                        </span>
                        <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-sm text-gray-300 hover:bg-white/20 transition-colors">
                          Agile
                        </span>
                        <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-sm text-gray-300 hover:bg-white/20 transition-colors">
                          Teamwork
                        </span>
                        <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-sm text-gray-300 hover:bg-white/20 transition-colors">
                          Research
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="relative flex items-start gap-8">
                    <div className="relative z-10 flex-shrink-0">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        </div>
                      </div>
                    </div>
                    <div className="flex-1 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
                      <div className="mb-6">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                          <h3 className="text-2xl font-bold text-white">Frontend Developer</h3>
                          <span className="text-blue-400 font-medium">Jun 2022 - Dec 2022</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-300">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0h4M9 7h6m-6 4h6m-6 4h6"
                            ></path>
                          </svg>
                          <span className="font-medium">Digital Innovations Ltd</span>
                          <span className="text-gray-500">•</span>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                            ></path>
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                            ></path>
                          </svg>
                          <span>Hybrid</span>
                        </div>
                      </div>
                      <p className="text-gray-300 mb-6 leading-relaxed">
                        Implemented TypeScript across full-stack codebases, reducing production defects by
                        15% and establishing Type-safe development standards for enhanced code quality and
                        maintainability.
                      </p>
                      <div className="mb-6">
                        <ul className="space-y-2">
                          <li className="flex items-start gap-3 text-gray-300">
                            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span>
                              Optimized performance and SEO by implementing lazy loading, strategic code
                              splitting
                            </span>
                          </li>
                          <li className="flex items-start gap-3 text-gray-300">
                            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span>
                              Adhering to SEO best practices, resulting in higher search rankings and better
                              UX metrics
                            </span>
                          </li>
                          <li className="flex items-start gap-3 text-gray-300">
                            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span>
                              Enhanced team productivity via a scalable Monorepo architecture (Turborepo)
                            </span>
                          </li>
                          <li className="flex items-start gap-3 text-gray-300">
                            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span>
                              Collaborated with cross-functional teams using Figma, Vencal AI SDK, Teamwork
                            </span>
                          </li>
                        </ul>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-sm text-gray-300 hover:bg-white/20 transition-colors">
                          Figma
                        </span>
                        <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-sm text-gray-300 hover:bg-white/20 transition-colors">
                          Vencal AI SDK
                        </span>
                        <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-sm text-gray-300 hover:bg-white/20 transition-colors">
                          Teamwork
                        </span>
                        <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-sm text-gray-300 hover:bg-white/20 transition-colors">
                          Research
                        </span>
                        <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-sm text-gray-300 hover:bg-white/20 transition-colors">
                          Problem-solving
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section id="contact" className="py-20 relative">
            <div className="max-w-6xl mx-auto px-6">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  Let&#x27;s <span className="text-blue-400">Connect</span>
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  Ready to bring your ideas to life? Let&#x27;s discuss your next project and create
                  something amazing together.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div>
                    <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>
                    <p className="text-gray-300 text-lg leading-relaxed mb-8">
                      I&#x27;m always open to discussing new opportunities, interesting projects, or just
                      having a chat about technology and development.
                    </p>
                  </div>
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                        <span className="text-xl">📧</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">Email</h4>
                        <Link
                          href="mailto:pavandeepkumarmlk@gmail.com"
                          className="text-gray-300 hover:text-blue-400 transition-colors"
                        >
                          pavandeepkumarmlk@gmail.com
                        </Link>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                        <span className="text-xl">📱</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">Phone</h4>
                        <Link
                          href="tel:9798949232"
                          className="text-gray-300 hover:text-blue-400 transition-colors"
                        >
                          +91 9798949232
                        </Link>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                        <span className="text-xl">💼</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">LinkedIn</h4>
                        <Link
                          href="https://www.linkedin.com/in/pavandeepkumar/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-300 hover:text-blue-400 transition-colors"
                        >
                          linkedin.com/in/pavandeepkumar
                        </Link>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                        <span className="text-xl">🐙</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">GitHub</h4>
                        <Link
                          href="https://github.com/pavandeepkumar"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-300 hover:text-blue-400 transition-colors"
                        >
                          github.com/pavandeepkumar
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-900/50 rounded-2xl p-8 backdrop-blur-sm border border-white/10">
                  <EmailDraft className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Your name"
                        name="name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="your.email@example.com"
                        name="email"
                      />
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows="5"
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                        placeholder="Tell me about your project..."
                      ></textarea>
                    </div>
                    <button
                      data-slot="button"
                      className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*=&#x27;size-&#x27;])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive shadow-xs h-9 px-4 has-[&gt;svg]:px-3 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg"
                      type="submit"
                    >
                      Open email app
                    </button>
                  </EmailDraft>
                </div>
              </div>
            </div>
          </section>
          <footer className="py-12 border-t border-gray-800">
            <div className="max-w-6xl mx-auto px-6">
              <div className="flex flex-col md:flex-row justify-between items-center">
                <div className="mb-4 md:mb-0">
                  <div className="text-2xl font-bold mb-2">
                    <span className="text-white">&lt;</span>
                    <span className="text-blue-400">Dev</span>
                    <span className="text-white">/&gt;</span>
                  </div>
                  <p className="text-gray-400">Building the future, one line of code at a time.</p>
                </div>
                <div className="flex items-center space-x-6">
                  <Link
                    href="https://github.com/pavandeepkumar"
                    className="text-gray-400 hover:text-white transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </Link>
                  <Link
                    href="https://linkedin.com/in/pavandeepkumar"
                    className="text-gray-400 hover:text-white transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </Link>
                  <Link
                    href="mailto:pavandeepkumarmlk@gmail.com"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Email
                  </Link>
                </div>
              </div>
              <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
                <p>© 2024 Pavandeep Kumar. All rights reserved.</p>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  )
}
