import { Droplet } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-12 text-center md:text-left">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <a href="#" className="flex items-center justify-center md:justify-start gap-2 mb-4">
            <div className="bg-brand-500 p-1.5 rounded-lg text-white">
              <Droplet size={20} />
            </div>
            <span className="font-bold text-xl tracking-tight text-white">Aqua Earth</span>
          </a>
          <p className="max-w-sm mx-auto md:mx-0 text-sm leading-relaxed mb-6">
             Pune's trusted premium water delivery service. Hydration made simple, honest, and reliable.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#products" className="hover:text-brand-400 transition-colors">Products</a></li>
            <li><a href="#delivery" className="hover:text-brand-400 transition-colors">Delivery Options</a></li>
            <li><a href="#pricing" className="hover:text-brand-400 transition-colors">Pricing</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>Pune, Maharashtra</li>
            <li>contact@aquaflowpune.com</li>
            <li>+91 7821069749</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-slate-800 text-sm text-center">
        &copy; {new Date().getFullYear()} Aqua Earth Pune. All rights reserved.
      </div>
    </footer>
  );
}
