import axios from "axios";

export const api = axios.create({
	// Hozircha test uchun JSONPlaceholder yoki o'zingizni backend manzilingizni yozing
	baseURL: "https://jsonplaceholder.typicode.com",
});
