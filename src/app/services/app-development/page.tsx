import type { Metadata } from "next";
import { CheckCircle2, Smartphone } from "lucide-react";
import { ServicePageShell } from "@/components/services/ServicePageShell";
import { Smartphone3DMockup } from "@/components/services/InteractiveServiceWidgets";
import { APP_DEV_SERVICES } from "@/data/services-detail";

export const metadata: Metadata = {
  title: "App Development",
  description:
    "Android, iOS, Flutter, React Native, enterprise, e-commerce, healthcare, and AI-powered mobile application development, API integration, QA, and App Store deployment.",
};

export default function AppDevelopmentPage() {
  return (
    <ServicePageShell
      eyebrow="Engineering • Mobile"
      title="App"
      highlight="Development."
      description="Native and cross-platform mobile applications engineered for smooth gestures, reliable offline/online sync, clean API orchestration, and confident App Store and Play Store releases."
      image="/images/real-mobile.jpg"
      route="/services/app-development"
      serviceNameForForm="App Development"
    >
      <section className="bg-[#0D0D0D] py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <Smartphone3DMockup />
            </div>

            <div className="lg:col-span-7 space-y-5">
              {APP_DEV_SERVICES.map((bucket) => (
                <div
                  key={bucket.group}
                  className="rounded-2xl border border-white/10 bg-[#121212] p-6"
                >
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FFDA00]">
                    <Smartphone className="h-4 w-4" />
                    {bucket.group}
                  </div>
                  <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {bucket.items.map((item) => (
                      <div key={item} className="flex items-start gap-2.5 text-sm text-[#DDDDDD]">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FFDA00] mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </ServicePageShell>
  );
}
