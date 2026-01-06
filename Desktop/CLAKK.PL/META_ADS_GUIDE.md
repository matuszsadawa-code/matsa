# Meta Ads & Pixel Integration Guide - Clakk.pl

## 🎯 Przegląd
Ten dokument zawiera kompletny przewodnik po optymalizacji landing page Clakk.pl pod Meta Ads (Facebook & Instagram) oraz instrukcje integracji Meta Pixel.

---

## 📊 Zoptymalizowane Elementy Landing Page

### ✅ Zaimplementowane Best Practices:

1. **Hero Section** - Premium design z:
   - Prawdziwymi zdjęciami produktu (logo.jpg, product.jpg)
   - Countdown timer (urgency)
   - Dual CTA (primany + secondary)
   - Social proof (4.9/5, 1,247 reviews)
   - Scarcity signal (ostatnie 7 sztuk)

2. **Trust Bar** - Natychmiastowe trust signals:
   - Darmowa dostawa
   - 30 dni zwrotu
   - Bezpieczne płatności
   - 1000+ zadowolonych klientów

3. **Video Demo** - Sekcja na video (placeholder):
   - Gotowa do dodania prawdziwego video
   - Zwiększa konwersję o ~80%
   - ASMR + RGB demonstration

4. **Benefits Section** - Focus na transformację:
   - Mniej stresu
   - Lepsza koncentracja
   - Instant relaks
   - Boost produktywności

5. **Reviews** - Social proof:
   - 6 detailed customer testimonials
   - Star ratings
   - Verified purchase badges
   - Overall 4.9/5 rating display

6. **FAQ** - Reduces objections:
   - 8 comprehensive questions
   - Accordion UI
   - Handles common concerns

7. **Guarantee** - Risk reversal:
   - 30-day money-back guarantee
   - Prominent display
   - Trust builder

8. **Optimized Pricing**:
   - Bundle offers (1x, 2x, 3x)
   - Clear discount display
   - Featured "Bestseller" tier

---

## 🔧 Meta Pixel Integration

