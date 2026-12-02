// Bundle Wise: Terms and Conditions + Privacy Policy popups (customer login / create account).
// The wording below describes what this app actually does (see app.js, cloud.js and firestore.rules).
// If you change how the app stores or shares data, update the text here too.
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const LEGAL_UPDATED = "2 December 2026";

// Contact lines come from the shop's "About us" page (set by the admin), so they stay correct automatically.
function contactHtml(about = {}){
  const rows = [["Shop owner", about.owner], ["Contact number", about.contact], ["Facebook account", about.facebookAccount], ["Facebook page", about.facebookPage], ["Address", about.address]].filter(r => r[1]);
  return rows.length ? `<ul>${rows.map(([l, v]) => `<li><b>${l}:</b> ${esc(v)}</li>`).join("")}</ul>` : "";
}
const contactNote = about => contactHtml(about) || "<p>Please contact the shop directly. After you log in, the shop's contact details are on the <b>About us</b> page, and you can also use the customer service chat button.</p>";

const TERMS = about => `
<p class="muted">Last updated: ${LEGAL_UPDATED}</p>
<p>These Terms and Conditions apply to your use of the Bundle Wise app ("the app"), run by the shop ("we", "us"). By creating an account or logging in you agree to them. If you do not agree, please do not use the app.</p>

<h3>1. Account registration and responsibilities</h3>
<ul>
<li>To place orders you need a customer account. You must give your real name and a working email address. A contact number is optional.</li>
<li>Your password must be at least 6 characters. Keep it private. You are responsible for everything done through your account.</li>
<li>Tell us right away if you think someone else has used your account.</li>
<li>Please keep one account per person.</li>
</ul>

<h3>2. Proper use of the app</h3>
<ul>
<li>Use the app only to browse products, build bundles, place pre-orders, track your orders and contact customer service.</li>
<li>Do not try to break, overload or get around the app, access other people's accounts or data, or use it for anything unlawful.</li>
<li>Do not send abusive, false or harmful messages through the customer service chat.</li>
<li>We may suspend or remove an account that breaks these terms.</li>
</ul>

<h3>3. Product information and availability</h3>
<ul>
<li>We try to keep product names, prices, photos and stock counts correct, but mistakes can happen.</li>
<li>Stock shown in the app is a guide. An item can run out before your order is prepared.</li>
<li>Prices are shown in the currency displayed in the app. Bundle prices and discounts are applied as shown at checkout and can change at any time. An order keeps the prices shown when you placed it.</li>
</ul>

<h3>4. Ordering procedures</h3>
<ul>
<li>Orders placed in the app are <b>pre-orders</b>. Placing one is a request, not a guarantee. An order becomes firm when the shop starts preparing it.</li>
<li>Your order moves through these statuses: <b>Pending</b>, <b>Preparing</b>, <b>Ready</b> and <b>Completed</b>. You can follow it under <b>My Orders</b>.</li>
<li>If an item is out of stock or cannot be supplied, we may change or cancel the order and will tell you through the app or chat where we can.</li>
<li>Check your order before you place it. You can add a note for the shop.</li>
</ul>

<h3>5. Payment and order policies</h3>
<ul>
<li>The app does <b>not</b> take online payments and does not ask for card or bank details.</li>
<li>The total shown is the amount for your order. How and when you pay and receive your items is arranged directly with the shop.</li>
</ul>

<h3>6. Cancellations and refunds</h3>
<ul>
<li>You can cancel your own order in <b>My Orders</b> while its status is <b>Pending</b>, and you will be asked for a reason.</li>
<li>Once the shop starts <b>Preparing</b> an order, it can no longer be cancelled in the app. Please contact us through the chat.</li>
<li>The shop may also cancel an order, for example when stock is not available.</li>
<li>Because the app takes no payment, it cannot issue refunds. If you have already paid the shop directly for a cancelled order, contact the shop about getting your money back.</li>
</ul>

<h3>7. Your responsibilities</h3>
<ul>
<li>Give accurate information and keep your details up to date.</li>
<li>Collect and pay for orders you have not cancelled.</li>
<li>Follow these terms and our reasonable instructions.</li>
</ul>

<h3>8. Our responsibility</h3>
<p>We work to keep the app running, but it is provided "as is" and may be unavailable at times (for example during maintenance or internet problems). To the extent the law allows, we are not responsible for losses caused by outages, incorrect information you entered, or events outside our control. Nothing here limits any rights you have under the law.</p>

<h3>9. Privacy</h3>
<p>How we handle your personal information is explained in the <a href="#" data-act="showprivacy">Privacy Policy</a>.</p>

<h3>10. Changes to these terms</h3>
<p>We may update these terms from time to time. The "last updated" date above will change when we do. Continuing to use the app after a change means you accept the new terms.</p>

<h3>11. Contact</h3>
${contactNote(about)}`;

