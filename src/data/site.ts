/** Business details used across the site. Change them here and every page updates. */
export const site = {
  name: "Pawan Enterprises",
  tagline: "Building trust, delivering strength",
  phone: "+918623900325",
  phoneDisplay: "+91 86239 00325",
  phone2: "+918888771169",
  phone2Display: "+91 88887 71169",
  email: "customercare@pentorapaint.com",
  address: "Shirol Janapur Road, Janapur, Tq. Udgir, Dist. Latur 413517, Maharashtra",
  hours: "Monday to Saturday, 9:00 am to 6:00 pm",
} as const;

export const telLink = `tel:${site.phone}`;

export const whatsappLink = (message = "Hi, I want to know more about your products") =>
  `https://wa.me/${site.phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

export const productEnquiry = (productName: string, pack?: string) =>
  whatsappLink(`Hi, I am interested in ${productName}${pack ? ` (${pack})` : ""}`);
