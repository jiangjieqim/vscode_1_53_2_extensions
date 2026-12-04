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
const proto = require("./EmmyDebugProto");
class EmmyStack {
    constructor(data) {
        this.data = data;
    }
    toVariable(ctx) {
        throw new Error('Method not implemented.');
    }
    computeChildren(ctx) {
        return __awaiter(this, void 0, void 0, function* () {
            const variables = this.data.localVariables.concat(this.data.upvalueVariables);
            return variables.map(v => {
                return new EmmyVariable(v);
            });
        });
    }
}
exports.EmmyStack = EmmyStack;
class EmmyVariable {
    constructor(data, parent) {
        this.data = data;
        this.parent = parent;
        let value = this.data.value;
        switch (this.data.valueType) {
            case proto.ValueType.TFUNCTION:
                value = 'function';
                break;
            case proto.ValueType.TTABLE:
                value = 'table';
                break;
            case proto.ValueType.TSTRING:
                value = `"${this.data.value}"`;
                break;
        }
        let name = this.data.name;
        switch (this.data.nameType) {
            case proto.ValueType.TSTRING:
                break;
            default:
                name = `[${name}]`;
                break;
        }
        this.variable = { name: name, value: value, variablesReference: 0 };
    }
    toVariable(ctx) {
        const ref = ctx.handles.create(this);
        if (this.data.valueType === proto.ValueType.TTABLE ||
            this.data.valueType === proto.ValueType.TUSERDATA ||
            this.data.valueType === proto.ValueType.GROUP) {
            this.variable.variablesReference = ref;
        }
        return this.variable;
    }
    getExpr() {
        let arr = [];
        let n = this;
        while (n) {
            if (n.data.valueType !== proto.ValueType.GROUP) {
                arr.push(n.data);
            }
            n = n.parent;
        }
        arr = arr.reverse();
        return arr.map(it => it.name).join('.');
    }
    sortVariables(a, b) {
        const w1 = a.valueType > proto.ValueType.TTHREAD ? 0 : 1;
        const w2 = b.valueType > proto.ValueType.TTHREAD ? 0 : 1;
        if (w1 !== w2) {
            return w1 - w2;
        }
        return a.name.localeCompare(b.name);
    }
    computeChildren(ctx) {
        return __awaiter(this, void 0, void 0, function* () {
            let children = this.data.children;
            if (this.data.valueType === proto.ValueType.GROUP) {
                children = this.data.children;
            }
            else {
                const evalResp = yield ctx.eval(this.getExpr(), this.data.cacheId, 2);
                if (evalResp.success) {
                    children = evalResp.value.children;
                }
            }
            if (children) {
                return children.sort(this.sortVariables).map(v => new EmmyVariable(v, this));
            }
            return [];
        });
    }
}
exports.EmmyVariable = EmmyVariable;
//# sourceMappingURL=EmmyDebugData.js.map