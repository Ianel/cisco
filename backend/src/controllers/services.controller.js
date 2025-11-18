import {
  getServices,
  getServiceById as getServiceByIdService,
  createService as createServiceService,
  updateService as updateServiceService,
  deleteService as deleteServiceService,
} from "../services/services.service.js";
import { send } from "../utils/helpers.js";

export const getAllServices = async (req, res, next) => {
  try {
    const { label } = req.query;
    const result = await getServices(label);

    if (label) {
      // Single service found by label
      send(
        res,
        200,
        true,
        `Service with label ${label} retrieved successfully`,
        result,
      );
    } else {
      // All services
      send(res, 200, true, "All services retrieved successfully", result);
    }
  } catch (err) {
    next(err);
  }
};

export const getServiceById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const service = await getServiceByIdService(id);

    send(
      res,
      200,
      true,
      `Service with id ${id} retrieved successfully`,
      service,
    );
  } catch (err) {
    next(err);
  }
};

export const createService = async (req, res, next) => {
  try {
    const createdService = await createServiceService(req.body);

    send(res, 201, true, "Service created successfully", createdService);
  } catch (err) {
    next(err);
  }
};

export const updateService = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updatedService = await updateServiceService(id, req.body);

    send(
      res,
      200,
      true,
      `Service with id: ${id} updated successfully`,
      updatedService,
    );
  } catch (err) {
    next(err);
  }
};

export const deleteService = async (req, res, next) => {
  try {
    const { id } = req.params;
    await deleteServiceService(id);

    send(res, 200, true, `Service with id: ${id} deleted successfully`, null);
  } catch (err) {
    next(err);
  }
};
