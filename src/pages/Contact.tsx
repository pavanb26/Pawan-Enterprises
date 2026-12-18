import { useState, type ChangeEvent, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { site, telLink, whatsappLink } from "@/data/site";
import { usePageTitle } from "@/hooks/use-page-title";
import { supabase } from "@/lib/supabase";

const emptyForm = { name: "", phone: "", email: "", subject: "", message: "" };

const mapUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4137.585163009822!2d77.19695519489974!3d18.37916135524361!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bce550007caae9d%3A0xd6093b54d2727bc9!2sSagar%20biradar%20farm%20house!5e0!3m2!1sen!2sin!4v1774439482306!5m2!1sen!2sin";

const ContactPage = () => {
  usePageTitle("Contact");
  const [form, setForm] = useState(emptyForm);
  const [sentLink, setSentLink] = useState("");

  const update = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: name === "phone" ? value.replace(/\D/g, "") : value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const text = [
      `Hi, I am ${form.name}`,
      `Phone: ${form.phone}`,
      form.email && `Email: ${form.email}`,
      `Subject: ${form.subject}`,
      `Message: ${form.message}`,
    ]
      .filter(Boolean)
      .join("\n");
    const link = whatsappLink(text);

    // Open WhatsApp first: after an await, browsers treat the new tab as a pop-up and block it.
    window.open(link, "_blank", "noopener");
    setSentLink(link);

    supabase
      ?.from("contacts")
      .insert([form])
      .then(({ error }) => {
        if (error) console.error("Enquiry was not saved:", error.message);
      });

    setForm(emptyForm);
  };

  const details = [
    { label: "Phone", value: site.phoneDisplay, href: telLink },
    { label: "Second number", value: site.phone2Display, href: `tel:${site.phone2}` },
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "Address", value: site.address },
    { label: "Open", value: site.hours },
  ];

  return (
    <div className="container py-12 md:py-16">
      <h1>Contact us</h1>

      <div className="mt-10 grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
        <form onSubmit={handleSubmit} className="panel space-y-5 rounded-3xl p-6 md:p-9">
          <p className="text-lg text-muted-foreground">
            Tell us the product, the quantity and where the site is. This opens WhatsApp with your
            message filled in, ready to send.
          </p>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="font-semibold">
                Full name
              </label>
              <input
                id="name"
                name="name"
                autoComplete="name"
                required
                className="field"
                value={form.name}
                onChange={update}
              />
            </div>
            <div>
              <label htmlFor="phone" className="font-semibold">
                Mobile number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                required
                maxLength={10}
                pattern="[0-9]{10}"
                title="Enter a 10-digit mobile number"
                placeholder="10 digits"
                className="field"
                value={form.phone}
                onChange={update}
              />
            </div>
          </div>
          <div>
            <label htmlFor="email" className="font-semibold">
              Email <span className="font-normal text-muted-foreground">(optional)</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              className="field"
              value={form.email}
              onChange={update}
            />
          </div>
          <div>
            <label htmlFor="subject" className="font-semibold">
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              required
              placeholder="Bulk order, price, product question"
              className="field"
              value={form.subject}
              onChange={update}
            />
          </div>
          <div>
            <label htmlFor="message" className="font-semibold">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder="20 bags of wall putty, delivered to Udgir"
              className="field"
              value={form.message}
              onChange={update}
            />
          </div>
          <button type="submit" className="btn btn-primary w-full sm:w-auto">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Continue in WhatsApp
          </button>
          <p role="status">
            {sentLink && (
              <span className="block rounded-xl border border-primary bg-background p-4">
                Your message is ready in WhatsApp. Press send there to finish. If WhatsApp didn't
                open,{" "}
                <a href={sentLink} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
                  open it here
                </a>
                .
              </span>
            )}
          </p>
        </form>

        <div>
          <dl className="border-t">
            {details.map((d) => (
              <div key={d.label} className="border-b py-4">
                <dt className="text-muted-foreground">{d.label}</dt>
                <dd className="font-semibold leading-snug">
                  {d.href ? (
                    <a
                      href={d.href}
                      className="break-words underline-offset-4 hover:text-primary hover:underline"
                    >
                      {d.value}
                    </a>
                  ) : (
                    d.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <iframe
            src={mapUrl}
            title="Map of our location near Udgir"
            className="mt-6 h-72 w-full rounded-2xl border-0 bg-card"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
