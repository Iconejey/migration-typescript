export interface PaymentData {
	amount: number;
	cardNumber: string;
	expiryDate: string;
	cvv: string;
	cardholderName?: string;
	[key: string]: unknown;
}

export interface PaymentResponse {
	success: boolean;
	transactionId: string;
	transaction_id?: string;
	amount: number;
	currency: string;
	status: string;
	timestamp: string;
}

export class PaymentService {
	static async processPayment(payment_data: PaymentData): Promise<PaymentResponse> {
		await new Promise(resolve => setTimeout(resolve, 2000));

		const is_success = Math.random() > 0.2;

		if (is_success) {
			const txn_id = `txn_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;
			return {
				success: true,
				transactionId: txn_id,
				transaction_id: txn_id,
				amount: payment_data.amount,
				currency: 'EUR',
				status: 'succeeded',
				timestamp: new Date().toISOString()
			};
		} else {
			throw new Error('Paiement refusé. Veuillez vérifier vos informations de paiement.');
		}
	}

	static async validatePaymentMethod(payment_method: PaymentData): Promise<{ valid: boolean }> {
		await new Promise(resolve => setTimeout(resolve, 1000));

		const is_valid = (payment_method?.cardNumber?.length ?? 0) >= 13 && Boolean(payment_method?.expiryDate) && (payment_method?.cvv?.length ?? 0) >= 3;

		if (!is_valid) {
			throw new Error('Informations de paiement invalides');
		}

		return { valid: true };
	}
}
