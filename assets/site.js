"use strict";
/* ============================================================
   HAIR BY CARRING — catalogue
   Structured product data lives here (never hardcoded cards).
   A future full supplier import replaces this array with the
   imported records: same fields, plus image + sku per product.
   photo: null  -> renders the "Photo pending" placeholder.
   price: asking price in CAD; Carring confirms availability and final total before payment.
   ============================================================ */
const CATEGORIES = [
  { id: "gels",    name: "Styling Gels",        blurb: "Hold, edges & sleek finishes" },
  { id: "oils",    name: "Oils & Scalp Care",   blurb: "Growth oils, sheen & scalp comfort" },
  { id: "wash",    name: "Shampoo & Conditioner", blurb: "Wash day, done right" },
  { id: "braid",   name: "Braid Care",          blurb: "Keep protective styles fresh" },
  { id: "lace",    name: "Lace & Wig Care",     blurb: "Bonds, melts & maintenance" },
  { id: "satin",   name: "Satin Bonnets & Durags", blurb: "Overnight protection · durag.store" },
  { id: "bundles", name: "Bundles",             blurb: "Carring’s proposed care sets" }
];

const PRODUCTS = [
  { id: "p01", brand: "AMPRO", name: "Shine ’n Jam Conditioning Gel — Extra Hold", size: "8 oz / 227 g", category: "gels", price: 19.98, photo: "assets/prod-shinenjam.jpg",
    desc: "The braider’s favourite. Alcohol-free conditioning gel with honey extract for smooth edges, sleek parts and braid grip without flaking." },
  { id: "p02", brand: "AMPRO", name: "Shine ’n Jam Silk Edges", size: "2.25 oz / 64 g", category: "gels", price: 14.98, photo: "assets/prod-silkedges.jpg",
    desc: "Silk-protein edge control for a polished hairline that lasts — a staple in Carring’s styling kit for sleek finishes." },
  { id: "p03", brand: "ECO Style", name: "Olive Oil Styling Gel", size: "16 oz / 473 ml", category: "gels", price: 17.98, photo: "assets/prod-eco.jpg",
    desc: "Maximum-hold, alcohol-free gel with 100% pure olive oil. Shine and control for wash-and-gos, slick backs and twists." },
  { id: "p04", brand: "ECO Style", name: "Black Castor & Flaxseed Oil Styling Gel", size: "16 oz / 473 ml", category: "gels", price: 18.98, photo: "assets/prod-eco-castor.jpg",
    desc: "Firm hold with black castor and flaxseed oils to support healthy-looking hair while you style — no crunch, no flakes." },
  { id: "p05", brand: "ECO Style", name: "Argan Oil Styling Gel", size: "8 oz / 236 ml", category: "gels", price: 13.98, photo: "assets/prod-eco-argan.jpg",
    desc: "UV-protective, argan-oil gel for superior shine and hold on all hair types — great for defining curls without drying." },
  { id: "p06", brand: "Mielle", name: "Rosemary Mint Scalp & Hair Strengthening Oil", size: "2 fl oz / 59 ml", category: "oils", price: 27.98, photo: "assets/prod-mielle.jpg",
    desc: "Biotin-infused scalp oil with rosemary and mint — for scalp care, split-end smoothing and daily moisture under protective styles." },
  { id: "p07", brand: "Mielle", name: "Rosemary Mint Strengthening Shampoo", size: "12 fl oz / 355 ml", category: "wash", price: 29.98, photo: "assets/prod-mielle-shampoo.jpg",
    desc: "Gentle cleansing shampoo from the Rosemary Mint line, made to refresh the scalp and strengthen weak, brittle hair." },
  { id: "p08", brand: "Sunny Isle", name: "Jamaican Black Castor Oil — Original", size: "4 fl oz / 118 ml", category: "oils", price: 25.98, photo: "assets/prod-sunnyisle.jpg",
    desc: "The classic JBCO for edges, scalp massages and sealing in moisture. A little goes a long way — Carring’s wash-day staple." },
  { id: "p09", brand: "Sunny Isle", name: "JBCO Intensive Repair Masque", size: "16 oz / 454 g", category: "wash", price: 31.98, photo: "assets/prod-sunnyisle-masque.jpg",
    desc: "Deep-conditioning repair masque with Jamaican black castor oil for dry, damaged or transitioning hair." },
  { id: "p10", brand: "EBIN", name: "Wonder Lace Bond Adhesive Spray — Supreme", size: "6.08 oz / 180 ml", category: "lace", price: 33.98, photo: "assets/prod-ebin-spray.jpg",
    desc: "Fast-drying lace bond spray for a secure, natural-looking melt. Sweat- and humidity-resistant hold for installs." },
  { id: "p11", brand: "EBIN", name: "Wonder Lace Bond Waterproof Adhesive — Supreme", size: "1.18 oz / 35 ml", category: "lace", price: 29.98, photo: "assets/prod-ebin-adhesive.jpg",
    desc: "Waterproof lace adhesive for long-wear installs with a strong, discreet bond along the hairline." },
  { id: "p12", brand: "EBIN", name: "Wonder Lace Melt Spray", size: "8.45 oz / 250 ml", category: "lace", price: 30.98, photo: "assets/prod-ebin.jpg",
    desc: "Melting spray that helps lace disappear into the skin for a seamless finish — pairs with Wonder Lace Bond for the full routine." },
  { id: "p13", brand: "ORS", name: "Olive Oil Hair Sheen Spray", size: "11.7 oz / 345 ml", category: "oils", price: 21.98, photo: "assets/prod-ors.jpg",
    desc: "Lightweight sheen spray with olive oil for braids, twists and natural styles — moisture and shine without the heavy build-up." },
  { id: "p14", brand: "ORS", name: "Olive Oil Wrap/Set Mousse", size: "7 oz / 207 ml", category: "gels", price: 19.98, photo: "assets/prod-ors-mousse.jpg",
    desc: "Fast-drying foaming mousse for wraps, sets and moulded styles — hold and body with olive-oil moisture." },
  { id: "p15", brand: "ORS", name: "Hair Mayonnaise Treatment", size: "16 oz / 454 g", category: "wash", price: 23.98, photo: "assets/prod-ors-mayo.jpg",
    desc: "Protein-rich conditioning treatment with egg protein and olive oil to help strengthen and restore stressed hair." },
  { id: "p16", brand: "African Pride", name: "Moisture Miracle Leave-In Cream", size: "15 oz / 425 g", category: "braid", price: 22.98, photo: "assets/prod-ap-leavein.jpg",
    desc: "Coconut and baobab leave-in cream that softens and moisturises curls and coils — ideal for refreshing braids and twists." },
  { id: "p17", brand: "African Pride", name: "Shea Miracle Moisture Intense Curl Cream", size: "12 oz / 340 g", category: "gels", price: 20.98, photo: "assets/prod-ap-shea.jpg",
    desc: "Shea-butter curl cream for definition, elongation and frizz control on twist-outs and braid-outs." },
  { id: "p18", brand: "Aunt Jackie’s", name: "Curl La La Defining Curl Custard", size: "15 oz / 426 g", category: "gels", price: 24.98, photo: "assets/prod-aj-curllala.jpg",
    desc: "The beloved pink custard — defines curls and coils with moisture-rich hold and no sticky residue." },
  { id: "p19", brand: "Aunt Jackie’s", name: "Don’t Shrink Flaxseed Elongating Curling Gel", size: "15 oz / 426 g", category: "gels", price: 25.98, photo: "assets/prod-aj-dontshrink.jpg",
    desc: "Flaxseed gel that stretches curls and fights shrinkage while keeping definition soft and touchable." },
  { id: "p20", brand: "Aunt Jackie’s", name: "Quench Moisture Intensive Leave-In Conditioner", size: "12 fl oz / 355 ml", category: "wash", price: 23.98, photo: "assets/prod-aj-quench.jpg",
    desc: "Shea butter and olive oil leave-in that detangles and drenches dry hair — the first step of Carring’s moisture routine." },
  { id: "p21", brand: "Lottabody", name: "Wrap Me Foaming Mousse — Coconut & Shea Oils", size: "7 oz / 207 ml", category: "gels", price: 19.98, photo: "assets/prod-lotta-wrapme.jpg",
    desc: "The mousse behind flawless wraps, moulds and roller sets — coconut and shea oils for hold with softness." },
  { id: "p22", brand: "Lottabody", name: "Milk & Honey Refine Me Curl Defining Mousse", size: "8 oz / 236 ml", category: "gels", price: 21.98, photo: "assets/prod-lotta-milkhoney.jpg",
    desc: "Lightweight defining mousse with milk protein and honey for bouncy, frizz-controlled curls and waves." },
  { id: "p23", brand: "Blue Magic", name: "Coconut Oil Hair Conditioner", size: "12 oz / 340 g", category: "oils", price: 16.98, photo: "assets/prod-bm-coconut.jpg",
    desc: "A generations-old classic — coconut oil pomade conditioner that adds moisture and shine to hair and scalp." },
  { id: "p24", brand: "Blue Magic", name: "Bergamot Hair & Scalp Conditioner", size: "12 oz / 340 g", category: "oils", price: 16.98, photo: "assets/prod-bm-bergamot.jpg",
    desc: "The original bergamot formula for dry scalp relief and lasting shine — a staple on beauty-supply shelves for decades." },
  { id: "p25", brand: "durag.store", name: "Silky Satin Bonnet — Double Layer, Black", size: "One size · adjustable tie", category: "satin", price: 29.98, photo: "assets/prod-bonnet-black.jpg",
    desc: "Double-layer satin bonnet that stays on all night to protect braids, silk presses and curls from friction and dryness. From durag.store." },
  { id: "p26", brand: "durag.store", name: "Silky Durag — Gold", size: "One size · extra-long tails", category: "satin", price: 25.98, photo: "assets/prod-durag-gold.jpg",
    desc: "Premium silky durag with long tails for compression and wave care — in HAIR BY CARRING gold. From durag.store." },
  { id: "p27", brand: "durag.store", name: "Satin Bonnet — Jumbo, Champagne", size: "Jumbo · fits braids & locs", category: "satin", price: 33.98, photo: "assets/prod-bonnet-champagne.jpg",
    desc: "Extra-roomy jumbo bonnet made for long braids, twists and locs — satin protection without squashing the style. From durag.store." },
  { id: "p28", brand: "HAIR BY CARRING", name: "Braid Care Bundle (Proposed)", size: "3-piece set", category: "bundles", price: 69.98, photo: null,
    desc: "Carring’s proposed braid-day set: Shine ’n Jam for the install, ORS Olive Oil Sheen to keep it fresh, and a jumbo satin bonnet to protect it at night. Final contents confirmed at launch." },
  { id: "p29", brand: "HAIR BY CARRING", name: "Satin Protection Bundle (Proposed)", size: "3-piece set", category: "bundles", price: 79.98, photo: null,
    desc: "Proposed overnight-protection set from durag.store: double-layer bonnet, silky durag and jumbo bonnet — one for every style in rotation. Final contents confirmed at launch." },
  { id: "p30", brand: "HAIR BY CARRING", name: "Wash Day Bundle (Proposed)", size: "3-piece set", category: "bundles", price: 85.98, photo: null,
    desc: "Proposed wash-day trio: Mielle Rosemary Mint Shampoo, Aunt Jackie’s Quench Leave-In and Mielle Rosemary Mint Oil — cleanse, condition, seal. Final contents confirmed at launch." },
  { id: "p31", brand: "durag.store", name: "Designer Print Durag — Money Print", size: "One size · extra-long tails", category: "satin", price: 29.98, photo: "assets/durag-money.jpg",
    desc: "Statement money-print silky durag with extra-long tails for compression and wave care. Photo supplied by Trav from the durag.store range." },
  { id: "p32", brand: "durag.store", name: "Shark Print Durag — Black", size: "One size · extra-long tails", category: "satin", price: 29.98, photo: "assets/durag-shark.jpg",
    desc: "Bold black shark-print durag — the street-style favourite for waves, braids and overnight protection. Photo supplied by Trav from the durag.store range." },
  { id: "p33", brand: "durag.store", name: "Designer Print Durags — Assorted Styles", size: "Camo, paisley, Backwoods & more prints", category: "satin", price: 29.98, photo: "assets/durag-lineup.jpg",
    desc: "The print lineup: camo, paisley, shark and more designer prints with long tails and a silky finish. Photo supplied by Trav from the durag.store range." },
  { id: "p34", brand: "durag.store", name: "Gold Roses Durag", size: "One size · extra-long tails", category: "satin", price: 29.98, photo: "assets/durag-roses.jpg",
    desc: "Black durag covered in gold roses — protection with a luxury finish, right in HAIR BY CARRING colours. Photo supplied by Trav from the durag.store range." },
  { id: "p35", brand: "durag.store", name: "Satin Durag Kit — 4 Pieces", size: "4 durags · black, white & red", category: "satin", price: 49.98, photo: "assets/satin-kit4.jpg",
    desc: "Four-piece satin durag kit in black, white and red — a fresh one for every day of the rotation. Photo supplied by Trav from the durag.store range." },
  { id: "p36", brand: "durag.store", name: "Satin 3-Piece Set — Black", size: "Durag + bonnet + wave cap", category: "satin", price: 55.98, photo: "assets/satin-set-black.jpg",
    desc: "The complete overnight set in black satin: a long-tail durag, a roomy bonnet and a wave cap — every style covered. Photo supplied by Trav from the durag.store range." },
  { id: "p37", brand: "durag.store", name: "Satin 3-Piece Set — Sapphire Blue", size: "Durag + bonnet + wave cap", category: "satin", price: 55.98, photo: "assets/satin-set-blue.jpg",
    desc: "The complete overnight set in rich sapphire-blue satin: durag, bonnet and wave cap for friction-free sleep and longer-lasting styles. Photo supplied by Trav from the durag.store range." }
];

