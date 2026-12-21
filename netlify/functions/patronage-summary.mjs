const EXPECTED_MERCHANT_ID = "MLGAF5PWQGAPM";
const SQUARE_VERSION = "2025-01-23";

function isTestamentArchiveOrder(order) {
  const items = order?.line_items || [];
  const text = items.map((li) => `${li.name || ""} ${li.note || ""}`).join(" ").toLowerCase();
  return (
    text.includes("testament archive") ||
    text.includes("archivist") ||
    text.includes("research fellow") ||
    text.includes("archive reader") ||
    text.includes("study guide")
  );
}

export const handler = async () => {
  const token = process.env.TA_SQUARE_ACCESS_TOKEN;
  if (!token) {
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=60" },
      body: JSON.stringify({ raisedUsd: 50, patronCount: 1, goalUsd: 650 }),
    };
  }

  try {
    const res = await fetch("https://connect.squareup.com/v2/payments?limit=100", {
      headers: {
        Authorization: `Bearer ${token}`,
        "Square-Version": SQUARE_VERSION,
        Accept: "application/json",
      },
    });
    if (!res.ok) throw new Error(`Square HTTP ${res.status}`);
    const data = await res.json();
    const completed = (data.payments || []).filter((p) => p.status === "COMPLETED");

    const orderIds = Array.from(new Set(completed.map((p) => p.order_id).filter(Boolean))).slice(0, 100);
    const orderMap = new Map();
    if (orderIds.length > 0) {
      const ordRes = await fetch("https://connect.squareup.com/v2/orders/batch-retrieve", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Square-Version": SQUARE_VERSION,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ order_ids: orderIds }),
      });
      if (ordRes.ok) {
        const ordData = await ordRes.json();
        for (const o of ordData.orders || []) {
          orderMap.set(o.id, o);
        }
      }
    }

    let totalCents = 0;
    const uniquePatrons = new Set();

    for (const p of completed) {
      const order = p.order_id ? orderMap.get(p.order_id) : null;
      if (order && !isTestamentArchiveOrder(order)) continue;
      totalCents += Number(p?.amount_money?.amount || 0);
      uniquePatrons.add(p.buyer_email_address || p.customer_id || p.id);
    }

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=60, stale-while-revalidate=120",
      },
      body: JSON.stringify({
        merchantId: EXPECTED_MERCHANT_ID,
        raisedUsd: Math.round(totalCents) / 100,
        patronCount: uniquePatrons.size,
        goalUsd: 650,
        updatedAtUtc: new Date().toISOString(),
      }),
    };
  } catch {
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=60" },
      body: JSON.stringify({ raisedUsd: 50, patronCount: 1, goalUsd: 650 }),
    };
  }
};
