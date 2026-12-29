
export const handler = async (event) => {
    console.log("Lambda Docker Version 2 executed");

    return {
        statusCode: 200,
        body: JSON.stringify({
            message: "Updated Lambda Docker Container!",
            version: "v2",
            event: event
        })
    };
};
