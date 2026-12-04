"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FileSystemAdaptor = void 0;
// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.
const vscode = require("vscode");
/**
 * An adaptor to abstract away the extra logic required to make untitled URIs work
 * This adaptor can accept either file URIs or untitled URIs
 */
class FileSystemAdaptor {
    /**
     * @description Calculates the size of the document associated with the uri passed in
     * @param uri The uri
     * @returns The file size
     */
    static async getFileSize(uri) {
        if (uri.scheme === "untitled") {
            const document = FileSystemAdaptor.findMatchingTextDocument(uri);
            return document ? document.getText().length : 0;
        }
        else if (uri.scheme === "file") {
            return (await vscode.workspace.fs.stat(uri)).size;
        }
        else {
            throw `Unsupported URI scheme ${uri.scheme}`;
        }
    }
    static async readFile(uri) {
        if (uri.scheme === "untitled") {
            const document = FileSystemAdaptor.findMatchingTextDocument(uri);
            // Conver the document text to bytes and return it
            return document ? new TextEncoder().encode(document.getText()) : new Uint8Array();
        }
        else if (uri.scheme === "file") {
            return vscode.workspace.fs.readFile(uri);
        }
        else {
            throw `Unsupported URI scheme ${uri.scheme}`;
        }
    }
    /**
     * @description Given a uri finds a text document associated with that URI, returns undefined if none is found
     * @param uri The uri of the text document
     */
    static findMatchingTextDocument(uri) {
        const textDocuments = vscode.workspace.textDocuments;
        for (const document of textDocuments) {
            if (uri.scheme === document.uri.scheme && uri.path === document.uri.path)
                return document;
        }
        return;
    }
}
exports.FileSystemAdaptor = FileSystemAdaptor;
//# sourceMappingURL=fileSystemAdaptor.js.map