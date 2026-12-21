import crypto from "node:crypto";
import tls from "node:tls";

const EXPECTED_MERCHANT_ID = "MLGAF5PWQGAPM";
const SQUARE_VERSION = "2025-01-23";
const STUDY_GUIDE_URL =
  "https://testamentarchive.org/patron-deliverables/ep01-study-guide-7f4c9a2e/The_Testament_Archive_S01E01_Before_Paul_Study_Guide.pdf";

// Capsule TA: Patron DataTag Field IDs (powerdigitalmedia.capsulecrm.com)
const CAPSULE_FIELDS = {
  inscribedCreditName: 1005779,
  highestPatronTier: 1005780,
  totalContributedUsd: 1005781,
  ep01StudyGuideSent: 1005782,
  earlyAccess4kQueued: 1005783,
  latestSquareReceipt: 1005784,
};

// Paid Ultimate Plan Transpond Isolated TA List IDs (AccountMasterId 44882)
const TRANSPOND_GROUPS = {
  allPatrons: 204127,
  earlyAccess4k: 204128,
  monthlyStudyGuides: 204129,
  freeSubscribers: 204130,
  tier3Welcome: 204132,
  tier2Welcome: 204133,
  tier1Welcome: 204134,
  monthly10Welcome: 204140,
};

