'use strict';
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
const extension_1 = require("../extension");
const DebuggerProvider_1 = require("./DebuggerProvider");
class EmmyDebuggerProvider extends DebuggerProvider_1.DebuggerProvider {
    constructor() {
        super(...arguments);
        this.showWaitConnectionToken = new vscode.CancellationTokenSource();
    }
    resolveDebugConfiguration(folder, debugConfiguration, token) {
        debugConfiguration.extensionPath = extension_1.savedContext.extensionPath;
        debugConfiguration.sourcePaths = this.getSourceRoots();
        if (!debugConfiguration.request) {
            debugConfiguration.request = "launch";
            debugConfiguration.type = "emmylua_new";
            debugConfiguration.ideConnectDebugger = true;
            debugConfiguration.host = 'localhost';
            debugConfiguration.port = 9966;
        }
        debugConfiguration.ext = this.getExt();
        return debugConfiguration;
    }
    onDebugCustomEvent(e) {
        const _super = name => super[name];
        return __awaiter(this, void 0, void 0, function* () {
            if (e.event === 'showWaitConnection') {
                this.showWaitConnectionToken.cancel();
                this.showWaitConnectionToken = new vscode.CancellationTokenSource();
                this.showWaitConnection(e.session, this.showWaitConnectionToken.token);
            }
            else if (e.event === 'onNewConnection') {
                this.showWaitConnectionToken.cancel();
            }
            else {
                return _super("onDebugCustomEvent").call(this, e);
            }
        });
    }
    showWaitConnection(session, token) {
        return __awaiter(this, void 0, void 0, function* () {
            return vscode.window.withProgress({
                location: vscode.ProgressLocation.Notification,
                title: 'Wait for connection.',
                cancellable: true
            }, (progress, userCancelToken) => __awaiter(this, void 0, void 0, function* () {
                userCancelToken.onCancellationRequested(e => {
                    session.customRequest('stopWaitConnection');
                });
                yield new Promise((r, e) => token.onCancellationRequested(r));
            }));
        });
    }
    onTerminateDebugSession(session) {
        this.showWaitConnectionToken.cancel();
    }
}
exports.EmmyDebuggerProvider = EmmyDebuggerProvider;
//# sourceMappingURL=EmmyDebuggerProvider.js.map