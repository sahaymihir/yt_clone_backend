import { sql } from "../configs/connectDB.js";
import { hashPasswords, comparePassword } from "../utils/hashPasswords.js";

/**
 * @name getAllUsersService
 * @description Service to get all users from the database
 * @returns {Promise<Array>} Array of users
 */
const getAllUsersService = async () => {
	const result = await sql`SELECT * FROM Users`;
	return result;
};

/**
 * @name getUserById
 * @description Service to get a user by their ID
 * @param {string} userId - The ID of the user to retrieve
 * @returns {Promise<Object>} The user object if found, otherwise null
 */
const getUserById = async (userId) => {
	const result = await sql`SELECT * FROM Users WHERE id = ${userId}`;
	return result;
};

/**
 * @name getUserByUsernameOrEmail
 * @description Service to get a user by their username or email
 * @param {string} username - The username of the user to retrieve
 * @param {string} email - The email of the user to retrieve
 * @returns {Promise<Object>} The user object if found, otherwise null
 */
const getUserByUsernameOrEmail = async (username, email) => {
	const result =
		await sql`SELECT * FROM Users WHERE username = ${username} OR email = ${email}`;
	return result[0];
};

/**
 * @name createUser
 * @description Service to create a new user
 * @param {string} username - The username of the user to create
 * @param {string} name - The name of the user to create
 * @param {string} email - The email of the user to create
 * @param {string} password - The password of the user to create
 * @returns {Promise<Object>} The created user object
 */
const createUser = async (username, name, email, password) => {
	const hashedPassword = await hashPasswords(password);
	const result =
		await sql`INSERT INTO Users(username,name,email,password) VALUES (${username},${name},${email},${hashedPassword}) RETURNING id,username,name,email`;
	return result[0];
};

/**
 * @name updateUser
 * @description Service to update an existing user
 * @param {string} id - The ID of the user to update
 * @param {string} name - The new name of the user
 * @param {string} username - The new username of the user
 * @param {string} email - The new email of the user
 * @returns {Promise<Object>} The updated user object
 */
const updateUser = async (id, name, username, email) => {
	const result = await sql`
    UPDATE Users 
    SET name=${name}, username=${username}, email=${email}
    WHERE id=${id}
    RETURNING *
  `;
	return result;
};

/**
 * @name deleteUser
 * @description Service to delete a user
 * @param {string} userId - The ID of the user to delete
 * @returns {Promise<Object>} The result of the delete operation
 */
const deleteUser = async (userId) => {
	const result = await sql`DELETE FROM Users WHERE id=${userId}`;
	return result;
};

/**
 * @name verifyPassword
 * @description Service to verify a password against a hashed password
 * @param {string} savedPassword - The hashed password stored in the database
 * @param {string} password - The plain text password to verify
 * @returns {Promise<boolean>} True if the passwords match, false otherwise
 */
const verifyPassword = async (savedPassword, password) => {
	return await comparePassword(savedPassword, password);
};

export {
	getAllUsersService,
	getUserById,
	createUser,
	updateUser,
	deleteUser,
	getUserByUsernameOrEmail,
	verifyPassword,
};
