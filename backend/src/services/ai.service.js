import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import fs from "fs";
import path from "path";

const model = new ChatGoogleGenerativeAI({
    model: "gemini-2.0-flash",
    apiKey: process.env.GOOGLE_API_KEY
})

const promptPath = path.join(process.cwd(), "public", "ai-prompt.txt");
const promptText = fs.readFileSync(promptPath, "utf-8")

const analizeImage = async (files) => {
    try {
        // Convert file objects to base64 strings
        const imageContents = files.map(file => ({
            type: "image_url",
            image_url: {
                url: `data:${file.mimetype};base64,${file.buffer.toString("base64")}`
            }
        }));

        // Create the message with text and images
        const message = {
            role: "user",
            content: [
                { type: "text", text: promptText },
                ...imageContents
            ]
        };

        const response = await model.invoke([message]);
        
        return response;

    } catch(error){
        console.error("AI Service Error:", error);
        return error;
    }
}

export default analizeImage