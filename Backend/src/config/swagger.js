const auth = [{ bearerAuth: [] }];

const swaggerSpec = {
  openapi: '3.0.3',
  info: {
    title: 'GROWUP DIGITAL API',
    version: '1.0.0',
    description: 'Production backend API for GROWUP DIGITAL (growupdigitalagency.com, Amravati, MH)',
  },
  servers: [{ url: '/api/v1', description: 'API v1' }],
  components: {
    securitySchemes: {
      bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
    },
  },
  paths: {
    '/health': { get: { tags: ['Health'], summary: 'Health check', responses: { 200: { description: 'OK' } } } },
    '/auth/login': { post: { tags: ['Auth'], summary: 'Login', responses: { 200: { description: 'Tokens issued' } } } },
    '/auth/logout': { post: { tags: ['Auth'], security: auth, summary: 'Logout', responses: { 200: { description: 'Logged out' } } } },
    '/auth/refresh-token': { post: { tags: ['Auth'], summary: 'Refresh access token', responses: { 200: { description: 'Refreshed' } } } },
    '/auth/me': { get: { tags: ['Auth'], security: auth, summary: 'Current user profile', responses: { 200: { description: 'User profile' } } } },
    '/users': {
      get: { tags: ['Users'], security: auth, summary: 'List users', responses: { 200: { description: 'Users list' } } },
      post: { tags: ['Users'], security: auth, summary: 'Create user', responses: { 201: { description: 'Created' } } },
    },
    '/leads/audit': { post: { tags: ['Leads'], summary: 'Submit Free Business Audit form', responses: { 201: { description: 'Submitted' } } } },
    '/leads/contact': { post: { tags: ['Leads'], summary: 'Submit Contact form', responses: { 201: { description: 'Submitted' } } } },
    '/leads': { get: { tags: ['Leads'], security: auth, summary: 'List leads', responses: { 200: { description: 'Leads list' } } } },
    '/leads/{id}/assign': { patch: { tags: ['Leads'], security: auth, summary: 'Assign lead to staff', responses: { 200: { description: 'Assigned' } } } },
    '/clients/convert/{leadId}': { post: { tags: ['Clients'], security: auth, summary: 'Convert lead to client', responses: { 201: { description: 'Converted' } } } },
    '/clients': {
      get: { tags: ['Clients'], security: auth, summary: 'List clients', responses: { 200: { description: 'Clients list' } } },
      post: { tags: ['Clients'], security: auth, summary: 'Create client', responses: { 201: { description: 'Created' } } },
    },
    '/services': {
      get: { tags: ['Services'], summary: 'List services', responses: { 200: { description: 'Services list' } } },
      post: { tags: ['Services'], security: auth, summary: 'Create service', responses: { 201: { description: 'Created' } } },
    },
    '/services/{slug}': { get: { tags: ['Services'], summary: 'Get service by slug', responses: { 200: { description: 'Service details' } } } },
    '/portfolio': {
      get: { tags: ['Portfolio'], summary: 'List portfolio items', responses: { 200: { description: 'Portfolio list' } } },
      post: { tags: ['Portfolio'], security: auth, summary: 'Create portfolio item', responses: { 201: { description: 'Created' } } },
    },
    '/blogs': {
      get: { tags: ['Blogs'], summary: 'List blogs', responses: { 200: { description: 'Blogs list' } } },
      post: { tags: ['Blogs'], security: auth, summary: 'Create blog', responses: { 201: { description: 'Created' } } },
    },
    '/blogs/{slug}': { get: { tags: ['Blogs'], summary: 'Get blog by slug', responses: { 200: { description: 'Blog post' } } } },
    '/blogs/{id}/publish': { patch: { tags: ['Blogs'], security: auth, summary: 'Toggle blog publish status', responses: { 200: { description: 'Toggled' } } } },
    '/testimonials': {
      get: { tags: ['Testimonials'], summary: 'List testimonials', responses: { 200: { description: 'Testimonials list' } } },
      post: { tags: ['Testimonials'], security: auth, summary: 'Create testimonial', responses: { 201: { description: 'Created' } } },
    },
    '/team': {
      get: { tags: ['Team'], summary: 'List team members', responses: { 200: { description: 'Team list' } } },
      post: { tags: ['Team'], security: auth, summary: 'Add team member', responses: { 201: { description: 'Created' } } },
    },
    '/settings': {
      get: { tags: ['Settings'], summary: 'Get website settings', responses: { 200: { description: 'Settings' } } },
      put: { tags: ['Settings'], security: auth, summary: 'Update website settings', responses: { 200: { description: 'Updated' } } },
    },
    '/files/upload': { post: { tags: ['Files'], security: auth, summary: 'Upload image/video/reel to Cloudinary', responses: { 201: { description: 'Uploaded' } } } },
    '/files': { get: { tags: ['Files'], security: auth, summary: 'List uploaded files', responses: { 200: { description: 'Files list' } } } },
    '/notifications': { get: { tags: ['Notifications'], security: auth, summary: 'List notification logs', responses: { 200: { description: 'Notifications list' } } } },
    '/activity-logs': { get: { tags: ['ActivityLogs'], security: auth, summary: 'List audit logs', responses: { 200: { description: 'Activity logs' } } } },
    '/analytics/overview': { get: { tags: ['Analytics'], security: auth, summary: 'Dashboard overview metrics', responses: { 200: { description: 'Overview metrics' } } } },
  },
};

module.exports = swaggerSpec;
