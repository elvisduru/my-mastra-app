import { mastra } from "./mastra";
import readline from "readline";

async function promptConfirmation(): Promise<boolean> {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    return new Promise((resolve) => {
        rl.question("Do you want to confirm? (y/n): ", (answer) => {
            rl.close();
            resolve(answer.trim().toLowerCase() === "y");
        });
    });
}

async function runHumanInLoopWorkflow(input: { value: number }) {
    console.log("\n🚦 Running 'humanInLoopWorkflow' with input:", input);

    try {
        const workflow = mastra.getWorkflow("humanInLoopWorkflow");
        if (!workflow) throw new Error("Workflow not found");

        const run = await workflow.createRunAsync();
        let result = await run.start({ inputData: input });

        // Check if workflow is suspended (waiting for human input)
        if (result.status === "suspended") {
            console.log("⏸️ Workflow suspended, waiting for human confirmation...");
            const confirm = await promptConfirmation();
            result = await run.resume({ resumeData: { confirm }, step: result.suspended[0] });
        }

        if (result.status === "success") {
            console.log("✅ Workflow completed. Output:");
            console.log(JSON.stringify(result.result, null, 2));
        } else {
            console.error("❌ Workflow did not complete successfully:", result.status);
        }
    } catch (error) {
        console.error("❌ Error:", (error as Error).message);
    }
}

// Example test run
runHumanInLoopWorkflow({ value: 42 });
