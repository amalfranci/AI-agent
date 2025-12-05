type Provider = "openai" | "gemini" | "grok";

type HelloOutput = {
  ok: true;
  provider: Provider;
  model: string;
  message: string;
};
