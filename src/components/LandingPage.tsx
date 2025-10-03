// import React, { useState } from 'react';
// import { 
//   ArrowRight, 
//   Play, 
//   Star, 
//   Users, 
//   Award, 
//   TrendingUp, 
//   CheckCircle, 
//   Clock, 
//   DollarSign,
//   BarChart3,
//   Zap,
//   Shield,
//   Target,
//   Quote,
//   ChevronRight,
//   Menu,
//   X
// } from 'lucide-react';

// interface LandingPageProps {
//   onNavigate: (page: 'login' | 'register' | 'dashboard') => void;
// }

// const goToApp2 = () => {
//     window.location.href = "http://localhost:5173/login"; // App 2 route
//   };

// const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

//   return (
//     <div className="min-h-screen bg-white">
//       {/* Announcement Bar */}
//       <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center py-3 px-5 text-sm font-medium">
//         Sign up now for our Annual Plan: Pay for 12 months and enjoy the 13th month on us!
//       </div>

//       {/* Navigation */}
//       <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 backdrop-blur-md bg-white/95">
//         <div className="max-w-7xl mx-auto px-6 py-4">
//           <div className="flex justify-between items-center">
//             {/* Logo */}
//             <div className="flex items-center space-x-2">
//             <div className="text-2xl font-bold">
//             {/* <span className="text-emerald-500">BE</span>
//             <span className="text-gray-800">AM</span> */}
//             <img src="neev.avif" alt="Logo" width={200} height={200}  />

//             </div>
//             </div>

//             {/* Desktop Navigation */}
//             <div className="hidden lg:flex items-center space-x-8">
//               <a href="#features" className="text-gray-600 hover:text-gray-900 transition-colors">Who we serve</a>
//               <a href="#customers" className="text-gray-600 hover:text-gray-900 transition-colors">Customers</a>
//               <a href="#partners" className="text-gray-600 hover:text-gray-900 transition-colors">Partners</a>
//               <a href="#academy" className="text-gray-600 hover:text-gray-900 transition-colors flex items-center">
//                 Neev AI Academy <span className="ml-2 bg-indigo-600 text-white px-2 py-1 rounded-full text-xs">NEW</span>
//               </a>
//               <a href="#resources" className="text-gray-600 hover:text-gray-900 transition-colors">Resources</a>
//               <a href="#pricing" className="text-gray-600 hover:text-gray-900 transition-colors">Pricing</a>
//             </div>

//             {/* Desktop CTA */}
//             <div className="hidden lg:flex items-center space-x-4">
//               <button
//                 onClick={() => onNavigate('register')}
//                 className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
//               >
//                 Book a demo
//               </button>
//               {/* <button
//                 onClick={() => onNavigate('login')}
//                 className="text-gray-600 hover:text-gray-900 font-medium"
//               >
//                 Log in
//               </button> */}
//               <button onClick={goToApp2} className="text-gray-600 hover:text-gray-900 font-medium">
//                 Log in
//               </button>
//               <a href="#contact" className="text-indigo-600 hover:text-indigo-700 font-medium">Call us</a>
//             </div>

//             {/* Mobile Menu Button */}
//             <button 
//               onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//               className="lg:hidden p-2"
//             >
//               {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//             </button>
//           </div>

//           {/* Mobile Menu */}
//           {mobileMenuOpen && (
//             <div className="lg:hidden mt-4 pb-4 border-t border-gray-100">
//               <div className="flex flex-col space-y-4 mt-4">
//                 <a href="#features" className="text-gray-600 hover:text-gray-900">Who we serve</a>
//                 <a href="#customers" className="text-gray-600 hover:text-gray-900">Customers</a>
//                 <a href="#partners" className="text-gray-600 hover:text-gray-900">Partners</a>
//                 <a href="#resources" className="text-gray-600 hover:text-gray-900">Resources</a>
//                 <a href="#pricing" className="text-gray-600 hover:text-gray-900">Pricing</a>
//                 <div className="flex flex-col space-y-2 pt-4 border-t border-gray-100">
//                   <button
//                     onClick={() => onNavigate('register')}
//                     className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium"
//                   >
//                     Book a demo
//                   </button>
//                   <button
//                     onClick={() => onNavigate('login')}
//                     className="text-gray-600 text-left"
//                   >
//                     Log in
//                   </button>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <section className="py-20 lg:py-32 bg-gradient-to-br from-blue-50 to-indigo-100 relative overflow-hidden">
//         {/* Background Elements */}
//         <div className="absolute inset-0 overflow-hidden pointer-events-none">
//           <div className="absolute w-96 h-96 bg-indigo-300/20 rounded-full -top-48 -left-48 blur-3xl"></div>
//           <div className="absolute w-96 h-96 bg-purple-300/20 rounded-full -bottom-48 -right-48 blur-3xl"></div>
//         </div>

