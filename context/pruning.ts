export type PruneResult = {
    message:Message[];
    droppedMessages:Message[];
    trimmedToolResults:number;

    totalChars:number;
    keptChars:number;
    droppedChars:number;
    budgetChars:number;

}
import type { Message } from "../session.js";
export function pruneContextMessage(params:{
    message:Message[];
    contextWindowTokens:number;
}):PruneResult{
    
}

}
}