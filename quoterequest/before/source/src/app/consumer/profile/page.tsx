"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  CheckCircle2,
  ChevronRight,
  Clock,
  Mail,
  Phone,
} from "lucide-react";
import ConsumerHeader from "@/components/consumer/ConsumerHeader";
import Modal from "@/components/dashboard/Modal";
import { useConsumerStore, type ConsumerSettings } from "@/store/useConsumerStore";
import { useAuthStore } from "@/store/useAuthStore";
import { useConsumerRequestsStore } from "@/store/useConsumerRequestsStore";
import { MOCK_VENDORS, getInitials } from "@/data/vendors";
import { pickImageFiles } from "@/lib/pickImage";
import { cn } from "@/lib/utils";
import ForwardIcon from "@/assets/icons/forward_regular.svg";

/** Profile & Settings — the mobile consumer profile with every sheet ported as a modal. */

type Panel =
  | "edit_profile"
  | "change_password"
  | "notifications"
  | "privacy"
  | "faq"
  | "contact"
  | "terms"
  | "privacy_policy"
  | "confirm_logout"
  | "confirm_delete"
  | null;

const FAQ_ITEMS = [
  {
    q: "How do I post a quote request?",
    a: "Pick a service category or project on the Home screen, select the specific service you need, then fill in the 4-step request form (description, date/time, budget, location).",
  },
  {
    q: "How long does it take to receive vendor responses?",
    a: "Most vendors respond within 2–24 hours. You will receive a notification as soon as a vendor submits a quote.",
  },
  {
    q: "Is there a fee to post a request?",
    a: "The first 3 requests per month are free. After that, a small convenience fee of ₦300 per request applies.",
  },
  {
    q: "How do I pay a vendor?",
    a: "After accepting a quote, you can choose Escrow (pay securely through the app — funds released when you confirm the job is done) or Cash on Completion (pay directly to the vendor after the job).",
  },
  {
    q: "What if I have a problem with a vendor?",
    a: "Go to your active job and tap “Raise an issue” to open a dispute. Our support team will review the case and help resolve it.",
  },
  {
    q: "How are vendors verified?",
    a: "All vendors must submit a CAC registration certificate or provide their RC number for automatic verification. Verified vendors receive a badge on their profile.",
  },
];

const TERMS_TEXT = `Quote Request — Terms of Service

Last updated: June 2025

1. ACCEPTANCE
By using Quote Request, you agree to these Terms. If you do not agree, do not use the platform.

2. SERVICES
Quote Request is a marketplace connecting consumers who need services with verified Nigerian businesses. We facilitate introductions; we are not a party to any contract between a consumer and a vendor.

3. USER ACCOUNTS
You must provide accurate information when creating an account. You are responsible for all activity under your account. You must be at least 18 years old.

4. VENDOR VERIFICATION
Vendors must complete business verification within 14 days of sign-up. Unverified vendors are restricted from certain high-trust actions. Quote Request reserves the right to suspend accounts that fail verification.

5. PAYMENTS & ESCROW
Escrow payments are held by Quote Request until the consumer confirms job completion. Cash payments are made directly between parties and are not covered by our dispute resolution for payment disputes.

6. PROHIBITED CONDUCT
You may not: impersonate others, post false business information, use the platform to facilitate illegal services, harass other users, or attempt to circumvent our verification systems.

7. LIMITATION OF LIABILITY
Quote Request is not liable for the quality of services provided by vendors, disputes between parties, or losses arising from cash transactions outside the platform.

8. CHANGES
We may update these Terms at any time. Continued use of the platform constitutes acceptance of the updated Terms.

Contact: legal@quoterequest.ng`;

