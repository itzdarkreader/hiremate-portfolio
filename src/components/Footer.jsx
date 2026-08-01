import { CircleUser } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12 text-center">
      <CircleUser size={40} className="mx-auto mb-4" />

      <h2 className="text-2xl font-bold">
        Aishwarya Srivastava
      </h2>

      <p className="text-slate-400 mt-2">
        Product Management Portfolio
      </p>
    </footer>
  );
}