const PAGE_SIZE = 12;
const STANDARD_SHIPPING = 9.99; // flat Canada-wide rate set by Trav
const ORDER_EMAIL = "carringcarring@hotmail.com"; // booking + order email (confirmed by Trav, Dec 4, 2026)
const TAX_RATE = 0.13;

const state = { category: "", brand: "", query: "", shown: PAGE_SIZE };
const cart = new Map(); // product id -> qty, kept on the visitor's own device
try { (JSON.parse(localStorage.getItem("hbc-cart") || "[]")).forEach(([id,q]) => { if (PRODUCTS.some(p=>p.id===id) && q>0) cart.set(id,q); }); } catch(e) {}
function saveCart(){ try { localStorage.setItem("hbc-cart", JSON.stringify([...cart.entries()])); } catch(e) {} }

const $ = (s) => document.querySelector(s);
const money = (n) => "$" + n.toFixed(2);
const catName = (id) => (CATEGORIES.find((c) => c.id === id) || {}).name || id;
const initials = (p) => p.brand.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

/* ---------- Category tiles + chips ---------- */
function renderCategories() {
  if ($("#catGrid")) $("#catGrid").innerHTML = CATEGORIES.map((c) => {
    const n = PRODUCTS.filter((p) => p.category === c.id).length;
    return `<a class="cat-tile" href="shop.html?cat=${c.id}">
      <span class="cat-ico" aria-hidden="true">◆</span>
      <span class="cat-name">${c.name}</span>
      <span class="cat-count">${n} item${n === 1 ? "" : "s"} · ${c.blurb}</span>
    </a>`;
  }).join("");
  if ($("#chipRow")) $("#chipRow").innerHTML =
    `<button class="chip" type="button" data-chip="" aria-pressed="true">All</button>` +
    CATEGORIES.map((c) => `<button class="chip" type="button" data-chip="${c.id}" aria-pressed="false">${c.name}</button>`).join("");
}

