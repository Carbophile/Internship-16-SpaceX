import { Link } from "react-router-dom";
import { Rocket, ArrowLeft } from "lucide-react";

export const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
      <div className="relative mb-8">
        <Rocket className="w-24 h-24 text-slate-200 dark:text-slate-800 animate-bounce" />
        <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
          <span className="text-4xl font-black text-brand">404</span>
        </div>
      </div>
      
      <h1 className="text-4xl font-black mb-4 tracking-tight">MISSION ABORTED</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-md mx-auto">
        The coordinates you provided do not match any known objects in our planetary database.
      </p>

      <Link
        to="/"
        className="inline-flex items-center gap-2 px-8 py-3 bg-brand text-white font-bold rounded-xl hover:bg-cyan-600 transition-colors shadow-lg shadow-brand/20"
      >
        <ArrowLeft className="w-5 h-5" />
        Return to Mission Control
      </Link>
    </div>
  );
};
