import { StateGraph, MessagesAnnotation, MemorySaver, END, START } from "@langchain/langgraph";
import { ChatDeepInfra } from "@langchain/community/chat_models/deepinfra";
import readline from 'readline/promises';
import { ToolNode } from "@langchain/langgraph/prebuilt";
import type { AIMessage } from "@langchain/core/messages";
import { z } from "zod";
import { tool } from "@langchain/core/tools";
import { TavilySearch } from "@langchain/tavily";
import chalk from "chalk";

const memorySaver = new MemorySaver();

const currentDate = tool(
  async () => new Date().toISOString(),
  {
    name: "current_date",
    description: "Get the current date and time in ISO format.",
    schema: z.string().describe("The current date and time in ISO format."),
  }
)

const tools: any[] = [
  currentDate,
  new TavilySearch({ maxResults: 2, tavilyApiKey: process.env.TAVILY_API_KEY! })
];
const toolsNode = new ToolNode(tools);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const model = new ChatDeepInfra({
  model: 'openai/gpt-oss-20b',
  temperature: 0.7,
  maxTokens: 500,
  apiKey: process.env.DEEPINFRA_API_KEY,
});

const llmWithTools = model.bindTools(tools);

const callModel = async (state: typeof MessagesAnnotation.State) => {
  const response = await llmWithTools.invoke(state.messages);
  return { messages: [response] };
}

const shouldContinue = async (state: typeof MessagesAnnotation.State) => {
  const lastMessage = state.messages[state.messages.length - 1] as AIMessage;
  if (lastMessage.tool_calls?.length) {
    return "tools";
  }
  // Otherwise, we stop (reply to the user) using the special "__end__" node
  return END;
}

const workflow = new StateGraph(MessagesAnnotation)
  .addNode("agent", callModel)
  .addEdge(START, "agent")
  .addNode("tools", toolsNode)
  .addEdge("tools", "agent")
  .addConditionalEdges("agent", shouldContinue);


const app = workflow.compile({ checkpointer: memorySaver });

async function main() {
  console.log("Welcome to the LangGraph Agent!");

  while (true) {
    const userInput = await rl.question(chalk.bgGreen("You: "));
    if (userInput.toLowerCase() === 'exit') {
      console.log("Exiting the LangGraph Agent. Goodbye!");
      break;
    }

    const finalState = await app.invoke({
      messages: { role: "user", content: userInput },
    }, { configurable: { thread_id: "default" } }); // for memory purposes, we use a constant thread_id

    const lastMessage = finalState.messages[finalState.messages.length - 1];
    console.log(chalk.bgBlue("AI: "), lastMessage.content);
  }

  rl.close();

}

main();