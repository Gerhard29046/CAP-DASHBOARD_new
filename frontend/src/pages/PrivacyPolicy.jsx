import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, ArrowLeft } from "lucide-react";

// Privacy Policy page. Linked from Settings > System tab (requested to live "under settings").
// No RoleGuard -- available to any authenticated user, matching /account's existing
// "auth-only, no extra permission" pattern, since every signed-in user is entitled to read
// the policy that governs their own data, not just admins.
//
// Content below describes CAP Dashboard's actual data handling as implemented in this
// repository (Supabase Auth + Postgres + Storage, RLS-scoped access, no third-party ad/
// analytics trackers wired in) -- see CLAUDE.md section 6 for the authoritative architecture
// this text is derived from. Update this page if the data-handling architecture changes.
export default function PrivacyPolicy() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
          <ShieldCheck className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h1 className="text-xl font-heading font-bold text-foreground">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground">How CAP Dashboard collects, stores, and protects your data.</p>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-5 space-y-6 text-sm leading-relaxed text-foreground">
        <p className="text-muted-foreground">Last updated: 20 August 2026</p>

        <section>
          <h2 className="font-heading font-semibold mb-2">1. Who we are</h2>
          <p>
            CAP Dashboard is an internal business management application used by Connoisseur Automotive Products staff to manage
            clients, machines, service records, and job cards. This policy explains what information the
            application collects and how it is used and protected.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-semibold mb-2">2. Information we collect</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Account information: name, email address, and role, used to sign you in and control what you can access.</li>
            <li>Client and machine records: contact details, service history, and job card data entered by staff in the course of business.</li>
            <li>Files you upload: profile photos, job card photos, and documents attached to records.</li>
            <li>Basic technical data needed to keep you signed in securely, such as session tokens.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-heading font-semibold mb-2">3. How we use your information</h2>
          <p>
            Information is used solely to operate CAP Dashboard: authenticating users, displaying and
            updating client/service records, enforcing role-based permissions, and storing uploaded files.
            We do not sell your data, and we do not use it for advertising.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-semibold mb-2">4. Where your data is stored</h2>
          <p>
            Data is stored in a managed Postgres database and file storage service (Supabase), protected by
            row-level security policies that restrict each user to the data their role is permitted to see.
            Access requires signing in with your CAP Dashboard account.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-semibold mb-2">5. Who can see your data</h2>
          <p>
            Access is limited to authenticated Connoisseur Automotive Products staff with an appropriate role and permissions. Administrators
            can manage user accounts and roles. Data is not shared with external third parties except the
            infrastructure providers necessary to run the application (database, file storage, and hosting).
          </p>
        </section>

        <section>
          <h2 className="font-heading font-semibold mb-2">6. Data retention and deletion</h2>
          <p>
            Records are retained for as long as they are needed for business operations. If you have questions
            about correcting or removing information associated with your account, contact an administrator.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-semibold mb-2">7. Your account</h2>
          <p>
            You can review and update your own name and profile photo from the{" "}
            <Link to="/account" className="text-primary hover:underline">Account</Link> page. Password
            changes are handled through the sign-in flow's secure reset process.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-semibold mb-2">8. Changes to this policy</h2>
          <p>
            If how CAP Dashboard handles data changes, this page will be updated and the "Last updated" date
            above will change accordingly.
          </p>
        </section>
      </div>

      <div className="mt-4">
        <Link to="/settings" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Settings
        </Link>
      </div>
    </div>
  );
}
