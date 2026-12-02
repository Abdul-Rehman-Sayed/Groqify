const getGroqAPIResponse = async (messages) => {
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: "meta-llama/llama-prompt-guard-2-86m",
      messages,
    }),
  };
  try {
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      options,
    );
    const data = await response.json();
    if (!data.choices || !data.choices[0]) {
      throw new Error(data.error?.message || "Invalid response from Groq API");
    }
    return data.choices[0].message.content;
  } catch (error) {
    throw error;
  }
};

export default getGroqAPIResponse;
