/* ==========================================================================
   BookAVathyaar — Unified Global Razorpay Mock Payment Gateway
   Supports every payment flow:
   1. Vathyaar Ritual Booking Checkout
   2. Missing Samagri Quick-Commerce Cart Payment
   3. Digital Thambulam & Dakshina (UPI Split) Payment
   ========================================================================== */

(function () {
    const RECEIPTS_KEY = 'bav_razorpay_receipts_v1';

    let activeConfig = null;
    let selectedMethod = 'upi';
    let selectedUpiApp = 'Google Pay';
    let isProcessing = false;

    function generateRazorpayId() {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
        let id = 'pay_Rzp';
        for (let i = 0; i < 10; i++) {
            id += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return id;
    }

    function saveReceipt(receipt) {
        try {
            const raw = localStorage.getItem(RECEIPTS_KEY);
            const list = raw ? JSON.parse(raw) : [];
            list.unshift(receipt);
            localStorage.setItem(RECEIPTS_KEY, JSON.stringify(list.slice(0, 30)));
        } catch (_) {}
    }

    window.getRazorpayReceipts = function () {
        try {
            const raw = localStorage.getItem(RECEIPTS_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch (_) {
            return [];
        }
    };

    window.selectRzpMethod = function (method) {
        if (isProcessing) return;
        selectedMethod = method;
        ['upi', 'card', 'netbanking'].forEach(m => {
            const opt = document.getElementById('rzp-opt-' + m);
            const panel = document.getElementById('rzp-panel-' + m);
            if (opt) opt.classList.toggle('active', m === method);
            if (panel) panel.style.display = m === method ? 'block' : 'none';
        });
        updatePayBtnText();
    };

    window.selectRzpUpiApp = function (appName, btn) {
        selectedUpiApp = appName;
        document.querySelectorAll('.rzp-upi-chip').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        updatePayBtnText();
    };

    window.fillRzpTestCard = function () {
        const num = document.getElementById('rzp-card-number');
        const exp = document.getElementById('rzp-card-expiry');
        const cvv = document.getElementById('rzp-card-cvv');
        if (num) num.value = '4111 1111 1111 1111';
        if (exp) exp.value = '12/29';
        if (cvv) cvv.value = '123';
    };

    function updatePayBtnText() {
        const btn = document.getElementById('rzp-pay-now-btn');
        if (!btn || !activeConfig) return;
        const amtStr = '₹' + Number(activeConfig.amount || 0).toLocaleString('en-IN');
        if (selectedMethod === 'upi') {
            btn.textContent = `Pay ${amtStr} via ${selectedUpiApp}`;
        } else if (selectedMethod === 'card') {
            btn.textContent = `Pay ${amtStr} with Card`;
        } else {
            btn.textContent = `Pay ${amtStr} via Netbanking`;
        }
    }

    window.closeRazorpayMock = function () {
        if (isProcessing) return;
        const modal = document.getElementById('global-razorpay-modal');
        if (modal) modal.classList.remove('active');
    };

    window.openRazorpayMock = function (config) {
        const modal = document.getElementById('global-razorpay-modal');
        if (!modal) return;

        isProcessing = false;
        activeConfig = Object.assign({
            title: 'BookAVathyaar Payment',
            subtitle: 'Sacred Vedic Service',
            amount: 0,
            breakdown: '',
            autoProceed: false,
            onSuccess: null
        }, config || {});

        const titleEl = document.getElementById('rzp-order-title');
        const subEl = document.getElementById('rzp-order-subtitle');
        const amtEl = document.getElementById('rzp-order-amount');
        const breakdownEl = document.getElementById('rzp-breakdown-box');
        const formView = document.getElementById('rzp-checkout-view');
        const receiptView = document.getElementById('rzp-receipt-view');
        const errEl = document.getElementById('rzp-error-msg');
        const payBtn = document.getElementById('rzp-pay-now-btn');

        if (titleEl) titleEl.textContent = activeConfig.title;
        if (subEl) subEl.textContent = activeConfig.subtitle;
        if (amtEl) amtEl.textContent = '₹' + Number(activeConfig.amount || 0).toLocaleString('en-IN');

        if (breakdownEl) {
            if (activeConfig.breakdown) {
                breakdownEl.innerHTML = activeConfig.breakdown;
                breakdownEl.style.display = 'block';
            } else {
                breakdownEl.style.display = 'none';
            }
        }

        if (formView) formView.style.display = 'block';
        if (receiptView) receiptView.style.display = 'none';
        if (errEl) errEl.style.display = 'none';
        if (payBtn) payBtn.disabled = false;

        window.selectRzpMethod('upi');
        modal.classList.add('active');
    };

    window.submitRazorpayMockPayment = function () {
        if (isProcessing || !activeConfig) return;
        const errEl = document.getElementById('rzp-error-msg');
        const showError = (msg) => {
            if (errEl) {
                errEl.textContent = msg;
                errEl.style.display = 'block';
            }
        };
        if (errEl) errEl.style.display = 'none';

        let methodLabel = `UPI (${selectedUpiApp})`;
        if (selectedMethod === 'upi') {
            const upiId = (document.getElementById('rzp-upi-id')?.value || '').trim();
            if (upiId && !upiId.includes('@')) {
                showError('Please enter a valid UPI ID (e.g. name@upi) or leave blank for app intent.');
                return;
            }
            if (upiId) methodLabel = `UPI (${upiId})`;
        } else if (selectedMethod === 'card') {
            const cardNo = (document.getElementById('rzp-card-number')?.value || '').replace(/\s+/g, '');
            const exp = (document.getElementById('rzp-card-expiry')?.value || '').trim();
            const cvv = (document.getElementById('rzp-card-cvv')?.value || '').trim();
            if (cardNo.length < 16 || !exp.includes('/') || cvv.length < 3) {
                showError('Enter valid card details (16-digit card, MM/YY, 3-digit CVV) or tap "Fill Test Card".');
                return;
            }
            methodLabel = `Card •••• ${cardNo.slice(-4)}`;
        } else if (selectedMethod === 'netbanking') {
            const bank = document.getElementById('rzp-bank-select')?.value || 'SBI';
            methodLabel = `Netbanking (${bank})`;
        }

        isProcessing = true;
        const payBtn = document.getElementById('rzp-pay-now-btn');
        if (payBtn) {
            payBtn.disabled = true;
            payBtn.textContent = 'Connecting to Razorpay...';
        }

        setTimeout(() => {
            if (payBtn) payBtn.textContent = 'Verifying Payment...';
        }, 650);

        setTimeout(() => {
            const paymentId = generateRazorpayId();
            const receipt = {
                paymentId,
                title: activeConfig.title,
                subtitle: activeConfig.subtitle,
                amount: Number(activeConfig.amount || 0),
                method: methodLabel,
                timestamp: new Date().toLocaleString()
            };
            saveReceipt(receipt);

            const formView = document.getElementById('rzp-checkout-view');
            const receiptView = document.getElementById('rzp-receipt-view');
            const rIdEl = document.getElementById('rzp-receipt-id');
            const rAmtEl = document.getElementById('rzp-receipt-amount');
            const rMethodEl = document.getElementById('rzp-receipt-method');
            const rTitleEl = document.getElementById('rzp-receipt-title');
            const doneBtn = document.getElementById('rzp-receipt-done-btn');

            if (rIdEl) rIdEl.textContent = paymentId;
            if (rAmtEl) rAmtEl.textContent = '₹' + receipt.amount.toLocaleString('en-IN');
            if (rMethodEl) rMethodEl.textContent = methodLabel;
            if (rTitleEl) rTitleEl.textContent = activeConfig.title;

            if (formView) formView.style.display = 'none';
            if (receiptView) receiptView.style.display = 'block';

            isProcessing = false;

            if (activeConfig.autoProceed) {
                if (doneBtn) doneBtn.textContent = 'Completing Booking...';
                setTimeout(() => {
                    if (typeof activeConfig.onSuccess === 'function') {
                        activeConfig.onSuccess(receipt);
                    }
                }, 900);
            } else {
                if (doneBtn) {
                    doneBtn.textContent = 'Done';
                    doneBtn.onclick = function () {
                        window.closeRazorpayMock();
                    };
                }
                if (typeof activeConfig.onSuccess === 'function') {
                    activeConfig.onSuccess(receipt);
                }
            }
        }, 1400);
    };
})();
