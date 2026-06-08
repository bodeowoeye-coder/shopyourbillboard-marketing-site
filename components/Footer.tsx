import { contact, navigation } from "@/lib/content";

export function Footer() {
  return (
    <footer className="bg-[#10171c] px-5 py-10 text-sm text-white/75 md:px-12 lg:px-20">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="font-extrabold text-white">ShopYourBillboard&trade;</div>
          <p className="mt-2 font-semibold text-gold">Find. Compare. Book. Advertise.</p>
          <p className="mt-4 max-w-xl leading-6">
            A product of {contact.company}. Built for outdoor advertising discovery,
            campaign planning, booking, monitoring, and marketplace intelligence.
          </p>
          <div className="mt-5 grid gap-2">
            <a className="hover:text-white" href={`mailto:${contact.email}`}>
              Email: {contact.email}
            </a>
            <a className="hover:text-white" href={`tel:${contact.office.replace(/\s/g, "")}`}>
              Office Line: {contact.office}
            </a>
            <a className="hover:text-white" href={`tel:${contact.mobile.replace(/\s/g, "")}`}>
              Mobile Line: {contact.mobile}
            </a>
            <span>{contact.location}</span>
          </div>
        </div>
        <nav className="grid grid-cols-2 gap-3 font-semibold sm:grid-cols-4 lg:grid-cols-2" aria-label="Footer navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-gold">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
