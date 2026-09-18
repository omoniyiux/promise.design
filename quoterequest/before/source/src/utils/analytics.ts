// Analytics event stubs — ready for a real SDK (Segment, Mixpanel, Firebase, etc.)
// Replace the console.log body with your provider's track() call before production.

type Properties = Record<string, string | number | boolean | undefined>;

function track(event: string, props?: Properties): void {
  if (process.env.NODE_ENV !== 'production') {
    console.log('[analytics]', event, props ?? {});
  }
  // TODO: analytics_provider.track(event, props);
}

// ── Sign-up ──────────────────────────────────────────────────────────────────
export const vendorSignupStarted       = ()                    => track('vendor_signup_started');
export const vendorSignupStepCompleted = (step: number)        => track('vendor_signup_step_completed', { step });
export const vendorSignupCompleted     = ()                    => track('vendor_signup_completed');
export const verificationSkipped       = ()                    => track('verification_skipped');
export const verificationDocUploaded   = (docType: string)     => track('verification_document_uploaded', { docType });

// ── Activation checklist ──────────────────────────────────────────────────────
export const activationChecklistViewed = ()                    => track('activation_checklist_viewed');
export const activationTaskClicked     = (task: string)        => track('activation_task_clicked', { task });

// ── Location selector ─────────────────────────────────────────────────────────
export const locationSelectorOpened    = (field: string)       => track('location_selector_opened', { field });
export const locationOptionSelected    = (field: string, value: string) => track('location_option_selected', { field, value });
export const locationSelectorError     = (field: string, error: string) => track('location_selector_error', { field, error });
export const locationSelectorAbandoned = (field: string)       => track('location_selector_abandoned', { field });

// ── Business listing ──────────────────────────────────────────────────────────
export const businessListingStarted    = ()                    => track('business_listing_started');
export const businessListingSaved      = (step: number)        => track('business_listing_saved', { step });
export const businessListingSubmitted  = ()                    => track('business_listing_submitted');

// ── Verification ──────────────────────────────────────────────────────────────
export const verificationRequirementsViewed  = ()              => track('verification_requirements_viewed');
export const verificationAutoCheckStarted    = ()              => track('verification_auto_check_started');
export const verificationAutoCheckCompleted  = (result: string) => track('verification_auto_check_completed', { result });
export const verificationActionNeeded        = (reason: string) => track('verification_action_needed', { reason });
export const verificationDeadlineReached     = ()              => track('verification_deadline_reached');
export const verificationRestrictionApplied  = ()              => track('verification_restriction_applied');
export const verificationRestrictionLifted   = ()              => track('verification_restriction_lifted');

// ── Plans & payment ───────────────────────────────────────────────────────────
export const planComparisonViewed      = ()                    => track('plan_comparison_viewed');
export const checkoutStarted           = (planId: string)      => track('checkout_started', { planId });
export const paymentSucceeded          = (planId: string, planName: string) => track('payment_succeeded', { planId, planName });
export const activationCompleted       = ()                    => track('activation_completed');

// ── RFQ ───────────────────────────────────────────────────────────────────────
export const rfqOpportunitiesViewed    = (count: number)       => track('rfq_opportunities_viewed', { count });
export const rfqPreferencesCompleted   = ()                    => track('rfq_preferences_completed');
export const firstRfqOpened            = (rfqId: string)       => track('first_rfq_opened', { rfqId });
