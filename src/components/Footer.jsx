export default function Footer() {
  return (
    <footer className="bg-teal-600 text-white py-5 text-center">
      <p>© {new Date().getFullYear()} Dr. Maya Reynolds, PsyD</p>
      <p className="text-sm mt-2">Santa Monica, CA • Telehealth across CA</p>
    </footer>
  );
}
