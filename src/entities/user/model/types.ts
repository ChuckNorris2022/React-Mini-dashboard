// src/entities/user/model/types.ts

export interface Address {
	street: string;
	suite: string;
	city: string;
	zipcode: string;
	geo: {
		lat: string;
		lng: string;
	};
}

export interface Company {
	name: string;
	catchPhrase: string;
	bs: string;
}

export interface User {
	id: number;
	name: string;
	username: string; // <-- Mana bu qizil chiziqni yo'qotadi
	email: string;
	address: Address; // <-- Address obyekti
	phone: string; // <-- Phone maydoni
	website: string; // <-- Website maydoni
	company: Company; // <-- Company obyekti
}
