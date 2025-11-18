import {
  getEmployees,
  getEmployeeById as getEmployeeByIdService,
  createEmployee as createEmployeeService,
  updateEmployee as updateEmployeeService,
  deleteEmployee as deleteEmployeeService,
} from "../services/employees.service.js";
import { send } from "../utils/helpers.js";

export const getAllEmployees = async (req, res, next) => {
  try {
    const { name } = req.query;
    const result = await getEmployees(name);

    if (name) {
      // Single employee found by name search
      send(
        res,
        200,
        true,
        `Employee with id #${result.employee_id} retrieved successfully`,
        result,
      );
    } else {
      // All employees
      send(res, 200, true, "All employees retrieved successfully", result);
    }
  } catch (err) {
    next(err);
  }
};

export const getEmployeeById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const employee = await getEmployeeByIdService(id);

    send(
      res,
      200,
      true,
      `Employee with id #${employee.employee_id} retrieved successfully`,
      employee,
    );
  } catch (err) {
    next(err);
  }
};

export const createEmployee = async (req, res, next) => {
  try {
    const createdEmployee = await createEmployeeService(req.body);

    send(res, 201, true, "Employee created successfully", createdEmployee);
  } catch (err) {
    next(err);
  }
};

export const updateEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updatedEmployee = await updateEmployeeService(id, req.body);

    send(
      res,
      200,
      true,
      `Employee with id: ${id} updated successfully`,
      updatedEmployee,
    );
  } catch (err) {
    next(err);
  }
};

export const deleteEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;
    await deleteEmployeeService(id);

    send(res, 200, true, `Employee with id: ${id} deleted successfully`, null);
  } catch (err) {
    next(err);
  }
};
