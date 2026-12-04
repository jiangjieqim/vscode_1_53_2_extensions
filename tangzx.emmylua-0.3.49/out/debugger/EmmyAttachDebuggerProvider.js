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
const path_1 = require("path");
const vscode = require("vscode");
const cp = require("child_process");
const iconv = require("iconv-lite");
const DebuggerProvider_1 = require("./DebuggerProvider");
class EmmyAttachDebuggerProvider extends DebuggerProvider_1.DebuggerProvider {
    resolveDebugConfiguration(folder, configuration, token) {
        return __awaiter(this, void 0, void 0, function* () {
            configuration.extensionPath = this.context.extensionPath;
            configuration.sourcePaths = this.getSourceRoots();
            configuration.request = "attach";
            configuration.type = "emmylua_attach";
            configuration.ext = this.getExt();
            if (configuration.pid > 0) {
                return configuration;
            }
            const pid = yield this.pickPID();
            configuration.pid = pid;
            return configuration;
        });
    }
    pickPID() {
        return __awaiter(this, void 0, void 0, function* () {
            return new Promise((resolve, reject) => {
                const args = [`${this.context.extensionPath}/debugger/emmy/windows/x86/emmy_tool.exe`, "list_processes"];
                const options = {
                    encoding: 'buffer'
                };
                cp.exec(args.join(" "), options, (_err, stdout, _stderr) => {
                    const str = iconv.decode(stdout, 'gbk');
                    const arr = str.split('\r\n');
                    const size = Math.floor(arr.length / 4);
                    const items = [];
                    for (let i = 0; i < size; i++) {
                        const pid = parseInt(arr[i * 4]);
                        const title = arr[i * 4 + 1];
                        const path = arr[i * 4 + 2];
                        const name = path_1.basename(path);
                        const item = {
                            pid: pid,
                            label: `${pid} : ${name}`,
                            description: title,
                            detail: path
                        };
                        items.push(item);
                    }
                    vscode.window.showQuickPick(items, { placeHolder: "Select the process to attach" }).then((item) => {
                        if (item) {
                            resolve(item.pid);
                        }
                        else {
                            reject();
                        }
                    });
                }).on("error", error => reject);
            });
        });
    }
}
exports.EmmyAttachDebuggerProvider = EmmyAttachDebuggerProvider;
//# sourceMappingURL=EmmyAttachDebuggerProvider.js.map