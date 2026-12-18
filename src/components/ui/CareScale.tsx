import Sun from '../../assets/sun.svg';
import Water from '../../assets/water.svg';

interface CareScaleProps {
	scaleValue: number;
	careType: 'light' | 'water';
}

function CareScale({ scaleValue, careType }: CareScaleProps) {
	const range = [1, 2, 3];
	const scale_type = careType === 'light' ? <img src={Sun} alt="sun-icon" /> : <img src={Water} alt="water-icon" />;

	return <div>{range.map(range_elem => (scaleValue >= range_elem ? <span key={range_elem.toString()}>{scale_type}</span> : null))}</div>;
}

export default CareScale;
