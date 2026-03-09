class SessionManager {
  baseDir: string;
  states: Map<string, SessionState>;
}
  constructor(baseDir: string = "./.openclaw-mini/sessions") {
    this.baseDir = baseDir;
  }