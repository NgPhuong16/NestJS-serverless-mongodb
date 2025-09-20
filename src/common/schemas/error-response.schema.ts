export const UnauthorizedResponseSchema = {
  type: 'object',
  properties: {
    success: { type: 'boolean', example: false },
    message: { type: 'string', example: 'Unauthorized' },
    messageCode: { type: 'string', example: 'UNAUTHORIZED' },
    error: {
      type: 'object',
      properties: {
        details: { type: 'string', example: 'Unauthorized' },
        path: { type: 'string', example: '/users' },
        timestamp: { type: 'string', format: 'date-time', example: '2025-09-09T17:05:05.372Z' },
      },
    },
  },
};

export const ForbiddenResponseSchema = {
  type: 'object',
  properties: {
    success: { type: 'boolean', example: false },
    message: { type: 'string', example: 'Forbidden' },
    messageCode: { type: 'string', example: 'FORBIDDEN' },
    error: {
      type: 'object',
      properties: {
        details: { type: 'string', example: 'Forbidden resource' },
        path: { type: 'string', example: '/users' },
        timestamp: { type: 'string', format: 'date-time', example: '2025-09-09T17:05:05.372Z' },
      },
    },
  },
};

export const NotFoundResponseSchema = {
  type: 'object',
  properties: {
    success: { type: 'boolean', example: false },
    message: { type: 'string', example: 'Not Found' },
    messageCode: { type: 'string', example: 'NOT_FOUND' },
    error: {
      type: 'object',
      properties: {
        details: { type: 'string', example: 'User not found with this ID' },
        path: { type: 'string', example: '/users/507f1f77bcf86cd799439011' },
        timestamp: { type: 'string', format: 'date-time', example: '2025-09-09T17:05:05.372Z' },
      },
    },
  },
};
