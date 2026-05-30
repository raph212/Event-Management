import { useEffect, useState } from "react";
import axios from "axios";
import { FiRefreshCw, FiMessageSquare } from "react-icons/fi";
import AdminLayout from "../../components/admin/AdminLayout";
import AdminPageShell from "./components/AdminPageShell";
import { getAuthHeaders, safeArray } from "../../components/admin/adminHelpers";

const fallbackTestimonials = [
  { id: "t-1", name: "Olivia Hayes", role: "Bride", quote: "The service felt bespoke, refined and unforgettable.", rating: 5 },
  { id: "t-2", name: "Daniel Reed", role: "Corporate Client", quote: "An exceptional luxury experience from planning to execution.", rating: 5 },
  { id: "t-3", name: "Emma Collins", role: "Event Host", quote: "Every detail was polished with genuine five-star care.", rating: 5 },
];

export default function ManageTestimonials() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTestimonials = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get("/api/testimonials", { headers: getAuthHeaders() });
      setItems(safeArray(data));
    } catch (error) {
      setItems(fallbackTestimonials);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  return (
    <AdminLayout title="Testimonials" description="Showcase the voices that define the luxury brand.">
      <AdminPageShell
        title="Client Praise"
        description="Curate testimonials and elevate social proof."
        actions={
          <button type="button" onClick={fetchTestimonials} className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white/80">
            <FiRefreshCw className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        }
      >
        <div className="grid gap-4 lg:grid-cols-3">
          {items.map((item, index) => {
            const name = item.name || item.author || `Guest ${index + 1}`;
            const role = item.role || item.title || "Client";
            const quote = item.quote || item.message || item.testimonial || "Luxury experience feedback.";
            const rating = Number(item.rating || 5);
            return (
              <article key={item._id || item.id || index} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center gap-2 text-gold-light">
                  {Array.from({ length: rating }).map((_, star) => (
                    <span key={star}>★</span>
                  ))}
                </div>
                <p className="mt-4 text-white/75 inline-flex gap-2"><FiMessageSquare className="mt-1 shrink-0" />{quote}</p>
                <div className="mt-5">
                  <h3 className="font-semibold text-white">{name}</h3>
                  <p className="text-sm text-white/45">{role}</p>
                </div>
              </article>
            );
          })}
        </div>
      </AdminPageShell>
    </AdminLayout>
  );
}