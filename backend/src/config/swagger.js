import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Cisco Employee Management API",
      version: "1.0.0",
      description: "API documentation for Cisco Employee Management System",
      contact: {
        name: "API Support",
        email: "support@cisco.com",
      },
    },
    servers: [
      {
        url: "http://localhost:4000/api",
        description: "Development server",
      },
      {
        url: "https://api.cisco.com/api",
        description: "Production server",
      },
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "Enter your JWT token",
        },
      },
      schemas: {
        User: {
          type: "object",
          properties: {
            user_id: {
              type: "integer",
              example: 1,
            },
            email: {
              type: "string",
              format: "email",
              example: "user@cisco.com",
            },
            fullname: {
              type: "string",
              example: "John Doe",
            },
          },
        },
        Employee: {
          type: "object",
          properties: {
            employee_id: {
              type: "integer",
              example: 1,
            },
            service_id: {
              type: "integer",
              nullable: true,
              example: 1,
            },
            employee_number: {
              type: "string",
              example: "MEM0001",
            },
            first_name: {
              type: "string",
              example: "Alice",
            },
            last_name: {
              type: "string",
              example: "Johnson",
            },
            address: {
              type: "string",
              example: "123 Main St, San Francisco, CA",
            },
            hiring_date: {
              type: "string",
              format: "date",
              example: "2020-01-15",
            },
            phone_number: {
              type: "string",
              example: "+1-415-555-0101",
            },
            email: {
              type: "string",
              format: "email",
              example: "alice.johnson@cisco.com",
            },
            salary: {
              type: "integer",
              example: 95000,
            },
            photo_url: {
              type: "string",
              nullable: true,
              example: "https://example.com/photo.jpg",
            },
            job_title: {
              type: "string",
              example: "Senior Software Engineer",
            },
          },
        },
        Service: {
          type: "object",
          properties: {
            service_id: {
              type: "integer",
              example: 1,
            },
            label: {
              type: "string",
              example: "Engineering",
            },
            responsible_id: {
              type: "integer",
              nullable: true,
              example: 2,
            },
          },
        },
        TimeoffType: {
          type: "object",
          properties: {
            timeoff_type_id: {
              type: "integer",
              example: 1,
            },
            label: {
              type: "string",
              example: "Vacation",
            },
          },
        },
        Timeoff: {
          type: "object",
          properties: {
            timeoff_id: {
              type: "integer",
              example: 1,
            },
            employee_id: {
              type: "integer",
              example: 1,
            },
            timeoff_type_id: {
              type: "integer",
              example: 1,
            },
            start_date: {
              type: "string",
              format: "date",
              example: "2024-12-20",
            },
            end_date: {
              type: "string",
              format: "date",
              nullable: true,
              example: "2024-12-27",
            },
            duration: {
              type: "integer",
              nullable: true,
              example: 8,
            },
            status: {
              type: "string",
              nullable: true,
              example: "Approved",
            },
          },
        },
        Error: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: false,
            },
            message: {
              type: "string",
              example: "Error message",
            },
            data: {
              type: "object",
              nullable: true,
            },
          },
        },
        Success: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },
            message: {
              type: "string",
              example: "Operation successful",
            },
            data: {
              type: "object",
            },
          },
        },
      },
    },
    security: [
      {
        BearerAuth: [],
      },
    ],
  },
  apis: ["./src/routes/*.js", "./src/controllers/*.js"], // Path to files with annotations
};

const swaggerSpec = swaggerJsdoc(options);

export const setupSwagger = (app) => {
  app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec, {
      customCss: ".swagger-ui .topbar { display: none }",
      customSiteTitle: "Cisco API Documentation",
    }),
  );

  // JSON endpoint for swagger spec
  app.get("/api-docs.json", (req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.send(swaggerSpec);
  });

  console.log("📚 Swagger documentation available at /api-docs");
};

export default swaggerSpec;
