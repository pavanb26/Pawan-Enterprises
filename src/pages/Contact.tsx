import { useState } from "react";
import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { Clock } from "lucide-react";

const ContactPage = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Save to DB
    await supabase.from("contacts").insert([
      {
        name: form.name,
        phone: form.phone,
        email: form.email,
        subject: form.subject,
        message: form.message,
      },
    ]);

    // WhatsApp message
    const text = `Hi, I am ${form.name}
  Phone: ${form.phone}
  Email: ${form.email}
  Subject: ${form.subject}
  Message: ${form.message}`;

    window.open(
      `https://wa.me/918623900325?text=${encodeURIComponent(text)}`,
      "_blank"
    );

    setForm({
      name: "",
      phone: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="bg-gray-50 py-16 md:py-20">
      <div className="container">

        {/* Header */}
        <div className="max-w-xl">
          <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
            Contact Information
          </h1>
          <p className="mt-3 text-gray-500">
            Reach out to us through any of the following channels.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">

          {/* LEFT SIDE */}
          <div className="space-y-5">

            {/* Phone */}
            <div className="flex items-center gap-4 bg-white p-5 rounded-xl shadow-sm border">
              <Phone className="text-primary" />
              <div>
                <p className="text-xs text-gray-400">PHONE</p>
                <p className="font-medium text-gray-900">+91 8623900325</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4 bg-white p-5 rounded-xl shadow-sm border">
              <Mail className="text-blue-500" />
              <div>
                <p className="text-xs text-gray-400">EMAIL</p>
                <p className="font-medium text-gray-900">
                  customercare@pentorapaint.com
                </p>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-center gap-4 bg-white p-5 rounded-xl shadow-sm border">
              <MapPin className="text-red-500" />
              <div>
                <p className="text-xs text-gray-400">ADDRESS</p>
                <p className="font-medium text-gray-900">
                  Shirol Janapur Road, Janapur, Udgir, Maharashtra
                </p>
              </div>
            </div>

            {/* Business Hours */}
            <div className="flex items-center gap-4 bg-white p-5 rounded-xl shadow-sm border">
              <Clock className="text-orange-500" />
              <div>
                <p className="text-xs text-gray-400">BUSINESS HOURS</p>
                <p className="font-medium text-gray-900">
                  Mon - Sat: 9:00 AM - 6:00 PM
                </p>
              </div>
            </div>

            {/* WhatsApp Highlight */}
            <div className="flex items-center justify-between bg-green-50 border border-green-200 p-5 rounded-xl">
              <div className="flex items-center gap-3">
                <MessageCircle className="text-green-600" />
                <div>
                  <p className="font-semibold text-gray-900">Chat on WhatsApp</p>
                  <p className="text-sm text-gray-500">
                    Get quick response instantly
                  </p>
                </div>
              </div>

              <a
                href="https://wa.me/918623900325"
                target="_blank"
                className="bg-green-500 text-white px-4 py-2 rounded-md text-sm hover:bg-green-600 transition"
              >
                Chat
              </a>
            </div>

            {/* Map */}
            <div className="overflow-hidden rounded-xl shadow-sm border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4137.585163009822!2d77.19695519489974!3d18.37916135524361!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bce550007caae9d%3A0xd6093b54d2727bc9!2sSagar%20biradar%20farm%20house!5e0!3m2!1sen!2sin!4v1774439482306!5m2!1sen!2sin"
                className="w-full h-56 border-0"
                loading="lazy"
              />
            </div>

          </div>

          {/* RIGHT SIDE - FORM */}
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-xl shadow-sm border space-y-5"
          >
            <h2 className="text-lg font-semibold text-gray-900">
              Send Us a Message
            </h2>

            {/* Name + Phone */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium">
                  Full Name *
                </label>
                <input
                  type="text"
                  placeholder="Enter your full Name"
                  required
                  className="mt-1 w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary outline-none"
                  value={form.name}
                  onChange={(e) =>{
                    const value = e.target.value;

                    // Allow only letters and space
                    if (/^[A-Za-z ]*$/.test(value)) {
                      setForm({ ...form, name: value });
                    }
                  }}
                
                />
              </div>

              <div>
                <label className="text-sm font-medium">
                  Phone *
                </label>
                <input
                  type="tel"
                  placeholder="Enter 10-digit mobile numer"
                  required
                  maxLength={10}
                  pattern="{0-9}{10}"
                  className="mt-1 w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary outline-none"
                  value={form.phone}
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value.replace(/\D/g, "") })
                  }
                />
              </div>
            </div>

            {/* Email */}
            <div className="text-left">
              <label className="text-sm font-medium">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email (optional)"
                className="mt-1 w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary outline-none"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
              />
            </div>

            {/* Subject */}
            <div className="text-left">
              <label className="text-sm font-medium">
                Subject *
              </label>
              <input
                type="text"
                placeholder="e.g. Product inquiry, bulk order"
                required
                className="mt-1 w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary outline-none"
                value={form.subject}
                onChange={(e) =>
                  setForm({ ...form, subject: e.target.value })
                }
              />
            </div>

            {/* Message */}
            <div className="text-left">
              <label className="text-sm font-medium">
                Message *
              </label>
              <textarea
                placeholder="Tell us your requirement (product, quantity, location, etc.)"
                required
                className="mt-1 w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary outline-none"
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary/90 transition"
            >
              Send via WhatsApp
            </button>

            {/* Helper text */}
            <p className="text-xs text-gray-400 text-center">
              Your message will be sent via WhatsApp
            </p>
          </form>

        </div>
      </div>
    </div>
  );
};

export default ContactPage;