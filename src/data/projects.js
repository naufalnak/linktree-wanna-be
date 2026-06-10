// ============================================================
//  FEATURED PROJECTS — Edit, tambah, atau hapus project
//  tag     : label kategori  (Fullstack / Backend / Frontend / dll)
//  tagBg   : warna background tag (hex)
//  chips   : teknologi yang dipakai
//  href    : link ke repo / live demo (opsional, isi '' jika tidak ada)
//  visible : set false untuk menyembunyikan project
// ============================================================

const projects = [
  {
    title: "ServisYuk",
    tag: "Fullstack",
    tagBg: "#00b4d8",
    desc: "A multi-tenant vehicle repair shop management platform, the web app evolution of MORE (MoBo Repair). Built with a proper multi-tenant architecture: operators manage customers, vehicles, service orders, invoices, and digital payments, while customers can find workshops, book appointments, and track their order status in real time.",
    chips: ["Next.js 15", "TypeScript", "Prisma", "Supabase", "NextAuth"],
    href: "https://servisyuk.naufalandr.my.id/",
    visible: true,
  },
  {
    title: "Food Tourism Assistant Indonesia",
    tag: "AI",
    tagBg: "#ffe94e",
    desc: "Streamlit-based app helping foreign tourists explore Indonesian culinary culture. Users upload food photos, a TFLite model identifies the dish, and an interactive chatbot explains ingredients, taste profile, and cultural context from a curated JSON database.",
    chips: ["Python", "Streamlit", "TFLite", "NumPy"],
    href: "https://chatbot-nutrisi-makanan-snoopynak.streamlit.app/",
    visible: true,
  },
  {
    title: "Online Flight Ticket Booking System",
    tag: "Backend",
    tagBg: "#d4f5d4",
    desc: "RESTful API backend for a web-based flight ticket booking system. Features authentication, input validation, media management, email notifications, and modular MVC architecture.",
    chips: ["Node.js", "Express", "PostgreSQL", "Prisma", "JWT"],
    href: "https://github.com/yourname/#",
    visible: true,
  },
];

export default projects;