const PRIVACY_TEXT = `Quote Request — Privacy Policy

Last updated: June 2025

1. DATA WE COLLECT
• Account information: name, email, phone number
• Business information: business name, CAC certificate, RC number, location
• Usage data: search queries, categories viewed, requests submitted
• Device information: device type, OS version, push notification token

2. HOW WE USE YOUR DATA
• To match consumers with relevant vendors in their area
• To confirm business registrations via CAC registry checks
• To send service-related notifications (quote responses, deadline reminders)
• To improve the platform through anonymised usage analysis

3. DOCUMENT STORAGE
Verification documents (CAC certificates, ID documents) are encrypted at rest and in transit. They are used only for business verification and are not shared with consumers. You may request deletion at any time.

4. DATA SHARING
We do not sell your personal data. We share data with:
• Verification partners (Dojah) for CAC/KYB checks — governed by their privacy policy
• Payment processors for transaction handling
• Analytics providers (anonymised, aggregated data only)

5. YOUR RIGHTS
You have the right to: access your data, correct inaccuracies, request deletion, and opt out of non-essential communications. Contact privacy@quoterequest.ng to exercise these rights.

6. RETENTION
Account data is retained while your account is active plus 30 days after deletion. Verification documents are deleted within 90 days of account closure.

7. CONTACT
privacy@quoterequest.ng`;

function parseAmount(value: string): number {
  return Number(value.replace(/[^0-9]/g, "")) || 0;
}

function formatNaira(total: number): string {
  if (total >= 1000) return `₦${Math.round(total / 1000)}K`;
  return `₦${total}`;
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative h-7 w-12 shrink-0 rounded-full transition-colors",
        checked ? "bg-[#86d845]" : "bg-[#d3d2d3]"
      )}
    >
      <span
        className={cn(
          "absolute top-[3px] h-[22px] w-[22px] rounded-full bg-white shadow-sm transition-all duration-200",
          checked ? "left-[23px]" : "left-[3px]"
        )}
      />
    </button>
  );
}

const fieldLabel = "text-sm font-semibold uppercase tracking-wide text-[#3f6212]";
const fieldInput =
  "h-12 w-full rounded-2xl border border-[#ebebeb] bg-white px-4 text-base text-[#0a1429] outline-none placeholder:text-[#a9aeb8] focus:border-[#86d845]";
const primaryBtn =
  "h-12 w-full rounded-full bg-[#86d845] text-base font-medium text-white transition-all hover:opacity-90 active:scale-[0.99]";

function SettingsRow({
  label,
  onClick,
  danger,
  muted,
}: {
  label: string;
  onClick: () => void;
  danger?: boolean;
  muted?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className="flex h-14 w-full items-center gap-3 px-5 text-left transition-colors first:rounded-t-2xl last:rounded-b-2xl hover:bg-[#fbfbfb]"
    >
      <span
        className={cn(
          "flex-1 text-base",
          danger ? "font-medium text-[#ef4444]" : muted ? "text-[#a9aeb8]" : "font-medium text-[#0a1429]"
        )}
      >
        {label}
      </span>
      {!danger && !muted && <ChevronRight className="h-4 w-4 text-[#d3d2d3]" />}
    </button>
  );
}

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="px-1 text-sm font-semibold uppercase tracking-wider text-[#a9aeb8]">
        {title}
      </h2>
      <div className="divide-y divide-[#f4f4f4] rounded-2xl border border-[#ebebeb] bg-white">
        {children}
      </div>
    </section>
  );
}