function setCategory(id) {
  state.category = id; state.shown = PAGE_SIZE;
  document.querySelectorAll("[data-chip]").forEach((ch) =>
    ch.setAttribute("aria-pressed", String(ch.dataset.chip === id)));
  renderProducts();
}

/* ---------- Products ---------- */
function filtered() {
  const q = state.query.trim().toLowerCase();
  return PRODUCTS.filter((p) => {
    if (state.category && p.category !== state.category) return false;
    if (state.brand && p.brand !== state.brand) return false;
    if (q && !(p.brand + " " + p.name + " " + catName(p.category)).toLowerCase().includes(q)) return false;
    return true;
  });
}

function cardHTML(p) {
  const photo = p.photo
    ? `<button class="card-photo" type="button" data-view="${p.id}" aria-label="View ${p.name}"><img src="${p.photo}" alt="${p.name} — product photo" loading="lazy" style="width:100%;height:100%;object-fit:cover" /></button>`
    : `<button class="card-photo" type="button" data-view="${p.id}" aria-label="View ${p.name} (photo pending)">
         <span class="initials" aria-hidden="true">${initials(p)}</span>
         <span class="pending">Photo pending</span>
       </button>`;
  return `<article class="card">
    ${photo}
    <div class="card-body">
      <span class="card-brand">${p.brand}</span>
      <span class="card-name">${p.name}</span>
      <span class="card-size">${p.size}</span>
      <span class="card-price">${money(p.price)}<span class="sample-tag">CAD</span></span>
      <button class="add-btn" type="button" data-add="${p.id}">Add to cart</button><button class="add-btn" type="button" data-buy="${p.id}" style="background:#d4af37;color:#100d07">Buy Now</button>
    </div>
  </article>`;
}

