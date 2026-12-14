import Link from "next/link";
import AuthForm from "@/app/auth-form";
import BrandMark from "@/app/brand-mark";

export default function AuthPage({ mode }: { mode: "login" | "register" }) {
  const register = mode === "register";
  return <main className="auth-page"><div className="auth-decoration deco-one"/><div className="auth-decoration deco-two"/>
    <section className="auth-card glass-panel">
      <aside className="auth-story">
        <Link className="brand auth-brand" href="/" aria-label="AgriIsoko"><BrandMark/><span><strong>AgriIsoko</strong><small>RWANDA FOOD INTELLIGENCE</small></span></Link>
        <div className="auth-story-content">
          <p className="eyebrow">{register ? "GROW YOUR NETWORK" : "RWANDA AGRICULTURE"}</p>
          <h1>{register ? "Build a trusted agricultural network." : "See the harvest. Connect the market."}</h1>
          <p>{register ? "Create a verified account for submitting records, managing produce, and finding trusted buyers or sellers." : "Manage harvest records, track availability, and connect with verified agriculture partners in one workspace."}</p>
        </div>
        <div className="auth-benefits" aria-label="Platform benefits">
          <span><i>01</i><strong>Verified records</strong></span>
          <span><i>02</i><strong>Role-based access</strong></span>
          <span><i>03</i><strong>Market intelligence</strong></span>
        </div>
      </aside>
      <div className="auth-form-side">
        <p className="eyebrow">SECURE WORKSPACE</p>
        <h2>{register ? "Create your account" : "Welcome back"}</h2>
        <p className="auth-intro">{register ? "Complete the details below. An administrator will review your request before access is enabled." : "Sign in to view the records and tools available to your account."}</p>
        {!process.env.DATABASE_URL && <p className="auth-message error" role="status">PostgreSQL is not configured yet. Add DATABASE_URL and apply the database migrations before registering or signing in.</p>}
        <AuthForm mode={mode}/>
        <p className="auth-switch">{register ? "Already have an account?" : "New to AgriIsoko?"} <Link href={register ? "/login" : "/register"}>{register ? "Sign in" : "Request an account"}</Link></p>
        <div className="auth-trust"><span>⌑</span> Protected accounts · Role-based access · Verified records</div>
      </div>
    </section>
    <p className="auth-foot">AgriIsoko <i>•</i> Rwanda agricultural marketplace &amp; food intelligence</p>
  </main>;
}
