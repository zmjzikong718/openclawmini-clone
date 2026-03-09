export interface ContentBlock{
    type: "terxt"|"tool_use"|"tool_result";
    text?:string;

    id?:string;
    name?:string;
    input?:Record<string,unknown>;

    tool_use_id?:string;
    content?:string;  
}

export interface Message{
    role: "user" | "assistant";
    content: string | ContentBlock[];
    timestamp: number;
}

