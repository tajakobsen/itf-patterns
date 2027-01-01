export type BeltColor = 'white' | 'yellow' | 'green' | 'blue' | 'red' | 'black';

export interface Pattern {
	name: string;
	movements: number;
	/** For example '9. gup' or '1. dan'. */
	grade: string;
	belt: BeltColor;
	/** Color of the tape on the belt, for the grades that have one. */
	tape?: BeltColor;
	/** What the number of movements stands for, without giving the number away. */
	hint?: string;
}

export const patterns: Pattern[] = [
	{ name: 'Chon-Ji', movements: 19, grade: '9. gup', belt: 'white', tape: 'yellow' },
	{ name: 'Dan-Gun', movements: 21, grade: '8. gup', belt: 'yellow' },
	{
		name: 'Do-San',
		movements: 24,
		grade: '7. gup',
		belt: 'yellow',
		tape: 'green',
		hint: 'Hele livet til Ahn Chang-Ho (Do-San), viet til utdanning og Koreas uavhengighetsbevegelse'
	},
	{ name: 'Won-Hyo', movements: 28, grade: '6. gup', belt: 'green' },
	{
		name: 'Yul-Gok',
		movements: 38,
		grade: '5. gup',
		belt: 'green',
		tape: 'blue',
		hint: 'Breddegraden der Yi I (Yul-Gok) ble født'
	},
	{
		name: 'Joong-Gun',
		movements: 32,
		grade: '4. gup',
		belt: 'blue',
		hint: 'Alderen til Ahn Joong-Gun da han ble henrettet'
	},
	{
		name: 'Toi-Gye',
		movements: 37,
		grade: '3. gup',
		belt: 'blue',
		tape: 'red',
		hint: 'Breddegraden der Yi Hwang (Toi-Gye) ble født'
	},
	{
		name: 'Hwa-Rang',
		movements: 29,
		grade: '2. gup',
		belt: 'red',
		hint: 'Nummeret på infanteridivisjonen der taekwon-do ble utviklet til modenhet'
	},
	{ name: 'Choong-Moo', movements: 30, grade: '1. gup', belt: 'red', tape: 'black' },
	{
		name: 'Kwang-Gae',
		movements: 39,
		grade: '1. dan',
		belt: 'black',
		hint: 'De to første sifrene i årstallet da Kwang-Gae ble konge'
	},
	{ name: 'Po-Eun', movements: 36, grade: '1. dan', belt: 'black' },
	{ name: 'Ge-Baek', movements: 44, grade: '1. dan', belt: 'black' },
	{
		name: 'Eui-Am',
		movements: 45,
		grade: '2. dan',
		belt: 'black',
		hint: 'Alderen til Son Byong-Hi (Eui-Am) da han ga religionen Dong Hak navnet Chondo Kyo'
	},
	{ name: 'Choong-Jang', movements: 52, grade: '2. dan', belt: 'black' },
	{ name: 'Juche', movements: 45, grade: '2. dan', belt: 'black' },
	{
		name: 'Sam-Il',
		movements: 33,
		grade: '3. dan',
		belt: 'black',
		hint: 'Antallet patrioter som planla uavhengighetsbevegelsen'
	},
	{
		name: 'Yoo-Sin',
		movements: 68,
		grade: '3. dan',
		belt: 'black',
		hint: 'De to siste sifrene i årstallet da Korea ble samlet'
	},
	{ name: 'Choi-Yong', movements: 46, grade: '3. dan', belt: 'black' },
	{
		name: 'Yon-Gae',
		movements: 49,
		grade: '4. dan',
		belt: 'black',
		hint: 'De to siste sifrene i årstallet da Yon-Gae tvang Tang-dynastiet ut av Korea'
	},
	{
		name: 'Ul-Ji',
		movements: 42,
		grade: '4. dan',
		belt: 'black',
		hint: 'Alderen til general Choi Hong Hi da han laget mønsteret'
	},
	{
		name: 'Moon-Moo',
		movements: 61,
		grade: '4. dan',
		belt: 'black',
		hint: 'De to siste sifrene i årstallet da Moon-Moo ble konge'
	},
	{
		name: 'So-San',
		movements: 72,
		grade: '5. dan',
		belt: 'black',
		hint: 'Alderen til So-San da han organiserte en hær av munker'
	},
	{
		name: 'Se-Jong',
		movements: 24,
		grade: '5. dan',
		belt: 'black',
		hint: 'Antallet bokstaver i det koreanske alfabetet'
	}
];

/** All grades in order. Several patterns can belong to the same grade. */
export const grades = [...new Set(patterns.map((pattern) => pattern.grade))];
