const { app } = require('@azure/functions');

app.timer('timerTrigger', {
    schedule: '0 */5 * * * *',
    handler: async (myTimer, context) => {
        const timeStamp = new Date().toISOString();

        if (myTimer.isPastDue) {
            context.log('Timer function is running late!');
        }

        context.log('Timer trigger function ran!', timeStamp);
    }
});
