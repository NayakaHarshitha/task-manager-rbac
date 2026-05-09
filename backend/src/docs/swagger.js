const swaggerJsDoc = require(
  "swagger-jsdoc"
);

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Task Manager API",
      version: "1.0.0",
    },
    servers: [
      {
        url:
          "http://localhost:5000/api/v1",
      },
    ],
  },
  apis: [],
};

const swaggerSpec =
  swaggerJsDoc(options);

module.exports = swaggerSpec;