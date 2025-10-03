import { NavigationMenuDemo } from "@/components/navigation/page";
import { SeparatorDemo } from "../components/separator/page";
import { CardDemo } from "../components/cards/card1";
import { CardDemo2 } from "../components/cards/card2";
import { CardDemo3 } from "../components/cards/card3";
import { CardDemo4 } from "../components/cards/card4";
import { AvatarDemo } from "../components/avatar/page"
import { Hero3 } from "@/components/blocks/Hero";
import Testimonial06 from "@/components/blocks/testimonial-06/testimonial-06";
import Component from "@/components/navbar/page";
import Footer05Page from "@/components/footer-05/footer-05";
import Contact01Page from "@/components/contact-01/contact-01";
export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Component /> {/* navbar */}

      <main className="flex-1">
        <div className="container mx-auto">
          <Hero3 />
        </div>

        <section className="w-full py-10 container mx-auto mt-10">
          <div className="flex flex-col px-4 ">
            <SeparatorDemo />
          </div>

          <div className="flex justify-center">
            <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 justify-items-center md:justify-items-stretch">
              <CardDemo />
              <CardDemo2 />
              <CardDemo3 />
              <CardDemo4 />
            </div>
          </div>

          <Testimonial06 />
        </section>
        <Contact01Page />
      </main>

      <Footer05Page />
    </div>
  );
}
