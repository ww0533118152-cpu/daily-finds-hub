async function trackClick(page, itemId) {
  try {
    await fetch("https://c--d671a911-5305-4246-8840-c6db0408247c-prod.lovable.cloud/rest/v1/clicks", {
      method: "POST",
      headers: {
        "apikey": "sb_publishable_aPthC90s-TLa9k7BpvjLxg_ACRxWpPM",
        "Authorization": "Bearer sb_publishable_aPthC90s-TLa9k7BpvjLxg_ACRxWpPM",
        "Content-Type": "application/json",
        "Prefer": "return=minimal"
      },
      body: JSON.stringify({ page: page, item_id: itemId }),
      keepalive: true
    });
  } catch (e) { /* tracking must never block the click */ }
}
