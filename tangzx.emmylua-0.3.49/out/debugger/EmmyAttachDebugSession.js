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
const net = require("net");
const cp = require("child_process");
const proto = require("./EmmyDebugProto");
const EmmyDebugSession_1 = require("./EmmyDebugSession");
const vscode_debugadapter_1 = require("vscode-debugadapter");
var WinArch;
(function (WinArch) {
    WinArch[WinArch["X86"] = 0] = "X86";
    WinArch[WinArch["X64"] = 1] = "X64";
})(WinArch || (WinArch = {}));
class EmmyAttachDebugSession extends EmmyDebugSession_1.EmmyDebugSession {
    constructor() {
        super(...arguments);
        this.pid = 0;
    }
    getPort(pid) {
        var port = pid;
        while (port > 0xffff) {
            port -= 0xffff;
        }
        while (port < 0x400) {
            port += 0x400;
        }
        return port;
    }
    attachRequest(response, args) {
        return __awaiter(this, void 0, void 0, function* () {
            this.extensionPath = args.extensionPath;
            this.ext = args.ext;
            this.pid = args.pid;
            yield this.attach();
            // send resp
            const client = net.connect(this.getPort(args.pid), 'localhost')
                .on('connect', () => {
                this.sendResponse(response);
                this.onConnect(client);
                this.readClient(client);
                this.sendMessage({ cmd: proto.MessageCMD.StartHookReq });
            })
                .on('error', err => {
                response.success = false;
                response.message = `${err}`;
                this.sendResponse(response);
            });
            this.client = client;
        });
    }
    detectArch() {
        return __awaiter(this, void 0, void 0, function* () {
            const args = [
                `${this.extensionPath}/debugger/emmy/windows/x86/emmy_tool.exe`,
                'arch_pid',
                `${this.pid}`
            ];
            return new Promise((r, c) => {
                cp.exec(args.join(" "))
                    .on('close', (code) => {
                    r(code === 0 ? WinArch.X64 : WinArch.X86);
                })
                    .on('error', c);
            });
        });
    }
    attach() {
        return __awaiter(this, void 0, void 0, function* () {
            const arch = yield this.detectArch();
            const archName = arch === WinArch.X64 ? 'x64' : 'x86';
            const bin = `${this.extensionPath}/debugger/emmy/windows/${archName}`;
            const args = [
                `${bin}/emmy_tool.exe`,
                'attach',
                '-p',
                `${this.pid}`,
                '-dir',
                bin,
                '-dll',
                'emmy_hook.dll'
            ];
            return new Promise((r, c) => {
                cp.exec(args.join(" "), (err, stdout, stderr) => {
                    this.sendEvent(new vscode_debugadapter_1.OutputEvent(stdout));
                })
                    .on('close', (code) => {
                    if (code === 0) {
                        r();
                    }
                    else {
                        c(`Exit code = ${code}`);
                    }
                });
            });
        });
    }
    handleMessage(cmd, msg) {
        switch (cmd) {
            case proto.MessageCMD.AttachedNotify:
                const n = msg.state;
                this.sendEvent(new vscode_debugadapter_1.OutputEvent(`Attached to lua state 0x${n.toString(16)}\n`));
                break;
            case proto.MessageCMD.LogNotify:
                this.sendEvent(new vscode_debugadapter_1.OutputEvent(`${msg.message}\n`));
                break;
        }
        super.handleMessage(cmd, msg);
    }
}
exports.EmmyAttachDebugSession = EmmyAttachDebugSession;
//# sourceMappingURL=EmmyAttachDebugSession.js.map