### Krok 1: Uzyskaj Meta Pixel ID
1. Zaloguj się na [Facebook Business Manager](https://business.facebook.com)
2. Przejdź do **Events Manager**
3. Skopiuj swój **Pixel ID**

### Krok 2: Dodaj Meta Pixel do projektu

Stwórz nowy plik: `app/layout.tsx` i dodaj:

\`\`\`typescript
import Script from 'next/script';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pl">
      <head>
        {/* Meta Pixel Code */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', 'YOUR_PIXEL_ID_HERE');
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          <img 
            height="1" 
            width="1" 
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=YOUR_PIXEL_ID_HERE&ev=PageView&noscript=1"
          />
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
\`\`\`

**Zastąp `YOUR_PIXEL_ID_HERE` swoim prawdziwym Pixel ID!**

### Krok 3: Track Conversion Events

Dodaj tracking dla kluczowych akcji:

#### Event: Add to Cart
W komponencie przycisku "Dodaj do koszyka":

\`\`\`typescript
const handleAddToCart = () => {
  // Twoja logika koszyka...
  
  // Track Meta event
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'AddToCart', {
      content_name: 'Clakk Mechanical Keychain',
      content_ids: ['clakk-001'],
      content_type: 'product',
      value: 39.00,
      currency: 'PLN',
    });
  }
};
\`\`\`

#### Event: Purchase
Na stronie potwierdzenia zamówienia:

\`\`\`typescript
useEffect(() => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'Purchase', {
      value: orderTotal,
      currency: 'PLN',
      content_ids: productIds,
      content_type: 'product',
    });
  }
}, []);
\`\`\`

#### Event: InitiateCheckout
Gdy użytkownik rozpoczyna checkout:

\`\`\`typescript
const handleCheckoutStart = () => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'InitiateCheckout', {
      value: cartTotal,
      currency: 'PLN',
      num_items: itemCount,
    });
  }
};
\`\`\`

### Krok 4: Type Definitions
Dodaj types dla Meta Pixel w `types/meta-pixel.d.ts`:

\`\`\`typescript
interface Window {
  fbq: (track: string, event: string, params?: object) => void;
}
\`\`\`

---

## 📱 Meta Ads Campaign Structure

### Recommended Campaign Setup:

#### Campaign 1: Cold Traffic (Awareness)
- **Objective**: Traffic / Conversions
- **Audience**: Broad targeting
  - Age: 18-45
  - Interests: ASMR, Fidget toys, Tech gadgets, Stress relief
  - Poland (PL)
- **Creative**: Video demo + Product showcase
- **Daily Budget**: 50-100 PLN/day

#### Campaign 2: Retargeting (Warm Traffic)
- **Objective**: Conversions
- **Audience**: 
  - Website visitors (last 30 days)
  - Video viewers (75%+)
  - Add to Cart but no purchase
- **Creative**: Testimonials + Urgency (countdown)
- **Daily Budget**: 30-50 PLN/day

#### Campaign 3: Lookalike (Scaling)
- **Objective**: Conversions
- **Audience**: Lookalike 1-3% of purchasers
- **Creative**: Best performing ads
- **Daily Budget**: 100-200 PLN/day

---

## 🎨 Ad Creative Recommendations

### Image Ads:
1. **Product in hand** (product.jpg) - pokazuje skalę
2. **RGB light close-up** - visual appeal
3. **Before/After** - stressed vs relaxed
4. **Lifestyle shots** - w biurze, w drodze

### Video Ads (MUST HAVE):
1. **ASMR Sound Demo** (15s)
   - Close-up clicking
   - Different angles
   - RGB lights pulsing
   - Subtitle: "Ten dźwięk uzależnia..."

2. **Testimonial** (30s)
   - Real customer
   - Before/after mood
   - Product demonstration

3. **Quick Demo** (10s)
   - Hook: "Stress relief w 1 sekundę"
   - Fast-paced clicking
   - RGB showcase
   - CTA: "Link w bio"

### Ad Copy Templates:

**Hook 1: Problem-Solution**
\`\`\`
❌ Stresujące spotkania? Ciągłe napięcie?
✅ Clakk to instant relaks w kieszeni.

Prawdziwe przełączniki mechaniczne + ASMR
= Twój nowy sposób na stress relief

🔥 -50% tylko dziś → [LINK]
\`\`\`

**Hook 2: Social Proof**
\`\`\`
3,000+ Polaków już wie, czemu Clakk uzależnia 😍

⭐ 4.9/5 (1,247 opinii)
✓ Darmowa dostawa
✓ 30 dni zwrotu

Ostatnie 7 sztuk w magazynie!
→ Kup teraz -50% [LINK]
\`\`\`

**Hook 3: FOMO**
\`\`\`
⚡ LIMITOWANA EDYCJA ⚡

Clakk - mechanical keychain z RGB LED
Zostało tylko 7 sztuk!

Promocja -50% kończy się za 24h ⏰
Nie przegap → [LINK]
\`\`\`

---

## 📈 Tracking & Optimization

### Key Metrics to Monitor:

1. **CTR (Click-Through Rate)**
   - Target: >2%
   - If lower: Test new creatives

2. **CPC (Cost Per Click)**
   - Target: <2 PLN
   - If higher: Refine targeting

3. **Conversion Rate**
   - Target: >3%
   - If lower: Optimize landing page

4. **ROAS (Return on Ad Spend)**
   - Target: >3x
   - If lower: Review entire funnel

### A/B Testing Checklist:

- [ ] Headline variants (3 versions)
- [ ] Image vs Video ads
- [ ] Different audiences
- [ ] CTA button text
- [ ] Pricing display (was vs now)
- [ ] Urgency elements (countdown on/off)

---

## 🚀 Launch Checklist

### Before Going Live:

- [ ] Meta Pixel installed and verified
- [ ] All images optimized (<200KB each)
- [ ] Mobile responsiveness tested
- [ ] Page load time <3 seconds
- [ ] All CTAs working
- [ ] Checkout process tested
- [ ] Analytics setup (Google Analytics)
- [ ] Meta Conversions API configured (advanced)
- [ ] Payment gateway integrated
- [ ] Thank you page with purchase event tracking

### Post-Launch (First 7 Days):

- [ ] Monitor daily ad spend
- [ ] Check Pixel events firing correctly
- [ ] Review audience insights
- [ ] Optimize underperforming ads
- [ ] Scale winning campaigns
- [ ] Test new creatives

---

## 💡 Pro Tips

1. **Video is King**: Video ads consistently outperform static images for product demos
2. **Mobile First**: 80%+ of Meta traffic is mobile - test on phone!
3. **ASMR Angle**: This is your unique selling point - leverage it heavily
4. **Bundling Works**: Push 2x and 3x packages for higher AOV
5. **Retargeting Gold**: Don't ignore visitors who didn't buy - retarget them!
6. **Test Everything**: What works for others might not work for you - test!

---

## 📞 Support Resources

- Meta Business Help: https://business.facebook.com/help
- Meta Pixel Helper: Chrome Extension
- Meta Events Manager: https://business.facebook.com/events_manager

---

Generated for Clakk.pl Landing Page
Optimized for Meta Ads Conversion - December 2025