const PRIVACY = about => `
<p class="muted">Last updated: ${LEGAL_UPDATED}</p>
<p>This Privacy Policy explains what personal information the Bundle Wise app collects, how it is used and what choices you have.</p>

<h3>1. Information we collect</h3>
<p>When you create an account and use the app we collect:</p>
<ul>
<li><b>Account details:</b> your full name, email address, optional contact number, and the date your account was created.</li>
<li><b>Password:</b> handled by Google Firebase Authentication. The shop does not see your password in readable form.</li>
<li><b>Order details:</b> your name, the items and bundles you ordered, quantities, prices, discounts, totals, your optional bundle name and note, the order status and the date and time.</li>
<li><b>Cancellation details:</b> if you cancel an order, the reason you choose and anything you add.</li>
<li><b>Chat messages:</b> messages you send to customer service and our replies.</li>
</ul>
<p>The app does <b>not</b> collect payment card or bank details, and it does not include advertising or analytics tools. Your browser may save copies of the app's files on your device so the app can work faster and offline. These files do not contain your personal information.</p>

<h3>2. How we use your information</h3>
<ul>
<li>To create and manage your account and let you log in.</li>
<li>To receive, prepare, track and complete your orders, and to manage stock.</li>
<li>To answer your questions through customer service chat.</li>
<li>To keep order records and, for the shop owner, to view sales reports such as total customers, total sales and best-selling bundles.</li>
</ul>
<p>We do not sell your personal information.</p>

<h3>3. How your information is stored and protected</h3>
<ul>
<li>Your data is stored with Google Firebase (Firebase Authentication and Cloud Firestore), which are cloud services run by Google.</li>
<li>Database rules limit access: you can read only your own profile, orders and chat. Shop administrators can see all customers, orders and chats so they can run the shop.</li>
<li>Data travels between your device and Firebase over encrypted connections.</li>
<li>No online service is completely secure, so we cannot promise absolute security. Please choose a strong password and do not share it.</li>
</ul>

<h3>4. Sharing with third parties</h3>
<ul>
<li><b>Service providers:</b> Google (Firebase for accounts and database, plus Google Fonts and Firebase code loaded by the app) and the web host that serves this app. They process data only to provide those services. Your device's IP address is visible to them when the app loads.</li>
<li><b>Shop staff:</b> administrators of this shop, as described above.</li>
<li><b>Legal reasons:</b> we may disclose information if the law requires it.</li>
</ul>
<p>We do not share your information with advertisers or other third parties for their own marketing.</p>

<h3>5. Data retention and deletion</h3>
<ul>
<li>We keep your account details, orders and chats while your account is active and as long as needed for shop records.</li>
<li>You can delete a whole chat conversation yourself using the trash icon in the chat window.</li>
<li>The app has no button for deleting your account or past orders. To have your account and personal information deleted, contact the shop (see below). We will act on your request unless we must keep a record for legal or accounting reasons.</li>
<li>Deleting a conversation or account may not remove copies held in backups right away.</li>
</ul>

<h3>6. Your rights</h3>
<p>Subject to the law that applies to you, you may ask us to:</p>
<ul>
<li>tell you what personal information we hold about you;</li>
<li>correct information that is wrong or out of date;</li>
<li>delete your information; and</li>
<li>stop using your information in ways you object to.</li>
</ul>
<p>You can also withdraw from using the app at any time by logging out and asking us to close your account.</p>

<h3>7. Children</h3>
<p>The app is meant for people who can enter into orders themselves. If you are a minor, please use it with a parent or guardian.</p>

<h3>8. Contact us about privacy</h3>
<p>For privacy questions or requests, contact the shop:</p>
${contactNote(about)}

<h3>9. Updates to this policy</h3>
<p>We may update this policy when the app or the law changes. The "last updated" date above will change when we do. Continuing to use the app after an update means you accept the updated policy.</p>`;

let opener = null;
export function openLegal(kind, about){
  closeLegal(false);
  opener = document.activeElement;
  const isTerms = kind === "terms", title = isTerms ? "Terms and Conditions" : "Privacy Policy";
  const m = document.createElement("div");
  m.id = "legalModal"; m.className = "modal";
  m.innerHTML = `<div class="dlg legal" role="dialog" aria-modal="true" aria-labelledby="legalTitle">
    <div class="legalhead"><h2 id="legalTitle">${title}</h2><button type="button" class="legalx" data-act="closelegal" aria-label="Close">✕</button></div>
    <div class="legalbody" tabindex="0">${(isTerms ? TERMS : PRIVACY)(about)}</div>
    <div class="legalfoot"><button type="button" class="primary" data-act="closelegal">Close</button></div></div>`;
  document.body.appendChild(m);
  m.querySelector(".legalx").focus();
}
export function closeLegal(restore = true){
  document.getElementById("legalModal")?.remove();
  if (restore && opener?.isConnected) opener.focus();
  opener = null;
}
