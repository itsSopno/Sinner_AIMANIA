
import { useContext, useState } from 'react';
import { AuthContext } from '../../Authcontext';
import { useNavigate, Link, useLocation } from 'react-router';
import { toast } from 'react-toastify';

const focusRing =
  'outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d0ff00]';

const input =
  `h-11 w-full rounded-lg bg-white/[0.04] border border-white/[0.08] px-4 text-base text-[#ededed] placeholder:text-[#85858b] transition-colors duration-150 hover:bg-white/[0.06] ${focusRing}`;

const Login = () => {
  const { loginUser, loginWithGoogle } = useContext(AuthContext);
  const [pending, setPending] = useState(null); // 'email' | 'google' | null
  const loading = pending !== null;

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    setPending('email');
    try {
      await loginUser(email, password);
      toast.success("Logged in");
      navigate(from, { replace: true });
    } catch (err) {
      toast.error("Couldn't log in. Check your email and password.");
    } finally {
      setPending(null);
    }
  };

  const handleGoogleLogin = async () => {
    setPending('google');
    try {
      await loginWithGoogle();
      toast.success("Logged in");
      navigate(from, { replace: true });
    } catch (err) {
      toast.error("Couldn't log in with Google. Try again.");
    } finally {
      setPending(null);
    }
  };

  return (
    <section className="min-h-screen w-full bg-[#141415] font-sans text-[#ededed] flex flex-col lg:flex-row">
      {/* Left: brand */}
      <div className="flex-1 flex flex-col justify-end gap-4 bg-[#0f0f10] border-b lg:border-b-0 lg:border-r border-white/[0.08] px-6 py-12 md:px-12 lg:p-16">
        <p className="max-w-sm text-lg leading-7 text-[#a1a1a6]">
          A marketplace for AI models.
        </p>
        <div
          className="humane-font text-[clamp(4rem,9vw,10rem)] leading-[0.9] tracking-[-0.03em]"
          aria-hidden="true"
        >
          AIMANIA
        </div>
      </div>

      {/* Right: form */}
      <div className="flex-1 flex items-center justify-center px-6 py-16 md:px-12 lg:p-16">
        <div className="w-full max-w-md">
          <h1 className="text-3xl leading-[1.15] font-medium mb-8">Log in</h1>

          <form onSubmit={handleEmailLogin} className="space-y-5">
            <div className="space-y-2">
              <label htmlFor="login-email" className="block text-sm text-[#a1a1a6]">
                Email
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="name@example.com"
                className={input}
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label htmlFor="login-password" className="block text-sm text-[#a1a1a6]">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className={`rounded-sm text-[13px] text-[#a1a1a6] transition-colors duration-150 hover:text-[#ededed] ${focusRing}`}
                >
                  Forgot password?
                </Link>
              </div>
              <input
                id="login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className={input}
              />
            </div>

            <div className="flex flex-col gap-3 pt-3">
              <button
                type="submit"
                disabled={loading}
                className={`h-11 rounded-lg bg-[#ededed] text-[#141415] text-sm font-medium transition-[color,background-color,transform] duration-150 hover:bg-white active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed ${focusRing}`}
              >
                {pending === 'email' ? "Logging in" : "Log in"}
              </button>

              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={loading}
                className={`h-11 rounded-lg bg-white/[0.06] border border-white/[0.08] text-sm text-[#ededed] transition-colors duration-150 hover:bg-white/10 disabled:opacity-60 disabled:cursor-not-allowed ${focusRing}`}
              >
                {pending === 'google' ? "Logging in" : "Continue with Google"}
              </button>
            </div>
          </form>

          <p className="mt-8 text-sm text-[#a1a1a6]">
            No account yet?{" "}
            <Link
              to="/register"
              className={`rounded-sm text-[#ededed] underline underline-offset-4 transition-colors duration-150 hover:text-white ${focusRing}`}
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Login;