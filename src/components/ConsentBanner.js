import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { CONSENT_STORAGE_KEY, updateConsentMode } from "../utils/analytics";

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch (e) {
      setVisible(true);
    }

    const handleOpenPreferences = () => setVisible(true);
    window.addEventListener("open-consent-banner", handleOpenPreferences);
    return () => window.removeEventListener("open-consent-banner", handleOpenPreferences);
  }, []);

  const handleAcceptAll = () => {
    updateConsentMode({
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted",
      analytics_storage: "granted",
    });
    setVisible(false);
  };

  const handleEssentialOnly = () => {
    updateConsentMode({
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
    });
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      className="consent-banner"
      role="dialog"
      aria-live="polite"
      aria-label="Cookie and Privacy Consent"
    >
      <div className="consent-banner-body">
        <p className="consent-banner-text">
          We use cookies and Google Analytics / Google Ads signals (including encrypted IP-based geolocation and measurement) to improve site performance and personalize experience.{" "}
          <a
            href="https://policies.google.com/technologies/partner-sites"
            target="_blank"
            rel="noreferrer"
            className="consent-banner-link"
          >
            How Google uses data
          </a>{" "}
          ·{" "}
          <Link to="/privacy" className="consent-banner-link">
            Privacy Policy
          </Link>
        </p>
        <div className="consent-banner-actions">
          <button
            type="button"
            className="consent-btn consent-btn-secondary"
            onClick={handleEssentialOnly}
          >
            Essential Only
          </button>
          <button
            type="button"
            className="consent-btn consent-btn-primary"
            onClick={handleAcceptAll}
          >
            Accept All
          </button>
        </div>
      </div>
    </aside>
  );
}
