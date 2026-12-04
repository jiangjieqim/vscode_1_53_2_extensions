"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const vscode = require("vscode");
const path = require("path");
const path_1 = require("path");
class DebuggerProvider {
    constructor(type, context) {
        this.type = type;
        this.context = context;
        context.subscriptions.push(vscode.debug.onDidReceiveDebugSessionCustomEvent(e => {
            if (e.session.type === this.type) {
                this.onDebugCustomEvent(e);
            }
        }));
        context.subscriptions.push(vscode.debug.onDidTerminateDebugSession(e => this.onTerminateDebugSession(e)));
    }
    isNullOrEmpty(s) {
        return !s || s.trim().length === 0;
    }
    getSourceRoots() {
        const workspaceFolders = vscode.workspace.workspaceFolders || [];
        const list = workspaceFolders.map(f => { return f.uri.fsPath; });
        const config = vscode.workspace.getConfiguration("emmylua").get("source.roots") || [];
        return list.concat(config.map(item => { return path_1.normalize(item); }));
    }
    getExt() {
        const ext = ['.lua'];
        const associations = vscode.workspace.getConfiguration("files").get("associations");
        for (const key in associations) {
            if (associations.hasOwnProperty(key)) {
                const element = associations[key];
                if (element === 'lua' && key.substr(0, 2) === '*.') {
                    ext.push(key.substr(1));
                }
            }
        }
        return ext;
    }
    onDebugCustomEvent(e) {
        return __awaiter(this, void 0, void 0, function* () {
            if (e.event === 'findFileReq') {
                const file = e.body.file;
                const ext = e.body.ext;
                const seq = e.body.seq;
                const parsedPath = path.parse(file);
                let fileNames = [parsedPath.base];
                for (let i = 0; i < ext.length; i++) {
                    const e = ext[i];
                    fileNames.push(`${parsedPath.base}${e}`);
                }
                let results = [];
                for (let i = 0; i < fileNames.length; i++) {
                    const fileName = fileNames[i];
                    let include = `**/${fileName}`;
                    const uris = yield vscode.workspace.findFiles(include);
                    if (uris.length > 0) {
                        results = uris;
                        break;
                    }
                }
                e.session.customRequest('findFileRsp', { files: results.map(it => it.fsPath), seq: seq });
            }
        });
    }
    onTerminateDebugSession(session) {
    }
    dispose() { }
}
exports.DebuggerProvider = DebuggerProvider;
//# sourceMappingURL=DebuggerProvider.js.map