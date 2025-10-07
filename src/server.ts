import app from "./app.js";

const start = async () => {
    try {
        await app.listen({ port: 8000 });
        console.log(`Server is running on PORT 8000`)
    } catch (error) {
        console.error(error);
    }
}

start();
