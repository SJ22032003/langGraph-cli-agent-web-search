
# LangGraph Agent

LangGraph Agent is a command-line conversational AI agent built using [LangGraph](https://github.com/langchain-ai/langgraph), [LangChain](https://github.com/langchain-ai/langchain), and Bun. It leverages large language models and tool integrations to provide interactive, context-aware responses and perform tasks such as web search and date retrieval.

## Features

- **Conversational AI**: Interact with an AI agent powered by DeepInfra's GPT-OSS-20B model.
- **Tool Integration**: Supports tools like Tavily web search and current date retrieval.
- **Memory Management**: Uses LangGraph's `MemorySaver` for conversation state and memory.
- **Command-Line Interface**: Simple CLI for user interaction.
- **Extensible Workflow**: Built on a state graph for flexible agent workflows.

## How It Works

1. **User Input**: You type a message in the terminal.
2. **Agent Processing**: The agent uses the LLM and available tools to process your request.
3. **Tool Usage**: If the LLM decides a tool is needed (e.g., web search, date), it invokes the tool.
4. **Response**: The agent replies with the result, continuing the conversation until you type `exit`.

## Technologies Used

- **Bun**: Fast JavaScript runtime for running and managing dependencies.
- **LangGraph**: Framework for building stateful, tool-using agents.
- **LangChain**: Modular components for LLMs, tools, and memory.
- **DeepInfra**: LLM provider (GPT-OSS-20B).
- **Tavily**: Web search tool integration.
- **Zod**: Schema validation for tool outputs.
- **Chalk**: Terminal output styling.

## Setup

1. **Clone the repository**
	```bash
	git clone <repo-url>
	cd langgraph-agent
	```
2. **Install dependencies**
	```bash
	bun install
	```
3. **Set environment variables**
	- `DEEPINFRA_API_KEY`: Your DeepInfra API key
	- `TAVILY_API_KEY`: Your Tavily API key
   
	You can set these in your shell or in a `.env` file.

4. **Run the agent**
	```bash
	bun run index.ts
	```

## Usage

- Type your questions or commands in the terminal.
- The agent will respond using its LLM and tools.
- Type `exit` to quit.

## Example

```
You: What is the current date?
AI: 2025-09-14T12:34:56.789Z

You: Search for latest AI news
AI: [Search results from Tavily]
```

## Project Structure

- `index.ts`: Main agent logic and workflow.
- `package.json`: Project dependencies and scripts.
- `tsconfig.json`: TypeScript configuration.
- `bun.lock`: Bun lockfile for dependencies.

## License

MIT

## Acknowledgements

- [LangChain](https://github.com/langchain-ai/langchain)
- [LangGraph](https://github.com/langchain-ai/langgraph)
- [DeepInfra](https://deepinfra.com/)
- [Tavily](https://www.tavily.com/)
- [Bun](https://bun.sh)
