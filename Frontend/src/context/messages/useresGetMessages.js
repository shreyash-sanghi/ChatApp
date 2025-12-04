import { useEffect, useState } from "react";
import useConversation from "../../zustand/useConversation.js";
import { axiosInstance } from "../../API/axiosApi.js";

const useGetMessage = () => {
  const [loading, setLoading] = useState(false);
  const { messages, setMessage, selectedConversation } = useConversation();

  useEffect(() => {
    if (!selectedConversation?._id) return;  // ⬅ prevent calling API with null

    const getMessages = async () => {
      try {
        setLoading(true);
        const res = await axiosInstance.get(
          `/message/get/${selectedConversation._id}`
        );
        setMessage(res.data);
      } catch (error) {
        console.error("Error fetching messages", error);
      } finally {
        setLoading(false);
      }
    };

    getMessages();
  }, [selectedConversation]); // remove setMessage from dependency

  return { loading, messages };
};

export default useGetMessage;
