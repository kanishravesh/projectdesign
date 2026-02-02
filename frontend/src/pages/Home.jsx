
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Zap, Download } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-b from-blue-50 to-white dark:from-slate-900 dark:to-slate-950 flex flex-col items-center justify-center text-center p-6 transition-colors duration-300">
      
      <div className="max-w-3xl space-y-8 animate-fade-in">
        {/* Badge */}
       
        
        {/* Main Title */}
        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
          Turn your ideas into <br/>
          <span className="text-primary">System Diagrams</span>
        </h1>
        
        {/* Subtitle */}
        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Describe your project in plain English, and our AI will generate a professional architecture diagram, tech stack, and documentation instantly.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Link 
            to="/register" 
            className="btn-primary text-lg px-8 py-3 flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 dark:shadow-blue-900/40"
          >
            Start Building Free <ArrowRight size={20} />
          </Link>
          <Link 
            to="/login" 
            className="px-8 py-3 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-lg font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
          >
            Existing User
          </Link>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 max-w-5xl text-left w-full">
        <FeatureCard 
          icon={<Zap className="text-amber-500" />} 
          title="Instant Generation" 
          desc="From idea to diagram in less than 5 seconds using Gemini AI."
        />
        <FeatureCard 
          icon={<Layers className="text-blue-500" />} 
          title="Modern Tech Stacks" 
          desc="Get recommendations for the latest frameworks like React, AWS, and Docker."
        />
        <FeatureCard 
          icon={<Download className="text-green-500" />} 
          title="Export Ready" 
          desc="Download your diagrams and include them in your project documentation."
        />
      </div>
    </div>
  );
}


function FeatureCard({ icon, title, desc }) {
  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md dark:hover:bg-slate-800/50 transition-all duration-300">
      <div className="h-10 w-10 bg-slate-50 dark:bg-slate-800 rounded-lg flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="font-bold text-slate-900 dark:text-white mb-2">{title}</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{desc}</p>
    </div>
  );
}