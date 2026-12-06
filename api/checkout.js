// Daftar kode promo (sinkronkan dengan DAFTAR_KODE_PROMO di script.js)
const PROMO_CODES = {
    JUVE10: { tipe: 'persen', nilai: 10, minBelanja: 0 },
    FINOALLAFINE: { tipe: 'persen', nilai: 15, minBelanja: 0 },
    BIANCONERI25: { tipe: 'nominal', nilai: 25000, minBelanja: 26000 }
};

function getMidtransConfig() {
    const serverKey = process.env.MIDTRANS_SERVER_KEY?.trim();
    if (!serverKey) {
        return null;
    }

    const isProduction = String(process.env.MIDTRANS_IS_PRODUCTION).trim() === 'true';
    const baseUrl = isProduction
        ? 'https://api.midtrans.com'
        : 'https://api.sandbox.midtrans.com';
    const base64Auth = Buffer.from(`${serverKey}:`).toString('base64');

    return {
        baseUrl,
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: `Basic ${base64Auth}`
        }
    };
}

function parseBody(req) {
    if (!req.body) return {};
    if (typeof req.body === 'string') {
        try {
            return JSON.parse(req.body);
        } catch {
            return {};
        }
    }
    return req.body;
}

function getOrderIdFromRequest(req) {
    if (req.query?.order_id) {
        return String(req.query.order_id).trim();
    }
    try {
        const parsedUrl = new URL(req.url || '', 'http://localhost');
        return (parsedUrl.searchParams.get('order_id') || '').trim();
    } catch {
        return '';
    }
}

function buildItemDetails(rawItems) {
    if (!Array.isArray(rawItems)) return [];

    return rawItems
        .map((item) => {
            const price = Math.round(Number(item?.harga ?? item?.price));
            const quantity = Math.round(Number(item?.jumlah ?? item?.quantity));
            if (!Number.isFinite(price) || price <= 0 || !Number.isFinite(quantity) || quantity <= 0) {
                return null;
            }

            const ukuran = item?.ukuran && item.ukuran !== '-' ? String(item.ukuran).trim() : '';
            const baseId = String(item?.id ?? 'ITEM').trim();
            const itemId = (ukuran ? `${baseId}-${ukuran}` : baseId).slice(0, 50);

            const baseName = String(item?.nama ?? item?.name ?? 'Merchandise').trim();
            const itemName = (ukuran ? `${baseName} (${ukuran})` : baseName).slice(0, 50);

            return {
                id: itemId,
                price,
                quantity,
                name: itemName
            };
        })
        .filter(Boolean);
}

function validateAndCalculatePromo(rawPromoCode, subtotal) {
    const promoCode = String(rawPromoCode || '').trim().toUpperCase();
    if (!promoCode) {
        return {
            valid: true,
            promoCode: null,
            discountAmount: 0,
            finalAmount: Math.round(subtotal)
        };
    }

    const promo = PROMO_CODES[promoCode];
    if (!promo) {
        return {
            valid: false,
            message: `Kode promo "${promoCode}" tidak valid atau sudah tidak berlaku.`
        };
    }

    const minBelanja = Number(promo.minBelanja || 0);
    if (subtotal < minBelanja) {
        return {
            valid: false,
            message: `Kode promo ${promoCode} memerlukan minimal belanja Rp ${minBelanja.toLocaleString('id-ID')}.`
        };
    }

    let discountAmount = 0;
    if (promo.tipe === 'persen') {
        discountAmount = Math.round((subtotal * promo.nilai) / 100);
    } else if (promo.tipe === 'nominal') {
        discountAmount = Math.round(promo.nilai);
    }

    const finalAmount = Math.round(subtotal - discountAmount);
    if (discountAmount <= 0 || finalAmount < 1) {
        return {
            valid: false,
            message: `Subtotal belanja belum memenuhi syarat diskon kode promo ${promoCode}.`
        };
    }

    return {
        valid: true,
        promoCode,
        discountAmount,
        finalAmount
    };
}

