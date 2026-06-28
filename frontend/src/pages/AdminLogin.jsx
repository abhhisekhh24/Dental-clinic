import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2, Lock, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import { formatApiErrorDetail } from "@/lib/api";

export default function AdminLogin() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("admin@janatadental.com");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await login(email, password);
      toast.success("Welcome back!");
      navigate("/admin", { replace: true });
    } catch (err) {
      toast.error(
        formatApiErrorDetail(err.response?.data?.detail) || "Login failed"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-beige-light px-6 py-12 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-sage/10 blur-3xl -z-0" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-terracotta/10 blur-3xl -z-0" />

      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-10">
          <div className="inline-grid place-items-center w-14 h-14 rounded-full bg-sage text-beige-light mb-5">
            <Lock strokeWidth={1.5} />
          </div>
          <h1 className="font-display text-4xl text-ink font-semibold">
            Admin Portal
          </h1>
          <p className="text-stone text-sm mt-2">
            Janata Dental Clinic · Brahmapur
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          data-testid="admin-login-form"
          className="bg-white rounded-3xl p-8 border border-bone shadow-[0_8px_40px_rgba(74,107,83,0.06)] space-y-5"
        >
          <div>
            <label className="block text-xs uppercase tracking-[0.18em] text-stone mb-2">
              Email
            </label>
            <input
              data-testid="admin-email-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-beige-light border border-bone rounded-xl px-4 py-3 text-ink focus:outline-none focus:ring-2 focus:ring-sage/40 focus:border-sage"
              required
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.18em] text-stone mb-2">
              Password
            </label>
            <div className="relative">
              <input
                data-testid="admin-password-input"
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-beige-light border border-bone rounded-xl px-4 py-3 pr-12 text-ink focus:outline-none focus:ring-2 focus:ring-sage/40 focus:border-sage"
                required
              />
              <button
                type="button"
                data-testid="admin-password-toggle"
                onClick={() => setShow((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone hover:text-sage"
              >
                {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            data-testid="admin-login-submit"
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-sage hover:bg-sage-dark text-beige-light px-8 py-3.5 font-medium hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
            {submitting ? "Signing in..." : "Sign In"}
          </button>

          <p className="text-xs text-stone text-center pt-2">
            Default: admin@janatadental.com / admin123
          </p>
        </form>

        <div className="text-center mt-8">
          <a
            href="/"
            data-testid="admin-back-home"
            className="text-sm text-sage hover:text-sage-dark"
          >
            ← Back to website
          </a>
        </div>
      </div>
    </div>
  );
}
