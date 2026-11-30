/**
 * Privacy-conscious analytics (blueprint §10.3), sent to Umami — cookieless,
 * no personal data. Page views are automatic; this records key actions.
 * Never pass personal data (names, emails, message content) as properties.
 */
export type AnalyticsEvent =
  | "primary_cta_click"
  | "service_detail_view"
  | "project_case_study_view"
  | "contact_form_start"
  | "contact_form_submit_success"
  | "contact_form_error"
  | "talent_pool_submit_success"
  | "outbound_link_click"
  | "assistant_open"
  | "assistant_feedback";

type Props = Record<string, string | number | boolean>;

declare global {
  interface Window {
    umami?: { track: (event: string, data?: Props) => void };
  }
}

export function track(event: AnalyticsEvent, props?: Props) {
  if (typeof window === "undefined") return;
  try {
    window.umami?.track(event, props);
    if (process.env.NODE_ENV === "development") {
      console.debug("[analytics]", event, props ?? "");
    }
  } catch {
    /* analytics must never break the UI */
  }
}
