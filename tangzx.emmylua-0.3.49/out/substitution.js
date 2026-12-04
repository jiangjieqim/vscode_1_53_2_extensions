"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const path = require("path");
const vscode_1 = require("vscode");
function getWorkspaceFolderByName(workspaceName) {
    const ws = vscode_1.workspace.workspaceFolders;
    if (ws) {
        let workspace = ws.find(w => w.name === workspaceName);
        if (workspace) {
            return workspace.uri.fsPath;
        }
        else {
            return ws[0].uri.fsPath;
        }
    }
    return null;
}
function substituteFolder(oriPath) {
    let ret = oriPath;
    let pattern = /(?:\$\{workspaceFolder(?:\:([^\.]+))?\})/;
    let innerMatch = pattern.exec(oriPath);
    if (innerMatch !== null) {
        let path = getWorkspaceFolderByName(innerMatch[1]);
        if (path) {
            ret = oriPath.replace(pattern, path);
        }
    }
    ret = path.resolve(ret);
    return ret;
}
exports.substituteFolder = substituteFolder;
//# sourceMappingURL=substitution.js.map