function verifySquareSignature(rawBody, signatureHeader, signatureKey, notificationUrl) {
  if (!signatureKey) return true; // Only skipped during initial verification ping before key is saved
  if (!signatureHeader) return false;
  const hmac = crypto.createHmac("sha256", signatureKey);
  hmac.update(notificationUrl + rawBody, "utf8");
  const expected = hmac.digest("base64");
  const a = Buffer.from(signatureHeader, "utf8");
  const b = Buffer.from(expected, "utf8");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

async function sqGet(token, path) {
  const res = await fetch(`https://connect.squareup.com${path}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Square-Version": SQUARE_VERSION,
      Accept: "application/json",
    },
  });
  if (!res.ok) return {};
  return res.json();
}

async function capReq(token, method, path, payload = undefined) {
  const res = await fetch(`https://api.capsulecrm.com${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: payload !== undefined ? JSON.stringify(payload) : undefined,
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Capsule ${method} ${path} HTTP ${res.status}: ${txt}`);
  }
  const text = await res.text();
  return text ? JSON.parse(text) : {};
}

async function tpPostSubscriber(apiKey, groupId, subscriberPayload) {
  const res = await fetch("https://api.transpond.io/subscriber", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ ...subscriberPayload, groupId }),
  });
  return res.ok;
}

function classifyTestamentArchiveTier(amountUsd, itemName, noteText) {
  const combined = `${itemName || ""} ${noteText || ""}`.toLowerCase();
  const isTA =
    combined.includes("testament archive") ||
    combined.includes("archivist") ||
    combined.includes("research fellow") ||
    combined.includes("archive reader") ||
    combined.includes("study guide") ||
    combined.includes("founding patrons");

  const isMonthly = combined.includes("monthly") || combined.includes("/ month") || combined.includes("subscription");

  if (isMonthly && amountUsd >= 25) {
    return {
      isTA,
      isMonthly: true,
      tierLabel: "Monthly Research Fellow ($25/mo)",
      charterEdition: "gold_monthly_fellow",
      charterPrefix: "TA-S01-FF",
      earlyAccess4k: true,
      creditRollEligible: true,
      capsuleTags: ["TA: Patron", "TA: Monthly Fellow ($25/mo)", "TA: Early-Access 4K", "TA: Credit Roll Pending"],
      tpGroups: [
        TRANSPOND_GROUPS.allPatrons,
        TRANSPOND_GROUPS.earlyAccess4k,
        TRANSPOND_GROUPS.monthlyStudyGuides,
        TRANSPOND_GROUPS.tier3Welcome,
      ],
      tpTags: ["ta-patron", "tier-monthly-fellow", "early-access-4k", "credit-roll-eligible", "charter-issued"],
    };
  }
  if (isMonthly) {
    return {
      isTA,
      isMonthly: true,
      tierLabel: "Monthly Study Guide Patron ($10/mo)",
      charterEdition: "bronze_monthly_reader",
      charterPrefix: "TA-S01-MF",
      earlyAccess4k: false,
      creditRollEligible: false,
      capsuleTags: ["TA: Patron", "TA: Monthly Study Guide ($10/mo)"],
      tpGroups: [
        TRANSPOND_GROUPS.allPatrons,
        TRANSPOND_GROUPS.monthlyStudyGuides,
        TRANSPOND_GROUPS.monthly10Welcome,
      ],
      tpTags: ["ta-patron", "tier-monthly-study-guide", "charter-issued"],
    };
  }
  if (combined.includes("archivist") || amountUsd >= 50) {
    return {
      isTA,
      isMonthly: false,
      tierLabel: "Founding Archivist ($50+)",
      charterEdition: "gold_archivist",
      charterPrefix: "TA-S01-FA",
      earlyAccess4k: true,
      creditRollEligible: true,
      capsuleTags: ["TA: Patron", "TA: Founding Archivist ($50+)", "TA: Early-Access 4K", "TA: Credit Roll Pending"],
      tpGroups: [TRANSPOND_GROUPS.allPatrons, TRANSPOND_GROUPS.earlyAccess4k, TRANSPOND_GROUPS.tier3Welcome],
      tpTags: ["ta-patron", "tier-founding-archivist", "early-access-4k", "credit-roll-eligible", "charter-issued"],
    };
  }
  if (combined.includes("fellow") || amountUsd >= 25) {
    return {
      isTA,
      isMonthly: false,
      tierLabel: "Research Fellow ($25+)",
      charterEdition: null,
      charterPrefix: null,
      earlyAccess4k: true,
      creditRollEligible: false,
      capsuleTags: ["TA: Patron", "TA: Research Fellow ($25+)", "TA: Early-Access 4K"],
      tpGroups: [TRANSPOND_GROUPS.allPatrons, TRANSPOND_GROUPS.earlyAccess4k, TRANSPOND_GROUPS.tier2Welcome],
      tpTags: ["ta-patron", "tier-research-fellow", "early-access-4k"],
    };
  }
  return {
    isTA,
    isMonthly: false,
    tierLabel: amountUsd >= 10 ? "Archive Reader ($10+)" : "Custom Production Support",
    charterEdition: null,
    charterPrefix: null,
    earlyAccess4k: false,
    creditRollEligible: false,
    capsuleTags: ["TA: Patron", "TA: Archive Reader ($10+)"],
    tpGroups: [TRANSPOND_GROUPS.allPatrons, TRANSPOND_GROUPS.tier1Welcome],
    tpTags: ["ta-patron", "tier-archive-reader"],
  };
}

function extractCreditName(rawNote, fallbackName) {
  if (!rawNote) return fallbackName || "Anonymous";
  const idx = rawNote.indexOf(":");
  if (idx !== -1) {
    const after = rawNote.slice(idx + 1).trim();
    if (after) return after;
  }
  return rawNote.trim();
}

function sendSmtpSsl({ host, port, user, pass, fromHeader, toAddr, ccAddr, subject, plainText, htmlText }) {
  return new Promise((resolve, reject) => {
    const socket = tls.connect({ host, port, servername: host }, () => {});
    let buf = "";
    const recipients = [toAddr, ...(ccAddr ? [ccAddr] : [])];
    const boundary = `ta_bound_${crypto.randomBytes(8).toString("hex")}`;
    const msgId = `<${Date.now()}.${crypto.randomBytes(6).toString("hex")}@testamentarchive.org>`;
    const rfc822 = [
      `From: ${fromHeader}`,
      `To: ${toAddr}`,
      ...(ccAddr ? [`Cc: ${ccAddr}`] : []),
      `Reply-To: ${user}`,
      `Subject: ${subject}`,
      `Date: ${new Date().toUTCString()}`,
      `Message-ID: ${msgId}`,
      "MIME-Version: 1.0",
      htmlText
        ? `Content-Type: multipart/alternative; boundary="${boundary}"\r\n\r\n--${boundary}\r\nContent-Type: text/plain; charset="utf-8"\r\n\r\n${plainText}\r\n--${boundary}\r\nContent-Type: text/html; charset="utf-8"\r\n\r\n${htmlText}\r\n--${boundary}--`
        : `Content-Type: text/plain; charset="utf-8"\r\n\r\n${plainText}`,
    ].join("\r\n");

    const queue = [
      `EHLO testamentarchive.org`,
      `AUTH LOGIN`,
      Buffer.from(user, "utf8").toString("base64"),
      Buffer.from(pass, "utf8").toString("base64"),
      `MAIL FROM:<${user}>`,
      ...recipients.map((r) => `RCPT TO:<${r}>`),
      `DATA`,
      `${rfc822}\r\n.`,
      `QUIT`,
    ];
    let step = 0;

    socket.setEncoding("utf8");
    socket.setTimeout(20000, () => {
      socket.destroy();
      reject(new Error("SMTP timeout"));
    });
    socket.on("error", reject);
    socket.on("data", (chunk) => {
      buf += chunk;
      const lines = buf.split("\r\n");
      buf = lines.pop() || "";
      for (const line of lines) {
        if (/^\d{3} /.test(line)) {
          const code = parseInt(line.slice(0, 3), 10);
          if (code >= 400) {
            socket.destroy();
            return reject(new Error(`SMTP ${line}`));
          }
          if (step < queue.length) {
            socket.write(queue[step++] + "\r\n");
          } else {
            socket.end();
            return resolve(msgId);
          }
        }
      }
    });
  });
}

export const handler = async (event) => {
  if (event.httpMethod === "GET") {
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "ok", service: "The Testament Archive — Square Patronage Webhook" }),
    };
  }
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  const rawBody = event.body || "";
  const sigHeader = event.headers["x-square-hmacsha256-signature"] || event.headers["X-Square-HmacSha256-Signature"] || "";
  const sigKey = process.env.TA_SQUARE_WEBHOOK_SIGNATURE_KEY || "";
  const notifUrl =
    process.env.TA_SQUARE_WEBHOOK_URL || "https://testamentarchive.org/.netlify/functions/square-patronage-webhook";

  if (!verifySquareSignature(rawBody, sigHeader, sigKey, notifUrl)) {
    return { statusCode: 401, body: "Invalid Square webhook signature" };
  }

  let payload;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return { statusCode: 400, body: "Invalid JSON" };
  }

  if (payload.merchant_id && payload.merchant_id !== EXPECTED_MERCHANT_ID) {
    return { statusCode: 200, body: JSON.stringify({ ignored: "merchant_mismatch" }) };
  }

  const payment = payload?.data?.object?.payment;
  if (!payment || payment.status !== "COMPLETED") {
    return { statusCode: 200, body: JSON.stringify({ ignored: "not_completed_payment" }) };
  }

  const sqToken = process.env.TA_SQUARE_ACCESS_TOKEN;
  const capToken = process.env.TA_CAPSULE_API_TOKEN;
  const tpKey = process.env.TA_TRANSPOND_API_KEY;
  if (!sqToken || !capToken || !tpKey) {
    return { statusCode: 500, body: "Missing required API environment variables" };
  }

  const amountUsd = Math.round(Number(payment?.amount_money?.amount || 0)) / 100;
  const currency = payment?.amount_money?.currency || "USD";
  const orderRes = payment.order_id ? await sqGet(sqToken, `/v2/orders/${payment.order_id}`) : {};
  const custRes = payment.customer_id ? await sqGet(sqToken, `/v2/customers/${payment.customer_id}`) : {};

  const order = orderRes.order || {};
  const cust = custRes.customer || {};
  const lineItem = (order.line_items || [])[0] || {};
  const itemName = lineItem.name || "";
  const rawNote = lineItem.note || payment.note || "";

  const tierInfo = classifyTestamentArchiveTier(amountUsd, itemName, rawNote);
  if (!tierInfo.isTA) {
    return { statusCode: 200, body: JSON.stringify({ ignored: "non_testament_archive_item", itemName }) };
  }

  const buyerEmail = (payment.buyer_email_address || cust.email_address || "").trim();
  const fullName = [cust.given_name, cust.family_name].filter(Boolean).join(" ").trim() || "Founding Supporter";
  const nameParts = fullName.split(/\s+/);
  const firstName = nameParts[0] || "Friend";
  const lastName = nameParts.slice(1).join(" ") || "Patron";
  const creditName = extractCreditName(rawNote, fullName);
  const receiptUrl = payment.receipt_url || "";

  // 1. Check Capsule CRM for existing Person & idempotency on Payment ID
  let person = null;
  let alreadyLoggedPayment = false;
  let alreadySentEp01Guide = false;
  let priorTotalUsd = 0;

  if (buyerEmail) {
    const searchRes = await capReq(capToken, "GET", `/api/v2/parties/search?q=${encodeURIComponent(buyerEmail)}`);
    for (const p of searchRes.parties || []) {
      const emails = (p.emailAddresses || []).map((e) => (e.address || "").toLowerCase());
      if (emails.includes(buyerEmail.toLowerCase())) {
        person = p;
        break;
      }
    }
  }

  if (person) {
    for (const f of person.fields || []) {
      if (f?.definition?.id === CAPSULE_FIELDS.ep01StudyGuideSent && f.value === true) {
        alreadySentEp01Guide = true;
      }
      if (f?.definition?.id === CAPSULE_FIELDS.totalContributedUsd && Number(f.value) > 0) {
        priorTotalUsd = Number(f.value);
      }
    }
    const entriesRes = await capReq(capToken, "GET", `/api/v2/parties/${person.id}/entries?perPage=30`);
    for (const en of entriesRes.entries || []) {
      if (String(en.content || "").includes(payment.id)) {
        alreadyLoggedPayment = true;
        break;
      }
    }
  }

  if (alreadyLoggedPayment) {
    return { statusCode: 200, body: JSON.stringify({ status: "already_processed", paymentId: payment.id }) };
  }

  const cumulativeUsd = Math.round((priorTotalUsd + amountUsd) * 100) / 100;

  // 2. Optional direct PrivateEmail SMTP welcome backup (while Namecheap DKIM propagates in Transpond)
  let directMsgId = null;
  if (
    buyerEmail &&
    !alreadySentEp01Guide &&
    process.env.TA_DIRECT_EMAIL_BACKUP === "true" &&
    process.env.TA_EMAIL_USER &&
    process.env.TA_EMAIL_PASS
  ) {
    const plain = [
      `Dear ${firstName},`,
      "",
      `Thank you so much for your $${amountUsd.toFixed(2)} (${tierInfo.tierLabel}) support of The Testament Archive!`,
      "",
      `1. Download Your Printable 6-Page Episode 01 Companion Study Guide (PDF):`,
      `   ${STUDY_GUIDE_URL}`,
      ...(tierInfo.creditRollEligible
        ? [
            "",
            `2. Founding Archive Patrons Roll Recognition ("${creditName}"):`,
            `   Your requested credit name is queued for permanent inscription on https://testamentarchive.org/support/#founding-patrons-roll and Episode 01's 4K broadcast end credits. Simply reply anytime to adjust wording.`,
          ]
        : []),
      ...(tierInfo.earlyAccess4k
        ? [
            "",
            `${tierInfo.creditRollEligible ? "3" : "2"}. Early-Access Private 4K Screening Link:`,
            `   Your email (${buyerEmail}) is registered on our Early-Access 4K Screening Roster prior to public YouTube launch.`,
          ]
        : []),
      "",
      `Square Receipt: ${receiptUrl}`,
      "",
      "With deep gratitude,",
      "Damein Donald",
      "Executive Producer & Director — The Testament Archive",
      "https://testamentarchive.org",
    ].join("\n");

    try {
      directMsgId = await sendSmtpSsl({
        host: process.env.TA_SMTP_HOST || "mail.privateemail.com",
        port: Number(process.env.TA_SMTP_PORT || 465),
        user: process.env.TA_EMAIL_USER,
        pass: process.env.TA_EMAIL_PASS,
        fromHeader: `"Damein Donald — The Testament Archive" <${process.env.TA_EMAIL_USER}>`,
        toAddr: buyerEmail,
        ccAddr: "",
        subject: `Thank You — Your Episode 01 Study Guide & ${tierInfo.tierLabel} Confirmation | The Testament Archive`,
        plainText: plain,
        htmlText: "",
      });
    } catch (e) {
      console.error("Direct SMTP backup error:", e.message);
    }
  }

  // 3. Upsert Person + TA: Patron DataTag + Payment History Note in Capsule CRM
  const customFields = [
    ...(tierInfo.creditRollEligible
      ? [{ definition: { id: CAPSULE_FIELDS.inscribedCreditName }, value: creditName }]
      : []),
    { definition: { id: CAPSULE_FIELDS.highestPatronTier }, value: tierInfo.tierLabel },
    { definition: { id: CAPSULE_FIELDS.totalContributedUsd }, value: cumulativeUsd },
    { definition: { id: CAPSULE_FIELDS.ep01StudyGuideSent }, value: true },
    { definition: { id: CAPSULE_FIELDS.earlyAccess4kQueued }, value: tierInfo.earlyAccess4k },
    { definition: { id: CAPSULE_FIELDS.latestSquareReceipt }, value: receiptUrl },
  ];

  let partyId;
  if (!person) {
    const created = await capReq(capToken, "POST", "/api/v2/parties", {
      party: {
        type: "person",
        firstName,
        lastName,
        about: `The Testament Archive — ${tierInfo.tierLabel}${tierInfo.creditRollEligible ? ` (Credit: ${creditName})` : ""}`,
        ...(buyerEmail ? { emailAddresses: [{ type: "Home", address: buyerEmail }] } : {}),
        tags: tierInfo.capsuleTags.map((name) => ({ name })),
        fields: customFields,
      },
    });
    partyId = created.party.id;
  } else {
    partyId = person.id;
    const existingTagNames = new Set((person.tags || []).map((t) => t.name));
    for (const t of tierInfo.capsuleTags) {
      if (t === "TA: Credit Roll Pending" && existingTagNames.has("TA: Credit Roll Approved")) continue;
      existingTagNames.add(t);
    }
    await capReq(capToken, "PUT", `/api/v2/parties/${partyId}`, {
      party: {
        tags: Array.from(existingTagNames).map((name) => ({ name })),
        fields: customFields,
      },
    });
  }

  const noteContent = [
    `🏛️ The Testament Archive — Automated Square Webhook Fulfillment`,
    `• Amount: $${amountUsd.toFixed(2)} ${currency} (${tierInfo.tierLabel}) | Cumulative: $${cumulativeUsd.toFixed(2)}`,
    `• Payment ID: ${payment.id} (${payment.created_at})`,
    `• Item: ${itemName || "Square Checkout"}`,
    `• Credit-Roll Note: ${rawNote || "(None specified)"} -> Parsed: "${creditName}"`,
    `• Transpond Lists Routed: ${tierInfo.tpGroups.join(", ")}`,
    ...(directMsgId ? [`• Direct Study Guide SMTP Backup Sent: ${directMsgId}`] : []),
    `• Square Receipt: ${receiptUrl || "N/A"}`,
  ].join("\n");

  await capReq(capToken, "POST", "/api/v2/entries", {
    entry: {
      party: { id: partyId },
      type: "note",
      content: noteContent,
    },
  });

  // 4. Push Subscriber into Isolated Transpond Lists (skipping Welcome Trigger Group on Month 2+ renewals!)
  const shortRef = payment.id.replace(/[^A-Za-z0-9]/g, "").slice(0, 6).toUpperCase();
  const dateLabel = new Date(payment.created_at || Date.now())
    .toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
    .toUpperCase();
  const charterDisplayName = creditName && creditName.toLowerCase() !== "anonymous" ? creditName : fullName;
  const charterQuery = tierInfo.charterEdition
    ? `name=${encodeURIComponent(charterDisplayName)}&edition=${encodeURIComponent(
        tierInfo.charterEdition
      )}&id=${encodeURIComponent(`${tierInfo.charterPrefix}-${shortRef}`)}&date=${encodeURIComponent(dateLabel)}`
    : "";
  const charterUrl = charterQuery ? `https://testamentarchive.org/patron-charter/?${charterQuery}` : "";

  if (buyerEmail) {
    const targetGroups = alreadySentEp01Guide
      ? tierInfo.tpGroups.filter(
          (g) =>
            g !== TRANSPOND_GROUPS.tier1Welcome &&
            g !== TRANSPOND_GROUPS.tier2Welcome &&
            g !== TRANSPOND_GROUPS.tier3Welcome &&
            g !== TRANSPOND_GROUPS.monthly10Welcome
        )
      : tierInfo.tpGroups;

    for (const gid of targetGroups) {
      await tpPostSubscriber(tpKey, gid, {
        emailAddress: buyerEmail,
        firstName,
        lastName,
        tags: tierInfo.tpTags,
        ...(charterQuery ? { customFields: { TA_CHARTER_URL: charterQuery } } : {}),
        notes: `${tierInfo.tierLabel} ($${amountUsd.toFixed(2)}) | Credit: ${creditName}${charterUrl ? ` | Charter: ${charterUrl}` : ""}`,
      });
    }
  }

  // 5. Notify contributions@testamentarchive.org
  if (process.env.TA_EMAIL_USER && process.env.TA_EMAIL_PASS) {
    const adminAlert = [
      `New Testament Archive Square Patronage Automatically Fulfilled!`,
      "",
      `• Contributor: ${fullName} <${buyerEmail || "no-email"}>`,
      `• Gift: $${amountUsd.toFixed(2)} ${currency} (${tierInfo.tierLabel}) | Cumulative: $${cumulativeUsd.toFixed(2)}`,
      `• Requested Credit Name: ${creditName}`,
      `• Credit-Roll Action Needed: ${tierInfo.creditRollEligible ? "YES — Run 'python check_square_patronage.py --approve-credits' to publish onto /support/ & 4K end-credits.html" : "No ($10/$25 tier)"}`,
      `• Capsule CRM Profile: https://powerdigitalmedia.capsulecrm.com/party/${partyId}`,
      `• Transpond Lists Routed: ${tierInfo.tpGroups.join(", ")}`,
      `• Square Receipt: ${receiptUrl}`,
      `• Payment ID: ${payment.id}`,
    ].join("\n");

    try {
      await sendSmtpSsl({
        host: process.env.TA_SMTP_HOST || "mail.privateemail.com",
        port: Number(process.env.TA_SMTP_PORT || 465),
        user: process.env.TA_EMAIL_USER,
        pass: process.env.TA_EMAIL_PASS,
        fromHeader: `"The Testament Archive — Automated Fulfillment" <${process.env.TA_EMAIL_USER}>`,
        toAddr: "contributions@testamentarchive.org",
        ccAddr: "",
        subject: `[TA-FULFILLED] +$${amountUsd.toFixed(2)} ${tierInfo.tierLabel} — ${fullName}${tierInfo.creditRollEligible ? ` ("${creditName}")` : ""}`,
        plainText: adminAlert,
        htmlText: "",
      });
    } catch (e) {
      console.error("Admin alert SMTP error:", e.message);
    }
  }

  return {
    statusCode: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      status: "fulfilled",
      paymentId: payment.id,
      tier: tierInfo.tierLabel,
      capsulePartyId: partyId,
      transpondGroups: tierInfo.tpGroups,
    }),
  };
};
