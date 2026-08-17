# UniTrade

> A campus marketplace with verified student access, smart listings, condition scoring, real-time chat, and AI-powered "Looking For" matching.

UniTrade is a **college-exclusive marketplace built specifically for students of a single institution**.

Unlike general marketplaces such as OLX or Facebook Marketplace, UniTrade creates a trusted and relevant environment where students can buy, sell, and exchange items within their own college community.

The platform is designed around a simple idea:

**The things one student no longer needs may be exactly what another student is looking for.**

---

## 🎯 Why UniTrade?

General marketplaces are designed for everyone, which creates several problems for students:

- Higher risk of scams
- Difficulties finding trustworthy buyers and sellers
- Delivery and logistics issues
- Difficulty finding college-specific products
- Products being listed long after they are useful
- Difficulty finding the right buyer at the right time

UniTrade solves this by creating a **closed campus marketplace**.

For example:

- A first-year student needs a specific textbook.
- A second-year student no longer needs that textbook.
- A final-year student is moving out and wants to sell hostel essentials.
- A new student is looking for those exact items.

UniTrade connects them.

---

## ✨ Features

### 🔐 Verified Student Access

Only students belonging to the designated college can access the marketplace.

Authentication is based on the student's official college email address.

### 🛒 Buy & Sell

Students can:

- Browse available products
- Search for items
- Filter listings
- View detailed product information
- List items for sale
- Manage their own listings

### 📋 Smart Product Listings

Sellers provide relevant information about their products, including:

- Category
- Product details
- Price
- Photos
- Condition information
- Additional specifications

### ⭐ Condition Scoring

Instead of relying only on a seller's description such as "Good Condition", UniTrade uses **category-specific questions** to evaluate the condition of an item.

For example, an electronic product may be evaluated based on:

- Working condition
- Battery health
- Screen damage
- Repairs
- Accessories

This information is used to generate a **Campus Condition Score** that helps buyers make better decisions.

### 💬 Real-Time Buyer–Seller Chat

When a student expresses interest in an available product, a private conversation can be created between the buyer and seller.

The platform allows them to discuss the trade directly without requiring UniTrade to process the payment.

### 🤝 Direct Student-to-Student Trading

UniTrade does not handle payments.

Buyers and sellers arrange payment and handover themselves, while UniTrade handles:

- Discovery
- Matching
- Communication
- Listing management
- Trade status

### 🔎 "Looking For"

Students can create posts for products they need.

For example:

> Looking for Engineering Mathematics textbook under ₹400.

This allows students to communicate demand even when the required product is not currently listed.

### 🤖 AI-Powered Matching

UniTrade uses AI to match "Looking For" requests with relevant marketplace listings.

The system can understand that differently worded listings may refer to the same product or requirement.

For example:

**Looking For:**
> Need a second-hand Engineering Mathematics book for first year.

**Potential Match:**
> Engineering Mathematics — Used — ₹350

### 🔔 Notifications

Users can receive notifications for important events such as:

- New messages
- Buyer interest
- Potential matches
- Listing updates
- Trade completion

### 🔒 Privacy-Focused Profiles

To protect student privacy, public seller information is limited to:

- First name
- Batch/year

Sensitive information such as phone number, enrollment number, email address, room number, and full address is not publicly displayed.

---

## 🏗️ Technology Stack

| Technology | Purpose |
|---|---|
| **Next.js** | Full-stack web application |
| **React** | User interface |
| **TypeScript** | Type-safe development |
| **Tailwind CSS** | Styling and responsive UI |
| **Supabase** | Authentication, PostgreSQL database, realtime features & storage |
| **Brevo SMTP** | Authentication emails / OTP delivery |
| **Gemini API** | AI-powered listing matching |
| **Vercel** | Deployment |

---

## 🔄 How UniTrade Works

```text
Student
   │
   ▼
College Email Verification
   │
   ▼
Create / Complete Profile
   │
   ▼
┌─────────────────────────────┐
│        UniTrade             │
│                             │
│  Browse  │  Search │  Sell  │
│                             │
│  Looking For │ AI Matching  │
└─────────────────────────────┘
   │
   ▼
Find a Product
   │
   ▼
Express Interest
   │
   ▼
Buyer ↔ Seller Chat
   │
   ▼
Student-to-Student Trade
   │
   ▼
Trade Completed
