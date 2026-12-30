export const contact = {
  email: "angelsanchezromero09@gmail.com",
  whatsapp: "522283458897",
  message: "Hola, Ángel. Me gustaría recibir más información sobre tus servicios de desarrollo y conversar sobre un proyecto",
  linkedin: "https://www.linkedin.com/in/angelsr16/",
  github: "https://github.com/angelsr16",
  cv: "/cv.pdf",
};

function whatsappLink(message: string) {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const whatsappUrl = whatsappLink(contact.message);

export function projectInquiry(data: FormData) {
  const read = (key: string) => String(data.get(key) ?? "").trim();
  const budget = read("budget");
  const date = read("date");
  const message = [
    `Hola, Ángel. Soy ${read("name")} y me gustaría conversar contigo sobre un proyecto.`,
    "",
    `Tipo de proyecto: ${read("project")}`,
    `Lo que necesito: ${read("description")}`,
    ...(budget ? [`Presupuesto aproximado: ${budget}`] : []),
    ...(date ? [`Fecha estimada: ${date}`] : []),
  ];
  return whatsappLink(message.join("\n"));
}
