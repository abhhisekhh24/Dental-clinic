import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  LogOut,
  Calendar,
  CheckCircle2,
  Clock,
  XCircle,
  Trash2,
  Users,
  Phone,
  Mail,
  MessageSquare,
} from "lucide-react";
import { toast } from "sonner";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { api, formatApiErrorDetail } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

const STATUS_STYLES = {
  pending: "bg-amber-100 text-amber-800 border-amber-200",
  confirmed: "bg-sage/15 text-sage-dark border-sage/30",
  completed: "bg-blue-50 text-blue-800 border-blue-200",
  cancelled: "bg-red-50 text-red-700 border-red-200",
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [stats, setStats] = useState(null);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const [apptRes, statsRes] = await Promise.all([
        api.get("/admin/appointments", {
          params: filter !== "all" ? { status_filter: filter } : {},
        }),
        api.get("/admin/stats"),
      ]);
      setAppointments(apptRes.data);
      setStats(statsRes.data);
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail) || err.message);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    load();
  }, [load]);

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/admin/appointments/${id}`, { status });
      toast.success(`Marked as ${status}`);
      load();
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail) || err.message);
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this appointment?")) return;
    try {
      await api.delete(`/admin/appointments/${id}`);
      toast.success("Deleted");
      load();
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail) || err.message);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login");
  };

  const statCards = [
    { label: "Total", value: stats?.total ?? 0, icon: Users, color: "text-sage" },
    { label: "Today", value: stats?.today ?? 0, icon: Calendar, color: "text-terracotta" },
    { label: "Pending", value: stats?.pending ?? 0, icon: Clock, color: "text-amber-700" },
    { label: "Confirmed", value: stats?.confirmed ?? 0, icon: CheckCircle2, color: "text-sage-dark" },
    { label: "Completed", value: stats?.completed ?? 0, icon: CheckCircle2, color: "text-blue-700" },
    { label: "Cancelled", value: stats?.cancelled ?? 0, icon: XCircle, color: "text-red-700" },
  ];

  return (
    <div className="min-h-screen bg-beige" data-testid="admin-dashboard">
      <header className="bg-white border-b border-bone sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-sage text-beige-light grid place-items-center font-display text-xl font-bold">
              J
            </span>
            <div>
              <div className="font-display text-xl font-semibold text-ink leading-tight">
                Janata Dental · Admin
              </div>
              <div className="text-xs text-stone">
                Signed in as {user?.email}
              </div>
            </div>
          </div>
          <button
            data-testid="admin-logout-btn"
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm text-stone hover:text-sage px-4 py-2 rounded-full border border-bone hover:border-sage transition"
          >
            <LogOut className="w-4 h-4" strokeWidth={1.5} /> Sign out
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
          {statCards.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                data-testid={`stat-${s.label.toLowerCase()}`}
                className="bg-white border border-bone rounded-2xl p-5"
              >
                <Icon className={`w-5 h-5 ${s.color}`} strokeWidth={1.5} />
                <div className="text-3xl font-display font-semibold text-ink mt-3">
                  {s.value}
                </div>
                <div className="text-xs uppercase tracking-[0.18em] text-stone mt-1">
                  {s.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Filter */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-3xl text-ink font-semibold">
            Appointments
          </h2>
          <div className="w-48">
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger
                data-testid="appt-filter-trigger"
                className="bg-white border-bone rounded-full h-11"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Appointments list */}
        {loading ? (
          <div className="text-center py-20 text-stone">Loading appointments…</div>
        ) : appointments.length === 0 ? (
          <div className="bg-white border border-bone rounded-3xl p-16 text-center">
            <Calendar className="w-10 h-10 mx-auto text-stone/40" strokeWidth={1.5} />
            <p className="mt-4 text-stone">No appointments yet for this filter.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {appointments.map((a) => (
              <div
                key={a.id}
                data-testid={`appt-row-${a.id}`}
                className="bg-white border border-bone rounded-2xl p-5 lg:p-6 grid lg:grid-cols-12 gap-4 items-center hover:border-sage/40 transition-all"
              >
                <div className="lg:col-span-3">
                  <div className="font-display text-xl text-ink font-semibold">
                    {a.name}
                  </div>
                  <span
                    className={`inline-block mt-2 text-xs px-3 py-1 rounded-full border ${STATUS_STYLES[a.status]}`}
                  >
                    {a.status}
                  </span>
                </div>

                <div className="lg:col-span-3 text-sm text-stone space-y-1">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <a href={`tel:${a.phone}`} className="hover:text-sage">{a.phone}</a>
                  </div>
                  {a.email && (
                    <div className="flex items-center gap-2 truncate">
                      <Mail className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span className="truncate">{a.email}</span>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-3">
                  <div className="text-xs uppercase tracking-[0.15em] text-stone">
                    {a.service}
                  </div>
                  <div className="text-sm text-ink mt-1">
                    {a.preferred_date} · {a.preferred_time}
                  </div>
                  {a.message && (
                    <div className="text-xs text-stone mt-2 flex items-start gap-1.5">
                      <MessageSquare className="w-3 h-3 mt-0.5 flex-none" strokeWidth={1.5} />
                      <span className="line-clamp-2">{a.message}</span>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-3 flex items-center gap-2 justify-start lg:justify-end">
                  <Select
                    value={a.status}
                    onValueChange={(v) => updateStatus(a.id, v)}
                  >
                    <SelectTrigger
                      data-testid={`appt-status-trigger-${a.id}`}
                      className="bg-beige-light border-bone rounded-full h-9 text-xs px-3 w-36"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="confirmed">Confirmed</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                  <button
                    data-testid={`appt-delete-${a.id}`}
                    onClick={() => remove(a.id)}
                    className="p-2 rounded-full border border-bone text-stone hover:text-red-700 hover:border-red-200 transition"
                    aria-label="Delete"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