function renderProducts() {
  if (!$('#productGrid')) return;
  const list = filtered();
  const visible = list.slice(0, state.shown);
  $("#productGrid").innerHTML = visible.map(cardHTML).join("");
  $("#emptyState").hidden = list.length > 0;
  $("#loadMore").style.display = list.length > state.shown ? "" : "none";
  $("#resultLine").textContent =
    `Showing ${visible.length} of ${list.length} products` +
    (state.category ? ` in ${catName(state.category)}` : "") +
    (state.brand ? ` · ${state.brand}` : "") +
    (state.query ? ` · “${state.query}”` : "");
}

/* ---------- Shelf sellers (niche picks) ----------
   A curated shortlist drawn from the same representative
   catalogue above — the fast-moving essentials, each with a
   plain-language note on why it sells. Bundle photos stay pending until Carring confirms them. */
const SHELF_PICKS = [
  { id: "p01", tag: "Braid gel", why: "The tub every braider keeps in reach — clean parts, firm grip, no flakes. It moves because installs simply don’t happen without it." },
  { id: "p02", tag: "Edge control", why: "The finishing touch clients ask for by name. A small tub with constant rebuys — laid edges are a daily habit, not a one-time buy." },
  { id: "p10", tag: "Lace & wig care", why: "Install-day essential — the spray that makes lace disappear into the skin. Wig wearers restock it every few installs." },
  { id: "p06", tag: "Scalp oil", why: "The oil everyone asks about. Scalp care under braids, wigs and weaves — a small bottle with a big repeat crowd." },
  { id: "p21", tag: "Setting mousse", why: "The foam behind flawless wraps, moulds and silk-press finishes — a wash-day staple that never sits on the shelf for long." },
  { id: "p36", tag: "Satin protection", why: "The add-on that sells with every install — durag, bonnet and wave cap in one set, so the style is protected overnight and lasts weeks longer. From durag.store." }
];

function shelfCardHTML(pick) {
  const p = PRODUCTS.find((x) => x.id === pick.id);
  if (!p) return "";
  const photo = p.photo
    ? `<button class="card-photo" type="button" data-view="${p.id}" aria-label="View ${p.name}"><img src="${p.photo}" alt="${p.name} — product photo" loading="lazy" style="width:100%;height:100%;object-fit:cover" /></button>`
    : `<button class="card-photo" type="button" data-view="${p.id}" aria-label="View ${p.name} (photo pending)">
         <span class="initials" aria-hidden="true">${initials(p)}</span>
         <span class="pending">Photo pending</span>
       </button>`;
  return `<article class="card">
    ${photo}
    <div class="card-body">
      <span class="shelf-badge">${pick.tag}</span>
      <span class="card-brand">${p.brand}</span>
      <span class="card-name">${p.name}</span>
      <span class="card-size">${p.size}</span>
      <p class="why-note"><strong>Why it moves</strong>${pick.why}</p>
      <span class="card-price">${money(p.price)}<span class="sample-tag">CAD</span></span>
      <button class="add-btn" type="button" data-add="${p.id}">Add to cart</button><button class="add-btn" type="button" data-buy="${p.id}" style="background:#d4af37;color:#100d07">Buy Now</button>
    </div>
  </article>`;
}

function renderShelf() {
  if ($("#shelfGrid")) $("#shelfGrid").innerHTML = SHELF_PICKS.map(shelfCardHTML).join("");
}

