import { registerUser, loginUser } from "../services/auth.service.js";
import { send } from "../utils/helpers.js";

export const register = async (req, res, next) => {
  try {
    const { email, password, fullname } = req.body;

    const createdUser = await registerUser(email, password, fullname || null);

    send(res, 201, true, "User created successfully", createdUser);
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const token = await loginUser(email, password);

    send(res, 200, true, "User logged in successfully", token);
  } catch (err) {
    next(err);
  }
};
