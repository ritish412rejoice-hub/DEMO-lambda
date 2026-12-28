
export const handler = async (event) => {
    console.log("Lambda Docker container executed");

    return {
        statusCode: 200,
        body: JSON.stringify({
            message: "Hello from Lambda Docker Container!",
            event: event
        })
    };
};