export default function ConsumerProfilePage() {
  const router = useRouter();
  const { profile, setProfile, settings, updateSettings, reset } = useConsumerStore();
  const savedVendorIds = useConsumerStore((s) => s.savedVendorIds);
  const toggleSavedVendor = useConsumerStore((s) => s.toggleSavedVendor);
  const allRequests = useConsumerRequestsStore((s) => s.requests);
  const requests = allRequests.filter((r) => r.mine);

  const [openPanel, setOpenPanel] = useState<Panel>(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Edit profile
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editPhotoUri, setEditPhotoUri] = useState<string | null>(null);
  const [editError, setEditError] = useState("");

  // Change password
  const [currentPwd, setCurrentPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [pwdError, setPwdError] = useState("");

  // Contact support
  const [supportMessage, setSupportMessage] = useState("");
  const [supportSent, setSupportSent] = useState(false);

  const displayName = profile.displayName || "Promise";
  const email = profile.email || "promise@gmail.com";
  const initials =
    displayName
      .split(" ")
      .map((w) => w[0])
      .filter(Boolean)
      .join("")
      .slice(0, 2)
      .toUpperCase() || "P";

  const activityStats = {
    activeRequests: requests.filter((r) => r.status === "active").length,
    quotesReceived: requests.reduce((sum, r) => sum + r.responses.length, 0),
    jobsDone: requests.filter((r) => r.jobStatus === "completed").length,
    totalSpent: formatNaira(
      requests
        .filter((r) => r.jobStatus === "completed")
        .reduce((sum, r) => {
          const accepted = r.responses.find((resp) => resp.status === "accepted");
          return sum + (accepted ? parseAmount(accepted.quote) : 0);
        }, 0)
    ),
  };

  function showToast(message: string) {
    setToast(message);
    setTimeout(() => setToast(null), 2500);
  }

  async function handlePickPhoto(applyImmediately: boolean) {
    const [uri] = await pickImageFiles(false);
    if (!uri) return;
    if (applyImmediately) {
      setProfile({ profilePhotoUri: uri });
      showToast("Profile photo updated.");
    } else {
      setEditPhotoUri(uri);
    }
  }

  function openEditProfile() {
    setEditName(profile.displayName || displayName);
    setEditEmail(profile.email || email);
    setEditPhone(profile.phone);
    setEditPhotoUri(profile.profilePhotoUri);
    setEditError("");
    setOpenPanel("edit_profile");
  }

  function handleSaveProfile() {
    if (!editName.trim()) {
      setEditError("Name is required.");
      return;
    }
    setProfile({
      displayName: editName.trim(),
      email: editEmail.trim(),
      phone: editPhone.trim(),
      profilePhotoUri: editPhotoUri,
    });
    setOpenPanel(null);
    showToast("Your profile has been updated.");
  }

  function handleChangePassword() {
    if (!currentPwd) {
      setPwdError("Enter your current password.");
      return;
    }
    if (newPwd.length < 8) {
      setPwdError("New password must be at least 8 characters.");
      return;
    }
    if (newPwd !== confirmPwd) {
      setPwdError("Passwords do not match.");
      return;
    }
    setPwdError("");
    setCurrentPwd("");
    setNewPwd("");
    setConfirmPwd("");
    setOpenPanel(null);
    showToast("Your password has been updated successfully.");
  }

  function handleSendSupport() {
    if (!supportMessage.trim()) return;
    setSupportSent(true);
    setTimeout(() => {
      setSupportSent(false);
      setSupportMessage("");
      setOpenPanel(null);
    }, 1500);
  }

  const notificationToggles: { label: string; sub: string; key: keyof ConsumerSettings }[] = [
    {
      label: "New vendor quote responses",
      sub: "Get notified when a vendor responds to your request",
      key: "notifQuoteResponse",
    },
    {
      label: "Job & payment updates",
      sub: "Updates on job completion and payment status",
      key: "notifJobUpdate",
    },
    {
      label: "Deadline reminders",
      sub: "Reminders before verification or request deadlines",
      key: "notifReminder",
    },
    {
      label: "Promotions & offers",
      sub: "Occasional updates about new features and offers",
      key: "notifPromo",
    },
  ];

  const privacyToggles: { label: string; sub: string; key: keyof ConsumerSettings }[] = [
    {
      label: "Show phone number to vendors",
      sub: "Vendors can see your phone number when you accept their quote",
      key: "privacyShowPhone",
    },
    {
      label: "Usage analytics",
      sub: "Help us improve the app with anonymised usage data",
      key: "privacyAnalytics",
    },
    {
      label: "Marketing emails",
      sub: "Receive promotional emails about Quote Request",
      key: "privacyMarketing",
    },
  ];

  return (
    <div className="mx-auto flex w-full max-w-[1135px] flex-col gap-6">
      <ConsumerHeader title="Profile" />

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[380px_1fr]">
        {/* ── Left column: identity + activity ── */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col items-center gap-2 rounded-2xl border border-[#ebebeb] bg-white px-6 py-8 text-center">
            <button
              onClick={() => handlePickPhoto(true)}
              className="relative"
              aria-label="Change profile photo"
            >
              {profile.profilePhotoUri ? (
                <Image
                  src={profile.profilePhotoUri}
                  alt="Profile photo"
                  width={96}
                  height={96}
                  unoptimized
                  className="h-24 w-24 rounded-full border-2 border-[#86d845] object-cover"
                />
              ) : (
                <span className="flex h-24 w-24 items-center justify-center rounded-full bg-[#86d845] text-3xl font-semibold text-white">
                  {initials}
                </span>
              )}
              <span className="absolute -bottom-0.5 -right-0.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#ebebeb] bg-white shadow-sm">
                <Camera className="h-4 w-4 text-[#0a1429]" />
              </span>
            </button>
            <span className="text-sm font-medium text-[#5da919]">Tap to change photo</span>
            <h2 className="text-2xl font-semibold tracking-[-0.24px] text-[#0a1429]">
              {displayName}
            </h2>
            <span className="text-base text-[#6c727f]">{email}</span>
            <span className="rounded-full bg-[#f3fbe9] px-3.5 py-1 text-sm font-semibold text-[#5da919]">
              Consumer
            </span>
            <button
              onClick={() => router.push("/dashboard")}
              className="mt-2 flex items-center gap-2 rounded-full border border-[#86d845] px-5 py-2.5 text-base font-semibold text-[#5da919] transition-colors hover:bg-[#f3fbe9]"
            >
              <ForwardIcon className="h-4 w-4" /> Switch to Vendor
            </button>
          </div>

          {/* Your Activity */}
          <div className="rounded-2xl border border-[#c8ec9d] bg-[#fbfef5] p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#5da919]">
              Your Activity
            </h2>
            <div className="mt-5 grid grid-cols-3 divide-x divide-[#c8ec9d]/50">
              {[
                { value: String(activityStats.activeRequests), label: "Active Requests" },
                { value: String(activityStats.quotesReceived), label: "Quotes Received" },
                { value: String(activityStats.jobsDone), label: "Jobs Done" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col items-center gap-1 px-2 text-center">
                  <span className="text-3xl font-semibold tracking-[-0.3px] text-[#0a1429]">
                    {stat.value}
                  </span>
                  <span className="text-sm leading-tight text-[#6c727f]">{stat.label}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-[#c8ec9d]/60 pt-4">
              <span className="text-base text-[#6c727f]">Total spent</span>
              <span className="text-lg font-bold text-[#5da919]">{activityStats.totalSpent}</span>
            </div>
          </div>

          {/* Saved vendors */}
          <div className="rounded-2xl border border-[#ebebeb] bg-white p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#a9aeb8]">
              Saved Vendors
            </h2>
            {savedVendorIds.length === 0 ? (
              <p className="mt-3 text-sm leading-relaxed text-[#6c727f]">
                No saved vendors yet. Tap the ♥ on a vendor&apos;s profile to keep them handy for
                your next request.
              </p>
            ) : (
              <div className="mt-2 flex flex-col divide-y divide-[#f4f4f4]">
                {savedVendorIds.map((vendorId) => {
                  const vendor = MOCK_VENDORS[vendorId];
                  if (!vendor) return null;
                  return (
                    <div key={vendorId} className="flex items-center gap-3 py-3">
                      <button
                        onClick={() => router.push(`/consumer/vendors/${vendorId}`)}
                        className="flex min-w-0 flex-1 items-center gap-3 text-left"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#86d845] text-sm font-semibold text-white">
                          {getInitials(vendor.name)}
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-semibold text-[#0a1429]">
                            {vendor.name}
                          </span>
                          <span className="block text-xs text-[#6c727f]">
                            {vendor.category} · ★ {vendor.rating}
                          </span>
                        </span>
                      </button>
                      <button
                        onClick={() => toggleSavedVendor(vendorId)}
                        aria-label={`Remove ${vendor.name} from saved vendors`}
                        className="shrink-0 text-xs font-medium text-[#a9aeb8] transition-colors hover:text-[#e40000]"
                      >
                        Remove
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* ── Right column: settings ── */}
        <div className="flex flex-col gap-6">
          <div className="rounded-2xl border border-[#ebebeb] bg-white">
            <SettingsRow label="Edit Profile" onClick={openEditProfile} />
          </div>

          <SectionCard title="Earn">
            <SettingsRow
              label="Referral Program"
              onClick={() => router.push("/consumer/referral")}
            />
          </SectionCard>

          <SectionCard title="Account">
            <SettingsRow label="Change Password" onClick={() => setOpenPanel("change_password")} />
            <SettingsRow
              label="Notification Preferences"
              onClick={() => setOpenPanel("notifications")}
            />
            <SettingsRow label="Privacy Settings" onClick={() => setOpenPanel("privacy")} />
          </SectionCard>

          <SectionCard title="Support">
            <SettingsRow label="Help & FAQ" onClick={() => setOpenPanel("faq")} />
            <SettingsRow label="Contact Support" onClick={() => setOpenPanel("contact")} />
            <SettingsRow label="Terms of Service" onClick={() => setOpenPanel("terms")} />
            <SettingsRow label="Privacy Policy" onClick={() => setOpenPanel("privacy_policy")} />
          </SectionCard>

          <SectionCard title="Danger Zone">
            <SettingsRow label="Log out" danger onClick={() => setOpenPanel("confirm_logout")} />
            <SettingsRow
              label="Delete account"
              muted
              onClick={() => setOpenPanel("confirm_delete")}
            />
          </SectionCard>

          <p className="text-center text-sm text-[#a9aeb8]">Quote Request v1.0.0</p>
        </div>
      </div>

      {/* ── Edit Profile ── */}
      <Modal open={openPanel === "edit_profile"} onClose={() => setOpenPanel(null)}>
        <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">Edit Profile</h2>
        <div className="mt-5 flex flex-col gap-4">
          <button
            onClick={() => handlePickPhoto(false)}
            className="flex items-center gap-3 rounded-2xl bg-[#f6f7fa] p-4 text-left"
          >
            {editPhotoUri ? (
              <Image
                src={editPhotoUri}
                alt="Profile photo"
                width={48}
                height={48}
                unoptimized
                className="h-12 w-12 shrink-0 rounded-full border border-[#86d845] object-cover"
              />
            ) : (
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#86d845] text-base font-semibold text-white">
                {initials}
              </span>
            )}
            <span className="flex flex-1 flex-col gap-0.5">
              <span className="text-base font-medium text-[#0a1429]">Profile photo</span>
              <span className="text-sm text-[#a9aeb8]">
                Click to change · JPG or PNG recommended
              </span>
            </span>
            <ChevronRight className="h-4 w-4 text-[#d3d2d3]" />
          </button>

          {editError && (
            <p className="rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-[#ef4444]">
              {editError}
            </p>
          )}
          <div className="flex flex-col gap-1.5">
            <span className={fieldLabel}>Full name</span>
            <input
              className={fieldInput}
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              placeholder="Your full name"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <span className={fieldLabel}>Email</span>
            <input
              className={fieldInput}
              type="email"
              value={editEmail}
              onChange={(e) => setEditEmail(e.target.value)}
              placeholder="you@email.com"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <span className={fieldLabel}>Phone</span>
            <input
              className={fieldInput}
              type="tel"
              value={editPhone}
              onChange={(e) => setEditPhone(e.target.value)}
              placeholder="+234 800 000 0000"
            />
          </div>
          <button onClick={handleSaveProfile} className={primaryBtn}>
            Save changes
          </button>
        </div>
      </Modal>

      {/* ── Change Password ── */}
      <Modal
        open={openPanel === "change_password"}
        onClose={() => {
          setOpenPanel(null);
          setPwdError("");
        }}
      >
        <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">Change Password</h2>
        <div className="mt-5 flex flex-col gap-4">
          {pwdError && (
            <p className="rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-[#ef4444]">
              {pwdError}
            </p>
          )}
          <div className="flex flex-col gap-1.5">
            <span className={fieldLabel}>Current password</span>
            <input
              className={fieldInput}
              type="password"
              value={currentPwd}
              onChange={(e) => setCurrentPwd(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <span className={fieldLabel}>New password</span>
            <input
              className={fieldInput}
              type="password"
              value={newPwd}
              onChange={(e) => setNewPwd(e.target.value)}
              placeholder="Min. 8 characters"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <span className={fieldLabel}>Confirm new password</span>
            <input
              className={fieldInput}
              type="password"
              value={confirmPwd}
              onChange={(e) => setConfirmPwd(e.target.value)}
              placeholder="Repeat new password"
            />
          </div>
          <button onClick={handleChangePassword} className={primaryBtn}>
            Update password
          </button>
        </div>
      </Modal>

      {/* ── Notification Preferences ── */}
      <Modal open={openPanel === "notifications"} onClose={() => setOpenPanel(null)}>
        <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">
          Notification Preferences
        </h2>
        <div className="mt-3 flex flex-col divide-y divide-[#f4f4f4]">
          {notificationToggles.map(({ label, sub, key }) => (
            <div key={key} className="flex items-center gap-4 py-4">
              <div className="flex flex-1 flex-col gap-0.5">
                <span className="text-base font-medium text-[#0a1429]">{label}</span>
                <span className="text-sm leading-relaxed text-[#6c727f]">{sub}</span>
              </div>
              <Toggle
                checked={Boolean(settings[key])}
                onChange={(v) => updateSettings({ [key]: v })}
              />
            </div>
          ))}
        </div>
      </Modal>

      {/* ── Privacy Settings ── */}
      <Modal open={openPanel === "privacy"} onClose={() => setOpenPanel(null)}>
        <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">Privacy Settings</h2>
        <div className="mt-3 flex flex-col divide-y divide-[#f4f4f4]">
          {privacyToggles.map(({ label, sub, key }) => (
            <div key={key} className="flex items-center gap-4 py-4">
              <div className="flex flex-1 flex-col gap-0.5">
                <span className="text-base font-medium text-[#0a1429]">{label}</span>
                <span className="text-sm leading-relaxed text-[#6c727f]">{sub}</span>
              </div>
              <Toggle
                checked={Boolean(settings[key])}
                onChange={(v) => updateSettings({ [key]: v })}
              />
            </div>
          ))}
        </div>
      </Modal>

      {/* ── Help & FAQ ── */}
      <Modal open={openPanel === "faq"} onClose={() => setOpenPanel(null)} className="max-w-lg">
        <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">Help &amp; FAQ</h2>
        <div className="mt-3 flex flex-col divide-y divide-[#f4f4f4]">
          {FAQ_ITEMS.map((item, i) => (
            <button
              key={item.q}
              onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
              className="py-4 text-left"
            >
              <span className="flex items-center justify-between gap-3">
                <span className="flex-1 text-base font-medium leading-relaxed text-[#0a1429]">
                  {item.q}
                </span>
                <ChevronRight
                  className={cn(
                    "h-4 w-4 shrink-0 text-[#a9aeb8] transition-transform",
                    expandedFaq === i && "rotate-90"
                  )}
                />
              </span>
              {expandedFaq === i && (
                <span className="mt-2 block text-base leading-relaxed text-[#6c727f]">
                  {item.a}
                </span>
              )}
            </button>
          ))}
        </div>
      </Modal>

      {/* ── Contact Support ── */}
      <Modal
        open={openPanel === "contact"}
        onClose={() => {
          setOpenPanel(null);
          setSupportSent(false);
          setSupportMessage("");
        }}
      >
        <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">Contact Support</h2>
        <div className="mt-4 flex flex-col gap-4">
          <div className="flex flex-col gap-3 rounded-2xl bg-[#f6f7fa] p-4">
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-[#6c727f]" />
              <span className="text-base text-[#6c727f]">support@quoterequest.ng</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-[#6c727f]" />
              <span className="text-base text-[#6c727f]">+234 700 QUOTE REQUEST</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-4 w-4 shrink-0 text-[#6c727f]" />
              <span className="text-base text-[#6c727f]">Monday – Friday, 8am – 6pm WAT</span>
            </div>
          </div>

          <span className={fieldLabel}>Send a message</span>
          {supportSent ? (
            <div className="flex items-center justify-center gap-2 rounded-2xl border border-[#c8ec9d] bg-[#f3fbe9] p-4">
              <CheckCircle2 className="h-5 w-5 text-[#5da919]" />
              <span className="text-base text-[#5da919]">
                Message sent! We&apos;ll respond within 24 hours.
              </span>
            </div>
          ) : (
            <>
              <textarea
                value={supportMessage}
                onChange={(e) => setSupportMessage(e.target.value)}
                placeholder="Describe your issue or question..."
                rows={4}
                className="w-full resize-none rounded-2xl border border-[#ebebeb] bg-white p-4 text-base text-[#0a1429] outline-none placeholder:text-[#a9aeb8] focus:border-[#86d845]"
              />
              <button onClick={handleSendSupport} className={primaryBtn}>
                Send message
              </button>
            </>
          )}
        </div>
      </Modal>

      {/* ── Terms of Service ── */}
      <Modal open={openPanel === "terms"} onClose={() => setOpenPanel(null)} className="max-w-lg">
        <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">Terms of Service</h2>
        <p className="mt-3 whitespace-pre-line text-sm leading-[1.8] text-[#6c727f]">
          {TERMS_TEXT}
        </p>
      </Modal>

      {/* ── Privacy Policy ── */}
      <Modal
        open={openPanel === "privacy_policy"}
        onClose={() => setOpenPanel(null)}
        className="max-w-lg"
      >
        <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">Privacy Policy</h2>
        <p className="mt-3 whitespace-pre-line text-sm leading-[1.8] text-[#6c727f]">
          {PRIVACY_TEXT}
        </p>
      </Modal>

      {/* ── Log out ── */}
      <Modal open={openPanel === "confirm_logout"} onClose={() => setOpenPanel(null)}>
        <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">Log out</h2>
        <p className="mt-2 text-base text-[#6c727f]">Are you sure you want to log out?</p>
        <div className="mt-5 flex gap-3">
          <button
            onClick={() => setOpenPanel(null)}
            className="h-12 flex-1 rounded-full border border-[#ebebeb] text-base font-medium text-[#6c727f] transition-colors hover:bg-[#f6f7fa]"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              useAuthStore.getState().signOut();
              router.push("/login");
            }}
            className="h-12 flex-1 rounded-full bg-[#ef4444] text-base font-semibold text-white transition-all hover:opacity-90 active:scale-[0.99]"
          >
            Log out
          </button>
        </div>
      </Modal>

      {/* ── Delete account ── */}
      <Modal open={openPanel === "confirm_delete"} onClose={() => setOpenPanel(null)}>
        <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0a1429]">Delete account</h2>
        <p className="mt-2 text-base leading-relaxed text-[#6c727f]">
          This will permanently delete your account and all your data. This cannot be undone.
        </p>
        <div className="mt-5 flex gap-3">
          <button
            onClick={() => setOpenPanel(null)}
            className="h-12 flex-1 rounded-full border border-[#ebebeb] text-base font-medium text-[#6c727f] transition-colors hover:bg-[#f6f7fa]"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              reset();
              useAuthStore.getState().signOut();
              setOpenPanel(null);
              router.push("/");
            }}
            className="h-12 flex-1 rounded-full bg-[#ef4444] text-base font-semibold text-white transition-all hover:opacity-90 active:scale-[0.99]"
          >
            Delete
          </button>
        </div>
      </Modal>

      {/* ── Toast ── */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-8 left-1/2 z-[60] w-max max-w-[90vw] -translate-x-1/2 rounded-2xl bg-[#0a1429] px-5 py-3.5 text-base text-white shadow-lg"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
