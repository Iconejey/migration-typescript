import { useState } from 'react';
import { PaymentService, type PaymentData, type PaymentResponse } from '../services/paymentService';

export const usePayment = () => {
	const [is_processing, set_is_processing] = useState(false);
	const [error, set_error] = useState<string | null>(null);
	const [success, set_success] = useState(false);
	const [transaction_result, set_transaction_result] = useState<PaymentResponse | null>(null);

	const processPayment = async (payment_data: PaymentData): Promise<PaymentResponse> => {
		set_is_processing(true);
		set_error(null);
		set_success(false);
		set_transaction_result(null);

		try {
			const result = await PaymentService.processPayment(payment_data);
			set_success(true);
			set_transaction_result(result);
			return result;
		} catch (err: unknown) {
			const error_msg = err instanceof Error ? err.message : 'Erreur de paiement';
			set_error(error_msg);
			throw err;
		} finally {
			set_is_processing(false);
		}
	};

	const resetPayment = () => {
		set_error(null);
		set_success(false);
		set_transaction_result(null);
	};

	return {
		isProcessing: is_processing,
		error,
		success,
		transactionResult: transaction_result,
		processPayment,
		resetPayment
	};
};
