# Paystack Payment System Setup Guide

## Overview

This guide will help you set up a complete payment system using Paystack for your WasteMaster project. The system supports mobile money, bank transfers, and card payments in Ghana.

## 🚀 Quick Start

### 1. Create a Paystack Account

1. Go to [Paystack Dashboard](https://dashboard.paystack.com/)
2. Click "Sign Up" and create your account
3. Verify your email address
4. Complete your business profile

### 2. Get Your API Keys

1. Log into your Paystack Dashboard
2. Go to **Settings** → **API Keys & Webhooks**
3. Copy your **Public Key** and **Secret Key**
4. For testing, use the **Test Keys** (they start with `pk_test_`)

### 3. Update Configuration

Open `js/paystack-config.js` and replace the placeholder keys:

```javascript
const PAYSTACK_CONFIG = {
    // Replace with your actual Paystack public key
    publicKey: 'pk_test_YOUR_ACTUAL_TEST_KEY_HERE',
    
    // Test keys (for development)
    testPublicKey: 'pk_test_YOUR_ACTUAL_TEST_KEY_HERE',
    
    // Live keys (for production)
    livePublicKey: 'pk_live_YOUR_ACTUAL_LIVE_KEY_HERE',
    
    // ... rest of config
};
```

## 📱 Supported Payment Methods

### 1. Mobile Money
- **MTN Mobile Money**
- **Vodafone Cash**
- **Airtel Money**
- **Tigo Cash**

### 2. Bank Transfers
- All major Ghanaian banks
- Direct account transfers
- Instant verification

### 3. Card Payments
- Visa
- Mastercard
- Verve
- International cards

## 🧪 Testing

### Test Card Details
```
Card Number: 4084 0840 8408 4081
Expiry Date: 01/25
CVV: 408
PIN: 4081
```

### Test Mobile Money
- Use any Ghanaian phone number format: `+233XXXXXXXXX`
- OTP: `123456`

### Test Bank Transfer
- Use any Ghanaian bank
- Account number: `1234567890`
- OTP: `123456`

## 🔧 Implementation Steps

### Step 1: Include Required Files

Add these files to your HTML pages:

```html
<!-- CSS -->
<link rel="stylesheet" href="./styles/payment.css">

<!-- JavaScript -->
<script src="./js/paystack-config.js"></script>
<script src="./js/payment-ui.js"></script>
```

### Step 2: Create Payment Container

Add a container for the payment form:

```html
<div id="paymentFormContainer"></div>
```

### Step 3: Initialize Payment System

```javascript
// Initialize payment UI
const paymentUI = new PaymentUI();

// Create payment form
paymentUI.createPaymentForm('paymentFormContainer', 19.99);
```

### Step 4: Handle Payment Success

```javascript
// The payment system automatically handles success/error
// You can customize the success callback in paystack-config.js
```

## 💰 Pricing

### Paystack Free Tier
- **No setup fees**
- **No monthly fees**
- **Transaction fees:**
  - Local cards: 1.5% + ₵1
  - International cards: 3.9% + ₵1
  - Mobile money: 1% + ₵1
  - Bank transfers: 0.5% + ₵1

### Volume Discounts
- Higher transaction volumes get reduced fees
- Contact Paystack for custom pricing

## 🔒 Security Features

### Built-in Security
- **PCI DSS Compliant**
- **SSL Encryption**
- **3D Secure Authentication**
- **Fraud Detection**
- **Tokenization**

### Best Practices
1. Never expose your secret key in frontend code
2. Always verify payments on your backend
3. Use HTTPS in production
4. Implement webhook verification

## 🌐 Webhook Setup

### 1. Configure Webhook URL

In your Paystack Dashboard:
1. Go to **Settings** → **API Keys & Webhooks**
2. Add your webhook URL: `https://yourdomain.com/api/paystack-webhook`
3. Select events to listen for:
   - `charge.success`
   - `transfer.success`
   - `refund.processed`

### 2. Webhook Verification

Create a webhook handler on your backend:

```javascript
// Example webhook handler (Node.js/Express)
app.post('/api/paystack-webhook', (req, res) => {
    const hash = crypto
        .createHmac('sha512', process.env.PAYSTACK_SECRET_KEY)
        .update(JSON.stringify(req.body))
        .digest('hex');
    
    if (hash !== req.headers['x-paystack-signature']) {
        return res.status(400).send('Invalid signature');
    }
    
    const event = req.body;
    
    switch (event.event) {
        case 'charge.success':
            // Handle successful payment
            console.log('Payment successful:', event.data);
            break;
        case 'transfer.success':
            // Handle successful transfer
            console.log('Transfer successful:', event.data);
            break;
    }
    
    res.status(200).send('OK');
});
```

## 📊 Payment Verification

### Frontend Verification
```javascript
// Verify payment status
const verifyPayment = async (reference) => {
    try {
        const response = await fetch(`/api/verify-payment?reference=${reference}`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Verification failed:', error);
        return { success: false, error: error.message };
    }
};
```

### Backend Verification
```javascript
// Verify payment on backend
const verifyPayment = async (reference) => {
    try {
        const response = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
            headers: {
                'Authorization': `Bearer ${process.env.PAYSTACK_SECRET_KEY}`
            }
        });
        
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Verification failed:', error);
        return { success: false, error: error.message };
    }
};
```

## 🎨 Customization

### Styling
Modify `styles/payment.css` to match your brand:

```css
/* Custom colors */
.payment-submit-btn {
    background: linear-gradient(135deg, #YOUR_COLOR 0%, #YOUR_COLOR_2 100%);
}

.payment-method-btn.active {
    border-color: #YOUR_COLOR;
    background: #YOUR_COLOR_LIGHT;
}
```

### Payment Methods
Edit `js/paystack-config.js` to enable/disable payment methods:

```javascript
supportedMethods: {
    card: true,        // Enable card payments
    bank: true,        // Enable bank transfers
    mobileMoney: true, // Enable mobile money
    ussd: false        // Disable USSD
}
```

## 📱 Mobile Optimization

The payment system is fully responsive and optimized for mobile devices:

- Touch-friendly buttons (44px minimum)
- Mobile-optimized forms
- Responsive design
- Mobile money integration

## 🔄 Integration with Existing System

### Firebase Integration
```javascript
// Save payment to Firebase
const savePaymentToFirebase = async (paymentData) => {
    try {
        const docRef = await addDoc(collection(db, 'payments'), {
            ...paymentData,
            createdAt: serverTimestamp()
        });
        return docRef.id;
    } catch (error) {
        console.error('Error saving payment:', error);
        throw error;
    }
};
```

### User Authentication
```javascript
// Get current user
const getCurrentUser = () => {
    return auth.currentUser;
};

// Save payment with user ID
const paymentData = {
    userId: getCurrentUser().uid,
    amount: 19.99,
    email: getCurrentUser().email,
    // ... other data
};
```

## 🚨 Error Handling

### Common Errors
1. **Invalid API Key**: Check your public key configuration
2. **Network Error**: Ensure internet connection
3. **Payment Declined**: Check card details or insufficient funds
4. **Webhook Failure**: Verify webhook URL and signature

### Error Recovery
```javascript
// Handle payment errors
paymentUI.showError('Payment failed. Please try again.');

// Retry mechanism
const retryPayment = async (reference) => {
    const result = await verifyPayment(reference);
    if (result.success) {
        paymentUI.showSuccess('Payment verified!');
    } else {
        paymentUI.showError('Payment verification failed');
    }
};
```

## 📈 Analytics & Reporting

### Payment Analytics
- Transaction volume
- Success rates
- Payment method preferences
- Revenue tracking

### Dashboard Integration
```javascript
// Update dashboard stats
const updatePaymentStats = async () => {
    const payments = await getPayments();
    const totalRevenue = payments.reduce((sum, payment) => sum + payment.amount, 0);
    const successRate = (payments.filter(p => p.status === 'success').length / payments.length) * 100;
    
    // Update UI
    document.getElementById('totalRevenue').textContent = formatAmount(totalRevenue);
    document.getElementById('successRate').textContent = `${successRate.toFixed(1)}%`;
};
```

## 🔧 Troubleshooting

### Payment Not Processing
1. Check API key configuration
2. Verify internet connection
3. Check browser console for errors
4. Ensure Paystack script is loaded

### Mobile Money Issues
1. Verify phone number format
2. Check mobile money provider
3. Ensure sufficient balance
4. Check OTP delivery

### Bank Transfer Issues
1. Verify bank selection
2. Check account number format
3. Ensure account is active
4. Check transfer limits

## 📞 Support

### Paystack Support
- **Email**: support@paystack.com
- **Phone**: +234 1 888 9596
- **Documentation**: [Paystack Docs](https://paystack.com/docs)

### Development Support
- Check browser console for errors
- Verify API key configuration
- Test with provided test data
- Review webhook logs

## 🎯 Next Steps

1. **Test thoroughly** with test keys
2. **Set up webhooks** for production
3. **Configure live keys** when ready
4. **Monitor transactions** in Paystack dashboard
5. **Implement analytics** for business insights

## 📝 License

This payment system is free to use with Paystack's standard terms of service. Ensure compliance with local financial regulations.

---

**Note**: This is a demo implementation. For production use, ensure proper security measures, error handling, and compliance with financial regulations.
