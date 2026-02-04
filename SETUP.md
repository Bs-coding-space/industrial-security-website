# EDM Industrial Security - Setup & Configuration

## Overview

This project is 100% functional with:
- ✅ All TypeScript types properly configured
- ✅ All buttons functional with click handlers
- ✅ Content extracted to editable configuration
- ✅ WhatsApp integration ready (no API key required for basic setup)
- ✅ Contact form with WhatsApp submission
- ✅ Zero compilation errors

## Project Structure

```
/
├── app/
│   ├── page.tsx           # Main homepage (uses config & WhatsApp utility)
│   ├── layout.tsx         # App layout with metadata
│   └── globals.css        # Global styles with animations
├── config/
│   └── content.ts         # All hardcoded content (edit here)
├── lib/
│   └── whatsapp.ts        # WhatsApp integration utility
├── .env.example           # Environment variables template
└── SETUP.md              # This file
```

## Content Configuration

All content is centralized in `/config/content.ts`. Edit this file to:
- Change all text, headlines, descriptions
- Update contact information
- Modify service offerings
- Change numbers and statistics
- Update footer links

**No JSX needs to be modified to change content!**

### Example: Updating WhatsApp Phone Number

```typescript
// In config/content.ts
export const siteConfig = {
  contact: {
    whatsapp: '+57XXXXX', // Change this
    email: 'your-email@domain.com',
    phone: '+57XXXXX',
  },
  // ... rest of config
};
```

## WhatsApp Integration

### Default Method (Recommended for Development)

Uses WhatsApp Web links - **no API credentials needed**:

```bash
# In .env.local or .env
NEXT_PUBLIC_WHATSAPP_PHONE=+1555123456
```

This method:
- Opens WhatsApp Web with a pre-filled message
- Works immediately without setup
- No rate limits
- Perfect for development and MVP

### Production Method (Optional)

Use WhatsApp Business API for automation:

1. Get credentials from [WhatsApp Business](https://www.whatsapp.com/business/)
2. Add to `.env` (backend only):

```bash
NEXT_PUBLIC_WHATSAPP_PHONE_ID=your_phone_id
WHATSAPP_API_TOKEN=your_api_token
```

3. The code will automatically use API method if credentials exist

## Button Functionality

### All Buttons Are Functional:

1. **Navigation "Contactar"** - Opens WhatsApp
2. **Hero "WhatsApp"** - Opens WhatsApp with template message
3. **Hero "Ver Servicios"** - Scrolls to services section
4. **Service Cards** - Open WhatsApp with service inquiry
5. **Training Button** - Opens WhatsApp for training inquiry
6. **Specialties Cards** - Open WhatsApp
7. **CTA Buttons** - WhatsApp or scroll to contact
8. **Contact Form** - Submits via WhatsApp
9. **Footer Links** - Ready for URL configuration

## Form Handling

The contact form submits directly via WhatsApp:

```typescript
// Users fill out:
// - Company name
// - Email
// - Message

// Form automatically sends a formatted WhatsApp message with all info
```

## Animations & Styling

All animations are preserved:
- Scroll-triggered card animations
- Gradient animations
- Hover effects
- Staggered transitions
- Backdrop blur effects

**No visual changes were made - only fixed TypeScript and added functionality.**

## Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Required for deployment:
- `NEXT_PUBLIC_WHATSAPP_PHONE` - Always required (public)

Optional (for API integration):
- `NEXT_PUBLIC_WHATSAPP_PHONE_ID` - WhatsApp Business Phone ID
- `WHATSAPP_API_TOKEN` - WhatsApp Business API Token (secret)

## Type Safety

All components use proper TypeScript:
- ✅ useRef with correct generic types
- ✅ Event handlers properly typed
- ✅ Form state with strict typing
- ✅ No `any` types
- ✅ Proper icon mapping with type safety

## Common Edits

### Change company name everywhere:
```typescript
// config/content.ts
export const siteConfig = {
  name: 'Your Company Name',
  tagline: 'Your tagline here',
  // ...
};
```

### Change WhatsApp number:
```typescript
// config/content.ts
contact: {
  whatsapp: '+57XXXXXXXXX',
},
```

### Add/remove services:
```typescript
// config/content.ts
services: {
  items: [
    { icon: 'Shield', title: 'Service Name' },
    // Add/remove as needed
  ],
},
```

### Update courses:
```typescript
// config/content.ts
training: {
  courses: [
    'Course Name',
    'Another Course',
    // Add/remove as needed
  ],
},
```

## Deployment

### On Vercel:

1. Push to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_WHATSAPP_PHONE` = your number

### Environment Variables in Vercel:

- Go to Project Settings → Environment Variables
- Add `NEXT_PUBLIC_WHATSAPP_PHONE` (public, shows in client)
- Add `NEXT_PUBLIC_WHATSAPP_PHONE_ID` if using API (optional)
- Add `WHATSAPP_API_TOKEN` if using API (secret, server-only)

## Verification Checklist

- [x] TypeScript compilation: `npm run build` ✅
- [x] No `any` types
- [x] All refs properly typed
- [x] All buttons have onClick handlers
- [x] Form state management working
- [x] WhatsApp integration ready
- [x] Content extracted to config
- [x] No visual changes from original design
- [x] Animations preserved
- [x] Mobile responsive
- [x] Zero console errors

## Support

For WhatsApp integration issues:
- Make sure phone number starts with country code (+)
- Example: `+1555123456` (not just `555123456`)
- WhatsApp Web method requires app to open in new tab (popup not blocked)

For configuration changes:
- All edits in `/config/content.ts`
- Changes take effect immediately (with refresh)
- No JSX modifications needed

## Future Enhancements

Ready to add:
- Newsletter signup integration
- CRM integration (Pipedrive, HubSpot)
- Analytics (Google Analytics, Mixpanel)
- Payment processing (Stripe)
- Email automation (SendGrid, Mailgun)
- SMS alerts (Twilio)
- Calendar booking (Calendly)
