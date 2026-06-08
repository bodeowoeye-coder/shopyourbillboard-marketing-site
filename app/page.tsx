import { Button } from "@/components/Button";
import { AudiencePanel } from "@/components/AudiencePanel";
import { FeatureCard } from "@/components/FeatureCard";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PillList } from "@/components/PillList";
import { SectionHeading } from "@/components/SectionHeading";
import {
  advertiserBenefits,
  advertiserFeatures,
  contact,
  agencyFeatures,
  differentiators,
  futureFeatures,
  industries,
  marketplaceFeatures,
  ownerFeatures,
  steps,
  trustSignals
} from "@/lib/content";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        <section className="bg-forest px-5 py-16 text-white md:px-12 lg:px-20">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <SectionHeading
              eyebrow="Trusted By Brands, Agencies & Media Owners"
              title="Smarter media buying decisions. Better inventory utilization."
              className="[&_h2]:text-white"
            />
            <PillList items={trustSignals} tone="dark" />
          </div>
        </section>

        <section className="px-5 py-20 md:px-12 lg:px-20 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <SectionHeading eyebrow="How It Works" title="Outdoor Advertising Made Simple" />
            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
              {steps.map((step, index) => (
                <FeatureCard key={step.title} {...step} index={index + 1} />
              ))}
            </div>
          </div>
        </section>

        <section id="advertisers" className="bg-white px-5 py-20 md:px-12 lg:px-20 lg:py-28">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <SectionHeading
              eyebrow="For Advertisers"
              title="Reach The Right Audience In The Right Location"
              body="ShopYourBillboard enables brands and advertisers to make smarter outdoor advertising decisions with faster planning, better transparency, and clearer campaign visibility."
            />
            <div className="space-y-8">
              <div>
                <h3 className="mb-4 text-sm font-extrabold uppercase tracking-normal text-ink">Platform Features</h3>
                <PillList items={advertiserFeatures} />
              </div>
              <div>
                <h3 className="mb-4 text-sm font-extrabold uppercase tracking-normal text-ink">Benefits</h3>
                <PillList items={advertiserBenefits} />
              </div>
            </div>
          </div>
        </section>

        <section className="px-5 py-20 md:px-12 lg:px-20">
          <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-2">
            <AudiencePanel
              id="agencies"
              eyebrow="For Media Agencies"
              title="Modern Media Buying Starts Here"
              body="Manage outdoor advertising campaigns more efficiently from planning to approvals, dashboards, and client reporting."
              items={agencyFeatures}
            />
            <AudiencePanel
              id="media-owners"
              eyebrow="For Billboard Owners"
              title="Turn Empty Inventory Into Revenue"
              body="List available billboard locations and connect directly with brands and agencies actively seeking advertising opportunities."
              items={ownerFeatures}
            />
          </div>
        </section>

        <section id="marketplace" className="bg-[#eef4f1] px-5 py-20 md:px-12 lg:px-20 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Marketplace Features"
              title="Everything You Need To Manage Outdoor Advertising"
            />
            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {marketplaceFeatures.map((feature) => (
                <FeatureCard key={feature.title} {...feature} />
              ))}
            </div>
          </div>
        </section>

        <section id="technology" className="bg-steel px-5 py-20 text-white md:px-12 lg:px-20 lg:py-28">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <SectionHeading
              eyebrow="Technology"
              title="Outdoor Advertising Meets Technology"
              body="ShopYourBillboard combines media intelligence, campaign planning, inventory management, and performance reporting within a single platform."
              className="[&_h2]:text-white [&_p:not(:first-child)]:text-white/75"
            />
            <PillList items={industries} tone="dark" />
          </div>
        </section>

        <section className="px-5 py-20 md:px-12 lg:px-20 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <SectionHeading eyebrow="Why ShopYourBillboard" title="One Marketplace. Unlimited Visibility." />
            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
              {differentiators.map((item) => (
                <FeatureCard key={item.title} {...item} />
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="bg-white px-5 py-20 md:px-12 lg:px-20 lg:py-28">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <SectionHeading
              eyebrow="Coming Soon"
              title="The Future of Outdoor Advertising"
              body="Upcoming intelligence tools will help teams plan, forecast, monitor, and measure outdoor campaigns with greater precision."
            />
            <PillList items={futureFeatures} />
          </div>
        </section>

        <section id="contact" className="bg-forest px-5 py-20 text-white md:px-12 lg:px-20 lg:py-28">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-start">
            <div>
              <p className="mb-3 text-xs font-extrabold uppercase tracking-normal text-gold">
                Ready To Launch Your Next Billboard Campaign?
              </p>
              <h2 className="text-3xl font-extrabold leading-tight md:text-5xl">
                Discover premium outdoor advertising opportunities across Nigeria.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/75 md:text-lg">
                Find the right location. Reach the right audience. Maximize your visibility.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href={`mailto:${contact.email}?subject=ShopYourBillboard%20Campaign%20Inquiry`}>
                  Get Started
                </Button>
                <Button href={`mailto:${contact.email}?subject=ShopYourBillboard%20Demo%20Request`} variant="secondary">
                  Book a Demo
                </Button>
              </div>
            </div>
            <aside className="rounded-lg border border-white/15 bg-white/10 p-6 backdrop-blur">
              <h3 className="text-2xl font-extrabold text-white">Contact Information</h3>
              <div className="mt-6 grid gap-3">
                {[
                  ["Company", contact.company],
                  ["Product", contact.product],
                  ["Email", contact.email],
                  ["Office Line", contact.office],
                  ["Mobile Line", contact.mobile],
                  ["Location", contact.location]
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg bg-white/10 p-4">
                    <div className="text-xs font-extrabold uppercase tracking-normal text-gold">{label}</div>
                    <div className="mt-1 font-bold text-white">{value}</div>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
