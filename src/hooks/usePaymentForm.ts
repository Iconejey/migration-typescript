import { useState } from 'react';

export interface PaymentFormData {
	cardNumber: string;
	expiryDate: string;
	cvv: string;
	cardholderName: string;
}

export interface PaymentFormErrors {
	cardNumber?: string | null;
	expiryDate?: string | null;
	cvv?: string | null;
	cardholderName?: string | null;
	[key: string]: string | null | undefined;
}

export const usePaymentForm = () => {
	const [form_data, set_form_data] = useState<PaymentFormData>({
		cardNumber: '',
		expiryDate: '',
		cvv: '',
		cardholderName: ''
	});
	const [errors, set_errors] = useState<PaymentFormErrors>({});

	const updateField = (name: string, value: string) => {
		set_form_data(prev => ({
			...prev,
			[name]: value
		}));

		if (errors[name]) {
			set_errors(prev => ({
				...prev,
				[name]: null
			}));
		}
	};

	const validateField = (name: string, value: string): string | null => {
		if (name === 'cardNumber') {
			const clean_card_number = value.replace(/\s/g, '');
			if (!clean_card_number.match(/^\d{13,19}$/)) {
				return 'Numéro de carte invalide';
			}
			return null;
		}

		if (name === 'expiryDate') {
			if (!value.match(/^\d{2}\/\d{2}$/)) {
				return 'Format de date invalide (MM/AA)';
			}
			const [month, year] = value.split('/');
			const current_date = new Date();
			const expiry_date = new Date(2000 + parseInt(year, 10), parseInt(month, 10) - 1);
			if (expiry_date < current_date) {
				return 'Carte expirée';
			}
			return null;
		}

		if (name === 'cvv') {
			if (!value.match(/^\d{3,4}$/)) {
				return 'Code de sécurité invalide';
			}
			return null;
		}

		if (name === 'cardholderName') {
			if (!value.trim()) {
				return 'Nom du titulaire requis';
			}
			if (value.trim().length < 2) {
				return 'Nom trop court';
			}
			return null;
		}

		return null;
	};

	const validateForm = () => {
		const new_errors: PaymentFormErrors = {};
		let is_valid = true;

		(Object.keys(form_data) as Array<keyof PaymentFormData>).forEach(field_name => {
			const field_error = validateField(field_name, form_data[field_name]);
			if (field_error) {
				new_errors[field_name] = field_error;
				is_valid = false;
			}
		});

		set_errors(new_errors);
		return is_valid;
	};

	const formatCardNumber = (value: string) => {
		const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
		const matches = v.match(/\d{4,16}/g);
		const match = (matches && matches[0]) || '';
		const parts = [];
		for (let i = 0, len = match.length; i < len; i += 4) {
			parts.push(match.substring(i, i + 4));
		}
		if (parts.length) {
			return parts.join(' ');
		}
		return v;
	};

	const formatExpiryDate = (value: string) => {
		const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
		if (v.length >= 2) {
			return v.substring(0, 2) + '/' + v.substring(2, 4);
		}
		return v;
	};

	const resetForm = () => {
		set_form_data({
			cardNumber: '',
			expiryDate: '',
			cvv: '',
			cardholderName: ''
		});
		set_errors({});
	};

	return {
		formData: form_data,
		errors,
		updateField,
		validateField,
		validateForm,
		formatCardNumber,
		formatExpiryDate,
		resetForm
	};
};