/* ---------- Product dialog ---------- */
let dialogProduct = null;
function openProduct(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  dialogProduct = p;
  $("#pdBrand").textContent = p.brand + " · " + catName(p.category);
  $("#pdName").textContent = p.name;
  $("#pdSize").textContent = p.size;
  $("#pdInitials").textContent = initials(p);
  const pdImg = $("#pdImg");
  if (p.photo) {
    pdImg.src = p.photo;
    pdImg.alt = p.name + " — product photo";
    pdImg.style.display = "block";
    $("#pdPhoto").style.aspectRatio = "1 / 1";
    $("#pdInitials").style.display = "none";
    $("#pdPendingLabel").style.display = "none";
    $("#pdPendingNote").style.display = "none";
  } else {
    pdImg.removeAttribute("src");
    pdImg.style.display = "none";
    $("#pdPhoto").style.aspectRatio = "";
    $("#pdInitials").style.display = "";
    $("#pdPendingLabel").style.display = "";
    $("#pdPendingNote").style.display = "";
  }
  $("#pdDesc").textContent = p.desc;
  $("#pdPrice").textContent = money(p.price);
  $("#productDialog").showModal();
}

/* ---------- Cart ---------- */
function cartQty() { let n = 0; cart.forEach((q) => (n += q)); return n; }
function cartSubtotal() { let s = 0; cart.forEach((q, id) => { const p = PRODUCTS.find((x) => x.id === id); if (p) s += p.price * q; }); return s; }

function syncCartBadges() {
  if ($("#cartCount")) $("#cartCount").textContent = cartQty();
  if ($("#cartCountMobile")) $("#cartCountMobile").textContent = cartQty();
}

function addToCart(id, btn) {
  cart.set(id, (cart.get(id) || 0) + 1);
  syncCartBadges(); renderCart();
  if (btn) { const old = btn.textContent; btn.textContent = "Added ✓"; btn.classList.add("added"); setTimeout(() => { btn.textContent = old; btn.classList.remove("added"); }, 1200); }
  const p = PRODUCTS.find((x) => x.id === id);
  showToast((p ? p.name : "Item") + " added to cart");
}

function renderCart() {
  saveCart();
  if (!$('#cartLines')) { syncCartBadges(); return; }
  const lines = $("#cartLines");
  const empty = cart.size === 0;
  $("#cartEmpty").hidden = !empty;
  $("#cartMain").hidden = empty;
  lines.innerHTML = [...cart.entries()].map(([id, qty]) => {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return "";
    return `<div class="cart-line">
      <div class="cl-info">
        <div class="cl-name">${p.name}</div>
        <div class="cl-size">${p.brand} · ${p.size} · ${money(p.price)}</div>
        <div style="margin-top:8px">
          <span class="qty">
            <button type="button" data-dec="${id}" aria-label="Decrease quantity of ${p.name}">−</button>
            <output aria-label="Quantity">${qty}</output>
            <button type="button" data-inc="${id}" aria-label="Increase quantity of ${p.name}">+</button>
          </span>
        </div>
      </div>
      <div class="cl-right">
        <div class="cl-line-total">${money(p.price * qty)}</div>
        <button class="cl-remove" type="button" data-remove="${id}">Remove</button>
      </div>
    </div>`;
  }).join("");
  updateTotals();
}

function fulfilment() {
  const el = document.querySelector('input[name="fulfil"]:checked');
  return el ? el.value : "pickup";
}

function updateTotals() {
  const sub = cartSubtotal();
  const mode = fulfilment();
  let ship = 0, label = "Local pickup (Brampton)", shipText = money(0),
      note = "Estimated tax shown. Carring confirms availability, shipping and the final total before payment.";
  if (mode === "domestic") {
    ship = STANDARD_SHIPPING;
    label = "Standard shipping (Canada)";
    shipText = money(ship);
  } else if (mode === "worldwide") {
    ship = null; // rate confirmed by email before payment
    label = "Worldwide shipping";
    shipText = "Confirmed by email";
    note = "Worldwide shipping is added once your rate is confirmed by email — the total below is before worldwide shipping.";
  }
  const tax = (sub + (ship || 0)) * TAX_RATE;
  $("#tSubtotal").textContent = money(sub);
  $("#tShipLabel").textContent = label;
  $("#tShipping").textContent = shipText;
  $("#tTax").textContent = money(tax);
  $("#tTotal").textContent = money(sub + (ship || 0) + tax);
  $("#tNote").textContent = note;
}

/* ---------- Booking calendar ----------
   Pick a service, day and time; the request is sent privately
   by email or WhatsApp and Carring confirms the appointment. */