async function handleCreateQris(req, res, config) {
    const body = parseBody(req);
    const nama = String(body.nama || '').trim();
    const email = String(body.email || '').trim();
    const phone = String(body.phone || '').trim();
    const alamat = String(body.alamat || '').trim();
    const rawPromoCode = body.promoCode ?? body.kodePromo ?? '';

    const rawItems = Array.isArray(body.items)
        ? body.items
        : (Array.isArray(body.detailItem) ? body.detailItem : []);
    const itemDetails = buildItemDetails(rawItems);

    const itemsTotal = itemDetails.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const requestedTotal = Math.round(Number(body.totalBelanja));
    const subtotal = itemDetails.length > 0 ? itemsTotal : requestedTotal;

    if (!Number.isFinite(subtotal) || subtotal <= 0) {
        return res.status(400).json({
            message: 'Keranjang belanja kosong atau total tagihan tidak valid.'
        });
    }

    const promoResult = validateAndCalculatePromo(rawPromoCode, subtotal);
    if (!promoResult.valid) {
        return res.status(400).json({
            message: promoResult.message
        });
    }

    const grossAmount = promoResult.finalAmount;
    const randomSuffix = Math.random().toString(36).slice(2, 6).toUpperCase();
    const orderId = `BIANCONERI-${Date.now()}-${randomSuffix}`;

    const payload = {
        payment_type: 'qris',
        transaction_details: {
            order_id: orderId,
            gross_amount: grossAmount
        }
    };

    if (itemDetails.length > 0) {
        const payloadItemDetails = [...itemDetails];
        if (promoResult.discountAmount > 0 && promoResult.promoCode) {
            payloadItemDetails.push({
                id: `PROMO-${promoResult.promoCode}`.slice(0, 50),
                price: -promoResult.discountAmount,
                quantity: 1,
                name: `Diskon Promo (${promoResult.promoCode})`.slice(0, 50)
            });
        }
        payload.item_details = payloadItemDetails;
    }

    if (nama || email || phone || alamat) {
        payload.customer_details = {};
        if (nama) payload.customer_details.first_name = nama;
        if (email) payload.customer_details.email = email;
        if (phone) payload.customer_details.phone = phone;
        if (alamat) {
            payload.customer_details.shipping_address = {
                first_name: nama || undefined,
                phone: phone || undefined,
                address: alamat
            };
        }
    }

    const response = await fetch(`${config.baseUrl}/v2/charge`, {
        method: 'POST',
        headers: config.headers,
        body: JSON.stringify(payload)
    });

    const data = await response.json();
    const statusCode = String(data?.status_code || '');

    if (!response.ok || (statusCode && statusCode !== '201' && statusCode !== '200')) {
        return res.status(response.ok ? 400 : response.status).json({
            message: data?.status_message || 'Gagal membuat transaksi QRIS Midtrans.',
            error: data
        });
    }

    const qrAction = Array.isArray(data?.actions)
        ? data.actions.find((action) => action.name === 'generate-qr-code')
        : null;

    if (!qrAction?.url) {
        return res.status(502).json({
            message: 'URL QRIS tidak ditemukan dalam respons Midtrans.',
            error: data
        });
    }

    return res.status(200).json({
        order_id: data.order_id || orderId,
        qr_url: qrAction.url,
        qr_string: data.qr_string || null,
        subtotal,
        discount_amount: promoResult.discountAmount,
        promo_code: promoResult.promoCode,
        gross_amount: Math.round(Number(data.gross_amount)) || grossAmount,
        transaction_status: data.transaction_status || 'pending',
        expiry_time: data.expiry_time || null
    });
}

async function handleCheckStatus(req, res, config) {
    const orderId = getOrderIdFromRequest(req);
    if (!orderId) {
        return res.status(400).json({
            message: 'Parameter order_id wajib disertakan.'
        });
    }

    const response = await fetch(
        `${config.baseUrl}/v2/${encodeURIComponent(orderId)}/status`,
        {
            method: 'GET',
            headers: config.headers
        }
    );

    const data = await response.json();
    const statusCode = String(data?.status_code || '');

    if (statusCode === '404' || response.status === 404) {
        return res.status(404).json({
            message: data?.status_message || 'Transaksi tidak ditemukan di Midtrans.',
            error: data
        });
    }

    if (!response.ok || (statusCode && !['200', '201'].includes(statusCode))) {
        return res.status(response.ok ? 400 : response.status).json({
            message: data?.status_message || 'Gagal memeriksa status pembayaran.',
            error: data
        });
    }

    return res.status(200).json({
        order_id: data.order_id || orderId,
        transaction_status: data.transaction_status,
        status_code: data.status_code,
        status_message: data.status_message,
        fraud_status: data.fraud_status || null,
        gross_amount: data.gross_amount || null,
        payment_type: data.payment_type || 'qris',
        transaction_time: data.transaction_time || null
    });
}

export default async function handler(req, res) {
    const config = getMidtransConfig();
    if (!config) {
        return res.status(500).json({
            message: 'Konfigurasi MIDTRANS_SERVER_KEY belum tersedia di server.'
        });
    }

    try {
        if (req.method === 'POST') {
            return await handleCreateQris(req, res, config);
        }

        if (req.method === 'GET') {
            return await handleCheckStatus(req, res, config);
        }

        return res.status(405).json({
            message: 'Method tidak diizinkan. Gunakan POST untuk buat transaksi atau GET untuk cek status.'
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Terjadi kesalahan pada server pembayaran.',
            error: error.message
        });
    }
}
