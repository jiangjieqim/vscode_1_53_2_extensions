"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const path = require("path");
const vscode = require("vscode");
const substitution_1 = require("./substitution");
function validateJava(javaPath) {
    //TODO check java path
    return false;
}
function default_1() {
    var executableFile = "java";
    if (process["platform"] === "win32") {
        executableFile += ".exe";
    }
    var settingsPath = vscode.workspace.getConfiguration("emmylua").get("java.home");
    if (settingsPath) {
        let fullPath = substitution_1.substituteFolder(settingsPath);
        let javaPath = path.join(fullPath, "bin", executableFile);
        return javaPath;
    }
    if ("JAVA_HOME" in process.env) {
        let javaHome = process.env.JAVA_HOME;
        let javaPath = path.join(javaHome, "bin", executableFile);
        return javaPath;
    }
    if ("PATH" in process.env) {
        let PATH = process.env.PATH;
        let paths = PATH.split(path.delimiter);
        let pathCount = paths.length;
        for (let i = 0; i < pathCount; i++) {
            let javaPath = path.join(paths[i], executableFile);
            if (validateJava(javaPath)) {
                return javaPath;
            }
        }
    }
    return null;
}
exports.default = default_1;
//# sourceMappingURL=findJava.js.map