//         <div className="max-w-7xl mx-auto px-6 relative z-10">
//           <div className="text-center mb-16">
//             <div className="text-lg text-gray-600 mb-8 font-medium">
//               Takeoff Software for Construction Estimators
//             </div>
            
//             <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 mb-10 leading-tight">
//               Your Current Takeoff Software is<br/>
//               Costing you <span className="text-indigo-600">Time</span> and <span className="text-blue-500">Money</span>.
//             </h1>

//             <p className="text-xl text-gray-600 leading-relaxed max-w-4xl mx-auto mb-12">
//               Neev AI - the ONLY AI-based construction takeoff software that saves 90% time & boosts bids 2X, 
//               with integrated bid tracking & GPT for quick plan-related answers.
//             </p>

//             <div className="flex flex-col sm:flex-row gap-5 justify-center mb-16">
//               <button
//                 onClick={() => onNavigate('register')}
//                 className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 hover:transform hover:-translate-y-1 hover:shadow-xl flex items-center justify-center group"
//               >
//                 Book a Demo
//                 <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
//               </button>
              
//               <button
//                 onClick={() => onNavigate('login')}
//                 className="bg-white/80 hover:bg-white text-indigo-600 px-8 py-4 rounded-xl border-2 border-gray-200 hover:border-indigo-600 font-semibold text-lg transition-all duration-200 hover:transform hover:-translate-y-1"
//               >
//                 Free Guided Tour
//               </button>
//             </div>

