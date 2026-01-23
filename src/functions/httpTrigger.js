const { app } = require('@azure/functions');

app.http('httpTrigger', {
    methods: ['GET', 'POST'],
    authLevel: 'function',
    handler: async (request, context) => {
        context.log('JavaScript HTTP trigger function processed a request.');

        const name = request.query.get('name') || await request.text() || 'World';

        const responseMessage = name
            ? `Hello, ${name}. This HTTP triggered function executed successfully.`
            : 'This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.';

        return { body: responseMessage };
    }
});