const BOOK_SERVICES = [
  { id: "braiding", name: "Braiding", desc: "Knotless, box braids, cornrows & more", mins: 240, price: 300 },
  { id: "styling", name: "Styling", desc: "Silk press, sleek ponytails, updos & occasion looks", mins: 90, price: 150 },
  { id: "lace", name: "Lace & Wig Care", desc: "Installs, melts & maintenance", mins: 120, price: 190 },
  { id: "consult", name: "Consultation", desc: "Talk styles, hair health & products with Carring", mins: 30, price: 0 }
];
const BOOK_SLOTS = ["9:00 AM", "10:30 AM", "12:00 PM", "1:30 PM", "3:00 PM", "4:30 PM", "6:00 PM", "7:30 PM"];
// Hours: Mon–Sat 9 AM–9 PM, Sunday 9 AM–5 PM (open 7 days, unless otherwise stated).
// Sunday last start is 4:30 PM, before the 5 PM close.
const SUNDAY_BOOK_SLOTS = ["9:00 AM", "10:30 AM", "12:00 PM", "1:30 PM", "3:00 PM", "4:30 PM"];
function slotsForDate(d) { return d && d.getDay() === 0 ? SUNDAY_BOOK_SLOTS : BOOK_SLOTS; }
const book = { service: null, date: null, slot: null, monthOffset: 0 };
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

function durText(mins) {
  if (mins < 60) return "About " + mins + " min";
  const h = Math.floor(mins / 60), m = mins % 60;
  return "About " + h + (h === 1 ? " hr" : " hrs") + (m ? " " + m + " min" : "");
}
function dateText(d) {
  return DAYS[d.getDay()] + ", " + MONTHS[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear();
}
function sameDay(a, b) { return a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }

function renderBookServices() {
  if ($("#bookServices")) $("#bookServices").innerHTML = BOOK_SERVICES.map((s) => `
    <button class="book-svc" type="button" data-bsvc="${s.id}" aria-pressed="${book.service === s.id}">
      <span class="bs-name">${s.name}</span>
      <span class="bs-desc">${s.desc}</span>
      <span class="bs-meta">${durText(s.mins)} · ${s.price === 0 ? "Free" : "from " + money(s.price)}</span>
    </button>`).join("");
}

function renderSlots() {
  const slots = slotsForDate(book.date);
  if (book.slot && !slots.includes(book.slot)) book.slot = null;
  if ($("#slotRow")) $("#slotRow").innerHTML = slots.map((t) =>
    `<button class="slot" type="button" data-slot="${t}" aria-pressed="${book.slot === t}">${t}</button>`).join("");
}
function syncBookingFormTimes() {
  const dateEl = document.getElementById("bfDate");
  const timeEl = document.getElementById("bfTime");
  if (!dateEl || !timeEl) return;
  const d = dateEl.value ? new Date(dateEl.value + "T12:00:00") : null;
  const allowed = slotsForDate(d);
  [...timeEl.options].forEach((o) => {
    if (o.value && !o.value.startsWith("Flexible")) o.disabled = !!d && !allowed.includes(o.value);
  });
  if (d && timeEl.value && !timeEl.value.startsWith("Flexible") && !allowed.includes(timeEl.value)) timeEl.value = "";
}

function renderCalendar() {
        if (!$('#calGrid')) return;
  const now = new Date();
  const view = new Date(now.getFullYear(), now.getMonth() + book.monthOffset, 1);
  $("#calTitle").textContent = MONTHS[view.getMonth()] + " " + view.getFullYear();
  $("#calPrev").disabled = book.monthOffset <= 0;
  $("#calNext").disabled = book.monthOffset >= 2;
  const firstDow = view.getDay();
  const daysInMonth = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let html = "";
  for (let i = 0; i < firstDow; i++) html += `<span aria-hidden="true"></span>`;
  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(view.getFullYear(), view.getMonth(), d);
    const closed = false; // Open 7 days: Mon–Sat 9–9, Sunday 9–5
    const past = date < today;
    const dis = closed || past;
    const label = dateText(date) + (closed ? " — closed" : past ? " — past" : "");
    html += `<button class="cal-day" type="button" data-day="${view.getFullYear()}-${view.getMonth()}-${d}" aria-pressed="${sameDay(book.date, date)}" aria-label="${label}" ${dis ? "disabled" : ""}>${d}</button>`;
  }
  $("#calGrid").innerHTML = html;
}

function renderBookSummary() {
        if (!$('#sumService')) return;
  const s = BOOK_SERVICES.find((x) => x.id === book.service);
  $("#sumService").textContent = s ? s.name : "Not chosen yet";
  $("#sumDate").textContent = book.date ? dateText(book.date) : "Not chosen yet";
  $("#sumTime").textContent = book.slot || "Not chosen yet";
  $("#sumDur").textContent = s ? durText(s.mins) : "—";
  const total = s ? s.price : 0;
  $("#sumTotal").textContent = s && s.price === 0 ? "$0.00 (free)" : money(total);
  $("#sumDeposit").textContent = money(Math.round(total * 0.25 * 100) / 100);
  $("#bookHint").textContent = s && book.date && book.slot
    ? "That’s everything — email the request privately below (or DM Carring on Instagram) and she’ll confirm if that day and time really work."
    : "Choose a service, a day and a time — your estimate appears here as you go.";
}

function selectBookService(id) {
  book.service = id;
  renderBookServices(); renderBookSummary();
}