//             {/* Awards/Trust Indicators */}
//             <div className="flex flex-wrap justify-center items-center gap-8">
//               {[
//                 { icon: Star, color: 'text-yellow-500', label: '4.9/5 Rating' },
//                 { icon: Award, color: 'text-blue-500', label: 'Industry Leader' },
//                 { icon: Users, color: 'text-green-500', label: '10K+ Users' },
//                 { icon: Shield, color: 'text-purple-500', label: 'Enterprise Ready' }
//               ].map((item, index) => (
//                 <div key={index} className="flex items-center space-x-2 text-gray-600">
//                   <item.icon className={`w-5 h-5 ${item.color}`} />
//                   <span className="text-sm font-medium">{item.label}</span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Stats Section */}
//       <section className="py-16 bg-white">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
//             {[
//               { number: '90%', label: 'Time Saved', icon: Clock },
//               { number: '2x', label: 'Bid Success Rate', icon: TrendingUp },
//               { number: '500+', label: 'Projects Completed', icon: CheckCircle },
//               { number: '$2M+', label: 'Cost Savings', icon: DollarSign }
//             ].map((stat, index) => (
//               <div key={index} className="text-center group">
//                 <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-xl mb-4 group-hover:bg-indigo-200 transition-colors">
//                   <stat.icon className="w-6 h-6 text-indigo-600" />
//                 </div>
//                 <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
//                 <div className="text-gray-600">{stat.label}</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section id="features" className="py-20 bg-gray-50">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
//               Why Construction Teams Choose Neev AI
//             </h2>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               Our AI-powered platform transforms how construction teams handle takeoffs, 
//               bid management, and project planning with unprecedented speed and accuracy.
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {[
//               {
//                 icon: Zap,
//                 title: 'AI-Powered Takeoffs',
//                 description: 'Advanced machine learning automatically analyzes construction plans and generates accurate material lists in minutes, not hours.'
//               },
//               {
//                 icon: BarChart3,
//                 title: 'Real-Time Analytics',
//                 description: 'Get instant insights into project costs, timelines, and resource allocation with our comprehensive dashboard.'
//               },
//               {
//                 icon: Target,
//                 title: 'Precision Bidding',
//                 description: 'Increase bid accuracy by 95% with our intelligent estimation algorithms and historical data analysis.'
//               },
//               {
//                 icon: Users,
//                 title: 'Team Collaboration',
//                 description: 'Seamlessly collaborate with your team, subcontractors, and clients in one unified platform.'
//               },
//               {
//                 icon: Shield,
//                 title: 'Enterprise Security',
//                 description: 'Bank-level encryption and compliance with industry standards to keep your projects secure.'
//               },
//               {
//                 icon: CheckCircle,
//                 title: 'Quality Assurance',
//                 description: 'Built-in quality checks and validation ensure your takeoffs and estimates are always accurate.'
//               }
//             ].map((feature, index) => (
//               <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-200 group">
//                 <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-indigo-200 transition-colors">
//                   <feature.icon className="w-6 h-6 text-indigo-600" />
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
//                 <p className="text-gray-600 leading-relaxed">{feature.description}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* How It Works Section */}
//       <section className="py-20 bg-white">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
//               Simple. Fast. Accurate.
//             </h2>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               Get started with Neev AI in three simple steps and see immediate results.
//             </p>
//           </div>

//           <div className="grid md:grid-cols-3 gap-12">
//             {[
//               {
//                 step: '01',
//                 title: 'Upload Your Plans',
//                 description: 'Simply drag and drop your construction drawings, blueprints, or CAD files into our platform.',
//                 color: 'text-blue-500'
//               },
//               {
//                 step: '02',
//                 title: 'AI Analysis',
//                 description: 'Our advanced AI algorithms analyze your plans and automatically generate detailed takeoffs and material lists.',
//                 color: 'text-indigo-500'
//               },
//               {
//                 step: '03',
//                 title: 'Generate Results',
//                 description: 'Review, adjust, and export your accurate takeoffs and cost estimates in your preferred format.',
//                 color: 'text-purple-500'
//               }
//             ].map((step, index) => (
//               <div key={index} className="text-center relative">
//                 <div className={`text-6xl font-bold ${step.color} mb-6 opacity-20`}>
//                   {step.step}
//                 </div>
//                 <div className="absolute top-0 left-1/2 transform -translate-x-1/2">
//                   <div className={`w-12 h-12 ${step.color.replace('text-', 'bg-').replace('-500', '-100')} rounded-xl flex items-center justify-center mb-6`}>
//                     <span className={`text-2xl font-bold ${step.color}`}>{step.step}</span>
//                   </div>
//                 </div>
//                 <div className="pt-8">
//                   <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>
//                   <p className="text-gray-600 leading-relaxed">{step.description}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Testimonials Section */}
//       <section id="customers" className="py-20 bg-gray-50">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
//               Trusted by Industry Leaders
//             </h2>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               See what construction professionals are saying about Neev AI.
//             </p>
//           </div>

//           <div className="grid md:grid-cols-3 gap-8">
//             {[
//               {
//                 quote: "Neev AI has transformed our estimation process. We've reduced takeoff time by 85% and our bid accuracy has never been better.",
//                 author: "Sarah Johnson",
//                 role: "Senior Estimator",
//                 company: "BuildTech Solutions"
//               },
//               {
//                 quote: "The AI-powered analysis is incredibly accurate. It's like having a team of expert estimators working 24/7.",
//                 author: "Mike Rodriguez",
//                 role: "Project Manager", 
//                 company: "Metro Construction"
//               },
//               {
//                 quote: "We've won 40% more bids since switching to Neev AI. The precision and speed are game-changing.",
//                 author: "Jennifer Chen",
//                 role: "CEO",
//                 company: "Apex Builders"
//               }
//             ].map((testimonial, index) => (
//               <div key={index} className="bg-white p-8 rounded-2xl shadow-sm">
//                 <Quote className="w-8 h-8 text-indigo-500 mb-6" />
//                 <p className="text-gray-700 mb-6 italic leading-relaxed">"{testimonial.quote}"</p>
//                 <div className="flex items-center">
//                   <div className="w-12 h-12 bg-gray-300 rounded-full mr-4"></div>
//                   <div>
//                     <div className="font-semibold text-gray-900">{testimonial.author}</div>
//                     <div className="text-sm text-gray-600">{testimonial.role}, {testimonial.company}</div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Pricing Section */}
//       <section id="pricing" className="py-20 bg-white">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
//               Simple, Transparent Pricing
//             </h2>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               Choose the plan that fits your team's needs. Start free, upgrade anytime.
//             </p>
//           </div>

//           <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
//             {[
//               {
//                 name: 'Starter',
//                 price: 'Free',
//                 period: '',
//                 features: ['5 projects per month', 'Basic takeoff tools', 'Email support', 'Standard templates'],
//                 cta: 'Get Started',
//                 popular: false
//               },
//               {
//                 name: 'Professional',
//                 price: '$99',
//                 period: '/month',
//                 features: ['Unlimited projects', 'AI-powered takeoffs', 'Advanced analytics', 'Priority support', 'Custom templates', 'Team collaboration'],
//                 cta: 'Start Free Trial',
//                 popular: true
//               },
//               {
//                 name: 'Enterprise',
//                 price: 'Custom',
//                 period: '',
//                 features: ['Everything in Professional', 'Custom integrations', 'Dedicated support', 'Advanced security', 'Training & onboarding', 'SLA guarantee'],
//                 cta: 'Contact Sales',
//                 popular: false
//               }
//             ].map((plan, index) => (
//               <div key={index} className={`relative bg-white rounded-2xl border-2 p-8 ${plan.popular ? 'border-indigo-500 shadow-lg' : 'border-gray-200 shadow-sm'}`}>
//                 {plan.popular && (
//                   <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
//                     <span className="bg-indigo-500 text-white px-4 py-2 rounded-full text-sm font-medium">Most Popular</span>
//                   </div>
//                 )}
                
//                 <div className="text-center mb-8">
//                   <h3 className="text-2xl font-bold text-gray-900 mb-4">{plan.name}</h3>
//                   <div className="mb-4">
//                     <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
//                     <span className="text-gray-600">{plan.period}</span>
//                   </div>
//                 </div>

//                 <ul className="space-y-4 mb-8">
//                   {plan.features.map((feature, featureIndex) => (
//                     <li key={featureIndex} className="flex items-center">
//                       <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
//                       <span className="text-gray-700">{feature}</span>
//                     </li>
//                   ))}
//                 </ul>

//                 <button
//                   onClick={() => onNavigate(plan.name === 'Enterprise' ? 'login' : 'register')}
//                   className={`w-full py-3 px-6 rounded-lg font-medium transition-colors ${
//                     plan.popular 
//                       ? 'bg-indigo-600 hover:bg-indigo-700 text-white' 
//                       : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
//                   }`}
//                 >
//                   {plan.cta}
//                 </button>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* FAQ Section */}
//       <section className="py-20 bg-gray-50">
//         <div className="max-w-4xl mx-auto px-6">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
//               Frequently Asked Questions
//             </h2>
//           </div>

//           <div className="space-y-8">
//             {[
//               {
//                 question: "How accurate are the AI-generated takeoffs?",
//                 answer: "Our AI achieves 95%+ accuracy rates, which is significantly higher than manual takeoffs. The system continuously learns from corrections and improves over time."
//               },
//               {
//                 question: "What file formats do you support?",
//                 answer: "We support all major formats including PDF, DWG, DXF, PNG, JPG, and more. Our AI can analyze both digital CAD files and scanned paper drawings."
//               },
//               {
//                 question: "How long does it take to process a takeoff?",
//                 answer: "Most takeoffs are completed within 5-15 minutes, depending on the complexity of the project. This represents a 90% time savings compared to manual methods."
//               },
//               {
//                 question: "Can I integrate with my existing software?",
//                 answer: "Yes! We offer integrations with popular construction software including Procore, PlanGrid, Buildertrend, and many others. Custom integrations are available for Enterprise customers."
//               },
//               {
//                 question: "Is my data secure?",
//                 answer: "Absolutely. We use bank-level encryption, regular security audits, and comply with industry standards. Your project data is always protected and never shared."
//               }
//             ].map((faq, index) => (
//               <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
//                 <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
//                 <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Final CTA Section */}
//       <section className="py-20 bg-indigo-600">
//         <div className="max-w-4xl mx-auto text-center px-6">
//           <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
//             Ready to Transform Your Takeoffs?
//           </h2>
//           <p className="text-xl text-indigo-100 mb-8 leading-relaxed">
//             Join thousands of construction professionals who trust Neev AI for faster, 
//             more accurate takeoffs and estimates.
//           </p>
          
//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <button
//               onClick={() => onNavigate('register')}
//               className="bg-white hover:bg-gray-100 text-indigo-600 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 flex items-center justify-center group"
//             >
//               Start Free Trial
//               <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
//             </button>
            
//             <button
//               onClick={() => onNavigate('login')}
//               className="border-2 border-white/30 hover:border-white/50 hover:bg-white/10 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 flex items-center justify-center"
//             >
//               <Play className="mr-2 w-5 h-5" />
//               Watch Demo
//             </button>
//           </div>

//           <div className="mt-12 text-indigo-200 text-sm">
//             No credit card required • Free 14-day trial • Cancel anytime
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="py-16 bg-gray-900">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="grid md:grid-cols-4 gap-8 mb-12">
//             {/* Company Info */}
//             <div className="md:col-span-1">
//               <div className="flex items-center space-x-2 mb-6">
//                 {/* <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
//                   <span className="text-gray-900 font-bold text-sm">B</span>
//                 </div> */}
//                 <span className="text-xl font-bold text-white">Neev AI</span>
//               </div>
//               <p className="text-gray-400 leading-relaxed mb-6">
//                 The most advanced AI-powered construction takeoff software, trusted by professionals worldwide.
//               </p>
//               <div className="flex space-x-4">
//                 <div className="w-8 h-8 bg-gray-800 rounded-full"></div>
//                 <div className="w-8 h-8 bg-gray-800 rounded-full"></div>
//                 <div className="w-8 h-8 bg-gray-800 rounded-full"></div>
//               </div>
//             </div>

//             {/* Product Links */}
//             <div>
//               <h4 className="text-white font-semibold mb-6">Product</h4>
//               <ul className="space-y-4">
//                 <li><a href="#features" className="text-gray-400 hover:text-white transition-colors">Features</a></li>
//                 <li><a href="#pricing" className="text-gray-400 hover:text-white transition-colors">Pricing</a></li>
//                 <li><a href="#integrations" className="text-gray-400 hover:text-white transition-colors">Integrations</a></li>
//                 <li><a href="#api" className="text-gray-400 hover:text-white transition-colors">API</a></li>
//               </ul>
//             </div>

//             {/* Company Links */}
//             <div>
//               <h4 className="text-white font-semibold mb-6">Company</h4>
//               <ul className="space-y-4">
//                 <li><a href="#about" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
//                 <li><a href="#careers" className="text-gray-400 hover:text-white transition-colors">Careers</a></li>
//                 <li><a href="#blog" className="text-gray-400 hover:text-white transition-colors">Blog</a></li>
//                 <li><a href="#press" className="text-gray-400 hover:text-white transition-colors">Press</a></li>
//               </ul>
//             </div>

//             {/* Support Links */}
//             <div>
//               <h4 className="text-white font-semibold mb-6">Support</h4>
//               <ul className="space-y-4">
//                 <li><a href="#help" className="text-gray-400 hover:text-white transition-colors">Help Center</a></li>
//                 <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">Contact Us</a></li>
//                 <li><a href="#status" className="text-gray-400 hover:text-white transition-colors">System Status</a></li>
//                 <li><a href="#security" className="text-gray-400 hover:text-white transition-colors">Security</a></li>
//               </ul>
//             </div>
//           </div>

//           <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
//             <div className="text-gray-400 text-sm mb-4 md:mb-0">
//               © 2024 Neev AI. All rights reserved.
//             </div>
//             <div className="flex space-x-6 text-sm">
//               <a href="#privacy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
//               <a href="#terms" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a>
//               <a href="#cookies" className="text-gray-400 hover:text-white transition-colors">Cookie Policy</a>
//             </div>
//           </div>
//         </div>
//       </footer>

//       {/* Chat Widget */}
//       <div className="fixed bottom-8 left-8 bg-indigo-600 text-white px-5 py-4 rounded-3xl shadow-xl hover:shadow-2xl cursor-pointer transition-all duration-200 hover:transform hover:-translate-y-1 max-w-xs z-50">
//         Hi there! What can I help you with today?
//       </div>
//     </div>
//   );
// };

// export default LandingPage;


import React, { useState } from 'react';
import { 
  ArrowRight, 
  Play, 
  Star, 
  Users, 
  Award, 
  TrendingUp, 
  CheckCircle, 
  Clock, 
  DollarSign,
  BarChart3,
  Zap,
  Shield,
  Target,
  Quote,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

interface LandingPageProps {
  onNavigate: (page: 'login' | 'register' | 'dashboard') => void;
}

const goToApp2 = () => {
    window.location.href = "http://localhost:5173/login"; // App 2 route
  };

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Announcement Bar - NeevIQ Style */}
      <div className="bg-black text-white text-center py-3 px-5 text-sm font-medium">
        Sign up now for our Annual Plan: Pay for 12 months and enjoy the 13th month on us!
      </div>

      {/* Navigation - NeevIQ Style */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 backdrop-blur-md bg-white/95">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            {/* Logo - NeevIQ Style */}
            <div className="flex items-center space-x-2">
              <div className="text-2xl font-bold">
                <img src="neev.avif" alt="Logo" width={200} height={200}  />
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              <a href="#features" className="text-gray-800 hover:text-black transition-colors font-medium">Who we serve</a>
              <a href="#customers" className="text-gray-800 hover:text-black transition-colors font-medium">Customers</a>
              <a href="#partners" className="text-gray-800 hover:text-black transition-colors font-medium">Partners</a>
              <a href="#academy" className="text-gray-800 hover:text-black transition-colors flex items-center font-medium">
                Neev AI Academy <span className="ml-2 bg-black text-white px-2 py-1 rounded-full text-xs">NEW</span>
              </a>
              <a href="#resources" className="text-gray-800 hover:text-black transition-colors font-medium">Resources</a>
              <a href="#pricing" className="text-gray-800 hover:text-black transition-colors font-medium">Pricing</a>
            </div>

            {/* Desktop CTA - NeevIQ Style */}
            <div className="hidden lg:flex items-center space-x-4">
              <button
                onClick={() => onNavigate('register')}
                className="bg-black hover:bg-gray-800 text-white px-6 py-2 rounded font-medium transition-colors"
              >
                Book a demo
              </button>
              <button onClick={goToApp2} className="text-gray-800 hover:text-black font-medium">
                Log in
              </button>
              <a href="#contact" className="text-gray-800 hover:text-black font-medium">Call us</a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-4 pb-4 border-t border-gray-100">
              <div className="flex flex-col space-y-4 mt-4">
                <a href="#features" className="text-gray-800 hover:text-black font-medium">Who we serve</a>
                <a href="#customers" className="text-gray-800 hover:text-black font-medium">Customers</a>
                <a href="#partners" className="text-gray-800 hover:text-black font-medium">Partners</a>
                <a href="#resources" className="text-gray-800 hover:text-black font-medium">Resources</a>
                <a href="#pricing" className="text-gray-800 hover:text-black font-medium">Pricing</a>
                <div className="flex flex-col space-y-2 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => onNavigate('register')}
                    className="bg-black text-white px-4 py-2 rounded font-medium"
                  >
                    Book a demo
                  </button>
                  <button
                    onClick={() => onNavigate('login')}
                    className="text-gray-800 text-left"
                  >
                    Log in
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section - NeevIQ Layout Style */}
      <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-96 h-96 bg-gray-100 rounded-full -top-48 -left-48 blur-3xl opacity-30"></div>
          <div className="absolute w-96 h-96 bg-gray-200 rounded-full -bottom-48 -right-48 blur-3xl opacity-30"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <div className="text-lg text-gray-600 mb-8 font-medium">
              Takeoff Software for Construction Estimators
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold text-black mb-10 leading-tight">
              Your Current Takeoff Software is<br/>
              Costing you <span className="text-gray-600">Time</span> and <span className="text-gray-800">Money</span>.
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed max-w-4xl mx-auto mb-12">
              Neev AI - the ONLY AI-based construction takeoff software that saves 90% time & boosts bids 2X, 
              with integrated bid tracking & GPT for quick plan-related answers.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center mb-16">
              <button
                onClick={() => onNavigate('register')}
                className="bg-black hover:bg-gray-800 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 hover:transform hover:-translate-y-1 hover:shadow-xl flex items-center justify-center group"
              >
                Book a Demo
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={() => onNavigate('login')}
                className="bg-white hover:bg-gray-50 text-black px-8 py-4 rounded-xl border-2 border-gray-200 hover:border-gray-400 font-semibold text-lg transition-all duration-200 hover:transform hover:-translate-y-1"
              >
                Free Guided Tour
              </button>
            </div>

            {/* Awards/Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-8">
              {[
                { icon: Star, color: 'text-yellow-500', label: '4.9/5 Rating' },
                { icon: Award, color: 'text-gray-600', label: 'Industry Leader' },
                { icon: Users, color: 'text-green-500', label: '10K+ Users' },
                { icon: Shield, color: 'text-gray-700', label: 'Enterprise Ready' }
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-2 text-gray-600">
                  <item.icon className={`w-5 h-5 ${item.color}`} />
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - NeevIQ Style */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '90%', label: 'Time Saved', icon: Clock },
              { number: '2x', label: 'Bid Success Rate', icon: TrendingUp },
              { number: '500+', label: 'Projects Completed', icon: CheckCircle },
              { number: '$2M+', label: 'Cost Savings', icon: DollarSign }
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-white rounded-xl mb-4 group-hover:bg-gray-100 transition-colors shadow-sm">
                  <stat.icon className="w-6 h-6 text-gray-700" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-black mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section - NeevIQ Style */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-black mb-4">
              Why Construction Teams Choose Neev AI
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our AI-powered platform transforms how construction teams handle takeoffs, 
              bid management, and project planning with unprecedented speed and accuracy.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: 'AI-Powered Takeoffs',
                description: 'Advanced machine learning automatically analyzes construction plans and generates accurate material lists in minutes, not hours.'
              },
              {
                icon: BarChart3,
                title: 'Real-Time Analytics',
                description: 'Get instant insights into project costs, timelines, and resource allocation with our comprehensive dashboard.'
              },
              {
                icon: Target,
                title: 'Precision Bidding',
                description: 'Increase bid accuracy by 95% with our intelligent estimation algorithms and historical data analysis.'
              },
              {
                icon: Users,
                title: 'Team Collaboration',
                description: 'Seamlessly collaborate with your team, subcontractors, and clients in one unified platform.'
              },
              {
                icon: Shield,
                title: 'Enterprise Security',
                description: 'Bank-level encryption and compliance with industry standards to keep your projects secure.'
              },
              {
                icon: CheckCircle,
                title: 'Quality Assurance',
                description: 'Built-in quality checks and validation ensure your takeoffs and estimates are always accurate.'
              }
            ].map((feature, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 group">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 group-hover:bg-gray-100 transition-colors">
                  <feature.icon className="w-6 h-6 text-black" />
                </div>
                <h3 className="text-xl font-bold text-black mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section - NeevIQ Style */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-black mb-4">
              Simple. Fast. Accurate.
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get started with Neev AI in three simple steps and see immediate results.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                step: '01',
                title: 'Upload Your Plans',
                description: 'Simply drag and drop your construction drawings, blueprints, or CAD files into our platform.',
                color: 'text-gray-800'
              },
              {
                step: '02',
                title: 'AI Analysis',
                description: 'Our advanced AI algorithms analyze your plans and automatically generate detailed takeoffs and material lists.',
                color: 'text-black'
              },
              {
                step: '03',
                title: 'Generate Results',
                description: 'Review, adjust, and export your accurate takeoffs and cost estimates in your preferred format.',
                color: 'text-gray-700'
              }
            ].map((step, index) => (
              <div key={index} className="text-center relative">
                <div className={`text-6xl font-bold ${step.color} mb-6 opacity-20`}>
                  {step.step}
                </div>
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2">
                  <div className={`w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm`}>
                    <span className={`text-2xl font-bold ${step.color}`}>{step.step}</span>
                  </div>
                </div>
                <div className="pt-8">
                  <h3 className="text-2xl font-bold text-black mb-4">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section - NeevIQ Style */}
      <section id="customers" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-black mb-4">
              Trusted by Industry Leaders
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See what construction professionals are saying about Neev AI.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "Neev AI has transformed our estimation process. We've reduced takeoff time by 85% and our bid accuracy has never been better.",
                author: "Sarah Johnson",
                role: "Senior Estimator",
                company: "BuildTech Solutions"
              },
              {
                quote: "The AI-powered analysis is incredibly accurate. It's like having a team of expert estimators working 24/7.",
                author: "Mike Rodriguez",
                role: "Project Manager", 
                company: "Metro Construction"
              },
              {
                quote: "We've won 40% more bids since switching to Neev AI. The precision and speed are game-changing.",
                author: "Jennifer Chen",
                role: "CEO",
                company: "Apex Builders"
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-2xl shadow-sm">
                <Quote className="w-8 h-8 text-gray-600 mb-6" />
                <p className="text-gray-700 mb-6 italic leading-relaxed">"{testimonial.quote}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gray-300 rounded-full mr-4"></div>
                  <div>
                    <div className="font-semibold text-black">{testimonial.author}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}, {testimonial.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section - NeevIQ Style */}
      <section id="pricing" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-black mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the plan that fits your team's needs. Start free, upgrade anytime.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: 'Starter',
                price: 'Free',
                period: '',
                features: ['5 projects per month', 'Basic takeoff tools', 'Email support', 'Standard templates'],
                cta: 'Get Started',
                popular: false
              },
              {
                name: 'Professional',
                price: '$99',
                period: '/month',
                features: ['Unlimited projects', 'AI-powered takeoffs', 'Advanced analytics', 'Priority support', 'Custom templates', 'Team collaboration'],
                cta: 'Start Free Trial',
                popular: true
              },
              {
                name: 'Enterprise',
                price: 'Custom',
                period: '',
                features: ['Everything in Professional', 'Custom integrations', 'Dedicated support', 'Advanced security', 'Training & onboarding', 'SLA guarantee'],
                cta: 'Contact Sales',
                popular: false
              }
            ].map((plan, index) => (
              <div key={index} className={`relative bg-white rounded-2xl border-2 p-8 ${plan.popular ? 'border-black shadow-lg' : 'border-gray-200 shadow-sm'}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-black text-white px-4 py-2 rounded-full text-sm font-medium">Most Popular</span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-black mb-4">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-black">{plan.price}</span>
                    <span className="text-gray-600">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => onNavigate(plan.name === 'Enterprise' ? 'login' : 'register')}
                  className={`w-full py-3 px-6 rounded-lg font-medium transition-colors ${
                    plan.popular 
                      ? 'bg-black hover:bg-gray-800 text-white' 
                      : 'bg-gray-100 hover:bg-gray-200 text-black'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section - NeevIQ Style */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-black mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-8">
            {[
              {
                question: "How accurate are the AI-generated takeoffs?",
                answer: "Our AI achieves 95%+ accuracy rates, which is significantly higher than manual takeoffs. The system continuously learns from corrections and improves over time."
              },
              {
                question: "What file formats do you support?",
                answer: "We support all major formats including PDF, DWG, DXF, PNG, JPG, and more. Our AI can analyze both digital CAD files and scanned paper drawings."
              },
              {
                question: "How long does it take to process a takeoff?",
                answer: "Most takeoffs are completed within 5-15 minutes, depending on the complexity of the project. This represents a 90% time savings compared to manual methods."
              },
              {
                question: "Can I integrate with my existing software?",
                answer: "Yes! We offer integrations with popular construction software including Procore, PlanGrid, Buildertrend, and many others. Custom integrations are available for Enterprise customers."
              },
              {
                question: "Is my data secure?",
                answer: "Absolutely. We use bank-level encryption, regular security audits, and comply with industry standards. Your project data is always protected and never shared."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-black mb-3">{faq.question}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section - NeevIQ Style */}
      <section className="py-20 bg-black">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Takeoffs?
          </h2>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            Join thousands of construction professionals who trust Neev AI for faster, 
            more accurate takeoffs and estimates.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('register')}
              className="bg-white hover:bg-gray-100 text-black px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 flex items-center justify-center group"
            >
              Start Free Trial
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button
              onClick={() => onNavigate('login')}
              className="border-2 border-white/30 hover:border-white/50 hover:bg-white/10 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 flex items-center justify-center"
            >
              <Play className="mr-2 w-5 h-5" />
              Watch Demo
            </button>
          </div>

          <div className="mt-12 text-gray-400 text-sm">
            No credit card required • Free 14-day trial • Cancel anytime
          </div>
        </div>
      </section>

      {/* Footer - NeevIQ Style */}
      <footer className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* Company Info */}
            <div className="md:col-span-1">
              <span className="text-xl font-bold text-white">Neev AI</span>
              <p className="text-gray-400 leading-relaxed mb-6 mt-6">
                The most advanced AI-powered construction takeoff software, trusted by professionals worldwide.
              </p>
              <div className="flex space-x-4">
                <div className="w-8 h-8 bg-gray-800 rounded-full"></div>
                <div className="w-8 h-8 bg-gray-800 rounded-full"></div>
                <div className="w-8 h-8 bg-gray-800 rounded-full"></div>
              </div>
            </div>

            {/* Product Links */}
            <div>
              <h4 className="text-white font-semibold mb-6">Product</h4>
              <ul className="space-y-4">
                <li><a href="#features" className="text-gray-400 hover:text-white transition-colors">Features</a></li>
                <li><a href="#pricing" className="text-gray-400 hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#integrations" className="text-gray-400 hover:text-white transition-colors">Integrations</a></li>
                <li><a href="#api" className="text-gray-400 hover:text-white transition-colors">API</a></li>
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="text-white font-semibold mb-6">Company</h4>
              <ul className="space-y-4">
                <li><a href="#about" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
                <li><a href="#careers" className="text-gray-400 hover:text-white transition-colors">Careers</a></li>
                <li><a href="#blog" className="text-gray-400 hover:text-white transition-colors">Blog</a></li>
                <li><a href="#press" className="text-gray-400 hover:text-white transition-colors">Press</a></li>
              </ul>
            </div>

            {/* Support Links */}
            <div>
              <h4 className="text-white font-semibold mb-6">Support</h4>
              <ul className="space-y-4">
                <li><a href="#help" className="text-gray-400 hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#status" className="text-gray-400 hover:text-white transition-colors">System Status</a></li>
                <li><a href="#security" className="text-gray-400 hover:text-white transition-colors">Security</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Neev AI. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#privacy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#terms" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a>
              <a href="#cookies" className="text-gray-400 hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Chat Widget */}
      <div className="fixed bottom-8 left-8 bg-black text-white px-5 py-4 rounded-3xl shadow-xl hover:shadow-2xl cursor-pointer transition-all duration-200 hover:transform hover:-translate-y-1 max-w-xs z-50">
        Hi there! What can I help you with today?
      </div>
    </div>
  );
};

export default LandingPage;