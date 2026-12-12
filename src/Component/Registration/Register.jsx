import { useContext, useState } from "react";
import { AuthContext } from "../../Authcontext";
import { useNavigate, Link } from "react-router";
import { updateProfile } from "firebase/auth";
import { toast } from "react-toastify";
import axios from "axios";

const focusRing =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d0ff00]";

const input = `h-11 w-full rounded-lg bg-white/[0.04] border border-white/[0.08] px-4 text-base text-[#ededed] placeholder:text-[#85858b] transition-colors duration-150 hover:bg-white/[0.06] ${focusRing}`;

const fileInput = `w-full rounded-lg bg-white/[0.04] border border-white/[0.08] p-1.5 text-sm text-[#a1a1a6] cursor-pointer transition-colors duration-150 hover:bg-white/[0.06] file:mr-3 file:h-8 file:px-4 file:rounded-md file:border-0 file:bg-white/[0.08] file:text-sm file:text-[#ededed] file:cursor-pointer file:transition-colors file:duration-150 hover:file:bg-white/[0.12] ${focusRing}`;

const Register = () => {
  const { createUser, loginWithGoogle } = useContext(AuthContext);
  const navigate = useNavigate();
  const [pending, setPending] = useState(null); // 'email' | 'google' | null
  const loading = pending !== null;

  // TODO: this key ships in the client bundle. Move uploads behind your server or an env var.
  const imgbbKey = "4c8ddf7ff8e6cc2277a637b2f504274a";

  const handleRegister = async (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const imageFile = e.target.photo.files[0];

    if (password.length < 6) {
      return toast.error("Password must be at least 6 characters");
    }

    setPending("email");

    try {
      const formData = new FormData();
      formData.append("image", imageFile);
      const imgRes = await axios.post(`https://api.imgbb.com/1/upload?key=${imgbbKey}`, formData);
      const photoURL = imgRes.data.data.display_url;

      const result = await createUser(email, password);
      await updateProfile(result.user, { displayName: name, photoURL });

      await fetch("https://server-3-smoky.vercel.app/data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, photo: photoURL, uid: result.user.uid })
      });

      navigate("/");
    } catch (error) {
      console.error(error);
      toast.error("Couldn't create your account. Try again.");
    } finally {
      setPending(null);
    }
  };

  const handleGoogle = async () => {
    setPending("google");
    try {
      await loginWithGoogle();
      navigate("/");
    } catch (error) {
      console.error(error);
      toast.error("Couldn't continue with Google. Try again.");
    } finally {
      setPending(null);
    }
  };

  return (
    <section className="min-h-screen w-full bg-[#141415] font-sans text-[#ededed] flex flex-col lg:flex-row">
      {/* Left: brand */}
      <div className="flex-1 flex flex-col justify-end gap-4 bg-[#0f0f10] border-b lg:border-b-0 lg:border-r border-white/[0.08] px-6 pt-28 pb-12 md:px-12 lg:p-16">
        <p className="max-w-sm text-lg leading-7 text-[#a1a1a6]">
          Browse AI models and publish your own.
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
          <h1 className="text-3xl leading-[1.15] font-medium mb-8">Create account</h1>

          <form onSubmit={handleRegister} className="space-y-5">
            <div className="space-y-2">
              <label htmlFor="register-name" className="block text-sm text-[#a1a1a6]">
                Name
              </label>
              <input
                id="register-name"
                name="name"
                autoComplete="name"
                required
                placeholder="First Last"
                className={input}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="register-photo" className="block text-sm text-[#a1a1a6]">
                Profile photo
              </label>
              <input
                id="register-photo"
                type="file"
                name="photo"
                accept="image/*"
                required
                className={fileInput}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="register-email" className="block text-sm text-[#a1a1a6]">
                Email
              </label>
              <input
                id="register-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="name@example.com"
                className={input}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="register-password" className="block text-sm text-[#a1a1a6]">
                Password
              </label>
              <input
                id="register-password"
                name="password"
                type="password"
                autoComplete="new-password"
                minLength={6}
                required
                aria-describedby="register-password-hint"
                className={input}
              />
              <p id="register-password-hint" className="text-[13px] leading-5 text-[#85858b]">
                At least 6 characters
              </p>
            </div>

            <div className="flex flex-col gap-3 pt-3">
              <button
                type="submit"
                disabled={loading}
                className={`h-11 rounded-lg bg-[#ededed] text-[#141415] text-sm font-medium transition-[color,background-color,transform] duration-150 hover:bg-white active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed ${focusRing}`}
              >
                {pending === "email" ? "Creating account" : "Create account"}
              </button>

              <button
                type="button"
                onClick={handleGoogle}
                disabled={loading}
                className={`h-11 rounded-lg bg-white/[0.06] border border-white/[0.08] text-sm text-[#ededed] transition-colors duration-150 hover:bg-white/10 disabled:opacity-60 disabled:cursor-not-allowed ${focusRing}`}
              >
                {pending === "google" ? "Signing in" : "Continue with Google"}
              </button>
            </div>
          </form>

          <p className="mt-8 text-sm text-[#a1a1a6]">
            Already have an account?{" "}
            <Link
              to="/login"
              className={`rounded-sm text-[#ededed] underline underline-offset-4 transition-colors duration-150 hover:text-white ${focusRing}`}
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Register;