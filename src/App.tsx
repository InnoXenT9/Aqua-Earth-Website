/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Products from './components/Products';
import Delivery from './components/Delivery';
import ServiceAreas from './components/ServiceAreas';
import WhyChooseUs from './components/WhyChooseUs';
import Payment from './components/Payment';
import BulkOrders from './components/BulkOrders';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen font-inter selection:bg-brand-200 selection:text-brand-900">
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <Products />
        <Delivery />
        <ServiceAreas />
        <WhyChooseUs />
        <Payment />
        <Pricing />
        <BulkOrders />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
