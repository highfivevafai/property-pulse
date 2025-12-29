"use server";
import connectDB from "@/config/database";
import Message from "@/models/Message";
import { getSessionUser } from "@/utils/getSessionUser";

async function addMessage(previousState, formData) {
  try {
    await connectDB();

    const sessionUser = await getSessionUser();

    if (!sessionUser || !sessionUser.userId) {
      throw new Error("User ID is required");
    }

    const { userId } = sessionUser;

    const recipient = formData.get("recipient");

    if (userId === recipient) {
      return { error: "You can not send message to yourself" };
    }

    const newMessage = new Message({
      sender: userId,
      recipient,
      property: formData.get("property"),
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      body: formData.get("body"),
    });

    console.log("Attempting to save message:", newMessage);
    const savedMessage = await newMessage.save();
    console.log("Message saved successfully:", savedMessage);

    return { submitted: true };
  } catch (error) {
    console.error("Error in addMessage:", error);
    return { error: error.message };
  }
}

export default addMessage;
