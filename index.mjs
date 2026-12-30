export const handler = async (event, context) => {
    console.log("Application Release 1.0 executed");

    return {
        statusCode: 200,
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            application: "Serverless Release Dashboard",
            release: "1.0",
            lambdaVersion: context.functionVersion,
            status: "Stable",
            message: "Welcome to Version 2",
            timestamp: new Date().toISOString()
        })
    };
};
