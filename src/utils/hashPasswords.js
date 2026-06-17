import bcrypt from "bcrypt";

const SALT_ROUNDS = 10;

const hashPasswords = async (password) => {
	return await bcrypt.hash(password, SALT_ROUNDS);
};

const comparePassword = async (savedpassword, password) => {
	return await bcrypt.compare(savedpassword, password);
};

export { hashPasswords, comparePassword };
