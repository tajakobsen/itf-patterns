export type BeltColor = 'white' | 'yellow' | 'green' | 'blue' | 'red' | 'black';

export interface Pattern {
	name: string;
	movements: number;
	gup: string;
	belt: BeltColor;
	/** Color of the tape on the belt, for the grades that have one. */
	tape?: BeltColor;
	/** What the number of movements stands for, without giving the number away. */
	hint?: string;
}

export const patterns: Pattern[] = [
	{ name: 'Chon-Ji', movements: 19, gup: '9. gup', belt: 'white', tape: 'yellow' },
	{ name: 'Dan-Gun', movements: 21, gup: '8. gup', belt: 'yellow' },
	{
		name: 'Do-San',
		movements: 24,
		gup: '7. gup',
		belt: 'yellow',
		tape: 'green',
		hint: 'Hele livet til Ahn Chang-Ho (Do-San), viet til utdanning og Koreas uavhengighetsbevegelse'
	},
	{ name: 'Won-Hyo', movements: 28, gup: '6. gup', belt: 'green' },
	{
		name: 'Yul-Gok',
		movements: 38,
		gup: '5. gup',
		belt: 'green',
		tape: 'blue',
		hint: 'Breddegraden der Yi I (Yul-Gok) ble født'
	},
	{
		name: 'Joong-Gun',
		movements: 32,
		gup: '4. gup',
		belt: 'blue',
		hint: 'Alderen til Ahn Joong-Gun da han ble henrettet'
	},
	{
		name: 'Toi-Gye',
		movements: 37,
		gup: '3. gup',
		belt: 'blue',
		tape: 'red',
		hint: 'Breddegraden der Yi Hwang (Toi-Gye) ble født'
	},
	{
		name: 'Hwa-Rang',
		movements: 29,
		gup: '2. gup',
		belt: 'red',
		hint: 'Nummeret på infanteridivisjonen der taekwon-do ble utviklet til modenhet'
	},
	{ name: 'Choong-Moo', movements: 30, gup: '1. gup', belt: 'red', tape: 'black' }
];
