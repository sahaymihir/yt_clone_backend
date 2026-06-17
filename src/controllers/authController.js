import {
	createUser,
	getUserById,
	getUserByUsernameOrEmail,
	verifyPassword,
} from "../models/userModel.js";
import generateToken from "../utils/generateToken.js";

// Handle Response
const handleResponse = (res, status, message, data = null) => {
	res.status(status).json({
		message,
		data,
	});
};

// Validate request
const validateRequest = (req) => {
	const { username, name, email, password } = req.body;

	if (!username || !name || !email || !password) {
		res.status(400);
		throw new Error("Username, email, and password are required");
	}
	return { username, name, email, password };
};

/**
 * @name loginController
 * @description Controller for user login
 * @route POST /api/auth/login
 * @access Public
 */ 
const loginController = async (req, res) => {
	const { username, email, password } = validateRequest(req);
	const existingUser = await getUserByUsernameOrEmail(username, email);
	if (!existingUser && !verifyPassword(existingUser.password, password)) {
		res.status(404);
		throw new Error("Invalid Credentials");
	}
	generateToken(res, existingUser.id);
	handleResponse(res, 200, `Welcome ${username}`, existingUser);
};

/**
 * @name registerController
 * @description Controller for user registration
 * @route POST /api/auth/register
 * @access Public   
 */
const registerController = async (req, res) => {
	const { username, name, email, password } = validateRequest(req);

	const existingUsers = await getUserByUsernameOrEmail(username, email);
	if (existingUsers) {
		res.status(400);
		throw new Error("User with this username/email already exists");
	}

	const user = await createUser(username, name, email, password);

	if (!user) {
		res.status(400);
		throw new Error("User creation failed");
	}

	generateToken(res, user.id);
	handleResponse(res, 201, "User Created Successfully", user);
};

/**
 * @name logoutController
 * @description Controller for user logout
 * @route POST /api/auth/logout
 * @access Private
 */
const logoutController = (req, res) => {
    const token = res.cookies.jwt;
    if (token) {
		await blacklistTokenModel.create({ token });
	}
    
};

/**
 * @name userProfileController
 * @description Controller for user profile
 * @route GET /api/auth/profile
 * @access Private
 */
const profileController = (req, res) => {

};

export {
	loginController,
	registerController,
	logoutController,
	profileController,
};
