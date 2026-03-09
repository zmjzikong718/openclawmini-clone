import type {Message} from "./session" 
export interface AgentLoopParams {
    currentMessage:Message[];


}


// ============== 主循环 ==============
export async function RunAgentLoop(params:AgentLoopParams) {
   const pruneResult = pur
}