let toastTimer = null;
function showToast(msg) {
  const t = $("#toast"); if (!t) return;
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ---------- Wiring (works on every page) ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(location.search);
  const catParam = params.get("cat");
  if (catParam && CATEGORIES.some(c => c.id === catParam)) state.category = catParam;

  if ($("#brandSelect")) {
    const brands = [...new Set(PRODUCTS.map(p => p.brand))].sort();
    $("#brandSelect").innerHTML = `<option value="">All brands</option>` + brands.map(b => `<option value="${b}">${b}</option>`).join("");
    $("#brandSelect").addEventListener("change", e => { state.brand = e.target.value; state.shown = PAGE_SIZE; renderProducts(); });
  }
  renderCategories();
  if (state.category) setCategory(state.category); else renderProducts();
  renderShelf();
  renderCart();
  syncCartBadges();

  const on = (sel, ev, fn) => { const el = $(sel); if (el) el.addEventListener(ev, fn); };
  on("#chipRow", "click", e => { const c = e.target.closest("[data-chip]"); if (c) setCategory(c.dataset.chip); });
  on("#searchInput", "input", e => { state.query = e.target.value; state.shown = PAGE_SIZE; renderProducts(); });
  on("#loadMore", "click", () => { state.shown += PAGE_SIZE; renderProducts(); });
  const gridClick = e => {
    const add = e.target.closest("[data-add]");
    if (add) { addToCart(add.dataset.add, add); return; }
    const buy = e.target.closest("[data-buy]"); if (buy) { addToCart(buy.dataset.buy, buy); goCheckout(); return; }
    const view = e.target.closest("[data-view]");
    if (view) openProduct(view.dataset.view);
  };
  on("#productGrid", "click", gridClick);
  on("#shelfGrid", "click", gridClick);
  on("#pdAdd", "click", () => { if (dialogProduct) { addToCart(dialogProduct.id); $("#productDialog").close(); } });

  const openCart = () => { renderCart(); $("#cartDialog").showModal(); };
  on("#cartOpen", "click", openCart);
  on("#cartOpenMobile", "click", openCart);
  on("#cartLines", "click", e => {
    const inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]"), rem = e.target.closest("[data-remove]");
    if (inc) cart.set(inc.dataset.inc, cart.get(inc.dataset.inc) + 1);
    if (dec) { const id = dec.dataset.dec, q = cart.get(id) - 1; q <= 0 ? cart.delete(id) : cart.set(id, q); }
    if (rem) cart.delete(rem.dataset.remove);
    if (inc || dec || rem) { syncCartBadges(); renderCart(); }
  });
  document.querySelectorAll('input[name="fulfil"]').forEach(r => r.addEventListener("change", updateTotals));
  on("#emailOrderBtn", "click", () => {
    if (!cart.size) { showToast("Your cart is empty — add something first"); return; }
    const mode = fulfilment();
    const modeText = mode === "pickup" ? "Local pickup — Brampton (free)"
      : mode === "domestic" ? "Standard shipping — Canada ($9.99)"
      : "Worldwide shipping (rate to be confirmed by email)";
    const lines = [...cart.entries()].map(([id, qty]) => {
      const p = PRODUCTS.find(x => x.id === id);
      return p ? qty + " × " + p.brand + " " + p.name + " (" + p.size + ") — " + money(p.price * qty) : "";
    }).filter(Boolean);
    const sub = cartSubtotal();
    const ship = mode === "domestic" ? STANDARD_SHIPPING : mode === "pickup" ? 0 : null;
    const tax = (sub + (ship || 0)) * TAX_RATE;
    const total = sub + (ship || 0) + tax;
    const body = ["Hi Carring! I'd like to order from HAIR BY CARRING:", "", ...lines, "",
      "How I'll get it: " + modeText,
      "Subtotal: " + money(sub),
      "Shipping: " + (ship === null ? "to be confirmed" : money(ship)),
      "Estimated tax (13% HST): " + money(tax),
      "Total (CAD): " + money(total) + (ship === null ? " + worldwide shipping" : ""),
      "", "Name:", "Address (for shipping):"].join("\n");
    const n = cartQty();
    window.location.href = "mailto:" + ORDER_EMAIL +
      "?subject=" + encodeURIComponent("HAIR BY CARRING — order (" + n + " item" + (n === 1 ? "" : "s") + ")") +
      "&body=" + encodeURIComponent(body);
  });
  on("#waOrderBtn", "click", () => {
    if (!cart.size) { showToast("Your cart is empty — add something first"); return; }
    const lines = [...cart.entries()].map(([id, qty]) => {
      const p = PRODUCTS.find(x => x.id === id);
      return p ? qty + " × " + p.brand + " " + p.name + " — " + money(p.price * qty) : "";
    }).filter(Boolean);
    const body = ["Hi Carring! I'd like to order from HAIR BY CARRING:", "", ...lines, "",
      "Subtotal (CAD): " + money(cartSubtotal()),
      "Pickup or shipping to be confirmed. Thank you!"].join("\n");
    window.open("https://wa.me/16478921071?text=" + encodeURIComponent(body), "_blank", "noopener");
  });

  /* Booking page */
  renderBookServices(); renderCalendar(); renderSlots(); renderBookSummary(); syncBookingFormTimes();
  on("#bfDate", "change", syncBookingFormTimes);
  const svcParam = params.get("service");
  if (svcParam && BOOK_SERVICES.some(s => s.id === svcParam)) selectBookService(svcParam);
  on("#bookServices", "click", e => { const b = e.target.closest("[data-bsvc]"); if (b) selectBookService(b.dataset.bsvc); });
  on("#calGrid", "click", e => {
    const d = e.target.closest("[data-day]");
    if (d && !d.disabled) { const p = d.dataset.day.split("-").map(Number); book.date = new Date(p[0], p[1], p[2]); renderCalendar(); renderSlots(); renderBookSummary(); }
  });
  on("#calPrev", "click", () => { if (book.monthOffset > 0) { book.monthOffset--; renderCalendar(); } });
  on("#calNext", "click", () => { if (book.monthOffset < 2) { book.monthOffset++; renderCalendar(); } });
  on("#slotRow", "click", e => { const s = e.target.closest("[data-slot]"); if (s) { book.slot = s.dataset.slot; renderSlots(); renderBookSummary(); } });
  on("#emailBookBtn", "click", () => {
    const s = BOOK_SERVICES.find(x => x.id === book.service);
    if (!s || !book.date || !book.slot) { showToast("Pick a service, a day and a time first — then email the request"); return; }
    const body = ["Hi Carring! I'd like to book a private appointment at HAIR BY CARRING:", "",
      "Service: " + s.name, "Day: " + dateText(book.date), "Time: " + book.slot,
      "Time in the chair: " + durText(s.mins),
      "Estimated total: " + (s.price === 0 ? "$0.00 (free)" : money(s.price)),
      "Deposit to hold the spot (25%): " + money(Math.round(s.price * 0.25 * 100) / 100),
      "", "Name:", "Phone (for your reply):"].join("\n");
    window.location.href = "mailto:" + ORDER_EMAIL +
      "?subject=" + encodeURIComponent("HAIR BY CARRING — private booking request: " + s.name) +
      "&body=" + encodeURIComponent(body);
  });
  on("#waBookBtn", "click", () => {
    const s = BOOK_SERVICES.find(x => x.id === book.service);
    if (!s || !book.date || !book.slot) { showToast("Pick a service, a day and a time first — then send by WhatsApp"); return; }
    const body = ["Hi Carring! I'd like to book a private appointment at HAIR BY CARRING:", "",
      "Service: " + s.name, "Day: " + dateText(book.date), "Time: " + book.slot, "",
      "Please reply to confirm. Thank you!"].join("\n");
    window.open("https://wa.me/16478921071?text=" + encodeURIComponent(body), "_blank", "noopener");
  });

  /* Booking request form -> mailto / WhatsApp (nothing stored) */
  function bookingRequestText() {
    const v = id => document.getElementById(id).value.trim();
    const missing = [];
    if (!v("bfName")) missing.push("your name");
    if (!v("bfPhone")) missing.push("your phone number");
    if (!v("bfService")) missing.push("a service");
    if (!v("bfDate")) missing.push("a preferred day");
    if (!v("bfTime")) missing.push("a preferred time");
    if (missing.length) { showToast("Please add " + missing.join(", ") + " first"); return null; }
    const d = new Date(v("bfDate") + "T12:00:00");
    if (d.getDay() === 0 && !v("bfTime").startsWith("Flexible") && !SUNDAY_BOOK_SLOTS.includes(v("bfTime"))) {
      showToast("Sunday hours are 9 AM – 5 PM — please pick a start time before 5 PM"); return null;
    }
    const lines = ["Hi Carring! I'd like to book a private appointment at HAIR BY CARRING:", "",
      "Name: " + v("bfName"), "Phone: " + v("bfPhone"), "Service: " + v("bfService"),
      "Preferred day: " + dateText(d), "Preferred time: " + v("bfTime")];
    if (v("bfNotes")) lines.push("", "Notes: " + v("bfNotes"));
    lines.push("", "Please reply to confirm. Thank you!");
    return lines.join("\n");
  }
  on("#bookRequestForm", "submit", e => {
    e.preventDefault();
    const body = bookingRequestText(); if (!body) return;
    window.location.href = "mailto:" + ORDER_EMAIL +
      "?subject=" + encodeURIComponent("HAIR BY CARRING — booking request") +
      "&body=" + encodeURIComponent(body);
  });
  on("#bfWhatsApp", "click", () => {
    const body = bookingRequestText(); if (!body) return;
    window.open("https://wa.me/16478921071?text=" + encodeURIComponent(body), "_blank", "noopener");
  });

  document.querySelectorAll("dialog [data-close]").forEach(b =>
    b.addEventListener("click", () => b.closest("dialog").close()));
  document.querySelectorAll("dialog").forEach(d =>
    d.addEventListener("click", e => { if (e.target === d) d.close(); }));
});

function goCheckout(){let c=[];try{c=JSON.parse(localStorage.getItem("hbc-cat-cart")||"[]")}catch(e){}cart.forEach((q,id)=>{const p=PRODUCTS.find(x=>x.id===id);if(!p)return;let f=c.find(y=>y.sku===id);if(f)f.qty+=q;else c.push({sku:id,name:p.name,price:p.price,qty:q})});localStorage.setItem("hbc-cat-cart",JSON.stringify(c));location.href="checkout.html"}
document.addEventListener("DOMContentLoaded",()=>{const wa=document.querySelector("#waOrderBtn");if(wa&&!document.querySelector("#checkoutBtn")){const b=document.createElement("button");b.id="checkoutBtn";b.type="button";b.className="btn btn-gold btn-block";b.textContent="Check Out on This Site";b.style.marginTop="10px";b.onclick=goCheckout;wa.parentNode.insertBefore(b,wa)}});
